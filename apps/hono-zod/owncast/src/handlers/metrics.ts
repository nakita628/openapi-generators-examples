import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { CmcdReportBodySchema, PlaybackMetricsSchema } from '../components'

export const metricsHandler = new Hono()
  .get(
    '/metrics/cmcd',
    sValidator('query', z.object({ CMCD: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/metrics/cmcd', sValidator('json', CmcdReportBodySchema), (c) => { throw new Error('Not implemented') })
  .options('/metrics/cmcd', (c) => { throw new Error('Not implemented') })
  .post('/metrics/playback', sValidator('json', PlaybackMetricsSchema), (c) => { throw new Error('Not implemented') })
