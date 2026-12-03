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

export const AccountNameSchema = Type.String({
  ref: 'AccountName',
  minLength: 1,
  description: 'Conjur account name',
  examples: ['default'],
})

export type AccountName = Static<typeof AccountNameSchema>

export const CountSchema = Type.Boolean({
  ref: 'Count',
  description: 'Return only the count of results',
  examples: [true],
})

export type Count = Static<typeof CountSchema>

export const KindSchema = Type.String({ ref: 'Kind', minLength: 1, examples: ['variable'] })

export type Kind = Static<typeof KindSchema>

export const LimitSchema = Type.Integer({
  ref: 'Limit',
  description: 'Return no more than this number of results',
  examples: [10],
})

export type Limit = Static<typeof LimitSchema>

export const OffsetSchema = Type.Integer({
  ref: 'Offset',
  description: 'Skips this many items before returning the rest',
  examples: [20],
})

export type Offset = Static<typeof OffsetSchema>

export const ResourceIDSchema = Type.String({
  ref: 'ResourceID',
  minLength: 1,
  description:
    'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  examples: ['prod%2Faws%2Fdb-password'],
})

export type ResourceID = Static<typeof ResourceIDSchema>

export const ResourceVersionSchema = Type.Integer({
  ref: 'ResourceVersion',
  description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
  examples: [1],
})

export type ResourceVersion = Static<typeof ResourceVersionSchema>

export const RoleTypeSchema = Type.String({
  ref: 'RoleType',
  minLength: 1,
  description:
    '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
})

export type RoleType = Static<typeof RoleTypeSchema>

export const RequestIDParamsSchema = resolver(
  toStandardSchemaV1(Type.String({ pattern: '^[a-zA-Z\\d-]{1,255}$' })),
)
export const ServiceIDParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
