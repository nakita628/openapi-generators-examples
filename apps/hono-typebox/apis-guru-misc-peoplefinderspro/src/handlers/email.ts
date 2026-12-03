import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const emailHandler = new Hono().post(
  '/email/enrich',
  tbValidator(
    'header',
    Type.Object({
      'galaxy-ap-name': Type.Optional(Type.String()),
      'galaxy-ap-password': Type.Optional(Type.String()),
      'galaxy-search-type': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({ Email: Type.Optional(Type.String()) }, { examples: [{ Email: '' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
