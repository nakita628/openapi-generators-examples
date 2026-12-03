import { Elysia } from 'elysia'
import {
  BlankProblemSchema,
  CustomerTimelineSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  TimelineActionSchema,
  TimelineExtraDataSchema,
  TimelineTableSchema,
} from '../../components/schemas'
import { CustomerTimelineEventsModel } from './model'

export const customerTimelineEvents = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    CustomerTimeline: CustomerTimelineSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    TimelineAction: TimelineActionSchema,
    TimelineExtraData: TimelineExtraDataSchema,
    TimelineTable: TimelineTableSchema,
  })
  .get('/customer-timeline-events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CustomerTimelineEventsModel.GetCustomerTimelineEventCollectionQuery,
    headers: CustomerTimelineEventsModel.GetCustomerTimelineEventCollectionHeaders,
    response: {
      200: CustomerTimelineEventsModel.GetCustomerTimelineEventCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Customers Timeline'],
      summary: 'Retrieve a list of customer timeline messages for all customers',
      description: 'Retrieve a list of customer timeline messages for all customers.\n',
      operationId: 'GetCustomerTimelineEventCollection',
    },
  })
