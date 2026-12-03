import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { OperationSchema, DbaasServiceNameSchema, EnumMigrationMethodSchema } from '../components'

export const dbaasTaskMigrationCheckHandler = new Hono().post(
  '/dbaas-task-migration-check/:service',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(OperationSchema) } },
      },
    },
    description: 'Create a DBaaS task to check migration',
    summary: '',
    operationId: 'create-dbaas-task-migration-check',
  }),
  validator('param', v.object({ service: DbaasServiceNameSchema })),
  validator(
    'json',
    v.object({
      'source-service-uri': v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(512)),
        v.description(
          'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
        ),
      ),
      method: v.optional(
        v.pipe(
          EnumMigrationMethodSchema,
          v.description(
            'The migration method to be used (currently supported only by MySQL service type)',
          ),
        ),
      ),
      'ignore-dbs': v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
          v.description(
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
