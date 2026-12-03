import { Elysia } from 'elysia'
import {
  AuditEventSchema,
  AuditEventTypeSchema,
  AuditEventTypesRespSchema,
  AuditRespSchema,
  CallbackUrlSchema,
  ContextAppCreateSchema,
  ContextNumberLinkingSchema,
  ContextNumberUpdateSchema,
  ErrorForbiddenSchema,
  ErrorNotFoundSchema,
  ErrorUnauthorizedSchema,
  EventLinkSchema,
  EventTypesSchema,
  NoContentSchema,
  PaginationDataSchema,
  PaginationLinksSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    AuditEvent: AuditEventSchema,
    AuditEventType: AuditEventTypeSchema,
    AuditEventTypesResp: AuditEventTypesRespSchema,
    AuditResp: AuditRespSchema,
    CallbackUrl: CallbackUrlSchema,
    ContextAppCreate: ContextAppCreateSchema,
    ContextNumberLinking: ContextNumberLinkingSchema,
    ContextNumberUpdate: ContextNumberUpdateSchema,
    ErrorForbidden: ErrorForbiddenSchema,
    ErrorNotFound: ErrorNotFoundSchema,
    ErrorUnauthorized: ErrorUnauthorizedSchema,
    EventLink: EventLinkSchema,
    EventTypes: EventTypesSchema,
    NoContent: NoContentSchema,
    PaginationData: PaginationDataSchema,
    PaginationLinks: PaginationLinksSchema,
  })
  .get('/events', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.getEventsQuery,
    response: {
      200: 'AuditResp',
      401: 'ErrorUnauthorized',
      403: 'ErrorForbidden',
      404: 'ErrorNotFound',
    },
    detail: {
      tags: [],
      summary: 'Retrieve audit events',
      description:
        'Get a series of audit events describing changes made to your Vonage API account over time.\n',
      operationId: 'getEvents',
      security: [{ basicAuth: [] }],
    },
  })
  .options('/events', () => { throw new Error('Not implemented') }, {
    response: {
      200: 'AuditEventTypesResp',
      204: 'NoContent',
      401: 'ErrorUnauthorized',
      403: 'ErrorForbidden',
    },
    detail: {
      tags: [],
      summary: 'Retrieve audit event types',
      description: 'Get audit event types.\n',
      operationId: 'getEventsOptions',
      security: [{ basicAuth: [] }],
    },
  })
  .get('/events/:id', ({ params }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventParams,
    response: { 200: 'AuditEvent', 401: 'ErrorUnauthorized', 404: 'ErrorNotFound' },
    detail: {
      tags: [],
      summary: 'Retrieve individual audit event',
      description: 'Get the specified audit event.\n',
      operationId: 'getEvent',
      security: [{ basicAuth: [] }],
    },
  })
