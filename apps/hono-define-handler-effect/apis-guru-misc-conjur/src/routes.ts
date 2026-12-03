import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountNameSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ description: 'Conjur account name', jsonSchemaExamples: ['default'] })

export type AccountName = Schema.Schema.Type<typeof AccountNameSchema>

export const CountSchema = Schema.Boolean.annotate({
  description: 'Return only the count of results',
  jsonSchemaExamples: [true],
})

export type Count = Schema.Schema.Type<typeof CountSchema>

export const KindSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({ jsonSchemaExamples: ['variable'] })

export type Kind = Schema.Schema.Type<typeof KindSchema>

export const LimitSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Return no more than this number of results',
  jsonSchemaExamples: [10],
})

export type Limit = Schema.Schema.Type<typeof LimitSchema>

export const OffsetSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Skips this many items before returning the rest',
  jsonSchemaExamples: [20],
})

export type Offset = Schema.Schema.Type<typeof OffsetSchema>

export const ResourceIDSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({
  description:
    'Resource identifier. Requires to be encoded when in path.\n\n##### Examples:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
  jsonSchemaExamples: ['prod%2Faws%2Fdb-password'],
})

export type ResourceID = Schema.Schema.Type<typeof ResourceIDSchema>

export const ResourceVersionSchema = Schema.Number.check(Schema.isInt()).annotate({
  description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
  jsonSchemaExamples: [1],
})

export type ResourceVersion = Schema.Schema.Type<typeof ResourceVersionSchema>

export const RoleTypeSchema = Schema.String.check(
  Schema.makeFilter((input) => [...input].length >= 1, {
    expected: 'a string of at least 1 character',
  }),
).annotate({
  description:
    '##### Kinds of roles:\n\n- User: one unique wonderful human\n- Host: a single logical machine (in the broad sense, not just physical)\n- Layer: a collection of hosts that have the same privileges\n- Group: a collection of users and groups that have the same privileges\n- Policy: a role which owns of a set of related object\n\nAny identifier included in the URL must be URL-encoded to be recognized by the Conjur API.\n\n##### Resource Identifiers:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
})

export type RoleType = Schema.Schema.Type<typeof RoleTypeSchema>

export const RequestIDParamsSchema = Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/))
export const ServiceIDParamsSchema = Schema.String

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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      configured: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The authenticators configured on the Conjur server',
          jsonSchemaExamples: [['authn']],
        }),
      ),
      enabled: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The authenticators enabled on the Conjur server',
          jsonSchemaExamples: [['authn']],
        }),
      ),
      installed: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'The authenticators installed on the Conjur server',
          jsonSchemaExamples: [['authn']],
        }),
      ),
    }),
  ),
})

export const postAuthnAzureServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      service_id: Schema.String,
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
      'accept-encoding': Schema.Literals(['application/json', 'base64']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ jwt: Schema.optionalKey(Schema.String) }).annotate({
      description: 'Azure instance identity token',
      jsonSchemaExamples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
    }),
  ),
})

export const postAuthnGcpAccountAuthenticateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
      'accept-encoding': Schema.optionalKey(Schema.Literal('base64')),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ jwt: Schema.optionalKey(Schema.String) }).annotate({
      description: 'Google Cloud instance identity token',
      jsonSchemaExamples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
    }),
  ),
})

export const getAuthnGcpAccountStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const postAuthnIamServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      service_id: Schema.String,
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
      'accept-encoding': Schema.Literals(['application/json', 'base64']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postAuthnJwtServiceIdAccountAuthenticateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, service_id: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ jwt: Schema.optionalKey(Schema.String) }).annotate({
      jsonSchemaExamples: [{ jwt: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
    }),
  ),
})

export const postAuthnJwtServiceIdAccountIdAuthenticateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: AccountNameSchema,
      id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({
        description: 'Represents the user/host identity',
        jsonSchemaExamples: ['SomeUserID'],
      }),
      service_id: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Paths1authnJwt1ServiceId1Account1authenticatePostRequestBodyContentApplication1xWwwFormUrlencodedSchema,
  ),
})

export const postAuthnK8sServiceIdInjectClientCertHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ service_id: Schema.String })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
      'host-id-prefix': Schema.optionalKey(Schema.String),
    }),
  ),
})

