import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const createDiffHtmlHandler = new Hono()
  .get(
    '/createDiffHTML',
    sValidator(
      'query',
      v.partial(v.object({ padID: v.string(), startRev: v.string(), endRev: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createDiffHTML',
    sValidator(
      'query',
      v.partial(v.object({ padID: v.string(), startRev: v.string(), endRev: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
