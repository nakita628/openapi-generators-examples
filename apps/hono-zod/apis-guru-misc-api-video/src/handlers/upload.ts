import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TokenUploadPayloadSchema } from '../components'

export const uploadHandler = new Hono().post(
  '/upload',
  sValidator('query', z.object({ token: z.string() })),
  sValidator(
    'header',
    z.object({
      'content-range': z
        .string()
        .regex(/^bytes [0-9]*-[0-9]*\/[0-9]*$/)
        .exactOptional(),
    }),
  ),
  sValidator('form', TokenUploadPayloadSchema),
  (c) => { throw new Error('Not implemented') },
)
