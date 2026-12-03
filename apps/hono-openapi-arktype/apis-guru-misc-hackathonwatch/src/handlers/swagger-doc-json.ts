import { Hono } from 'hono'
import { describeRoute } from 'hono-openapi'

export const swaggerDocJsonHandler = new Hono().get(
  '/swagger_doc.json',
  describeRoute({
    operationId: 'GET-swagger_doc---format-',
    responses: { '200': { description: 'No response was specified' } },
    summary: 'Swagger compatible API description',
    tags: ['swagger_doc'],
  }),
  (c) => { throw new Error('Not implemented') },
)
