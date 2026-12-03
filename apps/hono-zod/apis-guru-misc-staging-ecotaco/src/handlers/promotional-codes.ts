import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const promotionalCodesHandler = new Hono()
  .get(
    '/promotional_codes',
    sValidator(
      'header',
      z.object({
        accept: z.string().exactOptional(),
        'accept-language': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/promotional_codes',
    sValidator('header', z.object({ accept: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
