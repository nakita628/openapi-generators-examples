import { Hono } from 'hono'
import {
  getCanvasDataSeriesHandler,
  getCanvasDataSummaryHandler,
  getCanvasDetailsHandler,
  getCanvasListHandler,
  postCanvasTriggerScheduleCreateHandler,
} from '../routes'

export const canvasHandler = new Hono()
  .get(
    '/canvas/data_series',
    getCanvasDataSeriesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/canvas/data_summary',
    getCanvasDataSummaryHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/canvas/details',
    getCanvasDetailsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/canvas/list',
    getCanvasListHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/canvas/trigger/schedule/create',
    postCanvasTriggerScheduleCreateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
