import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { QueryInsightsRequestBodySchema } from '../components'

export const queryInsightsHandler = new Hono().post(
  '/query_insights',
  tbValidator('header', Type.Object({ 'box-version': Type.Literal('2026.0') })),
  tbValidator('json', QueryInsightsRequestBodySchema),
  (c) => { throw new Error('Not implemented') },
)
