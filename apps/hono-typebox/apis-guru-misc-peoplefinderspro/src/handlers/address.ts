import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const addressHandler = new Hono().post(
  '/address/autocomplete',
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
    Type.Object({ Input: Type.Optional(Type.String()) }, { examples: [{ Input: '1821 Q' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
