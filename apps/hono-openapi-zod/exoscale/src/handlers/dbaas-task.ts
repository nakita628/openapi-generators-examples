import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ service: DbaasServiceNameSchema, id: z.uuid() })),
  (c) => { throw new Error('Not implemented') },
)
