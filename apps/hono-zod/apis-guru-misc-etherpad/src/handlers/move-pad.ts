import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const movePadHandler = new Hono()
  .get(
    '/movePad',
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
    '/movePad',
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
