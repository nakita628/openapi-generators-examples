import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const UUIDSchema = z.string()

export type UUID = z.infer<typeof UUIDSchema>

export const UpstreamSchema = z.object({
  preserve_host: z
    .boolean()
    .meta({
      description:
        "PreserveHost, if false (the default), tells ORY Oathkeeper to set the upstream request's Host header to the\nhostname of the API's upstream's URL. Setting this flag to true instructs ORY Oathkeeper not to do so.",
    })
    .exactOptional(),
  strip_path: z
    .string()
    .meta({
      description:
        'StripPath if set, replaces the provided path prefix when forwarding the requested URL to the upstream URL.',
    })
    .exactOptional(),
  url: z
    .string()
    .meta({ description: 'URL is the URL the request will be proxied to.' })
    .exactOptional(),
})

export type Upstream = z.infer<typeof UpstreamSchema>

export const GenericErrorSchema = z
  .object({
    code: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    details: z.array(z.record(z.string(), z.any())).exactOptional(),
    message: z.string().exactOptional(),
    reason: z.string().exactOptional(),
    request: z.string().exactOptional(),
    status: z.string().exactOptional(),
  })
  .meta({ description: 'The standard error format' })

export type GenericError = z.infer<typeof GenericErrorSchema>

export const HealthNotReadyStatusSchema = z.object({
  errors: z
    .record(z.string(), z.string())
    .meta({ description: 'Errors contains a list of errors that caused the not ready status.' })
    .exactOptional(),
})

export type HealthNotReadyStatus = z.infer<typeof HealthNotReadyStatusSchema>

export const HealthStatusSchema = z.object({
  status: z.string().meta({ description: 'Status always contains "ok".' }).exactOptional(),
})

export type HealthStatus = z.infer<typeof HealthStatusSchema>

export const JsonWebKeySchema = z.object({
  alg: z
    .string()
    .meta({
      description:
        'The "alg" (algorithm) parameter identifies the algorithm intended for\nuse with the key.  The values used should either be registered in the\nIANA "JSON Web Signature and Encryption Algorithms" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.',
    })
    .exactOptional(),
  crv: z.string().exactOptional(),
  d: z.string().exactOptional(),
  dp: z.string().exactOptional(),
  dq: z.string().exactOptional(),
  e: z.string().exactOptional(),
  k: z.string().exactOptional(),
  kid: z
    .string()
    .meta({
      description:
        'The "kid" (key ID) parameter is used to match a specific key.  This\nis used, for instance, to choose among a set of keys within a JWK Set\nduring key rollover.  The structure of the "kid" value is\nunspecified.  When "kid" values are used within a JWK Set, different\nkeys within the JWK Set SHOULD use distinct "kid" values.  (One\nexample in which different keys might use the same "kid" value is if\nthey have different "kty" (key type) values but are considered to be\nequivalent alternatives by the application using them.)  The "kid"\nvalue is a case-sensitive string.',
    })
    .exactOptional(),
  kty: z
    .string()
    .meta({
      description:
        'The "kty" (key type) parameter identifies the cryptographic algorithm\nfamily used with the key, such as "RSA" or "EC". "kty" values should\neither be registered in the IANA "JSON Web Key Types" registry\nestablished by [JWA] or be a value that contains a Collision-\nResistant Name.  The "kty" value is a case-sensitive string.',
    })
    .exactOptional(),
  n: z.string().exactOptional(),
  p: z.string().exactOptional(),
  q: z.string().exactOptional(),
  qi: z.string().exactOptional(),
  use: z
    .string()
    .meta({
      description:
        'The "use" (public key use) parameter identifies the intended use of\nthe public key. The "use" parameter is employed to indicate whether\na public key is used for encrypting data or verifying the signature\non data. Values are commonly "sig" (signature) or "enc" (encryption).',
    })
    .exactOptional(),
  x: z.string().exactOptional(),
  x5c: z
    .array(z.string())
    .meta({
      description:
        'The "x5c" (X.509 certificate chain) parameter contains a chain of one\nor more PKIX certificates [RFC5280].  The certificate chain is\nrepresented as a JSON array of certificate value strings.  Each\nstring in the array is a base64-encoded (Section 4 of [RFC4648] --\nnot base64url-encoded) DER [ITU.X690.1994] PKIX certificate value.\nThe PKIX certificate containing the key value MUST be the first\ncertificate.',
    })
    .exactOptional(),
  y: z.string().exactOptional(),
})

export type JsonWebKey = z.infer<typeof JsonWebKeySchema>

export const JsonWebKeySetSchema = z.object({
  keys: z
    .array(JsonWebKeySchema)
    .meta({
      description:
        'The value of the "keys" parameter is an array of JWK values.  By\ndefault, the order of the JWK values within the array does not imply\nan order of preference among them, although applications of JWK Sets\ncan choose to assign a meaning to the order for their purposes, if\ndesired.',
    })
    .exactOptional(),
})

