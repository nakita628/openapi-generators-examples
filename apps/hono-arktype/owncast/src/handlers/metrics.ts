import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CmcdReportBodySchema, PlaybackMetricsSchema } from '../components'

export const metricsHandler = new Hono()
  .get('/metrics/cmcd', sValidator('query', type({ 'CMCD?': 'string' })), (c) => { throw new Error('Not implemented') })
  .post('/metrics/cmcd', sValidator('json', CmcdReportBodySchema), (c) => { throw new Error('Not implemented') })
  .options('/metrics/cmcd', (c) => { throw new Error('Not implemented') })
  .post('/metrics/playback', sValidator('json', PlaybackMetricsSchema), (c) => { throw new Error('Not implemented') })
