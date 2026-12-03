import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { LiabilitiesGetRequestSchema } from '../components'

export const liabilitiesHandler = new Hono().post(
  '/liabilities/get',
  sValidator('json', LiabilitiesGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
