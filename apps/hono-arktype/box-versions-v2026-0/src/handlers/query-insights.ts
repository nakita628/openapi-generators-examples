import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { QueryInsightsRequestBodySchema } from '../components'

export const queryInsightsHandler = new Hono().post(
  '/query_insights',
  sValidator('header', type({ 'box-version': "'2026.0'" })),
  sValidator('json', QueryInsightsRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
