import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import {
  MctemplatesInfoRequestSchema,
  MctemplatesListRequestSchema,
  MctemplatesRenderRequestSchema,
  MctemplatesTimeSeriesRequestSchema,
} from '../components'

export const mctemplatesHandler = new Hono()
  .post('/mctemplates/info', tbValidator('json', MctemplatesInfoRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/mctemplates/list', tbValidator('json', MctemplatesListRequestSchema), (c) => { throw new Error('Not implemented') })
  .post('/mctemplates/render', tbValidator('json', MctemplatesRenderRequestSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/mctemplates/time-series',
    tbValidator('json', MctemplatesTimeSeriesRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
