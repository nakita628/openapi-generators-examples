import { Hono } from 'hono'
import {
  getV1AdminNameHandler,
  deleteV1AdminNameHandler,
  patchV1AdminNameHandler,
  getV1AdminNameOperationsHandler,
  getV1AdminNamePartitionsHandler,
  getV1AdminNameSubscriptionsHandler,
  getV1AdminNameTopicsHandler,
  postV1AdminNameCancelHandler,
  postV1AdminNameSeekHandler,
  getV1AdminParentReservationsHandler,
  postV1AdminParentReservationsHandler,
  getV1AdminParentSubscriptionsHandler,
  postV1AdminParentSubscriptionsHandler,
  getV1AdminParentTopicsHandler,
  postV1AdminParentTopicsHandler,
  getV1CursorParentCursorsHandler,
  postV1CursorSubscriptionCommitCursorHandler,
  postV1TopicStatsTopicComputeHeadCursorHandler,
  postV1TopicStatsTopicComputeMessageStatsHandler,
  postV1TopicStatsTopicComputeTimeCursorHandler,
} from '../routes'

export const v1Handler = new Hono()
  .get(
    '/v1/admin/:name',
    getV1AdminNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/v1/admin/:name',
    deleteV1AdminNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/v1/admin/:name',
    patchV1AdminNameHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/:name/operations',
    getV1AdminNameOperationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/:name/partitions',
    getV1AdminNamePartitionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/:name/subscriptions',
    getV1AdminNameSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/:name/topics',
    getV1AdminNameTopicsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/:name:cancel',
    postV1AdminNameCancelHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/:name:seek',
    postV1AdminNameSeekHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/:parent/reservations',
    getV1AdminParentReservationsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/:parent/reservations',
    postV1AdminParentReservationsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/:parent/subscriptions',
    getV1AdminParentSubscriptionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/:parent/subscriptions',
    postV1AdminParentSubscriptionsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/admin/:parent/topics',
    getV1AdminParentTopicsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/admin/:parent/topics',
    postV1AdminParentTopicsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/v1/cursor/:parent/cursors',
    getV1CursorParentCursorsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/cursor/:subscription:commitCursor',
    postV1CursorSubscriptionCommitCursorHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/topicStats/:topic:computeHeadCursor',
    postV1TopicStatsTopicComputeHeadCursorHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/topicStats/:topic:computeMessageStats',
    postV1TopicStatsTopicComputeMessageStatsHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/v1/topicStats/:topic:computeTimeCursor',
    postV1TopicStatsTopicComputeTimeCursorHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
