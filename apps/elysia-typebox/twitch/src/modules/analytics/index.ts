import { Elysia, t } from 'elysia'
import {
  ExtensionAnalyticsSchema,
  GameAnalyticsSchema,
  GetExtensionAnalyticsResponseSchema,
  GetGameAnalyticsResponseSchema,
} from '../../components/schemas'
import { AnalyticsModel } from './model'

export const analytics = new Elysia()
  .model({
    ExtensionAnalytics: ExtensionAnalyticsSchema,
    GameAnalytics: GameAnalyticsSchema,
    GetExtensionAnalyticsResponse: GetExtensionAnalyticsResponseSchema,
    GetGameAnalyticsResponse: GetGameAnalyticsResponseSchema,
  })
  .get('/analytics/extensions', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnalyticsModel.getExtensionAnalyticsQuery,
    response: { 200: 'GetExtensionAnalyticsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Analytics'],
      summary: 'Gets an analytics report for one or more extensions.',
      description:
        'Gets an analytics report for one or more extensions. The response contains the URLs used to download the reports (CSV files). [Learn More](https://dev.twitch.tv/docs/insights)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **analytics:read:extensions** scope.',
      operationId: 'get-extension-analytics',
      security: [{ twitch_auth: ['analytics:read:extensions'] }],
    },
  })
  .get('/analytics/games', ({ query }) => { throw new Error('Not implemented') }, {
    query: AnalyticsModel.getGameAnalyticsQuery,
    response: { 200: 'GetGameAnalyticsResponse', 400: t.Void(), 401: t.Void(), 404: t.Void() },
    detail: {
      tags: ['Analytics'],
      summary: 'Gets an analytics report for one or more games.',
      description:
        'Gets an analytics report for one or more games. The response contains the URLs used to download the reports (CSV files). [Learn more](https://dev.twitch.tv/docs/insights)\n\n__Authorization:__\n\nRequires a [user access token](https://dev.twitch.tv/docs/authentication#user-access-tokens) that includes the **analytics:read:games** scope.',
      operationId: 'get-game-analytics',
      security: [{ twitch_auth: ['analytics:read:games'] }],
    },
  })
