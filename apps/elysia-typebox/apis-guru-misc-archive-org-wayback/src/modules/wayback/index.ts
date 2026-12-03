import { Elysia } from 'elysia'
import {
  ArchivedResultSchema,
  AvailabilityRequestSchema,
  AvailabilityRequestsSchema,
  AvailabilityResultsSchema,
  ErrorSchema,
  SnapshotSchema,
} from '../../components/schemas'
import { WaybackModel } from './model'

export const wayback = new Elysia()
  .model({
    ArchivedResult: ArchivedResultSchema,
    AvailabilityRequest: AvailabilityRequestSchema,
    AvailabilityRequests: AvailabilityRequestsSchema,
    AvailabilityResults: AvailabilityResultsSchema,
    Error: ErrorSchema,
    Snapshot: SnapshotSchema,
  })
  .get('/wayback/v1/available', ({ query }) => { throw new Error('Not implemented') }, {
    query: WaybackModel.getWaybackV1AvailableQuery,
    response: { 200: 'AvailabilityResults', default: 'Error' },
    detail: { tags: [], operationId: 'getWaybackV1Available' },
  })
  .post('/wayback/v1/available', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: WaybackModel.postWaybackV1AvailableQuery,
    body: 'AvailabilityRequests',
    response: { 200: 'AvailabilityResults', default: 'Error' },
    detail: { tags: [], operationId: 'postWaybackV1Available' },
  })
