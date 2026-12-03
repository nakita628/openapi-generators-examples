import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const blockTypeHandler = new Hono().get(
  '/:blockType/oauth/authorize',
  tbValidator('param', Type.Object({ blockType: Type.String() })),
  tbValidator(
    'query',
    Type.Object({ clientId: Type.Optional(Type.String()), state: Type.Optional(Type.String()) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
