import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const scaleoutrelayHandler = new Hono()
  .post(
    '/scaleoutrelay/demote/:nodeId',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scaleoutrelay/promote/:nodeId',
    tbValidator(
      'param',
      Type.Object({ nodeId: Type.String({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
