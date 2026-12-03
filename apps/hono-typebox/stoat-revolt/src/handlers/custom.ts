import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IdSchema, DataCreateEmojiSchema, DataEditEmojiSchema } from '../components'

export const customHandler = new Hono()
  .get(
    '/custom/emoji/:emoji_id',
    tbValidator('param', Type.Object({ emoji_id: IdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/custom/emoji/:emoji_id',
    tbValidator('param', Type.Object({ emoji_id: Type.String() })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataCreateEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/custom/emoji/:emoji_id',
    tbValidator('param', Type.Object({ emoji_id: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/custom/emoji/:emoji_id',
    tbValidator('param', Type.Object({ emoji_id: IdSchema })),
    tbValidator('header', Type.Object({ 'x-audit-log-reason': Type.Optional(Type.String()) })),
    tbValidator('json', DataEditEmojiSchema),
    (c) => { throw new Error('Not implemented') },
  )
