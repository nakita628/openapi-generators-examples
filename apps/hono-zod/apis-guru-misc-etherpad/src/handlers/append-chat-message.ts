import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const appendChatMessageHandler = new Hono()
  .get(
    '/appendChatMessage',
    sValidator(
      'query',
      z.object({
        padID: z.string().exactOptional(),
        text: z.string().exactOptional(),
        authorID: z.string().exactOptional(),
        time: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/appendChatMessage',
    sValidator(
      'query',
      z.object({
        padID: z.string().exactOptional(),
        text: z.string().exactOptional(),
        authorID: z.string().exactOptional(),
        time: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
