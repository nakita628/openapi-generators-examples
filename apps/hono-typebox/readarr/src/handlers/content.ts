import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const contentHandler = new Hono().get(
  '/content/:path',
  tbValidator('param', Type.Object({ path: Type.String({ pattern: '^(?!/*api/).*' }) })),
  (c) => { throw new Error('Not implemented') },
)
