import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { AnalyticsQueryDTOSchema } from '../components'

export const analyticsHandler = new Hono().post(
  '/analytics',
  tbValidator('json', AnalyticsQueryDTOSchema),
  (c) => { throw new Error('Not implemented') },
)
