import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const hooksHandler = new Hono()
  .get(
    '/hooks/:integrationId/:token',
    sValidator('param', v.object({ integrationId: v.string(), token: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/hooks/:integrationId/:token',
    sValidator('param', v.object({ integrationId: v.string(), token: v.string() })),
    sValidator(
      'json',
      v.object({ text: v.pipe(v.string(), v.description('The message text to post.')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
