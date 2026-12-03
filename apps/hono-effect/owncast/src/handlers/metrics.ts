import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { CmcdReportBodySchema, PlaybackMetricsSchema } from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/cmcd',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ CMCD: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/metrics/cmcd',
    sValidator('json', Schema.toStandardSchemaV1(CmcdReportBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/metrics/cmcd', (c) => { throw new Error('Not implemented') })
  .post(
    '/metrics/playback',
    sValidator('json', Schema.toStandardSchemaV1(PlaybackMetricsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
