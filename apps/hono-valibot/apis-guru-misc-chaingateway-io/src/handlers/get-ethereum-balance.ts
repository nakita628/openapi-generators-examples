import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetEthereumBalanceRequestSchema } from '../components'

export const getEthereumBalanceHandler = new Hono().post(
  '/getEthereumBalance',
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  sValidator('json', GetEthereumBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
