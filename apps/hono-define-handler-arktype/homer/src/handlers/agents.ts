import { Hono } from 'hono'
import {
  getAgentsSubscriptionsHandler,
  postAgentsSubscriptionsHandler,
  getAgentsSubscriptionsSubscriptionIdHandler,
  putAgentsSubscriptionsSubscriptionIdHandler,
  deleteAgentsSubscriptionsSubscriptionIdHandler,
  getAgentsTypesHandler,
  getAgentsTypesTypeHandler,
  postAgentsSearchHandler,
} from '../routes'

export const agentsHandler = new Hono()
  .get(
    '/agents/subscriptions',
    getAgentsSubscriptionsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agents/subscriptions',
    postAgentsSubscriptionsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agents/subscriptions/:subscriptionId',
    getAgentsSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/agents/subscriptions/:subscriptionId',
    putAgentsSubscriptionsSubscriptionIdHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/agents/subscriptions/:subscriptionId',
    deleteAgentsSubscriptionsSubscriptionIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agents/types',
    getAgentsTypesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/agents/types/:type',
    getAgentsTypesTypeHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/agents/search',
    postAgentsSearchHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
