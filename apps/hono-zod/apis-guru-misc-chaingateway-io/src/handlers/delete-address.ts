import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { DeleteAddressRequestSchema } from '../components'

export const deleteAddressHandler = new Hono().post(
  '/deleteAddress',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', DeleteAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
