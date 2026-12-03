import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetTokenBalanceRequestSchema } from '../components'

export const getTokenBalanceHandler = new Hono().post(
  '/getTokenBalance',
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  sValidator('json', GetTokenBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
