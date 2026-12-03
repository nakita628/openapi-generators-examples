import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/articles:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/blog:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/glossary:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/questions:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/states:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/topics:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ mediaTypeExtension: Schema.Literal('.json') })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
