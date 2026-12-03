import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const AccountNameSchema = z
  .string()
  .min(1)
  .meta({ description: 'Conjur account name', examples: ['default'] })
  .meta({ ref: 'AccountName' })

export type AccountName = z.infer<typeof AccountNameSchema>

export const CountSchema = z
  .boolean()
  .meta({ description: 'Return only the count of results', examples: [true] })
  .meta({ ref: 'Count' })

export type Count = z.infer<typeof CountSchema>

export const KindSchema = z
  .string()
  .min(1)
  .meta({ examples: ['variable'] })
  .meta({ ref: 'Kind' })

export type Kind = z.infer<typeof KindSchema>

export const LimitSchema = z
  .int()
  .meta({ description: 'Return no more than this number of results', examples: [10] })
  .meta({ ref: 'Limit' })

export type Limit = z.infer<typeof LimitSchema>

export const OffsetSchema = z
  .int()
  .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
  .meta({ ref: 'Offset' })

export type Offset = z.infer<typeof OffsetSchema>

export const ResourceIDSchema = z
  .string()
  .min(1)
  .meta({
    description:
      'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    examples: ['prod%2Faws%2Fdb-password'],
  })
  .meta({ ref: 'ResourceID' })

export type ResourceID = z.infer<typeof ResourceIDSchema>

export const ResourceVersionSchema = z
  .int()
  .meta({
    description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
    examples: [1],
  })
  .meta({ ref: 'ResourceVersion' })

export type ResourceVersion = z.infer<typeof ResourceVersionSchema>

export const RoleTypeSchema = z
  .string()
  .min(1)
  .meta({
    description:
      '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  })
  .meta({ ref: 'RoleType' })

export type RoleType = z.infer<typeof RoleTypeSchema>

export const RequestIDParamsSchema = resolver(z.string().regex(/^[a-zA-Z\d-]{1,255}$/))
export const ServiceIDParamsSchema = resolver(z.string())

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
