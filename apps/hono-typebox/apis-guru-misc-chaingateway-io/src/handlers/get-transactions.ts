import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetTransactionsRequestSchema } from '../components'

export const getTransactionsHandler = new Hono().post(
  '/getTransactions',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', GetTransactionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
