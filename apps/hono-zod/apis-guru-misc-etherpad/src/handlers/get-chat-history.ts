import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const getChatHistoryHandler = new Hono()
  .get(
    '/getChatHistory',
    sValidator(
      'query',
      z.object({
        padID: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/getChatHistory',
    sValidator(
      'query',
      z.object({
        padID: z.string().exactOptional(),
        start: z.string().exactOptional(),
        end: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
