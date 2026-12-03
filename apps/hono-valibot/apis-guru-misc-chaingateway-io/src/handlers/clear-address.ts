import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ClearAddressRequestSchema } from '../components'

export const clearAddressHandler = new Hono().post(
  '/clearAddress',
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  sValidator('json', ClearAddressRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
