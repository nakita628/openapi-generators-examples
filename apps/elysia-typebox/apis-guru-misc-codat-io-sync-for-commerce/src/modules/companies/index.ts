import { Elysia } from 'elysia'
import {
  ConnectionSchema,
  DateRangeSchema,
  SyncSummarySchema,
  SyncToLatestArgsSchema,
} from '../../components/schemas'
import { CompaniesModel } from './model'

export const companies = new Elysia()
  .model({
    Connection: ConnectionSchema,
    DateRange: DateRangeSchema,
    SyncSummary: SyncSummarySchema,
    SyncToLatestArgs: SyncToLatestArgsSchema,
  })
  .post('/companies/:companyId/sync/commerce/latest', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SyncToLatestArgs',
    response: { 200: 'SyncSummary' },
    detail: {
      tags: ['Sync'],
      summary: 'Run a Commerce sync from the last successful sync',
      description:
        'Run a Commerce sync from the last successful sync up to the date provided (optional), otherwise UtcNow is used.\r\nIf there was no previously successful sync, the start date in the config is used.',
      operationId: 'request-sync',
    },
  })
