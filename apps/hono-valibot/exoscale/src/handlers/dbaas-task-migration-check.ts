import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { DbaasServiceNameSchema, EnumMigrationMethodSchema } from '../components'

export const dbaasTaskMigrationCheckHandler = new Hono().post(
  '/dbaas-task-migration-check/:service',
  sValidator('param', v.object({ service: DbaasServiceNameSchema })),
  sValidator(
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
