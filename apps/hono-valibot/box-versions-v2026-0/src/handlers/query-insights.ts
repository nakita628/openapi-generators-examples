import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { QueryInsightsRequestBodySchema } from '../components'

export const queryInsightsHandler = new Hono().post(
  '/query_insights',
  sValidator('header', v.object({ 'box-version': v.literal('2026.0') })),
  sValidator('json', QueryInsightsRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
