import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('param', type({ service: DbaasServiceNameSchema })),
  validator(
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
