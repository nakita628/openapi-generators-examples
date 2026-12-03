import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetTokenRequestSchema } from '../components'

export const getTokenHandler = new Hono().post(
  '/getToken',
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  sValidator('json', GetTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
