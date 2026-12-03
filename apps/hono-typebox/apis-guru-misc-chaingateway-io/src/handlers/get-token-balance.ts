import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { GetTokenBalanceRequestSchema } from '../components'

export const getTokenBalanceHandler = new Hono().post(
  '/getTokenBalance',
  tbValidator(
    'header',
    Type.Object({ authorization: Type.String({ examples: ['q9PdaWuD4j6DK6vsUgehhL8pgarSrS9m'] }) }),
  ),
  tbValidator('json', GetTokenBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
