import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const languagesHandler = new Hono().get(
  '/languages',
  tbValidator('header', Type.Object({ 'x-listenapi-key': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
