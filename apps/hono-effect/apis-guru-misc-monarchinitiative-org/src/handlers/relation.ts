import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const relationHandler = new Hono()
  .get(
    '/relation/usage/',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject_taxon: Schema.optionalKey(Schema.String),
          evidence: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/between/:subject_category/:object_category',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ subject_category: Schema.String, object_category: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject_taxon: Schema.optionalKey(Schema.String),
          evidence: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject_taxon: Schema.optionalKey(Schema.String),
          evidence: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/relation/usage/pivot/label',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject_taxon: Schema.optionalKey(Schema.String),
          evidence: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
