import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ResourceSchema } from '../components'

export const resourcesHandler = new Hono()
  .get(
    '/resources/service/:serviceId',
    describeRoute({
      operationId: 'GetResourcesByService',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(v.array(ResourceSchema)) } },
          description: 'List the resources attached to a Service or API',
        },
      },
      security: [{ 'jwt-bearer': ['user'] }],
      summary: 'Get Resources by Service',
    }),
    validator('param', v.object({ serviceId: v.string() })),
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
    validator('param', v.object({ name: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
