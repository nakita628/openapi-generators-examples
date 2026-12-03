import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { GetTransactionsRequestSchema } from '../components'

export const getTransactionsHandler = new Hono().post(
  '/getTransactions',
  sValidator(
    'header',
    v.object({
      authorization: v.pipe(
        v.string(),
        v.metadata({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
      ),
    }),
  ),
  sValidator('json', GetTransactionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
