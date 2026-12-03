import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CollectionCreationSchema, CollectionModificationSchema } from '../components'

export const collectionsHandler = new Hono()
  .get(
    '/collections',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          parent: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('root'))),
          sort: Schema.optionalKey(Schema.Literals(['creationDate', 'title'])),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          next: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections',
    sValidator('json', Schema.toStandardSchemaV1(CollectionCreationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator('json', Schema.toStandardSchemaV1(CollectionModificationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/:collection/scores',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sharingKey: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(Schema.Literals(['creationDate', 'modificationDate', 'title'])),
          direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          next: Schema.optionalKey(Schema.String),
          previous: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/collections/:collection/scores/:score',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, score: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/:collection/scores/:score',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String, score: Schema.String })),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(Schema.Struct({ sharingKey: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/:collection/untrash',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ collection: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
