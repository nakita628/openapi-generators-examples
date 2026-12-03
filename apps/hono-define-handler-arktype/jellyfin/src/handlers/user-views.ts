import { Hono } from 'hono'
import { getUserViewsHandler, getUserViewsGroupingOptionsHandler } from '../routes'

export const userViewsHandler = new Hono()
  .get(
    '/UserViews',
    getUserViewsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/UserViews/GroupingOptions',
    getUserViewsGroupingOptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
