import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'
import { CategorySchema } from '../components'

export const categoriesHandler = new Hono().get(
  '/categories',
  describeRoute({
    description: 'Returns a list of public categories',
    operationId: 'categories_list',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CategorySchema))),
          },
        },
        description: 'OK. An array of categories',
      },
      '500': { description: 'Internal Server Error' },
    },
    security: [],
    summary: 'Public Categories',
    tags: ['other'],
  }),
  (c) => { throw new Error('Not implemented') },
)
