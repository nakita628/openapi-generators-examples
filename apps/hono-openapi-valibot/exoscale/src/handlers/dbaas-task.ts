import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator(
    'param',
    v.object({
      service: DbaasServiceNameSchema,
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
