import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const UUIDSchema = Schema.String

export type UUID = Schema.Schema.Type<typeof UUIDSchema>

export const UpstreamSchema = Schema.Struct({
  preserve_host: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "PreserveHost, if false (the default), tells ORY Oathkeeper to set the upstream request's Host header to the\nhostname of the API's upstream's URL. Setting this flag to true instructs ORY Oathkeeper not to do so.",
    }),
  ),
  strip_path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'StripPath if set, replaces the provided path prefix when forwarding the requested URL to the upstream URL.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL is the URL the request will be proxied to.' }),
  ),
})

export type Upstream = Schema.Schema.Type<typeof UpstreamSchema>

export const GenericErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  details: Schema.optionalKey(Schema.Array(Schema.Record(Schema.String, Schema.Unknown))),
  message: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(Schema.String),
  request: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
}).annotate({ description: 'The standard error format' })

export type GenericError = Schema.Schema.Type<typeof GenericErrorSchema>

export const HealthNotReadyStatusSchema = Schema.Struct({
  errors: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({
      description: 'Errors contains a list of errors that caused the not ready status.',
    }),
  ),
})

export type HealthNotReadyStatus = Schema.Schema.Type<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Status always contains "ok".' }),
  ),
})

export type HealthStatus = Schema.Schema.Type<typeof HealthStatusSchema>

export const JsonWebKeySchema = Schema.Struct({
  alg: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
    }),
  ),
  crv: Schema.optionalKey(Schema.String),
  d: Schema.optionalKey(Schema.String),
  dp: Schema.optionalKey(Schema.String),
  dq: Schema.optionalKey(Schema.String),
  e: Schema.optionalKey(Schema.String),
  k: Schema.optionalKey(Schema.String),
  kid: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
    }),
  ),
  kty: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
    }),
  ),
  n: Schema.optionalKey(Schema.String),
  p: Schema.optionalKey(Schema.String),
  q: Schema.optionalKey(Schema.String),
  qi: Schema.optionalKey(Schema.String),
  use: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
    }),
  ),
  x: Schema.optionalKey(Schema.String),
  x5c: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
    }),
  ),
  y: Schema.optionalKey(Schema.String),
})

export type JsonWebKey = Schema.Schema.Type<typeof JsonWebKeySchema>

export const JsonWebKeySetSchema = Schema.Struct({
  keys: Schema.optionalKey(
    Schema.Array(JsonWebKeySchema).annotate({
      description:
        'The value of the "keys" parameter is an array of JWK values.  By\ndefault, the order of the JWK values within the array does not imply\nan order of preference among them, although applications of JWK Sets\ncan choose to assign a meaning to the order for their purposes, if\ndesired.',
    }),
  ),
})

export type JsonWebKeySet = Schema.Schema.Type<typeof JsonWebKeySetSchema>

export const RuleHandlerSchema = Schema.Struct({
  config: Schema.optionalKey(
    Schema.Unknown.annotate({
      description:
        "Config contains the configuration for the handler. Please read the user\nguide for a complete list of each handler's available settings.",
    }),
  ),
  handler: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Handler identifies the implementation which will be used to handle this specific request. Please read the user\nguide for a complete list of available handlers.',
    }),
  ),
})

export type RuleHandler = Schema.Schema.Type<typeof RuleHandlerSchema>

export const RuleMatchSchema = Schema.Struct({
  methods: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'An array of HTTP methods (e.g. GET, POST, PUT, DELETE, ...). When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the HTTP method of the incoming\nrequest with the HTTP methods of each rules. If a match is found, the rule is considered a partial match.\nIf the matchesUrl field is satisfied as well, the rule is considered a full match.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'This field represents the URL pattern this rule matches. When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the full request URL\n(e.g. https://mydomain.com/api/resource) without query parameters of the incoming\nrequest with this field. If a match is found, the rule is considered a partial match.\nIf the matchesMethods field is satisfied as well, the rule is considered a full match.\n\nYou can use regular expressions in this field to match more than one url. Regular expressions are encapsulated in\nbrackets < and >. The following example matches all paths of the domain `mydomain.com`: `https://mydomain.com/<.*>`.',
    }),
  ),
})

export type RuleMatch = Schema.Schema.Type<typeof RuleMatchSchema>

export const RuleSchema = Schema.Struct({
  authenticators: Schema.optionalKey(
    Schema.Array(RuleHandlerSchema).annotate({
      description:
        'Authenticators is a list of authentication handlers that will try and authenticate the provided credentials.\nAuthenticators are checked iteratively from index 0 to n and if the first authenticator to return a positive\nresult will be the one used.\n\nIf you want the rule to first check a specific authenticator  before "falling back" to others, have that authenticator\nas the first item in the array.',
    }),
  ),
  authorizer: Schema.optionalKey(RuleHandlerSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description is a human readable description of this rule.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ID is the unique id of the rule. It can be at most 190 characters long, but the layout of the ID is up to you.\nYou will need this ID later on to update or delete the rule.',
    }),
  ),
  match: Schema.optionalKey(RuleMatchSchema),
  mutators: Schema.optionalKey(
    Schema.Array(RuleHandlerSchema).annotate({
      description:
        'Mutators is a list of mutation handlers that transform the HTTP request. A common use case is generating a new set\nof credentials (e.g. JWT) which then will be forwarded to the upstream server.\n\nMutations are performed iteratively from index 0 to n and should all succeed in order for the HTTP request to be forwarded.',
    }),
  ),
  upstream: Schema.optionalKey(UpstreamSchema),
})

export type Rule = Schema.Schema.Type<typeof RuleSchema>

export const UnexpectedErrorSchema = Schema.String

export type UnexpectedError = Schema.Schema.Type<typeof UnexpectedErrorSchema>

export const VersionSchema = Schema.Struct({
  version: Schema.optionalKey(
    Schema.String.annotate({ description: "Version is the service's version." }),
  ),
})

export type Version = Schema.Schema.Type<typeof VersionSchema>

export const EmptyResponseResponse = { description: 'An empty response' }
export const RuleResponse = {
  content: { 'application/json': { schema: RuleSchema } },
  description: 'A rule',
}
export const RulesResponse = {
  content: { 'application/json': { schema: Schema.Array(RuleSchema) } },
  description: 'A list of rules',
}

export const getWellKnownJwksJsonHandler = defineHandler({
  response: Schema.toStandardSchemaV1(JsonWebKeySetSchema),
})

export const getDecisionsHandler = defineHandler({})

export const getHealthAliveHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.String.annotate({ description: 'Always "ok".' }) }),
  ),
})

export const getHealthReadyHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ status: Schema.String.annotate({ description: 'Always "ok".' }) }),
  ),
})

export const getRulesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
      offset: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(RuleSchema)),
})

export const getRulesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  response: Schema.toStandardSchemaV1(RuleSchema),
})

export const getVersionHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.String.annotate({ description: 'The version of Ory Oathkeeper.' }),
    }),
  ),
})
