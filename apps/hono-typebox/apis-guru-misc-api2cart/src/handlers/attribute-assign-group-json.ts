import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const attributeAssignGroupJsonHandler = new Hono().post(
  '/attribute.assign.group.json',
  tbValidator(
    'query',
    Type.Object({
      id: Type.String(),
      group_id: Type.String(),
      attribute_set_id: Type.Optional(Type.String()),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
