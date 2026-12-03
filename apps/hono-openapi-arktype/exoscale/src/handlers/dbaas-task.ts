import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { DbaasTaskSchema, DbaasServiceNameSchema } from '../components'

export const dbaasTaskHandler = new Hono().get(
  '/dbaas-task/:service/:id',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(DbaasTaskSchema) } },
      },
    },
    description: 'Get a DBaaS task',
    summary: 'Get a DBaaS task',
    operationId: 'get-dbaas-task',
  }),
  validator('param', type({ service: DbaasServiceNameSchema, id: 'string.uuid' })),
  (c) => { throw new Error('Not implemented') },
)
