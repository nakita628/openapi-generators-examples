import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const copyPadHandler = new Hono()
  .get(
    '/copyPad',
    sValidator(
      'query',
      z.object({
        sourceID: z.string().exactOptional(),
        destinationID: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/copyPad',
    sValidator(
      'query',
      z.object({
        sourceID: z.string().exactOptional(),
        destinationID: z.string().exactOptional(),
        force: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
