import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountNameSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('Conjur account name')

export type AccountName = typeof AccountNameSchema.infer

export const CountSchema = type('boolean').describe('Return only the count of results')

export type Count = typeof CountSchema.infer

export const KindSchema = type('string').narrow(
  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
)

export type Kind = typeof KindSchema.infer

export const LimitSchema = type('number.integer').describe(
  'Return no more than this number of results',
)

export type Limit = typeof LimitSchema.infer

export const OffsetSchema = type('number.integer').describe(
  'Skips this many items before returning the rest',
)

export type Offset = typeof OffsetSchema.infer

export const ResourceIDSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  )

export type ResourceID = typeof ResourceIDSchema.infer

export const ResourceVersionSchema = type('number.integer').describe(
  'Version of the resource (Conjur keeps the last 20 versions of a secret)',
)

export type ResourceVersion = typeof ResourceVersionSchema.infer

export const RoleTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe(
    '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  )

export type RoleType = typeof RoleTypeSchema.infer

export const RequestIDParamsSchema = type('string').and(/^[a-zA-Z\d-]{1,255}$/)
export const ServiceIDParamsSchema = type('string')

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

export const getAuthenticatorsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  response: {
    '~standard': type({
      'configured?': type('string[]').describe(
        'The authenticators configured on the Conjur server',
      ),
      'enabled?': type('string[]').describe('The authenticators enabled on the Conjur server'),
      'installed?': type('string[]').describe('The authenticators installed on the Conjur server'),
    })['~standard'],
  },
})

export const postAuthnAzureServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: {
    '~standard': type({
      service_id: 'string',
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept-encoding?': "'application/json' | 'base64'",
    })['~standard'],
  },
  form: {
    '~standard': type({ 'jwt?': 'string' }).describe('Azure instance identity token')['~standard'],
  },
})

export const postAuthnGcpAccountAuthenticateHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept-encoding?': "'base64'",
    })['~standard'],
  },
  form: {
    '~standard': type({ 'jwt?': 'string' }).describe('Google Cloud instance identity token')[
      '~standard'
    ],
  },
})

export const getAuthnGcpAccountStatusHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const postAuthnIamServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: {
    '~standard': type({
      service_id: 'string',
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept-encoding?': "'application/json' | 'base64'",
    })['~standard'],
  },
})

