import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const regionsHandler = new Hono().get(
  '/regions',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({ lang: Schema.Literals(['en', 'cy', 'ga', 'gd', 'pi']) }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
