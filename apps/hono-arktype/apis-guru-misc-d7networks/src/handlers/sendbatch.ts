import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { BulkSMSRequestSchema } from '../components'

export const sendbatchHandler = new Hono().post(
  '/sendbatch',
  sValidator('header', type({ 'content-type': 'string', accept: 'string' })),
  sValidator('json', BulkSMSRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
