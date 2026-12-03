import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { OperationSchema, DbaasServiceNameSchema, EnumMigrationMethodSchema } from '../components'

export const dbaasTaskMigrationCheckHandler = new Hono().post(
  '/dbaas-task-migration-check/:service',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(OperationSchema)) },
        },
      },
    },
    description: 'Create a DBaaS task to check migration',
    summary: '',
    operationId: 'create-dbaas-task-migration-check',
  }),
  validator('param', Schema.toStandardSchemaV1(Schema.Struct({ service: DbaasServiceNameSchema }))),
  validator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        'source-service-uri': Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 512, {
            expected: 'a string of at most 512 characters',
          }),
        ).annotate({
          description:
            'Service URI of the source MySQL or PostgreSQL database with admin credentials.',
        }),
        method: Schema.optionalKey(
          EnumMigrationMethodSchema.annotate({
            description:
              'The migration method to be used (currently supported only by MySQL service type)',
          }),
        ),
        'ignore-dbs': Schema.optionalKey(
          Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ).annotate({
            description:
              'Comma-separated list of databases, which should be ignored during migration (supported by MySQL only at the moment)',
          }),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
