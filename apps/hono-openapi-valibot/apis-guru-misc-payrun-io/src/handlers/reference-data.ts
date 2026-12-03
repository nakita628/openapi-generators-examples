import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ErrorModelSchema, JournalExpressionDataTableSchema } from '../components'

export const referenceDataHandler = new Hono().get(
  '/ReferenceData/JournalExpressionDataTable',
  describeRoute({
    description:
      'Gets the data schema for all available journal expression values. Includes table names, column names and data types.',
    operationId: 'GetJournalExpressionSchema',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(JournalExpressionDataTableSchema) } },
        description: 'The journal expression data table object.',
      },
      '400': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Bad Request',
      },
      '401': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Unauthorized',
      },
      '404': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Not Found',
      },
      '500': {
        content: { 'application/json': { schema: resolver(ErrorModelSchema) } },
        description: 'Internal Server Error',
      },
    },
    summary: 'Gets the journal expression data schema',
    tags: ['Reference'],
  }),
  validator(
    'header',
    v.object({
      authorization: v.optional(v.string(), 'Auto'),
      'api-version': v.optional(v.string(), 'default'),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
