import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { SubscribeAddressRequestSchema } from '../components'

export const subscribeAddressHandler = new Hono().post(
  '/subscribeAddress',
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  sValidator('json', SubscribeAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
