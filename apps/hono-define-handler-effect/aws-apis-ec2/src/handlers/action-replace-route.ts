import { Hono } from 'hono'
import { getActionReplaceRouteHandler, postActionReplaceRouteHandler } from '../routes'

export const actionReplaceRouteHandler = new Hono()
  .get(
    '/#Action=ReplaceRoute',
    getActionReplaceRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ReplaceRoute',
    postActionReplaceRouteHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
