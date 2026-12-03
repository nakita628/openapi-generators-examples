import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { NewAddressRequestSchema } from '../components'

export const newAddressHandler = new Hono().post(
  '/newAddress',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', NewAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
