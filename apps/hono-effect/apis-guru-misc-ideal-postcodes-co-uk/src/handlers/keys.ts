import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  ApiKeyParamSchema,
  ConfigNewParamSchema,
  ConfigParamSchema,
  ConfigUpdateParamSchema,
  LicenseeEditableSchema,
  LicenseeParamSchema,
  TagsParamSchema,
  UserTokenParamSchema,
} from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys/:key',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/configs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConfigNewParamSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/configs/:config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: ApiKeyParamSchema, config: ConfigParamSchema }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/configs/:config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: ApiKeyParamSchema, config: ConfigParamSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ConfigUpdateParamSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/configs/:config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: ApiKeyParamSchema, config: ConfigParamSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/details',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          starting_after: Schema.optionalKey(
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
          user_token: Schema.optionalKey(UserTokenParamSchema),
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
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10)))
            .annotate({
              description:
                'Specifies the maximum number of suggestions to retrieve.\n\nBy default the limit is 10, unless a postcode is queried (then all addresses at that postcode will be returned). Limit can be shortened to `l=`\n',
              jsonSchemaExamples: [5],
            }),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/keys/:key/licensees',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LicenseeEditableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/licensees/:licensee',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/keys/:key/licensees/:licensee',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(LicenseeEditableSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/keys/:key/licensees/:licensee',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ key: ApiKeyParamSchema, licensee: LicenseeParamSchema }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ user_token: Schema.optionalKey(UserTokenParamSchema) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/lookups',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
                jsonSchemaExamples: [1418556452651],
              }),
          ),
          end: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
                jsonSchemaExamples: [1418556477882],
              }),
          ),
          licensee: Schema.optionalKey(LicenseeParamSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/keys/:key/usage',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ key: ApiKeyParamSchema }))),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'A start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556452651`.\n',
                jsonSchemaExamples: [1418556452651],
              }),
          ),
          end: Schema.optionalKey(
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
              .check(Schema.isInt32())
              .annotate({
                description:
                  'An start date/time in the form of a UNIX Timestamp in milliseconds, e.g.  `1418556477882`.\n',
                jsonSchemaExamples: [1418556477882],
              }),
          ),
          tags: Schema.optionalKey(TagsParamSchema),
          licensee: Schema.optionalKey(LicenseeParamSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
