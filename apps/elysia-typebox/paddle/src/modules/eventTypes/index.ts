import { Elysia } from 'elysia'
import {
  ApiErrorSchema,
  ErrorItemSchema,
  ErrorResponseSchema,
  ErrorResponseTypeSchema,
  EventTypeSchema,
  EventTypeNameSchema,
  MetaSchema,
} from '../../components/schemas'
import { EventTypesModel } from './model'

export const eventTypes = new Elysia()
  .model({
    ApiError: ApiErrorSchema,
    ErrorItem: ErrorItemSchema,
    ErrorResponse: ErrorResponseSchema,
    ErrorResponseType: ErrorResponseTypeSchema,
    EventType: EventTypeSchema,
    EventTypeName: EventTypeNameSchema,
    Meta: MetaSchema,
  })
  .get('/event-types', () => { throw new Error('Not implemented') }, {
    response: { 200: EventTypesModel.listEventTypesResponse200, default: 'ErrorResponse' },
    detail: {
      tags: ['Event types'],
      summary: 'List events types',
      description: 'Returns a list of event types.\n\nThe response is not paginated.',
      operationId: 'list-event-types',
    },
  })
