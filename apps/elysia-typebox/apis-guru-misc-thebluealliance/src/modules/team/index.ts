import { Elysia, t } from 'elysia'
import {
  AwardSchema,
  AwardRecipientSchema,
  DistrictListSchema,
  EventSchema,
  EventSimpleSchema,
  MatchSchema,
  MatchSimpleSchema,
  MatchAllianceSchema,
  MediaSchema,
  TeamSchema,
  TeamEventStatusSchema,
  TeamEventStatusAllianceSchema,
  TeamEventStatusAllianceBackupSchema,
  TeamEventStatusPlayoffSchema,
  TeamEventStatusRankSchema,
  TeamRobotSchema,
  TeamSimpleSchema,
  WLTRecordSchema,
  WebcastSchema,
} from '../../components/schemas'
import { TeamModel } from './model'

export const team = new Elysia()
  .model({
    Award: AwardSchema,
    AwardRecipient: AwardRecipientSchema,
    DistrictList: DistrictListSchema,
    Event: EventSchema,
    EventSimple: EventSimpleSchema,
    Match: MatchSchema,
    MatchSimple: MatchSimpleSchema,
    MatchAlliance: MatchAllianceSchema,
    Media: MediaSchema,
    Team: TeamSchema,
    TeamEventStatus: TeamEventStatusSchema,
    TeamEventStatusAlliance: TeamEventStatusAllianceSchema,
    TeamEventStatusAllianceBackup: TeamEventStatusAllianceBackupSchema,
    TeamEventStatusPlayoff: TeamEventStatusPlayoffSchema,
    TeamEventStatusRank: TeamEventStatusRankSchema,
    TeamRobot: TeamRobotSchema,
    TeamSimple: TeamSimpleSchema,
    WLTRecord: WLTRecordSchema,
    Webcast: WebcastSchema,
  })
  .get('/team/:team_key', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamParams,
    headers: TeamModel.getTeamHeaders,
    response: { 200: 'Team', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team'],
      description: 'Gets a `Team` object for the team referenced by the given key.',
      operationId: 'getTeam',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/awards', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamAwardsParams,
    headers: TeamModel.getTeamAwardsHeaders,
    response: { 200: TeamModel.getTeamAwardsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team'],
      description: 'Gets a list of awards the given team has won.',
      operationId: 'getTeamAwards',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/awards/:year', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamAwardsByYearParams,
    headers: TeamModel.getTeamAwardsByYearHeaders,
    response: { 200: TeamModel.getTeamAwardsByYearResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team'],
      description: 'Gets a list of awards the given team has won in a given year.',
      operationId: 'getTeamAwardsByYear',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/districts', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamDistrictsParams,
    headers: TeamModel.getTeamDistrictsHeaders,
    response: { 200: TeamModel.getTeamDistrictsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'district'],
      description:
        'Gets an array of districts representing each year the team was in a district. Will return an empty array if the team was never in a district.',
      operationId: 'getTeamDistricts',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/event/:event_key/awards', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventAwardsParams,
    headers: TeamModel.getTeamEventAwardsHeaders,
    response: { 200: TeamModel.getTeamEventAwardsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event'],
      description: 'Gets a list of awards the given team won at the given event.',
      operationId: 'getTeamEventAwards',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/event/:event_key/matches', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventMatchesParams,
    headers: TeamModel.getTeamEventMatchesHeaders,
    response: { 200: TeamModel.getTeamEventMatchesResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event', 'match'],
      description: 'Gets a list of matches for the given team and event.',
      operationId: 'getTeamEventMatches',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/event/:event_key/matches/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventMatchesKeysParams,
    headers: TeamModel.getTeamEventMatchesKeysHeaders,
    response: { 200: TeamModel.getTeamEventMatchesKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event', 'match'],
      description: 'Gets a list of match keys for matches for the given team and event.',
      operationId: 'getTeamEventMatchesKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/event/:event_key/matches/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventMatchesSimpleParams,
    headers: TeamModel.getTeamEventMatchesSimpleHeaders,
    response: { 200: TeamModel.getTeamEventMatchesSimpleResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event', 'match'],
      description: 'Gets a short-form list of matches for the given team and event.',
      operationId: 'getTeamEventMatchesSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/event/:event_key/status', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventStatusParams,
    headers: TeamModel.getTeamEventStatusHeaders,
    response: { 200: 'TeamEventStatus', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event'],
      description: 'Gets the competition rank and status of the team at the given event.',
      operationId: 'getTeamEventStatus',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/events', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventsParams,
    headers: TeamModel.getTeamEventsHeaders,
    response: { 200: TeamModel.getTeamEventsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event'],
      description: 'Gets a list of all events this team has competed at.',
      operationId: 'getTeamEvents',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/events/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventsKeysParams,
    headers: TeamModel.getTeamEventsKeysHeaders,
    response: { 200: TeamModel.getTeamEventsKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event'],
      description: 'Gets a list of the event keys for all events this team has competed at.',
      operationId: 'getTeamEventsKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/events/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventsSimpleParams,
    headers: TeamModel.getTeamEventsSimpleHeaders,
    response: { 200: TeamModel.getTeamEventsSimpleResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event'],
      description: 'Gets a short-form list of all events this team has competed at.',
      operationId: 'getTeamEventsSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/events/:year', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventsByYearParams,
    headers: TeamModel.getTeamEventsByYearHeaders,
    response: { 200: TeamModel.getTeamEventsByYearResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event'],
      description: 'Gets a list of events this team has competed at in the given year.',
      operationId: 'getTeamEventsByYear',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/events/:year/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventsByYearKeysParams,
    headers: TeamModel.getTeamEventsByYearKeysHeaders,
    response: { 200: TeamModel.getTeamEventsByYearKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event'],
      description:
        'Gets a list of the event keys for events this team has competed at in the given year.',
      operationId: 'getTeamEventsByYearKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/events/:year/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventsByYearSimpleParams,
    headers: TeamModel.getTeamEventsByYearSimpleHeaders,
    response: { 200: TeamModel.getTeamEventsByYearSimpleResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'event'],
      description: 'Gets a short-form list of events this team has competed at in the given year.',
      operationId: 'getTeamEventsByYearSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/events/:year/statuses', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamEventsStatusesByYearParams,
    headers: TeamModel.getTeamEventsStatusesByYearHeaders,
    response: {
      200: TeamModel.getTeamEventsStatusesByYearResponse200,
      304: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['list', 'team', 'event'],
      description:
        'Gets a key-value list of the event statuses for events this team has competed at in the given year.',
      operationId: 'getTeamEventsStatusesByYear',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/matches/:year', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamMatchesByYearParams,
    headers: TeamModel.getTeamMatchesByYearHeaders,
    response: { 200: TeamModel.getTeamMatchesByYearResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'match'],
      description: 'Gets a list of matches for the given team and year.',
      operationId: 'getTeamMatchesByYear',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/matches/:year/keys', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamMatchesByYearKeysParams,
    headers: TeamModel.getTeamMatchesByYearKeysHeaders,
    response: { 200: TeamModel.getTeamMatchesByYearKeysResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team', 'match'],
      description: 'Gets a list of match keys for matches for the given team and year.',
      operationId: 'getTeamMatchesByYearKeys',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/matches/:year/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamMatchesByYearSimpleParams,
    headers: TeamModel.getTeamMatchesByYearSimpleHeaders,
    response: {
      200: TeamModel.getTeamMatchesByYearSimpleResponse200,
      304: t.Void(),
      401: t.Void(),
    },
    detail: {
      tags: ['team', 'match'],
      description: 'Gets a short-form list of matches for the given team and year.',
      operationId: 'getTeamMatchesByYearSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/media/tag/:media_tag', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamMediaByTagParams,
    headers: TeamModel.getTeamMediaByTagHeaders,
    response: { 200: TeamModel.getTeamMediaByTagResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team'],
      description: 'Gets a list of Media (videos / pictures) for the given team and tag.',
      operationId: 'getTeamMediaByTag',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/media/tag/:media_tag/:year', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamMediaByTagYearParams,
    headers: TeamModel.getTeamMediaByTagYearHeaders,
    response: { 200: TeamModel.getTeamMediaByTagYearResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team'],
      description: 'Gets a list of Media (videos / pictures) for the given team, tag and year.',
      operationId: 'getTeamMediaByTagYear',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/media/:year', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamMediaByYearParams,
    headers: TeamModel.getTeamMediaByYearHeaders,
    response: { 200: TeamModel.getTeamMediaByYearResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team'],
      description: 'Gets a list of Media (videos / pictures) for the given team and year.',
      operationId: 'getTeamMediaByYear',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/robots', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamRobotsParams,
    headers: TeamModel.getTeamRobotsHeaders,
    response: { 200: TeamModel.getTeamRobotsResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team'],
      description:
        'Gets a list of year and robot name pairs for each year that a robot name was provided. Will return an empty array if the team has never named a robot.',
      operationId: 'getTeamRobots',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/simple', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamSimpleParams,
    headers: TeamModel.getTeamSimpleHeaders,
    response: { 200: 'TeamSimple', 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team'],
      description: 'Gets a `Team_Simple` object for the team referenced by the given key.',
      operationId: 'getTeamSimple',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/social_media', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamSocialMediaParams,
    headers: TeamModel.getTeamSocialMediaHeaders,
    response: { 200: TeamModel.getTeamSocialMediaResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team'],
      description: 'Gets a list of Media (social media) for the given team.',
      operationId: 'getTeamSocialMedia',
      security: [{ apiKey: [] }],
    },
  })
  .get('/team/:team_key/years_participated', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: TeamModel.getTeamYearsParticipatedParams,
    headers: TeamModel.getTeamYearsParticipatedHeaders,
    response: { 200: TeamModel.getTeamYearsParticipatedResponse200, 304: t.Void(), 401: t.Void() },
    detail: {
      tags: ['team'],
      description:
        'Gets a list of years in which the team participated in at least one competition.',
      operationId: 'getTeamYearsParticipated',
      security: [{ apiKey: [] }],
    },
  })
