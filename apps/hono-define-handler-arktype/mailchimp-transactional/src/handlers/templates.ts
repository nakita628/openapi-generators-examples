import { Hono } from 'hono'
import {
  postTemplatesAddHandler,
  postTemplatesInfoHandler,
  postTemplatesUpdateHandler,
  postTemplatesPublishHandler,
  postTemplatesDeleteHandler,
  postTemplatesListHandler,
  postTemplatesTimeSeriesHandler,
  postTemplatesRenderHandler,
} from '../routes'

export const templatesHandler = new Hono()
  .post(
    '/templates/add',
    postTemplatesAddHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/info',
    postTemplatesInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/update',
    postTemplatesUpdateHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/publish',
    postTemplatesPublishHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/delete',
    postTemplatesDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/list',
    postTemplatesListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/time-series',
    postTemplatesTimeSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/templates/render',
    postTemplatesRenderHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
