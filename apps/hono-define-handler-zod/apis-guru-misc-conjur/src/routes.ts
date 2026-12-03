import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountNameSchema = z
  .string()
  .min(1)
  .meta({ description: 'Conjur account name', examples: ['default'] })

export type AccountName = z.infer<typeof AccountNameSchema>

export const CountSchema = z
  .boolean()
  .meta({ description: 'Return only the count of results', examples: [true] })

export type Count = z.infer<typeof CountSchema>

export const KindSchema = z
  .string()
  .min(1)
  .meta({ examples: ['variable'] })

export type Kind = z.infer<typeof KindSchema>

export const LimitSchema = z
  .int()
  .meta({ description: 'Return no more than this number of results', examples: [10] })

export type Limit = z.infer<typeof LimitSchema>

export const OffsetSchema = z
  .int()
  .meta({ description: 'Skips this many items before returning the rest', examples: [20] })

export type Offset = z.infer<typeof OffsetSchema>

export const ResourceIDSchema = z
  .string()
  .min(1)
  .meta({
    description:
      'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
    examples: ['prod%2Faws%2Fdb-password'],
  })

export type ResourceID = z.infer<typeof ResourceIDSchema>

export const ResourceVersionSchema = z
  .int()
  .meta({
    description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
    examples: [1],
  })

export type ResourceVersion = z.infer<typeof ResourceVersionSchema>

export const RoleTypeSchema = z
  .string()
  .min(1)
  .meta({
    description:
      '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  })

export type RoleType = z.infer<typeof RoleTypeSchema>

export const RequestIDParamsSchema = z.string().regex(/^[a-zA-Z\d-]{1,255}$/)
export const ServiceIDParamsSchema = z.string()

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
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  response: z.object({
    configured: z
      .array(z.string())
      .meta({
        description: 'The authenticators configured on the Conjur server',
        examples: [['authn']],
      })
      .exactOptional(),
    enabled: z
      .array(z.string())
      .meta({
        description: 'The authenticators enabled on the Conjur server',
        examples: [['authn']],
      })
      .exactOptional(),
    installed: z
      .array(z.string())
      .meta({
        description: 'The authenticators installed on the Conjur server',
        examples: [['authn']],
      })
      .exactOptional(),
  }),
})

export const postAuthnAzureServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: z.object({
    service_id: z.string(),
    account: AccountNameSchema,
    login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
    'accept-encoding': z
      .enum(['application/json', 'base64'])
      .default('application/json')
      .exactOptional(),
  }),
  form: z
    .object({ jwt: z.string().exactOptional() })
    .meta({
      description: 'Azure instance identity token',
      examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
    }),
})

export const postAuthnGcpAccountAuthenticateHandler = defineHandler({
  param: z.object({ account: z.string() }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
    'accept-encoding': z.literal('base64').exactOptional(),
  }),
  form: z
    .object({ jwt: z.string().exactOptional() })
    .meta({
      description: 'Google Cloud instance identity token',
      examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
    }),
})

export const getAuthnGcpAccountStatusHandler = defineHandler({
  param: z.object({ account: z.string() }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const postAuthnIamServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: z.object({
    service_id: z.string(),
    account: AccountNameSchema,
    login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
    'accept-encoding': z
      .enum(['application/json', 'base64'])
      .default('application/json')
      .exactOptional(),
  }),
})

export const postAuthnJwtServiceIdAccountAuthenticateHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, service_id: z.string() }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  form: z
    .object({ jwt: z.string().exactOptional() })
    .meta({ examples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }] }),
})

export const postAuthnJwtServiceIdAccountIdAuthenticateHandler = defineHandler({
  param: z.object({
    account: AccountNameSchema,
    id: z
      .string()
      .min(1)
      .meta({ description: 'Represents the user/host identity', examples: ['SomeUserID'] }),
    service_id: z.string(),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  form: Paths1authnJwt1ServiceId1Account1authenticatePostRequestBodyContentApplication1xWwwFormUrlencodedSchema,
})

export const postAuthnK8sServiceIdInjectClientCertHandler = defineHandler({
  param: z.object({ service_id: z.string() }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
    'host-id-prefix': z.string().exactOptional(),
  }),
})

export const postAuthnK8sServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: z.object({
    service_id: z.string(),
    account: AccountNameSchema,
    login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
    'accept-encoding': z
      .enum(['application/json', 'base64'])
      .default('application/json')
      .exactOptional(),
  }),
})

