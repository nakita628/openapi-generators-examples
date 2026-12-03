import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const servicesHandler = new Hono().get(
  '/services',
  tbValidator(
    'query',
    Type.Object({ mobile: Type.Literal(1), funcs: Type.Literal('getLatestNewsForChatGPT') }),
  ),
  (c) => { throw new Error('Not implemented') },
)
