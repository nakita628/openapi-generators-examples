import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const envImpactHandler = new Hono().get(
  '/env-impact/:period',
  tbValidator('param', Type.Object({ period: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
