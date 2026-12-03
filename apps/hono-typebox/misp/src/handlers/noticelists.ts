import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { NoticelistIdSchema } from '../components'

export const noticelistsHandler = new Hono()
  .get('/noticelists', (c) => { throw new Error('Not implemented') })
  .get(
    '/noticelists/view/:noticelistId',
    tbValidator('param', Type.Object({ noticelistId: NoticelistIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/noticelists/toggleEnable/:noticelistId',
    tbValidator('param', Type.Object({ noticelistId: NoticelistIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/noticelists/update', (c) => { throw new Error('Not implemented') })
