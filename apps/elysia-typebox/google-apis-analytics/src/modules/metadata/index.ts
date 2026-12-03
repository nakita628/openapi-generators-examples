import { Elysia } from 'elysia'
import { ColumnSchema, ColumnsSchema } from '../../components/schemas'
import { MetadataModel } from './model'

export const metadata = new Elysia()
  .model({ Column: ColumnSchema, Columns: ColumnsSchema })
  .get('/metadata/:reportType/columns', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: MetadataModel.analyticsMetadataColumnsListParams,
    query: MetadataModel.analyticsMetadataColumnsListQuery,
    response: { 200: 'Columns' },
    detail: {
      tags: ['metadata'],
      description: 'Lists all columns for a report type',
      operationId: 'analytics.metadata.columns.list',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
    },
  })
