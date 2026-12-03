import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import { AllocationResponseSchema } from '../components'

export const allocationHandler = new Hono().get(
  '/allocation',
  describeRoute({
    summary: 'query for costs and resources allocated to Kubernetes workloads',
    description:
      "The standard OpenCost API query for costs and resources allocated to Kubernetes workloads.  Note that 'data' is an array of sets (one per 'step').\n",
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(AllocationResponseSchema)),
          },
        },
      },
      '400': {
        description:
          'Bad request — missing or invalid parameters (e.g. `window`, `step`, `accumulateBy`)',
      },
      '500': { description: 'Internal server error — the allocation query failed' },
    },
  }),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        window: Schema.String,
        aggregate: Schema.optionalKey(Schema.String),
        step: Schema.optionalKey(Schema.String),
        accumulate: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