export const postAuthnK8sServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      service_id: Schema.String,
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
      'accept-encoding': Schema.Literals(['application/json', 'base64']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const getAuthnLdapServiceIdAccountLoginHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String, account: AccountNameSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const postAuthnLdapServiceIdAccountLoginAuthenticateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      service_id: Schema.String,
      account: AccountNameSchema,
      login: Paths1authn1Account1Login1authenticatePostParameters1Schema,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
      'accept-encoding': Schema.Literals(['application/json', 'base64']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postAuthnOidcServiceIdAccountAuthenticateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ service_id: Schema.String, account: AccountNameSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({ id_token: Schema.optionalKey(Schema.String) }).annotate({
      description: 'OpenID Connect ID token',
      jsonSchemaExamples: [{ id_token: 'eyJhbGciOiJSUzI1NiIs......uTonCA' }],
    }),
  ),
})

export const putAuthnAccountApiKeyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ role: Schema.optionalKey(RoleTypeSchema) })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const getAuthnAccountLoginHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const putAuthnAccountPasswordHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema })),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const postAuthnAccountLoginAuthenticateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: AccountNameSchema,
      login: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['admin'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
      'accept-encoding': Schema.Literals(['application/json', 'base64']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('application/json')),
      ),
    }),
  ),
})

export const postCaAccountServiceIdSignHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: AccountNameSchema,
      service_id: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ).annotate({ jsonSchemaExamples: ['ca-service'] }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
      accept: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['application/x-pem-file'] }),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(Schema.Struct({ csr: Schema.String, ttl: Schema.String })),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ certificate: Schema.optionalKey(Schema.String) }),
  ),
})

