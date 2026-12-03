import { Hono } from 'hono'
import {
  getEventsubConduitsHandler,
  postEventsubConduitsHandler,
  deleteEventsubConduitsHandler,
  patchEventsubConduitsHandler,
  getEventsubConduitsShardsHandler,
  patchEventsubConduitsShardsHandler,
  getEventsubSubscriptionsHandler,
  postEventsubSubscriptionsHandler,
  deleteEventsubSubscriptionsHandler,
} from '../routes'

export const eventsubHandler = new Hono()
  .get(
    '/eventsub/conduits',
    getEventsubConduitsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventsub/conduits',
    postEventsubConduitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eventsub/conduits',
    deleteEventsubConduitsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eventsub/conduits',
    patchEventsubConduitsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eventsub/conduits/shards',
    getEventsubConduitsShardsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/eventsub/conduits/shards',
    patchEventsubConduitsShardsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/eventsub/subscriptions',
    getEventsubSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/eventsub/subscriptions',
    postEventsubSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/eventsub/subscriptions',
    deleteEventsubSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
