import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const apiKeysHandler = new Hono()
  .get(
    '/api_keys',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 3, {
              expected: 'a string of at least 3 characters',
            }),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed('api_key'))),
          subject: Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
          include_invalid: Schema.Literals(['true', 'false']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('false')),
          ),
          limit: Schema.String.check(
            Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(100))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === 'null' ? null : input),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(
              Schema.NullOr(
                Schema.String.check(
                  Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isGreaterThanOrEqualTo(0)),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          query: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            type: Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 25, {
                expected: 'a string of at most 25 characters',
              }),
            ).pipe(Schema.withDecodingDefault(Effect.succeed('api_key'))),
            name: Schema.String.check(
              Schema.isPattern(/^(\S(.*\S)?)?$/),
              Schema.makeFilter((input) => [...input].length >= 3, {
                expected: 'a string of at least 3 characters',
              }),
            ),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ),
            ),
            subject: Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
            claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            scopes: Schema.Array(Schema.String).pipe(
              Schema.withDecodingDefault(Effect.succeed([])),
            ),
            created_by: Schema.optionalKey(
              Schema.NullOr(Schema.String.check(Schema.isPattern(/^user_\w{27}$/))),
            ),
            seconds_until_expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'type',
                'name',
                'description',
                'subject',
                'claims',
                'scopes',
                'created_by',
                'seconds_until_expiration',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api_keys/:apiKeyID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api_keys/:apiKeyID',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            scopes: Schema.optionalKey(Schema.Array(Schema.String)),
            description: Schema.optionalKey(
              Schema.NullOr(
                Schema.String.check(
                  Schema.makeFilter((input) => [...input].length <= 255, {
                    expected: 'a string of at most 255 characters',
                  }),
                ),
              ),
            ),
            subject: Schema.optionalKey(
              Schema.String.check(Schema.isPattern(/^(user|org|mch|scim)_\w{27}$/)),
            ),
            seconds_until_expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['claims', 'scopes', 'description', 'subject', 'seconds_until_expiration'].includes(
                key,
              ),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api_keys/:apiKeyID/secret',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/:apiKeyID/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          apiKeyID: Schema.String.check(Schema.isPattern(/^(ak|api_key)_[0-9A-Fa-f]{32}$/)),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({ revocation_reason: Schema.optionalKey(Schema.NullOr(Schema.String)) }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['revocation_reason'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api_keys/verify',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ secret: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['secret'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
