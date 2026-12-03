import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const sessionsHandler = new Hono()
  .get(
    '/sessions',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          client_id: Schema.optionalKey(Schema.String),
          user_id: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'abandoned',
              'active',
              'ended',
              'expired',
              'removed',
              'replaced',
              'revoked',
            ]),
          ),
          paginated: Schema.optionalKey(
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
              Schema.isLessThanOrEqualTo(500),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          user_id: Schema.String.annotate({ description: 'The ID representing the user' }),
          active_organization_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The ID of the organization to set as active for this session',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sessions/:session_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            expire_at: Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'When the session should expire, as an RFC3339 datetime (for example `2030-10-20T10:00:27.645Z`).\nMust be at least 5 minutes and at most 10 years from now.',
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['expire_at'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/refresh',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            expired_token: Schema.String.annotate({
              description:
                'The JWT that is sent via the `__session` cookie from your frontend.\nNote: this JWT must be associated with the supplied session ID.',
            }),
            refresh_token: Schema.String.annotate({
              description:
                "The refresh token from the `__refresh` cookie set via FAPI's handshake flow.",
            }),
            request_origin: Schema.String.annotate({ description: 'The origin of the request.' }),
            request_headers: Schema.optionalKey(
              Schema.NullOr(Schema.Unknown).annotate({
                description: 'The headers of the request.',
              }),
            ),
            format: Schema.NullOr(Schema.Literals(['token', 'cookie']))
              .pipe(Schema.withDecodingDefault(Effect.succeed('token')))
              .annotate({ description: 'The format of the response.' }),
            request_originating_ip: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description: 'The IP address of the request.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'expired_token',
                'refresh_token',
                'request_origin',
                'request_headers',
                'format',
                'request_originating_ip',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sessions/:session_id/reverifications/:reverification_id',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ session_id: Schema.String, reverification_id: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/revoke',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            reset_device_trust: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                "When set to `true`, also forgets the user's device that the session was signed in on, including when the session is already revoked.\nDevice Trust belongs to the user and device rather than the session, so this also covers any other session the user has on that device. Other users on the same device are unaffected.\nFor a session that a native application received through hosted auth, this also forgets the browser the user signed in on.\nThe user's next sign-in on a forgotten device counts as a new device. It can require a Device Trust challenge, and Clerk can send the new device email.\nA value that is not a boolean returns a 422 and does not revoke the session.",
            }),
            reset_client_trust: Schema.Boolean.pipe(
              Schema.withDecodingDefault(Effect.succeed(false)),
            ).annotate({
              description:
                'Use `reset_device_trust` instead. The device is forgotten when either parameter is `true`.',
              jsonSchemaDeprecated: true,
            }),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              ['reset_device_trust', 'reset_client_trust'].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ session_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expires_in_seconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(315360000),
              ),
            ).annotate({
              description: 'Use this parameter to override the default session token lifetime.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sessions/:session_id/tokens/:template_name',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ session_id: Schema.String, template_name: Schema.String }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          expires_in_seconds: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(30),
                Schema.isLessThanOrEqualTo(315360000),
              ),
            ).annotate({ description: 'Use this parameter to override the JWT lifetime.' }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