export type JsonWebKeySet = z.infer<typeof JsonWebKeySetSchema>

export const RuleHandlerSchema = z.object({
  config: z
    .any()
    .meta({
      description:
        "Config contains the configuration for the handler. Please read the user\nguide for a complete list of each handler's available settings.",
    })
    .exactOptional(),
  handler: z
    .string()
    .meta({
      description:
        'Handler identifies the implementation which will be used to handle this specific request. Please read the user\nguide for a complete list of available handlers.',
    })
    .exactOptional(),
})

export type RuleHandler = z.infer<typeof RuleHandlerSchema>

export const RuleMatchSchema = z.object({
  methods: z
    .array(z.string())
    .meta({
      description:
        'An array of HTTP methods (e.g. GET, POST, PUT, DELETE, ...). When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the HTTP method of the incoming\nrequest with the HTTP methods of each rules. If a match is found, the rule is considered a partial match.\nIf the matchesUrl field is satisfied as well, the rule is considered a full match.',
    })
    .exactOptional(),
  url: z
    .string()
    .meta({
      description:
        'This field represents the URL pattern this rule matches. When ORY Oathkeeper searches for rules\nto decide what to do with an incoming request to the proxy server, it compares the full request URL\n(e.g. https://mydomain.com/api/resource) without query parameters of the incoming\nrequest with this field. If a match is found, the rule is considered a partial match.\nIf the matchesMethods field is satisfied as well, the rule is considered a full match.\n\nYou can use regular expressions in this field to match more than one url. Regular expressions are encapsulated in\nbrackets < and >. The following example matches all paths of the domain `mydomain.com`: `https://mydomain.com/<.*>`.',
    })
    .exactOptional(),
})

export type RuleMatch = z.infer<typeof RuleMatchSchema>

export const RuleSchema = z.object({
  authenticators: z
    .array(RuleHandlerSchema)
    .meta({
      description:
        'Authenticators is a list of authentication handlers that will try and authenticate the provided credentials.\nAuthenticators are checked iteratively from index 0 to n and if the first authenticator to return a positive\nresult will be the one used.\n\nIf you want the rule to first check a specific authenticator  before "falling back" to others, have that authenticator\nas the first item in the array.',
    })
    .exactOptional(),
  authorizer: RuleHandlerSchema.exactOptional(),
  description: z
    .string()
    .meta({ description: 'Description is a human readable description of this rule.' })
    .exactOptional(),
  id: z
    .string()
    .meta({
      description:
        'ID is the unique id of the rule. It can be at most 190 characters long, but the layout of the ID is up to you.\nYou will need this ID later on to update or delete the rule.',
    })
    .exactOptional(),
  match: RuleMatchSchema.exactOptional(),
  mutators: z
    .array(RuleHandlerSchema)
    .meta({
      description:
        'Mutators is a list of mutation handlers that transform the HTTP request. A common use case is generating a new set\nof credentials (e.g. JWT) which then will be forwarded to the upstream server.\n\nMutations are performed iteratively from index 0 to n and should all succeed in order for the HTTP request to be forwarded.',
    })
    .exactOptional(),
  upstream: UpstreamSchema.exactOptional(),
})

export type Rule = z.infer<typeof RuleSchema>

export const UnexpectedErrorSchema = z.string()

export type UnexpectedError = z.infer<typeof UnexpectedErrorSchema>

export const VersionSchema = z.object({
  version: z.string().meta({ description: "Version is the service's version." }).exactOptional(),
})

export type Version = z.infer<typeof VersionSchema>

export const EmptyResponseResponse = { description: 'An empty response' }
export const RuleResponse = {
  content: { 'application/json': { schema: RuleSchema } },
  description: 'A rule',
}
export const RulesResponse = {
  content: { 'application/json': { schema: z.array(RuleSchema) } },
  description: 'A list of rules',
}

export const getWellKnownJwksJsonHandler = defineHandler({ response: JsonWebKeySetSchema })

export const getDecisionsHandler = defineHandler({})

export const getHealthAliveHandler = defineHandler({
  response: z.object({ status: z.string().meta({ description: 'Always "ok".' }) }),
})

export const getHealthReadyHandler = defineHandler({
  response: z.object({ status: z.string().meta({ description: 'Always "ok".' }) }),
})

export const getRulesHandler = defineHandler({
  query: z.object({
    limit: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    offset: z.coerce.bigint().pipe(z.int64()).exactOptional(),
  }),
  response: z.array(RuleSchema),
})

export const getRulesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  response: RuleSchema,
})

export const getVersionHandler = defineHandler({
  response: z.object({
    version: z.string().meta({ description: 'The version of Ory Oathkeeper.' }),
  }),
})
