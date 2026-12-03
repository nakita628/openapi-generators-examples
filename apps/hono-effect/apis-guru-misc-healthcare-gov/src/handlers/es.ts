import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const esHandler = new Hono()
  .get(
    '/es/blog/:pageName:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/glossary/:pageName:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/question/:pageName:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:pageName:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), pageName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/es/:stateName:mediaTypeExtension',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ mediaTypeExtension: Schema.Literal('.json'), stateName: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
