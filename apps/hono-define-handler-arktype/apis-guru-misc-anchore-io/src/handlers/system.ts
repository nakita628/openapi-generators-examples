import { Hono } from 'hono'
import {
  getSystemHandler,
  getSystemErrorCodesHandler,
  getSystemFeedsHandler,
  postSystemFeedsHandler,
  putSystemFeedsFeedHandler,
  deleteSystemFeedsFeedHandler,
  putSystemFeedsFeedGroupHandler,
  deleteSystemFeedsFeedGroupHandler,
  getSystemPolicySpecHandler,
  getSystemServicesHandler,
  getSystemServicesServicenameHandler,
  getSystemServicesServicenameHostidHandler,
  deleteSystemServicesServicenameHostidHandler,
  postSystemWebhooksWebhookTypeTestHandler,
} from '../routes'

export const systemHandler = new Hono()
  .get(
    '/system',
    getSystemHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/error_codes',
    getSystemErrorCodesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/feeds',
    getSystemFeedsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/feeds',
    postSystemFeedsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/system/feeds/:feed',
    putSystemFeedsFeedHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/system/feeds/:feed',
    deleteSystemFeedsFeedHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/system/feeds/:feed/:group',
    putSystemFeedsFeedGroupHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/system/feeds/:feed/:group',
    deleteSystemFeedsFeedGroupHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/policy_spec',
    getSystemPolicySpecHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/services',
    getSystemServicesHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/services/:servicename',
    getSystemServicesServicenameHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/system/services/:servicename/:hostid',
    getSystemServicesServicenameHostidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/system/services/:servicename/:hostid',
    deleteSystemServicesServicenameHostidHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/system/webhooks/:webhook_type/test',
    postSystemWebhooksWebhookTypeTestHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
