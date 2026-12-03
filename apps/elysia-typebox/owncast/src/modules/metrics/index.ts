import { Elysia, t } from 'elysia'
import {
  BaseAPIResponseSchema,
  CmcdReportSchema,
  CmcdReportBodySchema,
  PlaybackMetricsSchema,
} from '../../components/schemas'
import { MetricsModel } from './model'

export const metrics = new Elysia()
  .model({
    BaseAPIResponse: BaseAPIResponseSchema,
    CmcdReport: CmcdReportSchema,
    CmcdReportBody: CmcdReportBodySchema,
    PlaybackMetrics: PlaybackMetricsSchema,
  })
  .get('/metrics/cmcd', ({ query }) => { throw new Error('Not implemented') }, {
    query: MetricsModel.ReportCmcdQueryQuery,
    response: { 200: t.Void(), 400: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal'],
      summary: 'CMCD collector accepting a report as a query parameter',
      operationId: 'ReportCmcdQuery',
    },
  })
  .post('/metrics/cmcd', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'CmcdReportBody',
    response: { 200: t.Void(), 400: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal'],
      summary: 'CMCD collector accepting event and response mode playback reports',
      description:
        'Reporting modes are defined by CMCD v2 (CTA-5004-A). CMCD v1 has no reporting modes, v1 request mode data is collected directly from the media requests it decorates. The collector maps any known CMCD keys it receives and does not reject reports based on their version.',
      operationId: 'ReportCmcd',
    },
  })
  .options('/metrics/cmcd', () => { throw new Error('Not implemented') }, {
    response: { 204: t.Void() },
    detail: { tags: ['Objects', 'Internal'], operationId: 'ReportCmcdOptions' },
  })
  .post('/metrics/playback', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'PlaybackMetrics',
    response: { 200: t.Void(), 400: 'BaseAPIResponse' },
    detail: {
      tags: ['Internal'],
      summary: 'Save video playback metrics for future video health recording',
      description:
        'Deprecated in favor of the CMCD collector at /metrics/cmcd, which accepts standard CMCD v2 (CTA-5004-A) reports. This endpoint remains functional for existing clients.',
      operationId: 'ReportPlaybackMetrics',
    },
  })
