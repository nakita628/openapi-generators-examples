import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { CmcdReportBodySchema, PlaybackMetricsSchema } from '../components'

export const metricsHandler = new Hono()
  .get('/metrics/cmcd', sValidator('query', v.partial(v.object({ CMCD: v.string() }))), (c) => { throw new Error('Not implemented') })
  .post('/metrics/cmcd', sValidator('json', CmcdReportBodySchema), (c) => { throw new Error('Not implemented') })
  .options('/metrics/cmcd', (c) => { throw new Error('Not implemented') })
  .post('/metrics/playback', sValidator('json', PlaybackMetricsSchema), (c) => { throw new Error('Not implemented') })
