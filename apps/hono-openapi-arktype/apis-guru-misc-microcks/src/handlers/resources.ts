import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { ResourceSchema } from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources/service/:serviceId',
    describeRoute({
      operationId: 'GetResourcesByService',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(type(ResourceSchema).array()) } },
          description: 'List the resources attached to a Service or API',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Resources by Service',
    }),
    validator('param', type({ serviceId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/resources/:name',
    describeRoute({
      operationId: 'GetResource',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ResourceSchema) } },
          description: 'Retrieve the resource having this name',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Resource',
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
