import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { DbaasServiceNameSchema, EnumMigrationMethodSchema } from '../components'

export const dbaasTaskMigrationCheckHandler = new Hono().post(
  '/dbaas-task-migration-check/:service',
  sValidator('param', type({ service: DbaasServiceNameSchema })),
  sValidator(
    'json',
    type({
      'source-service-uri': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
        .describe('Service URI of the source MySQL or PostgreSQL database with admin credentials.'),
      'method?': EnumMigrationMethodSchema.describe(
        'The migration method to be used (currently supported only by MySQL service type)',
      ),
      'ignore-dbs?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters'))
        .describe(
          'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
        ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
