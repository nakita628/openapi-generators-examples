import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const scaleoutrelayHandler = new Hono()
  .post(
    '/scaleoutrelay/demote/:nodeId',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/scaleoutrelay/promote/:nodeId',
    sValidator(
      'param',
      z.object({ nodeId: z.string().meta({ examples: ['9a1773c9-0889-40b6-be89-f6504443ac1b'] }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
