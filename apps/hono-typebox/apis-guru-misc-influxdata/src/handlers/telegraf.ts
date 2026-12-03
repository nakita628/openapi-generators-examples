import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const telegrafHandler = new Hono().get(
  '/telegraf/plugins',
  tbValidator('query', Type.Object({ type: Type.Optional(Type.String()) })),
  tbValidator('header', Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
  (c) => { throw new Error('Not implemented') },
)
