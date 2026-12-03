import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountNameSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description('Conjur account name'),
  v.metadata({ examples: ['default'] }),
)

export type AccountName = v.InferOutput<typeof AccountNameSchema>

export const CountSchema = v.pipe(
  v.boolean(),
  v.description('Return only the count of results'),
  v.metadata({ examples: [true] }),
)

export type Count = v.InferOutput<typeof CountSchema>

export const KindSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.metadata({ examples: ['variable'] }),
)

export type Kind = v.InferOutput<typeof KindSchema>

export const LimitSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Return no more than this number of results'),
  v.metadata({ examples: [10] }),
)

export type Limit = v.InferOutput<typeof LimitSchema>

export const OffsetSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Skips this many items before returning the rest'),
  v.metadata({ examples: [20] }),
)

export type Offset = v.InferOutput<typeof OffsetSchema>

export const ResourceIDSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description(
    'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  ),
  v.metadata({ examples: ['prod%2Faws%2Fdb-password'] }),
)

export type ResourceID = v.InferOutput<typeof ResourceIDSchema>

export const ResourceVersionSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Version of the resource (Conjur keeps the last 20 versions of a secret)'),
  v.metadata({ examples: [1] }),
)

export type ResourceVersion = v.InferOutput<typeof ResourceVersionSchema>

export const RoleTypeSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description(
    '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  ),
)

export type RoleType = v.InferOutput<typeof RoleTypeSchema>

export const RequestIDParamsSchema = v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/))
export const ServiceIDParamsSchema = v.string()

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
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  response: v.partial(
    v.object({
      configured: v.pipe(
        v.array(v.string()),
        v.description('The authenticators configured on the Conjur server'),
        v.metadata({ examples: [['authn']] }),
      ),
      enabled: v.pipe(
        v.array(v.string()),
        v.description('The authenticators enabled on the Conjur server'),
        v.metadata({ examples: [['authn']] }),
      ),
      installed: v.pipe(
        v.array(v.string()),
        v.description('The authenticators installed on the Conjur server'),
        v.metadata({ examples: [['authn']] }),
      ),
    }),
  ),
})

export const postAuthnAzureServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: v.object({
    service_id: v.string(),
    account: AccountNameSchema,
    login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
  }),
  header: v.object({
    'x-request-id': v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/))),
    'accept-encoding': v.optional(v.picklist(['application/json', 'base64']), 'application/json'),
  }),
  form: v.pipe(
    v.partial(v.object({ jwt: v.string() })),
    v.description('Azure instance identity token'),
    v.metadata({ examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] }),
  ),
})

export const postAuthnGcpAccountAuthenticateHandler = defineHandler({
  param: v.object({ account: v.string() }),
  header: v.partial(
    v.object({
      'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)),
      'accept-encoding': v.literal('base64'),
    }),
  ),
  form: v.pipe(
    v.partial(v.object({ jwt: v.string() })),
    v.description('Google Cloud instance identity token'),
    v.metadata({ examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] }),
  ),
})

export const getAuthnGcpAccountStatusHandler = defineHandler({
  param: v.object({ account: v.string() }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const postAuthnIamServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: v.object({
    service_id: v.string(),
    account: AccountNameSchema,
    login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
  }),
  header: v.object({
    'x-request-id': v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/))),
    'accept-encoding': v.optional(v.picklist(['application/json', 'base64']), 'application/json'),
  }),
})

export const postAuthnJwtServiceIdAccountAuthenticateHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, service_id: v.string() }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  form: v.pipe(
    v.partial(v.object({ jwt: v.string() })),
    v.metadata({ examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] }),
  ),
})

export const postAuthnJwtServiceIdAccountIdAuthenticateHandler = defineHandler({
  param: v.object({
    account: AccountNameSchema,
    id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.description('Represents the user/host identity'),
      v.metadata({ examples: ['SomeUserID'] }),
    ),
    service_id: v.string(),
  }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  form: Paths1authnJwt1ServiceId1Account1authenticatePostRequestBodyContentApplication1xWwwFormUrlencodedSchema,
})

