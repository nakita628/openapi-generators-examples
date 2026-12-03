import { Hono } from 'hono'
import {
  getTIdPostsJsonHandler,
  getTIdJsonHandler,
  deleteTIdJsonHandler,
  putTIdJsonHandler,
  postTIdInviteJsonHandler,
  postTIdInviteGroupJsonHandler,
  putTIdBookmarkJsonHandler,
  putTIdStatusJsonHandler,
  postTIdNotificationsJsonHandler,
  putTIdChangeTimestampJsonHandler,
  postTIdTimerJsonHandler,
  getTExternalIdExternalIdJsonHandler,
} from '../routes'

export const tHandler = new Hono()
  .get(
    '/t/:id/posts.json',
    getTIdPostsJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/t/:id.json',
    getTIdJsonHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/t/:id.json',
    deleteTIdJsonHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/t/-/:id.json',
    putTIdJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/t/:id/invite.json',
    postTIdInviteJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/t/:id/invite-group.json',
    postTIdInviteGroupJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/t/:id/bookmark.json',
    putTIdBookmarkJsonHandler(async (c, { param, header }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/t/:id/status.json',
    putTIdStatusJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/t/:id/notifications.json',
    postTIdNotificationsJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/t/:id/change-timestamp.json',
    putTIdChangeTimestampJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/t/:id/timer.json',
    postTIdTimerJsonHandler(async (c, { param, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/t/external_id/:external_id.json',
    getTExternalIdExternalIdJsonHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
