import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetTokenBalanceRequestSchema } from '../components'

export const getTokenBalanceHandler = new Hono().post(
  '/getTokenBalance',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', GetTokenBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
