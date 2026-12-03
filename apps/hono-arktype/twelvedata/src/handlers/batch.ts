import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { AdvancedRequestValueSchema } from '../components'

export const batchHandler = new Hono().post(
  '/batch',
  sValidator('json', type({ '[string]': AdvancedRequestValueSchema })),
  (c) => { throw new Error('Not implemented') },
)
