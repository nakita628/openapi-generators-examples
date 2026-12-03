import { Hono } from 'hono'
import {
  getNoticelistsHandler,
  getNoticelistsViewNoticelistIdHandler,
  postNoticelistsToggleEnableNoticelistIdHandler,
  postNoticelistsUpdateHandler,
} from '../routes'

export const noticelistsHandler = new Hono()
  .get(
    '/noticelists',
    getNoticelistsHandler(async (c) => { throw new Error('Not implemented') }),
  )
  .get(
    '/noticelists/view/:noticelistId',
    getNoticelistsViewNoticelistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/noticelists/toggleEnable/:noticelistId',
    postNoticelistsToggleEnableNoticelistIdHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/noticelists/update',
    postNoticelistsUpdateHandler(async (c) => { throw new Error('Not implemented') }),
  )
