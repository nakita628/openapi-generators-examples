import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { OperationSchema, DbaasServiceNameSchema, EnumMigrationMethodSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const dbaasTaskMigrationCheckHandler = new Hono().post(
  '/dbaas-task-migration-check/:service',
  describeRoute({
    tags: ['dbaas'],
    responses: {
      '200': {
        description: '200',
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(OperationSchema)) } },
      },
    },
    description: 'Create a DBaaS task to check migration',
    summary: '',
    operationId: 'create-dbaas-task-migration-check',
  }),
  validator('param', toStandardSchemaV1(Type.Object({ service: DbaasServiceNameSchema }))),
  validator(
    'json',
    toStandardSchemaV1(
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
  ),
  (c) => { throw new Error('Not implemented') },
)
