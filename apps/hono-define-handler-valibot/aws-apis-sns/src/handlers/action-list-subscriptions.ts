import { Hono } from 'hono'
import { getActionListSubscriptionsHandler, postActionListSubscriptionsHandler } from '../routes'

export const actionListSubscriptionsHandler = new Hono()
  .get(
    '/#Action=ListSubscriptions',
    getActionListSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/#Action=ListSubscriptions',
    postActionListSubscriptionsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
