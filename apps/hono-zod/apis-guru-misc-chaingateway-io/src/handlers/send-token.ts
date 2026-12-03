import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { SendTokenRequestSchema } from '../components'

export const sendTokenHandler = new Hono().post(
  '/sendToken',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', SendTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
