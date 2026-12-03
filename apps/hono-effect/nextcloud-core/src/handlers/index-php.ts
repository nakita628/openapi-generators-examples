import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const indexPhpHandler = new Hono()
  .get(
    '/index.php/avatar/:userId/:size/dark',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          size: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestFallback: Schema.String.check(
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
          v: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/avatar/:userId/:size',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          userId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
          ),
          size: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestFallback: Schema.String.check(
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
          v: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/index.php/csrftoken', (c) => { throw new Error('Not implemented') })
  .post(
    '/index.php/login/v2/poll',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.annotate({ description: 'Token of the flow' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/login/v2',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'user-agent': Schema.optionalKey(Schema.String) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/avatar/guest/:guestName/:size',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestName: Schema.String,
          size: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
        }),
      ),
    ),
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          darkTheme: Schema.Unknown.pipe(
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
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                ).pipe(
                  Schema.decodeTo(
                    Schema.Boolean,
                    SchemaTransformation.transform({
                      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                      encode: (output) => (output ? 'true' : 'false'),
                    }),
                  ),
                ),
              ),
            ),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/avatar/guest/:guestName/:size/dark',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          guestName: Schema.String,
          size: Schema.BigIntFromString.pipe(Schema.decodeTo(Schema.Literals([64n, 512n]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/login/confirm',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          password: Schema.String.annotate({ description: 'The password of the user' }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/index.php/ocm-provider', (c) => { throw new Error('Not implemented') })
  .get(
    '/index.php/core/preview.png',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed(''))),
          x: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(-1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(32n))),
          y: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(-1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(32n))),
          a: Schema.String.check(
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
          forceIcon: Schema.String.check(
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
          mode: Schema.Literals(['fill', 'cover']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fill')),
          ),
          mimeFallback: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/core/preview',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          fileId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(1n),
          ),
          x: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(-1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(32n))),
          y: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
            Schema.isGreaterThanOrEqualToBigInt(-1n),
          ).pipe(Schema.withDecodingDefaultType(Effect.succeed(32n))),
          a: Schema.String.check(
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
          forceIcon: Schema.String.check(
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
          mode: Schema.Literals(['fill', 'cover']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('fill')),
          ),
          mimeFallback: Schema.String.check(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/core/mimeicon',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          mime: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('application/octet-stream')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/index.php/core/references/preview/:referenceId',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ referenceId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/core/wipe/check',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.annotate({ description: 'App password' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/index.php/core/wipe/success',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({ token: Schema.String.annotate({ description: 'App password' }) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
