import { Hono } from 'hono'
import {
  getNoticesHandler,
  getNoticesStatsHandler,
  getNoticesMutedChecksHandler,
  deleteNoticesHiddenHandler,
  postNoticesNoticeIdAcknowledgeHandler,
  postNoticesNoticeIdMuteHandler,
  deleteNoticesNoticeIdHiddenHandler,
} from '../routes'

export const noticesHandler = new Hono()
  .get(
    '/notices',
    getNoticesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notices/stats',
    getNoticesStatsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/notices/muted_checks',
    getNoticesMutedChecksHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notices/hidden',
    deleteNoticesHiddenHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notices/:notice_id/acknowledge',
    postNoticesNoticeIdAcknowledgeHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/notices/:notice_id/mute',
    postNoticesNoticeIdMuteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/notices/:notice_id/hidden',
    deleteNoticesNoticeIdHiddenHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
