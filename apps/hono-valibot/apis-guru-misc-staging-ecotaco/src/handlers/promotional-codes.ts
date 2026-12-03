import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const promotionalCodesHandler = new Hono()
  .get(
    '/promotional_codes',
    sValidator(
      'header',
      v.partial(v.object({ accept: v.string(), 'accept-language': v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotional_codes',
    sValidator('header', v.partial(v.object({ accept: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
