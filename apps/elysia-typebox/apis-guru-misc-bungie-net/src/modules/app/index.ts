import { Elysia, t } from 'elysia'
import { AppModel } from './model'

export const app = new Elysia()
  .get('/App/ApiUsage/:applicationId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: AppModel.AppGetApplicationApiUsageParams,
    query: AppModel.AppGetApplicationApiUsageQuery,
    response: { 200: t.Void() },
    detail: {
      tags: ['App'],
      description:
        'Get API usage by application for time frame specified. You can go as far back as 30 days ago, and can ask for up to a 48 hour window of time in a single request. You must be authenticated with at least the ReadUserData permission to access this endpoint.',
      operationId: 'App.GetApplicationApiUsage',
      security: [{ oauth2: ['ReadUserData'] }],
    },
  })
  .get('/App/FirstParty', () => { throw new Error('Not implemented') }, {
    response: { 200: t.Void() },
    detail: {
      tags: ['App'],
      description: 'Get list of applications created by Bungie.',
      operationId: 'App.GetBungieApplications',
    },
  })
