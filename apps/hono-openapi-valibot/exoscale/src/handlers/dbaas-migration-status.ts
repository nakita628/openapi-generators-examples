import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { DbaasMigrationStatusSchema, DbaasServiceNameSchema } from '../components'

export const dbaasMigrationStatusHandler = new Hono().get(
  '/dbaas-migration-status/:name',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(DbaasMigrationStatusSchema) } },
      },
    },
    description: 'Get a DBaaS migration status',
    summary: 'Get a DBaaS migration status',
    operationId: 'get-dbaas-migration-status',
  }),
  validator('param', v.object({ name: DbaasServiceNameSchema })),
  (c) => { throw new Error('Not implemented') },
)
