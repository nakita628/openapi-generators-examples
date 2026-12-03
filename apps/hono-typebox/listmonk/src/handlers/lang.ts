import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const langHandler = new Hono().get(
  '/lang/:lang',
  tbValidator('param', Type.Object({ lang: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
