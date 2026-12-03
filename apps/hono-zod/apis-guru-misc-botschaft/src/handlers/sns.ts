import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SnsMessageRequestSchema } from '../components'

export const snsHandler = new Hono()
  .get(
    '/sns',
    sValidator(
      'query',
      z.object({ message: z.string().exactOptional(), base64_message: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sns',
    sValidator('header', z.object({ authorization: z.string().exactOptional() })),
    sValidator('json', SnsMessageRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
