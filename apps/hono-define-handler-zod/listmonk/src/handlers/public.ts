import { Hono } from 'hono'
import { getPublicListsHandler, postPublicSubscriptionHandler } from '../routes'

export const publicHandler = new Hono()
  .get(
    '/public/lists',
    getPublicListsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/public/subscription',
    postPublicSubscriptionHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
