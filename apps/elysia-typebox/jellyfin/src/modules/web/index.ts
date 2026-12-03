import { Elysia, t } from 'elysia'
import { ConfigurationPageInfoSchema, ProblemDetailsSchema } from '../../components/schemas'
import { WebModel } from './model'

export const web = new Elysia()
  .model({
    ConfigurationPageInfo: ConfigurationPageInfoSchema,
    ProblemDetails: ProblemDetailsSchema,
  })
  .get('/web/ConfigurationPage', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebModel.GetDashboardConfigurationPageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails', 503: t.Void() },
    detail: {
      tags: ['Plugin'],
      summary: 'Gets a dashboard configuration page.',
      operationId: 'GetDashboardConfigurationPage',
    },
  })
  .get('/web/ConfigurationPages', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebModel.GetConfigurationPagesQuery,
    response: {
      200: WebModel.GetConfigurationPagesResponse200,
      401: t.Void(),
      403: t.Void(),
      404: 'ProblemDetails',
      503: t.Void(),
    },
    detail: {
      tags: ['Plugin'],
      summary: 'Gets the configuration pages.',
      operationId: 'GetConfigurationPages',
      security: [{ CustomAuthentication: ['RequiresElevation'] }],
    },
  })
