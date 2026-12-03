import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AccountNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('Conjur account name')
  .configure({ ref: 'AccountName' })

export type AccountName = typeof AccountNameSchema.infer

export const CountSchema = type('boolean')
  .describe('Return only the count of results')
  .configure({ ref: 'Count' })

export type Count = typeof CountSchema.infer

export const KindSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .configure({ ref: 'Kind' })

export type Kind = typeof KindSchema.infer

export const LimitSchema = type('number.integer')
  .describe('Return no more than this number of results')
  .configure({ ref: 'Limit' })

export type Limit = typeof LimitSchema.infer

export const OffsetSchema = type('number.integer')
  .describe('Skips this many items before returning the rest')
  .configure({ ref: 'Offset' })

export type Offset = typeof OffsetSchema.infer

export const ResourceIDSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  )
  .configure({ ref: 'ResourceID' })

export type ResourceID = typeof ResourceIDSchema.infer

export const ResourceVersionSchema = type('number.integer')
  .describe('Version of the resource (Conjur keeps the last 20 versions of a secret)')
  .configure({ ref: 'ResourceVersion' })

export type ResourceVersion = typeof ResourceVersionSchema.infer

export const RoleTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  )
  .configure({ ref: 'RoleType' })

export type RoleType = typeof RoleTypeSchema.infer

export const RequestIDParamsSchema = resolver(type('string').and(/^[a-zA-Z\d-]{1,255}$/))
export const ServiceIDParamsSchema = resolver(type('string'))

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
