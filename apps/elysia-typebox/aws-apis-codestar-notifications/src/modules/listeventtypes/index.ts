import { Elysia } from 'elysia'
import {
  EventTypeBatchSchema,
  EventTypeIdSchema,
  EventTypeNameSchema,
  EventTypeSummarySchema,
  InvalidNextTokenExceptionSchema,
  ListEventTypesFilterSchema,
  ListEventTypesFilterNameSchema,
  ListEventTypesFilterValueSchema,
  ListEventTypesResultSchema,
  NextTokenSchema,
  ResourceTypeSchema,
  ServiceNameSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { ListeventtypesModel } from './model'

export const listeventtypes = new Elysia()
  .model({
    EventTypeBatch: EventTypeBatchSchema,
    EventTypeId: EventTypeIdSchema,
    EventTypeName: EventTypeNameSchema,
    EventTypeSummary: EventTypeSummarySchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    ListEventTypesFilter: ListEventTypesFilterSchema,
    ListEventTypesFilterName: ListEventTypesFilterNameSchema,
    ListEventTypesFilterValue: ListEventTypesFilterValueSchema,
    ListEventTypesResult: ListEventTypesResultSchema,
    NextToken: NextTokenSchema,
    ResourceType: ResourceTypeSchema,
    ServiceName: ServiceNameSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/listEventTypes', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: ListeventtypesModel.ListEventTypesQuery,
    headers: ListeventtypesModel.ListEventTypesHeaders,
    body: ListeventtypesModel.ListEventTypesBody,
    response: {
      200: 'ListEventTypesResult',
      480: 'InvalidNextTokenException',
      481: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        'Returns information about the event types available for configuring notifications.',
      operationId: 'ListEventTypes',
    },
  })
