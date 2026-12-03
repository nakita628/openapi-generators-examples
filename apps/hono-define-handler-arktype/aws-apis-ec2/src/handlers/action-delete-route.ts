import { Hono } from 'hono'
import { getActionDeleteRouteHandler, postActionDeleteRouteHandler } from '../routes'

export const actionDeleteRouteHandler = new Hono()
  .get(
    '/#Action=DeleteRoute',
    getActionDeleteRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=DeleteRoute',
    postActionDeleteRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
