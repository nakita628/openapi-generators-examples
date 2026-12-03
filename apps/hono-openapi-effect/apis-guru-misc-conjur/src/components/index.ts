import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const AccountNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)
  .annotate({ description: 'Conjur account name', jsonSchemaExamples: ['default'] })
  .annotate({ identifier: 'AccountName' })

export type AccountName = Schema.Schema.Type<typeof AccountNameSchema>

export const CountSchema = Schema.Boolean.annotate({
  description: 'Return only the count of results',
  jsonSchemaExamples: [true],
}).annotate({ identifier: 'Count' })

export type Count = Schema.Schema.Type<typeof CountSchema>

export const KindSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)
  .annotate({ jsonSchemaExamples: ['variable'] })
  .annotate({ identifier: 'Kind' })

export type Kind = Schema.Schema.Type<typeof KindSchema>

export const LimitSchema = Schema.Number.check(Schema.isInt())
  .annotate({ description: 'Return no more than this number of results', jsonSchemaExamples: [10] })
  .annotate({ identifier: 'Limit' })

export type Limit = Schema.Schema.Type<typeof LimitSchema>

export const OffsetSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description: 'Skips this many items before returning the rest',
    jsonSchemaExamples: [20],
  })
  .annotate({ identifier: 'Offset' })

export type Offset = Schema.Schema.Type<typeof OffsetSchema>

export const ResourceIDSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)
  .annotate({
    description:
      'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    jsonSchemaExamples: ['prod%2Faws%2Fdb-password'],
  })
  .annotate({ identifier: 'ResourceID' })

export type ResourceID = Schema.Schema.Type<typeof ResourceIDSchema>

export const ResourceVersionSchema = Schema.Number.check(Schema.isInt())
  .annotate({
    description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
    jsonSchemaExamples: [1],
  })
  .annotate({ identifier: 'ResourceVersion' })

export type ResourceVersion = Schema.Schema.Type<typeof ResourceVersionSchema>

export const RoleTypeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
)
  .annotate({
    description:
      '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  })
  .annotate({ identifier: 'RoleType' })

export type RoleType = Schema.Schema.Type<typeof RoleTypeSchema>

export const RequestIDParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/))),
)
export const ServiceIDParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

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
