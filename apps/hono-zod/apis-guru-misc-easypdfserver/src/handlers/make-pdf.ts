import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const makePdfHandler = new Hono().post(
  '/make-pdf',
  sValidator(
    'json',
    z.object({
      html: z.string().exactOptional(),
      key: z.string(),
      url: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
