import { Hono } from 'hono'
import {
  getStatusPagesHandler,
  getStatusPagesIdImpactsHandler,
  getStatusPagesIdImpactsImpactIdHandler,
  getStatusPagesIdServicesHandler,
  getStatusPagesIdServicesServiceIdHandler,
  getStatusPagesIdSeveritiesHandler,
  getStatusPagesIdSeveritiesSeverityIdHandler,
  getStatusPagesIdStatusesHandler,
  getStatusPagesIdStatusesStatusIdHandler,
  getStatusPagesIdPostsHandler,
  postStatusPagesIdPostsHandler,
  getStatusPagesIdPostsPostIdHandler,
  putStatusPagesIdPostsPostIdHandler,
  deleteStatusPagesIdPostsPostIdHandler,
  getStatusPagesIdPostsPostIdPostUpdatesHandler,
  postStatusPagesIdPostsPostIdPostUpdatesHandler,
  getStatusPagesIdPostsPostIdPostUpdatesPostUpdateIdHandler,
  putStatusPagesIdPostsPostIdPostUpdatesPostUpdateIdHandler,
  deleteStatusPagesIdPostsPostIdPostUpdatesPostUpdateIdHandler,
  getStatusPagesIdPostsPostIdPostmortemHandler,
  putStatusPagesIdPostsPostIdPostmortemHandler,
  deleteStatusPagesIdPostsPostIdPostmortemHandler,
  getStatusPagesIdSubscriptionsHandler,
  postStatusPagesIdSubscriptionsHandler,
  getStatusPagesIdSubscriptionsSubscriptionIdHandler,
  deleteStatusPagesIdSubscriptionsSubscriptionIdHandler,
} from '../routes'

export const statusPagesHandler = new Hono()
  .get(
    '/status_pages',
    getStatusPagesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/impacts',
    getStatusPagesIdImpactsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/impacts/:impact_id',
    getStatusPagesIdImpactsImpactIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/services',
    getStatusPagesIdServicesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/services/:service_id',
    getStatusPagesIdServicesServiceIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/severities',
    getStatusPagesIdSeveritiesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/severities/:severity_id',
    getStatusPagesIdSeveritiesSeverityIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/statuses',
    getStatusPagesIdStatusesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/statuses/:status_id',
    getStatusPagesIdStatusesStatusIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/posts',
    getStatusPagesIdPostsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/status_pages/:id/posts',
    postStatusPagesIdPostsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/posts/:post_id',
    getStatusPagesIdPostsPostIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/status_pages/:id/posts/:post_id',
    putStatusPagesIdPostsPostIdHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/status_pages/:id/posts/:post_id',
    deleteStatusPagesIdPostsPostIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/posts/:post_id/post_updates',
    getStatusPagesIdPostsPostIdPostUpdatesHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/status_pages/:id/posts/:post_id/post_updates',
    postStatusPagesIdPostsPostIdPostUpdatesHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    getStatusPagesIdPostsPostIdPostUpdatesPostUpdateIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    putStatusPagesIdPostsPostIdPostUpdatesPostUpdateIdHandler(
      async (c, { param, header, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/status_pages/:id/posts/:post_id/post_updates/:post_update_id',
    deleteStatusPagesIdPostsPostIdPostUpdatesPostUpdateIdHandler(
      async (c, { param, header }) => { throw new Error('Not implemented') },
    ),
  )
  .get(
    '/status_pages/:id/posts/:post_id/postmortem',
    getStatusPagesIdPostsPostIdPostmortemHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/status_pages/:id/posts/:post_id/postmortem',
    putStatusPagesIdPostsPostIdPostmortemHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/status_pages/:id/posts/:post_id/postmortem',
    deleteStatusPagesIdPostsPostIdPostmortemHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/subscriptions',
    getStatusPagesIdSubscriptionsHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/status_pages/:id/subscriptions',
    postStatusPagesIdSubscriptionsHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/status_pages/:id/subscriptions/:subscription_id',
    getStatusPagesIdSubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/status_pages/:id/subscriptions/:subscription_id',
    deleteStatusPagesIdSubscriptionsSubscriptionIdHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
