import { Elysia, t } from 'elysia'
import {
  BroadcastCustomPointsSchema,
  BroadcastCustomPointsPerColorSchema,
  BroadcastCustomScoringSchema,
  BroadcastGameEntrySchema,
  BroadcastGroupSchema,
  BroadcastGroupTourSchema,
  BroadcastPhotosSchema,
  BroadcastPlayerEntrySchema,
  BroadcastPlayerEntryWithFideAndGamesSchema,
  BroadcastPlayerPerformanceSchema,
  BroadcastPlayerTiebreakSchema,
  BroadcastPlayerWithFedSchema,
  BroadcastPointStrSchema,
  BroadcastRoundSchema,
  BroadcastRoundFormNameSchema,
  BroadcastRoundGameSchema,
  BroadcastRoundInfoSchema,
  BroadcastRoundNewSchema,
  BroadcastRoundStudyInfoSchema,
  BroadcastTeamLeaderboardEntrySchema,
  BroadcastTeamPOVMatchEntrySchema,
  BroadcastTiebreakExtendedCodeSchema,
  BroadcastTourSchema,
  BroadcastTourInfoSchema,
  BroadcastWithRoundsSchema,
  ErrorSchema,
  FideTimeControlSchema,
  FlairSchema,
  GameColorSchema,
  LightUserSchema,
  NotFoundSchema,
  OkSchema,
  PatronSchema,
  PatronColorSchema,
  StatByFideTCSchema,
  TitleSchema,
} from '../../components/schemas'
import { BroadcastModel } from './model'

