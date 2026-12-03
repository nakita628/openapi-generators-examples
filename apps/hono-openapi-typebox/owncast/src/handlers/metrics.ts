import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CmcdReportBodySchema,
  PlaybackMetricsSchema,
  _204Response,
  _400Response,
} from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const metricsHandler = new Hono()
  .get(
    '/metrics/cmcd',
    describeRoute({
      summary: 'CMCD collector accepting a report as a query parameter',
      operationId: 'ReportCmcdQuery',
      tags: ['Internal'],
      responses: { '200': { description: 'Report accepted' }, '400': _400Response },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ CMCD: Type.Optional(Type.String()) }))),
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
    validator('json', toStandardSchemaV1(CmcdReportBodySchema)),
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
    validator('json', toStandardSchemaV1(PlaybackMetricsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
