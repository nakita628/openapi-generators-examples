import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { QueryInsightsRequestBodySchema } from '../components'

export const queryInsightsHandler = new Hono().post(
  '/query_insights',
  sValidator('header', z.object({ 'box-version': z.literal('2026.0') })),
  sValidator('json', QueryInsightsRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
