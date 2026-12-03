import { Elysia } from 'elysia'
import {
  ApiErrorBadRequestSchema,
  ApiErrorForbiddenSchema,
  ApiErrorNotFoundSchema,
  ApiErrorUnauthorizedSchema,
  ApiErrorUnprocessableEntitySchema,
  BaseAppliedTaxSchema,
  CurrencySchema,
  EventSchema,
  EventBatchEstimateInstantFeesInputSchema,
  EventBatchInputSchema,
  EventCreatedSchema,
  EventEstimateFeesInputSchema,
  EventEstimateInstantFeesInputSchema,
  EventEstimateInstantFeesInputObjectSchema,
  EventInputSchema,
  EventInputObjectSchema,
  EventObjectSchema,
  EventsCreatedSchema,
  EventsPaginatedSchema,
  FeeAmountDetailsSchema,
  FeeAppliedTaxObjectSchema,
  FeeEstimateObjectSchema,
  FeeObjectSchema,
  FeesSchema,
  FeesEstimateSchema,
  PaginationMetaSchema,
  PresentationBreakdownsObjectSchema,
  PricingUnitDetailsObjectSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    ApiErrorBadRequest: ApiErrorBadRequestSchema,
    ApiErrorForbidden: ApiErrorForbiddenSchema,
    ApiErrorNotFound: ApiErrorNotFoundSchema,
    ApiErrorUnauthorized: ApiErrorUnauthorizedSchema,
    ApiErrorUnprocessableEntity: ApiErrorUnprocessableEntitySchema,
    BaseAppliedTax: BaseAppliedTaxSchema,
    Currency: CurrencySchema,
    Event: EventSchema,
    EventBatchEstimateInstantFeesInput: EventBatchEstimateInstantFeesInputSchema,
    EventBatchInput: EventBatchInputSchema,
    EventCreated: EventCreatedSchema,
    EventEstimateFeesInput: EventEstimateFeesInputSchema,
    EventEstimateInstantFeesInput: EventEstimateInstantFeesInputSchema,
    EventEstimateInstantFeesInputObject: EventEstimateInstantFeesInputObjectSchema,
    EventInput: EventInputSchema,
    EventInputObject: EventInputObjectSchema,
    EventObject: EventObjectSchema,
    EventsCreated: EventsCreatedSchema,
    EventsPaginated: EventsPaginatedSchema,
    FeeAmountDetails: FeeAmountDetailsSchema,
    FeeAppliedTaxObject: FeeAppliedTaxObjectSchema,
    FeeEstimateObject: FeeEstimateObjectSchema,
    FeeObject: FeeObjectSchema,
    Fees: FeesSchema,
    FeesEstimate: FeesEstimateSchema,
    PaginationMeta: PaginationMetaSchema,
    PresentationBreakdownsObject: PresentationBreakdownsObjectSchema,
    PricingUnitDetailsObject: PricingUnitDetailsObjectSchema,
  })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.findAllEventsQuery,
    response: {
      200: 'EventsPaginated',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['events'],
      summary: 'List all events',
      description: 'This endpoint is used for retrieving all events.',
      operationId: 'findAllEvents',
    },
  })
  .post('/events', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventInput',
    response: {
      200: 'EventCreated',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['events'],
      summary: 'Send a usage event',
      description:
        'This endpoint is used for transmitting a usage measurement event to a subscription.',
      operationId: 'createEvent',
    },
  })
  .post('/events/batch', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventBatchInput',
    response: {
      200: 'EventsCreated',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['events'],
      summary: 'Batch multiple events',
      description:
        'This endpoint can be used to send a batch of usage records. Each request must include at least one event and may include up to 100 events.',
      operationId: 'createBatchEvents',
    },
  })
  .post('/events/estimate_fees', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventEstimateFeesInput',
    response: {
      200: 'Fees',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['events'],
      summary: 'Estimate fees for a pay in advance charge',
      description:
        'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance charges',
      operationId: 'eventEstimateFees',
    },
  })
  .post('/events/estimate_instant_fees', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventEstimateInstantFeesInput',
    response: {
      200: 'FeesEstimate',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['events'],
      summary: 'Estimate instant fees for a pay in advance charge',
      description:
        'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance standard or percentage charges',
      operationId: 'eventEstimateInstantFees',
    },
  })
  .post('/events/batch_estimate_instant_fees', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'EventBatchEstimateInstantFeesInput',
    response: {
      200: 'FeesEstimate',
      400: 'ApiErrorBadRequest',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
      422: 'ApiErrorUnprocessableEntity',
    },
    detail: {
      tags: ['events'],
      summary: 'Batch estimate instant fees for a pay in advance charge',
      description:
        'Estimate the fees that would be created after reception of an event for a billable metric attached to one or multiple pay in advance standard or percentage charges',
      operationId: 'eventBatchEstimateInstantFees',
    },
  })
  .get('/events/:transaction_id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.findEventParams,
    response: {
      200: 'Event',
      401: 'ApiErrorUnauthorized',
      403: 'ApiErrorForbidden',
      404: 'ApiErrorNotFound',
    },
    detail: {
      tags: ['events'],
      summary: 'Retrieve a specific event',
      description:
        'This endpoint is used for retrieving a specific usage measurement event that has been sent to a subscription.\n\nNote that transaction_id is unique per external_subscription_id so multiple subscriptions can share the same transaction_id. This endpoint will only return the first event found with the given transaction_id.\n\nWARNING: If your Lago organization is configured to use the ClickHouse-based event pipeline, multiple events can share the same `transaction_id` (with different timestamps). This endpoint will only return the first event found.\n',
      operationId: 'findEvent',
    },
  })
