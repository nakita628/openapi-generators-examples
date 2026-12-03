import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiHandler = new Hono()
  .get(
    '/api/FacebookPosts/ByUri',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          uri: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Home',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Ministries/:key/Minister',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/Images/:guid',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ guid: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ newsletterKey: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ newsletterKey: Schema.String, editionKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Newsletters/:newsletterKey/Editions/:editionKey/Articles/:articleKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          newsletterKey: Schema.String,
          editionKey: Schema.String,
          articleKey: Schema.String,
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postKeys: Schema.optionalKey(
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
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:indexKind/:indexKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexKind: Schema.String, indexKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postKind: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          count: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          skip: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Keys/:reference',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ reference: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Latest/:indexKind/:indexKey',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ indexKind: Schema.String, indexKey: Schema.String }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          postKind: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          count: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          skip: Schema.optionalKey(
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
              .check(Schema.isInt32()),
          ),
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/LatestMediaUri/:mediaType',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ mediaType: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/ResourceLinks',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Sectors/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Services/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Slides/:id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Tags/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Themes/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'api-version': Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('1.0'))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
