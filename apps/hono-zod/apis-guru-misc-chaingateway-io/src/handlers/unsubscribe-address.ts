import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UnsubscribeAddressRequestSchema } from '../components'

export const unsubscribeAddressHandler = new Hono().post(
  '/unsubscribeAddress',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', UnsubscribeAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
