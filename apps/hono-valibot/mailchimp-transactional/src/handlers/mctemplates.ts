import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import {
  MctemplatesInfoRequestSchema,
  MctemplatesListRequestSchema,
  MctemplatesRenderRequestSchema,
  MctemplatesTimeSeriesRequestSchema,
} from '../components'

export const mctemplatesHandler = new Hono()
  .post('/mctemplates/info', sValidator('json', MctemplatesInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/mctemplates/list', sValidator('json', MctemplatesListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/mctemplates/render', sValidator('json', MctemplatesRenderRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/mctemplates/time-series',
    sValidator('json', MctemplatesTimeSeriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