export const postAuthnJwtServiceIdAccountAuthenticateHandler = defineHandler({
  param: { '~standard': type({ account: AccountNameSchema, service_id: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  form: { '~standard': type({ 'jwt?': 'string' })['~standard'] },
})

export const postAuthnJwtServiceIdAccountIdAuthenticateHandler = defineHandler({
  param: {
    '~standard': type({
      account: AccountNameSchema,
      id: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Represents the user/host identity'),
      service_id: 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  form: {
    '~standard':
      Paths1authnJwt1ServiceId1Account1authenticatePostRequestBodyContentApplication1xWwwFormUrlencodedSchema[
        '~standard'
      ],
  },
})

export const postAuthnK8sServiceIdInjectClientCertHandler = defineHandler({
  param: { '~standard': type({ service_id: 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'host-id-prefix?': 'string',
    })['~standard'],
  },
})

export const postAuthnK8sServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: {
    '~standard': type({
      service_id: 'string',
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept-encoding?': "'application/json' | 'base64'",
    })['~standard'],
  },
})

export const getAuthnLdapServiceIdAccountLoginHandler = defineHandler({
  param: { '~standard': type({ service_id: 'string', account: AccountNameSchema })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const postAuthnLdapServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: {
    '~standard': type({
      service_id: 'string',
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept-encoding?': "'application/json' | 'base64'",
    })['~standard'],
  },
})

export const postAuthnOidcServiceIdAccountAuthenticateHandler = defineHandler({
  param: { '~standard': type({ service_id: 'string', account: AccountNameSchema })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  form: {
    '~standard': type({ 'id_token?': 'string' }).describe('OpenID Connect ID token')['~standard'],
  },
})

export const putAuthnAccountApiKeyHandler = defineHandler({
  param: { '~standard': type({ account: AccountNameSchema })['~standard'] },
  query: { '~standard': type({ 'role?': RoleTypeSchema })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const getAuthnAccountLoginHandler = defineHandler({
  param: { '~standard': type({ account: AccountNameSchema })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const putAuthnAccountPasswordHandler = defineHandler({
  param: { '~standard': type({ account: AccountNameSchema })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const postAuthnAccountLoginAuthenticateHandler = defineHandler({
  param: {
    '~standard': type({
      account: AccountNameSchema,
      login: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept-encoding?': "'application/json' | 'base64'",
    })['~standard'],
  },
})

export const postCaAccountServiceIdSignHandler = defineHandler({
  param: {
    '~standard': type({
      account: AccountNameSchema,
      service_id: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
    })['~standard'],
  },
  form: { '~standard': type({ csr: 'string', ttl: 'string' })['~standard'] },
  response: { '~standard': type({ 'certificate?': 'string' })['~standard'] },
})

export const getHealthHandler = defineHandler({ response: { '~standard': type({})['~standard'] } })

export const postHostFactoriesHostsHandler = defineHandler({
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  form: {
    '~standard': type({
      'annotations?': type({}).describe('Annotations to apply to the new host'),
      id: type('string').describe(
        'Identifier of the host to be created. It will be created within the account of the host factory.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      annotations: 'string[]',
      api_key: 'string',
      created_at: 'string',
      id: 'string',
      owner: 'string',
      permissions: 'string[]',
    }).describe('Contains information about a created host')['~standard'],
  },
})

export const postHostFactoryTokensHandler = defineHandler({
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  form: {
    '~standard': type({
      'cidr?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]')
        .describe('Number of host tokens to create'),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of host tokens to create'),
      expiration: type('string').describe(
        '`ISO 8601 datetime` denoting a requested expiration time.',
      ),
      host_factory: type('string').describe('Fully qualified host factory ID'),
    })['~standard'],
  },
  response: {
    '~standard': type(type({ cidr: 'string[]', expiration: 'string', token: 'string' })).array()[
      '~standard'
    ],
  },
})

export const deleteHostFactoryTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const getInfoHandler = defineHandler({
  response: {
    '~standard': type({
      'authenticators?': type({
        'configured?': 'string[]',
        'enabled?': 'string[]',
        'installed?': 'string[]',
      }),
      'configuration?': type({}),
      'container?': 'string',
      'release?': 'string',
      'role?': 'string',
      'services?': type({}),
      'version?': 'string',
    })['~standard'],
  },
})

export const putPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: {
    '~standard': type({ account: AccountNameSchema, identifier: ResourceIDSchema })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  response: {
    '~standard': type({ 'created_roles?': type({}), 'version?': 'number' })['~standard'],
  },
})

export const postPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: {
    '~standard': type({ account: AccountNameSchema, identifier: ResourceIDSchema })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const patchPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: {
    '~standard': type({ account: AccountNameSchema, identifier: ResourceIDSchema })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const getPublicKeysAccountKindIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const getRemoteHealthRemoteHandler = defineHandler({
  param: { '~standard': type({ remote: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getResourcesHandler = defineHandler({
  query: {
    '~standard': type({
      'account?': AccountNameSchema,
      'kind?': KindSchema,
      'search?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Only returns results that contain this string value'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Skips this many items before returning the rest'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Return no more than this number of results'),
      'count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Return only the count of results'),
      'role?': RoleTypeSchema,
      'acting_as?': RoleTypeSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        'annotations?': 'string[]',
        'created_at?': 'string',
        'id?': 'string',
        'owner?': 'string',
        'permissions?': type(
          type({ 'policy?': 'string', 'privilege?': 'string', 'role?': 'string' }),
        ).array(),
        'policy?': 'string',
        'policy_versions?': type(
          type({
            'client_ip?': 'string',
            'created_at?': 'string',
            'finished_at?': 'string',
            'id?': 'string',
            'policy_sha256?': 'string',
            'policy_text?': 'string',
            'role?': 'string',
            'version?': 'number',
          }),
        ).array(),
        'restricted_to?': 'string[]',
        'secrets?': type(type({ 'expires_at?': 'string', 'version?': 'number' })).array(),
      }),
    ).array()['~standard'],
  },
})

export const getResourcesAccountHandler = defineHandler({
  param: { '~standard': type({ account: AccountNameSchema })['~standard'] },
  query: {
    '~standard': type({
      'kind?': KindSchema,
      'search?': Paths1resourcesGetParameters2Schema,
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Skips this many items before returning the rest'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Return no more than this number of results'),
      'count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Return only the count of results'),
      'role?': RoleTypeSchema,
      'acting_as?': RoleTypeSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const getResourcesAccountKindHandler = defineHandler({
  param: { '~standard': type({ account: AccountNameSchema, kind: KindSchema })['~standard'] },
  query: {
    '~standard': type({
      'search?': Paths1resourcesGetParameters2Schema,
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Skips this many items before returning the rest'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Return no more than this number of results'),
      'count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Return only the count of results'),
      'role?': RoleTypeSchema,
      'acting_as?': RoleTypeSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const getResourcesAccountKindIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'permitted_roles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'privilege?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .describe('Denotes a type of permission allowed on a resource'),
      'check?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Checks whether a role has a privilege on a resource.'),
      'role?': RoleTypeSchema,
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  response: {
    '~standard': Paths1resourcesGetResponses200ContentApplication1jsonSchemaItems['~standard'],
  },
})

export const getRolesAccountKindIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'all?': 'string',
      'memberships?': 'string',
      'members?': 'string',
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Skips this many items before returning the rest'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Return no more than this number of results'),
      'count?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Return only the count of results'),
      'search?': type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'graph?': 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const postRolesAccountKindIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
    })['~standard'],
  },
  query: { '~standard': type({ members: 'string', member: RoleTypeSchema })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const deleteRolesAccountKindIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
    })['~standard'],
  },
  query: { '~standard': type({ members: 'string', member: RoleTypeSchema })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const getSecretsHandler = defineHandler({
  query: {
    '~standard': type({
      variable_ids: type('string').describe(
        'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
      ),
    })['~standard'],
  },
  header: {
    '~standard': type({
      'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/),
      'accept-encoding?': "'base64'",
    })['~standard'],
  },
  response: { '~standard': type({})['~standard'] },
})

export const getSecretsAccountKindIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'version?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Version of the resource (Conjur keeps the last 20 versions of a secret)'),
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const postSecretsAccountKindIdentifierHandler = defineHandler({
  param: {
    '~standard': type({
      account: AccountNameSchema,
      kind: KindSchema,
      identifier: ResourceIDSchema,
    })['~standard'],
  },
  query: { '~standard': type({ 'expirations?': 'string' })['~standard'] },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
})

export const getWhoamiHandler = defineHandler({
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  response: {
    '~standard': type({
      'account?': type('string').describe(
        'The account attribute of the client provided access token.',
      ),
      'client_ip?': type('string').describe(
        'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
      ),
      'token_issued_at?': type('string').describe(
        'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
      ),
      'user_agent?': type('string').describe('The incoming request HTTP user agent header.'),
      'username?': type('string').describe('The username attribute of the provided access token.'),
    }).describe('Information about the client making a request')['~standard'],
  },
})

export const patchAuthenticatorAccountHandler = defineHandler({
  param: {
    '~standard': type({
      authenticator:
        "'authn-iam' | 'authn-oidc' | 'authn-ldap' | 'authn-k8s' | 'authn-gcp' | 'authn-azure' | 'authn-jwt'",
      account: 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  form: {
    '~standard': type({
      'enabled?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const patchAuthenticatorServiceIdAccountHandler = defineHandler({
  param: {
    '~standard': type({
      authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
      service_id: 'string',
      account: 'string',
    })['~standard'],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  form: {
    '~standard':
      Paths1Authenticator1AccountPatchRequestBodyContentApplication1xWwwFormUrlencodedSchema[
        '~standard'
      ],
  },
})

export const getAuthenticatorServiceIdAccountStatusHandler = defineHandler({
  param: {
    '~standard': type({ authenticator: 'string', service_id: 'string', account: 'string' })[
      '~standard'
    ],
  },
  header: {
    '~standard': type({ 'x-request-id?': type('string').and(/^[a-zA-Z\d-]{1,255}$/) })['~standard'],
  },
  response: {
    '~standard': type({
      'error?': type('string').describe('The error message if there was an error'),
      status: type('string').describe("The status of the endpoint, 'error' if there was an error"),
    })['~standard'],
  },
})
