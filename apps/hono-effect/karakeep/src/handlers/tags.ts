import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { TagIdSchema, CursorSchema } from '../components'

export const tagsHandler = new Hono()
  .get(
    '/tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          nameContains: Schema.optionalKey(Schema.String),
          sort: Schema.Literals(['name', 'usage', 'relevance']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('usage')),
          ),
          attachedBy: Schema.optionalKey(Schema.Literals(['ai', 'human', 'none'])),
          cursor: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/tags',
    sValidator('json', Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/tags/:tagId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/tags/:tagId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/tags/:tagId/bookmarks',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ tagId: TagIdSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortOrder: Schema.Literals(['asc', 'desc'])
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('desc')))
            .annotate({ description: "Sort order by creation date. Defaults to 'desc'." }),
          limit: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .annotate({ description: 'Maximum number of items to return per page.' }),
          ),
          cursor: Schema.optionalKey(CursorSchema),
          includeContent: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false)))
            .annotate({
              description:
                "If set to true, the bookmark's full content (HTML, text, etc.) will be included in the response. Set to false for lighter responses when only metadata is needed.",
            }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
