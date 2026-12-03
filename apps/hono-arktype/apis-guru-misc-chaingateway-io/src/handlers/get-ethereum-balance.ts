import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { GetEthereumBalanceRequestSchema } from '../components'

export const getEthereumBalanceHandler = new Hono().post(
  '/getEthereumBalance',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', GetEthereumBalanceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
