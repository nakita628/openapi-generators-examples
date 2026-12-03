import { Elysia } from 'elysia'
import {
  CollectionInfoSchema,
  ErrorSchema,
  EventLogSchema,
  EventLogCollectionSchema,
} from '../../components/schemas'
import { EventlogsModel } from './model'

export const eventlogs = new Elysia()
  .model({
    CollectionInfo: CollectionInfoSchema,
    Error: ErrorSchema,
    EventLog: EventLogSchema,
    EventLogCollection: EventLogCollectionSchema,
  })
  .get('/eventLogs', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventlogsModel.get_event_logsQuery,
    response: { 200: 'EventLogCollection', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['EventLog'],
      summary: 'List log entries',
      description: 'List log entries from event log.',
      operationId: 'get_event_logs',
    },
  })
  .get('/eventLogs/:event_log_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventlogsModel.get_event_logParams,
    response: { 200: 'EventLog', 401: 'Error', 403: 'Error', 404: 'Error' },
    detail: { tags: ['EventLog'], summary: 'Get a log entry', operationId: 'get_event_log' },
  })
