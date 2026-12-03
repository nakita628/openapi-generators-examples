import { Elysia, t } from 'elysia'
import {
  AwardSchema,
  AwardRecipientSchema,
  DistrictListSchema,
  EliminationAllianceSchema,
  EventSchema,
  EventDistrictPointsSchema,
  EventInsightsSchema,
  EventOPRsSchema,
  EventPredictionsSchema,
  EventRankingSchema,
  EventSimpleSchema,
  MatchSchema,
  MatchSimpleSchema,
  MatchAllianceSchema,
  TeamSchema,
  TeamEventStatusSchema,
  TeamEventStatusAllianceSchema,
  TeamEventStatusAllianceBackupSchema,
  TeamEventStatusPlayoffSchema,
  TeamEventStatusRankSchema,
  TeamSimpleSchema,
  WLTRecordSchema,
  WebcastSchema,
} from '../../components/schemas'
import { EventModel } from './model'

export const event = new Elysia()
  .model({
    Award: AwardSchema,
    AwardRecipient: AwardRecipientSchema,
    DistrictList: DistrictListSchema,
    EliminationAlliance: EliminationAllianceSchema,
    Event: EventSchema,
    EventDistrictPoints: EventDistrictPointsSchema,
    EventInsights: EventInsightsSchema,
    EventOPRs: EventOPRsSchema,
    EventPredictions: EventPredictionsSchema,
    EventRanking: EventRankingSchema,
    EventSimple: EventSimpleSchema,
    Match: MatchSchema,
    MatchSimple: MatchSimpleSchema,
    MatchAlliance: MatchAllianceSchema,
    Team: TeamSchema,
    TeamEventStatus: TeamEventStatusSchema,
    TeamEventStatusAlliance: TeamEventStatusAllianceSchema,
    TeamEventStatusAllianceBackup: TeamEventStatusAllianceBackupSchema,
    TeamEventStatusPlayoff: TeamEventStatusPlayoffSchema,
    TeamEventStatusRank: TeamEventStatusRankSchema,
    TeamSimple: TeamSimpleSchema,
    WLTRecord: WLTRecordSchema,
    Webcast: WebcastSchema,
  })
  .get('/event/:event_key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventParams,
    headers: EventModel.getEventHeaders,
    response: { 200: 'Event', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event'],
      description: 'Gets an Event.',
      operationId: 'getEvent',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/alliances', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventAlliancesParams,
    headers: EventModel.getEventAlliancesHeaders,
    response: { 200: EventModel.getEventAlliancesResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event'],
      description: 'Gets a list of Elimination Alliances for the given Event.',
      operationId: 'getEventAlliances',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/awards', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventAwardsParams,
    headers: EventModel.getEventAwardsHeaders,
    response: { 200: EventModel.getEventAwardsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event'],
      description: 'Gets a list of awards from the given event.',
      operationId: 'getEventAwards',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/district_points', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventDistrictPointsParams,
    headers: EventModel.getEventDistrictPointsHeaders,
    response: { 200: 'EventDistrictPoints', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'district'],
      description: 'Gets a list of team rankings for the Event.',
      operationId: 'getEventDistrictPoints',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/insights', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventInsightsParams,
    headers: EventModel.getEventInsightsHeaders,
    response: { 200: 'EventInsights', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event'],
      description: 'Gets a set of Event-specific insights for the given Event.',
      operationId: 'getEventInsights',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/matches', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventMatchesParams,
    headers: EventModel.getEventMatchesHeaders,
    response: { 200: EventModel.getEventMatchesResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'match'],
      description: 'Gets a list of matches for the given event.',
      operationId: 'getEventMatches',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/matches/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventMatchesKeysParams,
    headers: EventModel.getEventMatchesKeysHeaders,
    response: { 200: EventModel.getEventMatchesKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'match'],
      description: 'Gets a list of match keys for the given event.',
      operationId: 'getEventMatchesKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/matches/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventMatchesSimpleParams,
    headers: EventModel.getEventMatchesSimpleHeaders,
    response: { 200: EventModel.getEventMatchesSimpleResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'match'],
      description: 'Gets a short-form list of matches for the given event.',
      operationId: 'getEventMatchesSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/matches/timeseries', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventMatchTimeseriesParams,
    headers: EventModel.getEventMatchTimeseriesHeaders,
    response: { 200: EventModel.getEventMatchTimeseriesResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'match'],
      description:
        'Gets an array of Match Keys for the given event key that have timeseries data. Returns an empty array if no matches have timeseries data.\n*WARNING:* This is *not* official data, and is subject to a significant possibility of error, or missing data. Do not rely on this data for any purpose. In fact, pretend we made it up.\n*WARNING:* This endpoint and corresponding data models are under *active development* and may change at any time, including in breaking ways.',
      operationId: 'getEventMatchTimeseries',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/oprs', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventOPRsParams,
    headers: EventModel.getEventOPRsHeaders,
    response: { 200: 'EventOPRs', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event'],
      description: 'Gets a set of Event OPRs (including OPR, DPR, and CCWM) for the given Event.',
      operationId: 'getEventOPRs',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/predictions', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventPredictionsParams,
    headers: EventModel.getEventPredictionsHeaders,
    response: { 200: 'EventPredictions', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event'],
      description:
        'Gets information on TBA-generated predictions for the given Event. Contains year-specific information. *WARNING* This endpoint is currently under development and may change at any time.',
      operationId: 'getEventPredictions',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/rankings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventRankingsParams,
    headers: EventModel.getEventRankingsHeaders,
    response: { 200: 'EventRanking', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event'],
      description: 'Gets a list of team rankings for the Event.',
      operationId: 'getEventRankings',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventSimpleParams,
    headers: EventModel.getEventSimpleHeaders,
    response: { 200: 'EventSimple', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event'],
      description: 'Gets a short-form Event.',
      operationId: 'getEventSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/teams', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventTeamsParams,
    headers: EventModel.getEventTeamsHeaders,
    response: { 200: EventModel.getEventTeamsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'team', 'list'],
      description: 'Gets a list of `Team` objects that competed in the given event.',
      operationId: 'getEventTeams',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/teams/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventTeamsKeysParams,
    headers: EventModel.getEventTeamsKeysHeaders,
    response: { 200: EventModel.getEventTeamsKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'team', 'list'],
      description: 'Gets a list of `Team` keys that competed in the given event.',
      operationId: 'getEventTeamsKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/teams/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventTeamsSimpleParams,
    headers: EventModel.getEventTeamsSimpleHeaders,
    response: { 200: EventModel.getEventTeamsSimpleResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'team', 'list'],
      description: 'Gets a short-form list of `Team` objects that competed in the given event.',
      operationId: 'getEventTeamsSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/event/:event_key/teams/statuses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: EventModel.getEventTeamsStatusesParams,
    headers: EventModel.getEventTeamsStatusesHeaders,
    response: { 200: EventModel.getEventTeamsStatusesResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['event', 'team', 'list'],
      description:
        'Gets a key-value list of the event statuses for teams competing at the given event.',
      operationId: 'getEventTeamsStatuses',
      security: [{ apiKey: [] }],
    },
  })
