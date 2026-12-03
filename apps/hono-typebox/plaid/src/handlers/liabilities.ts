import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { LiabilitiesGetRequestSchema } from '../components'

export const liabilitiesHandler = new Hono().post(
  '/liabilities/get',
  tbValidator('json', LiabilitiesGetRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
