import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ResendFailedIPNRequestSchema } from '../components'

export const resendFailedIpnHandler = new Hono().post(
  '/resendFailedIPN',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', ResendFailedIPNRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
