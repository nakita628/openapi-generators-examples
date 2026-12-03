import { Elysia } from 'elysia'
import { ErrorModelSchema, JournalExpressionDataTableSchema } from '../../components/schemas'
import { ReferencedataModel } from './model'

export const referencedata = new Elysia()
  .model({
    ErrorModel: ErrorModelSchema,
    JournalExpressionDataTable: JournalExpressionDataTableSchema,
  })
  .get('/ReferenceData/JournalExpressionDataTable', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: ReferencedataModel.GetJournalExpressionSchemaHeaders,
    response: {
      200: 'JournalExpressionDataTable',
      400: 'ErrorModel',
      401: 'ErrorModel',
      404: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Reference'],
      summary: 'Gets the journal expression data schema',
      description:
        'Gets the data schema for all available journal expression values. Includes table names, column names and data types.',
      operationId: 'GetJournalExpressionSchema',
    },
  })
