import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const swatchHandler = new Hono().get(
  '/swatch/',
  tbValidator('query', Type.Object({ color: Type.String(), name: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
