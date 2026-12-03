import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SendEthereumRequestSchema } from '../components'

export const sendEthereumHandler = new Hono().post(
  '/sendEthereum',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', SendEthereumRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
