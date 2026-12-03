import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const latestJsonHandler = new Hono().get(
  '/latest.json',
  tbValidator(
    'query',
    Type.Object({ order: Type.Optional(Type.String()), ascending: Type.Optional(Type.String()) }),
  ),
  tbValidator('header', Type.Object({ 'api-key': Type.String(), 'api-username': Type.String() })),
  (c) => { throw new Error('Not implemented') },
)
