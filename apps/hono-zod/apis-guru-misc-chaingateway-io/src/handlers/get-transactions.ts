import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { GetTransactionsRequestSchema } from '../components'

export const getTransactionsHandler = new Hono().post(
  '/getTransactions',
  sValidator(
    'header',
    z.object({
      authorization: z.string().meta({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }),
    }),
  ),
  sValidator('json', GetTransactionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
