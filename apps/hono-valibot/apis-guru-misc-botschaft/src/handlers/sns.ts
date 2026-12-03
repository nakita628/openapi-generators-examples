import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SnsMessageRequestSchema } from '../components'

export const snsHandler = new Hono()
  .get(
    '/sns',
    sValidator('query', v.partial(v.object({ message: v.string(), base64_message: v.string() }))),
    sValidator('header', v.partial(v.object({ authorization: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sns',
    sValidator('header', v.partial(v.object({ authorization: v.string() }))),
    sValidator('json', SnsMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
