import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { IdSchema, DataCreateEmojiSchema, DataEditEmojiSchema } from '../components'

export const customHandler = new Hono()
  .get('/custom/emoji/:emoji_id', sValidator('param', type({ emoji_id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .put(
    '/custom/emoji/:emoji_id',
    sValidator('param', type({ emoji_id: 'string' })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataCreateEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom/emoji/:emoji_id',
    sValidator('param', type({ emoji_id: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/custom/emoji/:emoji_id',
    sValidator('param', type({ emoji_id: IdSchema })),
    sValidator('header', type({ 'x-audit-log-reason?': 'string' })),
    sValidator('json', DataEditEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
