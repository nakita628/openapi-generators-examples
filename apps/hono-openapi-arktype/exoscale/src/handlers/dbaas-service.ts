import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { OperationSchema, DbaasServiceCommonSchema } from '../components'

export const dbaasServiceHandler = new Hono()
  .get(
    '/dbaas-service',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: {
            'application/json': {
              schema: resolver(type({ 'dbaas-services?': type(DbaasServiceCommonSchema).array() })),
            },
          },
        },
      },
      description: 'List DBaaS services',
      summary: 'List DBaaS services',
      operationId: 'list-dbaas-services',
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/dbaas-service/:name',
    describeRoute({
      tags: ['dbaas'],
      responses: {
        '200': {
          description: '200',
          content: { 'application/json': { schema: resolver(OperationSchema) } },
        },
      },
      description: 'Delete a DBaaS service',
      summary: 'Delete a DBaaS service',
      operationId: 'delete-dbaas-service',
    }),
    validator('param', type({ name: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