export const broadcast = new Elysia()
  .model({
    BroadcastCustomPoints: BroadcastCustomPointsSchema,
    BroadcastCustomPointsPerColor: BroadcastCustomPointsPerColorSchema,
    BroadcastCustomScoring: BroadcastCustomScoringSchema,
    BroadcastGameEntry: BroadcastGameEntrySchema,
    BroadcastGroup: BroadcastGroupSchema,
    BroadcastGroupTour: BroadcastGroupTourSchema,
    BroadcastPhotos: BroadcastPhotosSchema,
    BroadcastPlayerEntry: BroadcastPlayerEntrySchema,
    BroadcastPlayerEntryWithFideAndGames: BroadcastPlayerEntryWithFideAndGamesSchema,
    BroadcastPlayerPerformance: BroadcastPlayerPerformanceSchema,
    BroadcastPlayerTiebreak: BroadcastPlayerTiebreakSchema,
    BroadcastPlayerWithFed: BroadcastPlayerWithFedSchema,
    BroadcastPointStr: BroadcastPointStrSchema,
    BroadcastRound: BroadcastRoundSchema,
    BroadcastRoundFormName: BroadcastRoundFormNameSchema,
    BroadcastRoundGame: BroadcastRoundGameSchema,
    BroadcastRoundInfo: BroadcastRoundInfoSchema,
    BroadcastRoundNew: BroadcastRoundNewSchema,
    BroadcastRoundStudyInfo: BroadcastRoundStudyInfoSchema,
    BroadcastTeamLeaderboardEntry: BroadcastTeamLeaderboardEntrySchema,
    BroadcastTeamPOVMatchEntry: BroadcastTeamPOVMatchEntrySchema,
    BroadcastTiebreakExtendedCode: BroadcastTiebreakExtendedCodeSchema,
    BroadcastTour: BroadcastTourSchema,
    BroadcastTourInfo: BroadcastTourInfoSchema,
    BroadcastWithRounds: BroadcastWithRoundsSchema,
    Error: ErrorSchema,
    FideTimeControl: FideTimeControlSchema,
    Flair: FlairSchema,
    GameColor: GameColorSchema,
    LightUser: LightUserSchema,
    NotFound: NotFoundSchema,
    Ok: OkSchema,
    Patron: PatronSchema,
    PatronColor: PatronColorSchema,
    StatByFideTC: StatByFideTCSchema,
    Title: TitleSchema,
  })
  .post('/broadcast/new', ({ body }) => { throw new Error('Not implemented') }, {
    body: BroadcastModel.broadcastTourCreateBody,
    response: { 200: 'BroadcastWithRounds', 400: 'Error' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Create a broadcast tournament',
      description:
        'Create a new broadcast tournament to relay external games.\nThis endpoint accepts the same form data as the [web form](https://lichess.org/broadcast/new).\n',
      operationId: 'broadcastTourCreate',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
  .get('/broadcast/:broadcastTournamentId/players', ({ params }) => { throw new Error('Not implemented') }, {
    params: BroadcastModel.broadcastPlayersGetParams,
    response: { 200: BroadcastModel.broadcastPlayersGetResponse200 },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Get players of a broadcast',
      description: 'Get the list of players of a broadcast tournament, if available.\n',
      operationId: 'broadcastPlayersGet',
    },
  })
  .get('/broadcast/:broadcastTournamentId/players/:playerId', ({ params }) => { throw new Error('Not implemented') }, {
    params: BroadcastModel.broadcastPlayerGetParams,
    response: { 200: 'BroadcastPlayerEntryWithFideAndGames', 404: 'NotFound' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Get a player of a broadcast',
      description:
        'Get the details of a specific player and their games from a broadcast tournament.\n',
      operationId: 'broadcastPlayerGet',
    },
  })
  .get('/broadcast/:broadcastTournamentId/teams/standings', ({ params }) => { throw new Error('Not implemented') }, {
    params: BroadcastModel.broadcastTeamLeaderboardGetParams,
    response: { 200: BroadcastModel.broadcastTeamLeaderboardGetResponse200, 404: t.Void() },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Get the team leaderboard of a broadcast',
      description: 'Get the team leaderboard of a broadcast tournament, if available.\n',
      operationId: 'broadcastTeamLeaderboardGet',
    },
  })
  .post('/broadcast/:broadcastTournamentId/edit', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BroadcastModel.broadcastTourUpdateParams,
    body: BroadcastModel.broadcastTourUpdateBody,
    response: { 200: 'Ok', 400: 'Error' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Update your broadcast tournament',
      description:
        'Update information about a broadcast tournament that you created.\nThis endpoint accepts the same form data as the web form.\nAll fields must be populated with data. Missing fields will override the broadcast with empty data.\n',
      operationId: 'broadcastTourUpdate',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
  .post('/broadcast/:broadcastTournamentId/new', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: BroadcastModel.broadcastRoundCreateParams,
    body: BroadcastModel.broadcastRoundCreateBody,
    response: { 200: 'BroadcastRoundNew', 400: 'Error' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Create a broadcast round',
      description:
        'Create a new broadcast round to relay external games.\nThis endpoint accepts the same form data as the web form.\n\nChoose one between `syncUrl`, `syncUrls`, `syncIds` and `syncUsers`, if it is missing, the broadcast needs to be fed by [pushing PGN to it](#tag/broadcasts/POST/api/broadcast/round/{broadcastRoundId}/push)\n',
      operationId: 'broadcastRoundCreate',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
  .post('/broadcast/round/:broadcastRoundId/edit', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: BroadcastModel.broadcastRoundUpdateParams,
    query: BroadcastModel.broadcastRoundUpdateQuery,
    body: BroadcastModel.broadcastRoundUpdateBody,
    response: { 200: 'BroadcastRound', 400: 'Error' },
    detail: {
      tags: ['Broadcasts'],
      summary: 'Update a broadcast round',
      description:
        'Update information about a broadcast round.\nThis endpoint accepts the same form data as the web form.\nAll fields must be populated with data. Missing fields will override the broadcast with empty data.\nFor instance, if you omit `startDate`, then any pre-existing start date will be removed.\n',
      operationId: 'broadcastRoundUpdate',
      security: [{ OAuth2: ['study:write'] }],
    },
  })
