import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { IdSchema, DataCreateEmojiSchema, DataEditEmojiSchema } from '../components'

export const customHandler = new Hono()
  .get('/custom/emoji/:emoji_id', sValidator('param', v.object({ emoji_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/custom/emoji/:emoji_id',
    sValidator('param', v.object({ emoji_id: v.string() })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataCreateEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom/emoji/:emoji_id',
    sValidator('param', v.object({ emoji_id: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/custom/emoji/:emoji_id',
    sValidator('param', v.object({ emoji_id: IdSchema })),
    sValidator('header', v.partial(v.object({ 'x-audit-log-reason': v.string() }))),
    sValidator('json', DataEditEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
