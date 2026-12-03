import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const unsecuredSmeLoansHandler = new Hono()
  .get(
    '/unsecured-sme-loans',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-modified-since': Schema.optionalKey(Schema.String),
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .on(
    'HEAD',
    '/unsecured-sme-loans',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'if-modified-since': Schema.optionalKey(Schema.String),
          'if-none-match': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
