import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { ErrorModelSchema, JournalExpressionDataTableSchema } from '../components'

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
            schema: resolver(Schema.toStandardSchemaV1(JournalExpressionDataTableSchema)),
          },
        },
        description: 'The journal expression data table object.',
      },
      '400': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Bad Request',
      },
      '401': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Unauthorized',
      },
      '404': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Not Found',
      },
      '500': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorModelSchema)) },
        },
        description: 'Internal Server Error',
      },
    },
    summary: 'Gets the journal expression data schema',
    tags: ['Reference'],
  }),
  validator(
    'header',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        authorization: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('Auto'))),
        'api-version': Schema.String.pipe(
          Schema.withDecodingDefaultType(Effect.succeed('default')),
        ),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
