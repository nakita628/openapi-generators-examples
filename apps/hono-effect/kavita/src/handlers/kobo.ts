import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const koboHandler = new Hono()
  .get(
    '/Kobo/:apiKey/v1/initialization',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/sync',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/metadata',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/library/:bookId/state',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/library/:bookId/file/epub',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          bookId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
          apiKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          convert: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:isGreyScale/image.jpg',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbnailId: Schema.String,
          width: Schema.String,
          height: Schema.String,
          isGreyScale: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          apiKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/books/:thumbnailId/thumbnail/:width/:height/:quality/:isGreyScale/image.jpg',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          thumbnailId: Schema.String,
          width: Schema.String,
          height: Schema.String,
          quality: Schema.String,
          isGreyScale: Schema.String.check(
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
          apiKey: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/library/:bookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Kobo/:apiKey/v1/library/:bookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Kobo/:apiKey/v1/products/:bookId/reviews',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/recommendations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/:bookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookId/nextread',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/books/series/:bookId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookId: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/products/:bookIds/prices',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ bookIds: Schema.String, apiKey: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/user/reviews',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ProductIds: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/user/wishlist',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Kobo/:apiKey/v1/analytics/gettests',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Kobo/:apiKey/v1/analytics/gettests',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ apiKey: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
