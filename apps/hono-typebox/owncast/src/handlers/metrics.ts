import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { CmcdReportBodySchema, PlaybackMetricsSchema } from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/cmcd',
    tbValidator('query', Type.Object({ CMCD: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/metrics/cmcd', tbValidator('json', CmcdReportBodySchema), (c) => { throw new Error('Not implemented') })
  .options('/metrics/cmcd', (c) => { throw new Error('Not implemented') })
  .post('/metrics/playback', tbValidator('json', PlaybackMetricsSchema), (c) => { throw new Error('Not implemented') })
