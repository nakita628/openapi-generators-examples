import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema } from 'effect'

export const coursesHandler = new Hono()
  .get('/courses', (c) => { throw new Error('Not implemented') })
  .get(
    '/courses/:contentId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/activations',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/category',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ category: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['category'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/level',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ level: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['level'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/tags',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ tags: Schema.optionalKey(Schema.Array(Schema.String)) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['tags'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/courses/:contentId/metadata/topic',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ topic: Schema.optionalKey(Schema.String) }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['topic'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/courses/:contentId/permissions',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ contentId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/courses/:rootContentId/permissions/:userEmail',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ rootContentId: Schema.String, userEmail: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          isBuilder: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
          isReviewer: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
