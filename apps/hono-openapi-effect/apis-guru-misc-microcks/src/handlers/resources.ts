import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ResourceSchema } from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources/service/:serviceId',
    describeRoute({
      operationId: 'GetResourcesByService',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(ResourceSchema))),
            },
          },
          description: 'List the resources attached to a Service or API',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Resources by Service',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ serviceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:name',
    describeRoute({
      operationId: 'GetResource',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ResourceSchema)) },
          },
          description: 'Retrieve the resource having this name',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Resource',
    }),
    validator('param', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
