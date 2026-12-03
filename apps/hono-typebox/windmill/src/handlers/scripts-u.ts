import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const scriptsUHandler = new Hono().get(
  '/scripts_u/tokened_raw/:workspace/:token/:path',
  tbValidator(
    'param',
    Type.Object({ workspace: Type.String(), token: Type.String(), path: Type.String() }),
  ),
  (c) => { throw new Error('Not implemented') },
)
