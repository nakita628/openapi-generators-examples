import { Elysia, t } from 'elysia'
import {
  ConfigurationPageInfoSchema,
  ConfigurationPageTypeSchema,
  ProblemDetailsSchema,
} from '../../components/schemas'
import { WebModel } from './model'

export const web = new Elysia()
  .model({
    ConfigurationPageInfo: ConfigurationPageInfoSchema,
    ConfigurationPageType: ConfigurationPageTypeSchema,
    ProblemDetails: ProblemDetailsSchema,
  })
  .get('/web/ConfigurationPage', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebModel.GetDashboardConfigurationPageQuery,
    response: { 200: t.Void(), 404: 'ProblemDetails' },
    detail: {
      tags: ['Dashboard'],
      summary: 'Gets a dashboard configuration page.',
      operationId: 'GetDashboardConfigurationPage',
    },
  })
  .get('/web/ConfigurationPages', ({ query }) => { throw new Error('Not implemented') }, {
    query: WebModel.GetConfigurationPagesQuery,
    response: { 200: WebModel.GetConfigurationPagesResponse200, 404: 'ProblemDetails' },
    detail: {
      tags: ['Dashboard'],
      summary: 'Gets the configuration pages.',
      operationId: 'GetConfigurationPages',
    },
  })
