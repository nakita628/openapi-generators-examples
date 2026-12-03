import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pathHandler = new Hono().get(
  '/:path',
  tbValidator('param', Type.Object({ path: Type.String({ pattern: '^(?!(api|feed)/).*' }) })),
  (c) => { throw new Error('Not implemented') },
)