export const postAuthnK8sServiceIdInjectClientCertHandler = defineHandler({
  param: v.object({ service_id: v.string() }),
  header: v.partial(
    v.object({
      'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)),
      'host-id-prefix': v.string(),
    }),
  ),
})

export const postAuthnK8sServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: v.object({
    service_id: v.string(),
    account: AccountNameSchema,
    login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
  }),
  header: v.object({
    'x-request-id': v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/))),
    'accept-encoding': v.optional(v.picklist(['application/json', 'base64']), 'application/json'),
  }),
})

export const getAuthnLdapServiceIdAccountLoginHandler = defineHandler({
  param: v.object({ service_id: v.string(), account: AccountNameSchema }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const postAuthnLdapServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: v.object({
    service_id: v.string(),
    account: AccountNameSchema,
    login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
  }),
  header: v.object({
    'x-request-id': v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/))),
    'accept-encoding': v.optional(v.picklist(['application/json', 'base64']), 'application/json'),
  }),
})

export const postAuthnOidcServiceIdAccountAuthenticateHandler = defineHandler({
  param: v.object({ service_id: v.string(), account: AccountNameSchema }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  form: v.pipe(
    v.partial(v.object({ id_token: v.string() })),
    v.description('OpenID Connect ID token'),
    v.metadata({ examples: [{ id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] }),
  ),
})

export const putAuthnAccountApiKeyHandler = defineHandler({
  param: v.object({ account: AccountNameSchema }),
  query: v.partial(v.object({ role: RoleTypeSchema })),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const getAuthnAccountLoginHandler = defineHandler({
  param: v.object({ account: AccountNameSchema }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const putAuthnAccountPasswordHandler = defineHandler({
  param: v.object({ account: AccountNameSchema }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const postAuthnAccountLoginAuthenticateHandler = defineHandler({
  param: v.object({
    account: AccountNameSchema,
    login: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['admin'] })),
  }),
  header: v.object({
    'x-request-id': v.optional(v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/))),
    'accept-encoding': v.optional(v.picklist(['application/json', 'base64']), 'application/json'),
  }),
})

export const postCaAccountServiceIdSignHandler = defineHandler({
  param: v.object({
    account: AccountNameSchema,
    service_id: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1)),
      v.metadata({ examples: ['ca-service'] }),
    ),
  }),
  header: v.partial(
    v.object({
      'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)),
      accept: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.metadata({ examples: ['application/x-pem-file'] }),
      ),
    }),
  ),
  form: v.object({ csr: v.string(), ttl: v.string() }),
  response: v.partial(v.object({ certificate: v.string() })),
})

export const getHealthHandler = defineHandler({ response: v.object({}) })

export const postHostFactoriesHostsHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  form: v.pipe(
    v.object({
      annotations: v.optional(
        v.pipe(
          v.object({}),
          v.description('Annotations to apply to the new host'),
          v.metadata({ examples: [{ description: 'new db host', puppet: 'true' }] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description(
          'Identifier of the host to be created. It will be created within the account of the host factory.',
        ),
        v.metadata({ examples: ['my-new-host'] }),
      ),
    }),
    v.metadata({ examples: [{ id: 'new-host' }] }),
  ),
  response: v.pipe(
    v.object({
      annotations: v.array(v.string()),
      api_key: v.string(),
      created_at: v.string(),
      id: v.string(),
      owner: v.string(),
      permissions: v.array(v.string()),
    }),
    v.description('Contains information about a created host'),
    v.metadata({
      examples: [
        {
          annotations: [],
          api_key: 'rq5bk73nwjnm52zdj87993ezmvx3m75k3whwxszekvmnwdqek0r',
          created_at: '2017-08-07T22:30:00.145+00:00',
          id: 'myorg:host:brand-new-host',
          owner: 'myorg:host_factory:hf-db',
          permissions: [],
        },
      ],
    }),
  ),
})

export const postHostFactoryTokensHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  form: v.pipe(
    v.object({
      cidr: v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.description('Number of host tokens to create'),
          v.metadata({ examples: [['127.0.0.1/32']] }),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.description('Number of host tokens to create'),
          v.metadata({ examples: [2] }),
        ),
      ),
      expiration: v.pipe(
        v.string(),
        v.description('`ISO 8601 datetime` denoting a requested expiration time.'),
        v.metadata({ examples: ['2017-08-04T22:27:20+00:00'] }),
      ),
      host_factory: v.pipe(
        v.string(),
        v.description('Fully qualified host factory ID'),
        v.metadata({ examples: ['myorg:host_factory:hf-db'] }),
      ),
    }),
    v.metadata({
      examples: [
        { expiration: '2017-08-04T22:27:20+00:00', host_factory: 'myorg:hosty_factory:hf-db' },
      ],
    }),
  ),
  response: v.pipe(
    v.array(v.object({ cidr: v.array(v.string()), expiration: v.string(), token: v.string() })),
    v.metadata({
      examples: [
        [
          {
            cidr: ['127.0.0.1/32', '127.0.0.2/32'],
            expiration: '2017-08-04T22:27:20+00:00',
            token: '281s2ag1g8s7gd2ezf6td3d619b52t9gaak3w8rj0p38124n384sq7x',
          },
          {
            cidr: ['127.0.0.1/32', '127.0.0.2/32'],
            expiration: '2017-08-04T22:27:20+00:00',
            token: '2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4',
          },
        ],
      ],
    }),
  ),
})

