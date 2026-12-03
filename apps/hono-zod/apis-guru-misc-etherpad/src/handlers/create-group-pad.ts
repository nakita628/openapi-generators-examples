import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const createGroupPadHandler = new Hono()
  .get(
    '/createGroupPad',
    sValidator(
      'query',
      z.object({
        groupID: z.string().exactOptional(),
        padName: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createGroupPad',
    sValidator(
      'query',
      z.object({
        groupID: z.string().exactOptional(),
        padName: z.string().exactOptional(),
        text: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
