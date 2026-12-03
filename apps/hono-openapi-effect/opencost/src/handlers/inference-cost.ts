import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { InferenceCostSetResponseSchema, InferenceCostSetRangeResponseSchema } from '../components'

export const inferenceCostHandler = new Hono()
  .get(
    '/inferenceCost/total',
    describeRoute({
      summary: 'query for aggregated AI inference costs',
      description:
        'Returns a single aggregated InferenceCostSet covering the full requested window. Costs are broken down per model/namespace with blended and differentiated (input/output) cost-per-million-token rates under the chosen cost basis. Requires `INFERENCE_COST_ENABLED=true`.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InferenceCostSetResponseSchema)),
            },
          },
        },
        '400': { description: 'Bad request — missing or invalid parameters' },
        '501': {
          description:
            'Inference cost tracking is not enabled (`INFERENCE_COST_ENABLED` is not set to `true`)',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window: Schema.String,
          costBasis: Schema.Literals(['allocation', 'usage']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('allocation')),
          ),
          aggregate: Schema.optionalKey(Schema.String),
          accumulate: Schema.optionalKey(Schema.Literals(['hour', 'day', 'week', 'month'])),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inferenceCost/timeseries',
    describeRoute({
      summary: 'query for AI inference costs as a time series',
      description:
        'Returns one InferenceCostSet per time step within the requested window. The `accumulate` parameter is required and defines the step size. All other parameters are identical to `/inferenceCost/total`. Requires `INFERENCE_COST_ENABLED=true`.',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InferenceCostSetRangeResponseSchema)),
            },
          },
        },
        '400': {
          description:
            'Bad request — missing or invalid parameters (including missing `accumulate`)',
        },
        '501': {
          description:
            'Inference cost tracking is not enabled (`INFERENCE_COST_ENABLED` is not set to `true`)',
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          window: Schema.String,
          accumulate: Schema.Literals(['hour', 'day', 'week', 'month']),
          costBasis: Schema.Literals(['allocation', 'usage']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('allocation')),
          ),
          aggregate: Schema.optionalKey(Schema.String),
          filter: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
