import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const issueCommentHandler = new Hono()
  .get(
    '/issueComment/:commentId',
    sValidator('param', z.object({ commentId: z.string().meta({ examples: [1] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issueComment/:commentId',
    sValidator('param', z.object({ commentId: z.string().meta({ examples: [1] }) })),
    sValidator('json', z.object({ message: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issueComment/:commentId',
    sValidator('param', z.object({ commentId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
