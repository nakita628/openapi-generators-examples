import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Schema } from 'effect'
import {
  CmcdReportBodySchema,
  PlaybackMetricsSchema,
  _204Response,
  _400Response,
} from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/cmcd',
    describeRoute({
      summary: 'CMCD collector accepting a report as a query parameter',
      operationId: 'ReportCmcdQuery',
      tags: ['Internal'],
      responses: { '200': { description: 'Report accepted' }, '400': _400Response },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ CMCD: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metrics/cmcd',
    describeRoute({
      summary: 'CMCD collector accepting event and response mode playback reports',
      description:
        'Reporting modes are defined by CMCD v2 (CTA-5004-A). CMCD v1 has no reporting modes, v1 request mode data is collected directly from the media requests it decorates. The collector maps any known CMCD keys it receives and does not reject reports based on their version.',
      operationId: 'ReportCmcd',
      tags: ['Internal'],
      responses: { '200': { description: 'Report accepted' }, '400': _400Response },
    }),
    validator('json', Schema.toStandardSchemaV1(CmcdReportBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options(
    '/metrics/cmcd',
    describeRoute({
      operationId: 'ReportCmcdOptions',
      tags: ['Objects', 'Internal'],
      responses: { '204': _204Response },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metrics/playback',
    describeRoute({
      summary: 'Save video playback metrics for future video health recording',
      description:
        'Deprecated in favor of the CMCD collector at /metrics/cmcd, which accepts standard CMCD v2 (CTA-5004-A) reports. This endpoint remains functional for existing clients.',
      deprecated: true,
      operationId: 'ReportPlaybackMetrics',
      tags: ['Internal'],
      responses: { '200': { description: 'Metrics successfully recorded' }, '400': _400Response },
    }),
    validator('json', Schema.toStandardSchemaV1(PlaybackMetricsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
