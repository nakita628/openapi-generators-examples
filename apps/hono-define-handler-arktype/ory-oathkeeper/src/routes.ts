import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const UUIDSchema = type('string')

export type UUID = typeof UUIDSchema.infer

export const UpstreamSchema = type({
  'preserve_host?': type('boolean').describe(
    "PreserveHost, if false (the default), tells ORY Oathkeeper to set the upstream request's Host header to the\nhostname of the API's upstream's URL. Setting this flag to true instructs ORY Oathkeeper not to do so.",
  ),
  'strip_path?': type('string').describe(
    'StripPath if set, replaces the provided path prefix when forwarding the requested URL to the upstream URL.',
  ),
  'url?': type('string').describe('URL is the URL the request will be proxied to.'),
})

export type Upstream = typeof UpstreamSchema.infer

export const GenericErrorSchema = type({
  'code?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'details?': type(type({ '[string]': 'unknown' })).array(),
  'message?': 'string',
  'reason?': 'string',
  'request?': 'string',
  'status?': 'string',
}).describe('The standard error format')

export type GenericError = typeof GenericErrorSchema.infer

export const HealthNotReadyStatusSchema = type({
  'errors?': type({ '[string]': 'string' }).describe(
    'Errors contains a list of errors that caused the not ready status.',
  ),
})

export type HealthNotReadyStatus = typeof HealthNotReadyStatusSchema.infer

export const HealthStatusSchema = type({
  'status?': type('string').describe('Status always contains "ok".'),
})

export type HealthStatus = typeof HealthStatusSchema.infer

export const JsonWebKeySchema = type({
  'alg?': type('string').describe(
    'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
  ),
  'crv?': 'string',
  'd?': 'string',
  'dp?': 'string',
  'dq?': 'string',
  'e?': 'string',
  'k?': 'string',
  'kid?': type('string').describe(
    'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
  ),
  'kty?': type('string').describe(
    'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
  ),
  'n?': 'string',
  'p?': 'string',
  'q?': 'string',
  'qi?': 'string',
  'use?': type('string').describe(
    'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
  ),
  'x?': 'string',
  'x5c?': type('string[]').describe(
    'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
  ),
  'y?': 'string',
})

export type JsonWebKey = typeof JsonWebKeySchema.infer

export const JsonWebKeySetSchema = type({
  'keys?': type(JsonWebKeySchema)
    .array()
    .describe(
      'The value of the "keys" parameter is an array of JWK values.  By\ndefault, the order of the JWK values within the array does not imply\nan order of preference among them, although applications of JWK Sets\ncan choose to assign a meaning to the order for their purposes, if\ndesired.',
    ),
})

export type JsonWebKeySet = typeof JsonWebKeySetSchema.infer

export const RuleHandlerSchema = type({
  'config?': type('unknown').describe(
    "Config contains the configuration for the handler. Please read the user\nguide for a complete list of each handler's available settings.",
  ),
  'handler?': type('string').describe(
    'Handler identifies the implementation which will be used to handle this specific request. Please read the user\nguide for a complete list of available handlers.',
  ),
})

export type RuleHandler = typeof RuleHandlerSchema.infer

export const RuleMatchSchema = type({
  'methods?': type('string[]').describe(
    'An array of HTTP methods (e.g. GET, POST, PUT, DELETE, ...). When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the HTTP method of the incoming\nrequest with the HTTP methods of each rules. If a match is found, the rule is considered a partial match.\nIf the matchesUrl field is satisfied as well, the rule is considered a full match.',
  ),
  'url?': type('string').describe(
    'This field represents the URL pattern this rule matches. When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the full request URL\n(e.g. https://mydomain.com/api/resource) without query parameters of the incoming\nrequest with this field. If a match is found, the rule is considered a partial match.\nIf the matchesMethods field is satisfied as well, the rule is considered a full match.\n\nYou can use regular expressions in this field to match more than one url. Regular expressions are encapsulated in\nbrackets < and >. The following example matches all paths of the domain `mydomain.com`: `https://mydomain.com/<.*>`.',
  ),
})

export type RuleMatch = typeof RuleMatchSchema.infer

export const RuleSchema = type({
  'authenticators?': type(RuleHandlerSchema)
    .array()
    .describe(
      'Authenticators is a list of authentication handlers that will try and authenticate the provided credentials.\nAuthenticators are checked iteratively from index 0 to n and if the first authenticator to return a positive\nresult will be the one used.\n\nIf you want the rule to first check a specific authenticator  before "falling back" to others, have that authenticator\nas the first item in the array.',
    ),
  'authorizer?': RuleHandlerSchema,
  'description?': type('string').describe(
    'Description is a human readable description of this rule.',
  ),
  'id?': type('string').describe(
    'ID is the unique id of the rule. It can be at most 190 characters long, but the layout of the ID is up to you.\nYou will need this ID later on to update or delete the rule.',
  ),
  'match?': RuleMatchSchema,
  'mutators?': type(RuleHandlerSchema)
    .array()
    .describe(
      'Mutators is a list of mutation handlers that transform the HTTP request. A common use case is generating a new set\nof credentials (e.g. JWT) which then will be forwarded to the upstream server.\n\nMutations are performed iteratively from index 0 to n and should all succeed in order for the HTTP request to be forwarded.',
    ),
  'upstream?': UpstreamSchema,
})

export type Rule = typeof RuleSchema.infer

export const UnexpectedErrorSchema = type('string')

export type UnexpectedError = typeof UnexpectedErrorSchema.infer

export const VersionSchema = type({
  'version?': type('string').describe("Version is the service's version."),
})

export type Version = typeof VersionSchema.infer

export const EmptyResponseResponse = { description: 'An empty response' }
export const RuleResponse = {
  content: { 'application/json': { schema: RuleSchema } },
  description: 'A rule',
}
export const RulesResponse = {
  content: { 'application/json': { schema: type(RuleSchema).array() } },
  description: 'A list of rules',
}

export const getWellKnownJwksJsonHandler = defineHandler({
  response: { '~standard': JsonWebKeySetSchema['~standard'] },
})

export const getDecisionsHandler = defineHandler({})

export const getHealthAliveHandler = defineHandler({
  response: { '~standard': type({ status: type('string').describe('Always "ok".') })['~standard'] },
})

export const getHealthReadyHandler = defineHandler({
  response: { '~standard': type({ status: type('string').describe('Always "ok".') })['~standard'] },
})

export const getRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': type(RuleSchema).array()['~standard'] },
})

export const getRulesIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  response: { '~standard': RuleSchema['~standard'] },
})

export const getVersionHandler = defineHandler({
  response: {
    '~standard': type({ version: type('string').describe('The version of Ory Oathkeeper.') })[
      '~standard'
    ],
  },
})
