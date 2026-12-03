import { Elysia, t } from 'elysia'
import {
  DistrictListSchema,
  DistrictRankingSchema,
  EventSchema,
  EventSimpleSchema,
  TeamSchema,
  TeamSimpleSchema,
  WebcastSchema,
} from '../../components/schemas'
import { DistrictModel } from './model'

export const district = new Elysia()
  .model({
    DistrictList: DistrictListSchema,
    DistrictRanking: DistrictRankingSchema,
    Event: EventSchema,
    EventSimple: EventSimpleSchema,
    Team: TeamSchema,
    TeamSimple: TeamSimpleSchema,
    Webcast: WebcastSchema,
  })
  .get('/district/:district_key/events', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DistrictModel.getDistrictEventsParams,
    headers: DistrictModel.getDistrictEventsHeaders,
    response: { 200: DistrictModel.getDistrictEventsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['district', 'event', 'list'],
      description: 'Gets a list of events in the given district.',
      operationId: 'getDistrictEvents',
      security: [{ apiKey: [] }],
    },
  })
  .get('/district/:district_key/events/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DistrictModel.getDistrictEventsKeysParams,
    headers: DistrictModel.getDistrictEventsKeysHeaders,
    response: { 200: DistrictModel.getDistrictEventsKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['district', 'event', 'list'],
      description: 'Gets a list of event keys for events in the given district.',
      operationId: 'getDistrictEventsKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/district/:district_key/events/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DistrictModel.getDistrictEventsSimpleParams,
    headers: DistrictModel.getDistrictEventsSimpleHeaders,
    response: {
      200: DistrictModel.getDistrictEventsSimpleResponse200,
      304: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['district', 'event', 'list'],
      description: 'Gets a short-form list of events in the given district.',
      operationId: 'getDistrictEventsSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/district/:district_key/rankings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DistrictModel.getDistrictRankingsParams,
    headers: DistrictModel.getDistrictRankingsHeaders,
    response: { 200: DistrictModel.getDistrictRankingsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['district', 'team', 'list'],
      description: 'Gets a list of team district rankings for the given district.',
      operationId: 'getDistrictRankings',
      security: [{ apiKey: [] }],
    },
  })
  .get('/district/:district_key/teams', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DistrictModel.getDistrictTeamsParams,
    headers: DistrictModel.getDistrictTeamsHeaders,
    response: { 200: DistrictModel.getDistrictTeamsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['district', 'team', 'list'],
      description: 'Gets a list of `Team` objects that competed in events in the given district.',
      operationId: 'getDistrictTeams',
      security: [{ apiKey: [] }],
    },
  })
  .get('/district/:district_key/teams/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DistrictModel.getDistrictTeamsKeysParams,
    headers: DistrictModel.getDistrictTeamsKeysHeaders,
    response: { 200: DistrictModel.getDistrictTeamsKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['district', 'team', 'list'],
      description: 'Gets a list of `Team` objects that competed in events in the given district.',
      operationId: 'getDistrictTeamsKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/district/:district_key/teams/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: DistrictModel.getDistrictTeamsSimpleParams,
    headers: DistrictModel.getDistrictTeamsSimpleHeaders,
    response: {
      200: DistrictModel.getDistrictTeamsSimpleResponse200,
      304: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['district', 'team', 'list'],
      description:
        'Gets a short-form list of `Team` objects that competed in events in the given district.',
      operationId: 'getDistrictTeamsSimple',
      security: [{ apiKey: [] }],
    },
  })
