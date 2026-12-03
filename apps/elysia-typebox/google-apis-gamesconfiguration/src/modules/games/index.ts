import { Elysia, t } from 'elysia'
import {
  AchievementConfigurationSchema,
  AchievementConfigurationDetailSchema,
  AchievementConfigurationListResponseSchema,
  GamesNumberAffixConfigurationSchema,
  GamesNumberFormatConfigurationSchema,
  LeaderboardConfigurationSchema,
  LeaderboardConfigurationDetailSchema,
  LeaderboardConfigurationListResponseSchema,
  LocalizedStringSchema,
  LocalizedStringBundleSchema,
} from '../../components/schemas'
import { GamesModel } from './model'

export const games = new Elysia()
  .model({
    AchievementConfiguration: AchievementConfigurationSchema,
    AchievementConfigurationDetail: AchievementConfigurationDetailSchema,
    AchievementConfigurationListResponse: AchievementConfigurationListResponseSchema,
    GamesNumberAffixConfiguration: GamesNumberAffixConfigurationSchema,
    GamesNumberFormatConfiguration: GamesNumberFormatConfigurationSchema,
    LeaderboardConfiguration: LeaderboardConfigurationSchema,
    LeaderboardConfigurationDetail: LeaderboardConfigurationDetailSchema,
    LeaderboardConfigurationListResponse: LeaderboardConfigurationListResponseSchema,
    LocalizedString: LocalizedStringSchema,
    LocalizedStringBundle: LocalizedStringBundleSchema,
  })
  .get('/games/v1configuration/achievements/:achievementId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesConfigurationAchievementConfigurationsGetParams,
    query: GamesModel.gamesConfigurationAchievementConfigurationsGetQuery,
    response: { 200: 'AchievementConfiguration' },
    detail: {
      tags: ['achievementConfigurations'],
      description: 'Retrieves the metadata of the achievement configuration with the given ID.',
      operationId: 'gamesConfiguration.achievementConfigurations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .put('/games/v1configuration/achievements/:achievementId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesConfigurationAchievementConfigurationsUpdateParams,
    query: GamesModel.gamesConfigurationAchievementConfigurationsUpdateQuery,
    body: 'AchievementConfiguration',
    response: { 200: 'AchievementConfiguration' },
    detail: {
      tags: ['achievementConfigurations'],
      description: 'Update the metadata of the achievement configuration with the given ID.',
      operationId: 'gamesConfiguration.achievementConfigurations.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .delete('/games/v1configuration/achievements/:achievementId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesConfigurationAchievementConfigurationsDeleteParams,
    query: GamesModel.gamesConfigurationAchievementConfigurationsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['achievementConfigurations'],
      description: 'Delete the achievement configuration with the given ID.',
      operationId: 'gamesConfiguration.achievementConfigurations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .get(
    '/games/v1configuration/applications/:applicationId/achievements',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GamesModel.gamesConfigurationAchievementConfigurationsListParams,
      query: GamesModel.gamesConfigurationAchievementConfigurationsListQuery,
      response: { 200: 'AchievementConfigurationListResponse' },
      detail: {
        tags: ['achievementConfigurations'],
        description: 'Returns a list of the achievement configurations in this application.',
        operationId: 'gamesConfiguration.achievementConfigurations.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/games/v1configuration/applications/:applicationId/achievements',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: GamesModel.gamesConfigurationAchievementConfigurationsInsertParams,
      query: GamesModel.gamesConfigurationAchievementConfigurationsInsertQuery,
      body: 'AchievementConfiguration',
      response: { 200: 'AchievementConfiguration' },
      detail: {
        tags: ['achievementConfigurations'],
        description: 'Insert a new achievement configuration in this application.',
        operationId: 'gamesConfiguration.achievementConfigurations.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get(
    '/games/v1configuration/applications/:applicationId/leaderboards',
    ({ params, query }) => { throw new Error('Not implemented') },
    {
      params: GamesModel.gamesConfigurationLeaderboardConfigurationsListParams,
      query: GamesModel.gamesConfigurationLeaderboardConfigurationsListQuery,
      response: { 200: 'LeaderboardConfigurationListResponse' },
      detail: {
        tags: ['leaderboardConfigurations'],
        description: 'Returns a list of the leaderboard configurations in this application.',
        operationId: 'gamesConfiguration.leaderboardConfigurations.list',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .post(
    '/games/v1configuration/applications/:applicationId/leaderboards',
    ({ params, query, body }) => { throw new Error('Not implemented') },
    {
      params: GamesModel.gamesConfigurationLeaderboardConfigurationsInsertParams,
      query: GamesModel.gamesConfigurationLeaderboardConfigurationsInsertQuery,
      body: 'LeaderboardConfiguration',
      response: { 200: 'LeaderboardConfiguration' },
      detail: {
        tags: ['leaderboardConfigurations'],
        description: 'Insert a new leaderboard configuration in this application.',
        operationId: 'gamesConfiguration.leaderboardConfigurations.insert',
        security: [
          {
            Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
            Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
          },
        ],
      },
    },
  )
  .get('/games/v1configuration/leaderboards/:leaderboardId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesConfigurationLeaderboardConfigurationsGetParams,
    query: GamesModel.gamesConfigurationLeaderboardConfigurationsGetQuery,
    response: { 200: 'LeaderboardConfiguration' },
    detail: {
      tags: ['leaderboardConfigurations'],
      description: 'Retrieves the metadata of the leaderboard configuration with the given ID.',
      operationId: 'gamesConfiguration.leaderboardConfigurations.get',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .put('/games/v1configuration/leaderboards/:leaderboardId', ({ params, query, body }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesConfigurationLeaderboardConfigurationsUpdateParams,
    query: GamesModel.gamesConfigurationLeaderboardConfigurationsUpdateQuery,
    body: 'LeaderboardConfiguration',
    response: { 200: 'LeaderboardConfiguration' },
    detail: {
      tags: ['leaderboardConfigurations'],
      description: 'Update the metadata of the leaderboard configuration with the given ID.',
      operationId: 'gamesConfiguration.leaderboardConfigurations.update',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
  .delete('/games/v1configuration/leaderboards/:leaderboardId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: GamesModel.gamesConfigurationLeaderboardConfigurationsDeleteParams,
    query: GamesModel.gamesConfigurationLeaderboardConfigurationsDeleteQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['leaderboardConfigurations'],
      description: 'Delete the leaderboard configuration with the given ID.',
      operationId: 'gamesConfiguration.leaderboardConfigurations.delete',
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/androidpublisher'],
          Oauth2c: ['https://www.googleapis.com/auth/androidpublisher'],
        },
      ],
    },
  })
