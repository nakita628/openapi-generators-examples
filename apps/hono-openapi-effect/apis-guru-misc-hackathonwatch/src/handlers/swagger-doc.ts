import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'

export const swaggerDocHandler = new Hono().get(
  '/swagger_doc/:name.json',
  describeRoute({
    operationId: 'GET-swagger_doc--name---format-',
    responses: { '200': { description: 'No response was specified' } },
    summary: 'Swagger compatible API description for specific API',
    tags: ['swagger_doc'],
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
  (c) => { throw new Error('Not implemented') },
)
