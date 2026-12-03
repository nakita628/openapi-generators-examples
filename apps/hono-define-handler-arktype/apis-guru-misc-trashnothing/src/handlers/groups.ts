import { Hono } from 'hono'
import {
  getGroupsHandler,
  getGroupsMultipleHandler,
  postGroupsSubscribeHandler,
  getGroupsGroupIdHandler,
  postGroupsGroupIdAnswersHandler,
  postGroupsGroupIdContactHandler,
  postGroupsGroupIdUnsubscribeHandler,
} from '../routes'

export const groupsHandler = new Hono()
  .get(
    '/groups',
    getGroupsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/multiple',
    getGroupsMultipleHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/subscribe',
    postGroupsSubscribeHandler(async (c, { form }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/groups/:group_id',
    getGroupsGroupIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:group_id/answers',
    postGroupsGroupIdAnswersHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:group_id/contact',
    postGroupsGroupIdContactHandler(async (c, { param, form }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/groups/:group_id/unsubscribe',
    postGroupsGroupIdUnsubscribeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
