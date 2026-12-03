import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const authorizeHandler = new Hono().post(
  '/authorize',
  tbValidator(
    'json',
    Type.Object({ login: Type.String(), password: Type.String(), apikey: Type.String() }),
  ),
  tbValidator(
    'form',
    Type.Object({ login: Type.String(), password: Type.String(), apikey: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
