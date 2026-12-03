import { Hono } from 'hono'
import {
  postTagsListHandler,
  postTagsDeleteHandler,
  postTagsInfoHandler,
  postTagsTimeSeriesHandler,
  postTagsAllTimeSeriesHandler,
} from '../routes'

export const tagsHandler = new Hono()
  .post(
    '/tags/list',
    postTagsListHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/delete',
    postTagsDeleteHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/info',
    postTagsInfoHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/time-series',
    postTagsTimeSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/tags/all-time-series',
    postTagsAllTimeSeriesHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
