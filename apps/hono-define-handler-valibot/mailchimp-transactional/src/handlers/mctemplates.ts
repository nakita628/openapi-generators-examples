import { Hono } from 'hono'
import {
  postMctemplatesInfoHandler,
  postMctemplatesListHandler,
  postMctemplatesRenderHandler,
  postMctemplatesTimeSeriesHandler,
} from '../routes'

export const mctemplatesHandler = new Hono()
  .post(
    '/mctemplates/info',
    postMctemplatesInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mctemplates/list',
    postMctemplatesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mctemplates/render',
    postMctemplatesRenderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/mctemplates/time-series',
    postMctemplatesTimeSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
