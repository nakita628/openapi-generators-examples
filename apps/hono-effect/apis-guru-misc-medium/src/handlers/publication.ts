import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const publicationHandler = new Hono()
  .get(
    '/publication/id_for/:publication_slug',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_slug: Schema.String.annotate({ jsonSchemaExamples: ['codex'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/articles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          from: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023-01-31T13:10:00'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/publication/:publication_id/newsletter',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          publication_id: Schema.String.annotate({ jsonSchemaExamples: ['98111c9905da'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
