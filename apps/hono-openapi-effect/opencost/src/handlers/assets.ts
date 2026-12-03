import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { AssetsResponseSchema } from '../components'

export const assetsHandler = new Hono().get(
  '/assets',
  describeRoute({
    summary: 'query for underlying infrastructure assets',
    description: 'Returns the costs of Nodes, Disks, and Load Balancers.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(AssetsResponseSchema)) },
        },
      },
      '400': { description: 'Bad request — missing or invalid `window` parameter' },
      '500': { description: 'Internal server error — computing or filtering assets failed' },
    },
  }),
  validator('query', Schema.toStandardSchemaV1(Schema.Struct({ window: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
