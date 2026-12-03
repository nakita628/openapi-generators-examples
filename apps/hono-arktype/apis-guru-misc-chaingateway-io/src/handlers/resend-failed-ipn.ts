import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ResendFailedIPNRequestSchema } from '../components'

export const resendFailedIpnHandler = new Hono().post(
  '/resendFailedIPN',
  sValidator('header', type({ authorization: 'string' })),
  sValidator('json', ResendFailedIPNRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
