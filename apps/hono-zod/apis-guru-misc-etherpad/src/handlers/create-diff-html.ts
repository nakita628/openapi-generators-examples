import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const createDiffHtmlHandler = new Hono()
  .get(
    '/createDiffHTML',
    sValidator(
      'query',
      z.object({
        padID: z.string().exactOptional(),
        startRev: z.string().exactOptional(),
        endRev: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/createDiffHTML',
    sValidator(
      'query',
      z.object({
        padID: z.string().exactOptional(),
        startRev: z.string().exactOptional(),
        endRev: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
