import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attributeAssignSetJsonHandler = new Hono().post(
  '/attribute.assign.set.json',
  tbValidator(
    'query',
    Type.Object({
      id: Type.String(),
      group_id: Type.Optional(Type.String()),
      attribute_set_id: Type.String(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
