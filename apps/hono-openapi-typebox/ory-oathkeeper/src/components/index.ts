import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const UUIDSchema = Type.String({ ref: 'UUID' })

export type UUID = Static<typeof UUIDSchema>

export const UpstreamSchema = Type.Object(
  {
    preserve_host: Type.Optional(
      Type.Boolean({
        description:
          "PreserveHost, if false (the default), tells ORY Oathkeeper to set the upstream request's Host header to the\nhostname of the API's upstream's URL. Setting this flag to true instructs ORY Oathkeeper not to do so.",
      }),
    ),
    strip_path: Type.Optional(
      Type.String({
        description:
          'StripPath if set, replaces the provided path prefix when forwarding the requested URL to the upstream URL.',
      }),
    ),
    url: Type.Optional(
      Type.String({ description: 'URL is the URL the request will be proxied to.' }),
    ),
  },
  { ref: 'Upstream' },
)

export type Upstream = Static<typeof UpstreamSchema>

export const GenericErrorSchema = Type.Object(
  {
    code: Type.Optional(Type.Integer()),
    details: Type.Optional(Type.Array(Type.Record(Type.String(), Type.Any()))),
    message: Type.Optional(Type.String()),
    reason: Type.Optional(Type.String()),
    request: Type.Optional(Type.String()),
    status: Type.Optional(Type.String()),
  },
  { ref: 'genericError', description: 'The standard error format' },
)

export type GenericError = Static<typeof GenericErrorSchema>

export const HealthNotReadyStatusSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Errors contains a list of errors that caused the not ready status.',
      }),
    ),
  },
  { ref: 'healthNotReadyStatus' },
)

export type HealthNotReadyStatus = Static<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = Type.Object(
  { status: Type.Optional(Type.String({ description: 'Status always contains "ok".' })) },
  { ref: 'healthStatus' },
)

export type HealthStatus = Static<typeof HealthStatusSchema>

export const JsonWebKeySchema = Type.Object(
  {
    alg: Type.Optional(
      Type.String({
        description:
          'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
      }),
    ),
    crv: Type.Optional(Type.String()),
    d: Type.Optional(Type.String()),
    dp: Type.Optional(Type.String()),
    dq: Type.Optional(Type.String()),
    e: Type.Optional(Type.String()),
    k: Type.Optional(Type.String()),
    kid: Type.Optional(
      Type.String({
        description:
          'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
      }),
    ),
    kty: Type.Optional(
      Type.String({
        description:
          'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
      }),
    ),
    n: Type.Optional(Type.String()),
    p: Type.Optional(Type.String()),
    q: Type.Optional(Type.String()),
    qi: Type.Optional(Type.String()),
    use: Type.Optional(
      Type.String({
        description:
          'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
      }),
    ),
    x: Type.Optional(Type.String()),
    x5c: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
      }),
    ),
    y: Type.Optional(Type.String()),
  },
  { ref: 'jsonWebKey' },
)

export type JsonWebKey = Static<typeof JsonWebKeySchema>

export const JsonWebKeySetSchema = Type.Object(
  {
    keys: Type.Optional(
      Type.Array(JsonWebKeySchema, {
        description:
          'The value of the "keys" parameter is an array of JWK values.  By\ndefault, the order of the JWK values within the array does not imply\nan order of preference among them, although applications of JWK Sets\ncan choose to assign a meaning to the order for their purposes, if\ndesired.',
      }),
    ),
  },
  { ref: 'jsonWebKeySet' },
)

export type JsonWebKeySet = Static<typeof JsonWebKeySetSchema>

export const RuleHandlerSchema = Type.Object(
  {
    config: Type.Optional(
      Type.Any({
        description:
          "Config contains the configuration for the handler. Please read the user\nguide for a complete list of each handler's available settings.",
      }),
    ),
    handler: Type.Optional(
      Type.String({
        description:
          'Handler identifies the implementation which will be used to handle this specific request. Please read the user\nguide for a complete list of available handlers.',
      }),
    ),
  },
  { ref: 'ruleHandler' },
)

export type RuleHandler = Static<typeof RuleHandlerSchema>

export const RuleMatchSchema = Type.Object(
  {
    methods: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'An array of HTTP methods (e.g. GET, POST, PUT, DELETE, ...). When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the HTTP method of the incoming\nrequest with the HTTP methods of each rules. If a match is found, the rule is considered a partial match.\nIf the matchesUrl field is satisfied as well, the rule is considered a full match.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description:
          'This field represents the URL pattern this rule matches. When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the full request URL\n(e.g. https://mydomain.com/api/resource) without query parameters of the incoming\nrequest with this field. If a match is found, the rule is considered a partial match.\nIf the matchesMethods field is satisfied as well, the rule is considered a full match.\n\nYou can use regular expressions in this field to match more than one url. Regular expressions are encapsulated in\nbrackets < and >. The following example matches all paths of the domain `mydomain.com`: `https://mydomain.com/<.*>`.',
      }),
    ),
  },
  { ref: 'ruleMatch' },
)

export type RuleMatch = Static<typeof RuleMatchSchema>

export const RuleSchema = Type.Object(
  {
    authenticators: Type.Optional(
      Type.Array(RuleHandlerSchema, {
        description:
          'Authenticators is a list of authentication handlers that will try and authenticate the provided credentials.\nAuthenticators are checked iteratively from index 0 to n and if the first authenticator to return a positive\nresult will be the one used.\n\nIf you want the rule to first check a specific authenticator  before "falling back" to others, have that authenticator\nas the first item in the array.',
      }),
    ),
    authorizer: Type.Optional(RuleHandlerSchema),
    description: Type.Optional(
      Type.String({ description: 'Description is a human readable description of this rule.' }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'ID is the unique id of the rule. It can be at most 190 characters long, but the layout of the ID is up to you.\nYou will need this ID later on to update or delete the rule.',
      }),
    ),
    match: Type.Optional(RuleMatchSchema),
    mutators: Type.Optional(
      Type.Array(RuleHandlerSchema, {
        description:
          'Mutators is a list of mutation handlers that transform the HTTP request. A common use case is generating a new set\nof credentials (e.g. JWT) which then will be forwarded to the upstream server.\n\nMutations are performed iteratively from index 0 to n and should all succeed in order for the HTTP request to be forwarded.',
      }),
    ),
    upstream: Type.Optional(UpstreamSchema),
  },
  { ref: 'rule' },
)

export type Rule = Static<typeof RuleSchema>

export const UnexpectedErrorSchema = Type.String({ ref: 'unexpectedError' })

export type UnexpectedError = Static<typeof UnexpectedErrorSchema>

export const VersionSchema = Type.Object(
  { version: Type.Optional(Type.String({ description: "Version is the service's version." })) },
  { ref: 'version' },
)

export type Version = Static<typeof VersionSchema>

export const EmptyResponseResponse = { description: 'An empty response' }
export const RuleResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(RuleSchema)) } },
  description: 'A rule',
}
export const RulesResponse = {
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(Type.Array(RuleSchema))) } },
  description: 'A list of rules',
}
