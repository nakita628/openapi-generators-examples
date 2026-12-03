import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const issueCommentHandler = new Hono()
  .get(
    '/issueComment/:commentId',
    tbValidator('param', Type.Object({ commentId: Type.String({ examples: [1] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/issueComment/:commentId',
    tbValidator('param', Type.Object({ commentId: Type.String({ examples: [1] }) })),
    tbValidator('json', Type.Object({ message: Type.Optional(Type.String()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/issueComment/:commentId',
    tbValidator('param', Type.Object({ commentId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
