import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const scriptsUHandler = new Hono().get(
  '/scripts_u/tokened_raw/:workspace/:token/:path',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({ workspace: Schema.String, token: Schema.String, path: Schema.String }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
