import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AccountNameSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description('Conjur account name'),
    v.metadata({ examples: ['default'] }),
  ),
  v.metadata({ ref: 'AccountName' }),
)

export type AccountName = v.InferOutput<typeof AccountNameSchema>

export const CountSchema = v.pipe(
  v.pipe(
    v.boolean(),
    v.description('Return only the count of results'),
    v.metadata({ examples: [true] }),
  ),
  v.metadata({ ref: 'Count' }),
)

export type Count = v.InferOutput<typeof CountSchema>

export const KindSchema = v.pipe(
  v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['variable'] })),
  v.metadata({ ref: 'Kind' }),
)

export type Kind = v.InferOutput<typeof KindSchema>

export const LimitSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Return no more than this number of results'),
    v.metadata({ examples: [10] }),
  ),
  v.metadata({ ref: 'Limit' }),
)

export type Limit = v.InferOutput<typeof LimitSchema>

export const OffsetSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Skips this many items before returning the rest'),
    v.metadata({ examples: [20] }),
  ),
  v.metadata({ ref: 'Offset' }),
)

export type Offset = v.InferOutput<typeof OffsetSchema>

export const ResourceIDSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    ),
    v.metadata({ examples: ['prod%2Faws%2Fdb-password'] }),
  ),
  v.metadata({ ref: 'ResourceID' }),
)

export type ResourceID = v.InferOutput<typeof ResourceIDSchema>

export const ResourceVersionSchema = v.pipe(
  v.pipe(
    v.pipe(v.number(), v.integer()),
    v.description('Version of the resource (Conjur keeps the last 20 versions of a secret)'),
    v.metadata({ examples: [1] }),
  ),
  v.metadata({ ref: 'ResourceVersion' }),
)

export type ResourceVersion = v.InferOutput<typeof ResourceVersionSchema>

export const RoleTypeSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.minCodePoints(1)),
    v.description(
      '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    ),
  ),
  v.metadata({ ref: 'RoleType' }),
)

export type RoleType = v.InferOutput<typeof RoleTypeSchema>

export const RequestIDParamsSchema = resolver(v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)))
export const ServiceIDParamsSchema = resolver(v.string())

export const BasicAuthSecurityScheme = {
  description:
    'Basic authentication with Conjur username and password (users only)\nor API key (hosts and users).\n',
  scheme: 'basic',
  type: 'http',
}
export const ConjurAuthSecurityScheme = {
  description: 'Conjur access token in `Token token=<base64_encoded_token>` format.',
  in: 'header',
  name: 'Authorization',
  type: 'apiKey',
}
export const ConjurKubernetesMutualTlsSecurityScheme = {
  description:
    'Conjur Kubernetes authenticator mutual TLS authentication.\nTo authenticate using this method, you must provide a trusted client\ncertificate\n',
  scheme: 'mutual',
  type: 'http',
}

export const BadRequestResponse = {
  description: 'The server cannot process the request due to malformed request syntax',
}
export const BusyResponse = {
  description: 'Similar operation already in progress, retry after a delay',
}
export const InadequatePrivilegesResponse = {
  description: 'The authenticated user lacks the necessary privileges',
}
export const InternalServerErrorResponse = {
  description: 'Malfromed request, rejected by the server',
}
export const ResourceNotFoundResponse = {
  description:
    'The requested resource does not exist, the authenticated user lacks the required privileges to enumerate this resource, or its value has not been set',
}
export const ResourcesNotFoundResponse = {
  description: 'At least one resource was unable to be found',
}
export const UnauthorizedErrorResponse = {
  description: 'Authentication information is missing or invalid',
}
export const UnprocessableEntityResponse = {
  description: 'A request parameter was either missing or invalid.',
}
