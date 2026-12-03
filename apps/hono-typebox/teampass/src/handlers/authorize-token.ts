import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authorizeTokenHandler = new Hono().post(
  '/authorizeToken',
  tbValidator(
    'json',
    Type.Object({ login: Type.String(), token: Type.String({ pattern: '^[a-f0-9]{64}$' }) }),
  ),
  tbValidator(
    'form',
    Type.Object({ login: Type.String(), token: Type.String({ pattern: '^[a-f0-9]{64}$' }) }),
  ),
  (c) => { throw new Error('Not implemented') },
)
