import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const statusHandler = new Hono().get(
  '/status',
  tbValidator('header', Type.Object({ 'if-none-match': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
