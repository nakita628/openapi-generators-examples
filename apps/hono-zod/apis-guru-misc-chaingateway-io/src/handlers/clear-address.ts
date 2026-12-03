import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ClearAddressRequestSchema } from '../components'

export const clearAddressHandler = new Hono().post(
  '/clearAddress',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', ClearAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
