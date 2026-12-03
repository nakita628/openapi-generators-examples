import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const phoneHandler = new Hono().post(
  '/phone/enrich',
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
    Type.Object({ Phone: Type.Optional(Type.String()) }, { examples: [{ Phone: '' }] }),
  ),
  (c) => { throw new Error('Not implemented') },
)