export const getHealthHandler = defineHandler({
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const postHostFactoriesHostsHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      annotations: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: 'Annotations to apply to the new host',
          jsonSchemaExamples: [{ description: 'new db host', puppet: 'true' }],
        }),
      ),
      id: Schema.String.annotate({
        description:
          'Identifier of the host to be created. It will be created within the account of the host factory.',
        jsonSchemaExamples: ['my-new-host'],
      }),
    }).annotate({ jsonSchemaExamples: [{ id: 'new-host' }] }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      annotations: Schema.Array(Schema.String),
      api_key: Schema.String,
      created_at: Schema.String,
      id: Schema.String,
      owner: Schema.String,
      permissions: Schema.Array(Schema.String),
    }).annotate({
      description: 'Contains information about a created host',
      jsonSchemaExamples: [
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
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      cidr: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ).annotate({
          description: 'Number of host tokens to create',
          jsonSchemaExamples: [['127.0.0.1/32']],
        }),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({ description: 'Number of host tokens to create', jsonSchemaExamples: [2] }),
      ),
      expiration: Schema.String.annotate({
        description: '`ISO 8601 datetime` denoting a requested expiration time.',
        jsonSchemaExamples: ['2017-08-04T22:27:20+00:00'],
      }),
      host_factory: Schema.String.annotate({
        description: 'Fully qualified host factory ID',
        jsonSchemaExamples: ['myorg:host_factory:hf-db'],
      }),
    }).annotate({
      jsonSchemaExamples: [
        { expiration: '2017-08-04T22:27:20+00:00', host_factory: 'myorg:hosty_factory:hf-db' },
      ],
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        cidr: Schema.Array(Schema.String),
        expiration: Schema.String,
        token: Schema.String,
      }),
    ).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      token: Schema.String.annotate({
        jsonSchemaExamples: ['2c0vfj61pmah3efbgpcz2x9vzcy1ycskfkyqy0kgk1fv014880f4'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const getInfoHandler = defineHandler({
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      authenticators: Schema.optionalKey(
        Schema.Struct({
          configured: Schema.optionalKey(Schema.Array(Schema.String)),
          enabled: Schema.optionalKey(Schema.Array(Schema.String)),
          installed: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
      configuration: Schema.optionalKey(Schema.Struct({})),
      container: Schema.optionalKey(Schema.String),
      release: Schema.optionalKey(Schema.String),
      role: Schema.optionalKey(Schema.String),
      services: Schema.optionalKey(Schema.Struct({})),
      version: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const putPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, identifier: ResourceIDSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      created_roles: Schema.optionalKey(Schema.Struct({})),
      version: Schema.optionalKey(Schema.Number),
    }).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, identifier: ResourceIDSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const patchPoliciesAccountPolicyIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, identifier: ResourceIDSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const getPublicKeysAccountKindIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const getRemoteHealthRemoteHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ remote: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getResourcesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: Schema.optionalKey(AccountNameSchema),
      kind: Schema.optionalKey(KindSchema),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'Only returns results that contain this string value',
          jsonSchemaExamples: ['password'],
        }),
      ),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Skips this many items before returning the rest',
            jsonSchemaExamples: [20],
          }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Return no more than this number of results',
            jsonSchemaExamples: [10],
          }),
      ),
      count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Return only the count of results',
            jsonSchemaExamples: [true],
          }),
      ),
      role: Schema.optionalKey(RoleTypeSchema),
      acting_as: Schema.optionalKey(RoleTypeSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(
      Schema.Struct({
        annotations: Schema.optionalKey(Schema.Array(Schema.String)),
        created_at: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.String),
        owner: Schema.optionalKey(Schema.String),
        permissions: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              policy: Schema.optionalKey(Schema.String),
              privilege: Schema.optionalKey(Schema.String),
              role: Schema.optionalKey(Schema.String),
            }),
          ),
        ),
        policy: Schema.optionalKey(Schema.String),
        policy_versions: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              client_ip: Schema.optionalKey(Schema.String),
              created_at: Schema.optionalKey(Schema.String),
              finished_at: Schema.optionalKey(Schema.String),
              id: Schema.optionalKey(Schema.String),
              policy_sha256: Schema.optionalKey(Schema.String),
              policy_text: Schema.optionalKey(Schema.String),
              role: Schema.optionalKey(Schema.String),
              version: Schema.optionalKey(Schema.Number),
            }).annotate({
              jsonSchemaExamples: [
                {
                  client_ip: '172.19.0.6',
                  created_at: '2021-03-23T16:37:09.250+00:00',
                  finished_at: '2021-03-23T16:37:09.435+00:00',
                  id: 'dev:policy:root',
                  policy_sha256: '73d7b43ab17d69d163dedfaac88ec02a9c18ed8675abe4fe5643cd33470baf86',
                  policy_text: '- !variable one/password\n- !variable testSecret\n',
                  role: 'dev:user:admin',
                  version: 15,
                },
              ],
            }),
          ),
        ),
        restricted_to: Schema.optionalKey(Schema.Array(Schema.String)),
        secrets: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              expires_at: Schema.optionalKey(Schema.String),
              version: Schema.optionalKey(Schema.Number),
            }),
          ),
        ),
      }).annotate({
        jsonSchemaExamples: [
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
    ).annotate({
      jsonSchemaExamples: [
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
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      kind: Schema.optionalKey(KindSchema),
      search: Schema.optionalKey(Paths1resourcesGetParameters2Schema),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Skips this many items before returning the rest',
            jsonSchemaExamples: [20],
          }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Return no more than this number of results',
            jsonSchemaExamples: [10],
          }),
      ),
      count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Return only the count of results',
            jsonSchemaExamples: [true],
          }),
      ),
      role: Schema.optionalKey(RoleTypeSchema),
      acting_as: Schema.optionalKey(RoleTypeSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const getResourcesAccountKindHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: AccountNameSchema, kind: KindSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      search: Schema.optionalKey(Paths1resourcesGetParameters2Schema),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Skips this many items before returning the rest',
            jsonSchemaExamples: [20],
          }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Return no more than this number of results',
            jsonSchemaExamples: [10],
          }),
      ),
      count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Return only the count of results',
            jsonSchemaExamples: [true],
          }),
      ),
      role: Schema.optionalKey(RoleTypeSchema),
      acting_as: Schema.optionalKey(RoleTypeSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const getResourcesAccountKindIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      permitted_roles: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({ jsonSchemaExamples: [true] }),
      ),
      privilege: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({
          description: 'Denotes a type of permission allowed on a resource',
          jsonSchemaExamples: ['execute'],
        }),
      ),
      check: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Checks whether a role has a privilege on a resource.',
            jsonSchemaExamples: [true],
          }),
      ),
      role: Schema.optionalKey(RoleTypeSchema),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.suspend(() => Paths1resourcesGetResponses200ContentApplication1jsonSchemaItems),
  ),
})

