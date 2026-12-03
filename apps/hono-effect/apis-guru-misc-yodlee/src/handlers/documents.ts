import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const documentsHandler = new Hono()
  .get(
    '/documents',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Keyword: Schema.optionalKey(Schema.String),
          accountId: Schema.optionalKey(Schema.String),
          docType: Schema.optionalKey(Schema.String),
          fromDate: Schema.optionalKey(Schema.String),
          toDate: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/documents/:documentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/documents/:documentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ documentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
