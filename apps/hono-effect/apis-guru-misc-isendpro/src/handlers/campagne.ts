import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const campagneHandler = new Hono().get(
  '/campagne',
  sValidator(
    'query',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        keyid: Schema.String,
        rapportCampagne: Schema.Literal('1'),
        date_deb: Schema.String,
        date_fin: Schema.String,
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
