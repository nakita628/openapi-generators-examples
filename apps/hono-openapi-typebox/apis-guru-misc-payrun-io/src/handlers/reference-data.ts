import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorModelSchema, JournalExpressionDataTableSchema } from '../components'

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

export const referenceDataHandler = new Hono().get(
  '/ReferenceData/JournalExpressionDataTable',
  describeRoute({
    description:
      'Gets the data schema for all available journal expression values. Includes table names, column names and data types.',
    operationId: 'GetJournalExpressionSchema',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(toStandardSchemaV1(JournalExpressionDataTableSchema)),
          },
        },
        description: 'The journal expression data table object.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
        description: 'Bad Request',
      },
      '401': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
        description: 'Unauthorized',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
        description: 'Not Found',
      },
      '500': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorModelSchema)) } },
        description: 'Internal Server Error',
      },
    },
    summary: 'Gets the journal expression data schema',
    tags: ['Reference'],
  }),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        authorization: Type.Optional(Type.String({ default: 'Auto' })),
        'api-version': Type.Optional(Type.String({ default: 'default' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
