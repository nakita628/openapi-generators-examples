import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const rootHandler = new Hono().post(
  '/',
  sValidator(
    'json',
    v.partial(
      v.object({
        id: v.string(),
        propWithReadOnly: v.pipe(v.string(), v.metadata({ readOnly: true })),
        propWithWriteOnly: v.pipe(v.string(), v.metadata({ writeOnly: true })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