export const getAuthnLdapServiceIdAccountLoginHandler = defineHandler({
  param: z.object({ service_id: z.string(), account: AccountNameSchema }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const postAuthnLdapServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: z.object({
    service_id: z.string(),
    account: AccountNameSchema,
    login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
    'accept-encoding': z
      .enum(['application/json', 'base64'])
      .default('application/json')
      .exactOptional(),
  }),
})

export const postAuthnOidcServiceIdAccountAuthenticateHandler = defineHandler({
  param: z.object({ service_id: z.string(), account: AccountNameSchema }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  form: z
    .object({ id_token: z.string().exactOptional() })
    .meta({
      description: 'OpenID Connect ID token',
      examples: [{ id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
    }),
})

export const putAuthnAccountApiKeyHandler = defineHandler({
  param: z.object({ account: AccountNameSchema }),
  query: z.object({ role: RoleTypeSchema.exactOptional() }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const getAuthnAccountLoginHandler = defineHandler({
  param: z.object({ account: AccountNameSchema }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const putAuthnAccountPasswordHandler = defineHandler({
  param: z.object({ account: AccountNameSchema }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const postAuthnAccountLoginAuthenticateHandler = defineHandler({
  param: z.object({
    account: AccountNameSchema,
    login: z
      .string()
      .min(1)
      .meta({ examples: ['admin'] }),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
    'accept-encoding': z
      .enum(['application/json', 'base64'])
      .default('application/json')
      .exactOptional(),
  }),
})

export const postCaAccountServiceIdSignHandler = defineHandler({
  param: z.object({
    account: AccountNameSchema,
    service_id: z
      .string()
      .min(1)
      .meta({ examples: ['ca-service'] }),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
    accept: z
      .string()
      .min(1)
      .meta({ examples: ['application/x-pem-file'] })
      .exactOptional(),
  }),
  form: z.object({ csr: z.string(), ttl: z.string() }),
  response: z.object({ certificate: z.string().exactOptional() }),
})

export const getHealthHandler = defineHandler({ response: z.object({}) })

export const postHostFactoriesHostsHandler = defineHandler({
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  form: z
    .object({
      annotations: z
        .object({})
        .meta({
          description: 'Annotations to apply to the new host',
          examples: [{ description: 'new db host', puppet: 'true' }],
        })
        .exactOptional(),
      id: z
        .string()
        .meta({
          description:
            'Identifier of the host to be created. It will be created within the account of the host factory.',
          examples: ['my-new-host'],
        }),
    })
    .meta({ examples: [{ id: 'new-host' }] }),
  response: z
    .object({
      annotations: z.array(z.string()),
      api_key: z.string(),
      created_at: z.string(),
      id: z.string(),
      owner: z.string(),
      permissions: z.array(z.string()),
    })
    .meta({
      description: 'Contains information about a created host',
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
})

export const postHostFactoryTokensHandler = defineHandler({
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  form: z
    .object({
      cidr: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ description: 'Number of host tokens to create', examples: [['127.0.0.1/32']] })
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of host tokens to create', examples: [2] })
        .exactOptional(),
      expiration: z
        .string()
        .meta({
          description: '`ISO 8601 datetime` denoting a requested expiration time.',
          examples: ['2017-08-04T22:27:20+00:00'],
        }),
      host_factory: z
        .string()
        .meta({
          description: 'Fully qualified host factory ID',
          examples: ['myorg:host_factory:hf-db'],
        }),
    })
    .meta({
      examples: [
        { expiration: '2017-08-04T22:27:20+00:00', host_factory: 'myorg:hosty_factory:hf-db' },
      ],
    }),
  response: z
    .array(z.object({ cidr: z.array(z.string()), expiration: z.string(), token: z.string() }))
    .meta({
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
})

export const deleteHostFactoryTokensTokenHandler = defineHandler({
  param: z.object({
    token: z.string().meta({ examples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'] }),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const getInfoHandler = defineHandler({
  response: z.object({
    authenticators: z
      .object({
        configured: z.array(z.string()).exactOptional(),
        enabled: z.array(z.string()).exactOptional(),
        installed: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    configuration: z.object({}).exactOptional(),
    container: z.string().exactOptional(),
    release: z.string().exactOptional(),
    role: z.string().exactOptional(),
    services: z.object({}).exactOptional(),
    version: z.string().exactOptional(),
  }),
})

export const putPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, identifier: ResourceIDSchema }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  response: z
    .object({ created_roles: z.object({}).exactOptional(), version: z.number().exactOptional() })
    .meta({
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
})

export const postPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, identifier: ResourceIDSchema }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const patchPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, identifier: ResourceIDSchema }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const getPublicKeysAccountKindIdentifierHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const getRemoteHealthRemoteHandler = defineHandler({
  param: z.object({ remote: z.string() }),
  response: z.object({}),
})

export const getResourcesHandler = defineHandler({
  query: z.object({
    account: AccountNameSchema.exactOptional(),
    kind: KindSchema.exactOptional(),
    search: z
      .string()
      .min(1)
      .meta({
        description: 'Only returns results that contain this string value',
        examples: ['password'],
      })
      .exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Return no more than this number of results', examples: [10] })
      .exactOptional(),
    count: z
      .stringbool()
      .meta({ description: 'Return only the count of results', examples: [true] })
      .exactOptional(),
    role: RoleTypeSchema.exactOptional(),
    acting_as: RoleTypeSchema.exactOptional(),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  response: z
    .array(
      z
        .object({
          annotations: z.array(z.string()).exactOptional(),
          created_at: z.string().exactOptional(),
          id: z.string().exactOptional(),
          owner: z.string().exactOptional(),
          permissions: z
            .array(
              z.object({
                policy: z.string().exactOptional(),
                privilege: z.string().exactOptional(),
                role: z.string().exactOptional(),
              }),
            )
            .exactOptional(),
          policy: z.string().exactOptional(),
          policy_versions: z
            .array(
              z
                .object({
                  client_ip: z.string().exactOptional(),
                  created_at: z.string().exactOptional(),
                  finished_at: z.string().exactOptional(),
                  id: z.string().exactOptional(),
                  policy_sha256: z.string().exactOptional(),
                  policy_text: z.string().exactOptional(),
                  role: z.string().exactOptional(),
                  version: z.number().exactOptional(),
                })
                .meta({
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
            )
            .exactOptional(),
          restricted_to: z.array(z.string()).exactOptional(),
          secrets: z
            .array(
              z.object({
                expires_at: z.string().exactOptional(),
                version: z.number().exactOptional(),
              }),
            )
            .exactOptional(),
        })
        .meta({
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
    )
    .meta({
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
})

export const getResourcesAccountHandler = defineHandler({
  param: z.object({ account: AccountNameSchema }),
  query: z.object({
    kind: KindSchema.exactOptional(),
    search: Paths1resourcesGetParameters2Schema.exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Return no more than this number of results', examples: [10] })
      .exactOptional(),
    count: z
      .stringbool()
      .meta({ description: 'Return only the count of results', examples: [true] })
      .exactOptional(),
    role: RoleTypeSchema.exactOptional(),
    acting_as: RoleTypeSchema.exactOptional(),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const getResourcesAccountKindHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, kind: KindSchema }),
  query: z.object({
    search: Paths1resourcesGetParameters2Schema.exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Return no more than this number of results', examples: [10] })
      .exactOptional(),
    count: z
      .stringbool()
      .meta({ description: 'Return only the count of results', examples: [true] })
      .exactOptional(),
    role: RoleTypeSchema.exactOptional(),
    acting_as: RoleTypeSchema.exactOptional(),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const getResourcesAccountKindIdentifierHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: z.object({
    permitted_roles: z
      .stringbool()
      .meta({ examples: [true] })
      .exactOptional(),
    privilege: z
      .string()
      .min(1)
      .meta({
        description: 'Denotes a type of permission allowed on a resource',
        examples: ['execute'],
      })
      .exactOptional(),
    check: z
      .stringbool()
      .meta({
        description: 'Checks whether a role has a privilege on a resource.',
        examples: [true],
      })
      .exactOptional(),
    role: RoleTypeSchema.exactOptional(),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  response: z.lazy(() => Paths1resourcesGetResponses200ContentApplication1jsonSchemaItems),
})

export const getRolesAccountKindIdentifierHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: z.object({
    all: z.string().exactOptional(),
    memberships: z.string().exactOptional(),
    members: z.string().exactOptional(),
    offset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Skips this many items before returning the rest', examples: [20] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({ description: 'Return no more than this number of results', examples: [10] })
      .exactOptional(),
    count: z
      .stringbool()
      .meta({ description: 'Return only the count of results', examples: [true] })
      .exactOptional(),
    search: z
      .string()
      .min(1)
      .meta({ examples: ['user'] })
      .exactOptional(),
    graph: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  response: z
    .object({})
    .meta({
      examples: [
        { created_at: '2020-12-31:12:34:56.789+00:00', id: 'myorg:user:admin', members: [] },
      ],
    }),
})

export const postRolesAccountKindIdentifierHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: z.object({ members: z.string(), member: RoleTypeSchema }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const deleteRolesAccountKindIdentifierHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: z.object({ members: z.string(), member: RoleTypeSchema }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const getSecretsHandler = defineHandler({
  query: z.object({
    variable_ids: z
      .string()
      .meta({
        description:
          'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
        examples: ['myorg:variable:secret1,myorg:variable:secret1'],
      }),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
    'accept-encoding': z.literal('base64').exactOptional(),
  }),
  response: z
    .object({})
    .meta({
      examples: [
        { 'myorg:variable:secret1': 'secret1Value', 'myorg:variable:secret2': 'secret2Value' },
      ],
    }),
})

export const getSecretsAccountKindIdentifierHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: z.object({
    version: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .meta({
        description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
        examples: [1],
      })
      .exactOptional(),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const postSecretsAccountKindIdentifierHandler = defineHandler({
  param: z.object({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  query: z.object({ expirations: z.string().exactOptional() }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
})

export const getWhoamiHandler = defineHandler({
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  response: z
    .object({
      account: z
        .string()
        .meta({
          description: 'The account attribute of the client provided access token.',
          examples: ['dev'],
        })
        .exactOptional(),
      client_ip: z
        .string()
        .meta({
          description:
            'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
          examples: ['127.0.0.1'],
        })
        .exactOptional(),
      token_issued_at: z
        .string()
        .meta({
          description:
            'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
          examples: ['2017-08-04T22:27:20+00:00'],
        })
        .exactOptional(),
      user_agent: z
        .string()
        .meta({
          description: 'The incoming request HTTP user agent header.',
          examples: [
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
          ],
        })
        .exactOptional(),
      username: z
        .string()
        .meta({
          description: 'The username attribute of the provided access token.',
          examples: ['admin'],
        })
        .exactOptional(),
    })
    .meta({ description: 'Information about the client making a request' }),
})

export const patchAuthenticatorAccountHandler = defineHandler({
  param: z.object({
    authenticator: z.enum([
      'authn-iam',
      'authn-oidc',
      'authn-ldap',
      'authn-k8s',
      'authn-gcp',
      'authn-azure',
      'authn-jwt',
    ]),
    account: z.string(),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  form: z.object({ enabled: z.stringbool().exactOptional() }),
})

export const patchAuthenticatorServiceIdAccountHandler = defineHandler({
  param: z.object({
    authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
    service_id: z.string(),
    account: z.string(),
  }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  form: Paths1Authenticator1AccountPatchRequestBodyContentApplication1xWwwFormUrlencodedSchema,
})

export const getAuthenticatorServiceIdAccountStatusHandler = defineHandler({
  param: z.object({ authenticator: z.string(), service_id: z.string(), account: z.string() }),
  header: z.object({
    'x-request-id': z
      .string()
      .regex(/^[a-zA-Z\d-]{1,255}$/)
      .exactOptional(),
  }),
  response: z.object({
    error: z
      .string()
      .meta({
        description: 'The error message if there was an error',
        examples: [
          "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
        ],
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description: "The status of the endpoint, 'error' if there was an error",
        examples: ['error'],
      }),
  }),
})
