import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const rootHandler = new Hono().get(
  '/',
  tbValidator('header', Type.Object({ 'x-amz-security-token': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
