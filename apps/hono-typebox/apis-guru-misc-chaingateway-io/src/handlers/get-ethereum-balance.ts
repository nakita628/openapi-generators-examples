import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetEthereumBalanceRequestSchema } from '../components'

export const getEthereumBalanceHandler = new Hono().post(
  '/getEthereumBalance',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', GetEthereumBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
