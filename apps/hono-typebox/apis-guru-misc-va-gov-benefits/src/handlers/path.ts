import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const pathHandler = new Hono().put(
  '/path',
  tbValidator('header', Type.Object({ 'content-md5': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
