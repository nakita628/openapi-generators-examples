import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { ReplaceDocumentRequestSchema } from '../components'

export const tableHandler = new Hono().post(
  '/:table/_update/:id',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        table: Schema.String,
        id: Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: 0n, maximum: 18446744073709551615n }),
        ),
      }),
    ),
  ),
  sValidator('json', Schema.toStandardSchemaV1(ReplaceDocumentRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