export const deleteHostFactoryTokensTokenHandler = defineHandler({
  param: v.object({
    token: v.pipe(
      v.string(),
      v.metadata({ examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'] }),
    ),
  }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const getInfoHandler = defineHandler({
  response: v.partial(
    v.object({
      authenticators: v.partial(
        v.object({
          configured: v.array(v.string()),
          enabled: v.array(v.string()),
          installed: v.array(v.string()),
        }),
      ),
      configuration: v.object({}),
      container: v.string(),
      release: v.string(),
      role: v.string(),
      services: v.object({}),
      version: v.string(),
    }),
  ),
})

export const putPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, identifier: ResourceIDSchema }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  response: v.pipe(
    v.partial(v.object({ created_roles: v.object({}), version: v.number() })),
    v.metadata({
      examples: [
        {
          created_roles: {
            'myorg:host:database/db-host': {
              api_key: '309yzpa1n5kp932waxw6d37x4hew2x8ve8w11m8xn92acfy672m929en',
              id: 'myorg:host:database/db-host',
            },
          },
          version: 1,
        },
      ],
    }),
  ),
})

export const postPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, identifier: ResourceIDSchema }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const patchPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, identifier: ResourceIDSchema }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const getPublicKeysAccountKindIdentifierHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const getRemoteHealthRemoteHandler = defineHandler({
  param: v.object({ remote: v.string() }),
  response: v.object({}),
})

