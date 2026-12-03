import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const riddleHandler = new Hono()
  .get(
    '/riddle',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/riddle',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ question: Schema.String, category: Schema.String, answer: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/riddle',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ question: Schema.String, category: Schema.String, answer: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/riddle',
    sValidator('query', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riddle/random',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ category: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/riddle/search',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.optionalKey(Schema.String),
          category: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
