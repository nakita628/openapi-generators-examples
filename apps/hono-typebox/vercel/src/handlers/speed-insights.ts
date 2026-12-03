import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const speedInsightsHandler = new Hono().post(
  '/speed-insights/toggle',
  tbValidator('query', Type.Object({ projectId: Type.String() })),
  tbValidator('json', Type.Object({ value: Type.Boolean() })),
  (c) => { throw new Error('Not implemented') },
)
