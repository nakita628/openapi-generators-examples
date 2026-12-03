import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { SendTokenRequestSchema } from '../components'

export const sendTokenHandler = new Hono().post(
  '/sendToken',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', SendTokenRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
