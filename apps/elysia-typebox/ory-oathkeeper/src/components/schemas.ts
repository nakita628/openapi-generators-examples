import { t } from 'elysia'

export const UUIDSchema = t.String()

export const UpstreamSchema = t.Object({
  preserve_host: t.Optional(
    t.Boolean({
      description:
        "PreserveHost, if false (the default), tells ORY Oathkeeper to set the upstream request's Host header to the\nhostname of the API's upstream's URL. Setting this flag to true instructs ORY Oathkeeper not to do so.",
    }),
  ),
  strip_path: t.Optional(
    t.String({
      description:
        'StripPath if set, replaces the provided path prefix when forwarding the requested URL to the upstream URL.',
    }),
  ),
  url: t.Optional(t.String({ description: 'URL is the URL the request will be proxied to.' })),
})

export const GenericErrorSchema = t.Object(
  {
    code: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    details: t.Optional(t.Array(t.Record(t.String(), t.Unknown()))),
    message: t.Optional(t.String()),
    reason: t.Optional(t.String()),
    request: t.Optional(t.String()),
    status: t.Optional(t.String()),
  },
  { description: 'The standard error format' },
)

export const HealthNotReadyStatusSchema = t.Object(
  {
    errors: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'Errors contains a list of errors that caused the not ready status.',
      }),
    ),
  },
  { title: 'The not ready status of the service.' },
)

export const HealthStatusSchema = t.Object(
  { status: t.Optional(t.String({ description: 'Status always contains "ok".' })) },
  { title: 'The health status of the service.' },
)

export const JsonWebKeySchema = t.Object({
  alg: t.Optional(
    t.String({
      description:
        'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
    }),
  ),
  crv: t.Optional(t.String()),
  d: t.Optional(t.String()),
  dp: t.Optional(t.String()),
  dq: t.Optional(t.String()),
  e: t.Optional(t.String()),
  k: t.Optional(t.String()),
  kid: t.Optional(
    t.String({
      description:
        'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
    }),
  ),
  kty: t.Optional(
    t.String({
      description:
        'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
    }),
  ),
  n: t.Optional(t.String()),
  p: t.Optional(t.String()),
  q: t.Optional(t.String()),
  qi: t.Optional(t.String()),
  use: t.Optional(
    t.String({
      description:
        'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
    }),
  ),
  x: t.Optional(t.String()),
  x5c: t.Optional(
    t.Array(t.String(), {
      description:
        'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
    }),
  ),
  y: t.Optional(t.String()),
})

export const JsonWebKeySetSchema = t.Object({
  keys: t.Optional(
    t.Array(JsonWebKeySchema, {
      description:
        'The value of the "keys" parameter is an array of JWK values.  By\ndefault, the order of the JWK values within the array does not imply\nan order of preference among them, although applications of JWK Sets\ncan choose to assign a meaning to the order for their purposes, if\ndesired.',
    }),
  ),
})

export const RuleHandlerSchema = t.Object({
  config: t.Optional(t.Unknown()),
  handler: t.Optional(
    t.String({
      description:
        'Handler identifies the implementation which will be used to handle this specific request. Please read the user\nguide for a complete list of available handlers.',
    }),
  ),
})

export const RuleMatchSchema = t.Object({
  methods: t.Optional(
    t.Array(t.String(), {
      description:
        'An array of HTTP methods (e.g. GET, POST, PUT, DELETE, ...). When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the HTTP method of the incoming\nrequest with the HTTP methods of each rules. If a match is found, the rule is considered a partial match.\nIf the matchesUrl field is satisfied as well, the rule is considered a full match.',
    }),
  ),
  url: t.Optional(
    t.String({
      description:
        'This field represents the URL pattern this rule matches. When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the full request URL\n(e.g. https://mydomain.com/api/resource) without query parameters of the incoming\nrequest with this field. If a match is found, the rule is considered a partial match.\nIf the matchesMethods field is satisfied as well, the rule is considered a full match.\n\nYou can use regular expressions in this field to match more than one url. Regular expressions are encapsulated in\nbrackets < and >. The following example matches all paths of the domain `mydomain.com`: `https://mydomain.com/<.*>`.',
    }),
  ),
})

export const RuleSchema = t.Object(
  {
    authenticators: t.Optional(
      t.Array(RuleHandlerSchema, {
        description:
          'Authenticators is a list of authentication handlers that will try and authenticate the provided credentials.\nAuthenticators are checked iteratively from index 0 to n and if the first authenticator to return a positive\nresult will be the one used.\n\nIf you want the rule to first check a specific authenticator  before "falling back" to others, have that authenticator\nas the first item in the array.',
      }),
    ),
    authorizer: t.Optional(RuleHandlerSchema),
    description: t.Optional(
      t.String({ description: 'Description is a human readable description of this rule.' }),
    ),
    id: t.Optional(
      t.String({
        description:
          'ID is the unique id of the rule. It can be at most 190 characters long, but the layout of the ID is up to you.\nYou will need this ID later on to update or delete the rule.',
      }),
    ),
    match: t.Optional(RuleMatchSchema),
    mutators: t.Optional(
      t.Array(RuleHandlerSchema, {
        description:
          'Mutators is a list of mutation handlers that transform the HTTP request. A common use case is generating a new set\nof credentials (e.g. JWT) which then will be forwarded to the upstream server.\n\nMutations are performed iteratively from index 0 to n and should all succeed in order for the HTTP request to be forwarded.',
      }),
    ),
    upstream: t.Optional(UpstreamSchema),
  },
  { title: 'swaggerRule is a single rule that will get checked on every HTTP request.' },
)

export const UnexpectedErrorSchema = t.String()

export const VersionSchema = t.Object({
  version: t.Optional(t.String({ description: "Version is the service's version." })),
})