export const getResourcesHandler = defineHandler({
  query: v.partial(
    v.object({
      account: AccountNameSchema,
      kind: KindSchema,
      search: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Only returns results that contain this string value'),
        v.metadata({ examples: ['password'] }),
      ),
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Skips this many items before returning the rest'),
        v.metadata({ examples: [20] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Return no more than this number of results'),
        v.metadata({ examples: [10] }),
      ),
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Return only the count of results'),
        v.metadata({ examples: [true] }),
      ),
      role: RoleTypeSchema,
      acting_as: RoleTypeSchema,
    }),
  ),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  response: v.pipe(
    v.array(
      v.pipe(
        v.partial(
          v.object({
            annotations: v.array(v.string()),
            created_at: v.string(),
            id: v.string(),
            owner: v.string(),
            permissions: v.array(
              v.partial(v.object({ policy: v.string(), privilege: v.string(), role: v.string() })),
            ),
            policy: v.string(),
            policy_versions: v.array(
              v.pipe(
                v.partial(
                  v.object({
                    client_ip: v.string(),
                    created_at: v.string(),
                    finished_at: v.string(),
                    id: v.string(),
                    policy_sha256: v.string(),
                    policy_text: v.string(),
                    role: v.string(),
                    version: v.number(),
                  }),
                ),
                v.metadata({
                  examples: [
                    {
                      client_ip: '172.19.0.6',
                      created_at: '2021-03-23T16:37:09.250+00:00',
                      finished_at: '2021-03-23T16:37:09.435+00:00',
                      id: 'dev:policy:root',
                      policy_sha256:
                        '73d7b43ab17d69d163dedfaac88ec02a9c18ed8675abe4fe5643cd33470baf86',
                      policy_text: '- !variable one/password\n- !variable testSecret\n',
                      role: 'dev:user:admin',
                      version: 15,
                    },
                  ],
                }),
              ),
            ),
            restricted_to: v.array(v.string()),
            secrets: v.array(v.partial(v.object({ expires_at: v.string(), version: v.number() }))),
          }),
        ),
        v.metadata({
          examples: [
            {
              annotations: [],
              created_at: '2021-03-23T16:37:14.455+00:00',
              id: 'dev:policy:conjur/authn-ldap/test',
              owner: 'dev:user:admin',
              permissions: [],
              policy: 'dev:policy:root',
              policy_versions: [],
            },
          ],
        }),
      ),
    ),
    v.metadata({
      examples: [
        [
          {
            annotations: [],
            created_at: '2021-03-23T16:37:14.455+00:00',
            id: 'dev:policy:conjur/authn-ldap/test',
            owner: 'dev:user:admin',
            permissions: [],
            policy: 'dev:policy:root',
            policy_versions: [],
          },
        ],
      ],
    }),
  ),
})

export const getResourcesAccountHandler = defineHandler({
  param: v.object({ account: AccountNameSchema }),
  query: v.partial(
    v.object({
      kind: KindSchema,
      search: Paths1resourcesGetParameters2Schema,
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Skips this many items before returning the rest'),
        v.metadata({ examples: [20] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Return no more than this number of results'),
        v.metadata({ examples: [10] }),
      ),
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Return only the count of results'),
        v.metadata({ examples: [true] }),
      ),
      role: RoleTypeSchema,
      acting_as: RoleTypeSchema,
    }),
  ),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const getResourcesAccountKindHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, kind: KindSchema }),
  query: v.partial(
    v.object({
      search: Paths1resourcesGetParameters2Schema,
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Skips this many items before returning the rest'),
        v.metadata({ examples: [20] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Return no more than this number of results'),
        v.metadata({ examples: [10] }),
      ),
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Return only the count of results'),
        v.metadata({ examples: [true] }),
      ),
      role: RoleTypeSchema,
      acting_as: RoleTypeSchema,
    }),
  ),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const getResourcesAccountKindIdentifierHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: v.partial(
    v.object({
      permitted_roles: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.metadata({ examples: [true] }),
      ),
      privilege: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1)),
        v.description('Denotes a type of permission allowed on a resource'),
        v.metadata({ examples: ['execute'] }),
      ),
      check: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Checks whether a role has a privilege on a resource.'),
        v.metadata({ examples: [true] }),
      ),
      role: RoleTypeSchema,
    }),
  ),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  response: v.lazy(() => Paths1resourcesGetResponses200ContentApplication1jsonSchemaItems),
})

export const getRolesAccountKindIdentifierHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: v.partial(
    v.object({
      all: v.string(),
      memberships: v.string(),
      members: v.string(),
      offset: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Skips this many items before returning the rest'),
        v.metadata({ examples: [20] }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Return no more than this number of results'),
        v.metadata({ examples: [10] }),
      ),
      count: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Return only the count of results'),
        v.metadata({ examples: [true] }),
      ),
      search: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.metadata({ examples: ['user'] })),
      graph: v.pipe(v.string(), v.metadata({ examples: [''] })),
    }),
  ),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  response: v.pipe(
    v.object({}),
    v.metadata({
      examples: [
        { created_at: '2020-12-31:12:34:56.789+00:00', id: 'myorg:user:admin', members: [] },
      ],
    }),
  ),
})

export const postRolesAccountKindIdentifierHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: v.object({ members: v.string(), member: RoleTypeSchema }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const deleteRolesAccountKindIdentifierHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: v.object({ members: v.string(), member: RoleTypeSchema }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const getSecretsHandler = defineHandler({
  query: v.object({
    variable_ids: v.pipe(
      v.string(),
      v.description(
        'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
      ),
      v.metadata({ examples: ['myorg:variable:secret1,myorg:variable:secret1'] }),
    ),
  }),
  header: v.partial(
    v.object({
      'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)),
      'accept-encoding': v.literal('base64'),
    }),
  ),
  response: v.pipe(
    v.object({}),
    v.metadata({
      examples: [
        { 'myorg:variable:secret1': 'secret1Value', 'myorg:variable:secret2': 'secret2Value' },
      ],
    }),
  ),
})

export const getSecretsAccountKindIdentifierHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: v.partial(
    v.object({
      version: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        v.description('Version of the resource (Conjur keeps the last 20 versions of a secret)'),
        v.metadata({ examples: [1] }),
      ),
    }),
  ),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const postSecretsAccountKindIdentifierHandler = defineHandler({
  param: v.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: v.partial(v.object({ expirations: v.string() })),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
})

export const getWhoamiHandler = defineHandler({
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  response: v.pipe(
    v.partial(
      v.object({
        account: v.pipe(
          v.string(),
          v.description('The account attribute of the client provided access token.'),
          v.metadata({ examples: ['dev'] }),
        ),
        client_ip: v.pipe(
          v.string(),
          v.description(
            'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
          ),
          v.metadata({ examples: ['127.0.0.1'] }),
        ),
        token_issued_at: v.pipe(
          v.string(),
          v.description(
            'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
          ),
          v.metadata({ examples: ['2017-08-04T22:27:20+00:00'] }),
        ),
        user_agent: v.pipe(
          v.string(),
          v.description('The incoming request HTTP user agent header.'),
          v.metadata({
            examples: [
              'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
            ],
          }),
        ),
        username: v.pipe(
          v.string(),
          v.description('The username attribute of the provided access token.'),
          v.metadata({ examples: ['admin'] }),
        ),
      }),
    ),
    v.description('Information about the client making a request'),
  ),
})

export const patchAuthenticatorAccountHandler = defineHandler({
  param: v.object({
    authenticator: v.picklist([
      'authn-iam',
      'authn-oidc',
      'authn-ldap',
      'authn-k8s',
      'authn-gcp',
      'authn-azure',
      'authn-jwt',
    ]),
    account: v.string(),
  }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  form: v.partial(
    v.object({
      enabled: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const patchAuthenticatorServiceIdAccountHandler = defineHandler({
  param: v.object({
    authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
    service_id: v.string(),
    account: v.string(),
  }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  form: Paths1Authenticator1AccountPatchRequestBodyContentApplication1xWwwFormUrlencodedSchema,
})

export const getAuthenticatorServiceIdAccountStatusHandler = defineHandler({
  param: v.object({ authenticator: v.string(), service_id: v.string(), account: v.string() }),
  header: v.partial(
    v.object({ 'x-request-id': v.pipe(v.string(), v.regex(/^[a-zA-Z\d-]{1,255}$/)) }),
  ),
  response: v.object({
    error: v.optional(
      v.pipe(
        v.string(),
        v.description('The error message if there was an error'),
        v.metadata({
          examples: [
            "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
          ],
        }),
      ),
    ),
    status: v.pipe(
      v.string(),
      v.description("The status of the endpoint, 'error' if there was an error"),
      v.metadata({ examples: ['error'] }),
    ),
  }),
})
