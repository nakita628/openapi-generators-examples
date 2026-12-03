import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const pathHandler = new Hono()
  .get(
    '/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String.annotate({ jsonSchemaExamples: ['/keys'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ parameters: Schema.optionalKey(Schema.Unknown) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String.annotate({ jsonSchemaExamples: ['/keys'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ parameters: Schema.optionalKey(Schema.Unknown) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String.annotate({ jsonSchemaExamples: ['/keys'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ parameters: Schema.optionalKey(Schema.Unknown) })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({}))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/:path',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ path: Schema.String.annotate({ jsonSchemaExamples: ['/keys'] }) }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ parameters: Schema.optionalKey(Schema.Unknown) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
