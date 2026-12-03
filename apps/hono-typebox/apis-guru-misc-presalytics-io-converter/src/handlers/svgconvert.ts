import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const svgconvertHandler = new Hono().post(
  '/svgconvert',
  tbValidator('form', Type.Object({ file: Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
