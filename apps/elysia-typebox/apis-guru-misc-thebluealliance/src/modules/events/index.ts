import { Elysia, t } from 'elysia'
import {
  DistrictListSchema,
  EventSchema,
  EventSimpleSchema,
  WebcastSchema,
} from '../../components/schemas'
import { EventsModel } from './model'

export const events = new Elysia()
  .model({
    DistrictList: DistrictListSchema,
    Event: EventSchema,
    EventSimple: EventSimpleSchema,
    Webcast: WebcastSchema,
  })
  .get('/events/:year', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsByYearParams,
    headers: EventsModel.getEventsByYearHeaders,
    response: { 200: EventsModel.getEventsByYearResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'list'],
      description: 'Gets a list of events in the given year.',
      operationId: 'getEventsByYear',
      security: [{ apiKey: [] }],
    },
  })
  .get('/events/:year/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsByYearKeysParams,
    headers: EventsModel.getEventsByYearKeysHeaders,
    response: { 200: EventsModel.getEventsByYearKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'list'],
      description: 'Gets a list of event keys in the given year.',
      operationId: 'getEventsByYearKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/events/:year/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventsModel.getEventsByYearSimpleParams,
    headers: EventsModel.getEventsByYearSimpleHeaders,
    response: { 200: EventsModel.getEventsByYearSimpleResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'list'],
      description: 'Gets a short-form list of events in the given year.',
      operationId: 'getEventsByYearSimple',
      security: [{ apiKey: [] }],
    },
  })
