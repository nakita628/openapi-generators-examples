import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const issueCommentHandler = new Hono()
  .get(
    '/issueComment/:commentId',
    sValidator('param', v.object({ commentId: v.pipe(v.string(), v.metadata({ examples: [1] })) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issueComment/:commentId',
    sValidator('param', v.object({ commentId: v.pipe(v.string(), v.metadata({ examples: [1] })) })),
    sValidator('json', v.partial(v.object({ message: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issueComment/:commentId',
    sValidator('param', v.object({ commentId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
