import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { DbaasServiceNameSchema, EnumMigrationMethodSchema } from '../components'

export const dbaasTaskMigrationCheckHandler = new Hono().post(
  '/dbaas-task-migration-check/:service',
  tbValidator('param', Type.Object({ service: DbaasServiceNameSchema })),
  tbValidator(
    'json',
    Type.Object({
      'source-service-uri': Type.String({
        minLength: 1,
        maxLength: 512,
        description:
          'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
      }),
      method: Type.Optional(EnumMigrationMethodSchema),
      'ignore-dbs': Type.Optional(
        Type.String({
          minLength: 1,
          maxLength: 2048,
          description:
            'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
