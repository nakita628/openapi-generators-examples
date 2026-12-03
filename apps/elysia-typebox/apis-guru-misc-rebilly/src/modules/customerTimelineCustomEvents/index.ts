import { Elysia } from 'elysia'
import {
  BlankProblemSchema,
  CustomerTimelineCustomEventSchema,
  DetailedProblemSchema,
  DocumentedProblemSchema,
  ErrorSchema,
  InvalidErrorSchema,
  LinkSchema,
  ProblemSchema,
  ResourceIdSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  ValidationErrorExtensionsSchema,
} from '../../components/schemas'
import { CustomerTimelineCustomEventsModel } from './model'

export const customerTimelineCustomEvents = new Elysia()
  .model({
    BlankProblem: BlankProblemSchema,
    CustomerTimelineCustomEvent: CustomerTimelineCustomEventSchema,
    DetailedProblem: DetailedProblemSchema,
    DocumentedProblem: DocumentedProblemSchema,
    Error: ErrorSchema,
    InvalidError: InvalidErrorSchema,
    Link: LinkSchema,
    Problem: ProblemSchema,
    ResourceId: ResourceIdSchema,
    SelfLink: SelfLinkSchema,
    ServerTimestamp: ServerTimestampSchema,
    ValidationErrorExtensions: ValidationErrorExtensionsSchema,
  })
  .get('/customer-timeline-custom-events', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CustomerTimelineCustomEventsModel.GetCustomerTimelineCustomEventTypeCollectionQuery,
    headers: CustomerTimelineCustomEventsModel.GetCustomerTimelineCustomEventTypeCollectionHeaders,
    response: {
      200: CustomerTimelineCustomEventsModel.GetCustomerTimelineCustomEventTypeCollectionResponse200,
      401: 'Error',
      403: 'Error',
    },
    detail: {
      tags: ['Customers Timeline'],
      summary: 'Retrieve a list of customer timeline custom event types',
      description: 'Retrieve a list of customer timeline custom event types.\n',
      operationId: 'GetCustomerTimelineCustomEventTypeCollection',
    },
  })
  .post('/customer-timeline-custom-events', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CustomerTimelineCustomEventsModel.PostCustomerTimelineCustomEventTypeHeaders,
    body: 'CustomerTimelineCustomEvent',
    response: {
      201: 'CustomerTimelineCustomEvent',
      401: 'Error',
      403: 'Error',
      422: 'InvalidError',
    },
    detail: {
      tags: ['Customers'],
      summary: 'Create Customer Timeline custom event type',
      description: 'Create Customer Timeline custom event type.\n',
      operationId: 'PostCustomerTimelineCustomEventType',
    },
  })
  .get('/customer-timeline-custom-events/:id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CustomerTimelineCustomEventsModel.GetCustomerTimelineCustomEventTypeParams,
    headers: CustomerTimelineCustomEventsModel.GetCustomerTimelineCustomEventTypeHeaders,
    response: { 200: 'CustomerTimelineCustomEvent', 401: 'Error', 403: 'Error' },
    detail: {
      tags: ['Customers Timeline'],
      summary: 'Retrieve customer timeline custom event type with specified identifier string',
      description: 'Retrieve customer timeline custom event type.\n',
      operationId: 'GetCustomerTimelineCustomEventType',
    },
  })
