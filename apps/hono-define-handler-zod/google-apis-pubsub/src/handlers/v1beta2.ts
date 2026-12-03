import { Hono } from 'hono'
import {
  putV1beta2NameHandler,
  getV1beta2ProjectSubscriptionsHandler,
  getV1beta2ProjectTopicsHandler,
  getV1beta2ResourceGetIamPolicyHandler,
  postV1beta2ResourceSetIamPolicyHandler,
  postV1beta2ResourceTestIamPermissionsHandler,
  getV1beta2SubscriptionHandler,
  deleteV1beta2SubscriptionHandler,
  postV1beta2SubscriptionAcknowledgeHandler,
  postV1beta2SubscriptionModifyAckDeadlineHandler,
  postV1beta2SubscriptionModifyPushConfigHandler,
  postV1beta2SubscriptionPullHandler,
  getV1beta2TopicHandler,
  deleteV1beta2TopicHandler,
  getV1beta2TopicSubscriptionsHandler,
  postV1beta2TopicPublishHandler,
} from '../routes'

export const v1beta2Handler = new Hono()
  .put(
    '/v1beta2/:name',
    putV1beta2NameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:project/subscriptions',
    getV1beta2ProjectSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:project/topics',
    getV1beta2ProjectTopicsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:resource:getIamPolicy',
    getV1beta2ResourceGetIamPolicyHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:resource:setIamPolicy',
    postV1beta2ResourceSetIamPolicyHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:resource:testIamPermissions',
    postV1beta2ResourceTestIamPermissionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:subscription',
    getV1beta2SubscriptionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta2/:subscription',
    deleteV1beta2SubscriptionHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:subscription:acknowledge',
    postV1beta2SubscriptionAcknowledgeHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:subscription:modifyAckDeadline',
    postV1beta2SubscriptionModifyAckDeadlineHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:subscription:modifyPushConfig',
    postV1beta2SubscriptionModifyPushConfigHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:subscription:pull',
    postV1beta2SubscriptionPullHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:topic',
    getV1beta2TopicHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1beta2/:topic',
    deleteV1beta2TopicHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1beta2/:topic/subscriptions',
    getV1beta2TopicSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1beta2/:topic:publish',
    postV1beta2TopicPublishHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
