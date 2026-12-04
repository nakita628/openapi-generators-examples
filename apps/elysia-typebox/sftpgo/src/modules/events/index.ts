import { Elysia } from 'elysia'
import {
  ApiResponseSchema,
  EventProtocolsSchema,
  FsEventSchema,
  FsEventActionSchema,
  FsEventStatusSchema,
  FsProvidersSchema,
  LogEventSchema,
  LogEventTypeSchema,
  ProviderEventSchema,
  ProviderEventActionSchema,
  ProviderEventObjectTypeSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    ApiResponse: ApiResponseSchema,
    EventProtocols: EventProtocolsSchema,
    FsEvent: FsEventSchema,
    FsEventAction: FsEventActionSchema,
    FsEventStatus: FsEventStatusSchema,
    FsProviders: FsProvidersSchema,
    LogEvent: LogEventSchema,
    LogEventType: LogEventTypeSchema,
    ProviderEvent: ProviderEventSchema,
    ProviderEventAction: ProviderEventActionSchema,
    ProviderEventObjectType: ProviderEventObjectTypeSchema,
  })
  .get('/events/fs', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.get_fs_eventsQuery,
    response: {
      200: EventsModel.get_fs_eventsResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['events'],
      summary: 'Get filesystem events',
      description:
        'Returns an array with one or more filesystem events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      operationId: 'get_fs_events',
    },
  })
  .get('/events/provider', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.get_provider_eventsQuery,
    response: {
      200: EventsModel.get_provider_eventsResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['events'],
      summary: 'Get provider events',
      description:
        'Returns an array with one or more provider events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      operationId: 'get_provider_events',
    },
  })
  .get('/events/logs', ({ query }) => { throw new Error('Not implemented') }, {
    query: EventsModel.get_log_eventsQuery,
    response: {
      200: EventsModel.get_log_eventsResponse200,
      400: 'ApiResponse',
      401: 'ApiResponse',
      403: 'ApiResponse',
      500: 'ApiResponse',
      default: 'ApiResponse',
    },
    detail: {
      tags: ['events'],
      summary: 'Get log events',
      description:
        'Returns an array with one or more log events applying the specified filters. This API is only available if you configure an "eventsearcher" plugin',
      operationId: 'get_log_events',
    },
  })
