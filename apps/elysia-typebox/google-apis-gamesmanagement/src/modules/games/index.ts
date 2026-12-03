import { Elysia, t } from 'elysia'
import {
  AchievementResetAllResponseSchema,
  AchievementResetMultipleForAllRequestSchema,
  AchievementResetResponseSchema,
  EventsResetMultipleForAllRequestSchema,
  GamesPlayerExperienceInfoResourceSchema,
  GamesPlayerLevelResourceSchema,
  HiddenPlayerSchema,
  HiddenPlayerListSchema,
  PlayerSchema,
  PlayerScoreResetAllResponseSchema,
  PlayerScoreResetResponseSchema,
  ProfileSettingsSchema,
  ScoresResetMultipleForAllRequestSchema,
} from '../../components/schemas'
import { GamesModel } from './model'

export const games = new Elysia()
  .model({
    AchievementResetAllResponse: AchievementResetAllResponseSchema,
    AchievementResetMultipleForAllRequest: AchievementResetMultipleForAllRequestSchema,
    AchievementResetResponse: AchievementResetResponseSchema,
    EventsResetMultipleForAllRequest: EventsResetMultipleForAllRequestSchema,
    GamesPlayerExperienceInfoResource: GamesPlayerExperienceInfoResourceSchema,
    GamesPlayerLevelResource: GamesPlayerLevelResourceSchema,
    HiddenPlayer: HiddenPlayerSchema,
    HiddenPlayerList: HiddenPlayerListSchema,
    Player: PlayerSchema,
    PlayerScoreResetAllResponse: PlayerScoreResetAllResponseSchema,
    PlayerScoreResetResponse: PlayerScoreResetResponseSchema,
    ProfileSettings: ProfileSettingsSchema,
    ScoresResetMultipleForAllRequest: ScoresResetMultipleForAllRequestSchema,
  })
  .post('/games/v1management/achievements/reset', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesManagementAchievementsResetAllQuery,
    response: { 200: 'AchievementResetAllResponse' },
    detail: {
      tags: ['achievements'],
      description:
        'Resets all achievements for the currently authenticated player for your application. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.achievements.resetAll',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1management/achievements/resetAllForAllPlayers', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesManagementAchievementsResetAllForAllPlayersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['achievements'],
      description:
        'Resets all draft achievements for all players. This method is only available to user accounts for your developer console.',
      operationId: 'gamesManagement.achievements.resetAllForAllPlayers',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1management/achievements/resetMultipleForAllPlayers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesManagementAchievementsResetMultipleForAllPlayersQuery,
    body: 'AchievementResetMultipleForAllRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['achievements'],
      description:
        'Resets achievements with the given IDs for all players. This method is only available to user accounts for your developer console. Only draft achievements may be reset.',
      operationId: 'gamesManagement.achievements.resetMultipleForAllPlayers',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1management/achievements/:achievementId/reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesManagementAchievementsResetParams,
    query: GamesModel.gamesManagementAchievementsResetQuery,
    response: { 200: 'AchievementResetResponse' },
    detail: {
      tags: ['achievements'],
      description:
        'Resets the achievement with the given ID for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.achievements.reset',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post(
    '/games/v1management/achievements/:achievementId/resetForAllPlayers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GamesModel.gamesManagementAchievementsResetForAllPlayersParams,
      query: GamesModel.gamesManagementAchievementsResetForAllPlayersQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['achievements'],
        description:
          'Resets the achievement with the given ID for all players. This method is only available to user accounts for your developer console. Only draft achievements can be reset.',
        operationId: 'gamesManagement.achievements.resetForAllPlayers',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/games'],
            Oauth2c: ['https://www.googleapis.com/auth/games'],
          },
        ],
      },
    },
  )
  .get(
    '/games/v1management/applications/:applicationId/players/hidden',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GamesModel.gamesManagementApplicationsListHiddenParams,
      query: GamesModel.gamesManagementApplicationsListHiddenQuery,
      response: { 200: 'HiddenPlayerList' },
      detail: {
        tags: ['applications'],
        description:
          'Get the list of players hidden from the given application. This method is only available to user accounts for your developer console.',
        operationId: 'gamesManagement.applications.listHidden',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/games'],
            Oauth2c: ['https://www.googleapis.com/auth/games'],
          },
        ],
      },
    },
  )
  .post(
    '/games/v1management/applications/:applicationId/players/hidden/:playerId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GamesModel.gamesManagementPlayersHideParams,
      query: GamesModel.gamesManagementPlayersHideQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['players'],
        description:
          "Hide the given player's leaderboard scores from the given application. This method is only available to user accounts for your developer console.",
        operationId: 'gamesManagement.players.hide',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/games'],
            Oauth2c: ['https://www.googleapis.com/auth/games'],
          },
        ],
      },
    },
  )
  .delete(
    '/games/v1management/applications/:applicationId/players/hidden/:playerId',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GamesModel.gamesManagementPlayersUnhideParams,
      query: GamesModel.gamesManagementPlayersUnhideQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['players'],
        description:
          "Unhide the given player's leaderboard scores from the given application. This method is only available to user accounts for your developer console.",
        operationId: 'gamesManagement.players.unhide',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/games'],
            Oauth2c: ['https://www.googleapis.com/auth/games'],
          },
        ],
      },
    },
  )
  .post('/games/v1management/events/reset', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesManagementEventsResetAllQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['events'],
      description:
        'Resets all player progress on all events for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.events.resetAll',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1management/events/resetAllForAllPlayers', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesManagementEventsResetAllForAllPlayersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['events'],
      description:
        'Resets all draft events for all players. This method is only available to user accounts for your developer console.',
      operationId: 'gamesManagement.events.resetAllForAllPlayers',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1management/events/resetMultipleForAllPlayers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesManagementEventsResetMultipleForAllPlayersQuery,
    body: 'EventsResetMultipleForAllRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['events'],
      description:
        'Resets events with the given IDs for all players. This method is only available to user accounts for your developer console. Only draft events may be reset.',
      operationId: 'gamesManagement.events.resetMultipleForAllPlayers',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1management/events/:eventId/reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesManagementEventsResetParams,
    query: GamesModel.gamesManagementEventsResetQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['events'],
      description:
        'Resets all player progress on the event with the given ID for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.events.reset',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1management/events/:eventId/resetForAllPlayers', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesManagementEventsResetForAllPlayersParams,
    query: GamesModel.gamesManagementEventsResetForAllPlayersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['events'],
      description:
        'Resets the event with the given ID for all players. This method is only available to user accounts for your developer console. Only draft events can be reset.',
      operationId: 'gamesManagement.events.resetForAllPlayers',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1management/leaderboards/:leaderboardId/scores/reset', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesManagementScoresResetParams,
    query: GamesModel.gamesManagementScoresResetQuery,
    response: { 200: 'PlayerScoreResetResponse' },
    detail: {
      tags: ['scores'],
      description:
        'Resets scores for the leaderboard with the given ID for the currently authenticated player. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.scores.reset',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post(
    '/games/v1management/leaderboards/:leaderboardId/scores/resetForAllPlayers',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GamesModel.gamesManagementScoresResetForAllPlayersParams,
      query: GamesModel.gamesManagementScoresResetForAllPlayersQuery,
      response: { 200: t.Void() },
      detail: {
        tags: ['scores'],
        description:
          'Resets scores for the leaderboard with the given ID for all players. This method is only available to user accounts for your developer console. Only draft leaderboards can be reset.',
        operationId: 'gamesManagement.scores.resetForAllPlayers',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/games'],
            Oauth2c: ['https://www.googleapis.com/auth/games'],
          },
        ],
      },
    },
  )
  .post('/games/v1management/scores/reset', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesManagementScoresResetAllQuery,
    response: { 200: 'PlayerScoreResetAllResponse' },
    detail: {
      tags: ['scores'],
      description:
        'Resets all scores for all leaderboards for the currently authenticated players. This method is only accessible to whitelisted tester accounts for your application.',
      operationId: 'gamesManagement.scores.resetAll',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1management/scores/resetAllForAllPlayers', ({ query }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesManagementScoresResetAllForAllPlayersQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['scores'],
      description:
        'Resets scores for all draft leaderboards for all players. This method is only available to user accounts for your developer console.',
      operationId: 'gamesManagement.scores.resetAllForAllPlayers',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
  .post('/games/v1management/scores/resetMultipleForAllPlayers', ({ query, body }) => { throw new Error('Not implemented') }, {
    query: GamesModel.gamesManagementScoresResetMultipleForAllPlayersQuery,
    body: 'ScoresResetMultipleForAllRequest',
    response: { 200: t.Void() },
    detail: {
      tags: ['scores'],
      description:
        'Resets scores for the leaderboards with the given IDs for all players. This method is only available to user accounts for your developer console. Only draft leaderboards may be reset.',
      operationId: 'gamesManagement.scores.resetMultipleForAllPlayers',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/games'],
          Oauth2c: ['https://www.googleapis.com/auth/games'],
        },
      ],
    },
  })
