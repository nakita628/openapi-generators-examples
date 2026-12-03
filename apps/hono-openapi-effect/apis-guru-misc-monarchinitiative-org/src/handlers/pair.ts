import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const pairHandler = new Hono().get(
  '/pair/sim/jaccard/:id1/:id2',
  describeRoute({
    operationId: 'get_pair_sim_jaccard_resource',
    responses: { '200': { description: 'Success' } },
    summary: 'Get pairwise similarity',
    tags: ['pair/sim'],
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(Schema.Struct({ id2: Schema.String, id1: Schema.String })),
  ),
  validator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ object_category: Schema.optionalKey(Schema.String) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
