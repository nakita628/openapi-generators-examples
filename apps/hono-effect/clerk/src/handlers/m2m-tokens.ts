import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const m2mTokensHandler = new Hono()
  .get(
    '/m2m_tokens',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          subject: Schema.String.check(Schema.isPattern(/^mch_\w{27}$/)),
          revoked: Schema.Unknown.pipe(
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
          expired: Schema.Unknown.pipe(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/m2m_tokens',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            token_format: Schema.Literals(['opaque', 'jwt']).pipe(
              Schema.withDecodingDefault(Effect.succeed('opaque')),
            ),
            seconds_until_expiration: Schema.optionalKey(
              Schema.NullOr(
                Schema.Number.check(
                  Schema.isGreaterThan(0),
                  Schema.isLessThanOrEqualTo(2147483647),
                ),
              ),
            ),
            claims: Schema.optionalKey(Schema.NullOr(Schema.Unknown)),
            min_remaining_ttl_seconds: Schema.optionalKey(
              Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)).annotate({
                description:
                  "Enables server-side token reuse for opaque-format tokens. When set, if a non-revoked, non-expired M2M token already exists for this machine with identical `claims` and `scopes` and at least this many seconds of remaining lifetime, that existing token is returned and no new token is minted.\n\nUse this when caching tokens in application memory across requests is impractical — for example, in serverless functions, short-lived job workers, or autoscaling containers that churn faster than the token TTL. Pooling at the server collapses many redundant create calls into reuse of a single live token, which is the recommended pattern for high-volume M2M traffic.\n\nMust be strictly less than the effective token lifetime — that is, `seconds_until_expiration` when provided, or the machine's default TTL otherwise. A value greater than or equal to the lifetime is rejected with a 400, since no freshly-minted token would ever satisfy the requirement.\n\nOnly applies to opaque-format tokens (`token_format` defaults to `opaque`). JWT-format tokens are stateless and are never deduplicated.",
                jsonSchemaExamples: [240],
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'token_format',
                'seconds_until_expiration',
                'claims',
                'min_remaining_ttl_seconds',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/m2m_tokens/:m2m_token_id/revoke',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          m2m_token_id: Schema.String.check(Schema.isPattern(/^mt_[0-9A-Fa-f]{32}$/)),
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
    '/m2m_tokens/verify',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(Schema.Struct({ token: Schema.String }), [
          Schema.Record(Schema.String, Schema.Unknown),
        ]).check(
          Schema.makeFilter((input) => Object.keys(input).every((key) => ['token'].includes(key))),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
