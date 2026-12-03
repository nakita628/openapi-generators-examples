import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'
import { UUIDSchema, CollectionIdSchema, BaseCollectionSchema } from '../components'

export const collectionsHandler = new Hono()
  .post(
    '/collections/add',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = Schema.Struct({ uuid: Schema.optionalKey(UUIDSchema) })
          const M1 = BaseCollectionSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/edit/:collectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collectionId: Schema.Union([CollectionIdSchema, UUIDSchema]) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(BaseCollectionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/collections/delete/:collectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collectionId: Schema.Union([CollectionIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/collections/view/:collectionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ collectionId: Schema.Union([CollectionIdSchema, UUIDSchema]) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/collections/index/:filter',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ filter: Schema.Literals(['my_collections', 'org_collections']) }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'Collection.uuid': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 36, {
                expected: 'a string of at most 36 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['c99506a6-%'] }),
          ),
          'Collection.type': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['campaign%'] }),
          ),
          'Collection.name': Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 191, {
                expected: 'a string of at most 191 characters',
              }),
            ).annotate({ jsonSchemaExamples: ['APT Campaign%'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
