import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const listSubscribedAddressesHandler = new Hono().post(
  '/listSubscribedAddresses',
  sValidator(
    'header',
    z.object({
      'content-type': z.string().meta({ examples: ['application/json'] }),
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
