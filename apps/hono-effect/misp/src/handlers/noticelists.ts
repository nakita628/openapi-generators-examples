import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { NoticelistIdSchema } from '../components'

export const noticelistsHandler = new Hono()
  .get('/noticelists', (c) => { throw new Error('Not implemented') })
  .get(
    '/noticelists/view/:noticelistId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ noticelistId: NoticelistIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/noticelists/toggleEnable/:noticelistId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ noticelistId: NoticelistIdSchema })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/noticelists/update', (c) => { throw new Error('Not implemented') })
