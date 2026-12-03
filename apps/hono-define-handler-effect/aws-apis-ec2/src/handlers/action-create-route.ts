import { Hono } from 'hono'
import { getActionCreateRouteHandler, postActionCreateRouteHandler } from '../routes'

export const actionCreateRouteHandler = new Hono()
  .get(
    '/#Action=CreateRoute',
    getActionCreateRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=CreateRoute',
    postActionCreateRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