export const getRolesAccountKindIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      all: Schema.optionalKey(Schema.String),
      memberships: Schema.optionalKey(Schema.String),
      members: Schema.optionalKey(Schema.String),
      offset: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Skips this many items before returning the rest',
            jsonSchemaExamples: [20],
          }),
      ),
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Return no more than this number of results',
            jsonSchemaExamples: [10],
          }),
      ),
      count: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'Return only the count of results',
            jsonSchemaExamples: [true],
          }),
      ),
      search: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
        ).annotate({ jsonSchemaExamples: ['user'] }),
      ),
      graph: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
        { created_at: '2020-12-31:12:34:56.789+00:00', id: 'myorg:user:admin', members: [] },
      ],
    }),
  ),
})

export const postRolesAccountKindIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ members: Schema.String, member: RoleTypeSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const deleteRolesAccountKindIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ members: Schema.String, member: RoleTypeSchema }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const getSecretsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      variable_ids: Schema.String.annotate({
        description:
          'Comma-delimited, URL-encoded resource identifiers.\n\n##### Resources IDs encoding:\n\n- `myapp-01` -> `myapp-01` (unchanged)\n- `alice@devops` -> `alice%40devops`\n- `prod/aws/db-password` -> `prod%2Faws%2Fdb-password`\n- `research+development` -> `research%2Bdevelopment`\n- `sales&marketing` -> `sales%26marketing`\n',
        jsonSchemaExamples: ['myorg:variable:secret1,myorg:variable:secret1'],
      }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
      'accept-encoding': Schema.optionalKey(Schema.Literal('base64')),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({}).annotate({
      jsonSchemaExamples: [
        { 'myorg:variable:secret1': 'secret1Value', 'myorg:variable:secret2': 'secret2Value' },
      ],
    }),
  ),
})

export const getSecretsAccountKindIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      version: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt())
          .annotate({
            description: 'Version of the resource (Conjur keeps the last 20 versions of a secret)',
            jsonSchemaExamples: [1],
          }),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const postSecretsAccountKindIdentifierHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ account: AccountNameSchema, kind: KindSchema, identifier: ResourceIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ expirations: Schema.optionalKey(Schema.String) }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
})

export const getWhoamiHandler = defineHandler({
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      account: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The account attribute of the client provided access token.',
          jsonSchemaExamples: ['dev'],
        }),
      ),
      client_ip: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The request client IP address as determined by Conjur. This same IP address appears in application logs and audit logs.',
          jsonSchemaExamples: ['127.0.0.1'],
        }),
      ),
      token_issued_at: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The issued timestamp, that is, when the provided access token was created (iat field in the JWT)',
          jsonSchemaExamples: ['2017-08-04T22:27:20+00:00'],
        }),
      ),
      user_agent: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The incoming request HTTP user agent header.',
          jsonSchemaExamples: [
            'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_6) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/87.0.4280.88 Safari/537.36',
          ],
        }),
      ),
      username: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The username attribute of the provided access token.',
          jsonSchemaExamples: ['admin'],
        }),
      ),
    }).annotate({ description: 'Information about the client making a request' }),
  ),
})

export const patchAuthenticatorAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      authenticator: Schema.Literals([
        'authn-iam',
        'authn-oidc',
        'authn-ldap',
        'authn-k8s',
        'authn-gcp',
        'authn-azure',
        'authn-jwt',
      ]),
      account: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      enabled: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const patchAuthenticatorServiceIdAccountHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      authenticator: Paths1Authenticator1AccountPatchParameters0Schema,
      service_id: Schema.String,
      account: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Paths1Authenticator1AccountPatchRequestBodyContentApplication1xWwwFormUrlencodedSchema,
  ),
})

export const getAuthenticatorServiceIdAccountStatusHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      authenticator: Schema.String,
      service_id: Schema.String,
      account: Schema.String,
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({
      'x-request-id': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[a-zA-Z\d-]{1,255}$/)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({
      error: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The error message if there was an error',
          jsonSchemaExamples: [
            "#<Errors::Authentication::AuthenticatorNotFound: CONJ00001E Authenticator 'authn-oidc' is not implemented in Conjur>",
          ],
        }),
      ),
      status: Schema.String.annotate({
        description: "The status of the endpoint, 'error' if there was an error",
        jsonSchemaExamples: ['error'],
      }),
    }),
  ),
})
