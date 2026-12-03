import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
              schema: resolver(
                z.object({ 'dbaas-services': z.array(DbaasServiceCommonSchema).exactOptional() }),
              ),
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
    validator('param', z.object({ name: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
