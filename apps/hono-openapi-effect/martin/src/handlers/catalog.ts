import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { CatalogSchema } from '../components'

export const catalogHandler = new Hono().get(
  '/catalog',
  describeRoute({
    operationId: 'get_catalog',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(CatalogSchema)) },
        },
        description: 'Catalog of all configured sources',
      },
    },
    tags: ['crate::srv'],
  }),
  (c) => { throw new Error('Not implemented') },
)
