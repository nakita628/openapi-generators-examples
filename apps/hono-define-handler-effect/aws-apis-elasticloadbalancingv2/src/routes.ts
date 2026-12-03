import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const CertificateArnSchema = Schema.String

export type CertificateArn = Schema.Schema.Type<typeof CertificateArnSchema>

export const DefaultSchema = Schema.Boolean

export type Default = Schema.Schema.Type<typeof DefaultSchema>

export const CertificateSchema = Schema.Struct({
  CertificateArn: Schema.optionalKey(
    (() => {
      const M0 = CertificateArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the certificate.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IsDefault: Schema.optionalKey(
    (() => {
      const M0 = DefaultSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about an SSL server certificate.' })

export type Certificate = Schema.Schema.Type<typeof CertificateSchema>

export const CertificateListSchema = Schema.Array(CertificateSchema)

export type CertificateList = Schema.Schema.Type<typeof CertificateListSchema>

export const AddListenerCertificatesOutputSchema = Schema.Struct({
  Certificates: Schema.optionalKey(
    (() => {
      const M0 = CertificateListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the certificates in the certificate list.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type AddListenerCertificatesOutput = Schema.Schema.Type<
  typeof AddListenerCertificatesOutputSchema
>

export const ListenerNotFoundExceptionSchema = Schema.Unknown

export type ListenerNotFoundException = Schema.Schema.Type<typeof ListenerNotFoundExceptionSchema>

export const TooManyCertificatesExceptionSchema = Schema.Unknown

export type TooManyCertificatesException = Schema.Schema.Type<
  typeof TooManyCertificatesExceptionSchema
>

export const CertificateNotFoundExceptionSchema = Schema.Unknown

export type CertificateNotFoundException = Schema.Schema.Type<
  typeof CertificateNotFoundExceptionSchema
>

export const AddTagsOutputSchema = Schema.Struct({})

export type AddTagsOutput = Schema.Schema.Type<typeof AddTagsOutputSchema>

export const ResourceArnSchema = Schema.String

export type ResourceArn = Schema.Schema.Type<typeof ResourceArnSchema>

export const TagKeySchema = Schema.String.check(
  Schema.isPattern(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)

export type TagKey = Schema.Schema.Type<typeof TagKeySchema>

export const TagValueSchema = Schema.String.check(
  Schema.isPattern(/^([\p{L}\p{Z}\p{N}_.:\/=+\-@]*)$/u),
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type TagValue = Schema.Schema.Type<typeof TagValueSchema>

export const TagSchema = Schema.Struct({
  Key: (() => {
    const M0 = TagKeySchema
    const M1 = Schema.Unknown.annotate({ description: 'The key of the tag.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Value: Schema.optionalKey(
    (() => {
      const M0 = TagValueSchema
      const M1 = Schema.Unknown.annotate({ description: 'The value of the tag.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a tag.' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const DuplicateTagKeysExceptionSchema = Schema.Unknown

export type DuplicateTagKeysException = Schema.Schema.Type<typeof DuplicateTagKeysExceptionSchema>

export const TooManyTagsExceptionSchema = Schema.Unknown

export type TooManyTagsException = Schema.Schema.Type<typeof TooManyTagsExceptionSchema>

export const LoadBalancerNotFoundExceptionSchema = Schema.Unknown

export type LoadBalancerNotFoundException = Schema.Schema.Type<
  typeof LoadBalancerNotFoundExceptionSchema
>

export const TargetGroupNotFoundExceptionSchema = Schema.Unknown

export type TargetGroupNotFoundException = Schema.Schema.Type<
  typeof TargetGroupNotFoundExceptionSchema
>

export const RuleNotFoundExceptionSchema = Schema.Unknown

export type RuleNotFoundException = Schema.Schema.Type<typeof RuleNotFoundExceptionSchema>

export const ListenerArnSchema = Schema.String

export type ListenerArn = Schema.Schema.Type<typeof ListenerArnSchema>

export const LoadBalancerArnSchema = Schema.String

export type LoadBalancerArn = Schema.Schema.Type<typeof LoadBalancerArnSchema>

export const PortSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(65535),
)

export type Port = Schema.Schema.Type<typeof PortSchema>

export const ProtocolEnumSchema = Schema.Literals([
  'HTTP',
  'HTTPS',
  'TCP',
  'TLS',
  'UDP',
  'TCP_UDP',
  'GENEVE',
])

export type ProtocolEnum = Schema.Schema.Type<typeof ProtocolEnumSchema>

export const SslPolicyNameSchema = Schema.String

export type SslPolicyName = Schema.Schema.Type<typeof SslPolicyNameSchema>

export const ActionTypeEnumSchema = Schema.Literals([
  'forward',
  'authenticate-oidc',
  'authenticate-cognito',
  'redirect',
  'fixed-response',
])

export type ActionTypeEnum = Schema.Schema.Type<typeof ActionTypeEnumSchema>

export const TargetGroupArnSchema = Schema.String

export type TargetGroupArn = Schema.Schema.Type<typeof TargetGroupArnSchema>

export const AuthenticateOidcActionIssuerSchema = Schema.String

export type AuthenticateOidcActionIssuer = Schema.Schema.Type<
  typeof AuthenticateOidcActionIssuerSchema
>

export const AuthenticateOidcActionAuthorizationEndpointSchema = Schema.String

export type AuthenticateOidcActionAuthorizationEndpoint = Schema.Schema.Type<
  typeof AuthenticateOidcActionAuthorizationEndpointSchema
>

export const AuthenticateOidcActionTokenEndpointSchema = Schema.String

export type AuthenticateOidcActionTokenEndpoint = Schema.Schema.Type<
  typeof AuthenticateOidcActionTokenEndpointSchema
>

export const AuthenticateOidcActionUserInfoEndpointSchema = Schema.String

export type AuthenticateOidcActionUserInfoEndpoint = Schema.Schema.Type<
  typeof AuthenticateOidcActionUserInfoEndpointSchema
>

export const AuthenticateOidcActionClientIdSchema = Schema.String

export type AuthenticateOidcActionClientId = Schema.Schema.Type<
  typeof AuthenticateOidcActionClientIdSchema
>

export const AuthenticateOidcActionClientSecretSchema = Schema.String

export type AuthenticateOidcActionClientSecret = Schema.Schema.Type<
  typeof AuthenticateOidcActionClientSecretSchema
>

export const AuthenticateOidcActionSessionCookieNameSchema = Schema.String

export type AuthenticateOidcActionSessionCookieName = Schema.Schema.Type<
  typeof AuthenticateOidcActionSessionCookieNameSchema
>

export const AuthenticateOidcActionScopeSchema = Schema.String

export type AuthenticateOidcActionScope = Schema.Schema.Type<
  typeof AuthenticateOidcActionScopeSchema
>

export const AuthenticateOidcActionSessionTimeoutSchema = Schema.Number.check(Schema.isInt())

export type AuthenticateOidcActionSessionTimeout = Schema.Schema.Type<
  typeof AuthenticateOidcActionSessionTimeoutSchema
>

export const AuthenticateOidcActionAuthenticationRequestParamValueSchema = Schema.String

export type AuthenticateOidcActionAuthenticationRequestParamValue = Schema.Schema.Type<
  typeof AuthenticateOidcActionAuthenticationRequestParamValueSchema
>

export const AuthenticateOidcActionAuthenticationRequestExtraParamsSchema = Schema.Record(
  Schema.String,
  AuthenticateOidcActionAuthenticationRequestParamValueSchema,
)

export type AuthenticateOidcActionAuthenticationRequestExtraParams = Schema.Schema.Type<
  typeof AuthenticateOidcActionAuthenticationRequestExtraParamsSchema
>

export const AuthenticateOidcActionConditionalBehaviorEnumSchema = Schema.Literals([
  'deny',
  'allow',
  'authenticate',
])

export type AuthenticateOidcActionConditionalBehaviorEnum = Schema.Schema.Type<
  typeof AuthenticateOidcActionConditionalBehaviorEnumSchema
>

export const AuthenticateOidcActionUseExistingClientSecretSchema = Schema.Boolean

export type AuthenticateOidcActionUseExistingClientSecret = Schema.Schema.Type<
  typeof AuthenticateOidcActionUseExistingClientSecretSchema
>

export const AuthenticateOidcActionConfigSchema = Schema.Struct({
  Issuer: (() => {
    const M0 = AuthenticateOidcActionIssuerSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AuthorizationEndpoint: (() => {
    const M0 = AuthenticateOidcActionAuthorizationEndpointSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  TokenEndpoint: (() => {
    const M0 = AuthenticateOidcActionTokenEndpointSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  UserInfoEndpoint: (() => {
    const M0 = AuthenticateOidcActionUserInfoEndpointSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ClientId: (() => {
    const M0 = AuthenticateOidcActionClientIdSchema
    const M1 = Schema.Unknown.annotate({ description: 'The OAuth 2.0 client identifier.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ClientSecret: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateOidcActionClientSecretSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SessionCookieName: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateOidcActionSessionCookieNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Scope: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateOidcActionScopeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SessionTimeout: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateOidcActionSessionTimeoutSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AuthenticationRequestExtraParams: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateOidcActionAuthenticationRequestExtraParamsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  OnUnauthenticatedRequest: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateOidcActionConditionalBehaviorEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  UseExistingClientSecret: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateOidcActionUseExistingClientSecretSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
})

export type AuthenticateOidcActionConfig = Schema.Schema.Type<
  typeof AuthenticateOidcActionConfigSchema
>

export const AuthenticateCognitoActionUserPoolArnSchema = Schema.String

export type AuthenticateCognitoActionUserPoolArn = Schema.Schema.Type<
  typeof AuthenticateCognitoActionUserPoolArnSchema
>

export const AuthenticateCognitoActionUserPoolClientIdSchema = Schema.String

export type AuthenticateCognitoActionUserPoolClientId = Schema.Schema.Type<
  typeof AuthenticateCognitoActionUserPoolClientIdSchema
>

export const AuthenticateCognitoActionUserPoolDomainSchema = Schema.String

export type AuthenticateCognitoActionUserPoolDomain = Schema.Schema.Type<
  typeof AuthenticateCognitoActionUserPoolDomainSchema
>

export const AuthenticateCognitoActionSessionCookieNameSchema = Schema.String

export type AuthenticateCognitoActionSessionCookieName = Schema.Schema.Type<
  typeof AuthenticateCognitoActionSessionCookieNameSchema
>

export const AuthenticateCognitoActionScopeSchema = Schema.String

export type AuthenticateCognitoActionScope = Schema.Schema.Type<
  typeof AuthenticateCognitoActionScopeSchema
>

export const AuthenticateCognitoActionSessionTimeoutSchema = Schema.Number.check(Schema.isInt())

export type AuthenticateCognitoActionSessionTimeout = Schema.Schema.Type<
  typeof AuthenticateCognitoActionSessionTimeoutSchema
>

export const AuthenticateCognitoActionAuthenticationRequestParamValueSchema = Schema.String

export type AuthenticateCognitoActionAuthenticationRequestParamValue = Schema.Schema.Type<
  typeof AuthenticateCognitoActionAuthenticationRequestParamValueSchema
>

export const AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema = Schema.Record(
  Schema.String,
  AuthenticateCognitoActionAuthenticationRequestParamValueSchema,
)

export type AuthenticateCognitoActionAuthenticationRequestExtraParams = Schema.Schema.Type<
  typeof AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema
>

export const AuthenticateCognitoActionConditionalBehaviorEnumSchema = Schema.Literals([
  'deny',
  'allow',
  'authenticate',
])

export type AuthenticateCognitoActionConditionalBehaviorEnum = Schema.Schema.Type<
  typeof AuthenticateCognitoActionConditionalBehaviorEnumSchema
>

export const AuthenticateCognitoActionConfigSchema = Schema.Struct({
  UserPoolArn: (() => {
    const M0 = AuthenticateCognitoActionUserPoolArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  UserPoolClientId: (() => {
    const M0 = AuthenticateCognitoActionUserPoolClientIdSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The ID of the Amazon Cognito user pool client.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  UserPoolDomain: (() => {
    const M0 = AuthenticateCognitoActionUserPoolDomainSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SessionCookieName: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateCognitoActionSessionCookieNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Scope: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateCognitoActionScopeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SessionTimeout: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateCognitoActionSessionTimeoutSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AuthenticationRequestExtraParams: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  OnUnauthenticatedRequest: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateCognitoActionConditionalBehaviorEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
})

export type AuthenticateCognitoActionConfig = Schema.Schema.Type<
  typeof AuthenticateCognitoActionConfigSchema
>

export const ActionOrderSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50000),
)

export type ActionOrder = Schema.Schema.Type<typeof ActionOrderSchema>

export const RedirectActionProtocolSchema = Schema.String.check(
  Schema.isPattern(/^(HTTPS?|#\{protocol\})$/),
)

export type RedirectActionProtocol = Schema.Schema.Type<typeof RedirectActionProtocolSchema>

export const RedirectActionPortSchema = Schema.String

export type RedirectActionPort = Schema.Schema.Type<typeof RedirectActionPortSchema>

export const RedirectActionHostSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)

export type RedirectActionHost = Schema.Schema.Type<typeof RedirectActionHostSchema>

export const RedirectActionPathSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)

export type RedirectActionPath = Schema.Schema.Type<typeof RedirectActionPathSchema>

export const RedirectActionQuerySchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 128, {
    expected: 'a string of at most 128 characters',
  }),
)

export type RedirectActionQuery = Schema.Schema.Type<typeof RedirectActionQuerySchema>

export const RedirectActionStatusCodeEnumSchema = Schema.Literals(['HTTP_301', 'HTTP_302'])

export type RedirectActionStatusCodeEnum = Schema.Schema.Type<
  typeof RedirectActionStatusCodeEnumSchema
>

export const RedirectActionConfigSchema = Schema.Struct({
  Protocol: Schema.optionalKey(
    (() => {
      const M0 = RedirectActionProtocolSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The protocol. You can specify HTTP, HTTPS, or #{protocol}. You can redirect HTTP to HTTP, HTTP to HTTPS, and HTTPS to HTTPS. You cannot redirect HTTPS to HTTP.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Port: Schema.optionalKey(
    (() => {
      const M0 = RedirectActionPortSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The port. You can specify a value from 1 to 65535 or #{port}.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Host: Schema.optionalKey(
    (() => {
      const M0 = RedirectActionHostSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The hostname. This component is not percent-encoded. The hostname can contain #{host}.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Path: Schema.optionalKey(
    (() => {
      const M0 = RedirectActionPathSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The absolute path, starting with the leading "/". This component is not percent-encoded. The path can contain #{host}, #{path}, and #{port}.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Query: Schema.optionalKey(
    (() => {
      const M0 = RedirectActionQuerySchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The query parameters, URL-encoded when necessary, but not percent-encoded. Do not include the leading "?", as it is automatically added. You can specify any of the reserved keywords.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  StatusCode: (() => {
    const M0 = RedirectActionStatusCodeEnumSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The HTTP redirect code. The redirect is either permanent (HTTP 301) or temporary (HTTP 302).',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    '<p>Information about a redirect action.</p> <p>A URI consists of the following components: protocol://hostname:port/path?query. You must modify at least one of the following components to avoid a redirect loop: protocol, hostname, port, or path. Any components that you do not modify retain their original values.</p> <p>You can reuse URI components using the following reserved keywords:</p> <ul> <li> <p>#{protocol}</p> </li> <li> <p>#{host}</p> </li> <li> <p>#{port}</p> </li> <li> <p>#{path} (the leading "/" is removed)</p> </li> <li> <p>#{query}</p> </li> </ul> <p>For example, you can change the path to "/new/#{path}", the hostname to "example.#{host}", or the query to "#{query}&amp;value=xyz".</p>',
})

export type RedirectActionConfig = Schema.Schema.Type<typeof RedirectActionConfigSchema>

export const FixedResponseActionMessageSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type FixedResponseActionMessage = Schema.Schema.Type<typeof FixedResponseActionMessageSchema>

export const FixedResponseActionStatusCodeSchema = Schema.String.check(
  Schema.isPattern(/^(2|4|5)\d\d$/),
)

export type FixedResponseActionStatusCode = Schema.Schema.Type<
  typeof FixedResponseActionStatusCodeSchema
>

export const FixedResponseActionContentTypeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 0, {
    expected: 'a string of at least 0 characters',
  }),
  Schema.makeFilter((input) => [...input].length <= 32, {
    expected: 'a string of at most 32 characters',
  }),
)

export type FixedResponseActionContentType = Schema.Schema.Type<
  typeof FixedResponseActionContentTypeSchema
>

export const FixedResponseActionConfigSchema = Schema.Struct({
  MessageBody: Schema.optionalKey(
    (() => {
      const M0 = FixedResponseActionMessageSchema
      const M1 = Schema.Unknown.annotate({ description: 'The message.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  StatusCode: (() => {
    const M0 = FixedResponseActionStatusCodeSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The HTTP response code (2XX, 4XX, or 5XX).',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ContentType: Schema.optionalKey(
    (() => {
      const M0 = FixedResponseActionContentTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The content type.</p> <p>Valid Values: text/plain | text/css | text/html | application/javascript | application/json</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about an action that returns a custom HTTP response.' })

export type FixedResponseActionConfig = Schema.Schema.Type<typeof FixedResponseActionConfigSchema>

export const TargetGroupWeightSchema = Schema.Number.check(Schema.isInt())

export type TargetGroupWeight = Schema.Schema.Type<typeof TargetGroupWeightSchema>

export const TargetGroupTupleSchema = Schema.Struct({
  TargetGroupArn: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the target group.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Weight: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupWeightSchema
      const M1 = Schema.Unknown.annotate({ description: 'The weight. The range is 0 to 999.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    'Information about how traffic will be distributed between multiple target groups in a forward rule.',
})

export type TargetGroupTuple = Schema.Schema.Type<typeof TargetGroupTupleSchema>

export const TargetGroupListSchema = Schema.Array(TargetGroupTupleSchema)

export type TargetGroupList = Schema.Schema.Type<typeof TargetGroupListSchema>

export const TargetGroupStickinessEnabledSchema = Schema.Boolean

export type TargetGroupStickinessEnabled = Schema.Schema.Type<
  typeof TargetGroupStickinessEnabledSchema
>

export const TargetGroupStickinessDurationSecondsSchema = Schema.Number.check(Schema.isInt())

export type TargetGroupStickinessDurationSeconds = Schema.Schema.Type<
  typeof TargetGroupStickinessDurationSecondsSchema
>

export const TargetGroupStickinessConfigSchema = Schema.Struct({
  Enabled: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupStickinessEnabledSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates whether target group stickiness is enabled.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  DurationSeconds: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupStickinessDurationSecondsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about the target group stickiness for a rule.' })

export type TargetGroupStickinessConfig = Schema.Schema.Type<
  typeof TargetGroupStickinessConfigSchema
>

export const ForwardActionConfigSchema = Schema.Struct({
  TargetGroups: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The target groups. For Network Load Balancers, you can specify a single target group.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  TargetGroupStickinessConfig: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupStickinessConfigSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The target group stickiness for the rule.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a forward action.' })

export type ForwardActionConfig = Schema.Schema.Type<typeof ForwardActionConfigSchema>

export const ActionSchema = Schema.Struct({
  Type: (() => {
    const M0 = ActionTypeEnumSchema
    const M1 = Schema.Unknown.annotate({ description: 'The type of action.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  TargetGroupArn: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupArnSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AuthenticateOidcConfig: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateOidcActionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AuthenticateCognitoConfig: Schema.optionalKey(
    (() => {
      const M0 = AuthenticateCognitoActionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Order: Schema.optionalKey(
    (() => {
      const M0 = ActionOrderSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  RedirectConfig: Schema.optionalKey(
    (() => {
      const M0 = RedirectActionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  FixedResponseConfig: Schema.optionalKey(
    (() => {
      const M0 = FixedResponseActionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ForwardConfig: Schema.optionalKey(
    (() => {
      const M0 = ForwardActionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const ActionsSchema = Schema.Array(ActionSchema)

export type Actions = Schema.Schema.Type<typeof ActionsSchema>

export const AlpnPolicyValueSchema = Schema.String

export type AlpnPolicyValue = Schema.Schema.Type<typeof AlpnPolicyValueSchema>

export const AlpnPolicyNameSchema = Schema.Array(AlpnPolicyValueSchema)

export type AlpnPolicyName = Schema.Schema.Type<typeof AlpnPolicyNameSchema>

export const ListenerSchema = Schema.Struct({
  ListenerArn: Schema.optionalKey(
    (() => {
      const M0 = ListenerArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the listener.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LoadBalancerArn: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Port: Schema.optionalKey(
    (() => {
      const M0 = PortSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The port on which the load balancer is listening.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Protocol: Schema.optionalKey(
    (() => {
      const M0 = ProtocolEnumSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The protocol for connections from clients to the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Certificates: Schema.optionalKey(
    (() => {
      const M0 = CertificateListSchema
      const M1 = Schema.Unknown.annotate({
        description: '[HTTPS or TLS listener] The default certificate for the listener.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SslPolicy: Schema.optionalKey(
    (() => {
      const M0 = SslPolicyNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[HTTPS or TLS listener] The security policy that defines which protocols and ciphers are supported.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  DefaultActions: Schema.optionalKey(
    (() => {
      const M0 = ActionsSchema
      const M1 = Schema.Unknown.annotate({ description: 'The default actions for the listener.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AlpnPolicy: Schema.optionalKey(
    (() => {
      const M0 = AlpnPolicyNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[TLS listener] The name of the Application-Layer Protocol Negotiation (ALPN) policy.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a listener.' })

export type Listener = Schema.Schema.Type<typeof ListenerSchema>

export const ListenersSchema = Schema.Array(ListenerSchema)

export type Listeners = Schema.Schema.Type<typeof ListenersSchema>

export const CreateListenerOutputSchema = Schema.Struct({
  Listeners: Schema.optionalKey(
    (() => {
      const M0 = ListenersSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the listener.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Listeners: [
        {
          Certificates: [
            { CertificateArn: 'arn:aws:iam::123456789012:server-certificate/my-server-cert' },
          ],
          DefaultActions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          ListenerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2',
          LoadBalancerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          Port: 443,
          Protocol: 'HTTPS',
          SslPolicy: 'ELBSecurityPolicy-2015-05',
        },
      ],
    },
  ],
})

export type CreateListenerOutput = Schema.Schema.Type<typeof CreateListenerOutputSchema>

export const DuplicateListenerExceptionSchema = Schema.Unknown

export type DuplicateListenerException = Schema.Schema.Type<typeof DuplicateListenerExceptionSchema>

export const TooManyListenersExceptionSchema = Schema.Unknown

export type TooManyListenersException = Schema.Schema.Type<typeof TooManyListenersExceptionSchema>

export const TargetGroupAssociationLimitExceptionSchema = Schema.Unknown

export type TargetGroupAssociationLimitException = Schema.Schema.Type<
  typeof TargetGroupAssociationLimitExceptionSchema
>

export const InvalidConfigurationRequestExceptionSchema = Schema.Unknown

export type InvalidConfigurationRequestException = Schema.Schema.Type<
  typeof InvalidConfigurationRequestExceptionSchema
>

export const IncompatibleProtocolsExceptionSchema = Schema.Unknown

export type IncompatibleProtocolsException = Schema.Schema.Type<
  typeof IncompatibleProtocolsExceptionSchema
>

export const SSLPolicyNotFoundExceptionSchema = Schema.Unknown

export type SSLPolicyNotFoundException = Schema.Schema.Type<typeof SSLPolicyNotFoundExceptionSchema>

export const UnsupportedProtocolExceptionSchema = Schema.Unknown

export type UnsupportedProtocolException = Schema.Schema.Type<
  typeof UnsupportedProtocolExceptionSchema
>

export const TooManyRegistrationsForTargetIdExceptionSchema = Schema.Unknown

export type TooManyRegistrationsForTargetIdException = Schema.Schema.Type<
  typeof TooManyRegistrationsForTargetIdExceptionSchema
>

export const TooManyTargetsExceptionSchema = Schema.Unknown

export type TooManyTargetsException = Schema.Schema.Type<typeof TooManyTargetsExceptionSchema>

export const TooManyActionsExceptionSchema = Schema.Unknown

export type TooManyActionsException = Schema.Schema.Type<typeof TooManyActionsExceptionSchema>

export const InvalidLoadBalancerActionExceptionSchema = Schema.Unknown

export type InvalidLoadBalancerActionException = Schema.Schema.Type<
  typeof InvalidLoadBalancerActionExceptionSchema
>

export const TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema = Schema.Unknown

export type TooManyUniqueTargetGroupsPerLoadBalancerException = Schema.Schema.Type<
  typeof TooManyUniqueTargetGroupsPerLoadBalancerExceptionSchema
>

export const ALPNPolicyNotSupportedExceptionSchema = Schema.Unknown

export type ALPNPolicyNotSupportedException = Schema.Schema.Type<
  typeof ALPNPolicyNotSupportedExceptionSchema
>

export const DNSNameSchema = Schema.String

export type DNSName = Schema.Schema.Type<typeof DNSNameSchema>

export const CanonicalHostedZoneIdSchema = Schema.String

export type CanonicalHostedZoneId = Schema.Schema.Type<typeof CanonicalHostedZoneIdSchema>

export const CreatedTimeSchema = Schema.String.check(
  Schema.isPattern(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type CreatedTime = Schema.Schema.Type<typeof CreatedTimeSchema>

export const LoadBalancerNameSchema = Schema.String

export type LoadBalancerName = Schema.Schema.Type<typeof LoadBalancerNameSchema>

export const LoadBalancerSchemeEnumSchema = Schema.Literals(['internet-facing', 'internal'])

export type LoadBalancerSchemeEnum = Schema.Schema.Type<typeof LoadBalancerSchemeEnumSchema>

export const VpcIdSchema = Schema.String

export type VpcId = Schema.Schema.Type<typeof VpcIdSchema>

export const LoadBalancerStateEnumSchema = Schema.Literals([
  'active',
  'provisioning',
  'active_impaired',
  'failed',
])

export type LoadBalancerStateEnum = Schema.Schema.Type<typeof LoadBalancerStateEnumSchema>

export const StateReasonSchema = Schema.String

export type StateReason = Schema.Schema.Type<typeof StateReasonSchema>

export const LoadBalancerStateSchema = Schema.Struct({
  Code: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerStateEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The state code. The initial state of the load balancer is <code>provisioning</code>. After the load balancer is fully set up and ready to route traffic, its state is <code>active</code>. If load balancer is routing traffic but does not have the resources it needs to scale, its state is<code>active_impaired</code>. If the load balancer could not be set up, its state is <code>failed</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Reason: Schema.optionalKey(
    (() => {
      const M0 = StateReasonSchema
      const M1 = Schema.Unknown.annotate({ description: 'A description of the state.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about the state of the load balancer.' })

export type LoadBalancerState = Schema.Schema.Type<typeof LoadBalancerStateSchema>

export const LoadBalancerTypeEnumSchema = Schema.Literals(['application', 'network', 'gateway'])

export type LoadBalancerTypeEnum = Schema.Schema.Type<typeof LoadBalancerTypeEnumSchema>

export const ZoneNameSchema = Schema.String

export type ZoneName = Schema.Schema.Type<typeof ZoneNameSchema>

export const SubnetIdSchema = Schema.String

export type SubnetId = Schema.Schema.Type<typeof SubnetIdSchema>

export const OutpostIdSchema = Schema.String

export type OutpostId = Schema.Schema.Type<typeof OutpostIdSchema>

export const IpAddressSchema = Schema.String

export type IpAddress = Schema.Schema.Type<typeof IpAddressSchema>

export const AllocationIdSchema = Schema.String

export type AllocationId = Schema.Schema.Type<typeof AllocationIdSchema>

export const PrivateIPv4AddressSchema = Schema.String

export type PrivateIPv4Address = Schema.Schema.Type<typeof PrivateIPv4AddressSchema>

export const IPv6AddressSchema = Schema.String

export type IPv6Address = Schema.Schema.Type<typeof IPv6AddressSchema>

export const LoadBalancerAddressSchema = Schema.Struct({
  IpAddress: Schema.optionalKey(
    (() => {
      const M0 = IpAddressSchema
      const M1 = Schema.Unknown.annotate({ description: 'The static IP address.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AllocationId: Schema.optionalKey(
    (() => {
      const M0 = AllocationIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Network Load Balancers] The allocation ID of the Elastic IP address for an internal-facing load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PrivateIPv4Address: Schema.optionalKey(
    (() => {
      const M0 = PrivateIPv4AddressSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Network Load Balancers] The private IPv4 address for an internal load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IPv6Address: Schema.optionalKey(
    (() => {
      const M0 = IPv6AddressSchema
      const M1 = Schema.Unknown.annotate({
        description: '[Network Load Balancers] The IPv6 address.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a static IP address for a load balancer.' })

export type LoadBalancerAddress = Schema.Schema.Type<typeof LoadBalancerAddressSchema>

export const LoadBalancerAddressesSchema = Schema.Array(LoadBalancerAddressSchema)

export type LoadBalancerAddresses = Schema.Schema.Type<typeof LoadBalancerAddressesSchema>

export const AvailabilityZoneSchema = Schema.Struct({
  ZoneName: Schema.optionalKey(
    (() => {
      const M0 = ZoneNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the Availability Zone.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SubnetId: Schema.optionalKey(
    (() => {
      const M0 = SubnetIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the subnet. You can specify one subnet per Availability Zone.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  OutpostId: Schema.optionalKey(
    (() => {
      const M0 = OutpostIdSchema
      const M1 = Schema.Unknown.annotate({
        description: '[Application Load Balancers on Outposts] The ID of the Outpost.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LoadBalancerAddresses: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerAddressesSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Network Load Balancers] If you need static IP addresses for your load balancer, you can specify one Elastic IP address per Availability Zone when you create an internal-facing load balancer. For internal load balancers, you can specify a private IP address from the IPv4 range of the subnet.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about an Availability Zone.' })

export type AvailabilityZone = Schema.Schema.Type<typeof AvailabilityZoneSchema>

export const AvailabilityZonesSchema = Schema.Array(AvailabilityZoneSchema)

export type AvailabilityZones = Schema.Schema.Type<typeof AvailabilityZonesSchema>

export const SecurityGroupIdSchema = Schema.String

export type SecurityGroupId = Schema.Schema.Type<typeof SecurityGroupIdSchema>

export const SecurityGroupsSchema = Schema.Array(SecurityGroupIdSchema)

export type SecurityGroups = Schema.Schema.Type<typeof SecurityGroupsSchema>

export const IpAddressTypeSchema = Schema.Literals(['ipv4', 'dualstack'])

export type IpAddressType = Schema.Schema.Type<typeof IpAddressTypeSchema>

export const CustomerOwnedIpv4PoolSchema = Schema.String.check(
  Schema.isPattern(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type CustomerOwnedIpv4Pool = Schema.Schema.Type<typeof CustomerOwnedIpv4PoolSchema>

export const LoadBalancerSchema = Schema.Struct({
  LoadBalancerArn: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  DNSName: Schema.optionalKey(
    (() => {
      const M0 = DNSNameSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The public DNS name of the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  CanonicalHostedZoneId: Schema.optionalKey(
    (() => {
      const M0 = CanonicalHostedZoneIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the Amazon Route 53 hosted zone associated with the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  CreatedTime: Schema.optionalKey(
    (() => {
      const M0 = CreatedTimeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The date and time the load balancer was created.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LoadBalancerName: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the load balancer.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Scheme: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerSchemeEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  VpcId: Schema.optionalKey(
    (() => {
      const M0 = VpcIdSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The ID of the VPC for the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  State: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerStateSchema
      const M1 = Schema.Unknown.annotate({ description: 'The state of the load balancer.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Type: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerTypeEnumSchema
      const M1 = Schema.Unknown.annotate({ description: 'The type of load balancer.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AvailabilityZones: Schema.optionalKey(
    (() => {
      const M0 = AvailabilityZonesSchema
      const M1 = Schema.Unknown.annotate({ description: 'The subnets for the load balancer.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SecurityGroups: Schema.optionalKey(
    (() => {
      const M0 = SecurityGroupsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The IDs of the security groups for the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IpAddressType: Schema.optionalKey(
    (() => {
      const M0 = IpAddressTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses).',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  CustomerOwnedIpv4Pool: Schema.optionalKey(
    (() => {
      const M0 = CustomerOwnedIpv4PoolSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Application Load Balancers on Outposts] The ID of the customer-owned address pool.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a load balancer.' })

export type LoadBalancer = Schema.Schema.Type<typeof LoadBalancerSchema>

export const LoadBalancersSchema = Schema.Array(LoadBalancerSchema)

export type LoadBalancers = Schema.Schema.Type<typeof LoadBalancersSchema>

export const CreateLoadBalancerOutputSchema = Schema.Struct({
  LoadBalancers: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancersSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the load balancer.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      LoadBalancers: [
        {
          AvailabilityZones: [
            { SubnetId: 'subnet-8360a9e7', ZoneName: 'us-west-2a' },
            { SubnetId: 'subnet-b7d581c0', ZoneName: 'us-west-2b' },
          ],
          CanonicalHostedZoneId: 'Z2P70J7EXAMPLE',
          CreatedTime: '2016-03-25T21:29:48.850Z',
          DNSName: 'internal-my-internal-load-balancer-1529930873.us-west-2.elb.amazonaws.com',
          LoadBalancerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-internal-load-balancer/5b49b8d4303115c2',
          LoadBalancerName: 'my-internal-load-balancer',
          Scheme: 'internal',
          SecurityGroups: ['sg-5943793c'],
          State: { Code: 'provisioning' },
          Type: 'application',
          VpcId: 'vpc-3ac0fb5f',
        },
      ],
    },
  ],
})

export type CreateLoadBalancerOutput = Schema.Schema.Type<typeof CreateLoadBalancerOutputSchema>

export const SubnetMappingSchema = Schema.Struct({
  SubnetId: Schema.optionalKey(
    (() => {
      const M0 = SubnetIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the subnet.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AllocationId: Schema.optionalKey(
    (() => {
      const M0 = AllocationIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Network Load Balancers] The allocation ID of the Elastic IP address for an internet-facing load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PrivateIPv4Address: Schema.optionalKey(
    (() => {
      const M0 = PrivateIPv4AddressSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Network Load Balancers] The private IPv4 address for an internal load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IPv6Address: Schema.optionalKey(
    (() => {
      const M0 = IPv6AddressSchema
      const M1 = Schema.Unknown.annotate({
        description: '[Network Load Balancers] The IPv6 address.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a subnet mapping.' })

export type SubnetMapping = Schema.Schema.Type<typeof SubnetMappingSchema>

export const DuplicateLoadBalancerNameExceptionSchema = Schema.Unknown

export type DuplicateLoadBalancerNameException = Schema.Schema.Type<
  typeof DuplicateLoadBalancerNameExceptionSchema
>

export const TooManyLoadBalancersExceptionSchema = Schema.Unknown

export type TooManyLoadBalancersException = Schema.Schema.Type<
  typeof TooManyLoadBalancersExceptionSchema
>

export const SubnetNotFoundExceptionSchema = Schema.Unknown

export type SubnetNotFoundException = Schema.Schema.Type<typeof SubnetNotFoundExceptionSchema>

export const InvalidSubnetExceptionSchema = Schema.Unknown

export type InvalidSubnetException = Schema.Schema.Type<typeof InvalidSubnetExceptionSchema>

export const InvalidSecurityGroupExceptionSchema = Schema.Unknown

export type InvalidSecurityGroupException = Schema.Schema.Type<
  typeof InvalidSecurityGroupExceptionSchema
>

export const InvalidSchemeExceptionSchema = Schema.Unknown

export type InvalidSchemeException = Schema.Schema.Type<typeof InvalidSchemeExceptionSchema>

export const ResourceInUseExceptionSchema = Schema.Unknown

export type ResourceInUseException = Schema.Schema.Type<typeof ResourceInUseExceptionSchema>

export const AllocationIdNotFoundExceptionSchema = Schema.Unknown

export type AllocationIdNotFoundException = Schema.Schema.Type<
  typeof AllocationIdNotFoundExceptionSchema
>

export const AvailabilityZoneNotSupportedExceptionSchema = Schema.Unknown

export type AvailabilityZoneNotSupportedException = Schema.Schema.Type<
  typeof AvailabilityZoneNotSupportedExceptionSchema
>

export const OperationNotPermittedExceptionSchema = Schema.Unknown

export type OperationNotPermittedException = Schema.Schema.Type<
  typeof OperationNotPermittedExceptionSchema
>

export const RuleArnSchema = Schema.String

export type RuleArn = Schema.Schema.Type<typeof RuleArnSchema>

export const StringSchema = Schema.String

export type String = Schema.Schema.Type<typeof StringSchema>

export const ConditionFieldNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 64, {
    expected: 'a string of at most 64 characters',
  }),
)

export type ConditionFieldName = Schema.Schema.Type<typeof ConditionFieldNameSchema>

export const StringValueSchema = Schema.String

export type StringValue = Schema.Schema.Type<typeof StringValueSchema>

export const ListOfStringSchema = Schema.Array(StringValueSchema)

export type ListOfString = Schema.Schema.Type<typeof ListOfStringSchema>

export const HostHeaderConditionConfigSchema = Schema.Struct({
  Values: Schema.optionalKey(
    (() => {
      const M0 = ListOfStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a host header condition.' })

export type HostHeaderConditionConfig = Schema.Schema.Type<typeof HostHeaderConditionConfigSchema>

export const PathPatternConditionConfigSchema = Schema.Struct({
  Values: Schema.optionalKey(
    (() => {
      const M0 = ListOfStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a path pattern condition.' })

export type PathPatternConditionConfig = Schema.Schema.Type<typeof PathPatternConditionConfigSchema>

export const HttpHeaderConditionNameSchema = Schema.String

export type HttpHeaderConditionName = Schema.Schema.Type<typeof HttpHeaderConditionNameSchema>

export const HttpHeaderConditionConfigSchema = Schema.Struct({
  HttpHeaderName: Schema.optionalKey(
    (() => {
      const M0 = HttpHeaderConditionNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Values: Schema.optionalKey(
    (() => {
      const M0 = ListOfStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
})

export type HttpHeaderConditionConfig = Schema.Schema.Type<typeof HttpHeaderConditionConfigSchema>

export const QueryStringKeyValuePairSchema = Schema.Struct({
  Key: Schema.optionalKey(
    (() => {
      const M0 = StringValueSchema
      const M1 = Schema.Unknown.annotate({ description: 'The key. You can omit the key.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Value: Schema.optionalKey(
    (() => {
      const M0 = StringValueSchema
      const M1 = Schema.Unknown.annotate({ description: 'The value.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a key/value pair.' })

export type QueryStringKeyValuePair = Schema.Schema.Type<typeof QueryStringKeyValuePairSchema>

export const QueryStringKeyValuePairListSchema = Schema.Array(QueryStringKeyValuePairSchema)

export type QueryStringKeyValuePairList = Schema.Schema.Type<
  typeof QueryStringKeyValuePairListSchema
>

export const QueryStringConditionConfigSchema = Schema.Struct({
  Values: Schema.optionalKey(
    (() => {
      const M0 = QueryStringKeyValuePairListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
})

export type QueryStringConditionConfig = Schema.Schema.Type<typeof QueryStringConditionConfigSchema>

export const HttpRequestMethodConditionConfigSchema = Schema.Struct({
  Values: Schema.optionalKey(
    (() => {
      const M0 = ListOfStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
})

export type HttpRequestMethodConditionConfig = Schema.Schema.Type<
  typeof HttpRequestMethodConditionConfigSchema
>

export const SourceIpConditionConfigSchema = Schema.Struct({
  Values: Schema.optionalKey(
    (() => {
      const M0 = ListOfStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
})

export type SourceIpConditionConfig = Schema.Schema.Type<typeof SourceIpConditionConfigSchema>

export const RuleConditionSchema = Schema.Struct({
  Field: Schema.optionalKey(
    (() => {
      const M0 = ConditionFieldNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Values: Schema.optionalKey(
    (() => {
      const M0 = ListOfStringSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HostHeaderConfig: Schema.optionalKey(
    (() => {
      const M0 = HostHeaderConditionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PathPatternConfig: Schema.optionalKey(
    (() => {
      const M0 = PathPatternConditionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HttpHeaderConfig: Schema.optionalKey(
    (() => {
      const M0 = HttpHeaderConditionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  QueryStringConfig: Schema.optionalKey(
    (() => {
      const M0 = QueryStringConditionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HttpRequestMethodConfig: Schema.optionalKey(
    (() => {
      const M0 = HttpRequestMethodConditionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SourceIpConfig: Schema.optionalKey(
    (() => {
      const M0 = SourceIpConditionConfigSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
})

export type RuleCondition = Schema.Schema.Type<typeof RuleConditionSchema>

export const RuleConditionListSchema = Schema.Array(RuleConditionSchema)

export type RuleConditionList = Schema.Schema.Type<typeof RuleConditionListSchema>

export const IsDefaultSchema = Schema.Boolean

export type IsDefault = Schema.Schema.Type<typeof IsDefaultSchema>

export const RuleSchema = Schema.Struct({
  RuleArn: Schema.optionalKey(
    (() => {
      const M0 = RuleArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the rule.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Priority: Schema.optionalKey(
    (() => {
      const M0 = StringSchema
      const M1 = Schema.Unknown.annotate({ description: 'The priority.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Conditions: Schema.optionalKey(
    (() => {
      const M0 = RuleConditionListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The conditions. Each rule can include zero or one of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>, and zero or more of the following conditions: <code>http-header</code> and <code>query-string</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Actions: Schema.optionalKey(
    (() => {
      const M0 = ActionsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The actions. Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>redirect</code>, or <code>fixed-response</code>, and it must be the last action to be performed.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IsDefault: Schema.optionalKey(
    (() => {
      const M0 = IsDefaultSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates whether this is the default rule.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a rule.' })

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const RulesSchema = Schema.Array(RuleSchema)

export type Rules = Schema.Schema.Type<typeof RulesSchema>

export const CreateRuleOutputSchema = Schema.Struct({
  Rules: Schema.optionalKey(
    (() => {
      const M0 = RulesSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the rule.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Rules: [
        {
          Actions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          Conditions: [{ Field: 'path-pattern', Values: ['/img/*'] }],
          IsDefault: false,
          Priority: '10',
          RuleArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener-rule/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2/9683b2d02a6cabee',
        },
      ],
    },
  ],
})

export type CreateRuleOutput = Schema.Schema.Type<typeof CreateRuleOutputSchema>

export const PriorityInUseExceptionSchema = Schema.Unknown

export type PriorityInUseException = Schema.Schema.Type<typeof PriorityInUseExceptionSchema>

export const TooManyTargetGroupsExceptionSchema = Schema.Unknown

export type TooManyTargetGroupsException = Schema.Schema.Type<
  typeof TooManyTargetGroupsExceptionSchema
>

export const TooManyRulesExceptionSchema = Schema.Unknown

export type TooManyRulesException = Schema.Schema.Type<typeof TooManyRulesExceptionSchema>

export const TargetGroupNameSchema = Schema.String

export type TargetGroupName = Schema.Schema.Type<typeof TargetGroupNameSchema>

export const HealthCheckPortSchema = Schema.String

export type HealthCheckPort = Schema.Schema.Type<typeof HealthCheckPortSchema>

export const HealthCheckEnabledSchema = Schema.Boolean

export type HealthCheckEnabled = Schema.Schema.Type<typeof HealthCheckEnabledSchema>

export const HealthCheckIntervalSecondsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(5),
  Schema.isLessThanOrEqualTo(300),
)

export type HealthCheckIntervalSeconds = Schema.Schema.Type<typeof HealthCheckIntervalSecondsSchema>

export const HealthCheckTimeoutSecondsSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(2),
  Schema.isLessThanOrEqualTo(120),
)

export type HealthCheckTimeoutSeconds = Schema.Schema.Type<typeof HealthCheckTimeoutSecondsSchema>

export const HealthCheckThresholdCountSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(2),
  Schema.isLessThanOrEqualTo(10),
)

export type HealthCheckThresholdCount = Schema.Schema.Type<typeof HealthCheckThresholdCountSchema>

export const PathSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type Path = Schema.Schema.Type<typeof PathSchema>

export const HttpCodeSchema = Schema.String

export type HttpCode = Schema.Schema.Type<typeof HttpCodeSchema>

export const GrpcCodeSchema = Schema.String

export type GrpcCode = Schema.Schema.Type<typeof GrpcCodeSchema>

export const MatcherSchema = Schema.Struct({
  HttpCode: Schema.optionalKey(
    (() => {
      const M0 = HttpCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  GrpcCode: Schema.optionalKey(
    (() => {
      const M0 = GrpcCodeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
})

export type Matcher = Schema.Schema.Type<typeof MatcherSchema>

export const LoadBalancerArnsSchema = Schema.Array(LoadBalancerArnSchema)

export type LoadBalancerArns = Schema.Schema.Type<typeof LoadBalancerArnsSchema>

export const TargetTypeEnumSchema = Schema.Literals(['instance', 'ip', 'lambda', 'alb'])

export type TargetTypeEnum = Schema.Schema.Type<typeof TargetTypeEnumSchema>

export const ProtocolVersionSchema = Schema.String

export type ProtocolVersion = Schema.Schema.Type<typeof ProtocolVersionSchema>

export const TargetGroupIpAddressTypeEnumSchema = Schema.Literals(['ipv4', 'ipv6'])

export type TargetGroupIpAddressTypeEnum = Schema.Schema.Type<
  typeof TargetGroupIpAddressTypeEnumSchema
>

export const TargetGroupSchema = Schema.Struct({
  TargetGroupArn: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the target group.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  TargetGroupName: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the target group.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Protocol: Schema.optionalKey(
    (() => {
      const M0 = ProtocolEnumSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The protocol to use for routing traffic to the targets.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Port: Schema.optionalKey(
    (() => {
      const M0 = PortSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The port on which the targets are listening. Not used if the target is a Lambda function.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  VpcId: Schema.optionalKey(
    (() => {
      const M0 = VpcIdSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ID of the VPC for the targets.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckProtocol: Schema.optionalKey(
    (() => {
      const M0 = ProtocolEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The protocol to use to connect with the target. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckPort: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckPortSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The port to use to connect with the target.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckEnabled: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckEnabledSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates whether health checks are enabled.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckIntervalSeconds: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckIntervalSecondsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The approximate amount of time, in seconds, between health checks of an individual target.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckTimeoutSeconds: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckTimeoutSecondsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The amount of time, in seconds, during which no response means a failed health check.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthyThresholdCount: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckThresholdCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The number of consecutive health checks successes required before considering an unhealthy target healthy.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  UnhealthyThresholdCount: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckThresholdCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The number of consecutive health check failures required before considering the target unhealthy.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckPath: Schema.optionalKey(
    (() => {
      const M0 = PathSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The destination for health checks on the targets.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Matcher: Schema.optionalKey(
    (() => {
      const M0 = MatcherSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The HTTP or gRPC codes to use when checking for a successful response from a target.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LoadBalancerArns: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerArnsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Amazon Resource Names (ARN) of the load balancers that route traffic to this target group.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  TargetType: Schema.optionalKey(
    (() => {
      const M0 = TargetTypeEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The type of target that you must specify when registering targets with this target group. The possible values are <code>instance</code> (register targets by instance ID), <code>ip</code> (register targets by IP address), <code>lambda</code> (register a single Lambda function as a target), or <code>alb</code> (register a single Application Load Balancer as a target).',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ProtocolVersion: Schema.optionalKey(
    (() => {
      const M0 = ProtocolVersionSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[HTTP/HTTPS protocol] The protocol version. The possible values are <code>GRPC</code>, <code>HTTP1</code>, and <code>HTTP2</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IpAddressType: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupIpAddressTypeEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a target group.' })

export type TargetGroup = Schema.Schema.Type<typeof TargetGroupSchema>

export const TargetGroupsSchema = Schema.Array(TargetGroupSchema)

export type TargetGroups = Schema.Schema.Type<typeof TargetGroupsSchema>

export const CreateTargetGroupOutputSchema = Schema.Struct({
  TargetGroups: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupsSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the target group.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      TargetGroups: [
        {
          HealthCheckIntervalSeconds: 30,
          HealthCheckPath: '/',
          HealthCheckPort: 'traffic-port',
          HealthCheckProtocol: 'HTTP',
          HealthCheckTimeoutSeconds: 5,
          HealthyThresholdCount: 5,
          Matcher: { HttpCode: '200' },
          Port: 80,
          Protocol: 'HTTP',
          TargetGroupArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
          TargetGroupName: 'my-targets',
          UnhealthyThresholdCount: 2,
          VpcId: 'vpc-3ac0fb5f',
        },
      ],
    },
  ],
})

export type CreateTargetGroupOutput = Schema.Schema.Type<typeof CreateTargetGroupOutputSchema>

export const DuplicateTargetGroupNameExceptionSchema = Schema.Unknown

export type DuplicateTargetGroupNameException = Schema.Schema.Type<
  typeof DuplicateTargetGroupNameExceptionSchema
>

export const DeleteListenerOutputSchema = Schema.Struct({})

export type DeleteListenerOutput = Schema.Schema.Type<typeof DeleteListenerOutputSchema>

export const DeleteLoadBalancerOutputSchema = Schema.Struct({})

export type DeleteLoadBalancerOutput = Schema.Schema.Type<typeof DeleteLoadBalancerOutputSchema>

export const DeleteRuleOutputSchema = Schema.Struct({})

export type DeleteRuleOutput = Schema.Schema.Type<typeof DeleteRuleOutputSchema>

export const DeleteTargetGroupOutputSchema = Schema.Struct({})

export type DeleteTargetGroupOutput = Schema.Schema.Type<typeof DeleteTargetGroupOutputSchema>

export const DeregisterTargetsOutputSchema = Schema.Struct({})

export type DeregisterTargetsOutput = Schema.Schema.Type<typeof DeregisterTargetsOutputSchema>

export const TargetIdSchema = Schema.String

export type TargetId = Schema.Schema.Type<typeof TargetIdSchema>

export const TargetDescriptionSchema = Schema.Struct({
  Id: (() => {
    const M0 = TargetIdSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Port: Schema.optionalKey(
    (() => {
      const M0 = PortSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AvailabilityZone: Schema.optionalKey(
    (() => {
      const M0 = ZoneNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a target.' })

export type TargetDescription = Schema.Schema.Type<typeof TargetDescriptionSchema>

export const InvalidTargetExceptionSchema = Schema.Unknown

export type InvalidTargetException = Schema.Schema.Type<typeof InvalidTargetExceptionSchema>

export const NameSchema = Schema.String

export type Name = Schema.Schema.Type<typeof NameSchema>

export const MaxSchema = Schema.String

export type Max = Schema.Schema.Type<typeof MaxSchema>

export const LimitSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = NameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The name of the limit. The possible values are:</p> <ul> <li> <p>application-load-balancers</p> </li> <li> <p>condition-values-per-alb-rule</p> </li> <li> <p>condition-wildcards-per-alb-rule</p> </li> <li> <p>gateway-load-balancers</p> </li> <li> <p>gateway-load-balancers-per-vpc</p> </li> <li> <p>geneve-target-groups</p> </li> <li> <p>listeners-per-application-load-balancer</p> </li> <li> <p>listeners-per-network-load-balancer</p> </li> <li> <p>network-load-balancers</p> </li> <li> <p>rules-per-application-load-balancer</p> </li> <li> <p>target-groups</p> </li> <li> <p>target-groups-per-action-on-application-load-balancer</p> </li> <li> <p>target-groups-per-action-on-network-load-balancer</p> </li> <li> <p>target-groups-per-application-load-balancer</p> </li> <li> <p>targets-per-application-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-gateway-load-balancer</p> </li> <li> <p>targets-per-availability-zone-per-network-load-balancer</p> </li> <li> <p>targets-per-network-load-balancer</p> </li> </ul>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Max: Schema.optionalKey(
    (() => {
      const M0 = MaxSchema
      const M1 = Schema.Unknown.annotate({ description: 'The maximum value of the limit.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  description:
    'Information about an Elastic Load Balancing resource limit for your Amazon Web Services account.',
})

export type Limit = Schema.Schema.Type<typeof LimitSchema>

export const LimitsSchema = Schema.Array(LimitSchema)

export type Limits = Schema.Schema.Type<typeof LimitsSchema>

export const MarkerSchema = Schema.String

export type Marker = Schema.Schema.Type<typeof MarkerSchema>

export const DescribeAccountLimitsOutputSchema = Schema.Struct({
  Limits: Schema.optionalKey(
    (() => {
      const M0 = LimitsSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the limits.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextMarker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeAccountLimitsOutput = Schema.Schema.Type<
  typeof DescribeAccountLimitsOutputSchema
>

export const DescribeListenerCertificatesOutputSchema = Schema.Struct({
  Certificates: Schema.optionalKey(
    (() => {
      const M0 = CertificateListSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the certificates.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextMarker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeListenerCertificatesOutput = Schema.Schema.Type<
  typeof DescribeListenerCertificatesOutputSchema
>

export const DescribeListenersOutputSchema = Schema.Struct({
  Listeners: Schema.optionalKey(
    (() => {
      const M0 = ListenersSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the listeners.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextMarker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Listeners: [
        {
          DefaultActions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          ListenerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2',
          LoadBalancerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          Port: 80,
          Protocol: 'HTTP',
        },
      ],
    },
  ],
})

export type DescribeListenersOutput = Schema.Schema.Type<typeof DescribeListenersOutputSchema>

export const LoadBalancerAttributeKeySchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._]+$/),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type LoadBalancerAttributeKey = Schema.Schema.Type<typeof LoadBalancerAttributeKeySchema>

export const LoadBalancerAttributeValueSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length <= 1024, {
    expected: 'a string of at most 1024 characters',
  }),
)

export type LoadBalancerAttributeValue = Schema.Schema.Type<typeof LoadBalancerAttributeValueSchema>

export const LoadBalancerAttributeSchema = Schema.Struct({
  Key: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerAttributeKeySchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The name of the attribute.</p> <p>The following attributes are supported by all load balancers:</p> <ul> <li> <p> <code>deletion_protection.enabled</code> - Indicates whether deletion protection is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>load_balancing.cross_zone.enabled</code> - Indicates whether cross-zone load balancing is enabled. The possible values are <code>true</code> and <code>false</code>. The default for Network Load Balancers and Gateway Load Balancers is <code>false</code>. The default for Application Load Balancers is <code>true</code>, and cannot be changed.</p> </li> </ul> <p>The following attributes are supported by both Application Load Balancers and Network Load Balancers:</p> <ul> <li> <p> <code>access_logs.s3.enabled</code> - Indicates whether access logs are enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>access_logs.s3.bucket</code> - The name of the S3 bucket for the access logs. This attribute is required if access logs are enabled. The bucket must exist in the same region as the load balancer and have a bucket policy that grants Elastic Load Balancing permissions to write to the bucket.</p> </li> <li> <p> <code>access_logs.s3.prefix</code> - The prefix for the location in the S3 bucket for the access logs.</p> </li> <li> <p> <code>ipv6.deny_all_igw_traffic</code> - Blocks internet gateway (IGW) access to the load balancer. It is set to <code>false</code> for internet-facing load balancers and <code>true</code> for internal load balancers, preventing unintended access to your internal load balancer through an internet gateway.</p> </li> </ul> <p>The following attributes are supported by only Application Load Balancers:</p> <ul> <li> <p> <code>idle_timeout.timeout_seconds</code> - The idle timeout value, in seconds. The valid range is 1-4000 seconds. The default is 60 seconds.</p> </li> <li> <p> <code>routing.http.desync_mitigation_mode</code> - Determines how the load balancer handles requests that might pose a security risk to your application. The possible values are <code>monitor</code>, <code>defensive</code>, and <code>strictest</code>. The default is <code>defensive</code>.</p> </li> <li> <p> <code>routing.http.drop_invalid_header_fields.enabled</code> - Indicates whether HTTP headers with invalid header fields are removed by the load balancer (<code>true</code>) or routed to targets (<code>false</code>). The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.preserve_host_header.enabled</code> - Indicates whether the Application Load Balancer should preserve the <code>Host</code> header in the HTTP request and send it to the target without any change. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.x_amzn_tls_version_and_cipher_suite.enabled</code> - Indicates whether the two headers (<code>x-amzn-tls-version</code> and <code>x-amzn-tls-cipher-suite</code>), which contain information about the negotiated TLS version and cipher suite, are added to the client request before sending it to the target. The <code>x-amzn-tls-version</code> header has information about the TLS protocol version negotiated with the client, and the <code>x-amzn-tls-cipher-suite</code> header has information about the cipher suite negotiated with the client. Both headers are in OpenSSL format. The possible values for the attribute are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.xff_client_port.enabled</code> - Indicates whether the <code>X-Forwarded-For</code> header should preserve the source port that the client used to connect to the load balancer. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>routing.http.xff_header_processing.mode</code> - Enables you to modify, preserve, or remove the <code>X-Forwarded-For</code> header in the HTTP request before the Application Load Balancer sends the request to the target. The possible values are <code>append</code>, <code>preserve</code>, and <code>remove</code>. The default is <code>append</code>.</p> <ul> <li> <p>If the value is <code>append</code>, the Application Load Balancer adds the client IP address (of the last hop) to the <code>X-Forwarded-For</code> header in the HTTP request before it sends it to targets.</p> </li> <li> <p>If the value is <code>preserve</code> the Application Load Balancer preserves the <code>X-Forwarded-For</code> header in the HTTP request, and sends it to targets without any change.</p> </li> <li> <p>If the value is <code>remove</code>, the Application Load Balancer removes the <code>X-Forwarded-For</code> header in the HTTP request before it sends it to targets.</p> </li> </ul> </li> <li> <p> <code>routing.http2.enabled</code> - Indicates whether HTTP/2 is enabled. The possible values are <code>true</code> and <code>false</code>. The default is <code>true</code>. Elastic Load Balancing requires that message header names contain only alphanumeric characters and hyphens.</p> </li> <li> <p> <code>waf.fail_open.enabled</code> - Indicates whether to allow a WAF-enabled load balancer to route requests to targets if it is unable to forward the request to Amazon Web Services WAF. The possible values are <code>true</code> and <code>false</code>. The default is <code>false</code>.</p> </li> </ul>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Value: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerAttributeValueSchema
      const M1 = Schema.Unknown.annotate({ description: 'The value of the attribute.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a load balancer attribute.' })

export type LoadBalancerAttribute = Schema.Schema.Type<typeof LoadBalancerAttributeSchema>

export const LoadBalancerAttributesSchema = Schema.Array(LoadBalancerAttributeSchema).check(
  Schema.isMaxLength(20),
)

export type LoadBalancerAttributes = Schema.Schema.Type<typeof LoadBalancerAttributesSchema>

export const DescribeLoadBalancerAttributesOutputSchema = Schema.Struct({
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerAttributesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the load balancer attributes.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Attributes: [
        { Key: 'access_logs.s3.enabled', Value: 'false' },
        { Key: 'idle_timeout.timeout_seconds', Value: '60' },
        { Key: 'access_logs.s3.prefix', Value: '' },
        { Key: 'deletion_protection.enabled', Value: 'false' },
        { Key: 'access_logs.s3.bucket', Value: '' },
      ],
    },
  ],
})

export type DescribeLoadBalancerAttributesOutput = Schema.Schema.Type<
  typeof DescribeLoadBalancerAttributesOutputSchema
>

export const DescribeLoadBalancersOutputSchema = Schema.Struct({
  LoadBalancers: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancersSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the load balancers.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextMarker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      LoadBalancers: [
        {
          AvailabilityZones: [
            { SubnetId: 'subnet-8360a9e7', ZoneName: 'us-west-2a' },
            { SubnetId: 'subnet-b7d581c0', ZoneName: 'us-west-2b' },
          ],
          CanonicalHostedZoneId: 'Z2P70J7EXAMPLE',
          CreatedTime: '2016-03-25T21:26:12.920Z',
          DNSName: 'my-load-balancer-424835706.us-west-2.elb.amazonaws.com',
          LoadBalancerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          LoadBalancerName: 'my-load-balancer',
          Scheme: 'internet-facing',
          SecurityGroups: ['sg-5943793c'],
          State: { Code: 'active' },
          Type: 'application',
          VpcId: 'vpc-3ac0fb5f',
        },
      ],
    },
  ],
})

export type DescribeLoadBalancersOutput = Schema.Schema.Type<
  typeof DescribeLoadBalancersOutputSchema
>

export const DescribeRulesOutputSchema = Schema.Struct({
  Rules: Schema.optionalKey(
    (() => {
      const M0 = RulesSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the rules.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextMarker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Rules: [
        {
          Actions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          Conditions: [{ Field: 'path-pattern', Values: ['/img/*'] }],
          IsDefault: false,
          Priority: '10',
          RuleArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener-rule/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2/9683b2d02a6cabee',
        },
      ],
    },
  ],
})

export type DescribeRulesOutput = Schema.Schema.Type<typeof DescribeRulesOutputSchema>

export const SslProtocolSchema = Schema.String

export type SslProtocol = Schema.Schema.Type<typeof SslProtocolSchema>

export const SslProtocolsSchema = Schema.Array(SslProtocolSchema)

export type SslProtocols = Schema.Schema.Type<typeof SslProtocolsSchema>

export const CipherNameSchema = Schema.String

export type CipherName = Schema.Schema.Type<typeof CipherNameSchema>

export const CipherPrioritySchema = Schema.Number.check(Schema.isInt())

export type CipherPriority = Schema.Schema.Type<typeof CipherPrioritySchema>

export const CipherSchema = Schema.Struct({
  Name: Schema.optionalKey(
    (() => {
      const M0 = CipherNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the cipher.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Priority: Schema.optionalKey(
    (() => {
      const M0 = CipherPrioritySchema
      const M1 = Schema.Unknown.annotate({ description: 'The priority of the cipher.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a cipher used in a policy.' })

export type Cipher = Schema.Schema.Type<typeof CipherSchema>

export const CiphersSchema = Schema.Array(CipherSchema)

export type Ciphers = Schema.Schema.Type<typeof CiphersSchema>

export const SslPolicySchema = Schema.Struct({
  SslProtocols: Schema.optionalKey(
    (() => {
      const M0 = SslProtocolsSchema
      const M1 = Schema.Unknown.annotate({ description: 'The protocols.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Ciphers: Schema.optionalKey(
    (() => {
      const M0 = CiphersSchema
      const M1 = Schema.Unknown.annotate({ description: 'The ciphers.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Name: Schema.optionalKey(
    (() => {
      const M0 = SslPolicyNameSchema
      const M1 = Schema.Unknown.annotate({ description: 'The name of the policy.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SupportedLoadBalancerTypes: Schema.optionalKey(
    (() => {
      const M0 = ListOfStringSchema
      const M1 = Schema.Unknown.annotate({ description: ' The supported load balancers. ' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a policy used for SSL negotiation.' })

export type SslPolicy = Schema.Schema.Type<typeof SslPolicySchema>

export const SslPoliciesSchema = Schema.Array(SslPolicySchema)

export type SslPolicies = Schema.Schema.Type<typeof SslPoliciesSchema>

export const DescribeSSLPoliciesOutputSchema = Schema.Struct({
  SslPolicies: Schema.optionalKey(
    (() => {
      const M0 = SslPoliciesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the security policies.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextMarker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      SslPolicies: [
        {
          Ciphers: [
            { Name: 'ECDHE-ECDSA-AES128-GCM-SHA256', Priority: 1 },
            { Name: 'ECDHE-RSA-AES128-GCM-SHA256', Priority: 2 },
            { Name: 'ECDHE-ECDSA-AES128-SHA256', Priority: 3 },
            { Name: 'ECDHE-RSA-AES128-SHA256', Priority: 4 },
            { Name: 'ECDHE-ECDSA-AES128-SHA', Priority: 5 },
            { Name: 'ECDHE-RSA-AES128-SHA', Priority: 6 },
            { Name: 'DHE-RSA-AES128-SHA', Priority: 7 },
            { Name: 'ECDHE-ECDSA-AES256-GCM-SHA384', Priority: 8 },
            { Name: 'ECDHE-RSA-AES256-GCM-SHA384', Priority: 9 },
            { Name: 'ECDHE-ECDSA-AES256-SHA384', Priority: 10 },
            { Name: 'ECDHE-RSA-AES256-SHA384', Priority: 11 },
            { Name: 'ECDHE-RSA-AES256-SHA', Priority: 12 },
            { Name: 'ECDHE-ECDSA-AES256-SHA', Priority: 13 },
            { Name: 'AES128-GCM-SHA256', Priority: 14 },
            { Name: 'AES128-SHA256', Priority: 15 },
            { Name: 'AES128-SHA', Priority: 16 },
            { Name: 'AES256-GCM-SHA384', Priority: 17 },
            { Name: 'AES256-SHA256', Priority: 18 },
            { Name: 'AES256-SHA', Priority: 19 },
          ],
          Name: 'ELBSecurityPolicy-2015-05',
          SslProtocols: ['TLSv1', 'TLSv1.1', 'TLSv1.2'],
        },
      ],
    },
  ],
})

export type DescribeSSLPoliciesOutput = Schema.Schema.Type<typeof DescribeSSLPoliciesOutputSchema>

export const TagListSchema = Schema.Array(TagSchema).check(Schema.isMinLength(1))

export type TagList = Schema.Schema.Type<typeof TagListSchema>

export const TagDescriptionSchema = Schema.Struct({
  ResourceArn: Schema.optionalKey(
    (() => {
      const M0 = ResourceArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the resource.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the tags.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'The tags associated with a resource.' })

export type TagDescription = Schema.Schema.Type<typeof TagDescriptionSchema>

export const TagDescriptionsSchema = Schema.Array(TagDescriptionSchema)

export type TagDescriptions = Schema.Schema.Type<typeof TagDescriptionsSchema>

export const DescribeTagsOutputSchema = Schema.Struct({
  TagDescriptions: Schema.optionalKey(
    (() => {
      const M0 = TagDescriptionsSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the tags.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      TagDescriptions: [
        {
          ResourceArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          Tags: [
            { Key: 'project', Value: 'lima' },
            { Key: 'department', Value: 'digital-media' },
          ],
        },
      ],
    },
  ],
})

export type DescribeTagsOutput = Schema.Schema.Type<typeof DescribeTagsOutputSchema>

export const TargetGroupAttributeKeySchema = Schema.String.check(
  Schema.isPattern(/^[a-zA-Z0-9._]+$/),
  Schema.makeFilter((input) => [...input].length <= 256, {
    expected: 'a string of at most 256 characters',
  }),
)

export type TargetGroupAttributeKey = Schema.Schema.Type<typeof TargetGroupAttributeKeySchema>

export const TargetGroupAttributeValueSchema = Schema.String

export type TargetGroupAttributeValue = Schema.Schema.Type<typeof TargetGroupAttributeValueSchema>

export const TargetGroupAttributeSchema = Schema.Struct({
  Key: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupAttributeKeySchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>The name of the attribute.</p> <p>The following attributes are supported by all load balancers:</p> <ul> <li> <p> <code>deregistration_delay.timeout_seconds</code> - The amount of time, in seconds, for Elastic Load Balancing to wait before changing the state of a deregistering target from <code>draining</code> to <code>unused</code>. The range is 0-3600 seconds. The default value is 300 seconds. If the target is a Lambda function, this attribute is not supported.</p> </li> <li> <p> <code>stickiness.enabled</code> - Indicates whether target stickiness is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>stickiness.type</code> - Indicates the type of stickiness. The possible values are:</p> <ul> <li> <p> <code>lb_cookie</code> and <code>app_cookie</code> for Application Load Balancers.</p> </li> <li> <p> <code>source_ip</code> for Network Load Balancers.</p> </li> <li> <p> <code>source_ip_dest_ip</code> and <code>source_ip_dest_ip_proto</code> for Gateway Load Balancers.</p> </li> </ul> </li> </ul> <p>The following attributes are supported by Application Load Balancers and Network Load Balancers:</p> <ul> <li> <p> <code>load_balancing.cross_zone.enabled</code> - Indicates whether cross zone load balancing is enabled. The value is <code>true</code>, <code>false</code> or <code>use_load_balancer_configuration</code>. The default is <code>use_load_balancer_configuration</code>.</p> </li> <li> <p> <code>target_group_health.dns_failover.minimum_healthy_targets.count</code> - The minimum number of targets that must be healthy. If the number of healthy targets is below this value, mark the zone as unhealthy in DNS, so that traffic is routed only to healthy zones. The possible values are <code>off</code> or an integer from 1 to the maximum number of targets. The default is <code>off</code>.</p> </li> <li> <p> <code>target_group_health.dns_failover.minimum_healthy_targets.percentage</code> - The minimum percentage of targets that must be healthy. If the percentage of healthy targets is below this value, mark the zone as unhealthy in DNS, so that traffic is routed only to healthy zones. The possible values are <code>off</code> or an integer from 1 to 100. The default is <code>off</code>.</p> </li> <li> <p> <code>target_group_health.unhealthy_state_routing.minimum_healthy_targets.count</code> - The minimum number of targets that must be healthy. If the number of healthy targets is below this value, send traffic to all targets, including unhealthy targets. The possible values are 1 to the maximum number of targets. The default is 1.</p> </li> <li> <p> <code>target_group_health.unhealthy_state_routing.minimum_healthy_targets.percentage</code> - The minimum percentage of targets that must be healthy. If the percentage of healthy targets is below this value, send traffic to all targets, including unhealthy targets. The possible values are <code>off</code> or an integer from 1 to 100. The default is <code>off</code>.</p> </li> </ul> <p>The following attributes are supported only if the load balancer is an Application Load Balancer and the target is an instance or an IP address:</p> <ul> <li> <p> <code>load_balancing.algorithm.type</code> - The load balancing algorithm determines how the load balancer selects targets when routing requests. The value is <code>round_robin</code> or <code>least_outstanding_requests</code>. The default is <code>round_robin</code>.</p> </li> <li> <p> <code>slow_start.duration_seconds</code> - The time period, in seconds, during which a newly registered target receives an increasing share of the traffic to the target group. After this time period ends, the target receives its full share of traffic. The range is 30-900 seconds (15 minutes). The default is 0 seconds (disabled).</p> </li> <li> <p> <code>stickiness.app_cookie.cookie_name</code> - Indicates the name of the application-based cookie. Names that start with the following prefixes are not allowed: <code>AWSALB</code>, <code>AWSALBAPP</code>, and <code>AWSALBTG</code>; they're reserved for use by the load balancer.</p> </li> <li> <p> <code>stickiness.app_cookie.duration_seconds</code> - The time period, in seconds, during which requests from a client should be routed to the same target. After this time period expires, the application-based cookie is considered stale. The range is 1 second to 1 week (604800 seconds). The default value is 1 day (86400 seconds).</p> </li> <li> <p> <code>stickiness.lb_cookie.duration_seconds</code> - The time period, in seconds, during which requests from a client should be routed to the same target. After this time period expires, the load balancer-generated cookie is considered stale. The range is 1 second to 1 week (604800 seconds). The default value is 1 day (86400 seconds). </p> </li> </ul> <p>The following attribute is supported only if the load balancer is an Application Load Balancer and the target is a Lambda function:</p> <ul> <li> <p> <code>lambda.multi_value_headers.enabled</code> - Indicates whether the request and response headers that are exchanged between the load balancer and the Lambda function include arrays of values or strings. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>. If the value is <code>false</code> and the request contains a duplicate header field name or query parameter key, the load balancer uses the last value sent by the client.</p> </li> </ul> <p>The following attributes are supported only by Network Load Balancers:</p> <ul> <li> <p> <code>deregistration_delay.connection_termination.enabled</code> - Indicates whether the load balancer terminates connections at the end of the deregistration timeout. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>.</p> </li> <li> <p> <code>preserve_client_ip.enabled</code> - Indicates whether client IP preservation is enabled. The value is <code>true</code> or <code>false</code>. The default is disabled if the target group type is IP address and the target group protocol is TCP or TLS. Otherwise, the default is enabled. Client IP preservation cannot be disabled for UDP and TCP_UDP target groups.</p> </li> <li> <p> <code>proxy_protocol_v2.enabled</code> - Indicates whether Proxy Protocol version 2 is enabled. The value is <code>true</code> or <code>false</code>. The default is <code>false</code>. </p> </li> </ul> <p>The following attributes are supported only by Gateway Load Balancers:</p> <ul> <li> <p> <code>target_failover.on_deregistration</code> - Indicates how the Gateway Load Balancer handles existing flows when a target is deregistered. The possible values are <code>rebalance</code> and <code>no_rebalance</code>. The default is <code>no_rebalance</code>. The two attributes (<code>target_failover.on_deregistration</code> and <code>target_failover.on_unhealthy</code>) can't be set independently. The value you set for both attributes must be the same. </p> </li> <li> <p> <code>target_failover.on_unhealthy</code> - Indicates how the Gateway Load Balancer handles existing flows when a target is unhealthy. The possible values are <code>rebalance</code> and <code>no_rebalance</code>. The default is <code>no_rebalance</code>. The two attributes (<code>target_failover.on_deregistration</code> and <code>target_failover.on_unhealthy</code>) cannot be set independently. The value you set for both attributes must be the same. </p> </li> </ul>",
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Value: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupAttributeValueSchema
      const M1 = Schema.Unknown.annotate({ description: 'The value of the attribute.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about a target group attribute.' })

export type TargetGroupAttribute = Schema.Schema.Type<typeof TargetGroupAttributeSchema>

export const TargetGroupAttributesSchema = Schema.Array(TargetGroupAttributeSchema)

export type TargetGroupAttributes = Schema.Schema.Type<typeof TargetGroupAttributesSchema>

export const DescribeTargetGroupAttributesOutputSchema = Schema.Struct({
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupAttributesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the target group attributes',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Attributes: [
        { Key: 'stickiness.enabled', Value: 'false' },
        { Key: 'deregistration_delay.timeout_seconds', Value: '300' },
        { Key: 'stickiness.type', Value: 'lb_cookie' },
        { Key: 'stickiness.lb_cookie.duration_seconds', Value: '86400' },
      ],
    },
  ],
})

export type DescribeTargetGroupAttributesOutput = Schema.Schema.Type<
  typeof DescribeTargetGroupAttributesOutputSchema
>

export const DescribeTargetGroupsOutputSchema = Schema.Struct({
  TargetGroups: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupsSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the target groups.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  NextMarker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'If there are additional results, this is the marker for the next set of results. Otherwise, this is null.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      TargetGroups: [
        {
          HealthCheckIntervalSeconds: 30,
          HealthCheckPath: '/',
          HealthCheckPort: 'traffic-port',
          HealthCheckProtocol: 'HTTP',
          HealthCheckTimeoutSeconds: 5,
          HealthyThresholdCount: 5,
          LoadBalancerArns: [
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          ],
          Matcher: { HttpCode: '200' },
          Port: 80,
          Protocol: 'HTTP',
          TargetGroupArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
          TargetGroupName: 'my-targets',
          UnhealthyThresholdCount: 2,
          VpcId: 'vpc-3ac0fb5f',
        },
      ],
    },
  ],
})

export type DescribeTargetGroupsOutput = Schema.Schema.Type<typeof DescribeTargetGroupsOutputSchema>

export const TargetHealthStateEnumSchema = Schema.Literals([
  'initial',
  'healthy',
  'unhealthy',
  'unused',
  'draining',
  'unavailable',
])

export type TargetHealthStateEnum = Schema.Schema.Type<typeof TargetHealthStateEnumSchema>

export const TargetHealthReasonEnumSchema = Schema.Literals([
  'Elb.RegistrationInProgress',
  'Elb.InitialHealthChecking',
  'Target.ResponseCodeMismatch',
  'Target.Timeout',
  'Target.FailedHealthChecks',
  'Target.NotRegistered',
  'Target.NotInUse',
  'Target.DeregistrationInProgress',
  'Target.InvalidState',
  'Target.IpUnusable',
  'Target.HealthCheckDisabled',
  'Elb.InternalError',
])

export type TargetHealthReasonEnum = Schema.Schema.Type<typeof TargetHealthReasonEnumSchema>

export const DescriptionSchema = Schema.String

export type Description = Schema.Schema.Type<typeof DescriptionSchema>

export const TargetHealthSchema = Schema.Struct({
  State: Schema.optionalKey(
    (() => {
      const M0 = TargetHealthStateEnumSchema
      const M1 = Schema.Unknown.annotate({ description: 'The state of the target.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Reason: Schema.optionalKey(
    (() => {
      const M0 = TargetHealthReasonEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The reason code.</p> <p>If the target state is <code>healthy</code>, a reason code is not provided.</p> <p>If the target state is <code>initial</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Elb.RegistrationInProgress</code> - The target is in the process of being registered with the load balancer.</p> </li> <li> <p> <code>Elb.InitialHealthChecking</code> - The load balancer is still sending the target the minimum number of health checks required to determine its health status.</p> </li> </ul> <p>If the target state is <code>unhealthy</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Target.ResponseCodeMismatch</code> - The health checks did not return an expected HTTP code. Applies only to Application Load Balancers and Gateway Load Balancers.</p> </li> <li> <p> <code>Target.Timeout</code> - The health check requests timed out. Applies only to Application Load Balancers and Gateway Load Balancers.</p> </li> <li> <p> <code>Target.FailedHealthChecks</code> - The load balancer received an error while establishing a connection to the target or the target response was malformed.</p> </li> <li> <p> <code>Elb.InternalError</code> - The health checks failed due to an internal error. Applies only to Application Load Balancers.</p> </li> </ul> <p>If the target state is <code>unused</code>, the reason code can be one of the following values:</p> <ul> <li> <p> <code>Target.NotRegistered</code> - The target is not registered with the target group.</p> </li> <li> <p> <code>Target.NotInUse</code> - The target group is not used by any load balancer or the target is in an Availability Zone that is not enabled for its load balancer.</p> </li> <li> <p> <code>Target.InvalidState</code> - The target is in the stopped or terminated state.</p> </li> <li> <p> <code>Target.IpUnusable</code> - The target IP address is reserved for use by a load balancer.</p> </li> </ul> <p>If the target state is <code>draining</code>, the reason code can be the following value:</p> <ul> <li> <p> <code>Target.DeregistrationInProgress</code> - The target is in the process of being deregistered and the deregistration delay period has not expired.</p> </li> </ul> <p>If the target state is <code>unavailable</code>, the reason code can be the following value:</p> <ul> <li> <p> <code>Target.HealthCheckDisabled</code> - Health checks are disabled for the target group. Applies only to Application Load Balancers.</p> </li> <li> <p> <code>Elb.InternalError</code> - Target health is unavailable due to an internal error. Applies only to Network Load Balancers.</p> </li> </ul>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Description: Schema.optionalKey(
    (() => {
      const M0 = DescriptionSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'A description of the target health that provides additional details. If the state is <code>healthy</code>, a description is not provided.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about the current health of a target.' })

export type TargetHealth = Schema.Schema.Type<typeof TargetHealthSchema>

export const TargetHealthDescriptionSchema = Schema.Struct({
  Target: Schema.optionalKey(
    (() => {
      const M0 = TargetDescriptionSchema
      const M1 = Schema.Unknown.annotate({ description: 'The description of the target.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckPort: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckPortSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The port to use to connect with the target.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  TargetHealth: Schema.optionalKey(
    (() => {
      const M0 = TargetHealthSchema
      const M1 = Schema.Unknown.annotate({ description: 'The health information for the target.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about the health of a target.' })

export type TargetHealthDescription = Schema.Schema.Type<typeof TargetHealthDescriptionSchema>

export const TargetHealthDescriptionsSchema = Schema.Array(TargetHealthDescriptionSchema)

export type TargetHealthDescriptions = Schema.Schema.Type<typeof TargetHealthDescriptionsSchema>

export const DescribeTargetHealthOutputSchema = Schema.Struct({
  TargetHealthDescriptions: Schema.optionalKey(
    (() => {
      const M0 = TargetHealthDescriptionsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the health of the targets.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      TargetHealthDescriptions: [
        {
          HealthCheckPort: '80',
          Target: { Id: 'i-0f76fade', Port: 80 },
          TargetHealth: { State: 'healthy' },
        },
      ],
    },
  ],
})

export type DescribeTargetHealthOutput = Schema.Schema.Type<typeof DescribeTargetHealthOutputSchema>

export const HealthUnavailableExceptionSchema = Schema.Unknown

export type HealthUnavailableException = Schema.Schema.Type<typeof HealthUnavailableExceptionSchema>

export const ModifyListenerOutputSchema = Schema.Struct({
  Listeners: Schema.optionalKey(
    (() => {
      const M0 = ListenersSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the modified listener.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Listeners: [
        {
          Certificates: [
            { CertificateArn: 'arn:aws:iam::123456789012:server-certificate/my-new-server-cert' },
          ],
          DefaultActions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          ListenerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener/app/my-load-balancer/50dc6c495c0c9188/0467ef3c8400ae65',
          LoadBalancerArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          Port: 443,
          Protocol: 'HTTPS',
          SslPolicy: 'ELBSecurityPolicy-2015-05',
        },
      ],
    },
  ],
})

export type ModifyListenerOutput = Schema.Schema.Type<typeof ModifyListenerOutputSchema>

export const ModifyLoadBalancerAttributesOutputSchema = Schema.Struct({
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerAttributesSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the load balancer attributes.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Attributes: [
        { Key: 'access_logs.s3.enabled', Value: 'true' },
        { Key: 'access_logs.s3.bucket', Value: 'my-load-balancer-logs' },
        { Key: 'access_logs.s3.prefix', Value: 'myapp' },
        { Key: 'idle_timeout.timeout_seconds', Value: '60' },
        { Key: 'deletion_protection.enabled', Value: 'false' },
      ],
    },
  ],
})

export type ModifyLoadBalancerAttributesOutput = Schema.Schema.Type<
  typeof ModifyLoadBalancerAttributesOutputSchema
>

export const ModifyRuleOutputSchema = Schema.Struct({
  Rules: Schema.optionalKey(
    (() => {
      const M0 = RulesSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the modified rule.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Rules: [
        {
          Actions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          Conditions: [{ Field: 'path-pattern', Values: ['/images/*'] }],
          IsDefault: false,
          Priority: '10',
          RuleArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener-rule/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2/9683b2d02a6cabee',
        },
      ],
    },
  ],
})

export type ModifyRuleOutput = Schema.Schema.Type<typeof ModifyRuleOutputSchema>

export const ModifyTargetGroupOutputSchema = Schema.Struct({
  TargetGroups: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Information about the modified target group.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      TargetGroups: [
        {
          HealthCheckIntervalSeconds: 30,
          HealthCheckPort: '443',
          HealthCheckProtocol: 'HTTPS',
          HealthCheckTimeoutSeconds: 5,
          HealthyThresholdCount: 5,
          LoadBalancerArns: [
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:loadbalancer/app/my-load-balancer/50dc6c495c0c9188',
          ],
          Matcher: { HttpCode: '200' },
          Port: 443,
          Protocol: 'HTTPS',
          TargetGroupArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-https-targets/2453ed029918f21f',
          TargetGroupName: 'my-https-targets',
          UnhealthyThresholdCount: 2,
          VpcId: 'vpc-3ac0fb5f',
        },
      ],
    },
  ],
})

export type ModifyTargetGroupOutput = Schema.Schema.Type<typeof ModifyTargetGroupOutputSchema>

export const ModifyTargetGroupAttributesOutputSchema = Schema.Struct({
  Attributes: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupAttributesSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the attributes.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Attributes: [
        { Key: 'stickiness.enabled', Value: 'false' },
        { Key: 'deregistration_delay.timeout_seconds', Value: '600' },
        { Key: 'stickiness.type', Value: 'lb_cookie' },
        { Key: 'stickiness.lb_cookie.duration_seconds', Value: '86400' },
      ],
    },
  ],
})

export type ModifyTargetGroupAttributesOutput = Schema.Schema.Type<
  typeof ModifyTargetGroupAttributesOutputSchema
>

export const RegisterTargetsOutputSchema = Schema.Struct({})

export type RegisterTargetsOutput = Schema.Schema.Type<typeof RegisterTargetsOutputSchema>

export const RemoveListenerCertificatesOutputSchema = Schema.Struct({})

export type RemoveListenerCertificatesOutput = Schema.Schema.Type<
  typeof RemoveListenerCertificatesOutputSchema
>

export const RemoveTagsOutputSchema = Schema.Struct({})

export type RemoveTagsOutput = Schema.Schema.Type<typeof RemoveTagsOutputSchema>

export const SetIpAddressTypeOutputSchema = Schema.Struct({
  IpAddressType: Schema.optionalKey(
    (() => {
      const M0 = IpAddressTypeSchema
      const M1 = Schema.Unknown.annotate({ description: 'The IP address type.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type SetIpAddressTypeOutput = Schema.Schema.Type<typeof SetIpAddressTypeOutputSchema>

export const SetRulePrioritiesOutputSchema = Schema.Struct({
  Rules: Schema.optionalKey(
    (() => {
      const M0 = RulesSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the rules.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      Rules: [
        {
          Actions: [
            {
              TargetGroupArn:
                'arn:aws:elasticloadbalancing:us-west-2:123456789012:targetgroup/my-targets/73e2d6bc24d8a067',
              Type: 'forward',
            },
          ],
          Conditions: [{ Field: 'path-pattern', Values: ['/img/*'] }],
          IsDefault: false,
          Priority: '5',
          RuleArn:
            'arn:aws:elasticloadbalancing:us-west-2:123456789012:listener-rule/app/my-load-balancer/50dc6c495c0c9188/f2f7dc8efc522ab2/1291d13826f405c3',
        },
      ],
    },
  ],
})

export type SetRulePrioritiesOutput = Schema.Schema.Type<typeof SetRulePrioritiesOutputSchema>

export const RulePrioritySchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(50000),
)

export type RulePriority = Schema.Schema.Type<typeof RulePrioritySchema>

export const RulePriorityPairSchema = Schema.Struct({
  RuleArn: Schema.optionalKey(
    (() => {
      const M0 = RuleArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the rule.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Priority: Schema.optionalKey(
    (() => {
      const M0 = RulePrioritySchema
      const M1 = Schema.Unknown.annotate({ description: 'The rule priority.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ description: 'Information about the priorities for the rules for a listener.' })

export type RulePriorityPair = Schema.Schema.Type<typeof RulePriorityPairSchema>

export const SetSecurityGroupsOutputSchema = Schema.Struct({
  SecurityGroupIds: Schema.optionalKey(
    (() => {
      const M0 = SecurityGroupsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The IDs of the security groups associated with the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({ jsonSchemaExamples: [{ SecurityGroupIds: ['sg-5943793c'] }] })

export type SetSecurityGroupsOutput = Schema.Schema.Type<typeof SetSecurityGroupsOutputSchema>

export const SetSubnetsOutputSchema = Schema.Struct({
  AvailabilityZones: Schema.optionalKey(
    (() => {
      const M0 = AvailabilityZonesSchema
      const M1 = Schema.Unknown.annotate({ description: 'Information about the subnets.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IpAddressType: Schema.optionalKey(
    (() => {
      const M0 = IpAddressTypeSchema
      const M1 = Schema.Unknown.annotate({
        description: '[Network Load Balancers] The IP address type.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
}).annotate({
  jsonSchemaExamples: [
    {
      AvailabilityZones: [
        { SubnetId: 'subnet-8360a9e7', ZoneName: 'us-west-2a' },
        { SubnetId: 'subnet-b7d581c0', ZoneName: 'us-west-2b' },
      ],
    },
  ],
})

export type SetSubnetsOutput = Schema.Schema.Type<typeof SetSubnetsOutputSchema>

export const AddListenerCertificatesInputSchema = Schema.Struct({
  ListenerArn: (() => {
    const M0 = ListenerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the listener.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Certificates: (() => {
    const M0 = CertificateListSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The certificate to add. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type AddListenerCertificatesInput = Schema.Schema.Type<
  typeof AddListenerCertificatesInputSchema
>

export const ResourceArnsSchema = Schema.Array(ResourceArnSchema)

export type ResourceArns = Schema.Schema.Type<typeof ResourceArnsSchema>

export const AddTagsInputSchema = Schema.Struct({
  ResourceArns: (() => {
    const M0 = ResourceArnsSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the resource.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Tags: (() => {
    const M0 = TagListSchema
    const M1 = Schema.Unknown.annotate({ description: 'The tags.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type AddTagsInput = Schema.Schema.Type<typeof AddTagsInputSchema>

export const AuthenticateCognitoActionAuthenticationRequestParamNameSchema = Schema.String

export type AuthenticateCognitoActionAuthenticationRequestParamName = Schema.Schema.Type<
  typeof AuthenticateCognitoActionAuthenticationRequestParamNameSchema
>

export const AuthenticateOidcActionAuthenticationRequestParamNameSchema = Schema.String

export type AuthenticateOidcActionAuthenticationRequestParamName = Schema.Schema.Type<
  typeof AuthenticateOidcActionAuthenticationRequestParamNameSchema
>

export const CreateListenerInputSchema = Schema.Struct({
  LoadBalancerArn: (() => {
    const M0 = LoadBalancerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the load balancer.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Protocol: Schema.optionalKey(
    (() => {
      const M0 = ProtocolEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The protocol for connections from clients to the load balancer. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, and TCP_UDP. You can’t specify the UDP or TCP_UDP protocol if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Port: Schema.optionalKey(
    (() => {
      const M0 = PortSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The port on which the load balancer is listening. You cannot specify a port for a Gateway Load Balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SslPolicy: Schema.optionalKey(
    (() => {
      const M0 = SslPolicyNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> and <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Certificates: Schema.optionalKey(
    (() => {
      const M0 = CertificateListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  DefaultActions: (() => {
    const M0 = ActionsSchema
    const M1 = Schema.Unknown.annotate({ description: 'The actions for the default rule.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AlpnPolicy: Schema.optionalKey(
    (() => {
      const M0 = AlpnPolicyNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The tags to assign to the listener.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type CreateListenerInput = Schema.Schema.Type<typeof CreateListenerInputSchema>

export const SubnetsSchema = Schema.Array(SubnetIdSchema)

export type Subnets = Schema.Schema.Type<typeof SubnetsSchema>

export const SubnetMappingsSchema = Schema.Array(SubnetMappingSchema)

export type SubnetMappings = Schema.Schema.Type<typeof SubnetMappingsSchema>

export const CreateLoadBalancerInputSchema = Schema.Struct({
  Name: (() => {
    const M0 = LoadBalancerNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The name of the load balancer.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, must not begin or end with a hyphen, and must not begin with "internal-".</p>',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Subnets: Schema.optionalKey(
    (() => {
      const M0 = SubnetsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both. To specify an Elastic IP address, specify subnet mappings instead of subnets.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SubnetMappings: Schema.optionalKey(
    (() => {
      const M0 = SubnetMappingsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings, but not both.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p> <p>[Gateway Load Balancers] You can specify subnets from one or more Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SecurityGroups: Schema.optionalKey(
    (() => {
      const M0 = SecurityGroupsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Application Load Balancers] The IDs of the security groups for the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Scheme: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerSchemeEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The nodes of an Internet-facing load balancer have public IP addresses. The DNS name of an Internet-facing load balancer is publicly resolvable to the public IP addresses of the nodes. Therefore, Internet-facing load balancers can route requests from clients over the internet.</p> <p>The nodes of an internal load balancer have only private IP addresses. The DNS name of an internal load balancer is publicly resolvable to the private IP addresses of the nodes. Therefore, internal load balancers can route requests only from clients with access to the VPC for the load balancer.</p> <p>The default is an Internet-facing load balancer.</p> <p>You cannot specify a scheme for a Gateway Load Balancer.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The tags to assign to the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Type: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerTypeEnumSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The type of load balancer. The default is <code>application</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IpAddressType: Schema.optionalKey(
    (() => {
      const M0 = IpAddressTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). ',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  CustomerOwnedIpv4Pool: Schema.optionalKey(
    (() => {
      const M0 = CustomerOwnedIpv4PoolSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Application Load Balancers on Outposts] The ID of the customer-owned address pool (CoIP pool).',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type CreateLoadBalancerInput = Schema.Schema.Type<typeof CreateLoadBalancerInputSchema>

export const CreateRuleInputSchema = Schema.Struct({
  ListenerArn: (() => {
    const M0 = ListenerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the listener.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Conditions: (() => {
    const M0 = RuleConditionListSchema
    const M1 = Schema.Unknown.annotate({ description: 'The conditions.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Priority: (() => {
    const M0 = RulePrioritySchema
    const M1 = Schema.Unknown.annotate({
      description:
        "The rule priority. A listener can't have multiple rules with the same priority.",
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Actions: (() => {
    const M0 = ActionsSchema
    const M1 = Schema.Unknown.annotate({ description: 'The actions.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The tags to assign to the rule.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type CreateRuleInput = Schema.Schema.Type<typeof CreateRuleInputSchema>

export const CreateTargetGroupInputSchema = Schema.Struct({
  Name: (() => {
    const M0 = TargetGroupNameSchema
    const M1 = Schema.Unknown.annotate({
      description:
        '<p>The name of the target group.</p> <p>This name must be unique per region per account, can have a maximum of 32 characters, must contain only alphanumeric characters or hyphens, and must not begin or end with a hyphen.</p>',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Protocol: Schema.optionalKey(
    (() => {
      const M0 = ProtocolEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The protocol to use for routing traffic to the targets. For Application Load Balancers, the supported protocols are HTTP and HTTPS. For Network Load Balancers, the supported protocols are TCP, TLS, UDP, or TCP_UDP. For Gateway Load Balancers, the supported protocol is GENEVE. A TCP_UDP listener must be associated with a TCP_UDP target group. If the target is a Lambda function, this parameter does not apply.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ProtocolVersion: Schema.optionalKey(
    (() => {
      const M0 = ProtocolVersionSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[HTTP/HTTPS protocol] The protocol version. Specify <code>GRPC</code> to send requests to targets using gRPC. Specify <code>HTTP2</code> to send requests to targets using HTTP/2. The default is <code>HTTP1</code>, which sends requests to targets using HTTP/1.1.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Port: Schema.optionalKey(
    (() => {
      const M0 = PortSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The port on which the targets receive traffic. This port is used unless you specify a port override when registering the target. If the target is a Lambda function, this parameter does not apply. If the protocol is GENEVE, the supported port is 6081.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  VpcId: Schema.optionalKey(
    (() => {
      const M0 = VpcIdSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The identifier of the virtual private cloud (VPC). If the target is a Lambda function, this parameter does not apply. Otherwise, this parameter is required.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckProtocol: Schema.optionalKey(
    (() => {
      const M0 = ProtocolEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckPort: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckPortSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The port the load balancer uses when performing health checks on targets. If the protocol is HTTP, HTTPS, TCP, TLS, UDP, or TCP_UDP, the default is <code>traffic-port</code>, which is the port on which each target receives traffic from the load balancer. If the protocol is GENEVE, the default is port 80.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckEnabled: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckEnabledSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'Indicates whether health checks are enabled. If the target type is <code>lambda</code>, health checks are disabled by default but can be enabled. If the target type is <code>instance</code>, <code>ip</code>, or <code>alb</code>, health checks are always enabled and cannot be disabled.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckPath: Schema.optionalKey(
    (() => {
      const M0 = PathSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckIntervalSeconds: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckIntervalSecondsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The approximate amount of time, in seconds, between health checks of an individual target. The range is 5-300. If the target group protocol is TCP, TLS, UDP, TCP_UDP, HTTP or HTTPS, the default is 30 seconds. If the target group protocol is GENEVE, the default is 10 seconds. If the target type is <code>lambda</code>, the default is 35 seconds.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckTimeoutSeconds: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckTimeoutSecondsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The amount of time, in seconds, during which no response from a target means a failed health check. The range is 2–120 seconds. For target groups with a protocol of HTTP, the default is 6 seconds. For target groups with a protocol of TCP, TLS or HTTPS, the default is 10 seconds. For target groups with a protocol of GENEVE, the default is 5 seconds. If the target type is <code>lambda</code>, the default is 30 seconds.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthyThresholdCount: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckThresholdCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The number of consecutive health check successes required before considering a target healthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 5. For target groups with a protocol of GENEVE, the default is 5. If the target type is <code>lambda</code>, the default is 5.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  UnhealthyThresholdCount: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckThresholdCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The number of consecutive health check failures required before considering a target unhealthy. The range is 2-10. If the target group protocol is TCP, TCP_UDP, UDP, TLS, HTTP or HTTPS, the default is 2. For target groups with a protocol of GENEVE, the default is 2. If the target type is <code>lambda</code>, the default is 5.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Matcher: Schema.optionalKey(
    (() => {
      const M0 = MatcherSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  TargetType: Schema.optionalKey(
    (() => {
      const M0 = TargetTypeEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          "<p>The type of target that you must specify when registering targets with this target group. You can't specify targets for a target group using more than one target type.</p> <ul> <li> <p> <code>instance</code> - Register targets by instance ID. This is the default value.</p> </li> <li> <p> <code>ip</code> - Register targets by IP address. You can specify IP addresses from the subnets of the virtual private cloud (VPC) for the target group, the RFC 1918 range (10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16), and the RFC 6598 range (100.64.0.0/10). You can't specify publicly routable IP addresses.</p> </li> <li> <p> <code>lambda</code> - Register a single Lambda function as a target.</p> </li> <li> <p> <code>alb</code> - Register a single Application Load Balancer as a target.</p> </li> </ul>",
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Tags: Schema.optionalKey(
    (() => {
      const M0 = TagListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The tags to assign to the target group.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IpAddressType: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupIpAddressTypeEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The type of IP address used for this target group. The possible values are <code>ipv4</code> and <code>ipv6</code>. This is an optional parameter. If not specified, the IP address type defaults to <code>ipv4</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type CreateTargetGroupInput = Schema.Schema.Type<typeof CreateTargetGroupInputSchema>

export const DeleteListenerInputSchema = Schema.Struct({
  ListenerArn: (() => {
    const M0 = ListenerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the listener.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DeleteListenerInput = Schema.Schema.Type<typeof DeleteListenerInputSchema>

export const DeleteLoadBalancerInputSchema = Schema.Struct({
  LoadBalancerArn: (() => {
    const M0 = LoadBalancerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the load balancer.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DeleteLoadBalancerInput = Schema.Schema.Type<typeof DeleteLoadBalancerInputSchema>

export const DeleteRuleInputSchema = Schema.Struct({
  RuleArn: (() => {
    const M0 = RuleArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the rule.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DeleteRuleInput = Schema.Schema.Type<typeof DeleteRuleInputSchema>

export const DeleteTargetGroupInputSchema = Schema.Struct({
  TargetGroupArn: (() => {
    const M0 = TargetGroupArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the target group.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DeleteTargetGroupInput = Schema.Schema.Type<typeof DeleteTargetGroupInputSchema>

export const TargetDescriptionsSchema = Schema.Array(TargetDescriptionSchema)

export type TargetDescriptions = Schema.Schema.Type<typeof TargetDescriptionsSchema>

export const DeregisterTargetsInputSchema = Schema.Struct({
  TargetGroupArn: (() => {
    const M0 = TargetGroupArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the target group.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Targets: (() => {
    const M0 = TargetDescriptionsSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The targets. If you specified a port override when you registered a target, you must specify both the target ID and the port when you deregister it.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DeregisterTargetsInput = Schema.Schema.Type<typeof DeregisterTargetsInputSchema>

export const PageSizeSchema = Schema.Number.check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(1),
  Schema.isLessThanOrEqualTo(400),
)

export type PageSize = Schema.Schema.Type<typeof PageSizeSchema>

export const DescribeAccountLimitsInputSchema = Schema.Struct({
  Marker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The marker for the next set of results. (You received this marker from a previous call.)',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PageSize: Schema.optionalKey(
    (() => {
      const M0 = PageSizeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return with this call.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeAccountLimitsInput = Schema.Schema.Type<typeof DescribeAccountLimitsInputSchema>

export const DescribeListenerCertificatesInputSchema = Schema.Struct({
  ListenerArn: (() => {
    const M0 = ListenerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Names (ARN) of the listener.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Marker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The marker for the next set of results. (You received this marker from a previous call.)',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PageSize: Schema.optionalKey(
    (() => {
      const M0 = PageSizeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return with this call.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeListenerCertificatesInput = Schema.Schema.Type<
  typeof DescribeListenerCertificatesInputSchema
>

export const ListenerArnsSchema = Schema.Array(ListenerArnSchema)

export type ListenerArns = Schema.Schema.Type<typeof ListenerArnsSchema>

export const DescribeListenersInputSchema = Schema.Struct({
  LoadBalancerArn: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  ListenerArns: Schema.optionalKey(
    (() => {
      const M0 = ListenerArnsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Names (ARN) of the listeners.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Marker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The marker for the next set of results. (You received this marker from a previous call.)',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PageSize: Schema.optionalKey(
    (() => {
      const M0 = PageSizeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return with this call.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeListenersInput = Schema.Schema.Type<typeof DescribeListenersInputSchema>

export const DescribeLoadBalancerAttributesInputSchema = Schema.Struct({
  LoadBalancerArn: (() => {
    const M0 = LoadBalancerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the load balancer.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeLoadBalancerAttributesInput = Schema.Schema.Type<
  typeof DescribeLoadBalancerAttributesInputSchema
>

export const LoadBalancerNamesSchema = Schema.Array(LoadBalancerNameSchema)

export type LoadBalancerNames = Schema.Schema.Type<typeof LoadBalancerNamesSchema>

export const DescribeLoadBalancersInputSchema = Schema.Struct({
  LoadBalancerArns: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerArnsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The Amazon Resource Names (ARN) of the load balancers. You can specify up to 20 load balancers in a single call.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Names: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerNamesSchema
      const M1 = Schema.Unknown.annotate({ description: 'The names of the load balancers.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Marker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The marker for the next set of results. (You received this marker from a previous call.)',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PageSize: Schema.optionalKey(
    (() => {
      const M0 = PageSizeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return with this call.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeLoadBalancersInput = Schema.Schema.Type<typeof DescribeLoadBalancersInputSchema>

export const RuleArnsSchema = Schema.Array(RuleArnSchema)

export type RuleArns = Schema.Schema.Type<typeof RuleArnsSchema>

export const DescribeRulesInputSchema = Schema.Struct({
  ListenerArn: Schema.optionalKey(
    (() => {
      const M0 = ListenerArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the listener.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  RuleArns: Schema.optionalKey(
    (() => {
      const M0 = RuleArnsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Names (ARN) of the rules.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Marker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The marker for the next set of results. (You received this marker from a previous call.)',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PageSize: Schema.optionalKey(
    (() => {
      const M0 = PageSizeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return with this call.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeRulesInput = Schema.Schema.Type<typeof DescribeRulesInputSchema>

export const SslPolicyNamesSchema = Schema.Array(SslPolicyNameSchema)

export type SslPolicyNames = Schema.Schema.Type<typeof SslPolicyNamesSchema>

export const DescribeSSLPoliciesInputSchema = Schema.Struct({
  Names: Schema.optionalKey(
    (() => {
      const M0 = SslPolicyNamesSchema
      const M1 = Schema.Unknown.annotate({ description: 'The names of the policies.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Marker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The marker for the next set of results. (You received this marker from a previous call.)',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PageSize: Schema.optionalKey(
    (() => {
      const M0 = PageSizeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return with this call.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  LoadBalancerType: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerTypeEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          ' The type of load balancer. The default lists the SSL policies for all load balancers.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeSSLPoliciesInput = Schema.Schema.Type<typeof DescribeSSLPoliciesInputSchema>

export const DescribeTagsInputSchema = Schema.Struct({
  ResourceArns: (() => {
    const M0 = ResourceArnsSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The Amazon Resource Names (ARN) of the resources. You can specify up to 20 resources in a single call.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeTagsInput = Schema.Schema.Type<typeof DescribeTagsInputSchema>

export const DescribeTargetGroupAttributesInputSchema = Schema.Struct({
  TargetGroupArn: (() => {
    const M0 = TargetGroupArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the target group.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeTargetGroupAttributesInput = Schema.Schema.Type<
  typeof DescribeTargetGroupAttributesInputSchema
>

export const TargetGroupArnsSchema = Schema.Array(TargetGroupArnSchema)

export type TargetGroupArns = Schema.Schema.Type<typeof TargetGroupArnsSchema>

export const TargetGroupNamesSchema = Schema.Array(TargetGroupNameSchema)

export type TargetGroupNames = Schema.Schema.Type<typeof TargetGroupNamesSchema>

export const DescribeTargetGroupsInputSchema = Schema.Struct({
  LoadBalancerArn: Schema.optionalKey(
    (() => {
      const M0 = LoadBalancerArnSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Name (ARN) of the load balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  TargetGroupArns: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupArnsSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The Amazon Resource Names (ARN) of the target groups.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Names: Schema.optionalKey(
    (() => {
      const M0 = TargetGroupNamesSchema
      const M1 = Schema.Unknown.annotate({ description: 'The names of the target groups.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Marker: Schema.optionalKey(
    (() => {
      const M0 = MarkerSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The marker for the next set of results. (You received this marker from a previous call.)',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  PageSize: Schema.optionalKey(
    (() => {
      const M0 = PageSizeSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The maximum number of results to return with this call.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeTargetGroupsInput = Schema.Schema.Type<typeof DescribeTargetGroupsInputSchema>

export const DescribeTargetHealthInputSchema = Schema.Struct({
  TargetGroupArn: (() => {
    const M0 = TargetGroupArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the target group.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Targets: Schema.optionalKey(
    (() => {
      const M0 = TargetDescriptionsSchema
      const M1 = Schema.Unknown.annotate({ description: 'The targets.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type DescribeTargetHealthInput = Schema.Schema.Type<typeof DescribeTargetHealthInputSchema>

export const ModifyListenerInputSchema = Schema.Struct({
  ListenerArn: (() => {
    const M0 = ListenerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the listener.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Port: Schema.optionalKey(
    (() => {
      const M0 = PortSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The port for connections from clients to the load balancer. You cannot specify a port for a Gateway Load Balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Protocol: Schema.optionalKey(
    (() => {
      const M0 = ProtocolEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The protocol for connections from clients to the load balancer. Application Load Balancers support the HTTP and HTTPS protocols. Network Load Balancers support the TCP, TLS, UDP, and TCP_UDP protocols. You can’t change the protocol to UDP or TCP_UDP if dual-stack mode is enabled. You cannot specify a protocol for a Gateway Load Balancer.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SslPolicy: Schema.optionalKey(
    (() => {
      const M0 = SslPolicyNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>[HTTPS and TLS listeners] The security policy that defines which protocols and ciphers are supported.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/application/create-https-listener.html#describe-ssl-policies">Security policies</a> in the <i>Application Load Balancers Guide</i> or <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#describe-ssl-policies">Security policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Certificates: Schema.optionalKey(
    (() => {
      const M0 = CertificateListSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[HTTPS and TLS listeners] The default certificate for the listener. You must provide exactly one certificate. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  DefaultActions: Schema.optionalKey(
    (() => {
      const M0 = ActionsSchema
      const M1 = Schema.Unknown.annotate({ description: 'The actions for the default rule.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  AlpnPolicy: Schema.optionalKey(
    (() => {
      const M0 = AlpnPolicyNameSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>[TLS listeners] The name of the Application-Layer Protocol Negotiation (ALPN) policy. You can specify one policy name. The following are the possible values:</p> <ul> <li> <p> <code>HTTP1Only</code> </p> </li> <li> <p> <code>HTTP2Only</code> </p> </li> <li> <p> <code>HTTP2Optional</code> </p> </li> <li> <p> <code>HTTP2Preferred</code> </p> </li> <li> <p> <code>None</code> </p> </li> </ul> <p>For more information, see <a href="https://docs.aws.amazon.com/elasticloadbalancing/latest/network/create-tls-listener.html#alpn-policies">ALPN policies</a> in the <i>Network Load Balancers Guide</i>.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ModifyListenerInput = Schema.Schema.Type<typeof ModifyListenerInputSchema>

export const ModifyLoadBalancerAttributesInputSchema = Schema.Struct({
  LoadBalancerArn: (() => {
    const M0 = LoadBalancerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the load balancer.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Attributes: (() => {
    const M0 = LoadBalancerAttributesSchema
    const M1 = Schema.Unknown.annotate({ description: 'The load balancer attributes.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ModifyLoadBalancerAttributesInput = Schema.Schema.Type<
  typeof ModifyLoadBalancerAttributesInputSchema
>

export const ModifyRuleInputSchema = Schema.Struct({
  RuleArn: (() => {
    const M0 = RuleArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the rule.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Conditions: Schema.optionalKey(
    (() => {
      const M0 = RuleConditionListSchema
      const M1 = Schema.Unknown.annotate({ description: 'The conditions.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Actions: Schema.optionalKey(
    (() => {
      const M0 = ActionsSchema
      const M1 = Schema.Unknown.annotate({ description: 'The actions.' })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ModifyRuleInput = Schema.Schema.Type<typeof ModifyRuleInputSchema>

export const ModifyTargetGroupAttributesInputSchema = Schema.Struct({
  TargetGroupArn: (() => {
    const M0 = TargetGroupArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the target group.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Attributes: (() => {
    const M0 = TargetGroupAttributesSchema
    const M1 = Schema.Unknown.annotate({ description: 'The attributes.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ModifyTargetGroupAttributesInput = Schema.Schema.Type<
  typeof ModifyTargetGroupAttributesInputSchema
>

export const ModifyTargetGroupInputSchema = Schema.Struct({
  TargetGroupArn: (() => {
    const M0 = TargetGroupArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the target group.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckProtocol: Schema.optionalKey(
    (() => {
      const M0 = ProtocolEnumSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The protocol the load balancer uses when performing health checks on targets. For Application Load Balancers, the default is HTTP. For Network Load Balancers and Gateway Load Balancers, the default is TCP. The TCP protocol is not supported for health checks if the protocol of the target group is HTTP or HTTPS. It is supported for health checks only if the protocol of the target group is TCP, TLS, UDP, or TCP_UDP. The GENEVE, TLS, UDP, and TCP_UDP protocols are not supported for health checks.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckPort: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckPortSchema
      const M1 = Schema.Unknown.annotate({
        description: 'The port the load balancer uses when performing health checks on targets.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckPath: Schema.optionalKey(
    (() => {
      const M0 = PathSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>[HTTP/HTTPS health checks] The destination for health checks on the targets.</p> <p>[HTTP1 or HTTP2 protocol version] The ping path. The default is /.</p> <p>[GRPC protocol version] The path of a custom health check method with the format /package.service/method. The default is /Amazon Web Services.ALB/healthcheck.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckEnabled: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckEnabledSchema
      const M1 = Schema.Unknown.annotate({
        description: 'Indicates whether health checks are enabled.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckIntervalSeconds: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckIntervalSecondsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The approximate amount of time, in seconds, between health checks of an individual target.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthCheckTimeoutSeconds: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckTimeoutSecondsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[HTTP/HTTPS health checks] The amount of time, in seconds, during which no response means a failed health check.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  HealthyThresholdCount: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckThresholdCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The number of consecutive health checks successes required before considering an unhealthy target healthy.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  UnhealthyThresholdCount: Schema.optionalKey(
    (() => {
      const M0 = HealthCheckThresholdCountSchema
      const M1 = Schema.Unknown.annotate({
        description:
          'The number of consecutive health check failures required before considering the target unhealthy.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Matcher: Schema.optionalKey(
    (() => {
      const M0 = MatcherSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[HTTP/HTTPS health checks] The HTTP or gRPC codes to use when checking for a successful response from a target. For target groups with a protocol of TCP, TCP_UDP, UDP or TLS the range is 200-599. For target groups with a protocol of HTTP or HTTPS, the range is 200-499. For target groups with a protocol of GENEVE, the range is 200-399.',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type ModifyTargetGroupInput = Schema.Schema.Type<typeof ModifyTargetGroupInputSchema>

export const RegisterTargetsInputSchema = Schema.Struct({
  TargetGroupArn: (() => {
    const M0 = TargetGroupArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the target group.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Targets: (() => {
    const M0 = TargetDescriptionsSchema
    const M1 = Schema.Unknown.annotate({ description: 'The targets.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type RegisterTargetsInput = Schema.Schema.Type<typeof RegisterTargetsInputSchema>

export const RemoveListenerCertificatesInputSchema = Schema.Struct({
  ListenerArn: (() => {
    const M0 = ListenerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the listener.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Certificates: (() => {
    const M0 = CertificateListSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The certificate to remove. You can specify one certificate per call. Set <code>CertificateArn</code> to the certificate ARN but do not set <code>IsDefault</code>.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type RemoveListenerCertificatesInput = Schema.Schema.Type<
  typeof RemoveListenerCertificatesInputSchema
>

export const TagKeysSchema = Schema.Array(TagKeySchema)

export type TagKeys = Schema.Schema.Type<typeof TagKeysSchema>

export const RemoveTagsInputSchema = Schema.Struct({
  ResourceArns: (() => {
    const M0 = ResourceArnsSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the resource.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  TagKeys: (() => {
    const M0 = TagKeysSchema
    const M1 = Schema.Unknown.annotate({ description: 'The tag keys for the tags to remove.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type RemoveTagsInput = Schema.Schema.Type<typeof RemoveTagsInputSchema>

export const RulePriorityListSchema = Schema.Array(RulePriorityPairSchema)

export type RulePriorityList = Schema.Schema.Type<typeof RulePriorityListSchema>

export const SetIpAddressTypeInputSchema = Schema.Struct({
  LoadBalancerArn: (() => {
    const M0 = LoadBalancerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the load balancer.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IpAddressType: (() => {
    const M0 = IpAddressTypeSchema
    const M1 = Schema.Unknown.annotate({
      description:
        'The IP address type. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type SetIpAddressTypeInput = Schema.Schema.Type<typeof SetIpAddressTypeInputSchema>

export const SetRulePrioritiesInputSchema = Schema.Struct({
  RulePriorities: (() => {
    const M0 = RulePriorityListSchema
    const M1 = Schema.Unknown.annotate({ description: 'The rule priorities.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type SetRulePrioritiesInput = Schema.Schema.Type<typeof SetRulePrioritiesInputSchema>

export const SetSecurityGroupsInputSchema = Schema.Struct({
  LoadBalancerArn: (() => {
    const M0 = LoadBalancerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the load balancer.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SecurityGroups: (() => {
    const M0 = SecurityGroupsSchema
    const M1 = Schema.Unknown.annotate({ description: 'The IDs of the security groups.' })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type SetSecurityGroupsInput = Schema.Schema.Type<typeof SetSecurityGroupsInputSchema>

export const SetSubnetsInputSchema = Schema.Struct({
  LoadBalancerArn: (() => {
    const M0 = LoadBalancerArnSchema
    const M1 = Schema.Unknown.annotate({
      description: 'The Amazon Resource Name (ARN) of the load balancer.',
    })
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
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  Subnets: Schema.optionalKey(
    (() => {
      const M0 = SubnetsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  SubnetMappings: Schema.optionalKey(
    (() => {
      const M0 = SubnetMappingsSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '<p>The IDs of the public subnets. You can specify only one subnet per Availability Zone. You must specify either subnets or subnet mappings.</p> <p>[Application Load Balancers] You must specify subnets from at least two Availability Zones. You cannot specify Elastic IP addresses for your subnets.</p> <p>[Application Load Balancers on Outposts] You must specify one Outpost subnet.</p> <p>[Application Load Balancers on Local Zones] You can specify subnets from one or more Local Zones.</p> <p>[Network Load Balancers] You can specify subnets from one or more Availability Zones. You can specify one Elastic IP address per subnet if you need static IP addresses for your internet-facing load balancer. For internal load balancers, you can specify one private IP address per subnet from the IPv4 range of the subnet. For internet-facing load balancer, you can specify one IPv6 address per subnet.</p>',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
  IpAddressType: Schema.optionalKey(
    (() => {
      const M0 = IpAddressTypeSchema
      const M1 = Schema.Unknown.annotate({
        description:
          '[Network Load Balancers] The type of IP addresses used by the subnets for your load balancer. The possible values are <code>ipv4</code> (for IPv4 addresses) and <code>dualstack</code> (for IPv4 and IPv6 addresses). You can’t specify <code>dualstack</code> for a load balancer with a UDP or TCP_UDP listener. .',
      })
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
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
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
})

export type SetSubnetsInput = Schema.Schema.Type<typeof SetSubnetsInputSchema>

export const XAmzContentSha256ParamsSchema = Schema.String
export const XAmzDateParamsSchema = Schema.String
export const XAmzAlgorithmParamsSchema = Schema.String
export const XAmzCredentialParamsSchema = Schema.String
export const XAmzSecurityTokenParamsSchema = Schema.String
export const XAmzSignatureParamsSchema = Schema.String
export const XAmzSignedHeadersParamsSchema = Schema.String

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const getActionAddListenerCertificatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ListenerArn: Schema.String,
      Certificates: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              CertificateArn: Schema.optionalKey(
                (() => {
                  const M0 = CertificateArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Resource Name (ARN) of the certificate.',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              IsDefault: Schema.optionalKey(
                Schema.String.check(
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
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                        }),
                      )(input),
                    ),
                  ),
              ),
            }).annotate({ description: 'Information about an SSL server certificate.' }),
          ),
        ),
      ),
      Action: Schema.Literal('AddListenerCertificates'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionAddListenerCertificatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('AddListenerCertificates'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionAddTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ResourceArns: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(ResourceArnSchema)),
      ),
      Tags: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
      ),
      Action: Schema.Literal('AddTags'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionAddTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('AddTags'), Version: Schema.Literal('2015-12-01') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionCreateListenerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LoadBalancerArn: Schema.String,
      Protocol: Schema.optionalKey(
        Schema.Literals(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
      ),
      Port: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
      ),
      SslPolicy: Schema.optionalKey(Schema.String),
      Certificates: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                CertificateArn: Schema.optionalKey(
                  (() => {
                    const M0 = CertificateArnSchema
                    const M1 = Schema.Unknown.annotate({
                      description: 'The Amazon Resource Name (ARN) of the certificate.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                IsDefault: Schema.optionalKey(
                  Schema.String.check(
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
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                          }),
                        )(input),
                      ),
                    ),
                ),
              }).annotate({ description: 'Information about an SSL server certificate.' }),
            ),
          ),
        ),
      ),
      DefaultActions: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              Type: (() => {
                const M0 = ActionTypeEnumSchema
                const M1 = Schema.Unknown.annotate({ description: 'The type of action.' })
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
              TargetGroupArn: Schema.optionalKey(
                (() => {
                  const M0 = TargetGroupArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              AuthenticateOidcConfig: Schema.optionalKey(
                Schema.Struct({
                  Issuer: (() => {
                    const M0 = AuthenticateOidcActionIssuerSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  AuthorizationEndpoint: (() => {
                    const M0 = AuthenticateOidcActionAuthorizationEndpointSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  TokenEndpoint: (() => {
                    const M0 = AuthenticateOidcActionTokenEndpointSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  UserInfoEndpoint: (() => {
                    const M0 = AuthenticateOidcActionUserInfoEndpointSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  ClientId: (() => {
                    const M0 = AuthenticateOidcActionClientIdSchema
                    const M1 = Schema.Unknown.annotate({
                      description: 'The OAuth 2.0 client identifier.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  ClientSecret: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateOidcActionClientSecretSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  SessionCookieName: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateOidcActionSessionCookieNameSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  Scope: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateOidcActionScopeSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  SessionTimeout: Schema.optionalKey(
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
                      .check(Schema.isInt())
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                  AuthenticationRequestExtraParams: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateOidcActionAuthenticationRequestExtraParamsSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  OnUnauthenticatedRequest: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateOidcActionConditionalBehaviorEnumSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  UseExistingClientSecret: Schema.optionalKey(
                    Schema.String.check(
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
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                })
                  .annotate({
                    description:
                      'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
                  })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              AuthenticateCognitoConfig: Schema.optionalKey(
                Schema.Struct({
                  UserPoolArn: (() => {
                    const M0 = AuthenticateCognitoActionUserPoolArnSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  UserPoolClientId: (() => {
                    const M0 = AuthenticateCognitoActionUserPoolClientIdSchema
                    const M1 = Schema.Unknown.annotate({
                      description: 'The ID of the Amazon Cognito user pool client.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  UserPoolDomain: (() => {
                    const M0 = AuthenticateCognitoActionUserPoolDomainSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  SessionCookieName: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateCognitoActionSessionCookieNameSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  Scope: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateCognitoActionScopeSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  SessionTimeout: Schema.optionalKey(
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
                      .check(Schema.isInt())
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                  AuthenticationRequestExtraParams: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  OnUnauthenticatedRequest: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateCognitoActionConditionalBehaviorEnumSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                })
                  .annotate({
                    description:
                      'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
                  })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              Order: Schema.optionalKey(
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
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(50000),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              RedirectConfig: Schema.optionalKey(
                (() => {
                  const M0 = RedirectActionConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              FixedResponseConfig: Schema.optionalKey(
                (() => {
                  const M0 = FixedResponseActionConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              ForwardConfig: Schema.optionalKey(
                Schema.Struct({
                  TargetGroups: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.Struct({
                            TargetGroupArn: Schema.optionalKey(
                              (() => {
                                const M0 = TargetGroupArnSchema
                                const M1 = Schema.Unknown.annotate({
                                  description:
                                    'The Amazon Resource Name (ARN) of the target group.',
                                })
                                const isAll = (
                                  input: unknown,
                                ): input is typeof M0.Type & typeof M1.Type =>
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
                                              typeof value === 'object' &&
                                              value !== null &&
                                              !Array.isArray(value),
                                          )
                                            ? Object.assign({}, ...values)
                                            : values[0]
                                          return isAll(merged)
                                            ? Effect.succeed(merged)
                                            : Effect.fail(
                                                new SchemaIssue.InvalidValue(undefined, merged),
                                              )
                                        }),
                                      ),
                                    ),
                                    encode: SchemaGetter.passthrough({ strict: false }),
                                  }),
                                )
                              })(),
                            ),
                            Weight: Schema.optionalKey(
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
                                .check(Schema.isInt())
                                .check(
                                  Schema.makeFilter((input) =>
                                    Schema.is(
                                      Schema.Unknown.annotate({
                                        description: 'The weight. The range is 0 to 999.',
                                      }),
                                    )(input),
                                  ),
                                ),
                            ),
                          }).annotate({
                            description:
                              'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                          }),
                        ),
                      ),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'The target groups. For Network Load Balancers, you can specify a single target group.',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                  TargetGroupStickinessConfig: Schema.optionalKey(
                    Schema.Struct({
                      Enabled: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    'Indicates whether target group stickiness is enabled.',
                                }),
                              )(input),
                            ),
                          ),
                      ),
                      DurationSeconds: Schema.optionalKey(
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
                          .check(Schema.isInt())
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                                }),
                              )(input),
                            ),
                          ),
                      ),
                    })
                      .annotate({
                        description: 'Information about the target group stickiness for a rule.',
                      })
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description: 'The target group stickiness for the rule.',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                })
                  .annotate({ description: 'Information about a forward action.' })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
            }).annotate({
              description:
                '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
            }),
          ),
        ),
      ),
      AlpnPolicy: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AlpnPolicyValueSchema)),
        ),
      ),
      Tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
        ),
      ),
      Action: Schema.Literal('CreateListener'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionCreateListenerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('CreateListener'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionCreateLoadBalancerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.String,
      Subnets: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubnetIdSchema)),
        ),
      ),
      SubnetMappings: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubnetMappingSchema)),
        ),
      ),
      SecurityGroups: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SecurityGroupIdSchema)),
        ),
      ),
      Scheme: Schema.optionalKey(Schema.Literals(['internet-facing', 'internal'])),
      Tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
        ),
      ),
      Type: Schema.optionalKey(Schema.Literals(['application', 'network', 'gateway'])),
      IpAddressType: Schema.optionalKey(Schema.Literals(['ipv4', 'dualstack'])),
      CustomerOwnedIpv4Pool: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(ipv4pool-coip-)[a-zA-Z0-9]+$/),
          Schema.makeFilter((input) => [...input].length <= 256, {
            expected: 'a string of at most 256 characters',
          }),
        ),
      ),
      Action: Schema.Literal('CreateLoadBalancer'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionCreateLoadBalancerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('CreateLoadBalancer'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionCreateRuleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ListenerArn: Schema.String,
      Conditions: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              Field: Schema.optionalKey(
                (() => {
                  const M0 = ConditionFieldNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              Values: Schema.optionalKey(
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(StringValueSchema)),
                ).check(
                  Schema.makeFilter((input) =>
                    Schema.is(
                      Schema.Unknown.annotate({
                        description:
                          '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
                      }),
                    )(input),
                  ),
                ),
              ),
              HostHeaderConfig: Schema.optionalKey(
                Schema.Struct({
                  Values: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(StringValueSchema)),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                })
                  .annotate({ description: 'Information about a host header condition.' })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              PathPatternConfig: Schema.optionalKey(
                Schema.Struct({
                  Values: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(StringValueSchema)),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                })
                  .annotate({ description: 'Information about a path pattern condition.' })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              HttpHeaderConfig: Schema.optionalKey(
                Schema.Struct({
                  HttpHeaderName: Schema.optionalKey(
                    (() => {
                      const M0 = HttpHeaderConditionNameSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  Values: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(StringValueSchema)),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                })
                  .annotate({
                    description:
                      '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
                  })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              QueryStringConfig: Schema.optionalKey(
                Schema.Struct({
                  Values: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(QueryStringKeyValuePairSchema)),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
                          }),
                        )(input),
                      ),
                    ),
                  ),
                })
                  .annotate({
                    description:
                      "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
                  })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              HttpRequestMethodConfig: Schema.optionalKey(
                Schema.Struct({
                  Values: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(StringValueSchema)),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                })
                  .annotate({
                    description:
                      '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
                  })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              SourceIpConfig: Schema.optionalKey(
                Schema.Struct({
                  Values: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(StringValueSchema)),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                })
                  .annotate({
                    description:
                      '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
                  })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
            }).annotate({
              description:
                '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
            }),
          ),
        ),
      ),
      Priority: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(50000)),
      Actions: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              Type: (() => {
                const M0 = ActionTypeEnumSchema
                const M1 = Schema.Unknown.annotate({ description: 'The type of action.' })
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
              TargetGroupArn: Schema.optionalKey(
                (() => {
                  const M0 = TargetGroupArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              AuthenticateOidcConfig: Schema.optionalKey(
                Schema.Struct({
                  Issuer: (() => {
                    const M0 = AuthenticateOidcActionIssuerSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  AuthorizationEndpoint: (() => {
                    const M0 = AuthenticateOidcActionAuthorizationEndpointSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  TokenEndpoint: (() => {
                    const M0 = AuthenticateOidcActionTokenEndpointSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  UserInfoEndpoint: (() => {
                    const M0 = AuthenticateOidcActionUserInfoEndpointSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  ClientId: (() => {
                    const M0 = AuthenticateOidcActionClientIdSchema
                    const M1 = Schema.Unknown.annotate({
                      description: 'The OAuth 2.0 client identifier.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  ClientSecret: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateOidcActionClientSecretSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  SessionCookieName: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateOidcActionSessionCookieNameSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  Scope: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateOidcActionScopeSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  SessionTimeout: Schema.optionalKey(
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
                      .check(Schema.isInt())
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                  AuthenticationRequestExtraParams: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateOidcActionAuthenticationRequestExtraParamsSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  OnUnauthenticatedRequest: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateOidcActionConditionalBehaviorEnumSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  UseExistingClientSecret: Schema.optionalKey(
                    Schema.String.check(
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
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                })
                  .annotate({
                    description:
                      'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
                  })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              AuthenticateCognitoConfig: Schema.optionalKey(
                Schema.Struct({
                  UserPoolArn: (() => {
                    const M0 = AuthenticateCognitoActionUserPoolArnSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  UserPoolClientId: (() => {
                    const M0 = AuthenticateCognitoActionUserPoolClientIdSchema
                    const M1 = Schema.Unknown.annotate({
                      description: 'The ID of the Amazon Cognito user pool client.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  UserPoolDomain: (() => {
                    const M0 = AuthenticateCognitoActionUserPoolDomainSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                  SessionCookieName: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateCognitoActionSessionCookieNameSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  Scope: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateCognitoActionScopeSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  SessionTimeout: Schema.optionalKey(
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
                      .check(Schema.isInt())
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                  AuthenticationRequestExtraParams: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                  OnUnauthenticatedRequest: Schema.optionalKey(
                    (() => {
                      const M0 = AuthenticateCognitoActionConditionalBehaviorEnumSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                })
                  .annotate({
                    description:
                      'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
                  })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              Order: Schema.optionalKey(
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
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(50000),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              RedirectConfig: Schema.optionalKey(
                (() => {
                  const M0 = RedirectActionConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              FixedResponseConfig: Schema.optionalKey(
                (() => {
                  const M0 = FixedResponseActionConfigSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              ForwardConfig: Schema.optionalKey(
                Schema.Struct({
                  TargetGroups: Schema.optionalKey(
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(
                          Schema.Struct({
                            TargetGroupArn: Schema.optionalKey(
                              (() => {
                                const M0 = TargetGroupArnSchema
                                const M1 = Schema.Unknown.annotate({
                                  description:
                                    'The Amazon Resource Name (ARN) of the target group.',
                                })
                                const isAll = (
                                  input: unknown,
                                ): input is typeof M0.Type & typeof M1.Type =>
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
                                              typeof value === 'object' &&
                                              value !== null &&
                                              !Array.isArray(value),
                                          )
                                            ? Object.assign({}, ...values)
                                            : values[0]
                                          return isAll(merged)
                                            ? Effect.succeed(merged)
                                            : Effect.fail(
                                                new SchemaIssue.InvalidValue(undefined, merged),
                                              )
                                        }),
                                      ),
                                    ),
                                    encode: SchemaGetter.passthrough({ strict: false }),
                                  }),
                                )
                              })(),
                            ),
                            Weight: Schema.optionalKey(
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
                                .check(Schema.isInt())
                                .check(
                                  Schema.makeFilter((input) =>
                                    Schema.is(
                                      Schema.Unknown.annotate({
                                        description: 'The weight. The range is 0 to 999.',
                                      }),
                                    )(input),
                                  ),
                                ),
                            ),
                          }).annotate({
                            description:
                              'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                          }),
                        ),
                      ),
                    ).check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'The target groups. For Network Load Balancers, you can specify a single target group.',
                          }),
                        )(input),
                      ),
                    ),
                  ),
                  TargetGroupStickinessConfig: Schema.optionalKey(
                    Schema.Struct({
                      Enabled: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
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
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    'Indicates whether target group stickiness is enabled.',
                                }),
                              )(input),
                            ),
                          ),
                      ),
                      DurationSeconds: Schema.optionalKey(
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
                          .check(Schema.isInt())
                          .check(
                            Schema.makeFilter((input) =>
                              Schema.is(
                                Schema.Unknown.annotate({
                                  description:
                                    'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                                }),
                              )(input),
                            ),
                          ),
                      ),
                    })
                      .annotate({
                        description: 'Information about the target group stickiness for a rule.',
                      })
                      .check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description: 'The target group stickiness for the rule.',
                            }),
                          )(input),
                        ),
                      ),
                  ),
                })
                  .annotate({ description: 'Information about a forward action.' })
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
                        }),
                      )(input),
                    ),
                  ),
              ),
            }).annotate({
              description:
                '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
            }),
          ),
        ),
      ),
      Tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
        ),
      ),
      Action: Schema.Literal('CreateRule'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionCreateRuleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('CreateRule'), Version: Schema.Literal('2015-12-01') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionCreateTargetGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Name: Schema.String,
      Protocol: Schema.optionalKey(
        Schema.Literals(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
      ),
      ProtocolVersion: Schema.optionalKey(Schema.String),
      Port: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
      ),
      VpcId: Schema.optionalKey(Schema.String),
      HealthCheckProtocol: Schema.optionalKey(
        Schema.Literals(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
      ),
      HealthCheckPort: Schema.optionalKey(Schema.String),
      HealthCheckEnabled: Schema.optionalKey(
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
      HealthCheckPath: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
      HealthCheckIntervalSeconds: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(5), Schema.isLessThanOrEqualTo(300)),
      ),
      HealthCheckTimeoutSeconds: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2), Schema.isLessThanOrEqualTo(120)),
      ),
      HealthyThresholdCount: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2), Schema.isLessThanOrEqualTo(10)),
      ),
      UnhealthyThresholdCount: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2), Schema.isLessThanOrEqualTo(10)),
      ),
      Matcher: Schema.optionalKey(
        Schema.Struct({
          HttpCode: Schema.optionalKey(
            (() => {
              const M0 = HttpCodeSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
              })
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
          GrpcCode: Schema.optionalKey(
            (() => {
              const M0 = GrpcCodeSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
              })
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
        }).annotate({
          description:
            'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
        }),
      ),
      TargetType: Schema.optionalKey(Schema.Literals(['instance', 'ip', 'lambda', 'alb'])),
      Tags: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TagSchema).check(Schema.isMinLength(1))),
        ),
      ),
      IpAddressType: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
      Action: Schema.Literal('CreateTargetGroup'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionCreateTargetGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('CreateTargetGroup'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDeleteListenerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ListenerArn: Schema.String,
      Action: Schema.Literal('DeleteListener'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDeleteListenerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DeleteListener'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDeleteLoadBalancerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LoadBalancerArn: Schema.String,
      Action: Schema.Literal('DeleteLoadBalancer'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDeleteLoadBalancerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DeleteLoadBalancer'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDeleteRuleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      RuleArn: Schema.String,
      Action: Schema.Literal('DeleteRule'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDeleteRuleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('DeleteRule'), Version: Schema.Literal('2015-12-01') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDeleteTargetGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TargetGroupArn: Schema.String,
      Action: Schema.Literal('DeleteTargetGroup'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDeleteTargetGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DeleteTargetGroup'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDeregisterTargetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TargetGroupArn: Schema.String,
      Targets: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              Id: (() => {
                const M0 = TargetIdSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
                })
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
              Port: Schema.optionalKey(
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
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(65535),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              AvailabilityZone: Schema.optionalKey(
                (() => {
                  const M0 = ZoneNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
            }).annotate({ description: 'Information about a target.' }),
          ),
        ),
      ),
      Action: Schema.Literal('DeregisterTargets'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDeregisterTargetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DeregisterTargets'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeAccountLimitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(400)),
      ),
      Action: Schema.Literal('DescribeAccountLimits'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeAccountLimitsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DescribeAccountLimits'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeListenerCertificatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ListenerArn: Schema.String,
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(400)),
      ),
      Action: Schema.Literal('DescribeListenerCertificates'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeListenerCertificatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DescribeListenerCertificates'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeListenersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LoadBalancerArn: Schema.optionalKey(Schema.String),
      ListenerArns: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ListenerArnSchema)),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(400)),
      ),
      Action: Schema.Literal('DescribeListeners'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeListenersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('DescribeListeners'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeLoadBalancerAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LoadBalancerArn: Schema.String,
      Action: Schema.Literal('DescribeLoadBalancerAttributes'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeLoadBalancerAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DescribeLoadBalancerAttributes'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeLoadBalancersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LoadBalancerArns: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(LoadBalancerArnSchema)),
        ),
      ),
      Names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(LoadBalancerNameSchema)),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(400)),
      ),
      Action: Schema.Literal('DescribeLoadBalancers'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeLoadBalancersHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('DescribeLoadBalancers'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ListenerArn: Schema.optionalKey(Schema.String),
      RuleArns: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(RuleArnSchema)),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(400)),
      ),
      Action: Schema.Literal('DescribeRules'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DescribeRules'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeSSLPoliciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SslPolicyNameSchema)),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(400)),
      ),
      LoadBalancerType: Schema.optionalKey(Schema.Literals(['application', 'network', 'gateway'])),
      Action: Schema.Literal('DescribeSSLPolicies'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeSSLPoliciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DescribeSSLPolicies'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ResourceArns: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(ResourceArnSchema)),
      ),
      Action: Schema.Literal('DescribeTags'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DescribeTags'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeTargetGroupAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TargetGroupArn: Schema.String,
      Action: Schema.Literal('DescribeTargetGroupAttributes'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeTargetGroupAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DescribeTargetGroupAttributes'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeTargetGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LoadBalancerArn: Schema.optionalKey(Schema.String),
      TargetGroupArns: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TargetGroupArnSchema)),
        ),
      ),
      Names: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TargetGroupNameSchema)),
        ),
      ),
      Marker: Schema.optionalKey(Schema.String),
      PageSize: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(400)),
      ),
      Action: Schema.Literal('DescribeTargetGroups'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeTargetGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Marker: Schema.optionalKey(Schema.String),
      Action: Schema.Literal('DescribeTargetGroups'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionDescribeTargetHealthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TargetGroupArn: Schema.String,
      Targets: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                Id: (() => {
                  const M0 = TargetIdSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
                Port: Schema.optionalKey(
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
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(65535),
                    )
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                AvailabilityZone: Schema.optionalKey(
                  (() => {
                    const M0 = ZoneNameSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
              }).annotate({ description: 'Information about a target.' }),
            ),
          ),
        ),
      ),
      Action: Schema.Literal('DescribeTargetHealth'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionDescribeTargetHealthHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('DescribeTargetHealth'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionModifyListenerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ListenerArn: Schema.String,
      Port: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
      ),
      Protocol: Schema.optionalKey(
        Schema.Literals(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
      ),
      SslPolicy: Schema.optionalKey(Schema.String),
      Certificates: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                CertificateArn: Schema.optionalKey(
                  (() => {
                    const M0 = CertificateArnSchema
                    const M1 = Schema.Unknown.annotate({
                      description: 'The Amazon Resource Name (ARN) of the certificate.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                IsDefault: Schema.optionalKey(
                  Schema.String.check(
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
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                          }),
                        )(input),
                      ),
                    ),
                ),
              }).annotate({ description: 'Information about an SSL server certificate.' }),
            ),
          ),
        ),
      ),
      DefaultActions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                Type: (() => {
                  const M0 = ActionTypeEnumSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The type of action.' })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
                TargetGroupArn: Schema.optionalKey(
                  (() => {
                    const M0 = TargetGroupArnSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                AuthenticateOidcConfig: Schema.optionalKey(
                  Schema.Struct({
                    Issuer: (() => {
                      const M0 = AuthenticateOidcActionIssuerSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    AuthorizationEndpoint: (() => {
                      const M0 = AuthenticateOidcActionAuthorizationEndpointSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    TokenEndpoint: (() => {
                      const M0 = AuthenticateOidcActionTokenEndpointSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    UserInfoEndpoint: (() => {
                      const M0 = AuthenticateOidcActionUserInfoEndpointSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    ClientId: (() => {
                      const M0 = AuthenticateOidcActionClientIdSchema
                      const M1 = Schema.Unknown.annotate({
                        description: 'The OAuth 2.0 client identifier.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    ClientSecret: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateOidcActionClientSecretSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    SessionCookieName: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateOidcActionSessionCookieNameSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    Scope: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateOidcActionScopeSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    SessionTimeout: Schema.optionalKey(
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
                        .check(Schema.isInt())
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description:
                                  'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                              }),
                            )(input),
                          ),
                        ),
                    ),
                    AuthenticationRequestExtraParams: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateOidcActionAuthenticationRequestExtraParamsSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    OnUnauthenticatedRequest: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateOidcActionConditionalBehaviorEnumSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    UseExistingClientSecret: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description:
                                  'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                              }),
                            )(input),
                          ),
                        ),
                    ),
                  })
                    .annotate({
                      description:
                        'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
                    })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                AuthenticateCognitoConfig: Schema.optionalKey(
                  Schema.Struct({
                    UserPoolArn: (() => {
                      const M0 = AuthenticateCognitoActionUserPoolArnSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    UserPoolClientId: (() => {
                      const M0 = AuthenticateCognitoActionUserPoolClientIdSchema
                      const M1 = Schema.Unknown.annotate({
                        description: 'The ID of the Amazon Cognito user pool client.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    UserPoolDomain: (() => {
                      const M0 = AuthenticateCognitoActionUserPoolDomainSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    SessionCookieName: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateCognitoActionSessionCookieNameSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    Scope: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateCognitoActionScopeSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    SessionTimeout: Schema.optionalKey(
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
                        .check(Schema.isInt())
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description:
                                  'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                              }),
                            )(input),
                          ),
                        ),
                    ),
                    AuthenticationRequestExtraParams: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    OnUnauthenticatedRequest: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateCognitoActionConditionalBehaviorEnumSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                  })
                    .annotate({
                      description:
                        'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
                    })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                Order: Schema.optionalKey(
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
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(50000),
                    )
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                RedirectConfig: Schema.optionalKey(
                  (() => {
                    const M0 = RedirectActionConfigSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                FixedResponseConfig: Schema.optionalKey(
                  (() => {
                    const M0 = FixedResponseActionConfigSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                ForwardConfig: Schema.optionalKey(
                  Schema.Struct({
                    TargetGroups: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              TargetGroupArn: Schema.optionalKey(
                                (() => {
                                  const M0 = TargetGroupArnSchema
                                  const M1 = Schema.Unknown.annotate({
                                    description:
                                      'The Amazon Resource Name (ARN) of the target group.',
                                  })
                                  const isAll = (
                                    input: unknown,
                                  ): input is typeof M0.Type & typeof M1.Type =>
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
                                                typeof value === 'object' &&
                                                value !== null &&
                                                !Array.isArray(value),
                                            )
                                              ? Object.assign({}, ...values)
                                              : values[0]
                                            return isAll(merged)
                                              ? Effect.succeed(merged)
                                              : Effect.fail(
                                                  new SchemaIssue.InvalidValue(undefined, merged),
                                                )
                                          }),
                                        ),
                                      ),
                                      encode: SchemaGetter.passthrough({ strict: false }),
                                    }),
                                  )
                                })(),
                              ),
                              Weight: Schema.optionalKey(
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
                                  .check(Schema.isInt())
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Schema.is(
                                        Schema.Unknown.annotate({
                                          description: 'The weight. The range is 0 to 999.',
                                        }),
                                      )(input),
                                    ),
                                  ),
                              ),
                            }).annotate({
                              description:
                                'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                            }),
                          ),
                        ),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'The target groups. For Network Load Balancers, you can specify a single target group.',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                    TargetGroupStickinessConfig: Schema.optionalKey(
                      Schema.Struct({
                        Enabled: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      'Indicates whether target group stickiness is enabled.',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                        DurationSeconds: Schema.optionalKey(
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
                            .check(Schema.isInt())
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                      })
                        .annotate({
                          description: 'Information about the target group stickiness for a rule.',
                        })
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description: 'The target group stickiness for the rule.',
                              }),
                            )(input),
                          ),
                        ),
                    ),
                  })
                    .annotate({ description: 'Information about a forward action.' })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
              }).annotate({
                description:
                  '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
              }),
            ),
          ),
        ),
      ),
      AlpnPolicy: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(AlpnPolicyValueSchema)),
        ),
      ),
      Action: Schema.Literal('ModifyListener'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionModifyListenerHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('ModifyListener'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionModifyLoadBalancerAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LoadBalancerArn: Schema.String,
      Attributes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(LoadBalancerAttributeSchema).check(Schema.isMaxLength(20))),
      ),
      Action: Schema.Literal('ModifyLoadBalancerAttributes'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionModifyLoadBalancerAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('ModifyLoadBalancerAttributes'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionModifyRuleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      RuleArn: Schema.String,
      Conditions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                Field: Schema.optionalKey(
                  (() => {
                    const M0 = ConditionFieldNameSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        '<p>The field in the HTTP request. The following are the possible values:</p> <ul> <li> <p> <code>http-header</code> </p> </li> <li> <p> <code>http-request-method</code> </p> </li> <li> <p> <code>host-header</code> </p> </li> <li> <p> <code>path-pattern</code> </p> </li> <li> <p> <code>query-string</code> </p> </li> <li> <p> <code>source-ip</code> </p> </li> </ul>',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                Values: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(StringValueSchema)),
                  ).check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            '<p>The condition value. Specify only when <code>Field</code> is <code>host-header</code> or <code>path-pattern</code>. Alternatively, to specify multiple host names or multiple path patterns, use <code>HostHeaderConfig</code> or <code>PathPatternConfig</code>.</p> <p>If <code>Field</code> is <code>host-header</code> and you are not using <code>HostHeaderConfig</code>, you can specify a single host name (for example, my.example.com) in <code>Values</code>. A host name is case insensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>- .</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul> <p>If <code>Field</code> is <code>path-pattern</code> and you are not using <code>PathPatternConfig</code>, you can specify a single path pattern (for example, /img/*) in <code>Values</code>. A path pattern is case-sensitive, can be up to 128 characters in length, and can contain any of the following characters.</p> <ul> <li> <p>A-Z, a-z, 0-9</p> </li> <li> <p>_ - . $ / ~ " \' @ : +</p> </li> <li> <p>&amp; (using &amp;amp;)</p> </li> <li> <p>* (matches 0 or more characters)</p> </li> <li> <p>? (matches exactly 1 character)</p> </li> </ul>',
                        }),
                      )(input),
                    ),
                  ),
                ),
                HostHeaderConfig: Schema.optionalKey(
                  Schema.Struct({
                    Values: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(StringValueSchema)),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                '<p>The host names. The maximum size of each name is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the host name.</p>',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                  })
                    .annotate({ description: 'Information about a host header condition.' })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Information for a host header condition. Specify only when <code>Field</code> is <code>host-header</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                PathPatternConfig: Schema.optionalKey(
                  Schema.Struct({
                    Values: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(StringValueSchema)),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                '<p>The path patterns to compare against the request URL. The maximum size of each string is 128 characters. The comparison is case sensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If you specify multiple strings, the condition is satisfied if one of them matches the request URL. The path pattern is compared only to the path of the URL, not to its query string. To compare against the query string, use <a>QueryStringConditionConfig</a>.</p>',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                  })
                    .annotate({ description: 'Information about a path pattern condition.' })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Information for a path pattern condition. Specify only when <code>Field</code> is <code>path-pattern</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                HttpHeaderConfig: Schema.optionalKey(
                  Schema.Struct({
                    HttpHeaderName: Schema.optionalKey(
                      (() => {
                        const M0 = HttpHeaderConditionNameSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            "<p>The name of the HTTP header field. The maximum size is 40 characters. The header name is case insensitive. The allowed characters are specified by RFC 7230. Wildcards are not supported.</p> <p>You can't use an HTTP header condition to specify the host header. Use <a>HostHeaderConditionConfig</a> to specify a host header condition.</p>",
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    Values: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(StringValueSchema)),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                '<p>The strings to compare against the value of the HTTP header. The maximum size of each string is 128 characters. The comparison strings are case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character).</p> <p>If the same header appears multiple times in the request, we search them in order until a match is found.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the value of the HTTP header. To require that all of the strings are a match, create one condition per string.</p>',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                  })
                    .annotate({
                      description:
                        '<p>Information about an HTTP header condition.</p> <p>There is a set of standard HTTP header fields. You can also define custom HTTP header fields.</p>',
                    })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Information for an HTTP header condition. Specify only when <code>Field</code> is <code>http-header</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                QueryStringConfig: Schema.optionalKey(
                  Schema.Struct({
                    Values: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(QueryStringKeyValuePairSchema)),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                "<p>The key/value pairs or values to find in the query string. The maximum size of each string is 128 characters. The comparison is case insensitive. The following wildcard characters are supported: * (matches 0 or more characters) and ? (matches exactly 1 character). To search for a literal '*' or '?' character in a query string, you must escape these characters in <code>Values</code> using a '\\' character.</p> <p>If you specify multiple key/value pairs or values, the condition is satisfied if one of them is found in the query string.</p>",
                            }),
                          )(input),
                        ),
                      ),
                    ),
                  })
                    .annotate({
                      description:
                        "<p>Information about a query string condition.</p> <p>The query string component of a URI starts after the first '?' character and is terminated by either a '#' character or the end of the URI. A typical query string contains key/value pairs separated by '&amp;' characters. The allowed characters are specified by RFC 3986. Any character can be percentage encoded.</p>",
                    })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Information for a query string condition. Specify only when <code>Field</code> is <code>query-string</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                HttpRequestMethodConfig: Schema.optionalKey(
                  Schema.Struct({
                    Values: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(StringValueSchema)),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                '<p>The name of the request method. The maximum size is 40 characters. The allowed characters are A-Z, hyphen (-), and underscore (_). The comparison is case sensitive. Wildcards are not supported; therefore, the method name must be an exact match.</p> <p>If you specify multiple strings, the condition is satisfied if one of the strings matches the HTTP request method. We recommend that you route GET and HEAD requests in the same way, because the response to a HEAD request may be cached.</p>',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                  })
                    .annotate({
                      description:
                        '<p>Information about an HTTP method condition.</p> <p>HTTP defines a set of request methods, also referred to as HTTP verbs. For more information, see the <a href="https://www.iana.org/assignments/http-methods/http-methods.xhtml">HTTP Method Registry</a>. You can also define custom HTTP methods.</p>',
                    })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Information for an HTTP method condition. Specify only when <code>Field</code> is <code>http-request-method</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                SourceIpConfig: Schema.optionalKey(
                  Schema.Struct({
                    Values: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(Schema.Array(StringValueSchema)),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                '<p>The source IP addresses, in CIDR format. You can use both IPv4 and IPv6 addresses. Wildcards are not supported.</p> <p>If you specify multiple addresses, the condition is satisfied if the source IP address of the request matches one of the CIDR blocks. This condition is not satisfied by the addresses in the X-Forwarded-For header. To search for addresses in the X-Forwarded-For header, use <a>HttpHeaderConditionConfig</a>.</p>',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                  })
                    .annotate({
                      description:
                        '<p>Information about a source IP condition.</p> <p>You can use this condition to route based on the IP address of the source that connects to the load balancer. If a client is behind a proxy, this is the IP address of the proxy not the IP address of the client.</p>',
                    })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Information for a source IP condition. Specify only when <code>Field</code> is <code>source-ip</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
              }).annotate({
                description:
                  '<p>Information about a condition for a rule.</p> <p>Each rule can optionally include up to one of each of the following conditions: <code>http-request-method</code>, <code>host-header</code>, <code>path-pattern</code>, and <code>source-ip</code>. Each rule can also optionally include one or more of each of the following conditions: <code>http-header</code> and <code>query-string</code>. Note that the value for a condition cannot be empty.</p>',
              }),
            ),
          ),
        ),
      ),
      Actions: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                Type: (() => {
                  const M0 = ActionTypeEnumSchema
                  const M1 = Schema.Unknown.annotate({ description: 'The type of action.' })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
                TargetGroupArn: Schema.optionalKey(
                  (() => {
                    const M0 = TargetGroupArnSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        'The Amazon Resource Name (ARN) of the target group. Specify only when <code>Type</code> is <code>forward</code> and you want to route to a single target group. To route to one or more target groups, use <code>ForwardConfig</code> instead.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                AuthenticateOidcConfig: Schema.optionalKey(
                  Schema.Struct({
                    Issuer: (() => {
                      const M0 = AuthenticateOidcActionIssuerSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The OIDC issuer identifier of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    AuthorizationEndpoint: (() => {
                      const M0 = AuthenticateOidcActionAuthorizationEndpointSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The authorization endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    TokenEndpoint: (() => {
                      const M0 = AuthenticateOidcActionTokenEndpointSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The token endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    UserInfoEndpoint: (() => {
                      const M0 = AuthenticateOidcActionUserInfoEndpointSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The user info endpoint of the IdP. This must be a full URL, including the HTTPS protocol, the domain, and the path.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    ClientId: (() => {
                      const M0 = AuthenticateOidcActionClientIdSchema
                      const M1 = Schema.Unknown.annotate({
                        description: 'The OAuth 2.0 client identifier.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    ClientSecret: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateOidcActionClientSecretSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The OAuth 2.0 client secret. This parameter is required if you are creating a rule. If you are modifying a rule, you can omit this parameter if you set <code>UseExistingClientSecret</code> to true.',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    SessionCookieName: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateOidcActionSessionCookieNameSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    Scope: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateOidcActionScopeSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    SessionTimeout: Schema.optionalKey(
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
                        .check(Schema.isInt())
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description:
                                  'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                              }),
                            )(input),
                          ),
                        ),
                    ),
                    AuthenticationRequestExtraParams: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateOidcActionAuthenticationRequestExtraParamsSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    OnUnauthenticatedRequest: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateOidcActionConditionalBehaviorEnumSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    UseExistingClientSecret: Schema.optionalKey(
                      Schema.String.check(
                        Schema.isPattern(
                          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                        ),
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
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description:
                                  'Indicates whether to use the existing client secret when modifying a rule. If you are creating a rule, you can omit this parameter or set it to false.',
                              }),
                            )(input),
                          ),
                        ),
                    ),
                  })
                    .annotate({
                      description:
                        'Request parameters when using an identity provider (IdP) that is compliant with OpenID Connect (OIDC) to authenticate users.',
                    })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '[HTTPS listeners] Information about an identity provider that is compliant with OpenID Connect (OIDC). Specify only when <code>Type</code> is <code>authenticate-oidc</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                AuthenticateCognitoConfig: Schema.optionalKey(
                  Schema.Struct({
                    UserPoolArn: (() => {
                      const M0 = AuthenticateCognitoActionUserPoolArnSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The Amazon Resource Name (ARN) of the Amazon Cognito user pool.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    UserPoolClientId: (() => {
                      const M0 = AuthenticateCognitoActionUserPoolClientIdSchema
                      const M1 = Schema.Unknown.annotate({
                        description: 'The ID of the Amazon Cognito user pool client.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    UserPoolDomain: (() => {
                      const M0 = AuthenticateCognitoActionUserPoolDomainSchema
                      const M1 = Schema.Unknown.annotate({
                        description:
                          'The domain prefix or fully-qualified domain name of the Amazon Cognito user pool.',
                      })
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
                                    typeof value === 'object' &&
                                    value !== null &&
                                    !Array.isArray(value),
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
                    SessionCookieName: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateCognitoActionSessionCookieNameSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The name of the cookie used to maintain session information. The default is AWSELBAuthSessionCookie.',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    Scope: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateCognitoActionScopeSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            '<p>The set of user claims to be requested from the IdP. The default is <code>openid</code>.</p> <p>To verify which scope values your IdP supports and how to separate multiple values, see the documentation for your IdP.</p>',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    SessionTimeout: Schema.optionalKey(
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
                        .check(Schema.isInt())
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description:
                                  'The maximum duration of the authentication session, in seconds. The default is 604800 seconds (7 days).',
                              }),
                            )(input),
                          ),
                        ),
                    ),
                    AuthenticationRequestExtraParams: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateCognitoActionAuthenticationRequestExtraParamsSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            'The query parameters (up to 10) to include in the redirect request to the authorization endpoint.',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                    OnUnauthenticatedRequest: Schema.optionalKey(
                      (() => {
                        const M0 = AuthenticateCognitoActionConditionalBehaviorEnumSchema
                        const M1 = Schema.Unknown.annotate({
                          description:
                            '<p>The behavior if the user is not authenticated. The following are possible values:</p> <ul> <li> <p>deny<code/> - Return an HTTP 401 Unauthorized error.</p> </li> <li> <p>allow<code/> - Allow the request to be forwarded to the target.</p> </li> <li> <p>authenticate<code/> - Redirect the request to the IdP authorization endpoint. This is the default value.</p> </li> </ul>',
                        })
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
                                      typeof value === 'object' &&
                                      value !== null &&
                                      !Array.isArray(value),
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
                  })
                    .annotate({
                      description:
                        'Request parameters to use when integrating with Amazon Cognito to authenticate users.',
                    })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              '[HTTPS listeners] Information for using Amazon Cognito to authenticate users. Specify only when <code>Type</code> is <code>authenticate-cognito</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                Order: Schema.optionalKey(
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
                    .check(
                      Schema.isInt(),
                      Schema.isGreaterThanOrEqualTo(1),
                      Schema.isLessThanOrEqualTo(50000),
                    )
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'The order for the action. This value is required for rules with multiple actions. The action with the lowest value for order is performed first.',
                          }),
                        )(input),
                      ),
                    ),
                ),
                RedirectConfig: Schema.optionalKey(
                  (() => {
                    const M0 = RedirectActionConfigSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        '[Application Load Balancer] Information for creating a redirect action. Specify only when <code>Type</code> is <code>redirect</code>.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                FixedResponseConfig: Schema.optionalKey(
                  (() => {
                    const M0 = FixedResponseActionConfigSchema
                    const M1 = Schema.Unknown.annotate({
                      description:
                        '[Application Load Balancer] Information for creating an action that returns a custom HTTP response. Specify only when <code>Type</code> is <code>fixed-response</code>.',
                    })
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
                                  typeof value === 'object' &&
                                  value !== null &&
                                  !Array.isArray(value),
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
                ForwardConfig: Schema.optionalKey(
                  Schema.Struct({
                    TargetGroups: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Struct({
                              TargetGroupArn: Schema.optionalKey(
                                (() => {
                                  const M0 = TargetGroupArnSchema
                                  const M1 = Schema.Unknown.annotate({
                                    description:
                                      'The Amazon Resource Name (ARN) of the target group.',
                                  })
                                  const isAll = (
                                    input: unknown,
                                  ): input is typeof M0.Type & typeof M1.Type =>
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
                                                typeof value === 'object' &&
                                                value !== null &&
                                                !Array.isArray(value),
                                            )
                                              ? Object.assign({}, ...values)
                                              : values[0]
                                            return isAll(merged)
                                              ? Effect.succeed(merged)
                                              : Effect.fail(
                                                  new SchemaIssue.InvalidValue(undefined, merged),
                                                )
                                          }),
                                        ),
                                      ),
                                      encode: SchemaGetter.passthrough({ strict: false }),
                                    }),
                                  )
                                })(),
                              ),
                              Weight: Schema.optionalKey(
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
                                  .check(Schema.isInt())
                                  .check(
                                    Schema.makeFilter((input) =>
                                      Schema.is(
                                        Schema.Unknown.annotate({
                                          description: 'The weight. The range is 0 to 999.',
                                        }),
                                      )(input),
                                    ),
                                  ),
                              ),
                            }).annotate({
                              description:
                                'Information about how traffic will be distributed between multiple target groups in a forward rule.',
                            }),
                          ),
                        ),
                      ).check(
                        Schema.makeFilter((input) =>
                          Schema.is(
                            Schema.Unknown.annotate({
                              description:
                                'The target groups. For Network Load Balancers, you can specify a single target group.',
                            }),
                          )(input),
                        ),
                      ),
                    ),
                    TargetGroupStickinessConfig: Schema.optionalKey(
                      Schema.Struct({
                        Enabled: Schema.optionalKey(
                          Schema.String.check(
                            Schema.isPattern(
                              /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                            ),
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
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      'Indicates whether target group stickiness is enabled.',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                        DurationSeconds: Schema.optionalKey(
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
                            .check(Schema.isInt())
                            .check(
                              Schema.makeFilter((input) =>
                                Schema.is(
                                  Schema.Unknown.annotate({
                                    description:
                                      'The time period, in seconds, during which requests from a client should be routed to the same target group. The range is 1-604800 seconds (7 days).',
                                  }),
                                )(input),
                              ),
                            ),
                        ),
                      })
                        .annotate({
                          description: 'Information about the target group stickiness for a rule.',
                        })
                        .check(
                          Schema.makeFilter((input) =>
                            Schema.is(
                              Schema.Unknown.annotate({
                                description: 'The target group stickiness for the rule.',
                              }),
                            )(input),
                          ),
                        ),
                    ),
                  })
                    .annotate({ description: 'Information about a forward action.' })
                    .check(
                      Schema.makeFilter((input) =>
                        Schema.is(
                          Schema.Unknown.annotate({
                            description:
                              'Information for creating an action that distributes requests among one or more target groups. For Network Load Balancers, you can specify a single target group. Specify only when <code>Type</code> is <code>forward</code>. If you specify both <code>ForwardConfig</code> and <code>TargetGroupArn</code>, you can specify only one target group using <code>ForwardConfig</code> and it must be the same target group specified in <code>TargetGroupArn</code>.',
                          }),
                        )(input),
                      ),
                    ),
                ),
              }).annotate({
                description:
                  '<p>Information about an action.</p> <p>Each rule must include exactly one of the following types of actions: <code>forward</code>, <code>fixed-response</code>, or <code>redirect</code>, and it must be the last action to be performed.</p>',
              }),
            ),
          ),
        ),
      ),
      Action: Schema.Literal('ModifyRule'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionModifyRuleHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('ModifyRule'), Version: Schema.Literal('2015-12-01') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionModifyTargetGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TargetGroupArn: Schema.String,
      HealthCheckProtocol: Schema.optionalKey(
        Schema.Literals(['HTTP', 'HTTPS', 'TCP', 'TLS', 'UDP', 'TCP_UDP', 'GENEVE']),
      ),
      HealthCheckPort: Schema.optionalKey(Schema.String),
      HealthCheckPath: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 1024, {
            expected: 'a string of at most 1024 characters',
          }),
        ),
      ),
      HealthCheckEnabled: Schema.optionalKey(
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
      HealthCheckIntervalSeconds: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(5), Schema.isLessThanOrEqualTo(300)),
      ),
      HealthCheckTimeoutSeconds: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2), Schema.isLessThanOrEqualTo(120)),
      ),
      HealthyThresholdCount: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2), Schema.isLessThanOrEqualTo(10)),
      ),
      UnhealthyThresholdCount: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2), Schema.isLessThanOrEqualTo(10)),
      ),
      Matcher: Schema.optionalKey(
        Schema.Struct({
          HttpCode: Schema.optionalKey(
            (() => {
              const M0 = HttpCodeSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  '<p>For Application Load Balancers, you can specify values between 200 and 499, with the default value being 200. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Network Load Balancers, you can specify values between 200 and 599, with the default value being 200-399. You can specify multiple values (for example, "200,202") or a range of values (for example, "200-299").</p> <p>For Gateway Load Balancers, this must be "200–399".</p> <p>Note that when using shorthand syntax, some values such as commas need to be escaped.</p>',
              })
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
          GrpcCode: Schema.optionalKey(
            (() => {
              const M0 = GrpcCodeSchema
              const M1 = Schema.Unknown.annotate({
                description:
                  'You can specify values between 0 and 99. You can specify multiple values (for example, "0,1") or a range of values (for example, "0-5"). The default value is 12.',
              })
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
        }).annotate({
          description:
            'The codes to use when checking for a successful response from a target. If the protocol version is gRPC, these are gRPC codes. Otherwise, these are HTTP codes. ',
        }),
      ),
      Action: Schema.Literal('ModifyTargetGroup'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionModifyTargetGroupHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('ModifyTargetGroup'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionModifyTargetGroupAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TargetGroupArn: Schema.String,
      Attributes: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(TargetGroupAttributeSchema)),
      ),
      Action: Schema.Literal('ModifyTargetGroupAttributes'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionModifyTargetGroupAttributesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('ModifyTargetGroupAttributes'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionRegisterTargetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      TargetGroupArn: Schema.String,
      Targets: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              Id: (() => {
                const M0 = TargetIdSchema
                const M1 = Schema.Unknown.annotate({
                  description:
                    'The ID of the target. If the target type of the target group is <code>instance</code>, specify an instance ID. If the target type is <code>ip</code>, specify an IP address. If the target type is <code>lambda</code>, specify the ARN of the Lambda function. If the target type is <code>alb</code>, specify the ARN of the Application Load Balancer target. ',
                })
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
              Port: Schema.optionalKey(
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
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(65535),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'The port on which the target is listening. If the target group protocol is GENEVE, the supported port is 6081. If the target type is <code>alb</code>, the targeted Application Load Balancer must have at least one listener whose port matches the target group port. Not used if the target is a Lambda function.',
                        }),
                      )(input),
                    ),
                  ),
              ),
              AvailabilityZone: Schema.optionalKey(
                (() => {
                  const M0 = ZoneNameSchema
                  const M1 = Schema.Unknown.annotate({
                    description:
                      '<p>An Availability Zone or <code>all</code>. This determines whether the target receives traffic from the load balancer nodes in the specified Availability Zone or from all enabled Availability Zones for the load balancer.</p> <p>For Application Load Balancer target groups, the specified Availability Zone value is only applicable when cross-zone load balancing is off. Otherwise the parameter is ignored and treated as <code>all</code>.</p> <p>This parameter is not supported if the target type of the target group is <code>instance</code> or <code>alb</code>.</p> <p>If the target type is <code>ip</code> and the IP address is in a subnet of the VPC for the target group, the Availability Zone is automatically detected and this parameter is optional. If the IP address is outside the VPC, this parameter is required.</p> <p>For Application Load Balancer target groups with cross-zone load balancing off, if the target type is <code>ip</code> and the IP address is outside of the VPC for the target group, this should be an Availability Zone inside the VPC for the target group.</p> <p>If the target type is <code>lambda</code>, this parameter is optional and the only supported value is <code>all</code>.</p>',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
            }).annotate({ description: 'Information about a target.' }),
          ),
        ),
      ),
      Action: Schema.Literal('RegisterTargets'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionRegisterTargetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('RegisterTargets'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionRemoveListenerCertificatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ListenerArn: Schema.String,
      Certificates: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              CertificateArn: Schema.optionalKey(
                (() => {
                  const M0 = CertificateArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Resource Name (ARN) of the certificate.',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              IsDefault: Schema.optionalKey(
                Schema.String.check(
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
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(
                        Schema.Unknown.annotate({
                          description:
                            'Indicates whether the certificate is the default certificate. Do not set this value when specifying a certificate as an input. This value is not included in the output when describing a listener, but is included when describing listener certificates.',
                        }),
                      )(input),
                    ),
                  ),
              ),
            }).annotate({ description: 'Information about an SSL server certificate.' }),
          ),
        ),
      ),
      Action: Schema.Literal('RemoveListenerCertificates'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionRemoveListenerCertificatesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('RemoveListenerCertificates'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionRemoveTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      ResourceArns: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(ResourceArnSchema)),
      ),
      TagKeys: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(TagKeySchema)),
      ),
      Action: Schema.Literal('RemoveTags'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionRemoveTagsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('RemoveTags'), Version: Schema.Literal('2015-12-01') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionSetIpAddressTypeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LoadBalancerArn: Schema.String,
      IpAddressType: Schema.Literals(['ipv4', 'dualstack']),
      Action: Schema.Literal('SetIpAddressType'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionSetIpAddressTypeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('SetIpAddressType'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionSetRulePrioritiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      RulePriorities: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              RuleArn: Schema.optionalKey(
                (() => {
                  const M0 = RuleArnSchema
                  const M1 = Schema.Unknown.annotate({
                    description: 'The Amazon Resource Name (ARN) of the rule.',
                  })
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
                                typeof value === 'object' &&
                                value !== null &&
                                !Array.isArray(value),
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
              Priority: Schema.optionalKey(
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
                  .check(
                    Schema.isInt(),
                    Schema.isGreaterThanOrEqualTo(1),
                    Schema.isLessThanOrEqualTo(50000),
                  )
                  .check(
                    Schema.makeFilter((input) =>
                      Schema.is(Schema.Unknown.annotate({ description: 'The rule priority.' }))(
                        input,
                      ),
                    ),
                  ),
              ),
            }).annotate({
              description: 'Information about the priorities for the rules for a listener.',
            }),
          ),
        ),
      ),
      Action: Schema.Literal('SetRulePriorities'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionSetRulePrioritiesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('SetRulePriorities'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionSetSecurityGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LoadBalancerArn: Schema.String,
      SecurityGroups: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(SecurityGroupIdSchema)),
      ),
      Action: Schema.Literal('SetSecurityGroups'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionSetSecurityGroupsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      Action: Schema.Literal('SetSecurityGroups'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getActionSetSubnetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      LoadBalancerArn: Schema.String,
      Subnets: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubnetIdSchema)),
        ),
      ),
      SubnetMappings: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(SubnetMappingSchema)),
        ),
      ),
      IpAddressType: Schema.optionalKey(Schema.Literals(['ipv4', 'dualstack'])),
      Action: Schema.Literal('SetSubnets'),
      Version: Schema.Literal('2015-12-01'),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postActionSetSubnetsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ Action: Schema.Literal('SetSubnets'), Version: Schema.Literal('2015-12-01') }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-amz-content-sha256': Schema.optionalKey(Schema.String),
      'x-amz-date': Schema.optionalKey(Schema.String),
      'x-amz-algorithm': Schema.optionalKey(Schema.String),
      'x-amz-credential': Schema.optionalKey(Schema.String),
      'x-amz-security-token': Schema.optionalKey(Schema.String),
      'x-amz-signature': Schema.optionalKey(Schema.String),
      'x-amz-signedheaders': Schema.optionalKey(Schema.String),
    }),
  ),
})
