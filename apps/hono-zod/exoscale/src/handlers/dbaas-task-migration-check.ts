import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DbaasServiceNameSchema, EnumMigrationMethodSchema } from '../components'

export const dbaasTaskMigrationCheckHandler = new Hono().post(
  '/dbaas-task-migration-check/:service',
  sValidator('param', z.object({ service: DbaasServiceNameSchema })),
  sValidator(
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
