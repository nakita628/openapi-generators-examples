import { Hono } from 'hono'
import {
  getQueryIndexHandler,
  getQueryDistinctColumnNameHandler,
  getQueryRelatedColumnNameHandler,
  getQueryPkHandler,
} from '../routes'

export const queryHandler = new Hono()
  .get(
    '/query/',
    getQueryIndexHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/query/distinct/:column_name',
    getQueryDistinctColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/query/related/:column_name',
    getQueryRelatedColumnNameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/query/:pk',
    getQueryPkHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
