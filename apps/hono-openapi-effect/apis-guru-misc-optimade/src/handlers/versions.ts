import { Hono } from 'hono'
import { describeRoute, resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const versionsHandler = new Hono().get(
  '/versions',
  describeRoute({
    description: 'Respond with the text/csv representation for the served versions.',
    operationId: 'get_versions_versions_get',
    responses: {
      '200': {
        content: {
          'text/csv; header=present': {
            schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
          },
        },
        description: 'Successful Response',
      },
    },
    summary: 'Get Versions',
    tags: ['Versions'],
  }),
  (c) => { throw new Error('Not implemented') },
)
