import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { IdSchema, DataCreateEmojiSchema, DataEditEmojiSchema } from '../components'

export const customHandler = new Hono()
  .get('/custom/emoji/:emoji_id', sValidator('param', z.object({ emoji_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/custom/emoji/:emoji_id',
    sValidator('param', z.object({ emoji_id: z.string() })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataCreateEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom/emoji/:emoji_id',
    sValidator('param', z.object({ emoji_id: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/custom/emoji/:emoji_id',
    sValidator('param', z.object({ emoji_id: IdSchema })),
    sValidator('header', z.object({ 'x-audit-log-reason': z.string().exactOptional() })),
    sValidator('json', DataEditEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
