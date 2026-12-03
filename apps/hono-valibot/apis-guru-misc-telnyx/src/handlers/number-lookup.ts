import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const numberLookupHandler = new Hono().get(
  '/number_lookup/:phone_number',
  sValidator(
    'param',
    v.object({ phone_number: v.pipe(v.string(), v.metadata({ examples: ['+18665552368'] })) }),
  ),
  sValidator('query', v.partial(v.object({ type: v.picklist(['carrier', 'caller-name']) }))),
  (c) => { throw new Error('Not implemented') },
)
