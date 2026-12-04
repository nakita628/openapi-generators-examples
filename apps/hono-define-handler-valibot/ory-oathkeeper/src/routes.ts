import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const UUIDSchema = v.string()

export type UUID = v.InferOutput<typeof UUIDSchema>

export const UpstreamSchema = v.partial(
  v.object({
    preserve_host: v.pipe(
      v.boolean(),
      v.description(
        "PreserveHost, if false (the default), tells ORY Oathkeeper to set the upstream request's Host header to the\nhostname of the API's upstream's URL. Setting this flag to true instructs ORY Oathkeeper not to do so.",
      ),
    ),
    strip_path: v.pipe(
      v.string(),
      v.description(
        'StripPath if set, replaces the provided path prefix when forwarding the requested URL to the upstream URL.',
      ),
    ),
    url: v.pipe(v.string(), v.description('URL is the URL the request will be proxied to.')),
  }),
)

export type Upstream = v.InferOutput<typeof UpstreamSchema>

export const GenericErrorSchema = v.pipe(
  v.partial(
    v.object({
      code: v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      details: v.array(v.record(v.string(), v.any())),
      message: v.string(),
      reason: v.string(),
      request: v.string(),
      status: v.string(),
    }),
  ),
  v.description('The standard error format'),
)

export type GenericError = v.InferOutput<typeof GenericErrorSchema>

export const HealthNotReadyStatusSchema = v.partial(
  v.object({
    errors: v.pipe(
      v.record(v.string(), v.string()),
      v.description('Errors contains a list of errors that caused the not ready status.'),
    ),
  }),
)

export type HealthNotReadyStatus = v.InferOutput<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = v.partial(
  v.object({ status: v.pipe(v.string(), v.description('Status always contains "ok".')) }),
)

export type HealthStatus = v.InferOutput<typeof HealthStatusSchema>

export const JsonWebKeySchema = v.partial(
  v.object({
    alg: v.pipe(
      v.string(),
      v.description(
        'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
      ),
    ),
    crv: v.string(),
    d: v.string(),
    dp: v.string(),
    dq: v.string(),
    e: v.string(),
    k: v.string(),
    kid: v.pipe(
      v.string(),
      v.description(
        'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
      ),
    ),
    kty: v.pipe(
      v.string(),
      v.description(
        'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
      ),
    ),
    n: v.string(),
    p: v.string(),
    q: v.string(),
    qi: v.string(),
    use: v.pipe(
      v.string(),
      v.description(
        'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
      ),
    ),
    x: v.string(),
    x5c: v.pipe(
      v.array(v.string()),
      v.description(
        'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
      ),
    ),
    y: v.string(),
  }),
)

export type JsonWebKey = v.InferOutput<typeof JsonWebKeySchema>

export const JsonWebKeySetSchema = v.partial(
  v.object({
    keys: v.pipe(
      v.array(JsonWebKeySchema),
      v.description(
        'The value of the "keys" parameter is an array of JWK values.  By\ndefault, the order of the JWK values within the array does not imply\nan order of preference among them, although applications of JWK Sets\ncan choose to assign a meaning to the order for their purposes, if\ndesired.',
      ),
    ),
  }),
)

export type JsonWebKeySet = v.InferOutput<typeof JsonWebKeySetSchema>

export const RuleHandlerSchema = v.partial(
  v.object({
    config: v.pipe(
      v.any(),
      v.description(
        "Config contains the configuration for the handler. Please read the user\nguide for a complete list of each handler's available settings.",
      ),
    ),
    handler: v.pipe(
      v.string(),
      v.description(
        'Handler identifies the implementation which will be used to handle this specific request. Please read the user\nguide for a complete list of available handlers.',
      ),
    ),
  }),
)

export type RuleHandler = v.InferOutput<typeof RuleHandlerSchema>

export const RuleMatchSchema = v.partial(
  v.object({
    methods: v.pipe(
      v.array(v.string()),
      v.description(
        'An array of HTTP methods (e.g. GET, POST, PUT, DELETE, ...). When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the HTTP method of the incoming\nrequest with the HTTP methods of each rules. If a match is found, the rule is considered a partial match.\nIf the matchesUrl field is satisfied as well, the rule is considered a full match.',
      ),
    ),
    url: v.pipe(
      v.string(),
      v.description(
        'This field represents the URL pattern this rule matches. When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the full request URL\n(e.g. https://mydomain.com/api/resource) without query parameters of the incoming\nrequest with this field. If a match is found, the rule is considered a partial match.\nIf the matchesMethods field is satisfied as well, the rule is considered a full match.\n\nYou can use regular expressions in this field to match more than one url. Regular expressions are encapsulated in\nbrackets < and >. The following example matches all paths of the domain `mydomain.com`: `https://mydomain.com/<.*>`.',
      ),
    ),
  }),
)

export type RuleMatch = v.InferOutput<typeof RuleMatchSchema>

export const RuleSchema = v.partial(
  v.object({
    authenticators: v.pipe(
      v.array(RuleHandlerSchema),
      v.description(
        'Authenticators is a list of authentication handlers that will try and authenticate the provided credentials.\nAuthenticators are checked iteratively from index 0 to n and if the first authenticator to return a positive\nresult will be the one used.\n\nIf you want the rule to first check a specific authenticator  before "falling back" to others, have that authenticator\nas the first item in the array.',
      ),
    ),
    authorizer: RuleHandlerSchema,
    description: v.pipe(
      v.string(),
      v.description('Description is a human readable description of this rule.'),
    ),
    id: v.pipe(
      v.string(),
      v.description(
        'ID is the unique id of the rule. It can be at most 190 characters long, but the layout of the ID is up to you.\nYou will need this ID later on to update or delete the rule.',
      ),
    ),
    match: RuleMatchSchema,
    mutators: v.pipe(
      v.array(RuleHandlerSchema),
      v.description(
        'Mutators is a list of mutation handlers that transform the HTTP request. A common use case is generating a new set\nof credentials (e.g. JWT) which then will be forwarded to the upstream server.\n\nMutations are performed iteratively from index 0 to n and should all succeed in order for the HTTP request to be forwarded.',
      ),
    ),
    upstream: UpstreamSchema,
  }),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const UnexpectedErrorSchema = v.string()

export type UnexpectedError = v.InferOutput<typeof UnexpectedErrorSchema>

export const VersionSchema = v.partial(
  v.object({ version: v.pipe(v.string(), v.description("Version is the service's version.")) }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const EmptyResponseResponse = { description: 'An empty response' }
export const RuleResponse = {
  content: { 'application/json': { schema: RuleSchema } },
  description: 'A rule',
}
export const RulesResponse = {
  content: { 'application/json': { schema: v.array(RuleSchema) } },
  description: 'A list of rules',
}

export const getWellKnownJwksJsonHandler = defineHandler({ response: JsonWebKeySetSchema })

export const getDecisionsHandler = defineHandler({})

export const getHealthAliveHandler = defineHandler({
  response: v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) }),
})

export const getHealthReadyHandler = defineHandler({
  response: v.object({ status: v.pipe(v.string(), v.description('Always "ok".')) }),
})

export const getRulesHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.metadata({ format: 'int64', type: 'integer' }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
      offset: v.pipe(
        v.string(),
        v.metadata({ format: 'int64', type: 'integer' }),
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      ),
    }),
  ),
  response: v.array(RuleSchema),
})

export const getRulesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  response: RuleSchema,
})

export const getVersionHandler = defineHandler({
  response: v.object({
    version: v.pipe(v.string(), v.description('The version of Ory Oathkeeper.')),
  }),
})
