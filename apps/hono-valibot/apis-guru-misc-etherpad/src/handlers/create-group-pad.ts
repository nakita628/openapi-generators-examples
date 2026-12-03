import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const createGroupPadHandler = new Hono()
  .get(
    '/createGroupPad',
    sValidator(
      'query',
      v.partial(v.object({ groupID: v.string(), padName: v.string(), text: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createGroupPad',
    sValidator(
      'query',
      v.partial(v.object({ groupID: v.string(), padName: v.string(), text: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
