import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('param', z.object({ service: DbaasServiceNameSchema })),
  validator(
    'json',
    z.object({
      'source-service-uri': z
        .string()
        .min(1)
        .max(512)
        .meta({
          description:
            'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
        }),
      method: EnumMigrationMethodSchema.meta({
        description:
          'The migration method to be used (currently supported only by MySQL service type)',
      }).exactOptional(),
      'ignore-dbs': z
        .string()
        .min(1)
        .max(2048)
        .meta({
          description:
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
        })
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
