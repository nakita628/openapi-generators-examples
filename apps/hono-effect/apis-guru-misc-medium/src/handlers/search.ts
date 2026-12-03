import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const searchHandler = new Hono()
  .get(
    '/search/articles?query=:query',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['startup'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/lists?query=:query',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          query: Schema.String.annotate({ jsonSchemaExamples: ['artificial intelligence'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/publications?query=:query',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['mental health'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/tags?query=:query',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['blockchain'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/search/users?query=:query',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ query: Schema.String.annotate({ jsonSchemaExamples: ['data engineer'] }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
