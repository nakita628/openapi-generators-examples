import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { AnalyticsQueryDTOSchema } from '../components'

export const analyticsHandler = new Hono().post(
  '/analytics',
  sValidator('json', AnalyticsQueryDTOSchema),
  (c) => { throw new Error('Not implemented') },
)
