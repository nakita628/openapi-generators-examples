import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const businessNamesHandler = new Hono().get(
  '/business-names',
  tbValidator('header', Type.Object({ apikey: Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
