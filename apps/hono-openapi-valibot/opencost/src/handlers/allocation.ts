import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
        content: { 'application/json': { schema: resolver(AllocationResponseSchema) } },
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
    v.object({
      window: v.string(),
      aggregate: v.optional(v.string()),
      step: v.optional(v.string()),
      accumulate: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
