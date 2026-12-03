import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const RealmsInnerAnyOfSchema = Schema.Struct({
  type: Schema.Literal('org'),
  identifier: Schema.String,
}).annotate({ jsonSchemaExamples: [{ identifier: 'identifier', type: 'org' }] })

export type RealmsInnerAnyOf = Schema.Schema.Type<typeof RealmsInnerAnyOfSchema>

export const RealmsInnerAnyOf1Schema = Schema.Struct({
  type: Schema.Literal('stack'),
  identifier: Schema.String,
})

export type RealmsInnerAnyOf1 = Schema.Schema.Type<typeof RealmsInnerAnyOf1Schema>

export const RealmsInnerSchema = Schema.Union([RealmsInnerAnyOfSchema, RealmsInnerAnyOf1Schema])

export type RealmsInner = Schema.Schema.Type<typeof RealmsInnerSchema>

export const ScopesInnerSchema = Schema.Struct({
  name: Schema.String,
  description: Schema.String,
  requiresRealmType: Schema.optionalKey(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    { requiresRealmType: 'requiresRealmType', name: 'name', description: 'description' },
  ],
})

export type ScopesInner = Schema.Schema.Type<typeof ScopesInnerSchema>

export const SetsInnerSchema = Schema.Struct({
  name: Schema.String,
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ jsonSchemaExamples: [{ name: 'name', scopes: ['scopes', 'scopes'] }] })

export type SetsInner = Schema.Schema.Type<typeof SetsInnerSchema>

export const AccessPoliciesConfigSchema = Schema.Struct({
  realms: Schema.Array(RealmsInnerSchema),
  scopes: Schema.Array(ScopesInnerSchema),
  sets: Schema.Array(SetsInnerSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      realms: [
        { identifier: 'identifier', type: 'org' },
        { identifier: 'identifier', type: 'org' },
      ],
      sets: [
        { name: 'name', scopes: ['scopes', 'scopes'] },
        { name: 'name', scopes: ['scopes', 'scopes'] },
      ],
      scopes: [
        { requiresRealmType: 'requiresRealmType', name: 'name', description: 'description' },
        { requiresRealmType: 'requiresRealmType', name: 'name', description: 'description' },
      ],
    },
  ],
})

export type AccessPoliciesConfig = Schema.Schema.Type<typeof AccessPoliciesConfigSchema>

export const PaginationSchema = Schema.Struct({
  pageCursor: Schema.optionalKey(Schema.NullOr(Schema.String)),
  nextPage: Schema.optionalKey(Schema.NullOr(Schema.String)),
  pageSize: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    { nextPage: 'nextPage', pageSize: 0.8008281904610115, pageCursor: 'pageCursor' },
  ],
})

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const MetadataSchema = Schema.Struct({ pagination: PaginationSchema }).annotate({
  jsonSchemaExamples: [
    {
      pagination: { nextPage: 'nextPage', pageSize: 0.8008281904610115, pageCursor: 'pageCursor' },
    },
  ],
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const AccessPolicyListResponseSchema = Schema.Struct({
  items: Schema.Array(Schema.Struct({})),
  metadata: MetadataSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      metadata: {
        pagination: {
          nextPage: 'nextPage',
          pageSize: 0.8008281904610115,
          pageCursor: 'pageCursor',
        },
      },
      items: ['{}', '{}'],
    },
  ],
})

export type AccessPolicyListResponse = Schema.Schema.Type<typeof AccessPolicyListResponseSchema>

export const AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema = Schema.Struct({
  selector: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Label selector',
      jsonSchemaExamples: ['{env != "dev"}'],
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ selector: '{env != "dev"}' }] })

export type AuthAccessPolicyRealmsInnerLabelPoliciesInner = Schema.Schema.Type<
  typeof AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema
>

export const AuthAccessPolicyRealmsInnerSchema = Schema.Struct({
  type: Schema.optionalKey(
    Schema.Literals(['org', 'stack', 'system']).annotate({
      description: 'Type of the realm',
      jsonSchemaExamples: ['stack'],
    }),
  ),
  identifier: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of a realm (org or stack).',
      jsonSchemaExamples: ['123'],
    }),
  ),
  labelPolicies: Schema.optionalKey(
    Schema.Array(AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      identifier: '123',
      labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
      type: 'stack',
    },
  ],
})

export type AuthAccessPolicyRealmsInner = Schema.Schema.Type<
  typeof AuthAccessPolicyRealmsInnerSchema
>

export const AuthAccessPolicyConditionsAllowedSubnetsInnerSchema = Schema.Union([
  Schema.String,
  Schema.String,
])

export type AuthAccessPolicyConditionsAllowedSubnetsInner = Schema.Schema.Type<
  typeof AuthAccessPolicyConditionsAllowedSubnetsInnerSchema
>

export const AuthAccessPolicyConditionsSchema = Schema.Struct({
  allowedSubnets: Schema.optionalKey(
    Schema.Array(AuthAccessPolicyConditionsAllowedSubnetsInnerSchema).annotate({
      description:
        'An array of IP addresses with subnet masks in CIDR notation (both IPv4 or IPv6 are supported) that is used to restrict access to only hosts that are part of at least one of the subnets. Providing an empty array is equivalent to providing an empty `conditions` object, and results in the removal of the `conditions` object from the Access Policy.\nNote that an IP address is not valid CIDR notation. For specifying a single IP address use a subnet mask of `/32` for IPv4 and `/128` for IPv6.\nExamples: 192.168.0.10/32 2001:db0:82a3:0:0:8a2e:370:1234/128\n',
    }),
  ),
}).annotate({
  description:
    'A set of criteria that is used to restrict access of the Access Policy and Tokens. Providing an empty object ("{}") results in the complete removal of the `conditions` object.\n',
  jsonSchemaExamples: [
    {
      allowedSubnets: [
        'AuthAccessPolicy_conditions_allowedSubnets_inner',
        'AuthAccessPolicy_conditions_allowedSubnets_inner',
      ],
    },
  ],
})

export type AuthAccessPolicyConditions = Schema.Schema.Type<typeof AuthAccessPolicyConditionsSchema>

export const AuthAccessPolicyAttributesLokiQueryPolicySchema = Schema.Struct({
  queryTimeout: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String which represents a duration. For example "10s", "2w", "5h".',
      jsonSchemaExamples: ['10s'],
    }),
  ),
  maxEntriesLimitPerQuery: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Ordinary integer.',
      jsonSchemaExamples: [20],
    }),
  ),
  maxQueryLookback: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String which represents a duration. For example "10s", "2w", "5h".',
      jsonSchemaExamples: ['30d'],
    }),
  ),
  maxQueryLength: Schema.optionalKey(
    Schema.String.annotate({
      description: 'String which represents a duration. For example "10s", "2w", "5h".',
      jsonSchemaExamples: ['7d'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      queryTimeout: '10s',
      maxQueryLookback: '30d',
      maxQueryLength: '7d',
      maxEntriesLimitPerQuery: 20,
    },
  ],
})

export type AuthAccessPolicyAttributesLokiQueryPolicy = Schema.Schema.Type<
  typeof AuthAccessPolicyAttributesLokiQueryPolicySchema
>

export const AuthAccessPolicyAttributesPdcConfigurationSchema = Schema.Struct({
  limitedHosts: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'Hostname and port of host PDC is limited to access.',
        jsonSchemaExamples: ['mysql.example.com:3306'],
      }),
    ).annotate({
      description:
        'List of hosts that Grafana is able to access through a PDC. All hosts are allowed if not provided.',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [{ limitedHosts: ['mysql.example.com:3306', 'mysql.example.com:3306'] }],
})

export type AuthAccessPolicyAttributesPdcConfiguration = Schema.Schema.Type<
  typeof AuthAccessPolicyAttributesPdcConfigurationSchema
>

export const AuthAccessPolicyAttributesSchema = Schema.Struct({
  lokiQueryPolicy: Schema.optionalKey(AuthAccessPolicyAttributesLokiQueryPolicySchema),
  allowedScopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'List of scopes allowed to be signed by an access policy (required if the access policy contains `grafana-id-token:sign`).\n',
      jsonSchemaExamples: [['metrics:read', 'logs:read', 'traces:read', 'alerts:read']],
    }),
  ),
  pdcConfiguration: Schema.optionalKey(AuthAccessPolicyAttributesPdcConfigurationSchema),
  allowedAudiences: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of audience claims allowed to be included when signing access tokens.\n',
    }),
  ),
}).annotate({
  description:
    'A set of criteria that can be to the backend service via headers through the gateway, or used to make authentication decisions.\n',
  jsonSchemaExamples: [
    {
      pdcConfiguration: { limitedHosts: ['mysql.example.com:3306', 'mysql.example.com:3306'] },
      lokiQueryPolicy: {
        queryTimeout: '10s',
        maxQueryLookback: '30d',
        maxQueryLength: '7d',
        maxEntriesLimitPerQuery: 20,
      },
      allowedAudiences: ['allowedAudiences', 'allowedAudiences'],
      allowedScopes: ['metrics:read', 'logs:read', 'traces:read', 'alerts:read'],
    },
  ],
})

export type AuthAccessPolicyAttributes = Schema.Schema.Type<typeof AuthAccessPolicyAttributesSchema>

export const AuthAccessPolicySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.check(Schema.isUUID()).annotate({
      jsonSchemaExamples: ['c45485b6-8321-4cf2-bcec-12006df755ff'],
      readOnly: true,
    }),
  ),
  orgId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'], readOnly: true })),
  name: Schema.String.annotate({ jsonSchemaExamples: ['stack-readers'] }),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Will be set to `name` if not provided.',
      jsonSchemaExamples: ['Stack Readers'],
    }),
  ),
  source: Schema.optionalKey(
    Schema.Literals(['user', 'cloud']).annotate({
      description: 'Source of the Access Policy (requires system token).',
      jsonSchemaExamples: ['user'],
    }),
  ),
  scopes: Schema.Array(
    Schema.Literals([
      'accesspolicies:read',
      'accesspolicies:write',
      'accesspolicies:delete',
      'billing-metrics:read',
      'metrics:read',
      'metrics:write',
      'metrics:delete',
      'metrics:import',
      'logs:read',
      'logs:write',
      'logs:delete',
      'traces:read',
      'traces:write',
      'traces:delete',
      'alerts:read',
      'alerts:write',
      'rules:read',
      'rules:write',
    ]),
  ).annotate({ jsonSchemaExamples: [['metrics:read', 'logs:read', 'traces:read', 'alerts:read']] }),
  realms: Schema.Array(AuthAccessPolicyRealmsInnerSchema),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  conditions: Schema.optionalKey(AuthAccessPolicyConditionsSchema),
  attributes: Schema.optionalKey(AuthAccessPolicyAttributesSchema),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'inactive']).annotate({
      description: 'The status of the access policy.',
      jsonSchemaExamples: ['active'],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      realms: [
        {
          identifier: '123',
          labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
          type: 'stack',
        },
        {
          identifier: '123',
          labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
          type: 'stack',
        },
      ],
      createdAt: '2000-01-23T04:56:07.000+00:00',
      displayName: 'Stack Readers',
      name: 'stack-readers',
      attributes: {
        pdcConfiguration: { limitedHosts: ['mysql.example.com:3306', 'mysql.example.com:3306'] },
        lokiQueryPolicy: {
          queryTimeout: '10s',
          maxQueryLookback: '30d',
          maxQueryLength: '7d',
          maxEntriesLimitPerQuery: 20,
        },
        allowedAudiences: ['allowedAudiences', 'allowedAudiences'],
        allowedScopes: ['metrics:read', 'logs:read', 'traces:read', 'alerts:read'],
      },
      id: 'c45485b6-8321-4cf2-bcec-12006df755ff',
      source: 'user',
      scopes: ['metrics:read', 'logs:read', 'traces:read', 'alerts:read'],
      conditions: {
        allowedSubnets: [
          'AuthAccessPolicy_conditions_allowedSubnets_inner',
          'AuthAccessPolicy_conditions_allowedSubnets_inner',
        ],
      },
      orgId: '1',
      updatedAt: '2000-01-23T04:56:07.000+00:00',
      status: 'active',
    },
  ],
})

export type AuthAccessPolicy = Schema.Schema.Type<typeof AuthAccessPolicySchema>

export const AuthTokenSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['c45485b6-8321-4cf2-bcec-12006df755ff'],
      readOnly: true,
    }),
  ),
  accessPolicyId: Schema.String.annotate({
    jsonSchemaExamples: ['c45485b6-8321-4cf2-bcec-12006df755ff'],
  }),
  name: Schema.String.annotate({ jsonSchemaExamples: ['mytoken'] }),
  displayName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Will be set to `name` if not provided.',
      jsonSchemaExamples: ['My Token'],
    }),
  ),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Token does not expire if not provided.' }),
  ),
  firstUsedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  lastUsedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ readOnly: true }),
  ),
  orgId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1'], readOnly: true })),
}).annotate({
  jsonSchemaExamples: [
    {
      accessPolicyId: 'c45485b6-8321-4cf2-bcec-12006df755ff',
      firstUsedAt: '2000-01-23T04:56:07.000+00:00',
      createdAt: '2000-01-23T04:56:07.000+00:00',
      lastUsedAt: '2000-01-23T04:56:07.000+00:00',
      displayName: 'My Token',
      name: 'mytoken',
      id: 'c45485b6-8321-4cf2-bcec-12006df755ff',
      expiresAt: '2000-01-23T04:56:07.000+00:00',
      orgId: '1',
      updatedAt: '2000-01-23T04:56:07.000+00:00',
    },
  ],
})

export type AuthToken = Schema.Schema.Type<typeof AuthTokenSchema>

export const AuthTokenWithSecretSchema = Schema.Struct({
  ...Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({
        jsonSchemaExamples: ['c45485b6-8321-4cf2-bcec-12006df755ff'],
        readOnly: true,
      }),
    ),
    accessPolicyId: Schema.String.annotate({
      jsonSchemaExamples: ['c45485b6-8321-4cf2-bcec-12006df755ff'],
    }),
    name: Schema.String.annotate({ jsonSchemaExamples: ['mytoken'] }),
    displayName: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Will be set to `name` if not provided.',
        jsonSchemaExamples: ['My Token'],
      }),
    ),
    expiresAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ description: 'Token does not expire if not provided.' }),
    ),
    firstUsedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    lastUsedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    createdAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    updatedAt: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ).annotate({ readOnly: true }),
    ),
    orgId: Schema.optionalKey(
      Schema.String.annotate({ jsonSchemaExamples: ['1'], readOnly: true }),
    ),
  }).fields,
  ...Schema.Struct({
    token: Schema.optionalKey(
      Schema.String.annotate({
        description: 'This token is auto generated and will be shown only once.',
        jsonSchemaExamples: [
          'glc_eyJrIjoiZjI0YzZkNGEwZDBmZmZjMmUzNTU2ODcxMmY0ZWZlNTQ1NTljMDFjOCIsIm4iOiJteXRva2VuIiwiaWQiOjF9',
        ],
      }),
    ),
  }).fields,
}).annotate({
  jsonSchemaExamples: [
    {
      accessPolicyId: 'c45485b6-8321-4cf2-bcec-12006df755ff',
      firstUsedAt: '2000-01-23T04:56:07.000+00:00',
      createdAt: '2000-01-23T04:56:07.000+00:00',
      lastUsedAt: '2000-01-23T04:56:07.000+00:00',
      displayName: 'My Token',
      name: 'mytoken',
      id: 'c45485b6-8321-4cf2-bcec-12006df755ff',
      expiresAt: '2000-01-23T04:56:07.000+00:00',
      orgId: '1',
      updatedAt: '2000-01-23T04:56:07.000+00:00',
      token:
        'glc_eyJrIjoiZjI0YzZkNGEwZDBmZmZjMmUzNTU2ODcxMmY0ZWZlNTQ1NTljMDFjOCIsIm4iOiJteXRva2VuIiwiaWQiOjF9',
    },
  ],
})

export type AuthTokenWithSecret = Schema.Schema.Type<typeof AuthTokenWithSecretSchema>

export const CreditsInnerSchema = Schema.Struct({
  amount: Schema.Number,
  dimensionId: Schema.String,
  dimensionName: Schema.String,
}).annotate({
  jsonSchemaExamples: [
    { amount: 7.386281948385884, dimensionId: 'dimensionId', dimensionName: 'dimensionName' },
  ],
})

export type CreditsInner = Schema.Schema.Type<typeof CreditsInnerSchema>

export const UsagesInnerSchema = Schema.Struct({
  activeSeries: Schema.optionalKey(Schema.Number),
  activeUsers: Schema.optionalKey(Schema.Number),
  anonymousUsers: Schema.optionalKey(Schema.Number),
  attributedCost: Schema.optionalKey(Schema.Number),
  attributedUsage: Schema.optionalKey(Schema.Number),
  browserUsage: Schema.optionalKey(Schema.Number),
  credits: Schema.optionalKey(Schema.Array(CreditsInnerSchema)),
  dpm: Schema.optionalKey(Schema.Number),
  grafanaUsage: Schema.optionalKey(Schema.Number),
  id: Schema.Number,
  incidentUsage: Schema.optionalKey(Schema.Number),
  ingestUsage: Schema.optionalKey(Schema.Number),
  isProrated: Schema.Boolean,
  onCallUsage: Schema.optionalKey(Schema.Number),
  periodEnd: Schema.String,
  periodStart: Schema.String,
  protocolUsage: Schema.optionalKey(Schema.Number),
  queryUsage: Schema.optionalKey(Schema.Number),
  stackId: Schema.Number,
  totalUsage: Schema.Number,
  stackName: Schema.String,
  stackLabels: Schema.Struct({}),
}).annotate({
  jsonSchemaExamples: [
    {
      dpm: 1.2315135367772556,
      ingestUsage: 7.457744773683766,
      onCallUsage: 1.1730742509559433,
      stackId: 9.965781217890562,
      stackName: 'stackName',
      activeUsers: 7.061401241503109,
      protocolUsage: 4.965218492984954,
      anonymousUsers: 9.301444243932576,
      attributedUsage: 2.027123023002322,
      grafanaUsage: 1.0246457001441578,
      browserUsage: 4.145608029883936,
      stackLabels: '{}',
      attributedCost: 3.616076749251911,
      credits: [
        { amount: 7.386281948385884, dimensionId: 'dimensionId', dimensionName: 'dimensionName' },
        { amount: 7.386281948385884, dimensionId: 'dimensionId', dimensionName: 'dimensionName' },
      ],
      queryUsage: 5.025004791520295,
      incidentUsage: 6.84685269835264,
      totalUsage: 9.369310271410669,
      id: 1.4894159098541704,
      activeSeries: 2.3021358869347655,
      periodStart: 'periodStart',
      isProrated: true,
      periodEnd: 'periodEnd',
    },
  ],
})

export type UsagesInner = Schema.Schema.Type<typeof UsagesInnerSchema>

export const BilledUsageSchema = Schema.Struct({
  id: Schema.Number,
  periodStart: Schema.String,
  periodEnd: Schema.String,
  notes: Schema.String,
  description: Schema.String,
  overage: Schema.Number,
  dimensionId: Schema.Literals([
    'agent-generations',
    'ai-tokens',
    'app-o11y',
    'assistant',
    'db-o11y-hosts',
    'fe-o11y',
    'fe-o11y-session-replay',
    'ge-instances',
    'ge-users',
    'hg',
    'hg-plugin-users',
    'hl',
    'hl-process',
    'hl-query',
    'hl-retention',
    'hm',
    'hm-graphite',
    'hm-query',
    'hp',
    'hp-process',
    'hp-retention',
    'ht',
    'ht-process',
    'ht-retention',
    'infra-o11y-containers',
    'infra-o11y-hosts',
    'irm',
    'k6-ip',
    'k6-vuh',
    'marketplace-plugin-users',
    'sm',
    'sm-browser',
  ]),
  orgRates: Schema.Unknown,
  totalUsage: Schema.Number,
  amountDue: Schema.Number,
  dimensionName: Schema.String,
  includedUsage: Schema.Number,
  unit: Schema.String,
  usages: Schema.Array(UsagesInnerSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      notes: 'notes',
      description: 'description',
      dimensionName: 'dimensionName',
      amountDue: 5.962133916683182,
      orgRates: '',
      unit: 'unit',
      dimensionId: 'agent-generations',
      totalUsage: 1.4658129805029452,
      id: 0.8008281904610115,
      usages: [
        {
          dpm: 1.2315135367772556,
          ingestUsage: 7.457744773683766,
          onCallUsage: 1.1730742509559433,
          stackId: 9.965781217890562,
          stackName: 'stackName',
          activeUsers: 7.061401241503109,
          protocolUsage: 4.965218492984954,
          anonymousUsers: 9.301444243932576,
          attributedUsage: 2.027123023002322,
          grafanaUsage: 1.0246457001441578,
          browserUsage: 4.145608029883936,
          stackLabels: '{}',
          attributedCost: 3.616076749251911,
          credits: [
            {
              amount: 7.386281948385884,
              dimensionId: 'dimensionId',
              dimensionName: 'dimensionName',
            },
            {
              amount: 7.386281948385884,
              dimensionId: 'dimensionId',
              dimensionName: 'dimensionName',
            },
          ],
          queryUsage: 5.025004791520295,
          incidentUsage: 6.84685269835264,
          totalUsage: 9.369310271410669,
          id: 1.4894159098541704,
          activeSeries: 2.3021358869347655,
          periodStart: 'periodStart',
          isProrated: true,
          periodEnd: 'periodEnd',
        },
        {
          dpm: 1.2315135367772556,
          ingestUsage: 7.457744773683766,
          onCallUsage: 1.1730742509559433,
          stackId: 9.965781217890562,
          stackName: 'stackName',
          activeUsers: 7.061401241503109,
          protocolUsage: 4.965218492984954,
          anonymousUsers: 9.301444243932576,
          attributedUsage: 2.027123023002322,
          grafanaUsage: 1.0246457001441578,
          browserUsage: 4.145608029883936,
          stackLabels: '{}',
          attributedCost: 3.616076749251911,
          credits: [
            {
              amount: 7.386281948385884,
              dimensionId: 'dimensionId',
              dimensionName: 'dimensionName',
            },
            {
              amount: 7.386281948385884,
              dimensionId: 'dimensionId',
              dimensionName: 'dimensionName',
            },
          ],
          queryUsage: 5.025004791520295,
          incidentUsage: 6.84685269835264,
          totalUsage: 9.369310271410669,
          id: 1.4894159098541704,
          activeSeries: 2.3021358869347655,
          periodStart: 'periodStart',
          isProrated: true,
          periodEnd: 'periodEnd',
        },
      ],
      includedUsage: 5.637376656633329,
      periodStart: 'periodStart',
      periodEnd: 'periodEnd',
      overage: 6.027456183070403,
    },
  ],
})

export type BilledUsage = Schema.Schema.Type<typeof BilledUsageSchema>

export const ErrorConflictSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['Invalid arguments: wrong or missing parameters'],
    }),
  ),
  code: Schema.optionalKey(Schema.Literal('Conflict')),
}).annotate({
  jsonSchemaExamples: [
    { code: 'Conflict', message: 'Invalid arguments: wrong or missing parameters' },
  ],
})

export type ErrorConflict = Schema.Schema.Type<typeof ErrorConflictSchema>

export const ErrorForbiddenSchema = Schema.Struct({
  message: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Forbidden'] })),
  code: Schema.optionalKey(Schema.Literal('Forbidden')),
}).annotate({ jsonSchemaExamples: [{ code: 'Forbidden', message: 'Forbidden' }] })

export type ErrorForbidden = Schema.Schema.Type<typeof ErrorForbiddenSchema>

export const ErrorInvalidCredentialsSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Login Required or invalid credentials'] }),
  ),
  code: Schema.optionalKey(Schema.Literal('InvalidCredentials')),
}).annotate({
  jsonSchemaExamples: [
    { code: 'InvalidCredentials', message: 'Login Required or invalid credentials' },
  ],
})

export type ErrorInvalidCredentials = Schema.Schema.Type<typeof ErrorInvalidCredentialsSchema>

export const ErrorNotFoundSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Element not found'] }),
  ),
  code: Schema.optionalKey(Schema.Literal('NotFound')),
}).annotate({ jsonSchemaExamples: [{ code: 'NotFound', message: 'Element not found' }] })

export type ErrorNotFound = Schema.Schema.Type<typeof ErrorNotFoundSchema>

export const ErrorServiceUnavailableSchema = Schema.Struct({
  message: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Service is currently unavailable'] }),
  ),
  code: Schema.optionalKey(Schema.Literal('ServiceUnavailable')),
}).annotate({
  jsonSchemaExamples: [{ code: 'ServiceUnavailable', message: 'Service is currently unavailable' }],
})

export type ErrorServiceUnavailable = Schema.Schema.Type<typeof ErrorServiceUnavailableSchema>

export const LinksInnerSchema = Schema.Struct({ rel: Schema.String, href: Schema.String }).annotate(
  { jsonSchemaExamples: [{ rel: 'rel', href: 'href' }] },
)

export type LinksInner = Schema.Schema.Type<typeof LinksInnerSchema>

export const FormattedApiInstanceSchema = Schema.Struct({
  alertCnt: Schema.Number,
  alertQuota: Schema.Number,
  amInstanceGeneratorUrl: Schema.String,
  amInstanceGeneratorUrlDatasource: Schema.String,
  amInstanceId: Schema.Number.check(Schema.isInt()),
  amInstanceName: Schema.String,
  amInstanceStatus: Schema.Literals(['active', 'deleted', 'suspended', 'unknown']),
  amInstanceUrl: Schema.String,
  amInstanceClusterId: Schema.Number.check(Schema.isInt()),
  billingActiveUsers: Schema.Number,
  billingEndDate: Schema.NullOr(Schema.String),
  billingGrafanaActiveUsers: Schema.Number,
  billingOnCallActiveUsers: Schema.Number,
  billingStartDate: Schema.String,
  clusterId: Schema.Number.check(Schema.isInt()),
  clusterName: Schema.String,
  clusterSlug: Schema.String,
  createdAt: Schema.String,
  createdBy: Schema.String,
  currentActiveAdminUsers: Schema.Number,
  currentActiveEditorUsers: Schema.Number,
  currentActiveUsers: Schema.Number,
  currentActiveViewerUsers: Schema.Number,
  customAuth: Schema.Boolean,
  customDomain: Schema.Boolean,
  dailyAdminCnt: Schema.Number,
  dailyEditorCnt: Schema.Number,
  dailyUserCnt: Schema.Number,
  dailyViewerCnt: Schema.Number,
  dashboardCnt: Schema.Number,
  dashboardQuota: Schema.Number,
  datasourceCnts: Schema.Struct({}),
  description: Schema.String,
  gateway: Schema.String,
  hlInstanceCurrentUsage: Schema.Number,
  hlInstanceBillingUsage: Schema.Number,
  hlInstanceId: Schema.Number.check(Schema.isInt()),
  hlInstanceName: Schema.String,
  hlInstanceStatus: Schema.Literals(['active', 'deleted', 'suspended', 'unknown']),
  hlInstanceUrl: Schema.String,
  hlInstanceClusterId: Schema.Number.check(Schema.isInt()),
  hmInstanceGraphiteCurrentUsage: Schema.Number,
  hmInstanceGraphiteBillingUsage: Schema.Number,
  hmInstanceGraphiteId: Schema.Number.check(Schema.isInt()),
  hmInstanceGraphiteName: Schema.String,
  hmInstanceGraphiteStatus: Schema.Literals(['active', 'deleted', 'suspended', 'unknown']),
  hmInstanceGraphiteType: Schema.String,
  hmInstanceGraphiteUrl: Schema.String,
  hmInstancePromClusterId: Schema.Number.check(Schema.isInt()),
  hmInstancePromCurrentActiveSeries: Schema.NullOr(Schema.Number),
  hmInstancePromCurrentUsage: Schema.Number,
  hmInstancePromBillingUsage: Schema.Number,
  hmInstancePromId: Schema.Number.check(Schema.isInt()),
  hmInstancePromName: Schema.String,
  hmInstancePromStatus: Schema.Literals(['active', 'deleted', 'suspended', 'unknown']),
  hmInstancePromUrl: Schema.String,
  hmInstanceGraphiteClusterId: Schema.Number.check(Schema.isInt()),
  htInstanceId: Schema.Number.check(Schema.isInt()),
  htInstanceName: Schema.String,
  htInstanceStatus: Schema.Literals(['active', 'deleted', 'suspended', 'unknown']),
  htInstanceUrl: Schema.String,
  htInstanceClusterId: Schema.Number.check(Schema.isInt()),
  htInstanceCurrentUsage: Schema.Number,
  htInstanceBillingUsage: Schema.Number,
  hpInstanceId: Schema.Number.check(Schema.isInt()),
  hpInstanceName: Schema.String,
  hpInstanceStatus: Schema.Literals(['active', 'deleted', 'suspended', 'unknown']),
  hpInstanceUrl: Schema.String,
  hpInstanceClusterId: Schema.Number.check(Schema.isInt()),
  hpInstanceCurrentUsage: Schema.Number,
  hpInstanceBillingUsage: Schema.Number,
  id: Schema.Number.check(Schema.isInt()),
  incident: Schema.Number,
  labels: Schema.optionalKey(Schema.Struct({})),
  machineLearning: Schema.Number,
  name: Schema.String,
  orgId: Schema.Number.check(Schema.isInt()),
  orgName: Schema.String,
  orgSlug: Schema.String,
  orgCreatedAt: Schema.String,
  plan: Schema.Literals([
    'advanced',
    'basic',
    'basic-prom',
    'bundled',
    'enterprise',
    'fedramp',
    'fog',
    'free',
    'free-trial',
    'gcloud',
    'logsdemo',
    'payg',
    'starter',
    'starter-prom',
    'trial',
  ]),
  planName: Schema.String,
  regionId: Schema.Number.check(Schema.isInt()),
  regionSlug: Schema.String,
  regionPublicName: Schema.String,
  provider: Schema.String,
  providerRegion: Schema.String,
  runningVersion: Schema.String,
  slug: Schema.String,
  ssl: Schema.Boolean,
  status: Schema.Literals([
    'active',
    'archived',
    'archiving',
    'deleted',
    'deleting',
    'migrated',
    'migrating',
    'paused',
    'pending',
    'restoring',
    'starting',
    'suspended',
    'suspending',
    'unknown',
  ]),
  support: Schema.Boolean,
  trial: Schema.Number,
  trialExpiresAt: Schema.NullOr(Schema.String),
  updatedAt: Schema.NullOr(Schema.String),
  updatedBy: Schema.NullOr(Schema.String),
  statusUpdatedAt: Schema.optionalKey(Schema.NullOr(Schema.String)),
  url: Schema.String,
  userQuota: Schema.Number,
  version: Schema.String,
  versionIssueLink: Schema.optionalKey(Schema.String),
  agentManagementInstanceId: Schema.Number.check(Schema.isInt()),
  agentManagementInstanceUrl: Schema.String,
  agentManagementInstanceName: Schema.String,
  agentManagementInstanceStatus: Schema.Literals(['active', 'deleted', 'suspended', 'unknown']),
  agentManagementInstanceClusterId: Schema.Number.check(Schema.isInt()),
  config: Schema.optionalKey(Schema.Struct({})),
  type: Schema.Literal('grafana'),
  stackType: Schema.String,
  k6OrgId: Schema.NullOr(Schema.Number.check(Schema.isInt())),
  machineLearningLogsToken: Schema.String,
  usageStatsId: Schema.String,
  regionStackStateServiceUrl: Schema.String,
  regionSyntheticMonitoringApiUrl: Schema.String,
  regionInsightsApiUrl: Schema.String,
  regionIntegrationsApiUrl: Schema.String,
  regionHostedExportersApiUrl: Schema.String,
  regionMachineLearningApiUrl: Schema.String,
  regionLLMGatewayUrl: Schema.String,
  regionAssistantUrl: Schema.String,
  regionSigilUrl: Schema.String,
  regionAgentO11YUrl: Schema.String,
  links: Schema.Array(LinksInnerSchema),
  deleteProtection: Schema.Boolean,
}).annotate({
  jsonSchemaExamples: [
    {
      hmInstancePromName: 'hmInstancePromName',
      hmInstanceGraphiteType: 'hmInstanceGraphiteType',
      regionMachineLearningApiUrl: 'regionMachineLearningApiUrl',
      regionSigilUrl: 'regionSigilUrl',
      versionIssueLink: 'versionIssueLink',
      deleteProtection: true,
      customAuth: true,
      planName: 'planName',
      hmInstanceGraphiteStatus: 'active',
      type: 'grafana',
      currentActiveEditorUsers: 2.027123023002322,
      ssl: true,
      userQuota: 3.0576100241049344,
      id: 6,
      stackType: 'stackType',
      plan: 'advanced',
      hlInstanceBillingUsage: 5.025004791520295,
      agentManagementInstanceStatus: 'active',
      htInstanceClusterId: 5,
      alertCnt: 0.8008281904610115,
      datasourceCnts: '{}',
      hmInstanceGraphiteBillingUsage: 8.762042012749001,
      version: 'version',
      billingStartDate: 'billingStartDate',
      hmInstancePromClusterId: 6,
      hlInstanceStatus: 'active',
      labels: '{}',
      orgCreatedAt: 'orgCreatedAt',
      amInstanceStatus: 'active',
      clusterSlug: 'clusterSlug',
      htInstanceUrl: 'htInstanceUrl',
      regionIntegrationsApiUrl: 'regionIntegrationsApiUrl',
      hmInstancePromId: 2,
      status: 'active',
      htInstanceCurrentUsage: 6.704019297950036,
      orgId: 8,
      hmInstanceGraphiteId: 9,
      clusterName: 'clusterName',
      k6OrgId: 3,
      currentActiveUsers: 4.145608029883936,
      hpInstanceUrl: 'hpInstanceUrl',
      dailyAdminCnt: 1.2315135367772556,
      url: 'url',
      billingOnCallActiveUsers: 7.061401241503109,
      hmInstancePromUrl: 'hmInstancePromUrl',
      machineLearningLogsToken: 'machineLearningLogsToken',
      regionSyntheticMonitoringApiUrl: 'regionSyntheticMonitoringApiUrl',
      regionStackStateServiceUrl: 'regionStackStateServiceUrl',
      hmInstanceGraphiteClusterId: 6,
      hpInstanceId: 3,
      config: '{}',
      usageStatsId: 'usageStatsId',
      orgSlug: 'orgSlug',
      amInstanceGeneratorUrlDatasource: 'amInstanceGeneratorUrlDatasource',
      regionLLMGatewayUrl: 'regionLLMGatewayUrl',
      hmInstanceGraphiteCurrentUsage: 6.683562403749608,
      hlInstanceCurrentUsage: 4.965218492984954,
      dailyViewerCnt: 6.84685269835264,
      statusUpdatedAt: 'statusUpdatedAt',
      hlInstanceId: 9,
      agentManagementInstanceUrl: 'agentManagementInstanceUrl',
      agentManagementInstanceName: 'agentManagementInstanceName',
      regionAssistantUrl: 'regionAssistantUrl',
      trial: 3.0205796992916243,
      createdAt: 'createdAt',
      hmInstancePromCurrentActiveSeries: 3.5571952270680973,
      runningVersion: 'runningVersion',
      amInstanceId: 1,
      links: [
        { rel: 'rel', href: 'href' },
        { rel: 'rel', href: 'href' },
      ],
      amInstanceGeneratorUrl: 'amInstanceGeneratorUrl',
      hpInstanceStatus: 'active',
      slug: 'slug',
      updatedAt: 'updatedAt',
      htInstanceBillingUsage: 3.353193347011243,
      agentManagementInstanceId: 7,
      orgName: 'orgName',
      updatedBy: 'updatedBy',
      htInstanceName: 'htInstanceName',
      trialExpiresAt: 'trialExpiresAt',
      amInstanceUrl: 'amInstanceUrl',
      billingActiveUsers: 5.637376656633329,
      billingGrafanaActiveUsers: 2.3021358869347655,
      hmInstancePromStatus: 'active',
      regionInsightsApiUrl: 'regionInsightsApiUrl',
      regionHostedExportersApiUrl: 'regionHostedExportersApiUrl',
      customDomain: true,
      dailyUserCnt: 1.4894159098541704,
      amInstanceName: 'amInstanceName',
      dashboardQuota: 1.1730742509559433,
      regionPublicName: 'regionPublicName',
      billingEndDate: 'billingEndDate',
      name: 'name',
      hlInstanceUrl: 'hlInstanceUrl',
      hlInstanceClusterId: 9,
      support: true,
      hpInstanceBillingUsage: 7.058770351582356,
      description: 'description',
      clusterId: 9,
      dailyEditorCnt: 1.0246457001441578,
      alertQuota: 6.027456183070403,
      machineLearning: 4.652396432933246,
      currentActiveViewerUsers: 7.386281948385884,
      hlInstanceName: 'hlInstanceName',
      hmInstanceGraphiteName: 'hmInstanceGraphiteName',
      hpInstanceName: 'hpInstanceName',
      provider: 'provider',
      hmInstancePromBillingUsage: 1.284659006116532,
      currentActiveAdminUsers: 3.616076749251911,
      regionAgentO11YUrl: 'regionAgentO11YUrl',
      htInstanceId: 6,
      regionSlug: 'regionSlug',
      dashboardCnt: 7.457744773683766,
      htInstanceStatus: 'active',
      agentManagementInstanceClusterId: 5,
      hmInstanceGraphiteUrl: 'hmInstanceGraphiteUrl',
      hpInstanceCurrentUsage: 0.8851374739011653,
      providerRegion: 'providerRegion',
      createdBy: 'createdBy',
      regionId: 7,
      hpInstanceClusterId: 7,
      amInstanceClusterId: 5,
      hmInstancePromCurrentUsage: 6.965117697638846,
      incident: 0.10263654006109402,
      gateway: 'gateway',
    },
  ],
})

export type FormattedApiInstance = Schema.Schema.Type<typeof FormattedApiInstanceSchema>

export const LinksInner1Schema = Schema.Struct({
  rel: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('self'))),
  href: Schema.String,
}).annotate({ jsonSchemaExamples: [{ rel: 'self', href: 'href' }] })

export type LinksInner1 = Schema.Schema.Type<typeof LinksInner1Schema>

export const FormattedApiInstancePluginSchema = Schema.Struct({
  id: Schema.Number,
  instanceId: Schema.Number,
  instanceUrl: Schema.String,
  instanceSlug: Schema.String,
  pluginId: Schema.Number,
  pluginSlug: Schema.String,
  pluginName: Schema.String,
  version: Schema.String,
  latestVersion: Schema.String,
  createdAt: Schema.String,
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  links: Schema.Array(LinksInner1Schema),
}).annotate({
  jsonSchemaExamples: [
    {
      createdAt: 'createdAt',
      instanceId: 6.027456183070403,
      pluginSlug: 'pluginSlug',
      pluginName: 'pluginName',
      latestVersion: 'latestVersion',
      pluginId: 1.4658129805029452,
      instanceSlug: 'instanceSlug',
      links: [
        { rel: 'self', href: 'href' },
        { rel: 'self', href: 'href' },
      ],
      id: 0.8008281904610115,
      version: 'version',
      instanceUrl: 'instanceUrl',
      updatedAt: '2000-01-23T04:56:07.000+00:00',
    },
  ],
})

export type FormattedApiInstancePlugin = Schema.Schema.Type<typeof FormattedApiInstancePluginSchema>

export const FormattedApiInstanceReadinessSchema = Schema.Struct({
  ready: Schema.Boolean,
}).annotate({ jsonSchemaExamples: [{ ready: true }] })

export type FormattedApiInstanceReadiness = Schema.Schema.Type<
  typeof FormattedApiInstanceReadinessSchema
>

export const FormattedApiOrgPublicAllowGCloudTrialSchema = Schema.Union([
  Schema.Boolean,
  Schema.Number,
])

export type FormattedApiOrgPublicAllowGCloudTrial = Schema.Schema.Type<
  typeof FormattedApiOrgPublicAllowGCloudTrialSchema
>

export const CurrentSchema = Schema.Struct({
  product: Schema.NullOr(Schema.Unknown),
  isTrial: Schema.Boolean,
  startDate: Schema.NullOr(Schema.Unknown),
  endDate: Schema.NullOr(Schema.Unknown),
  payload: Schema.Struct({}),
  plan: Schema.NullOr(Schema.Unknown),
  publicName: Schema.NullOr(Schema.Unknown),
  enterprisePluginsAdded: Schema.Boolean,
  planBillingCycle: Schema.NullOr(Schema.Unknown),
}).annotate({
  jsonSchemaExamples: [
    {
      product: '',
      endDate: '',
      payload: '{}',
      publicName: '',
      planBillingCycle: '',
      enterprisePluginsAdded: true,
      isTrial: true,
      plan: '',
      startDate: '',
    },
  ],
})

export type Current = Schema.Schema.Type<typeof CurrentSchema>

export const SubscriptionsAnyOfSchema = Schema.Struct({
  current: CurrentSchema,
  next: Schema.NullOr(Schema.Unknown),
}).annotate({
  jsonSchemaExamples: [
    {
      next: '',
      current: {
        product: '',
        endDate: '',
        payload: '{}',
        publicName: '',
        planBillingCycle: '',
        enterprisePluginsAdded: true,
        isTrial: true,
        plan: '',
        startDate: '',
      },
    },
  ],
})

export type SubscriptionsAnyOf = Schema.Schema.Type<typeof SubscriptionsAnyOfSchema>

export const PayloadSchema = Schema.StructWithRest(
  Schema.Struct({
    withAddons: Schema.optionalKey(Schema.Array(Schema.String)),
    licenseAllPlugins: Schema.optionalKey(Schema.Boolean),
    caseId: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['withAddons', 'licenseAllPlugins', 'caseId'].includes(key) ||
        Schema.is(Schema.toEncoded(Schema.Unknown))(value),
    ),
  ),
)

export type Payload = Schema.Schema.Type<typeof PayloadSchema>

export const Current1Schema = Schema.Struct({
  product: Schema.Literals([
    'grafana-cloud-advanced',
    'grafana-cloud-fedramp',
    'grafana-cloud-free',
    'grafana-cloud-pro',
    'grafana-cloud-ss-advanced',
  ]),
  isTrial: Schema.Boolean,
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  endDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  payload: PayloadSchema,
  plan: Schema.NullOr(Schema.String),
  publicName: Schema.NullOr(Schema.String),
  enterprisePluginsAdded: Schema.Boolean,
  planBillingCycle: Schema.String,
})

export type Current1 = Schema.Schema.Type<typeof Current1Schema>

export const NextSchema = Schema.Struct({
  product: Schema.Literals([
    'grafana-cloud-advanced',
    'grafana-cloud-fedramp',
    'grafana-cloud-free',
    'grafana-cloud-pro',
    'grafana-cloud-ss-advanced',
  ]),
  payload: PayloadSchema,
  plan: Schema.NullOr(Schema.String),
  publicName: Schema.NullOr(Schema.String),
})

export type Next = Schema.Schema.Type<typeof NextSchema>

export const SubscriptionsAnyOf1Schema = Schema.Struct({
  current: Current1Schema,
  next: NextSchema,
})

export type SubscriptionsAnyOf1 = Schema.Schema.Type<typeof SubscriptionsAnyOf1Schema>

export const Current2Schema = Schema.Struct({
  product: Schema.Literals([
    'grafana-cloud-advanced',
    'grafana-cloud-fedramp',
    'grafana-cloud-free',
    'grafana-cloud-pro',
    'grafana-cloud-ss-advanced',
  ]),
  isTrial: Schema.Boolean,
  startDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  endDate: Schema.NullOr(Schema.Unknown),
  payload: PayloadSchema,
  plan: Schema.NullOr(Schema.String),
  publicName: Schema.NullOr(Schema.String),
  enterprisePluginsAdded: Schema.Boolean,
  planBillingCycle: Schema.String,
})

export type Current2 = Schema.Schema.Type<typeof Current2Schema>

export const SubscriptionsAnyOf2Schema = Schema.Struct({
  current: Current2Schema,
  next: Schema.NullOr(Schema.Unknown),
})

export type SubscriptionsAnyOf2 = Schema.Schema.Type<typeof SubscriptionsAnyOf2Schema>

export const SubscriptionsSchema = Schema.Union([
  SubscriptionsAnyOfSchema,
  SubscriptionsAnyOf1Schema,
  SubscriptionsAnyOf2Schema,
])

export type Subscriptions = Schema.Schema.Type<typeof SubscriptionsSchema>

export const FormattedApiOrgPublicSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  slug: Schema.String,
  name: Schema.String,
  url: Schema.String,
  createdAt: Schema.String,
  createdBy: Schema.NullOr(Schema.String),
  updatedAt: Schema.NullOr(Schema.String),
  updatedBy: Schema.NullOr(Schema.String),
  avatar: Schema.NullOr(Schema.String),
  isource: Schema.NullOr(Schema.String),
  osource: Schema.NullOr(Schema.String),
  isStaff: Schema.Boolean,
  checksPerMonth: Schema.Number,
  wpPlan: Schema.String,
  hgInstanceLimit: Schema.Number,
  hmInstanceLimit: Schema.Number,
  hlInstanceLimit: Schema.Number,
  userQuota: Schema.Number,
  supportPlan: Schema.String,
  creditApproved: Schema.Number,
  msaSignedAt: Schema.NullOr(Schema.String),
  msaSignedBy: Schema.NullOr(Schema.String),
  enterprisePlugins: Schema.Number,
  licenseProducts: Schema.Array(Schema.String),
  grafanaCloud: Schema.Literals([0, 1, 11, 2, 31, 4, 41, 6, 9]),
  privacy: Schema.String,
  reseller: Schema.String,
  resellerId: Schema.NullOr(Schema.Number),
  resellerName: Schema.NullOr(Schema.String),
  emergencySupport: Schema.Boolean,
  gcloudMonthlyCost: Schema.Number,
  hgUsage: Schema.Number,
  hgCurrentActiveUsers: Schema.Number,
  hgGrafanaUsage: Schema.Number,
  hgOnCallUsage: Schema.Number,
  hmUsage: Schema.Number,
  hmCurrentUsage: Schema.Number,
  hmGraphiteUsage: Schema.Number,
  hlUsage: Schema.Number,
  hlRetentionUsage: Schema.Number,
  htUsage: Schema.Number,
  hpUsage: Schema.Number,
  irmUsage: Schema.Number,
  k6VuhUsage: Schema.Number,
  k6IPUsage: Schema.Number,
  feO11YUsage: Schema.Number,
  appO11YUsage: Schema.Number,
  smUsage: Schema.Number,
  infraO11YHostsUsage: Schema.Number,
  infraO11YContainersUsage: Schema.Number,
  geUsersUsage: Schema.Number,
  geInstancesUsage: Schema.Number,
  smBrowserUsage: Schema.Number,
  awsMarketplaceSupport: Schema.Number,
  trialStartDate: Schema.NullOr(Schema.String),
  trialEndDate: Schema.NullOr(Schema.String),
  trialLengthDays: Schema.NullOr(Schema.Number),
  trialNoticeDate: Schema.NullOr(Schema.String),
  cancellationDate: Schema.NullOr(Schema.String),
  retainedStackId: Schema.Number.check(Schema.isInt()),
  allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
  pluginSignatureType: Schema.String,
  contractType: Schema.String,
  contractTypeId: Schema.Literals([0, 1, 2]),
  liveChatEnabled: Schema.Boolean,
  kapaDeflectorEnabled: Schema.Boolean,
  disableTokenExpirationEmails: Schema.Boolean,
  maxTokenExpirationDays: Schema.Number,
  mfaRequired: Schema.optionalKey(Schema.Boolean),
  mfaAdminRecoveryOnly: Schema.optionalKey(Schema.Boolean),
  links: Schema.Array(LinksInnerSchema),
  subscriptions: SubscriptionsSchema,
}).annotate({
  jsonSchemaExamples: [
    {
      grafanaCloud: 3.616076749251911,
      infraO11YContainersUsage: 2.8841621266687802,
      subscriptions: {
        next: '',
        current: {
          product: '',
          endDate: '',
          payload: '{}',
          publicName: '',
          planBillingCycle: '',
          enterprisePluginsAdded: true,
          isTrial: true,
          plan: '',
          startDate: '',
        },
      },
      contractType: 'contractType',
      k6IPUsage: 9.018348186070783,
      trialNoticeDate: 'trialNoticeDate',
      hgCurrentActiveUsers: 1.2315135367772556,
      createdAt: 'createdAt',
      msaSignedBy: 'msaSignedBy',
      pluginSignatureType: 'pluginSignatureType',
      userQuota: 2.3021358869347655,
      kapaDeflectorEnabled: true,
      hmInstanceLimit: 5.962133916683182,
      links: [
        { rel: 'rel', href: 'href' },
        { rel: 'rel', href: 'href' },
      ],
      id: 0,
      gcloudMonthlyCost: 4.145608029883936,
      slug: 'slug',
      updatedAt: 'updatedAt',
      updatedBy: 'updatedBy',
      isStaff: true,
      resellerName: 'resellerName',
      hgOnCallUsage: 1.4894159098541704,
      geUsersUsage: 6.778324963048013,
      trialLengthDays: 3.353193347011243,
      htUsage: 9.965781217890562,
      osource: 'osource',
      resellerId: 2.027123023002322,
      hgGrafanaUsage: 1.0246457001441578,
      disableTokenExpirationEmails: true,
      msaSignedAt: 'msaSignedAt',
      smUsage: 6.965117697638846,
      name: 'name',
      k6VuhUsage: 8.762042012749001,
      isource: 'isource',
      allowGCloudTrial: true,
      supportPlan: 'supportPlan',
      appO11YUsage: 3.5571952270680973,
      geInstancesUsage: 6.878052220127876,
      wpPlan: 'wpPlan',
      mfaAdminRecoveryOnly: true,
      privacy: 'privacy',
      checksPerMonth: 6.027456183070403,
      hlUsage: 4.965218492984954,
      hgUsage: 7.386281948385884,
      smBrowserUsage: 5.944895607614016,
      liveChatEnabled: true,
      maxTokenExpirationDays: 0.8851374739011653,
      licenseProducts: ['licenseProducts', 'licenseProducts'],
      irmUsage: 6.683562403749608,
      hlInstanceLimit: 5.637376656633329,
      emergencySupport: true,
      mfaRequired: true,
      infraO11YHostsUsage: 1.284659006116532,
      cancellationDate: 'cancellationDate',
      awsMarketplaceSupport: 6.704019297950036,
      hgInstanceLimit: 1.4658129805029452,
      hmCurrentUsage: 7.457744773683766,
      trialStartDate: 'trialStartDate',
      enterprisePlugins: 9.301444243932576,
      hlRetentionUsage: 5.025004791520295,
      reseller: 'reseller',
      avatar: 'avatar',
      retainedStackId: 3,
      url: 'url',
      contractTypeId: 7.143538047012306,
      hpUsage: 9.369310271410669,
      trialEndDate: 'trialEndDate',
      createdBy: 'createdBy',
      hmGraphiteUsage: 1.1730742509559433,
      hmUsage: 6.84685269835264,
      creditApproved: 7.061401241503109,
      feO11YUsage: 6.438423552598547,
    },
  ],
})

export type FormattedApiOrgPublic = Schema.Schema.Type<typeof FormattedApiOrgPublicSchema>

export const FormattedApiOrgSettingsSchema = Schema.Struct({
  aiDataSharingOptOut: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  disableTokenExpirationEmails: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  maxTokenExpirationDays: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  mfaAdminRecoveryOnly: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  mfaRequired: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allowedInviteDomains: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
}).annotate({
  jsonSchemaExamples: [
    {
      aiDataSharingOptOut: true,
      mfaAdminRecoveryOnly: true,
      allowedInviteDomains: ['allowedInviteDomains', 'allowedInviteDomains'],
      maxTokenExpirationDays: 0.8008281904610115,
      disableTokenExpirationEmails: true,
      mfaRequired: true,
    },
  ],
})

export type FormattedApiOrgSettings = Schema.Schema.Type<typeof FormattedApiOrgSettingsSchema>

export const FormattedApiOrgStackRegionSchema = Schema.Struct({
  id: Schema.Number,
  stackRegionId: Schema.Number,
  orgId: Schema.Number,
  createdAt: Schema.String,
  updatedAt: Schema.NullOr(Schema.String),
}).annotate({
  jsonSchemaExamples: [
    {
      createdAt: 'createdAt',
      id: 0.8008281904610115,
      orgId: 1.4658129805029452,
      stackRegionId: 6.027456183070403,
      updatedAt: 'updatedAt',
    },
  ],
})

export type FormattedApiOrgStackRegion = Schema.Schema.Type<typeof FormattedApiOrgStackRegionSchema>

export const AuthorSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "Author's name." })),
  email: Schema.optionalKey(Schema.String.annotate({ description: "Author's name." })),
  url: Schema.optionalKey(Schema.String.annotate({ description: "Link to author's website." })),
}).annotate({
  description: 'Information about the plugin author.',
  jsonSchemaExamples: [{ name: 'name', email: 'email', url: 'url' }],
})

export type Author = Schema.Schema.Type<typeof AuthorSchema>

export const BuildSchema = Schema.Struct({
  time: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Time when the plugin was built, as a Unix timestamp.' }),
  ),
  repo: Schema.optionalKey(Schema.String),
  branch: Schema.optionalKey(
    Schema.String.annotate({ description: 'Git branch the plugin was built from.' }),
  ),
  hash: Schema.optionalKey(
    Schema.String.annotate({ description: 'Git hash of the commit the plugin was built from' }),
  ),
  number: Schema.optionalKey(Schema.Number),
  pr: Schema.optionalKey(
    Schema.Number.annotate({ description: 'GitHub pull request the plugin was built from' }),
  ),
  build: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Build job number used to build this plugin.' }),
  ),
}).annotate({
  description: 'Build information.',
  jsonSchemaExamples: [
    {
      number: 7.386281948385884,
      pr: 1.2315135367772556,
      build: 1.0246457001441578,
      repo: 'repo',
      time: 4.145608029883936,
      branch: 'branch',
      hash: 'hash',
    },
  ],
})

export type Build = Schema.Schema.Type<typeof BuildSchema>

export const LinksInner2Schema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Display name of the link. Special names with predefined behavior: <br/>• `documentation` - sets Documentation link on plugins detail page<br/>• `repository` - used to determine and link to repository of the plugin<br/>• `license` - sets License link on plugins detail page. **Required for marketplace plugins**<br/>• `privacy` - sets Privacy link on plugins detail page. **Required for marketplace plugins**<br/>• `raise issue` - sets `Raise an Issue` link on plugins detail page<br/>• `sponsorship` - sets `Sponsor this developer` link on plugins detail page to direct users to how they can support your work',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL value to use for this specific link.' }),
  ),
  target: Schema.optionalKey(
    Schema.Literals(['_blank', '_parent', '_self', '_top']).annotate({
      description: 'A string that indicates where to display the linked resource',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ name: 'name', url: 'url', target: '_blank' }] })

export type LinksInner2 = Schema.Schema.Type<typeof LinksInner2Schema>

export const LogosSchema = Schema.Struct({
  small: Schema.String.annotate({
    description:
      'Link to the "small" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
  }),
  large: Schema.String.annotate({
    description:
      'Link to the "large" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
  }),
}).annotate({
  description: 'SVG images that are used as plugin icons.',
  jsonSchemaExamples: [{ small: 'small', large: 'large' }],
})

export type Logos = Schema.Schema.Type<typeof LogosSchema>

export const ScreenshotsInnerSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ path: 'path', name: 'name' }] })

export type ScreenshotsInner = Schema.Schema.Type<typeof ScreenshotsInnerSchema>

export const InfoSchema = Schema.Struct({
  author: Schema.optionalKey(AuthorSchema),
  build: Schema.optionalKey(BuildSchema),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Description of plugin. Used on the plugins page in Grafana and for search on grafana.com.',
    }),
  ),
  keywords: Schema.Array(Schema.String)
    .check(Schema.isMinLength(1))
    .annotate({ description: 'Array of plugin keywords. Used for search on grafana.com.' }),
  links: Schema.optionalKey(
    Schema.Array(LinksInner2Schema).annotate({
      description:
        "An array of link objects to be displayed on this plugin's project page in the form `{name: 'foo', url: 'http://example.com'}`. **This field is mandatory**. If you leave this field blank, you'll be asked to submit your plugin again.",
    }),
  ),
  logos: LogosSchema,
  screenshots: Schema.optionalKey(
    Schema.Array(ScreenshotsInnerSchema).annotate({
      description:
        "An array of screenshot objects in the form `{name: 'bar', path: 'img/screenshot.png'}`.",
    }),
  ),
  updated: Schema.String.annotate({ description: 'Date when this plugin was built.' }),
  version: Schema.String.annotate({
    description: '[SemVer](https://semver.org/) version of this commit, e.g. `6.7.1`.',
  }),
}).annotate({
  description:
    "Metadata for the plugin. **Some fields are mandatory**, since they're used on the plugins page in Grafana and/or on grafana.com if the plugin is published. Read the [info section](#info) in detail.",
  jsonSchemaExamples: [
    {
      keywords: ['keywords', 'keywords'],
      build: {
        number: 7.386281948385884,
        pr: 1.2315135367772556,
        build: 1.0246457001441578,
        repo: 'repo',
        time: 4.145608029883936,
        branch: 'branch',
        hash: 'hash',
      },
      author: { name: 'name', email: 'email', url: 'url' },
      description: 'description',
      links: [
        { name: 'name', url: 'url', target: '_blank' },
        { name: 'name', url: 'url', target: '_blank' },
      ],
      logos: { small: 'small', large: 'large' },
      updated: 'updated',
      version: 'version',
      screenshots: [
        { path: 'path', name: 'name' },
        { path: 'path', name: 'name' },
      ],
    },
  ],
})

export type Info = Schema.Schema.Type<typeof InfoSchema>

export const PluginsInnerSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String,
    type: Schema.Literals(['app', 'datasource', 'panel']),
    name: Schema.String,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['id', 'type', 'name'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ name: 'name', id: 'id', type: 'app' }] })

export type PluginsInner = Schema.Schema.Type<typeof PluginsInnerSchema>

export const ExtensionsSchema = Schema.StructWithRest(
  Schema.Struct({
    exposedComponents: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'An array of exposed component ids that this plugin depends on.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['exposedComponents'].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    description: 'Plugin extensions that this plugin depends on.',
    jsonSchemaExamples: [{ exposedComponents: ['exposedComponents', 'exposedComponents'] }],
  })

export type Extensions = Schema.Schema.Type<typeof ExtensionsSchema>

export const DependenciesSchema = Schema.Struct({
  grafanaVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '(Deprecated) Required Grafana version for this plugin, e.g. `6.x.x 7.x.x` to denote plugin requires Grafana v6.x.x or v7.x.x.',
    }),
  ),
  grafanaDependency: Schema.String.annotate({
    description:
      'Required Grafana version for this plugin. Validated using https://github.com/npm/node-semver.',
  }),
  plugins: Schema.optionalKey(
    Schema.Array(PluginsInnerSchema).annotate({
      description:
        'An array of required plugins on which this plugin depends. Only non-core (that is, external plugins) have to be specified in this list.',
    }),
  ),
  extensions: Schema.optionalKey(ExtensionsSchema),
}).annotate({
  description: 'Dependency information related to Grafana and other plugins.',
  jsonSchemaExamples: [
    {
      extensions: { exposedComponents: ['exposedComponents', 'exposedComponents'] },
      plugins: [
        { name: 'name', id: 'id', type: 'app' },
        { name: 'name', id: 'id', type: 'app' },
      ],
      grafanaVersion: 'grafanaVersion',
      grafanaDependency: 'grafanaDependency',
    },
  ],
})

export type Dependencies = Schema.Schema.Type<typeof DependenciesSchema>

export const EnterpriseFeaturesSchema = Schema.StructWithRest(
  Schema.Struct({
    healthDiagnosticsErrors: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Enable/Disable health diagnostics errors. Requires Grafana >=7.5.5.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['healthDiagnosticsErrors'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    description: 'Features specific to Grafana Enterprise.',
    jsonSchemaExamples: [{ healthDiagnosticsErrors: true }],
  })

export type EnterpriseFeatures = Schema.Schema.Type<typeof EnterpriseFeaturesSchema>

export const IncludesInnerSchema = Schema.StructWithRest(
  Schema.Struct({
    uid: Schema.optionalKey(
      Schema.String.annotate({ description: 'Unique identifier of the included resource' }),
    ),
    type: Schema.Literals(['dashboard', 'datasource', 'page', 'panel']),
    name: Schema.optionalKey(Schema.String),
    component: Schema.optionalKey(
      Schema.String.annotate({ description: '(Legacy) The Angular component to use for a page.' }),
    ),
    role: Schema.optionalKey(
      Schema.Literals(['Admin', 'Editor', 'Viewer']).annotate({
        description: 'The minimum role a user must have to see this page in the navigation menu.',
      }),
    ),
    action: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The RBAC action a user must have to see this page in the navigation menu. **Warning**: unless the action targets the plugin, only the action is verified, not what it applies to.',
      }),
    ),
    path: Schema.optionalKey(Schema.String.annotate({ description: 'Used for app plugins.' })),
    addToNav: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Add the include to the navigation menu.' }),
    ),
    defaultNav: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Page or dashboard when user clicks the icon in the side menu.',
      }),
    ),
    icon: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Icon to use in the side menu. For information on available icon, refer to [Icons Overview](https://developers.grafana.com/ui/latest/index.html?path=/story/docs-overview-icon--icons-overview).',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'uid',
            'type',
            'name',
            'component',
            'role',
            'action',
            'path',
            'addToNav',
            'defaultNav',
            'icon',
          ].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        uid: 'uid',
        path: 'path',
        defaultNav: true,
        component: 'component',
        role: 'Admin',
        name: 'name',
        icon: 'icon',
        action: 'action',
        type: 'dashboard',
        addToNav: true,
      },
    ],
  })

export type IncludesInner = Schema.Schema.Type<typeof IncludesInnerSchema>

export const QueryOptionsSchema = Schema.Struct({
  maxDataPoints: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For data source plugins. If the `max data points` option should be shown in the query options section in the query editor.',
    }),
  ),
  minInterval: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For data source plugins. If the `min interval` option should be shown in the query options section in the query editor.',
    }),
  ),
  cacheTimeout: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For data source plugins. If the `cache timeout` option should be shown in the query options section in the query editor.',
    }),
  ),
}).annotate({
  description:
    "For data source plugins. There is a query options section in the plugin's query editor and these options can be turned on if needed.",
  jsonSchemaExamples: [{ maxDataPoints: true, cacheTimeout: true, minInterval: true }],
})

export type QueryOptions = Schema.Schema.Type<typeof QueryOptionsSchema>

export const ParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    grant_type: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth grant type' })),
    client_id: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth client ID' })),
    client_secret: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'OAuth client secret. Usually populated by decrypting the secret from the SecureJson blob.',
      }),
    ),
    resource: Schema.optionalKey(Schema.String.annotate({ description: 'OAuth resource' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['grant_type', 'client_id', 'client_secret', 'resource'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    description: 'Parameters for the token authentication request.',
    jsonSchemaExamples: [
      {
        grant_type: 'grant_type',
        resource: 'resource',
        client_secret: 'client_secret',
        client_id: 'client_id',
      },
    ],
  })

export type Params = Schema.Schema.Type<typeof ParamsSchema>

export const TokenAuthSchema = Schema.Struct({
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'URL to fetch the authentication token.' }),
  ),
  scopes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The list of scopes that your application should be granted access to.',
    }),
  ),
  params: Schema.optionalKey(ParamsSchema),
}).annotate({
  description: 'For data source plugins. Token authentication section used with an OAuth API.',
  jsonSchemaExamples: [
    {
      scopes: ['scopes', 'scopes'],
      params: {
        grant_type: 'grant_type',
        resource: 'resource',
        client_secret: 'client_secret',
        client_id: 'client_id',
      },
      url: 'url',
    },
  ],
})

export type TokenAuth = Schema.Schema.Type<typeof TokenAuthSchema>

export const Params1Schema = Schema.Struct({
  token_uri: Schema.optionalKey(Schema.String),
  client_email: Schema.optionalKey(Schema.String),
  private_key: Schema.optionalKey(Schema.String),
}).annotate({
  description: 'Parameters for the JWT token authentication request.',
  jsonSchemaExamples: [
    { token_uri: 'token_uri', client_email: 'client_email', private_key: 'private_key' },
  ],
})

export type Params1 = Schema.Schema.Type<typeof Params1Schema>

export const JwtTokenAuthSchema = Schema.StructWithRest(
  Schema.Struct({
    url: Schema.optionalKey(Schema.String.annotate({ description: 'URL to fetch the JWT token.' })),
    scopes: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The list of scopes that your application should be granted access to.',
      }),
    ),
    params: Schema.optionalKey(Params1Schema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['url', 'scopes', 'params'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    description:
      'For data source plugins. Token authentication section used with an JWT OAuth API.',
    jsonSchemaExamples: [
      {
        scopes: ['scopes', 'scopes'],
        params: {
          token_uri: 'token_uri',
          client_email: 'client_email',
          private_key: 'private_key',
        },
        url: 'url',
      },
    ],
  })

export type JwtTokenAuth = Schema.Schema.Type<typeof JwtTokenAuthSchema>

export const UrlParamsInnerSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the URL parameter' })),
  content: Schema.optionalKey(
    Schema.String.annotate({ description: 'Value of the URL parameter' }),
  ),
}).annotate({ jsonSchemaExamples: [{ name: 'name', content: 'content' }] })

export type UrlParamsInner = Schema.Schema.Type<typeof UrlParamsInnerSchema>

export const RoutesInnerSchema = Schema.Struct({
  path: Schema.String.annotate({
    description:
      'For data source plugins. The route path that is replaced by the route URL field when proxying the call. **Warning**: Don\'t use an empty string ("").',
  }),
  method: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For data source plugins. Route method matches the HTTP verb like `GET` or `POST`. Multiple methods can be provided as a comma-separated list.',
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'For data source plugins. Route URL is where the request is proxied to.',
    }),
  ),
  reqSignedIn: Schema.optionalKey(Schema.Boolean),
  reqRole: Schema.optionalKey(Schema.String),
  reqAction: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The RBAC action a user must have to use this route. **Warning**: unless the action targets the plugin (or a nested datasource plugin), only the action is verified, not what it applies to.',
    }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({
      description:
        'For data source plugins. Route headers adds HTTP headers to the proxied request.',
    }),
  ),
  body: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.Unknown).annotate({
      description:
        'For data source plugins. Route headers set the body content and length to the proxied request.',
    }),
  ),
  tokenAuth: Schema.optionalKey(TokenAuthSchema),
  jwtTokenAuth: Schema.optionalKey(JwtTokenAuthSchema),
  urlParams: Schema.optionalKey(
    Schema.Array(UrlParamsInnerSchema).annotate({
      description: 'Add URL parameters to a proxy route',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      reqAction: 'reqAction',
      path: 'path',
      headers: ['', ''],
      method: 'method',
      tokenAuth: {
        scopes: ['scopes', 'scopes'],
        params: {
          grant_type: 'grant_type',
          resource: 'resource',
          client_secret: 'client_secret',
          client_id: 'client_id',
        },
        url: 'url',
      },
      jwtTokenAuth: {
        scopes: ['scopes', 'scopes'],
        params: {
          token_uri: 'token_uri',
          client_email: 'client_email',
          private_key: 'private_key',
        },
        url: 'url',
      },
      urlParams: [
        { name: 'name', content: 'content' },
        { name: 'name', content: 'content' },
      ],
      reqSignedIn: true,
      reqRole: 'reqRole',
      body: { key: '' },
      url: 'url',
    },
  ],
})

export type RoutesInner = Schema.Schema.Type<typeof RoutesInnerSchema>

export const PermissionsInnerSchema = Schema.Struct({
  action: Schema.optionalKey(
    Schema.String.annotate({ description: 'Action, for example: `teams:read`.' }),
  ),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The scope that the plugin needs to access e.g: `teams:*`.',
    }),
  ),
}).annotate({ jsonSchemaExamples: [{ scope: 'scope', action: 'action' }] })

export type PermissionsInner = Schema.Schema.Type<typeof PermissionsInnerSchema>

export const IamSchema = Schema.StructWithRest(
  Schema.Struct({
    permissions: Schema.optionalKey(
      Schema.Array(PermissionsInnerSchema).annotate({
        description:
          'Permissions are the permissions that the plugin needs its associated service account to have to query Grafana.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['permissions'].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    description:
      "Grafana reads the Identity and Access Management section and initializes a service account for the plugin, with a tailored set of [Grafana RBAC permissions](https://grafana.com/docs/grafana/latest/administration/roles-and-permissions/access-control/custom-role-actions-scopes/#rbac-permissions-actions-and-scopes). Grafana will share the service account's bearer token with the plugin backend using the `GF_PLUGIN_APP_CLIENT_SECRET` environment variable. Requires Grafana version 10.3.0 or later. Currently, this is behind the `externalServiceAccounts` feature toggle. To try this feature out, follow this [guide](https://grafana.com/developers/plugin-tools/how-to-guides/app-plugins/implement-rbac-in-app-plugins).",
    jsonSchemaExamples: [
      {
        permissions: [
          { scope: 'scope', action: 'action' },
          { scope: 'scope', action: 'action' },
        ],
      },
    ],
  })

export type Iam = Schema.Schema.Type<typeof IamSchema>

export const PermissionsInner1Schema = Schema.Struct({
  action: Schema.optionalKey(Schema.String),
  scope: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ scope: 'scope', action: 'action' }] })

export type PermissionsInner1 = Schema.Schema.Type<typeof PermissionsInner1Schema>

export const RoleSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Display name of the role.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Describes the aim of the role.' }),
  ),
  permissions: Schema.optionalKey(
    Schema.Array(PermissionsInner1Schema).annotate({
      description: 'RBAC permission on the plugin.',
    }),
  ),
}).annotate({
  description:
    "A role groups your plugin's related RBAC permissions (ex: `Projects Admin` would group permissions to create, read, write and delete projects). The RBAC actions defined in your role must start with your plugin `id` (ex: `grafana-test-app.projects:read`).",
  jsonSchemaExamples: [
    {
      permissions: [
        { scope: 'scope', action: 'action' },
        { scope: 'scope', action: 'action' },
      ],
      name: 'name',
      description: 'description',
    },
  ],
})

export type Role = Schema.Schema.Type<typeof RoleSchema>

export const RolesInnerSchema = Schema.Struct({
  role: Schema.optionalKey(RoleSchema),
  grants: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Default assignments of the role to Grafana basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`).',
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      grants: ['grants', 'grants'],
      role: {
        permissions: [
          { scope: 'scope', action: 'action' },
          { scope: 'scope', action: 'action' },
        ],
        name: 'name',
        description: 'description',
      },
    },
  ],
})

export type RolesInner = Schema.Schema.Type<typeof RolesInnerSchema>

export const AddedComponentsInnerSchema = Schema.StructWithRest(
  Schema.Struct({
    targets: Schema.Array(Schema.String).annotate({
      description:
        'The extension point ids your plugin registers the extension to, e.g. `["grafana/user/profile/tab"]`',
    }),
    title: Schema.String.annotate({ description: 'The title of your component extension.' }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Additional information about your component extension.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['targets', 'title', 'description'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      { description: 'description', title: 'title', targets: ['targets', 'targets'] },
    ],
  })

export type AddedComponentsInner = Schema.Schema.Type<typeof AddedComponentsInnerSchema>

export const AddedLinksInnerSchema = Schema.StructWithRest(
  Schema.Struct({
    targets: Schema.Array(Schema.String).annotate({
      description:
        'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
    }),
    title: Schema.String.annotate({ description: 'The title of your link extension.' }),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional information about your link extension.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['targets', 'title', 'description'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      { description: 'description', title: 'title', targets: ['targets', 'targets'] },
    ],
  })

export type AddedLinksInner = Schema.Schema.Type<typeof AddedLinksInnerSchema>

export const AddedFunctionsInnerSchema = Schema.StructWithRest(
  Schema.Struct({
    targets: Schema.Array(Schema.String).annotate({
      description:
        'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
    }),
    title: Schema.String.annotate({ description: 'The title of your function extension.' }),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Additional information about your function extension.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['targets', 'title', 'description'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      { description: 'description', title: 'title', targets: ['targets', 'targets'] },
    ],
  })

export type AddedFunctionsInner = Schema.Schema.Type<typeof AddedFunctionsInnerSchema>

export const ExposedComponentsInnerSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description:
        'A unique identifier for your exposed component. This is used to reference the component in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-component/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/exposed-component/v1`.',
    }),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'The title of your exposed component.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Additional information about your exposed component.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['id', 'title', 'description'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ description: 'description', id: 'id', title: 'title' }] })

export type ExposedComponentsInner = Schema.Schema.Type<typeof ExposedComponentsInnerSchema>

export const ExtensionPointsInnerSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.String.annotate({
      description:
        'A unique identifier for your extension point. This is used to reference the extension point in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-my-extension-point/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/extension-point/v1`.',
    }),
    title: Schema.optionalKey(
      Schema.String.annotate({ description: 'The title of your extension point.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Additional information about your extension point.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['id', 'title', 'description'].includes(key) ||
          Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ description: 'description', id: 'id', title: 'title' }] })

export type ExtensionPointsInner = Schema.Schema.Type<typeof ExtensionPointsInnerSchema>

export const Extensions1Schema = Schema.StructWithRest(
  Schema.Struct({
    addedComponents: Schema.optionalKey(
      Schema.Array(AddedComponentsInnerSchema).annotate({
        description:
          "This list must contain all component extensions that your plugin registers to other extension points using [`.addComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addcomponent). **Components that are not listed here won't work.**",
      }),
    ),
    addedLinks: Schema.optionalKey(
      Schema.Array(AddedLinksInnerSchema).annotate({
        description:
          "This list must contain all link extensions that your plugin registers to other extension points using [`.addLink()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addlink). **Links that are not listed here won't work.**",
      }),
    ),
    addedFunctions: Schema.optionalKey(
      Schema.Array(AddedFunctionsInnerSchema).annotate({
        description:
          "This list must contain all function extensions that your plugin registers to other extension points using [`.addedFunctions()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addfunction). **Functions that are not listed here won't work.**",
      }),
    ),
    exposedComponents: Schema.optionalKey(
      Schema.Array(ExposedComponentsInnerSchema).annotate({
        description:
          "This list must contain all components that your plugin exposes using [`.exposeComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#exposecomponent). **Components that are not listed here won't work.**",
      }),
    ),
    extensionPoints: Schema.optionalKey(
      Schema.Array(ExtensionPointsInnerSchema).annotate({
        description:
          "This list must contain all extension points that your plugin defines using [`usePluginLinks()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#usepluginlinks) or [`usePluginComponents()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#useplugincomponents). **Extension points that are not listed in here won't work.**",
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'addedComponents',
            'addedLinks',
            'addedFunctions',
            'exposedComponents',
            'extensionPoints',
          ].includes(key) || Schema.is(Schema.toEncoded(Schema.Unknown))(value),
      ),
    ),
  )
  .annotate({
    description:
      'Plugin extensions are a way to extend either the UI of core Grafana or other plugins.',
    jsonSchemaExamples: [
      {
        addedComponents: [
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
        ],
        addedFunctions: [
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
        ],
        extensionPoints: [
          { description: 'description', id: 'id', title: 'title' },
          { description: 'description', id: 'id', title: 'title' },
        ],
        addedLinks: [
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
        ],
        exposedComponents: [
          { description: 'description', id: 'id', title: 'title' },
          { description: 'description', id: 'id', title: 'title' },
        ],
      },
    ],
  })

export type Extensions1 = Schema.Schema.Type<typeof Extensions1Schema>

export const JsonSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'Unique name of the plugin. If the plugin is published on grafana.com, then the plugin `id` has to follow the naming conventions.',
  }),
  type: Schema.Literals(['app', 'datasource', 'panel', 'renderer']).annotate({
    description: 'Plugin type.',
  }),
  info: InfoSchema,
  name: Schema.String.annotate({
    description: 'Human-readable name of the plugin that is shown to the user in the UI.',
  }),
  dependencies: DependenciesSchema,
  $schema: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Schema definition for the plugin.json file. Used primarily for schema validation.',
    }),
  ),
  alerting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For data source plugins, if the plugin supports alerting. Requires `backend` to be set to `true`.',
    }),
  ),
  annotations: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'For data source plugins, if the plugin supports annotation queries.',
    }),
  ),
  autoEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to true for app plugins that should be enabled and pinned to the navigation bar in all orgs.',
    }),
  ),
  backend: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'If the plugin has a backend component.' }),
  ),
  buildMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The build mode of the plugin. This field is set automatically at build time, so it should not be provided manually.',
    }),
  ),
  builtIn: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "[internal only] Indicates whether the plugin is developed and shipped as part of Grafana. Also known as a 'core plugin'.",
    }),
  ),
  category: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Plugin category used on the Add new connection page. Can be one from the list: "tsdb", "logging", "cloud", "tracing", "profiling", "sql", "enterprise", "iot", "other", empty string or custom string',
    }),
  ),
  docsPath: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Path to the directory containing plugin documentation.',
    }),
  ),
  enterpriseFeatures: Schema.optionalKey(EnterpriseFeaturesSchema),
  executable: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The first part of the file name of the backend component executable. There can be multiple executables built for different operating system and architecture. Grafana will check for executables named `<executable>_<$GOOS>_<lower case $GOARCH><.exe for Windows>`, e.g. `plugin_linux_amd64`. Combination of $GOOS and $GOARCH can be found here: https://golang.org/doc/install/source#environment.',
    }),
  ),
  hideFromList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "[internal only] Excludes the plugin from listings in Grafana's UI. Only allowed for `builtIn` plugins.",
    }),
  ),
  includes: Schema.optionalKey(
    Schema.Array(IncludesInnerSchema).annotate({ description: 'Resources to include in plugin.' }),
  ),
  logs: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For data source plugins, if the plugin supports logs. It may be used to filter logs only features.',
    }),
  ),
  metrics: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For data source plugins, if the plugin supports metric queries. Used to enable the plugin in the panel editor.',
    }),
  ),
  mixed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "[internal only] For data source plugins, marks the plugin as a 'mixed' data source — one whose queries each carry their own `datasource` reference and are delegated to other data sources. When `true`, Grafana preserves the per-query `datasource` field instead of overwriting it with the plugin's own ref. Used by the built-in `-- Mixed --` data source. Setting this on a regular data source plugin will break query routing.",
    }),
  ),
  multiValueFilterOperators: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For data source plugins, if the plugin supports multi value operators in filters.',
    }),
  ),
  pascalName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        '[internal only] The PascalCase name for the plugin. Used for creating machine-friendly identifiers, typically in code generation. If not provided, defaults to name, but title-cased and sanitized (only alphabetical characters allowed).',
    }),
  ),
  preload: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Initialize plugin on startup. By default, the plugin initializes on first use, but when preload is set to true the plugin loads when the Grafana web app loads the first time. Only applicable to app plugins. When setting to `true`, implement [frontend code splitting](https://grafana.com/developers/plugin-tools/get-started/best-practices#app-plugins) to minimise performance implications.',
    }),
  ),
  suggestions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "For panel plugins. If set to true, the plugin's suggestions supplier will be invoked and any suggestions returned will be included in the Suggestions pane in the Panel Editor.",
    }),
  ),
  queryOptions: Schema.optionalKey(QueryOptionsSchema),
  routes: Schema.optionalKey(
    Schema.Array(RoutesInnerSchema).annotate({
      description:
        'For data source plugins. Proxy routes used for plugin authentication and adding headers to HTTP requests made by the plugin. For more information, refer to [Authentication for data source plugins](https://grafana.com/developers/plugin-tools/how-to-guides/data-source-plugins/add-authentication-for-data-source-plugins).',
    }),
  ),
  skipDataQuery: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'For panel plugins. Hides the query editor.' }),
  ),
  skipDefaultQuery: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Alpha. For panel plugins, suppress the automatic starter query while allowing users to add queries explicitly. If both skipDataQuery and skipDefaultQuery are true, skipDataQuery takes precedence.',
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['alpha', 'beta', 'deprecated', 'stable']).annotate({
      description: 'Describes plugins life cycle status',
    }),
  ),
  streaming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For data source plugins, if the plugin supports streaming. Used in Explore to start live streaming.',
    }),
  ),
  tracing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'For data source plugins, if the plugin supports tracing. Used for example to link logs (e.g. Loki logs) with tracing plugins.',
    }),
  ),
  iam: Schema.optionalKey(IamSchema),
  roles: Schema.optionalKey(
    Schema.Array(RolesInnerSchema).annotate({
      description:
        'List of RBAC roles defined by the plugin and their default assignments to basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`). Requires Grafana version 9.4.0 or later.',
    }),
  ),
  extensions: Schema.optionalKey(Extensions1Schema),
  languages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The list of languages supported by the plugin. Each entry should be a locale identifier in the format `language-COUNTRY`, for example `en-US`, `es-ES`, or `de-DE`.',
    }),
  ),
}).annotate({
  description:
    'The `plugin.json` file is required for all plugins. When Grafana starts, it scans the plugin folders and mounts every folder that contains a `plugin.json` file unless the folder contains a subfolder named `dist`. In that case, Grafana mounts the `dist` folder instead.',
  jsonSchemaExamples: [
    {
      $schema: '$schema',
      hideFromList: true,
      builtIn: true,
      enterpriseFeatures: { healthDiagnosticsErrors: true },
      roles: [
        {
          grants: ['grants', 'grants'],
          role: {
            permissions: [
              { scope: 'scope', action: 'action' },
              { scope: 'scope', action: 'action' },
            ],
            name: 'name',
            description: 'description',
          },
        },
        {
          grants: ['grants', 'grants'],
          role: {
            permissions: [
              { scope: 'scope', action: 'action' },
              { scope: 'scope', action: 'action' },
            ],
            name: 'name',
            description: 'description',
          },
        },
      ],
      annotations: true,
      buildMode: 'buildMode',
      mixed: true,
      pascalName: 'pascalName',
      type: 'app',
      preload: true,
      alerting: true,
      routes: [
        {
          reqAction: 'reqAction',
          path: 'path',
          headers: ['', ''],
          method: 'method',
          tokenAuth: {
            scopes: ['scopes', 'scopes'],
            params: {
              grant_type: 'grant_type',
              resource: 'resource',
              client_secret: 'client_secret',
              client_id: 'client_id',
            },
            url: 'url',
          },
          jwtTokenAuth: {
            scopes: ['scopes', 'scopes'],
            params: {
              token_uri: 'token_uri',
              client_email: 'client_email',
              private_key: 'private_key',
            },
            url: 'url',
          },
          urlParams: [
            { name: 'name', content: 'content' },
            { name: 'name', content: 'content' },
          ],
          reqSignedIn: true,
          reqRole: 'reqRole',
          body: { key: '' },
          url: 'url',
        },
        {
          reqAction: 'reqAction',
          path: 'path',
          headers: ['', ''],
          method: 'method',
          tokenAuth: {
            scopes: ['scopes', 'scopes'],
            params: {
              grant_type: 'grant_type',
              resource: 'resource',
              client_secret: 'client_secret',
              client_id: 'client_id',
            },
            url: 'url',
          },
          jwtTokenAuth: {
            scopes: ['scopes', 'scopes'],
            params: {
              token_uri: 'token_uri',
              client_email: 'client_email',
              private_key: 'private_key',
            },
            url: 'url',
          },
          urlParams: [
            { name: 'name', content: 'content' },
            { name: 'name', content: 'content' },
          ],
          reqSignedIn: true,
          reqRole: 'reqRole',
          body: { key: '' },
          url: 'url',
        },
      ],
      streaming: true,
      iam: {
        permissions: [
          { scope: 'scope', action: 'action' },
          { scope: 'scope', action: 'action' },
        ],
      },
      backend: true,
      id: 'id',
      state: 'alpha',
      logs: true,
      info: {
        keywords: ['keywords', 'keywords'],
        build: {
          number: 7.386281948385884,
          pr: 1.2315135367772556,
          build: 1.0246457001441578,
          repo: 'repo',
          time: 4.145608029883936,
          branch: 'branch',
          hash: 'hash',
        },
        author: { name: 'name', email: 'email', url: 'url' },
        description: 'description',
        links: [
          { name: 'name', url: 'url', target: '_blank' },
          { name: 'name', url: 'url', target: '_blank' },
        ],
        logos: { small: 'small', large: 'large' },
        updated: 'updated',
        version: 'version',
        screenshots: [
          { path: 'path', name: 'name' },
          { path: 'path', name: 'name' },
        ],
      },
      tracing: true,
      languages: ['languages', 'languages'],
      queryOptions: { maxDataPoints: true, cacheTimeout: true, minInterval: true },
      includes: [
        {
          uid: 'uid',
          path: 'path',
          defaultNav: true,
          component: 'component',
          role: 'Admin',
          name: 'name',
          icon: 'icon',
          action: 'action',
          type: 'dashboard',
          addToNav: true,
        },
        {
          uid: 'uid',
          path: 'path',
          defaultNav: true,
          component: 'component',
          role: 'Admin',
          name: 'name',
          icon: 'icon',
          action: 'action',
          type: 'dashboard',
          addToNav: true,
        },
      ],
      skipDefaultQuery: true,
      executable: 'executable',
      dependencies: {
        extensions: { exposedComponents: ['exposedComponents', 'exposedComponents'] },
        plugins: [
          { name: 'name', id: 'id', type: 'app' },
          { name: 'name', id: 'id', type: 'app' },
        ],
        grafanaVersion: 'grafanaVersion',
        grafanaDependency: 'grafanaDependency',
      },
      skipDataQuery: true,
      extensions: {
        addedComponents: [
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
        ],
        addedFunctions: [
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
        ],
        extensionPoints: [
          { description: 'description', id: 'id', title: 'title' },
          { description: 'description', id: 'id', title: 'title' },
        ],
        addedLinks: [
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
          { description: 'description', title: 'title', targets: ['targets', 'targets'] },
        ],
        exposedComponents: [
          { description: 'description', id: 'id', title: 'title' },
          { description: 'description', id: 'id', title: 'title' },
        ],
      },
      docsPath: 'docsPath',
      autoEnabled: true,
      multiValueFilterOperators: true,
      name: 'name',
      suggestions: true,
      metrics: true,
      category: 'category',
    },
  ],
})

export type Json = Schema.Schema.Type<typeof JsonSchema>

export const ManagedSchema = Schema.Struct({
  enabled: Schema.Boolean,
  strategy: Schema.optionalKey(Schema.String),
}).annotate({ jsonSchemaExamples: [{ strategy: 'strategy', enabled: true }] })

export type Managed = Schema.Schema.Type<typeof ManagedSchema>

export const FormattedApiPluginSchema = Schema.Struct({
  status: Schema.String,
  id: Schema.Number,
  typeId: Schema.Number,
  typeName: Schema.String,
  typeCode: Schema.String,
  slug: Schema.String,
  name: Schema.String,
  description: Schema.String,
  version: Schema.String,
  versionStatus: Schema.String,
  versionSignatureType: Schema.String,
  versionDistributionType: Schema.String,
  versionSignedByOrg: Schema.String,
  versionSignedByOrgName: Schema.String,
  userId: Schema.Number,
  orgId: Schema.Number,
  orgName: Schema.String,
  orgSlug: Schema.String,
  orgUrl: Schema.String,
  url: Schema.String,
  createdAt: Schema.String,
  updatedAt: Schema.String,
  releaseCountLastYear: Schema.optionalKey(Schema.Number),
  activeInstances: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  downloads: Schema.Number,
  verified: Schema.Boolean,
  featured: Schema.Number,
  internal: Schema.Boolean,
  downloadSlug: Schema.String,
  popularity: Schema.Number,
  datasourceQueryCount: Schema.optionalKey(Schema.NullOr(Schema.Number)),
  signatureType: Schema.String,
  packages: Schema.Struct({}),
  links: Schema.Array(LinksInnerSchema),
  angularDetected: Schema.Boolean,
  licenseUrl: Schema.optionalKey(Schema.String),
  documentationUrl: Schema.optionalKey(Schema.String),
  json: Schema.optionalKey(JsonSchema),
  category: Schema.optionalKey(Schema.String),
  managed: Schema.optionalKey(ManagedSchema),
  hasDocumentation: Schema.optionalKey(Schema.Boolean),
  prices: Schema.optionalKey(Schema.Struct({})),
}).annotate({
  jsonSchemaExamples: [
    {
      orgSlug: 'orgSlug',
      licenseUrl: 'licenseUrl',
      documentationUrl: 'documentationUrl',
      featured: 9.301444243932576,
      internal: true,
      hasDocumentation: true,
      datasourceQueryCount: 2.027123023002322,
      typeName: 'typeName',
      description: 'description',
      versionSignedByOrgName: 'versionSignedByOrgName',
      downloadSlug: 'downloadSlug',
      orgUrl: 'orgUrl',
      versionStatus: 'versionStatus',
      orgId: 5.962133916683182,
      versionSignedByOrg: 'versionSignedByOrg',
      createdAt: 'createdAt',
      downloads: 7.061401241503109,
      managed: { strategy: 'strategy', enabled: true },
      popularity: 3.616076749251911,
      json: {
        $schema: '$schema',
        hideFromList: true,
        builtIn: true,
        enterpriseFeatures: { healthDiagnosticsErrors: true },
        roles: [
          {
            grants: ['grants', 'grants'],
            role: {
              permissions: [
                { scope: 'scope', action: 'action' },
                { scope: 'scope', action: 'action' },
              ],
              name: 'name',
              description: 'description',
            },
          },
          {
            grants: ['grants', 'grants'],
            role: {
              permissions: [
                { scope: 'scope', action: 'action' },
                { scope: 'scope', action: 'action' },
              ],
              name: 'name',
              description: 'description',
            },
          },
        ],
        annotations: true,
        buildMode: 'buildMode',
        mixed: true,
        pascalName: 'pascalName',
        type: 'app',
        preload: true,
        alerting: true,
        routes: [
          {
            reqAction: 'reqAction',
            path: 'path',
            headers: ['', ''],
            method: 'method',
            tokenAuth: {
              scopes: ['scopes', 'scopes'],
              params: {
                grant_type: 'grant_type',
                resource: 'resource',
                client_secret: 'client_secret',
                client_id: 'client_id',
              },
              url: 'url',
            },
            jwtTokenAuth: {
              scopes: ['scopes', 'scopes'],
              params: {
                token_uri: 'token_uri',
                client_email: 'client_email',
                private_key: 'private_key',
              },
              url: 'url',
            },
            urlParams: [
              { name: 'name', content: 'content' },
              { name: 'name', content: 'content' },
            ],
            reqSignedIn: true,
            reqRole: 'reqRole',
            body: { key: '' },
            url: 'url',
          },
          {
            reqAction: 'reqAction',
            path: 'path',
            headers: ['', ''],
            method: 'method',
            tokenAuth: {
              scopes: ['scopes', 'scopes'],
              params: {
                grant_type: 'grant_type',
                resource: 'resource',
                client_secret: 'client_secret',
                client_id: 'client_id',
              },
              url: 'url',
            },
            jwtTokenAuth: {
              scopes: ['scopes', 'scopes'],
              params: {
                token_uri: 'token_uri',
                client_email: 'client_email',
                private_key: 'private_key',
              },
              url: 'url',
            },
            urlParams: [
              { name: 'name', content: 'content' },
              { name: 'name', content: 'content' },
            ],
            reqSignedIn: true,
            reqRole: 'reqRole',
            body: { key: '' },
            url: 'url',
          },
        ],
        streaming: true,
        iam: {
          permissions: [
            { scope: 'scope', action: 'action' },
            { scope: 'scope', action: 'action' },
          ],
        },
        backend: true,
        id: 'id',
        state: 'alpha',
        logs: true,
        info: {
          keywords: ['keywords', 'keywords'],
          build: {
            number: 7.386281948385884,
            pr: 1.2315135367772556,
            build: 1.0246457001441578,
            repo: 'repo',
            time: 4.145608029883936,
            branch: 'branch',
            hash: 'hash',
          },
          author: { name: 'name', email: 'email', url: 'url' },
          description: 'description',
          links: [
            { name: 'name', url: 'url', target: '_blank' },
            { name: 'name', url: 'url', target: '_blank' },
          ],
          logos: { small: 'small', large: 'large' },
          updated: 'updated',
          version: 'version',
          screenshots: [
            { path: 'path', name: 'name' },
            { path: 'path', name: 'name' },
          ],
        },
        tracing: true,
        languages: ['languages', 'languages'],
        queryOptions: { maxDataPoints: true, cacheTimeout: true, minInterval: true },
        includes: [
          {
            uid: 'uid',
            path: 'path',
            defaultNav: true,
            component: 'component',
            role: 'Admin',
            name: 'name',
            icon: 'icon',
            action: 'action',
            type: 'dashboard',
            addToNav: true,
          },
          {
            uid: 'uid',
            path: 'path',
            defaultNav: true,
            component: 'component',
            role: 'Admin',
            name: 'name',
            icon: 'icon',
            action: 'action',
            type: 'dashboard',
            addToNav: true,
          },
        ],
        skipDefaultQuery: true,
        executable: 'executable',
        dependencies: {
          extensions: { exposedComponents: ['exposedComponents', 'exposedComponents'] },
          plugins: [
            { name: 'name', id: 'id', type: 'app' },
            { name: 'name', id: 'id', type: 'app' },
          ],
          grafanaVersion: 'grafanaVersion',
          grafanaDependency: 'grafanaDependency',
        },
        skipDataQuery: true,
        extensions: {
          addedComponents: [
            { description: 'description', title: 'title', targets: ['targets', 'targets'] },
            { description: 'description', title: 'title', targets: ['targets', 'targets'] },
          ],
          addedFunctions: [
            { description: 'description', title: 'title', targets: ['targets', 'targets'] },
            { description: 'description', title: 'title', targets: ['targets', 'targets'] },
          ],
          extensionPoints: [
            { description: 'description', id: 'id', title: 'title' },
            { description: 'description', id: 'id', title: 'title' },
          ],
          addedLinks: [
            { description: 'description', title: 'title', targets: ['targets', 'targets'] },
            { description: 'description', title: 'title', targets: ['targets', 'targets'] },
          ],
          exposedComponents: [
            { description: 'description', id: 'id', title: 'title' },
            { description: 'description', id: 'id', title: 'title' },
          ],
        },
        docsPath: 'docsPath',
        autoEnabled: true,
        multiValueFilterOperators: true,
        name: 'name',
        suggestions: true,
        metrics: true,
        category: 'category',
      },
      links: [
        { rel: 'rel', href: 'href' },
        { rel: 'rel', href: 'href' },
      ],
      id: 0.8008281904610115,
      prices: '{}',
      slug: 'slug',
      updatedAt: 'updatedAt',
      orgName: 'orgName',
      releaseCountLastYear: 5.637376656633329,
      versionDistributionType: 'versionDistributionType',
      verified: true,
      signatureType: 'signatureType',
      packages: '{}',
      version: 'version',
      userId: 1.4658129805029452,
      versionSignatureType: 'versionSignatureType',
      url: 'url',
      activeInstances: 2.3021358869347655,
      typeCode: 'typeCode',
      angularDetected: true,
      name: 'name',
      typeId: 6.027456183070403,
      category: 'category',
      status: 'status',
    },
  ],
})

export type FormattedApiPlugin = Schema.Schema.Type<typeof FormattedApiPluginSchema>

export const FormattedApiStackRegionAnyOfSchema = Schema.Struct({
  id: Schema.Number,
  status: Schema.String,
  visibility: Schema.String,
  slug: Schema.String,
  name: Schema.String,
  publicName: Schema.String,
  description: Schema.String,
  provider: Schema.Literals(['aws', 'azure', 'fedramp-palantir', 'gcp', 'metal']),
  createdAt: Schema.String,
  updatedAt: Schema.NullOr(Schema.String),
  sortOrder: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      createdAt: 'createdAt',
      visibility: 'visibility',
      publicName: 'publicName',
      provider: 'aws',
      sortOrder: 6.027456183070403,
      name: 'name',
      description: 'description',
      id: 0.8008281904610115,
      slug: 'slug',
      status: 'status',
      updatedAt: 'updatedAt',
    },
  ],
})

export type FormattedApiStackRegionAnyOf = Schema.Schema.Type<
  typeof FormattedApiStackRegionAnyOfSchema
>

export const PdcPrivateConnectivityInfoAnyOfSchema = Schema.NullOr(
  Schema.Struct({
    privateDNS: Schema.String,
    serviceName: Schema.String,
    regions: Schema.optionalKey(Schema.Array(Schema.String)),
    endpointName: Schema.optionalKey(Schema.String),
    serviceId: Schema.optionalKey(Schema.String),
    availabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
    availabilityZoneIds: Schema.optionalKey(Schema.Array(Schema.String)),
  }),
)

export type PdcPrivateConnectivityInfoAnyOf = Schema.Schema.Type<
  typeof PdcPrivateConnectivityInfoAnyOfSchema
>

export const PdcPrivateConnectivityInfoAnyOf1Schema = Schema.NullOr(
  Schema.Struct({
    serviceAttachment: Schema.String,
    domainNames: Schema.Array(Schema.String),
    endpointName: Schema.String,
  }),
)

export type PdcPrivateConnectivityInfoAnyOf1 = Schema.Schema.Type<
  typeof PdcPrivateConnectivityInfoAnyOf1Schema
>

export const PdcPrivateConnectivityInfoAnyOf2Schema = Schema.NullOr(
  Schema.Struct({ alias: Schema.String, endpointName: Schema.optionalKey(Schema.String) }),
)

export type PdcPrivateConnectivityInfoAnyOf2 = Schema.Schema.Type<
  typeof PdcPrivateConnectivityInfoAnyOf2Schema
>

export const ApiAnyOfSchema = Schema.Struct({
  privateDNS: Schema.String,
  serviceName: Schema.String,
  regions: Schema.optionalKey(Schema.Array(Schema.String)),
  endpointName: Schema.optionalKey(Schema.String),
  serviceId: Schema.optionalKey(Schema.String),
  availabilityZones: Schema.optionalKey(Schema.Array(Schema.String)),
  availabilityZoneIds: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type ApiAnyOf = Schema.Schema.Type<typeof ApiAnyOfSchema>

export const ApiAnyOf1Schema = Schema.Struct({
  serviceAttachment: Schema.String,
  domainNames: Schema.Array(Schema.String),
  endpointName: Schema.String,
})

export type ApiAnyOf1 = Schema.Schema.Type<typeof ApiAnyOf1Schema>

export const ApiAnyOf2Schema = Schema.Struct({
  alias: Schema.String,
  endpointName: Schema.optionalKey(Schema.String),
})

export type ApiAnyOf2 = Schema.Schema.Type<typeof ApiAnyOf2Schema>

export const ApiSchema = Schema.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Api = Schema.Schema.Type<typeof ApiSchema>

export const GatewaySchema = Schema.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Gateway = Schema.Schema.Type<typeof GatewaySchema>

export const PdcPrivateConnectivityInfoAnyOf3Schema = Schema.NullOr(
  Schema.Struct({ api: ApiSchema, gateway: GatewaySchema }),
)

export type PdcPrivateConnectivityInfoAnyOf3 = Schema.Schema.Type<
  typeof PdcPrivateConnectivityInfoAnyOf3Schema
>

export const MimirSchema = Schema.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Mimir = Schema.Schema.Type<typeof MimirSchema>

export const GraphiteSchema = Schema.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Graphite = Schema.Schema.Type<typeof GraphiteSchema>

export const OtlpSchema = Schema.Union([
  PdcPrivateConnectivityInfoAnyOfSchema,
  PdcPrivateConnectivityInfoAnyOf1Schema,
  PdcPrivateConnectivityInfoAnyOf2Schema,
])

export type Otlp = Schema.Schema.Type<typeof OtlpSchema>

export const PdcPrivateConnectivityInfoAnyOf4Schema = Schema.NullOr(
  Schema.Struct({
    mimir: MimirSchema,
    graphite: Schema.optionalKey(GraphiteSchema),
    otlp: Schema.optionalKey(OtlpSchema),
  }),
)

export type PdcPrivateConnectivityInfoAnyOf4 = Schema.Schema.Type<
  typeof PdcPrivateConnectivityInfoAnyOf4Schema
>

export const PdcPrivateConnectivityInfoSchema = Schema.Union([
  PdcPrivateConnectivityInfoAnyOfSchema,
  PdcPrivateConnectivityInfoAnyOf1Schema,
  PdcPrivateConnectivityInfoAnyOf2Schema,
  PdcPrivateConnectivityInfoAnyOf3Schema,
  PdcPrivateConnectivityInfoAnyOf4Schema,
])

export type PdcPrivateConnectivityInfo = Schema.Schema.Type<typeof PdcPrivateConnectivityInfoSchema>

export const OtlpPrivateConnectivityInfoSchema = Schema.Union([
  PdcPrivateConnectivityInfoAnyOfSchema,
  PdcPrivateConnectivityInfoAnyOf1Schema,
  PdcPrivateConnectivityInfoAnyOf2Schema,
  PdcPrivateConnectivityInfoAnyOf3Schema,
  PdcPrivateConnectivityInfoAnyOf4Schema,
])

export type OtlpPrivateConnectivityInfo = Schema.Schema.Type<
  typeof OtlpPrivateConnectivityInfoSchema
>

export const FormattedApiStackRegionAnyOf1Schema = Schema.Struct({
  stackStateServiceUrl: Schema.String,
  syntheticMonitoringApiUrl: Schema.String,
  insightsApiUrl: Schema.String,
  integrationsApiUrl: Schema.String,
  hostedExportersApiUrl: Schema.String,
  machineLearningApiUrl: Schema.String,
  llmGatewayUrl: Schema.String,
  assistantUrl: Schema.String,
  sigilUrl: Schema.String,
  agentO11YUrl: Schema.String,
  workflowEngineUrl: Schema.String,
  mobileGatewayUrl: Schema.String,
  slackServiceUrl: Schema.String,
  sensitiveDataUrl: Schema.String,
  incidentApiUrl: Schema.String,
  oncallApiUrl: Schema.String,
  faroEndpointUrl: Schema.String,
  pdcClusterSlug: Schema.String,
  pdcHostname: Schema.String,
  pdcPrivateConnectivityInfo: PdcPrivateConnectivityInfoSchema,
  otlpHttpUrl: Schema.NullOr(Schema.String),
  otlpPrivateConnectivityInfo: OtlpPrivateConnectivityInfoSchema,
  authApiUrl: Schema.String,
  authApiTokenSet: Schema.Boolean,
  hgClusterId: Schema.Number,
  hgClusterSlug: Schema.String,
  hgClusterName: Schema.String,
  hgClusterUrl: Schema.String,
  hmPromClusterId: Schema.Number,
  hmPromClusterSlug: Schema.String,
  hmPromClusterName: Schema.String,
  hmPromClusterUrl: Schema.String,
  hmGraphiteClusterId: Schema.Number,
  hmGraphiteClusterSlug: Schema.String,
  hmGraphiteClusterName: Schema.String,
  hmGraphiteClusterUrl: Schema.String,
  hlClusterId: Schema.Number,
  hlClusterSlug: Schema.String,
  hlClusterName: Schema.String,
  hlClusterUrl: Schema.String,
  amClusterId: Schema.Number,
  amClusterSlug: Schema.String,
  amClusterName: Schema.String,
  amClusterUrl: Schema.String,
  htClusterId: Schema.Number,
  htClusterSlug: Schema.String,
  htClusterName: Schema.String,
  htClusterUrl: Schema.String,
  hpClusterId: Schema.Number,
  hpClusterSlug: Schema.String,
  hpClusterName: Schema.String,
  hpClusterUrl: Schema.String,
  agmClusterId: Schema.Number,
  agmClusterSlug: Schema.String,
  agmClusterName: Schema.String,
  agmClusterUrl: Schema.String,
  assertsGraphClusterId: Schema.Number,
  assertsGraphClusterSlug: Schema.String,
  assertsGraphClusterName: Schema.String,
  assertsGraphClusterApiUrl: Schema.optionalKey(Schema.NullOr(Schema.String)),
  providerRegion: Schema.String,
  isStub: Schema.Boolean,
  geoLocation: Schema.optionalKey(Schema.Array(Schema.Number)),
  countryCode: Schema.optionalKey(Schema.String),
  complete: Schema.Boolean,
  readyForStacks: Schema.Boolean,
  labels: Schema.optionalKey(Schema.Struct({})),
  id: Schema.Number,
  status: Schema.String,
  visibility: Schema.String,
  slug: Schema.String,
  name: Schema.String,
  publicName: Schema.String,
  description: Schema.String,
  provider: Schema.Literals(['aws', 'azure', 'fedramp-palantir', 'gcp', 'metal']),
  createdAt: Schema.String,
  updatedAt: Schema.NullOr(Schema.String),
  sortOrder: Schema.Number,
})

export type FormattedApiStackRegionAnyOf1 = Schema.Schema.Type<
  typeof FormattedApiStackRegionAnyOf1Schema
>

export const FormattedApiStackRegionSchema = Schema.Union([
  FormattedApiStackRegionAnyOfSchema,
  FormattedApiStackRegionAnyOf1Schema,
])

export type FormattedApiStackRegion = Schema.Schema.Type<typeof FormattedApiStackRegionSchema>

export const FormattedOrgMembershipMarketplaceSubscriptionSchema = Schema.NullOr(
  Schema.Struct({ provider: Schema.Literals(['aws', 'azure', 'gcp']), isLegacy: Schema.Boolean }),
).annotate({ jsonSchemaExamples: [{ isLegacy: true, provider: 'aws' }] })

export type FormattedOrgMembershipMarketplaceSubscription = Schema.Schema.Type<
  typeof FormattedOrgMembershipMarketplaceSubscriptionSchema
>

export const FormattedOrgMembershipGrafanaStaffAccessSchema = Schema.NullOr(
  Schema.Struct({
    accessExpiresAt: Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    ticketId: Schema.optionalKey(Schema.NullOr(Schema.String)),
    publicReason: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
).annotate({
  jsonSchemaExamples: [
    {
      publicReason: 'publicReason',
      accessExpiresAt: '2000-01-23T04:56:07.000+00:00',
      ticketId: 'ticketId',
    },
  ],
})

export type FormattedOrgMembershipGrafanaStaffAccess = Schema.Schema.Type<
  typeof FormattedOrgMembershipGrafanaStaffAccessSchema
>

export const FormattedOrgMembershipSchema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  orgId: Schema.Number.check(Schema.isInt()),
  userId: Schema.Number.check(Schema.isInt()),
  status: Schema.Number,
  createdAt: Schema.String,
  updatedAt: Schema.NullOr(Schema.String),
  defaultOrg: Schema.Number,
  role: Schema.Literals(['Admin', 'Editor', 'None', 'SSO Access', 'Viewer']),
  privacy: Schema.Number,
  billing: Schema.Number,
  security: Schema.Number,
  createdBy: Schema.String,
  updatedBy: Schema.String,
  orgName: Schema.String,
  orgSlug: Schema.String,
  orgUrl: Schema.String,
  grafanaCloud: Schema.Literals([0, 1, 11, 2, 31, 4, 41, 6, 9]),
  resellerId: Schema.NullOr(Schema.Number),
  contractTypeId: Schema.Literals([0, 1, 2]),
  allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
  hlUsage: Schema.Number,
  hmCurrentGraphiteUsage: Schema.Number,
  hmCurrentPrometheusUsage: Schema.Number,
  hgDatasourceCnts: Schema.String,
  userFirstName: Schema.String,
  userLastName: Schema.String,
  userUsername: Schema.String,
  userStatus: Schema.optionalKey(Schema.Literals(['active', 'deleted', 'pending', 'unknown'])),
  userEmail: Schema.String,
  userName: Schema.String,
  subscriptions: SubscriptionsSchema,
  marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
  mfaEnabled: Schema.optionalKey(Schema.Boolean),
  extraPermissions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'accesspolicies:write',
        'orgs:read',
        'support-ticket-comments:write',
        'support-tickets:read',
        'support-tickets:write',
      ]),
    ),
  ),
  grafanaStaffAccess: Schema.optionalKey(FormattedOrgMembershipGrafanaStaffAccessSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      grafanaCloud: 3.616076749251911,
      orgSlug: 'orgSlug',
      subscriptions: {
        next: '',
        current: {
          product: '',
          endDate: '',
          payload: '{}',
          publicName: '',
          planBillingCycle: '',
          enterprisePluginsAdded: true,
          isTrial: true,
          plan: '',
          startDate: '',
        },
      },
      role: 'Admin',
      userStatus: 'active',
      hmCurrentPrometheusUsage: 1.0246457001441578,
      privacy: 2.3021358869347655,
      grafanaStaffAccess: {
        publicReason: 'publicReason',
        accessExpiresAt: '2000-01-23T04:56:07.000+00:00',
        ticketId: 'ticketId',
      },
      hlUsage: 7.386281948385884,
      orgUrl: 'orgUrl',
      orgId: 6,
      billing: 7.061401241503109,
      defaultOrg: 5.637376656633329,
      createdAt: 'createdAt',
      security: 9.301444243932576,
      hgDatasourceCnts: 'hgDatasourceCnts',
      userLastName: 'userLastName',
      userEmail: 'userEmail',
      mfaEnabled: true,
      id: 0,
      extraPermissions: ['accesspolicies:write', 'accesspolicies:write'],
      updatedAt: 'updatedAt',
      userUsername: 'userUsername',
      updatedBy: 'updatedBy',
      orgName: 'orgName',
      userFirstName: 'userFirstName',
      userName: 'userName',
      userId: 1,
      contractTypeId: 4.145608029883936,
      resellerId: 2.027123023002322,
      hmCurrentGraphiteUsage: 1.2315135367772556,
      createdBy: 'createdBy',
      allowGCloudTrial: true,
      marketplaceSubscription: { isLegacy: true, provider: 'aws' },
      status: 5.962133916683182,
    },
  ],
})

export type FormattedOrgMembership = Schema.Schema.Type<typeof FormattedOrgMembershipSchema>

export const MarketplaceLicenseRenewalResponseSchema = Schema.Struct({
  token: Schema.String,
}).annotate({ jsonSchemaExamples: [{ token: 'token' }] })

export type MarketplaceLicenseRenewalResponse = Schema.Schema.Type<
  typeof MarketplaceLicenseRenewalResponseSchema
>

export const ItemsInnerSchema = Schema.Struct({
  month: Schema.Number,
  year: Schema.Number,
}).annotate({ jsonSchemaExamples: [{ month: 0.8008281904610115, year: 6.027456183070403 }] })

export type ItemsInner = Schema.Schema.Type<typeof ItemsInnerSchema>

export const OrgBilledUsageHistorySchema = Schema.Struct({
  $schema: Schema.optionalKey(
    Schema.String.annotate({ description: 'A URL to the JSON Schema for this object.' }),
  ),
  items: Schema.Array(ItemsInnerSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      $schema: '$schema',
      items: [
        { month: 0.8008281904610115, year: 6.027456183070403 },
        { month: 0.8008281904610115, year: 6.027456183070403 },
      ],
    },
  ],
})

export type OrgBilledUsageHistory = Schema.Schema.Type<typeof OrgBilledUsageHistorySchema>

export const ItemsInner1Schema = Schema.Struct({
  id: Schema.Number.check(Schema.isInt()),
  orgId: Schema.Number.check(Schema.isInt()),
  userId: Schema.Number.check(Schema.isInt()),
  status: Schema.Number,
  createdAt: Schema.String,
  updatedAt: Schema.NullOr(Schema.String),
  defaultOrg: Schema.Number,
  role: Schema.Literals(['Admin', 'Editor', 'None', 'SSO Access', 'Viewer']),
  privacy: Schema.Number,
  billing: Schema.Number,
  security: Schema.Number,
  createdBy: Schema.String,
  updatedBy: Schema.String,
  orgName: Schema.String,
  orgSlug: Schema.String,
  orgUrl: Schema.String,
  grafanaCloud: Schema.Literals([0, 1, 11, 2, 31, 4, 41, 6, 9]),
  resellerId: Schema.NullOr(Schema.Number),
  contractTypeId: Schema.Literals([0, 1, 2]),
  allowGCloudTrial: Schema.Boolean,
  hlUsage: Schema.Number,
  hmCurrentGraphiteUsage: Schema.Number,
  hmCurrentPrometheusUsage: Schema.Number,
  hgDatasourceCnts: Schema.String,
  userFirstName: Schema.String,
  userLastName: Schema.String,
  userUsername: Schema.String,
  userStatus: Schema.optionalKey(Schema.Literals(['active', 'deleted', 'pending', 'unknown'])),
  userEmail: Schema.String,
  userName: Schema.String,
  subscriptions: SubscriptionsSchema,
  marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
  mfaEnabled: Schema.optionalKey(Schema.Boolean),
  extraPermissions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'accesspolicies:write',
        'orgs:read',
        'support-ticket-comments:write',
        'support-tickets:read',
        'support-tickets:write',
      ]),
    ),
  ),
  grafanaStaffAccess: Schema.optionalKey(FormattedOrgMembershipGrafanaStaffAccessSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      grafanaCloud: 6.84685269835264,
      orgSlug: 'orgSlug',
      subscriptions: {
        next: '',
        current: {
          product: '',
          endDate: '',
          payload: '{}',
          publicName: '',
          planBillingCycle: '',
          enterprisePluginsAdded: true,
          isTrial: true,
          plan: '',
          startDate: '',
        },
      },
      role: 'Admin',
      userStatus: 'active',
      hmCurrentPrometheusUsage: 9.965781217890562,
      privacy: 1.2315135367772556,
      grafanaStaffAccess: {
        publicReason: 'publicReason',
        accessExpiresAt: '2000-01-23T04:56:07.000+00:00',
        ticketId: 'ticketId',
      },
      hlUsage: 4.965218492984954,
      orgUrl: 'orgUrl',
      orgId: 3,
      billing: 1.0246457001441578,
      defaultOrg: 7.386281948385884,
      createdAt: 'createdAt',
      security: 1.4894159098541704,
      hgDatasourceCnts: 'hgDatasourceCnts',
      userLastName: 'userLastName',
      userEmail: 'userEmail',
      mfaEnabled: true,
      id: 9,
      extraPermissions: ['accesspolicies:write', 'accesspolicies:write'],
      updatedAt: 'updatedAt',
      userUsername: 'userUsername',
      updatedBy: 'updatedBy',
      orgName: 'orgName',
      userFirstName: 'userFirstName',
      userName: 'userName',
      userId: 2,
      contractTypeId: 1.1730742509559433,
      resellerId: 7.457744773683766,
      hmCurrentGraphiteUsage: 5.025004791520295,
      createdBy: 'createdBy',
      allowGCloudTrial: true,
      marketplaceSubscription: { isLegacy: true, provider: 'aws' },
      status: 4.145608029883936,
    },
  ],
})

export type ItemsInner1 = Schema.Schema.Type<typeof ItemsInner1Schema>

export const OrgMemberListResponseSchema = Schema.Struct({
  total: Schema.optionalKey(Schema.Number),
  pages: Schema.optionalKey(Schema.Number),
  page: Schema.optionalKey(Schema.Number),
  perPage: Schema.optionalKey(Schema.Number),
  totalCount: Schema.optionalKey(Schema.Number),
  orderBy: Schema.optionalKey(Schema.String),
  direction: Schema.optionalKey(Schema.String),
  cursor: Schema.optionalKey(Schema.Number),
  nextCursor: Schema.optionalKey(Schema.Number),
  items: Schema.Array(ItemsInner1Schema),
  links: Schema.Array(LinksInnerSchema),
}).annotate({
  jsonSchemaExamples: [
    {
      cursor: 2.3021358869347655,
      nextCursor: 7.061401241503109,
      total: 0.8008281904610115,
      pages: 6.027456183070403,
      perPage: 5.962133916683182,
      orderBy: 'orderBy',
      links: [
        { rel: 'rel', href: 'href' },
        { rel: 'rel', href: 'href' },
      ],
      page: 1.4658129805029452,
      totalCount: 5.637376656633329,
      items: [
        {
          grafanaCloud: 6.84685269835264,
          orgSlug: 'orgSlug',
          subscriptions: {
            next: '',
            current: {
              product: '',
              endDate: '',
              payload: '{}',
              publicName: '',
              planBillingCycle: '',
              enterprisePluginsAdded: true,
              isTrial: true,
              plan: '',
              startDate: '',
            },
          },
          role: 'Admin',
          userStatus: 'active',
          hmCurrentPrometheusUsage: 9.965781217890562,
          privacy: 1.2315135367772556,
          grafanaStaffAccess: {
            publicReason: 'publicReason',
            accessExpiresAt: '2000-01-23T04:56:07.000+00:00',
            ticketId: 'ticketId',
          },
          hlUsage: 4.965218492984954,
          orgUrl: 'orgUrl',
          orgId: 3,
          billing: 1.0246457001441578,
          defaultOrg: 7.386281948385884,
          createdAt: 'createdAt',
          security: 1.4894159098541704,
          hgDatasourceCnts: 'hgDatasourceCnts',
          userLastName: 'userLastName',
          userEmail: 'userEmail',
          mfaEnabled: true,
          id: 9,
          extraPermissions: ['accesspolicies:write', 'accesspolicies:write'],
          updatedAt: 'updatedAt',
          userUsername: 'userUsername',
          updatedBy: 'updatedBy',
          orgName: 'orgName',
          userFirstName: 'userFirstName',
          userName: 'userName',
          userId: 2,
          contractTypeId: 1.1730742509559433,
          resellerId: 7.457744773683766,
          hmCurrentGraphiteUsage: 5.025004791520295,
          createdBy: 'createdBy',
          allowGCloudTrial: true,
          marketplaceSubscription: { isLegacy: true, provider: 'aws' },
          status: 4.145608029883936,
        },
        {
          grafanaCloud: 6.84685269835264,
          orgSlug: 'orgSlug',
          subscriptions: {
            next: '',
            current: {
              product: '',
              endDate: '',
              payload: '{}',
              publicName: '',
              planBillingCycle: '',
              enterprisePluginsAdded: true,
              isTrial: true,
              plan: '',
              startDate: '',
            },
          },
          role: 'Admin',
          userStatus: 'active',
          hmCurrentPrometheusUsage: 9.965781217890562,
          privacy: 1.2315135367772556,
          grafanaStaffAccess: {
            publicReason: 'publicReason',
            accessExpiresAt: '2000-01-23T04:56:07.000+00:00',
            ticketId: 'ticketId',
          },
          hlUsage: 4.965218492984954,
          orgUrl: 'orgUrl',
          orgId: 3,
          billing: 1.0246457001441578,
          defaultOrg: 7.386281948385884,
          createdAt: 'createdAt',
          security: 1.4894159098541704,
          hgDatasourceCnts: 'hgDatasourceCnts',
          userLastName: 'userLastName',
          userEmail: 'userEmail',
          mfaEnabled: true,
          id: 9,
          extraPermissions: ['accesspolicies:write', 'accesspolicies:write'],
          updatedAt: 'updatedAt',
          userUsername: 'userUsername',
          updatedBy: 'updatedBy',
          orgName: 'orgName',
          userFirstName: 'userFirstName',
          userName: 'userName',
          userId: 2,
          contractTypeId: 1.1730742509559433,
          resellerId: 7.457744773683766,
          hmCurrentGraphiteUsage: 5.025004791520295,
          createdBy: 'createdBy',
          allowGCloudTrial: true,
          marketplaceSubscription: { isLegacy: true, provider: 'aws' },
          status: 4.145608029883936,
        },
      ],
      direction: 'direction',
    },
  ],
})

export type OrgMemberListResponse = Schema.Schema.Type<typeof OrgMemberListResponseSchema>

export const StackRegionV1Schema = Schema.StructWithRest(
  Schema.Struct({
    description: Schema.NullOr(Schema.String),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'id of the region' }),
    name: Schema.String,
    provider: Schema.String,
    publicName: Schema.NullOr(Schema.String),
    slug: Schema.String.annotate({ description: 'slug of the region' }),
    visibility: Schema.Literals(['public', 'private', 'customer-restricted']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['description', 'id', 'name', 'provider', 'publicName', 'slug', 'visibility'].includes(key),
    ),
  ),
)

export type StackRegionV1 = Schema.Schema.Type<typeof StackRegionV1Schema>

export const APIListResponseStackRegionV1Schema = Schema.StructWithRest(
  Schema.Struct({ items: Schema.NullOr(Schema.Array(StackRegionV1Schema)) }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))

export type APIListResponseStackRegionV1 = Schema.Schema.Type<
  typeof APIListResponseStackRegionV1Schema
>

export const BasicPrivateConnectivityInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    alias: Schema.optionalKey(Schema.String),
    availabilityZoneIds: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    availabilityZones: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    domainNames: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    endpointName: Schema.optionalKey(Schema.String),
    privateDNS: Schema.optionalKey(Schema.String),
    regions: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
    serviceAttachment: Schema.optionalKey(Schema.String),
    serviceName: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'alias',
          'availabilityZoneIds',
          'availabilityZones',
          'domainNames',
          'endpointName',
          'privateDNS',
          'regions',
          'serviceAttachment',
          'serviceName',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
        regions: ['regions', 'regions'],
        serviceAttachment: 'serviceAttachment',
        alias: 'alias',
        endpointName: 'endpointName',
        availabilityZones: ['availabilityZones', 'availabilityZones'],
        domainNames: ['domainNames', 'domainNames'],
        privateDNS: 'privateDNS',
        serviceName: 'serviceName',
      },
    ],
  })

export type BasicPrivateConnectivityInfo = Schema.Schema.Type<
  typeof BasicPrivateConnectivityInfoSchema
>

export const CreateServiceAccountBodyIsDisabledSchema = Schema.Union([
  Schema.Boolean,
  Schema.Number.check(Schema.isInt()),
  Schema.String,
]).annotate({ description: 'whether the service account is disabled' })

export type CreateServiceAccountBodyIsDisabled = Schema.Schema.Type<
  typeof CreateServiceAccountBodyIsDisabledSchema
>

export const CreateServiceAccountBodySchema = Schema.StructWithRest(
  Schema.Struct({
    isDisabled: Schema.optionalKey(CreateServiceAccountBodyIsDisabledSchema),
    name: Schema.String.annotate({ description: 'service account name' }),
    role: Schema.String.annotate({ description: "the service account's role" }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['isDisabled', 'name', 'role'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ role: 'role', name: 'name', isDisabled: true }] })

export type CreateServiceAccountBody = Schema.Schema.Type<typeof CreateServiceAccountBodySchema>

export const CreateServiceAccountTokenBodySchema = Schema.StructWithRest(
  Schema.Struct({
    name: Schema.String.annotate({ description: 'service account token name' }),
    secondsToLive: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'seconds until expiry; omit for no expiry' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['name', 'secondsToLive'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ name: 'name', secondsToLive: 0 }] })

export type CreateServiceAccountTokenBody = Schema.Schema.Type<
  typeof CreateServiceAccountTokenBodySchema
>

export const ErrorPayloadSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.String,
    message: Schema.String,
    requestId: Schema.String,
    statusCode: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['code', 'message', 'requestId', 'statusCode'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      { code: 'code', requestId: 'requestId', message: 'message', statusCode: 6 },
    ],
  })

export type ErrorPayload = Schema.Schema.Type<typeof ErrorPayloadSchema>

export const StackConnectionAppPlatformV1Schema = Schema.StructWithRest(
  Schema.Struct({ caData: Schema.optionalKey(Schema.String), url: Schema.String }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['caData', 'url'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ url: 'url', caData: 'caData' }] })

export type StackConnectionAppPlatformV1 = Schema.Schema.Type<
  typeof StackConnectionAppPlatformV1Schema
>

export const StackConnectionPdcV1Schema = Schema.StructWithRest(
  Schema.Struct({
    api: BasicPrivateConnectivityInfoSchema,
    gateway: BasicPrivateConnectivityInfoSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['api', 'gateway'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        api: {
          availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
          regions: ['regions', 'regions'],
          serviceAttachment: 'serviceAttachment',
          alias: 'alias',
          endpointName: 'endpointName',
          availabilityZones: ['availabilityZones', 'availabilityZones'],
          domainNames: ['domainNames', 'domainNames'],
          privateDNS: 'privateDNS',
          serviceName: 'serviceName',
        },
        gateway: {
          availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
          regions: ['regions', 'regions'],
          serviceAttachment: 'serviceAttachment',
          alias: 'alias',
          endpointName: 'endpointName',
          availabilityZones: ['availabilityZones', 'availabilityZones'],
          domainNames: ['domainNames', 'domainNames'],
          privateDNS: 'privateDNS',
          serviceName: 'serviceName',
        },
      },
    ],
  })

export type StackConnectionPdcV1 = Schema.Schema.Type<typeof StackConnectionPdcV1Schema>

export const InstanceConnectionTenantSchema = Schema.StructWithRest(
  Schema.Struct({
    allowlistUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'Allowlist API endpoint' }),
    ),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'tenant id' }),
    info: Schema.optionalKey(BasicPrivateConnectivityInfoSchema),
    ipAllowListCNAME: Schema.NullOr(Schema.String).annotate({ description: 'IP allow list CNAME' }),
    type: Schema.String.annotate({ description: 'tenant type' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['allowlistUrl', 'id', 'info', 'ipAllowListCNAME', 'type'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        ipAllowListCNAME: 'ipAllowListCNAME',
        id: 0,
        type: 'type',
        allowlistUrl: 'allowlistUrl',
        info: {
          availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
          regions: ['regions', 'regions'],
          serviceAttachment: 'serviceAttachment',
          alias: 'alias',
          endpointName: 'endpointName',
          availabilityZones: ['availabilityZones', 'availabilityZones'],
          domainNames: ['domainNames', 'domainNames'],
          privateDNS: 'privateDNS',
          serviceName: 'serviceName',
        },
      },
    ],
  })

export type InstanceConnectionTenant = Schema.Schema.Type<typeof InstanceConnectionTenantSchema>

export const FormattedApiInstancePrivateConnectivityInfoSchema = Schema.StructWithRest(
  Schema.Struct({
    otlp: Schema.optionalKey(BasicPrivateConnectivityInfoSchema),
    pdc: Schema.optionalKey(StackConnectionPdcV1Schema),
    tenants: Schema.NullOr(Schema.Array(InstanceConnectionTenantSchema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['otlp', 'pdc', 'tenants'].includes(key)),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        tenants: [
          {
            ipAllowListCNAME: 'ipAllowListCNAME',
            id: 0,
            type: 'type',
            allowlistUrl: 'allowlistUrl',
            info: {
              availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
              regions: ['regions', 'regions'],
              serviceAttachment: 'serviceAttachment',
              alias: 'alias',
              endpointName: 'endpointName',
              availabilityZones: ['availabilityZones', 'availabilityZones'],
              domainNames: ['domainNames', 'domainNames'],
              privateDNS: 'privateDNS',
              serviceName: 'serviceName',
            },
          },
          {
            ipAllowListCNAME: 'ipAllowListCNAME',
            id: 0,
            type: 'type',
            allowlistUrl: 'allowlistUrl',
            info: {
              availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
              regions: ['regions', 'regions'],
              serviceAttachment: 'serviceAttachment',
              alias: 'alias',
              endpointName: 'endpointName',
              availabilityZones: ['availabilityZones', 'availabilityZones'],
              domainNames: ['domainNames', 'domainNames'],
              privateDNS: 'privateDNS',
              serviceName: 'serviceName',
            },
          },
        ],
        otlp: {
          availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
          regions: ['regions', 'regions'],
          serviceAttachment: 'serviceAttachment',
          alias: 'alias',
          endpointName: 'endpointName',
          availabilityZones: ['availabilityZones', 'availabilityZones'],
          domainNames: ['domainNames', 'domainNames'],
          privateDNS: 'privateDNS',
          serviceName: 'serviceName',
        },
        pdc: {
          api: {
            availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
            regions: ['regions', 'regions'],
            serviceAttachment: 'serviceAttachment',
            alias: 'alias',
            endpointName: 'endpointName',
            availabilityZones: ['availabilityZones', 'availabilityZones'],
            domainNames: ['domainNames', 'domainNames'],
            privateDNS: 'privateDNS',
            serviceName: 'serviceName',
          },
          gateway: {
            availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
            regions: ['regions', 'regions'],
            serviceAttachment: 'serviceAttachment',
            alias: 'alias',
            endpointName: 'endpointName',
            availabilityZones: ['availabilityZones', 'availabilityZones'],
            domainNames: ['domainNames', 'domainNames'],
            privateDNS: 'privateDNS',
            serviceName: 'serviceName',
          },
        },
      },
    ],
  })

export type FormattedApiInstancePrivateConnectivityInfo = Schema.Schema.Type<
  typeof FormattedApiInstancePrivateConnectivityInfoSchema
>

export const FormattedApiInstanceConnectionsSchema = Schema.StructWithRest(
  Schema.Struct({
    appPlatform: Schema.optionalKey(StackConnectionAppPlatformV1Schema),
    influxUrl: Schema.optionalKey(Schema.String),
    oncallApiUrl: Schema.optionalKey(Schema.String),
    otlpHttpUrl: Schema.NullOr(Schema.String),
    otlpMultiAZ: Schema.Boolean,
    privateConnectivityInfo: FormattedApiInstancePrivateConnectivityInfoSchema,
    syntheticMonitoringApiUrl: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'appPlatform',
          'influxUrl',
          'oncallApiUrl',
          'otlpHttpUrl',
          'otlpMultiAZ',
          'privateConnectivityInfo',
          'syntheticMonitoringApiUrl',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        otlpHttpUrl: 'otlpHttpUrl',
        influxUrl: 'influxUrl',
        oncallApiUrl: 'oncallApiUrl',
        appPlatform: { url: 'url', caData: 'caData' },
        syntheticMonitoringApiUrl: 'syntheticMonitoringApiUrl',
        otlpMultiAZ: true,
        privateConnectivityInfo: {
          tenants: [
            {
              ipAllowListCNAME: 'ipAllowListCNAME',
              id: 0,
              type: 'type',
              allowlistUrl: 'allowlistUrl',
              info: {
                availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
                regions: ['regions', 'regions'],
                serviceAttachment: 'serviceAttachment',
                alias: 'alias',
                endpointName: 'endpointName',
                availabilityZones: ['availabilityZones', 'availabilityZones'],
                domainNames: ['domainNames', 'domainNames'],
                privateDNS: 'privateDNS',
                serviceName: 'serviceName',
              },
            },
            {
              ipAllowListCNAME: 'ipAllowListCNAME',
              id: 0,
              type: 'type',
              allowlistUrl: 'allowlistUrl',
              info: {
                availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
                regions: ['regions', 'regions'],
                serviceAttachment: 'serviceAttachment',
                alias: 'alias',
                endpointName: 'endpointName',
                availabilityZones: ['availabilityZones', 'availabilityZones'],
                domainNames: ['domainNames', 'domainNames'],
                privateDNS: 'privateDNS',
                serviceName: 'serviceName',
              },
            },
          ],
          otlp: {
            availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
            regions: ['regions', 'regions'],
            serviceAttachment: 'serviceAttachment',
            alias: 'alias',
            endpointName: 'endpointName',
            availabilityZones: ['availabilityZones', 'availabilityZones'],
            domainNames: ['domainNames', 'domainNames'],
            privateDNS: 'privateDNS',
            serviceName: 'serviceName',
          },
          pdc: {
            api: {
              availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
              regions: ['regions', 'regions'],
              serviceAttachment: 'serviceAttachment',
              alias: 'alias',
              endpointName: 'endpointName',
              availabilityZones: ['availabilityZones', 'availabilityZones'],
              domainNames: ['domainNames', 'domainNames'],
              privateDNS: 'privateDNS',
              serviceName: 'serviceName',
            },
            gateway: {
              availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
              regions: ['regions', 'regions'],
              serviceAttachment: 'serviceAttachment',
              alias: 'alias',
              endpointName: 'endpointName',
              availabilityZones: ['availabilityZones', 'availabilityZones'],
              domainNames: ['domainNames', 'domainNames'],
              privateDNS: 'privateDNS',
              serviceName: 'serviceName',
            },
          },
        },
      },
    ],
  })

export type FormattedApiInstanceConnections = Schema.Schema.Type<
  typeof FormattedApiInstanceConnectionsSchema
>

export const InstanceUserSchema = Schema.StructWithRest(
  Schema.Struct({
    createdAt: Schema.String.annotate({ description: 'when the user was created' }),
    email: Schema.String.annotate({ description: 'email of the user' }),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'id of the user' }),
    isServiceAccount: Schema.Boolean.annotate({
      description: 'whether the user is a service account',
    }),
    lastSeenAt: Schema.NullOr(Schema.String).annotate({
      description: 'when the user was last seen, null if never',
    }),
    login: Schema.String.annotate({ description: 'login/username of the user' }),
    name: Schema.String.annotate({ description: 'full name of the user' }),
    role: Schema.String.annotate({ description: 'role of the user on the instance' }),
    updatedAt: Schema.String.annotate({ description: 'when the user was last updated' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'createdAt',
          'email',
          'id',
          'isServiceAccount',
          'lastSeenAt',
          'login',
          'name',
          'role',
          'updatedAt',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        lastSeenAt: 'lastSeenAt',
        createdAt: 'createdAt',
        role: 'role',
        name: 'name',
        id: 0,
        login: 'login',
        email: 'email',
        isServiceAccount: true,
        updatedAt: 'updatedAt',
      },
    ],
  })

export type InstanceUser = Schema.Schema.Type<typeof InstanceUserSchema>

export const InstanceUsersResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.NullOr(Schema.Array(InstanceUserSchema)).annotate({
      description: "the instance's users",
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['items'].includes(key))))
  .annotate({
    jsonSchemaExamples: [
      {
        items: [
          {
            lastSeenAt: 'lastSeenAt',
            createdAt: 'createdAt',
            role: 'role',
            name: 'name',
            id: 0,
            login: 'login',
            email: 'email',
            isServiceAccount: true,
            updatedAt: 'updatedAt',
          },
          {
            lastSeenAt: 'lastSeenAt',
            createdAt: 'createdAt',
            role: 'role',
            name: 'name',
            id: 0,
            login: 'login',
            email: 'email',
            isServiceAccount: true,
            updatedAt: 'updatedAt',
          },
        ],
      },
    ],
  })

export type InstanceUsersResponse = Schema.Schema.Type<typeof InstanceUsersResponseSchema>

export const NewApiKeyResultSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'service account token id' }),
    key: Schema.String.annotate({ description: 'the generated service account token secret' }),
    name: Schema.String.annotate({ description: 'service account token name' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['id', 'key', 'name'].includes(key)),
    ),
  )
  .annotate({ jsonSchemaExamples: [{ name: 'name', id: 0, key: 'key' }] })

export type NewApiKeyResult = Schema.Schema.Type<typeof NewApiKeyResultSchema>

export const StackV1Schema = Schema.StructWithRest(
  Schema.Struct({
    deleteProtection: Schema.Boolean.annotate({
      description: 'protection active or not for the stack',
    }),
    description: Schema.NullOr(Schema.String).annotate({ description: 'description of the stack' }),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'id of the stack' }),
    labels: Schema.Record(Schema.String, Schema.String).annotate({
      description: 'labels to add to the stack',
    }),
    name: Schema.String.annotate({ description: 'of the stack' }),
    orgId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'id of the org' }),
    orgSlug: Schema.String.annotate({ description: 'org owning the stack' }),
    region: Schema.String.annotate({ description: 'region of the stack' }),
    slug: Schema.String.annotate({ description: 'slug of the stack' }),
    url: Schema.String.annotate({ description: 'url for the stack' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'deleteProtection',
          'description',
          'id',
          'labels',
          'name',
          'orgId',
          'orgSlug',
          'region',
          'slug',
          'url',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        orgSlug: 'orgSlug',
        deleteProtection: true,
        name: 'name',
        description: 'description',
        id: 0,
        region: 'region',
        orgId: 6,
        slug: 'slug',
        url: 'url',
        labels: { key: 'labels' },
      },
    ],
  })

export type StackV1 = Schema.Schema.Type<typeof StackV1Schema>

export const PaginatedResponseStackV1Schema = Schema.StructWithRest(
  Schema.Struct({
    items: Schema.NullOr(Schema.Array(StackV1Schema)).annotate({
      description: 'items requested for the current page',
    }),
    page: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'index of the current page (starting on 1)' }),
    pageSize: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'applied page size' }),
    pages: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'number of pages' }),
    total: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'total of amount of items matching the request' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['items', 'page', 'pageSize', 'pages', 'total'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        total: 2,
        pages: 5,
        pageSize: 5,
        page: 1,
        items: [
          {
            orgSlug: 'orgSlug',
            deleteProtection: true,
            name: 'name',
            description: 'description',
            id: 0,
            region: 'region',
            orgId: 6,
            slug: 'slug',
            url: 'url',
            labels: { key: 'labels' },
          },
          {
            orgSlug: 'orgSlug',
            deleteProtection: true,
            name: 'name',
            description: 'description',
            id: 0,
            region: 'region',
            orgId: 6,
            slug: 'slug',
            url: 'url',
            labels: { key: 'labels' },
          },
        ],
      },
    ],
  })

export type PaginatedResponseStackV1 = Schema.Schema.Type<typeof PaginatedResponseStackV1Schema>

export const ServiceAccountDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    accessControl: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Boolean).annotate({
        description: 'resolved access control permissions',
      }),
    ),
    avatarUrl: Schema.String.annotate({ description: "the service account's avatar url" }),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'service account id' }),
    isDisabled: Schema.Boolean.annotate({ description: 'whether the service account is disabled' }),
    isExternal: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'whether the service account is externally managed' }),
    ),
    login: Schema.String.annotate({ description: 'service account login' }),
    name: Schema.String.annotate({ description: 'service account name' }),
    orgId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'grafana org id the service account belongs to' }),
    role: Schema.String.annotate({ description: "the service account's role" }),
    tokens: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'number of tokens on the service account' }),
    uid: Schema.optionalKey(Schema.String.annotate({ description: 'service account uid' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accessControl',
          'avatarUrl',
          'id',
          'isDisabled',
          'isExternal',
          'login',
          'name',
          'orgId',
          'role',
          'tokens',
          'uid',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        accessControl: { key: true },
        uid: 'uid',
        role: 'role',
        isExternal: true,
        avatarUrl: 'avatarUrl',
        name: 'name',
        tokens: 1,
        id: 0,
        isDisabled: true,
        login: 'login',
        orgId: 6,
      },
    ],
  })

export type ServiceAccountDTO = Schema.Schema.Type<typeof ServiceAccountDTOSchema>

export const ServiceAccountProfileDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    accessControl: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.Boolean).annotate({
        description: 'resolved access control permissions',
      }),
    ),
    avatarUrl: Schema.String.annotate({ description: "the service account's avatar url" }),
    createdAt: Schema.String.annotate({
      description: 'when the service account was created (RFC3339)',
    }),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'service account id' }),
    isDisabled: Schema.Boolean.annotate({ description: 'whether the service account is disabled' }),
    isExternal: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'whether the service account is externally managed' }),
    ),
    login: Schema.String.annotate({ description: 'service account login' }),
    name: Schema.String.annotate({ description: 'service account name' }),
    orgId: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'grafana org id the service account belongs to' }),
    requiredBy: Schema.optionalKey(
      Schema.String.annotate({
        description: 'the external service requiring this service account',
      }),
    ),
    role: Schema.String.annotate({ description: "the service account's role" }),
    teams: Schema.NullOr(Schema.Array(Schema.String)).annotate({
      description: 'names of the teams the service account belongs to',
    }),
    tokens: Schema.optionalKey(
      Schema.Union([
        Schema.BigInt,
        Schema.Number.check(Schema.isInt()),
        Schema.String.check(Schema.isPattern(/^-?\d+$/)),
      ])
        .pipe(
          Schema.decodeTo(
            Schema.BigInt,
            SchemaTransformation.transform({
              decode: (input) => BigInt(input),
              encode: (output) => output,
            }),
          ),
        )
        .check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        )
        .annotate({ description: 'number of tokens on the service account' }),
    ),
    uid: Schema.optionalKey(Schema.String.annotate({ description: 'service account uid' })),
    updatedAt: Schema.String.annotate({
      description: 'when the service account was last updated (RFC3339)',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accessControl',
          'avatarUrl',
          'createdAt',
          'id',
          'isDisabled',
          'isExternal',
          'login',
          'name',
          'orgId',
          'requiredBy',
          'role',
          'teams',
          'tokens',
          'uid',
          'updatedAt',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        accessControl: { key: true },
        requiredBy: 'requiredBy',
        role: 'role',
        isExternal: true,
        teams: ['teams', 'teams'],
        avatarUrl: 'avatarUrl',
        login: 'login',
        orgId: 6,
        createdAt: 'createdAt',
        uid: 'uid',
        name: 'name',
        tokens: 1,
        id: 0,
        isDisabled: true,
        updatedAt: 'updatedAt',
      },
    ],
  })

export type ServiceAccountProfileDTO = Schema.Schema.Type<typeof ServiceAccountProfileDTOSchema>

export const ServiceAccountSearchResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    page: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'the current page number' }),
    perPage: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'the number of service accounts per page' }),
    serviceAccounts: Schema.Array(ServiceAccountDTOSchema).annotate({
      description: 'service accounts on this page',
    }),
    totalCount: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'total number of service accounts matching the query' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['page', 'perPage', 'serviceAccounts', 'totalCount'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        perPage: 6,
        serviceAccounts: [
          {
            accessControl: { key: true },
            uid: 'uid',
            role: 'role',
            isExternal: true,
            avatarUrl: 'avatarUrl',
            name: 'name',
            tokens: 1,
            id: 0,
            isDisabled: true,
            login: 'login',
            orgId: 6,
          },
          {
            accessControl: { key: true },
            uid: 'uid',
            role: 'role',
            isExternal: true,
            avatarUrl: 'avatarUrl',
            name: 'name',
            tokens: 1,
            id: 0,
            isDisabled: true,
            login: 'login',
            orgId: 6,
          },
        ],
        page: 0,
        totalCount: 1,
      },
    ],
  })

export type ServiceAccountSearchResponse = Schema.Schema.Type<
  typeof ServiceAccountSearchResponseSchema
>

export const StackCheckReadinessV1Schema = Schema.StructWithRest(
  Schema.Struct({
    ready: Schema.Boolean.annotate({
      description: 'true if the stack can be used already, false otherwise',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['ready'].includes(key))))
  .annotate({ jsonSchemaExamples: [{ ready: true }] })

export type StackCheckReadinessV1 = Schema.Schema.Type<typeof StackCheckReadinessV1Schema>

export const StackCheckRequestV1Schema = Schema.StructWithRest(
  Schema.Struct({
    org: Schema.optionalKey(Schema.String.annotate({ description: 'org owning the stack' })),
    url: Schema.String.annotate({ description: 'url for the stack' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['org', 'url'].includes(key))),
  )
  .annotate({ jsonSchemaExamples: [{ org: 'org', url: 'url' }] })

export type StackCheckRequestV1 = Schema.Schema.Type<typeof StackCheckRequestV1Schema>

export const StackCheckV1Schema = Schema.StructWithRest(
  Schema.Struct({
    slug: Schema.String.annotate({ description: 'slug of the stack' }),
    url: Schema.String.annotate({ description: 'url for the stack' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['slug', 'url'].includes(key))),
  )
  .annotate({ jsonSchemaExamples: [{ slug: 'slug', url: 'url' }] })

export type StackCheckV1 = Schema.Schema.Type<typeof StackCheckV1Schema>

export const StackConnectionOtlpV1Schema = Schema.StructWithRest(
  Schema.Struct({
    multiAZ: Schema.Boolean.annotate({ description: 'whether OTLP is multi-AZ' }),
    privateConnectivityInfo: Schema.optionalKey(BasicPrivateConnectivityInfoSchema),
    url: Schema.optionalKey(Schema.String.annotate({ description: 'OTLP HTTP endpoint URL' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['multiAZ', 'privateConnectivityInfo', 'url'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        multiAZ: true,
        privateConnectivityInfo: {
          availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
          regions: ['regions', 'regions'],
          serviceAttachment: 'serviceAttachment',
          alias: 'alias',
          endpointName: 'endpointName',
          availabilityZones: ['availabilityZones', 'availabilityZones'],
          domainNames: ['domainNames', 'domainNames'],
          privateDNS: 'privateDNS',
          serviceName: 'serviceName',
        },
        url: 'url',
      },
    ],
  })

export type StackConnectionOtlpV1 = Schema.Schema.Type<typeof StackConnectionOtlpV1Schema>

export const StackConnectionServicesV1Schema = Schema.StructWithRest(
  Schema.Struct({
    influxUrl: Schema.optionalKey(Schema.String),
    oncallApiUrl: Schema.optionalKey(Schema.String),
    syntheticMonitoringApiUrl: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['influxUrl', 'oncallApiUrl', 'syntheticMonitoringApiUrl'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        influxUrl: 'influxUrl',
        oncallApiUrl: 'oncallApiUrl',
        syntheticMonitoringApiUrl: 'syntheticMonitoringApiUrl',
      },
    ],
  })

export type StackConnectionServicesV1 = Schema.Schema.Type<typeof StackConnectionServicesV1Schema>

export const StackConnectionTenantV1Schema = Schema.StructWithRest(
  Schema.Struct({
    allowlistUrl: Schema.optionalKey(
      Schema.String.annotate({ description: 'Allowlist API endpoint' }),
    ),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'tenant id' }),
    privateConnectivityInfo: Schema.optionalKey(BasicPrivateConnectivityInfoSchema),
    type: Schema.String.annotate({ description: 'tenant type' }),
    url: Schema.optionalKey(Schema.String.annotate({ description: 'URL for the tenant' })),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['allowlistUrl', 'id', 'privateConnectivityInfo', 'type', 'url'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        id: 0,
        privateConnectivityInfo: {
          availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
          regions: ['regions', 'regions'],
          serviceAttachment: 'serviceAttachment',
          alias: 'alias',
          endpointName: 'endpointName',
          availabilityZones: ['availabilityZones', 'availabilityZones'],
          domainNames: ['domainNames', 'domainNames'],
          privateDNS: 'privateDNS',
          serviceName: 'serviceName',
        },
        type: 'type',
        url: 'url',
        allowlistUrl: 'allowlistUrl',
      },
    ],
  })

export type StackConnectionTenantV1 = Schema.Schema.Type<typeof StackConnectionTenantV1Schema>

export const StackConnectionsV1Schema = Schema.StructWithRest(
  Schema.Struct({
    appPlatform: Schema.optionalKey(StackConnectionAppPlatformV1Schema),
    otlp: Schema.optionalKey(StackConnectionOtlpV1Schema),
    pdc: Schema.optionalKey(StackConnectionPdcV1Schema),
    services: Schema.optionalKey(StackConnectionServicesV1Schema),
    tenants: Schema.NullOr(Schema.Array(StackConnectionTenantV1Schema)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['appPlatform', 'otlp', 'pdc', 'services', 'tenants'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        tenants: [
          {
            id: 0,
            privateConnectivityInfo: {
              availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
              regions: ['regions', 'regions'],
              serviceAttachment: 'serviceAttachment',
              alias: 'alias',
              endpointName: 'endpointName',
              availabilityZones: ['availabilityZones', 'availabilityZones'],
              domainNames: ['domainNames', 'domainNames'],
              privateDNS: 'privateDNS',
              serviceName: 'serviceName',
            },
            type: 'type',
            url: 'url',
            allowlistUrl: 'allowlistUrl',
          },
          {
            id: 0,
            privateConnectivityInfo: {
              availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
              regions: ['regions', 'regions'],
              serviceAttachment: 'serviceAttachment',
              alias: 'alias',
              endpointName: 'endpointName',
              availabilityZones: ['availabilityZones', 'availabilityZones'],
              domainNames: ['domainNames', 'domainNames'],
              privateDNS: 'privateDNS',
              serviceName: 'serviceName',
            },
            type: 'type',
            url: 'url',
            allowlistUrl: 'allowlistUrl',
          },
        ],
        appPlatform: { url: 'url', caData: 'caData' },
        services: {
          influxUrl: 'influxUrl',
          oncallApiUrl: 'oncallApiUrl',
          syntheticMonitoringApiUrl: 'syntheticMonitoringApiUrl',
        },
        otlp: {
          multiAZ: true,
          privateConnectivityInfo: {
            availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
            regions: ['regions', 'regions'],
            serviceAttachment: 'serviceAttachment',
            alias: 'alias',
            endpointName: 'endpointName',
            availabilityZones: ['availabilityZones', 'availabilityZones'],
            domainNames: ['domainNames', 'domainNames'],
            privateDNS: 'privateDNS',
            serviceName: 'serviceName',
          },
          url: 'url',
        },
        pdc: {
          api: {
            availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
            regions: ['regions', 'regions'],
            serviceAttachment: 'serviceAttachment',
            alias: 'alias',
            endpointName: 'endpointName',
            availabilityZones: ['availabilityZones', 'availabilityZones'],
            domainNames: ['domainNames', 'domainNames'],
            privateDNS: 'privateDNS',
            serviceName: 'serviceName',
          },
          gateway: {
            availabilityZoneIds: ['availabilityZoneIds', 'availabilityZoneIds'],
            regions: ['regions', 'regions'],
            serviceAttachment: 'serviceAttachment',
            alias: 'alias',
            endpointName: 'endpointName',
            availabilityZones: ['availabilityZones', 'availabilityZones'],
            domainNames: ['domainNames', 'domainNames'],
            privateDNS: 'privateDNS',
            serviceName: 'serviceName',
          },
        },
      },
    ],
  })

export type StackConnectionsV1 = Schema.Schema.Type<typeof StackConnectionsV1Schema>

export const StackCreateRequestV1Schema = Schema.StructWithRest(
  Schema.Struct({
    deleteProtection: Schema.NullOr(Schema.Boolean)
      .pipe(Schema.withDecodingDefault(Effect.succeed(true)))
      .annotate({ description: 'protection active or not for the stack' }),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'description of the stack' }),
    ),
    labels: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'labels to add to the stack',
      }),
    ),
    name: Schema.String.annotate({ description: 'of the stack' }),
    org: Schema.String.annotate({ description: 'org owning the stack' }),
    plugins: Schema.optionalKey(
      Schema.NullOr(Schema.Array(Schema.String)).annotate({
        description: 'plugins to install to the stack',
      }),
    ),
    region: Schema.String.annotate({ description: 'region of the stack' }),
    slug: Schema.String.annotate({ description: 'slug of the stack' }),
    stackType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('cloud'))).annotate({
      description: 'type of the stack',
    }),
    url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'url for the stack' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'deleteProtection',
          'description',
          'labels',
          'name',
          'org',
          'plugins',
          'region',
          'slug',
          'stackType',
          'url',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        org: 'org',
        plugins: ['plugins', 'plugins'],
        deleteProtection: true,
        name: 'name',
        description: 'description',
        region: 'region',
        stackType: 'cloud',
        slug: 'slug',
        url: 'url',
        labels: { key: 'labels' },
      },
    ],
  })

export type StackCreateRequestV1 = Schema.Schema.Type<typeof StackCreateRequestV1Schema>

export const StackUpdateRequestV1Schema = Schema.StructWithRest(
  Schema.Struct({
    deleteProtection: Schema.optionalKey(
      Schema.NullOr(Schema.Boolean).annotate({
        description: 'protection active or not for the stack',
      }),
    ),
    description: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'description of the stack' }),
    ),
    labels: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'labels to add to the stack',
      }),
    ),
    name: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'of the stack' }),
    ),
    slug: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'slug of the stack' }),
    ),
    url: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'url for the stack' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['deleteProtection', 'description', 'labels', 'name', 'slug', 'url'].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        deleteProtection: true,
        name: 'name',
        description: 'description',
        slug: 'slug',
        url: 'url',
        labels: { key: 'labels' },
      },
    ],
  })

export type StackUpdateRequestV1 = Schema.Schema.Type<typeof StackUpdateRequestV1Schema>

export const TokenDTOSchema = Schema.StructWithRest(
  Schema.Struct({
    created: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'when the token was created (RFC3339)' }),
    expiration: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'when the token expires (RFC3339)' }),
    hasExpired: Schema.Boolean.annotate({ description: 'whether the token has expired' }),
    id: Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ description: 'service account token id' }),
    isRevoked: Schema.NullOr(Schema.Boolean).annotate({
      description: 'whether the token has been revoked',
    }),
    lastUsedAt: Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ description: 'when the token was last used (RFC3339)' }),
    name: Schema.String.annotate({ description: 'service account token name' }),
    secondsUntilExpiration: Schema.NullOr(Schema.Number).annotate({
      description: 'seconds until the token expires',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'created',
          'expiration',
          'hasExpired',
          'id',
          'isRevoked',
          'lastUsedAt',
          'name',
          'secondsUntilExpiration',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    jsonSchemaExamples: [
      {
        isRevoked: true,
        hasExpired: true,
        lastUsedAt: '2000-01-23T04:56:07.000+00:00',
        created: '2000-01-23T04:56:07.000+00:00',
        name: 'name',
        secondsUntilExpiration: 6.027456183070403,
        expiration: '2000-01-23T04:56:07.000+00:00',
        id: 0,
      },
    ],
  })

export type TokenDTO = Schema.Schema.Type<typeof TokenDTOSchema>

export const FormattedApiApiKeyIdSchema = Schema.Union([Schema.String, Schema.Number])

export type FormattedApiApiKeyId = Schema.Schema.Type<typeof FormattedApiApiKeyIdSchema>

export const FormattedApiApiKeySchema = Schema.Struct({
  id: Schema.optionalKey(FormattedApiApiKeyIdSchema),
})

export type FormattedApiApiKey = Schema.Schema.Type<typeof FormattedApiApiKeySchema>

export const FormattedApiApiKeyListResponseItemsInnerSchema = Schema.Struct({
  id: Schema.optionalKey(FormattedApiApiKeyIdSchema),
})

export type FormattedApiApiKeyListResponseItemsInner = Schema.Schema.Type<
  typeof FormattedApiApiKeyListResponseItemsInnerSchema
>

export const FormattedApiApiKeyListResponseSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(FormattedApiApiKeyListResponseItemsInnerSchema)),
})

export type FormattedApiApiKeyListResponse = Schema.Schema.Type<
  typeof FormattedApiApiKeyListResponseSchema
>

export const GetInstances200ResponseSchema = Schema.Struct({
  items: Schema.Array(FormattedApiInstanceSchema),
  orderBy: Schema.String,
  direction: Schema.Literals(['asc', 'desc']),
  total: Schema.Number,
  pages: Schema.Number,
  pageSize: Schema.Number,
  page: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      total: 4.078845849666752,
      pages: 0.2025324113236393,
      orderBy: 'orderBy',
      pageSize: 6.628464275087742,
      page: 4.258773108174356,
      items: [
        {
          hmInstancePromName: 'hmInstancePromName',
          hmInstanceGraphiteType: 'hmInstanceGraphiteType',
          regionMachineLearningApiUrl: 'regionMachineLearningApiUrl',
          regionSigilUrl: 'regionSigilUrl',
          versionIssueLink: 'versionIssueLink',
          deleteProtection: true,
          customAuth: true,
          planName: 'planName',
          hmInstanceGraphiteStatus: 'active',
          type: 'grafana',
          currentActiveEditorUsers: 2.027123023002322,
          ssl: true,
          userQuota: 3.0576100241049344,
          id: 6,
          stackType: 'stackType',
          plan: 'advanced',
          hlInstanceBillingUsage: 5.025004791520295,
          agentManagementInstanceStatus: 'active',
          htInstanceClusterId: 5,
          alertCnt: 0.8008281904610115,
          datasourceCnts: '{}',
          hmInstanceGraphiteBillingUsage: 8.762042012749001,
          version: 'version',
          billingStartDate: 'billingStartDate',
          hmInstancePromClusterId: 6,
          hlInstanceStatus: 'active',
          labels: '{}',
          orgCreatedAt: 'orgCreatedAt',
          amInstanceStatus: 'active',
          clusterSlug: 'clusterSlug',
          htInstanceUrl: 'htInstanceUrl',
          regionIntegrationsApiUrl: 'regionIntegrationsApiUrl',
          hmInstancePromId: 2,
          status: 'active',
          htInstanceCurrentUsage: 6.704019297950036,
          orgId: 8,
          hmInstanceGraphiteId: 9,
          clusterName: 'clusterName',
          k6OrgId: 3,
          currentActiveUsers: 4.145608029883936,
          hpInstanceUrl: 'hpInstanceUrl',
          dailyAdminCnt: 1.2315135367772556,
          url: 'url',
          billingOnCallActiveUsers: 7.061401241503109,
          hmInstancePromUrl: 'hmInstancePromUrl',
          machineLearningLogsToken: 'machineLearningLogsToken',
          regionSyntheticMonitoringApiUrl: 'regionSyntheticMonitoringApiUrl',
          regionStackStateServiceUrl: 'regionStackStateServiceUrl',
          hmInstanceGraphiteClusterId: 6,
          hpInstanceId: 3,
          config: '{}',
          usageStatsId: 'usageStatsId',
          orgSlug: 'orgSlug',
          amInstanceGeneratorUrlDatasource: 'amInstanceGeneratorUrlDatasource',
          regionLLMGatewayUrl: 'regionLLMGatewayUrl',
          hmInstanceGraphiteCurrentUsage: 6.683562403749608,
          hlInstanceCurrentUsage: 4.965218492984954,
          dailyViewerCnt: 6.84685269835264,
          statusUpdatedAt: 'statusUpdatedAt',
          hlInstanceId: 9,
          agentManagementInstanceUrl: 'agentManagementInstanceUrl',
          agentManagementInstanceName: 'agentManagementInstanceName',
          regionAssistantUrl: 'regionAssistantUrl',
          trial: 3.0205796992916243,
          createdAt: 'createdAt',
          hmInstancePromCurrentActiveSeries: 3.5571952270680973,
          runningVersion: 'runningVersion',
          amInstanceId: 1,
          links: [
            { rel: 'rel', href: 'href' },
            { rel: 'rel', href: 'href' },
          ],
          amInstanceGeneratorUrl: 'amInstanceGeneratorUrl',
          hpInstanceStatus: 'active',
          slug: 'slug',
          updatedAt: 'updatedAt',
          htInstanceBillingUsage: 3.353193347011243,
          agentManagementInstanceId: 7,
          orgName: 'orgName',
          updatedBy: 'updatedBy',
          htInstanceName: 'htInstanceName',
          trialExpiresAt: 'trialExpiresAt',
          amInstanceUrl: 'amInstanceUrl',
          billingActiveUsers: 5.637376656633329,
          billingGrafanaActiveUsers: 2.3021358869347655,
          hmInstancePromStatus: 'active',
          regionInsightsApiUrl: 'regionInsightsApiUrl',
          regionHostedExportersApiUrl: 'regionHostedExportersApiUrl',
          customDomain: true,
          dailyUserCnt: 1.4894159098541704,
          amInstanceName: 'amInstanceName',
          dashboardQuota: 1.1730742509559433,
          regionPublicName: 'regionPublicName',
          billingEndDate: 'billingEndDate',
          name: 'name',
          hlInstanceUrl: 'hlInstanceUrl',
          hlInstanceClusterId: 9,
          support: true,
          hpInstanceBillingUsage: 7.058770351582356,
          description: 'description',
          clusterId: 9,
          dailyEditorCnt: 1.0246457001441578,
          alertQuota: 6.027456183070403,
          machineLearning: 4.652396432933246,
          currentActiveViewerUsers: 7.386281948385884,
          hlInstanceName: 'hlInstanceName',
          hmInstanceGraphiteName: 'hmInstanceGraphiteName',
          hpInstanceName: 'hpInstanceName',
          provider: 'provider',
          hmInstancePromBillingUsage: 1.284659006116532,
          currentActiveAdminUsers: 3.616076749251911,
          regionAgentO11YUrl: 'regionAgentO11YUrl',
          htInstanceId: 6,
          regionSlug: 'regionSlug',
          dashboardCnt: 7.457744773683766,
          htInstanceStatus: 'active',
          agentManagementInstanceClusterId: 5,
          hmInstanceGraphiteUrl: 'hmInstanceGraphiteUrl',
          hpInstanceCurrentUsage: 0.8851374739011653,
          providerRegion: 'providerRegion',
          createdBy: 'createdBy',
          regionId: 7,
          hpInstanceClusterId: 7,
          amInstanceClusterId: 5,
          hmInstancePromCurrentUsage: 6.965117697638846,
          incident: 0.10263654006109402,
          gateway: 'gateway',
        },
        {
          hmInstancePromName: 'hmInstancePromName',
          hmInstanceGraphiteType: 'hmInstanceGraphiteType',
          regionMachineLearningApiUrl: 'regionMachineLearningApiUrl',
          regionSigilUrl: 'regionSigilUrl',
          versionIssueLink: 'versionIssueLink',
          deleteProtection: true,
          customAuth: true,
          planName: 'planName',
          hmInstanceGraphiteStatus: 'active',
          type: 'grafana',
          currentActiveEditorUsers: 2.027123023002322,
          ssl: true,
          userQuota: 3.0576100241049344,
          id: 6,
          stackType: 'stackType',
          plan: 'advanced',
          hlInstanceBillingUsage: 5.025004791520295,
          agentManagementInstanceStatus: 'active',
          htInstanceClusterId: 5,
          alertCnt: 0.8008281904610115,
          datasourceCnts: '{}',
          hmInstanceGraphiteBillingUsage: 8.762042012749001,
          version: 'version',
          billingStartDate: 'billingStartDate',
          hmInstancePromClusterId: 6,
          hlInstanceStatus: 'active',
          labels: '{}',
          orgCreatedAt: 'orgCreatedAt',
          amInstanceStatus: 'active',
          clusterSlug: 'clusterSlug',
          htInstanceUrl: 'htInstanceUrl',
          regionIntegrationsApiUrl: 'regionIntegrationsApiUrl',
          hmInstancePromId: 2,
          status: 'active',
          htInstanceCurrentUsage: 6.704019297950036,
          orgId: 8,
          hmInstanceGraphiteId: 9,
          clusterName: 'clusterName',
          k6OrgId: 3,
          currentActiveUsers: 4.145608029883936,
          hpInstanceUrl: 'hpInstanceUrl',
          dailyAdminCnt: 1.2315135367772556,
          url: 'url',
          billingOnCallActiveUsers: 7.061401241503109,
          hmInstancePromUrl: 'hmInstancePromUrl',
          machineLearningLogsToken: 'machineLearningLogsToken',
          regionSyntheticMonitoringApiUrl: 'regionSyntheticMonitoringApiUrl',
          regionStackStateServiceUrl: 'regionStackStateServiceUrl',
          hmInstanceGraphiteClusterId: 6,
          hpInstanceId: 3,
          config: '{}',
          usageStatsId: 'usageStatsId',
          orgSlug: 'orgSlug',
          amInstanceGeneratorUrlDatasource: 'amInstanceGeneratorUrlDatasource',
          regionLLMGatewayUrl: 'regionLLMGatewayUrl',
          hmInstanceGraphiteCurrentUsage: 6.683562403749608,
          hlInstanceCurrentUsage: 4.965218492984954,
          dailyViewerCnt: 6.84685269835264,
          statusUpdatedAt: 'statusUpdatedAt',
          hlInstanceId: 9,
          agentManagementInstanceUrl: 'agentManagementInstanceUrl',
          agentManagementInstanceName: 'agentManagementInstanceName',
          regionAssistantUrl: 'regionAssistantUrl',
          trial: 3.0205796992916243,
          createdAt: 'createdAt',
          hmInstancePromCurrentActiveSeries: 3.5571952270680973,
          runningVersion: 'runningVersion',
          amInstanceId: 1,
          links: [
            { rel: 'rel', href: 'href' },
            { rel: 'rel', href: 'href' },
          ],
          amInstanceGeneratorUrl: 'amInstanceGeneratorUrl',
          hpInstanceStatus: 'active',
          slug: 'slug',
          updatedAt: 'updatedAt',
          htInstanceBillingUsage: 3.353193347011243,
          agentManagementInstanceId: 7,
          orgName: 'orgName',
          updatedBy: 'updatedBy',
          htInstanceName: 'htInstanceName',
          trialExpiresAt: 'trialExpiresAt',
          amInstanceUrl: 'amInstanceUrl',
          billingActiveUsers: 5.637376656633329,
          billingGrafanaActiveUsers: 2.3021358869347655,
          hmInstancePromStatus: 'active',
          regionInsightsApiUrl: 'regionInsightsApiUrl',
          regionHostedExportersApiUrl: 'regionHostedExportersApiUrl',
          customDomain: true,
          dailyUserCnt: 1.4894159098541704,
          amInstanceName: 'amInstanceName',
          dashboardQuota: 1.1730742509559433,
          regionPublicName: 'regionPublicName',
          billingEndDate: 'billingEndDate',
          name: 'name',
          hlInstanceUrl: 'hlInstanceUrl',
          hlInstanceClusterId: 9,
          support: true,
          hpInstanceBillingUsage: 7.058770351582356,
          description: 'description',
          clusterId: 9,
          dailyEditorCnt: 1.0246457001441578,
          alertQuota: 6.027456183070403,
          machineLearning: 4.652396432933246,
          currentActiveViewerUsers: 7.386281948385884,
          hlInstanceName: 'hlInstanceName',
          hmInstanceGraphiteName: 'hmInstanceGraphiteName',
          hpInstanceName: 'hpInstanceName',
          provider: 'provider',
          hmInstancePromBillingUsage: 1.284659006116532,
          currentActiveAdminUsers: 3.616076749251911,
          regionAgentO11YUrl: 'regionAgentO11YUrl',
          htInstanceId: 6,
          regionSlug: 'regionSlug',
          dashboardCnt: 7.457744773683766,
          htInstanceStatus: 'active',
          agentManagementInstanceClusterId: 5,
          hmInstanceGraphiteUrl: 'hmInstanceGraphiteUrl',
          hpInstanceCurrentUsage: 0.8851374739011653,
          providerRegion: 'providerRegion',
          createdBy: 'createdBy',
          regionId: 7,
          hpInstanceClusterId: 7,
          amInstanceClusterId: 5,
          hmInstancePromCurrentUsage: 6.965117697638846,
          incident: 0.10263654006109402,
          gateway: 'gateway',
        },
      ],
      direction: 'asc',
    },
  ],
})

export type GetInstances200Response = Schema.Schema.Type<typeof GetInstances200ResponseSchema>

export const PostInstancesRequestSchema = Schema.Struct({
  adminUserInstance: Schema.optionalKey(Schema.Boolean),
  agmCluster: Schema.optionalKey(Schema.String),
  alerts: Schema.optionalKey(Schema.Boolean),
  amCluster: Schema.optionalKey(Schema.String),
  cluster: Schema.optionalKey(Schema.String),
  deleteProtection: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  description: Schema.optionalKey(Schema.String),
  eventsCluster: Schema.optionalKey(Schema.String),
  grafanaSqlCluster: Schema.optionalKey(Schema.String),
  graphite: Schema.optionalKey(Schema.Boolean),
  hlCluster: Schema.optionalKey(Schema.String),
  hmGraphiteCluster: Schema.optionalKey(Schema.String),
  hmPromCluster: Schema.optionalKey(Schema.String),
  hosted: Schema.optionalKey(Schema.Boolean),
  hpCluster: Schema.optionalKey(Schema.String),
  htCluster: Schema.optionalKey(Schema.String),
  issueLink: Schema.optionalKey(Schema.String),
  k6OrgId: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  logs: Schema.optionalKey(Schema.Boolean),
  name: Schema.String,
  org: Schema.optionalKey(Schema.String),
  plan: Schema.optionalKey(
    Schema.Literals([
      'free',
      'free-trial',
      'gcloud',
      'enterprise',
      'advanced',
      'payg',
      'fedramp',
      'trial',
      'logsdemo',
      'starter',
      'starter-prom',
      'basic',
      'basic-prom',
      'bundled',
      'fog',
    ]),
  ),
  plugins: Schema.optionalKey(Schema.Array(Schema.String)),
  prometheus: Schema.optionalKey(Schema.Boolean),
  publicInstance: Schema.optionalKey(Schema.Boolean),
  reasonType: Schema.optionalKey(
    Schema.Literals([
      'bug',
      'securityVulnerability',
      'customerUpgradeShy',
      'customerBreaksUseCase',
      'customerRequest',
      'other',
    ]),
  ),
  region: Schema.optionalKey(Schema.String),
  slug: Schema.optionalKey(Schema.String),
  stackType: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('cloud'))),
  url: Schema.optionalKey(Schema.String),
  usernameOrEmail: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
  waitForReadiness: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
})

export type PostInstancesRequest = Schema.Schema.Type<typeof PostInstancesRequestSchema>

export const PostInstanceRequestSchema = Schema.Struct({
  alerts: Schema.optionalKey(Schema.Boolean),
  deleteProtection: Schema.optionalKey(Schema.Boolean),
  description: Schema.optionalKey(Schema.String),
  graphite: Schema.optionalKey(Schema.Boolean),
  issueLink: Schema.optionalKey(Schema.String),
  k6OrgId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  labels: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
  logs: Schema.optionalKey(Schema.Boolean),
  name: Schema.optionalKey(Schema.String),
  plan: Schema.optionalKey(
    Schema.Literals([
      'free',
      'free-trial',
      'gcloud',
      'enterprise',
      'advanced',
      'payg',
      'fedramp',
      'trial',
      'logsdemo',
      'starter',
      'starter-prom',
      'basic',
      'basic-prom',
      'bundled',
      'fog',
    ]),
  ),
  prometheus: Schema.optionalKey(Schema.Boolean),
  reasonType: Schema.optionalKey(
    Schema.Literals([
      'bug',
      'securityVulnerability',
      'customerUpgradeShy',
      'customerBreaksUseCase',
      'customerRequest',
      'other',
    ]),
  ),
  slug: Schema.optionalKey(Schema.String),
  url: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
  waitForReadiness: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))),
})

export type PostInstanceRequest = Schema.Schema.Type<typeof PostInstanceRequestSchema>

export const GetInstancePlugins200ResponseSchema = Schema.Struct({
  items: Schema.Array(FormattedApiInstancePluginSchema),
  orderBy: Schema.String,
  direction: Schema.Literals(['asc', 'desc']),
  total: Schema.Number,
  pages: Schema.Number,
  pageSize: Schema.Number,
  page: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      total: 5.962133916683182,
      pages: 5.637376656633329,
      orderBy: 'orderBy',
      pageSize: 2.3021358869347655,
      page: 7.061401241503109,
      items: [
        {
          createdAt: 'createdAt',
          instanceId: 6.027456183070403,
          pluginSlug: 'pluginSlug',
          pluginName: 'pluginName',
          latestVersion: 'latestVersion',
          pluginId: 1.4658129805029452,
          instanceSlug: 'instanceSlug',
          links: [
            { rel: 'self', href: 'href' },
            { rel: 'self', href: 'href' },
          ],
          id: 0.8008281904610115,
          version: 'version',
          instanceUrl: 'instanceUrl',
          updatedAt: '2000-01-23T04:56:07.000+00:00',
        },
        {
          createdAt: 'createdAt',
          instanceId: 6.027456183070403,
          pluginSlug: 'pluginSlug',
          pluginName: 'pluginName',
          latestVersion: 'latestVersion',
          pluginId: 1.4658129805029452,
          instanceSlug: 'instanceSlug',
          links: [
            { rel: 'self', href: 'href' },
            { rel: 'self', href: 'href' },
          ],
          id: 0.8008281904610115,
          version: 'version',
          instanceUrl: 'instanceUrl',
          updatedAt: '2000-01-23T04:56:07.000+00:00',
        },
      ],
      direction: 'asc',
    },
  ],
})

export type GetInstancePlugins200Response = Schema.Schema.Type<
  typeof GetInstancePlugins200ResponseSchema
>

export const PostInstancePluginsRequestSchema = Schema.Struct({
  noRestart: Schema.optionalKey(Schema.Boolean),
  plugin: Schema.String,
  version: Schema.optionalKey(Schema.String),
})

export type PostInstancePluginsRequest = Schema.Schema.Type<typeof PostInstancePluginsRequestSchema>

export const PostInstancePluginRequestSchema = Schema.Struct({
  noRestart: Schema.optionalKey(Schema.Boolean),
  version: Schema.optionalKey(Schema.String),
})

export type PostInstancePluginRequest = Schema.Schema.Type<typeof PostInstancePluginRequestSchema>

export const GetOrgStackRegions200ResponseSchema = Schema.Struct({
  items: Schema.Array(FormattedApiOrgStackRegionSchema),
  orderBy: Schema.String,
  direction: Schema.Literals(['asc', 'desc']),
  total: Schema.Number,
  pages: Schema.Number,
  pageSize: Schema.Number,
  page: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      total: 5.962133916683182,
      pages: 5.637376656633329,
      orderBy: 'orderBy',
      pageSize: 2.3021358869347655,
      page: 7.061401241503109,
      items: [
        {
          createdAt: 'createdAt',
          id: 0.8008281904610115,
          orgId: 1.4658129805029452,
          stackRegionId: 6.027456183070403,
          updatedAt: 'updatedAt',
        },
        {
          createdAt: 'createdAt',
          id: 0.8008281904610115,
          orgId: 1.4658129805029452,
          stackRegionId: 6.027456183070403,
          updatedAt: 'updatedAt',
        },
      ],
      direction: 'asc',
    },
  ],
})

export type GetOrgStackRegions200Response = Schema.Schema.Type<
  typeof GetOrgStackRegions200ResponseSchema
>

export const GetOrgBilledUsage200ResponseSchema = Schema.Struct({
  items: Schema.Array(BilledUsageSchema),
  orderBy: Schema.String,
  direction: Schema.Literals(['asc', 'desc']),
  total: Schema.Number,
  pages: Schema.Number,
  pageSize: Schema.Number,
  page: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      total: 6.683562403749608,
      pages: 8.762042012749001,
      orderBy: 'orderBy',
      pageSize: 9.018348186070783,
      page: 6.438423552598547,
      items: [
        {
          notes: 'notes',
          description: 'description',
          dimensionName: 'dimensionName',
          amountDue: 5.962133916683182,
          orgRates: '',
          unit: 'unit',
          dimensionId: 'agent-generations',
          totalUsage: 1.4658129805029452,
          id: 0.8008281904610115,
          usages: [
            {
              dpm: 1.2315135367772556,
              ingestUsage: 7.457744773683766,
              onCallUsage: 1.1730742509559433,
              stackId: 9.965781217890562,
              stackName: 'stackName',
              activeUsers: 7.061401241503109,
              protocolUsage: 4.965218492984954,
              anonymousUsers: 9.301444243932576,
              attributedUsage: 2.027123023002322,
              grafanaUsage: 1.0246457001441578,
              browserUsage: 4.145608029883936,
              stackLabels: '{}',
              attributedCost: 3.616076749251911,
              credits: [
                {
                  amount: 7.386281948385884,
                  dimensionId: 'dimensionId',
                  dimensionName: 'dimensionName',
                },
                {
                  amount: 7.386281948385884,
                  dimensionId: 'dimensionId',
                  dimensionName: 'dimensionName',
                },
              ],
              queryUsage: 5.025004791520295,
              incidentUsage: 6.84685269835264,
              totalUsage: 9.369310271410669,
              id: 1.4894159098541704,
              activeSeries: 2.3021358869347655,
              periodStart: 'periodStart',
              isProrated: true,
              periodEnd: 'periodEnd',
            },
            {
              dpm: 1.2315135367772556,
              ingestUsage: 7.457744773683766,
              onCallUsage: 1.1730742509559433,
              stackId: 9.965781217890562,
              stackName: 'stackName',
              activeUsers: 7.061401241503109,
              protocolUsage: 4.965218492984954,
              anonymousUsers: 9.301444243932576,
              attributedUsage: 2.027123023002322,
              grafanaUsage: 1.0246457001441578,
              browserUsage: 4.145608029883936,
              stackLabels: '{}',
              attributedCost: 3.616076749251911,
              credits: [
                {
                  amount: 7.386281948385884,
                  dimensionId: 'dimensionId',
                  dimensionName: 'dimensionName',
                },
                {
                  amount: 7.386281948385884,
                  dimensionId: 'dimensionId',
                  dimensionName: 'dimensionName',
                },
              ],
              queryUsage: 5.025004791520295,
              incidentUsage: 6.84685269835264,
              totalUsage: 9.369310271410669,
              id: 1.4894159098541704,
              activeSeries: 2.3021358869347655,
              periodStart: 'periodStart',
              isProrated: true,
              periodEnd: 'periodEnd',
            },
          ],
          includedUsage: 5.637376656633329,
          periodStart: 'periodStart',
          periodEnd: 'periodEnd',
          overage: 6.027456183070403,
        },
        {
          notes: 'notes',
          description: 'description',
          dimensionName: 'dimensionName',
          amountDue: 5.962133916683182,
          orgRates: '',
          unit: 'unit',
          dimensionId: 'agent-generations',
          totalUsage: 1.4658129805029452,
          id: 0.8008281904610115,
          usages: [
            {
              dpm: 1.2315135367772556,
              ingestUsage: 7.457744773683766,
              onCallUsage: 1.1730742509559433,
              stackId: 9.965781217890562,
              stackName: 'stackName',
              activeUsers: 7.061401241503109,
              protocolUsage: 4.965218492984954,
              anonymousUsers: 9.301444243932576,
              attributedUsage: 2.027123023002322,
              grafanaUsage: 1.0246457001441578,
              browserUsage: 4.145608029883936,
              stackLabels: '{}',
              attributedCost: 3.616076749251911,
              credits: [
                {
                  amount: 7.386281948385884,
                  dimensionId: 'dimensionId',
                  dimensionName: 'dimensionName',
                },
                {
                  amount: 7.386281948385884,
                  dimensionId: 'dimensionId',
                  dimensionName: 'dimensionName',
                },
              ],
              queryUsage: 5.025004791520295,
              incidentUsage: 6.84685269835264,
              totalUsage: 9.369310271410669,
              id: 1.4894159098541704,
              activeSeries: 2.3021358869347655,
              periodStart: 'periodStart',
              isProrated: true,
              periodEnd: 'periodEnd',
            },
            {
              dpm: 1.2315135367772556,
              ingestUsage: 7.457744773683766,
              onCallUsage: 1.1730742509559433,
              stackId: 9.965781217890562,
              stackName: 'stackName',
              activeUsers: 7.061401241503109,
              protocolUsage: 4.965218492984954,
              anonymousUsers: 9.301444243932576,
              attributedUsage: 2.027123023002322,
              grafanaUsage: 1.0246457001441578,
              browserUsage: 4.145608029883936,
              stackLabels: '{}',
              attributedCost: 3.616076749251911,
              credits: [
                {
                  amount: 7.386281948385884,
                  dimensionId: 'dimensionId',
                  dimensionName: 'dimensionName',
                },
                {
                  amount: 7.386281948385884,
                  dimensionId: 'dimensionId',
                  dimensionName: 'dimensionName',
                },
              ],
              queryUsage: 5.025004791520295,
              incidentUsage: 6.84685269835264,
              totalUsage: 9.369310271410669,
              id: 1.4894159098541704,
              activeSeries: 2.3021358869347655,
              periodStart: 'periodStart',
              isProrated: true,
              periodEnd: 'periodEnd',
            },
          ],
          includedUsage: 5.637376656633329,
          periodStart: 'periodStart',
          periodEnd: 'periodEnd',
          overage: 6.027456183070403,
        },
      ],
      direction: 'asc',
    },
  ],
})

export type GetOrgBilledUsage200Response = Schema.Schema.Type<
  typeof GetOrgBilledUsage200ResponseSchema
>

export const PostOrgMembersRequestSchema = Schema.Struct({
  billing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  privacy: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(Schema.String),
  security: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  username: Schema.String,
})

export type PostOrgMembersRequest = Schema.Schema.Type<typeof PostOrgMembersRequestSchema>

export const PostOrgMemberRequestSchema = Schema.Struct({
  billing: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  defaultOrg: Schema.optionalKey(Schema.String),
  privacy: Schema.optionalKey(Schema.String),
  role: Schema.optionalKey(Schema.String),
  security: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})

export type PostOrgMemberRequest = Schema.Schema.Type<typeof PostOrgMemberRequestSchema>

export const UpdateOrgSettingsRequestSchema = Schema.Struct({
  aiDataSharingOptOut: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  allowedInviteDomains: Schema.optionalKey(Schema.NullOr(Schema.String)),
  disableTokenExpirationEmails: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  maxTokenExpirationDays: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  mfaAdminRecoveryOnly: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  mfaRequired: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
})

export type UpdateOrgSettingsRequest = Schema.Schema.Type<typeof UpdateOrgSettingsRequestSchema>

export const RenewMarketplaceLicenseRequestSchema = Schema.Struct({
  token: Schema.String.check(
    Schema.makeFilter((input) => [...input].length <= 16384, {
      expected: 'a string of at most 16384 characters',
    }),
  ),
})

export type RenewMarketplaceLicenseRequest = Schema.Schema.Type<
  typeof RenewMarketplaceLicenseRequestSchema
>

export const GetStackRegions200ResponseSchema = Schema.Struct({
  items: Schema.Array(FormattedApiStackRegionSchema),
  orderBy: Schema.String,
  direction: Schema.Literals(['asc', 'desc']),
  total: Schema.Number,
  pages: Schema.Number,
  pageSize: Schema.Number,
  page: Schema.Number,
}).annotate({
  jsonSchemaExamples: [
    {
      total: 1.4658129805029452,
      pages: 5.962133916683182,
      orderBy: 'orderBy',
      pageSize: 5.637376656633329,
      page: 2.3021358869347655,
      items: [
        {
          createdAt: 'createdAt',
          visibility: 'visibility',
          publicName: 'publicName',
          provider: 'aws',
          sortOrder: 6.027456183070403,
          name: 'name',
          description: 'description',
          id: 0.8008281904610115,
          slug: 'slug',
          status: 'status',
          updatedAt: 'updatedAt',
        },
        {
          createdAt: 'createdAt',
          visibility: 'visibility',
          publicName: 'publicName',
          provider: 'aws',
          sortOrder: 6.027456183070403,
          name: 'name',
          description: 'description',
          id: 0.8008281904610115,
          slug: 'slug',
          status: 'status',
          updatedAt: 'updatedAt',
        },
      ],
      direction: 'asc',
    },
  ],
})

export type GetStackRegions200Response = Schema.Schema.Type<typeof GetStackRegions200ResponseSchema>

export const GetAccessPolicies200ResponseSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(AuthAccessPolicySchema)),
}).annotate({
  jsonSchemaExamples: [
    {
      items: [
        {
          realms: [
            {
              identifier: '123',
              labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
              type: 'stack',
            },
            {
              identifier: '123',
              labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
              type: 'stack',
            },
          ],
          createdAt: '2000-01-23T04:56:07.000+00:00',
          displayName: 'Stack Readers',
          name: 'stack-readers',
          attributes: {
            pdcConfiguration: {
              limitedHosts: ['mysql.example.com:3306', 'mysql.example.com:3306'],
            },
            lokiQueryPolicy: {
              queryTimeout: '10s',
              maxQueryLookback: '30d',
              maxQueryLength: '7d',
              maxEntriesLimitPerQuery: 20,
            },
            allowedAudiences: ['allowedAudiences', 'allowedAudiences'],
            allowedScopes: ['metrics:read', 'logs:read', 'traces:read', 'alerts:read'],
          },
          id: 'c45485b6-8321-4cf2-bcec-12006df755ff',
          source: 'user',
          scopes: ['metrics:read', 'logs:read', 'traces:read', 'alerts:read'],
          conditions: {
            allowedSubnets: [
              'AuthAccessPolicy_conditions_allowedSubnets_inner',
              'AuthAccessPolicy_conditions_allowedSubnets_inner',
            ],
          },
          orgId: '1',
          updatedAt: '2000-01-23T04:56:07.000+00:00',
          status: 'active',
        },
        {
          realms: [
            {
              identifier: '123',
              labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
              type: 'stack',
            },
            {
              identifier: '123',
              labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
              type: 'stack',
            },
          ],
          createdAt: '2000-01-23T04:56:07.000+00:00',
          displayName: 'Stack Readers',
          name: 'stack-readers',
          attributes: {
            pdcConfiguration: {
              limitedHosts: ['mysql.example.com:3306', 'mysql.example.com:3306'],
            },
            lokiQueryPolicy: {
              queryTimeout: '10s',
              maxQueryLookback: '30d',
              maxQueryLength: '7d',
              maxEntriesLimitPerQuery: 20,
            },
            allowedAudiences: ['allowedAudiences', 'allowedAudiences'],
            allowedScopes: ['metrics:read', 'logs:read', 'traces:read', 'alerts:read'],
          },
          id: 'c45485b6-8321-4cf2-bcec-12006df755ff',
          source: 'user',
          scopes: ['metrics:read', 'logs:read', 'traces:read', 'alerts:read'],
          conditions: {
            allowedSubnets: [
              'AuthAccessPolicy_conditions_allowedSubnets_inner',
              'AuthAccessPolicy_conditions_allowedSubnets_inner',
            ],
          },
          orgId: '1',
          updatedAt: '2000-01-23T04:56:07.000+00:00',
          status: 'active',
        },
      ],
    },
  ],
})

export type GetAccessPolicies200Response = Schema.Schema.Type<
  typeof GetAccessPolicies200ResponseSchema
>

export const PostAccessPoliciesRequestAttributesLokiQueryPolicySchema = Schema.Struct({
  maxEntriesLimitPerQuery: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  maxQueryBytesRead: Schema.optionalKey(Schema.NullOr(Schema.String)),
  maxQueryInterval: Schema.optionalKey(Schema.NullOr(Schema.String)),
  maxQueryLength: Schema.optionalKey(Schema.NullOr(Schema.String)),
  maxQueryLookback: Schema.optionalKey(Schema.NullOr(Schema.String)),
  maxQueryTime: Schema.optionalKey(Schema.NullOr(Schema.String)),
  minimumLabelsNumber: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  requiredLabels: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
})

export type PostAccessPoliciesRequestAttributesLokiQueryPolicy = Schema.Schema.Type<
  typeof PostAccessPoliciesRequestAttributesLokiQueryPolicySchema
>

export const PostAccessPoliciesRequestAttributesPdcConfigurationSchema = Schema.Struct({
  limitedHosts: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))),
})

export type PostAccessPoliciesRequestAttributesPdcConfiguration = Schema.Schema.Type<
  typeof PostAccessPoliciesRequestAttributesPdcConfigurationSchema
>

export const PostAccessPoliciesRequestAttributesSchema = Schema.NullOr(
  Schema.Struct({
    lokiQueryPolicy: Schema.optionalKey(PostAccessPoliciesRequestAttributesLokiQueryPolicySchema),
    pdcConfiguration: Schema.optionalKey(PostAccessPoliciesRequestAttributesPdcConfigurationSchema),
  }),
)

export type PostAccessPoliciesRequestAttributes = Schema.Schema.Type<
  typeof PostAccessPoliciesRequestAttributesSchema
>

export const PostAccessPoliciesRequestConditionsSchema = Schema.NullOr(
  Schema.Struct({ allowedSubnets: Schema.optionalKey(Schema.NullOr(Schema.Array(Schema.String))) }),
)

export type PostAccessPoliciesRequestConditions = Schema.Schema.Type<
  typeof PostAccessPoliciesRequestConditionsSchema
>

export const PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema = Schema.Struct({
  selector: Schema.String,
})

export type PostAccessPoliciesRequestRealmsInnerLabelPoliciesInner = Schema.Schema.Type<
  typeof PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema
>

export const PostAccessPoliciesRequestRealmsInnerSchema = Schema.Struct({
  identifier: Schema.String,
  labelPolicies: Schema.optionalKey(
    Schema.Array(PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema),
  ),
  type: Schema.Literals(['stack', 'org']),
})

export type PostAccessPoliciesRequestRealmsInner = Schema.Schema.Type<
  typeof PostAccessPoliciesRequestRealmsInnerSchema
>

export const PostAccessPoliciesRequestSchema = Schema.Struct({
  attributes: Schema.optionalKey(PostAccessPoliciesRequestAttributesSchema),
  conditions: Schema.optionalKey(PostAccessPoliciesRequestConditionsSchema),
  displayName: Schema.optionalKey(Schema.String),
  name: Schema.String,
  realms: Schema.Array(PostAccessPoliciesRequestRealmsInnerSchema),
  scopes: Schema.Array(Schema.String),
})

export type PostAccessPoliciesRequest = Schema.Schema.Type<typeof PostAccessPoliciesRequestSchema>

export const PostAccessPolicyRequestSchema = Schema.Struct({
  attributes: Schema.optionalKey(PostAccessPoliciesRequestAttributesSchema),
  conditions: Schema.optionalKey(PostAccessPoliciesRequestConditionsSchema),
  displayName: Schema.optionalKey(Schema.String),
  realms: Schema.optionalKey(Schema.Array(PostAccessPoliciesRequestRealmsInnerSchema)),
  scopes: Schema.optionalKey(Schema.Array(Schema.String)),
  status: Schema.optionalKey(Schema.String),
})

export type PostAccessPolicyRequest = Schema.Schema.Type<typeof PostAccessPolicyRequestSchema>

export const PostTokensRequestSchema = Schema.Struct({
  accessPolicyId: Schema.String,
  displayName: Schema.optionalKey(Schema.String),
  expiresAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: Schema.String,
})

export type PostTokensRequest = Schema.Schema.Type<typeof PostTokensRequestSchema>

export const PostTokenRequestSchema = Schema.Struct({
  displayName: Schema.optionalKey(Schema.String),
  expiresAt: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  ),
})

export type PostTokenRequest = Schema.Schema.Type<typeof PostTokenRequestSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getInstancesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      clusterIdIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      cursor: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      hosted: Schema.optionalKey(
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
      id: Schema.optionalKey(Schema.String),
      idIn: Schema.optionalKey(Schema.String),
      idMin: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      includeLabels: Schema.optionalKey(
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
      includePromCurrentActiveSeries: Schema.optionalKey(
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
      labels: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      nameIn: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(
        Schema.Literals([
          'id',
          'name',
          'version',
          'createdAt',
          'runningVersion',
          'billingActiveUsers',
          'billingGrafanaActiveUsers',
          'billingOnCallActiveUsers',
          'currentActiveUsers',
          'currentActiveAdminUsers',
          'currentActiveEditorUsers',
          'currentActiveViewerUsers',
        ]),
      ),
      orgId: Schema.optionalKey(Schema.String),
      orgIdIn: Schema.optionalKey(Schema.String),
      orgSlug: Schema.optionalKey(Schema.String),
      orgSlugIn: Schema.optionalKey(Schema.String),
      page: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      plan: Schema.optionalKey(Schema.String),
      planIn: Schema.optionalKey(Schema.String),
      planNot: Schema.optionalKey(Schema.String),
      region: Schema.optionalKey(Schema.String),
      regionIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      slug: Schema.optionalKey(Schema.String),
      slugIn: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      updatedOrCreatedAtMin: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      url: Schema.optionalKey(Schema.String),
      version: Schema.optionalKey(Schema.String),
      versionIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      versionNot: Schema.optionalKey(Schema.String),
      versionNotIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetInstances200ResponseSchema),
})

export const postInstancesHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(PostInstancesRequestSchema),
  response: Schema.toStandardSchemaV1(FormattedApiInstanceSchema),
})

export const getInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      config: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(FormattedApiInstanceSchema),
})

export const postInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(PostInstanceRequestSchema),
  response: Schema.toStandardSchemaV1(FormattedApiInstanceSchema),
})

export const deleteInstancesInstanceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  response: Schema.toStandardSchemaV1(FormattedApiInstanceSchema),
})

export const getInstancesInstanceIdPluginsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      orderBy: Schema.optionalKey(
        Schema.Literals(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetInstancePlugins200ResponseSchema),
})

export const postInstancesInstanceIdPluginsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(PostInstancePluginsRequestSchema),
  response: Schema.toStandardSchemaV1(FormattedApiInstancePluginSchema),
})

export const getInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ instanceId: Schema.String, pluginSlugOrId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FormattedApiInstancePluginSchema),
})

export const postInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ instanceId: Schema.String, pluginSlugOrId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(PostInstancePluginRequestSchema),
  response: Schema.toStandardSchemaV1(FormattedApiInstancePluginSchema),
})

export const deleteInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ instanceId: Schema.String, pluginSlugOrId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      noRestart: Schema.optionalKey(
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
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  response: Schema.toStandardSchemaV1(FormattedApiInstancePluginSchema),
})

export const getInstancesInstanceIdReadinessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ instanceId: Schema.String })),
  response: Schema.toStandardSchemaV1(FormattedApiInstanceReadinessSchema),
})

export const getInstancesInstanceIdConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(FormattedApiInstanceConnectionsSchema),
})

export const postInstancesInstanceIdApiServiceaccountsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
  json: Schema.toStandardSchemaV1(CreateServiceAccountBodySchema),
  response: Schema.toStandardSchemaV1(ServiceAccountDTOSchema),
})

export const getInstancesInstanceIdApiServiceaccountsSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      perpage: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'number of service accounts per page' }),
      ),
      page: Schema.optionalKey(
        Schema.BigIntFromString.check(
          Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
        ).annotate({ description: 'page number to return' }),
      ),
      query: Schema.optionalKey(
        Schema.String.annotate({ description: 'filter by service account name or login' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceAccountSearchResponseSchema),
})

export const getInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
      serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(ServiceAccountProfileDTOSchema),
})

export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
      serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
    }),
  ),
  header: Schema.toStandardSchemaV1(
    Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
  ),
})

export const getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
      serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TokenDTOSchema)),
})

export const postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler = defineHandler(
  {
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
        serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
    ),
    json: Schema.toStandardSchemaV1(CreateServiceAccountTokenBodySchema),
    response: Schema.toStandardSchemaV1(NewApiKeyResultSchema),
  },
)

export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
        serviceAccountId: Schema.String.annotate({ description: 'id of the service account' }),
        tokenId: Schema.String.annotate({ description: 'id of the service account token' }),
      }),
    ),
    header: Schema.toStandardSchemaV1(
      Schema.Struct({ 'x-request-id': Schema.optionalKey(Schema.String) }),
    ),
  })

export const getInstancesInstanceIdUsersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      instanceId: Schema.String.annotate({ description: 'id or slug of the instance' }),
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      active: Schema.optionalKey(
        Schema.String.annotate({
          description: 'only return users seen in the last month, ignored when activeSince is set',
        }),
      ),
      activeSince: Schema.optionalKey(
        Schema.String.annotate({ description: 'only return users seen since this timestamp' }),
      ),
      includeInternal: Schema.optionalKey(
        Schema.String.annotate({ description: 'include Grafana Labs internal users' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(InstanceUsersResponseSchema),
})

export const getOrgStackRegionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      regionSlugOrId: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetOrgStackRegions200ResponseSchema),
})

export const getOrgsOrgSlugOrIdBilledUsageHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgSlugOrId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      month: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      year: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      format: Schema.optionalKey(Schema.Literal('csv')),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetOrgBilledUsage200ResponseSchema),
})

export const getOrgsOrgSlugOrIdBilledUsageHistoryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgSlugOrId: Schema.String })),
  response: Schema.toStandardSchemaV1(OrgBilledUsageHistorySchema),
})

export const getOrgsOrgSlugInstancesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ orgSlug: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cluster: Schema.optionalKey(Schema.String),
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      idIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      name: Schema.optionalKey(Schema.String),
      nameIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      orderBy: Schema.optionalKey(
        Schema.Literals([
          'id',
          'name',
          'version',
          'createdAt',
          'runningVersion',
          'billingActiveUsers',
          'billingGrafanaActiveUsers',
          'billingOnCallActiveUsers',
          'currentActiveUsers',
          'currentActiveAdminUsers',
          'currentActiveEditorUsers',
          'currentActiveViewerUsers',
        ]),
      ),
      plan: Schema.optionalKey(
        Schema.Literals([
          'free',
          'free-trial',
          'gcloud',
          'enterprise',
          'advanced',
          'payg',
          'fedramp',
          'trial',
          'logsdemo',
          'starter',
          'starter-prom',
          'basic',
          'basic-prom',
          'bundled',
          'fog',
        ]),
      ),
      planIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Literals([
                'free',
                'free-trial',
                'gcloud',
                'enterprise',
                'advanced',
                'payg',
                'fedramp',
                'trial',
                'logsdemo',
                'starter',
                'starter-prom',
                'basic',
                'basic-prom',
                'bundled',
                'fog',
              ]),
            ),
          ),
        ),
      ),
      planNot: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      slugIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      url: Schema.optionalKey(Schema.String),
      urlIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetInstances200ResponseSchema),
})

export const getOrgsSlugOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String })),
  response: Schema.toStandardSchemaV1(FormattedApiOrgPublicSchema),
})

export const getOrgsSlugOrIdCheckVisibilityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String })),
})

export const getOrgsSlugOrIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      billing: Schema.optionalKey(Schema.String),
      direction: Schema.optionalKey(Schema.String),
      orderBy: Schema.optionalKey(Schema.String),
      privacy: Schema.optionalKey(Schema.String),
      privacyIn: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrgMemberListResponseSchema),
})

export const postOrgsSlugOrIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(PostOrgMembersRequestSchema),
  response: Schema.toStandardSchemaV1(FormattedOrgMembershipSchema),
})

export const getOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
  ),
  response: Schema.toStandardSchemaV1(FormattedOrgMembershipSchema),
})

export const postOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(PostOrgMemberRequestSchema),
  response: Schema.toStandardSchemaV1(FormattedOrgMembershipSchema),
})

export const deleteOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ slugOrId: Schema.String, usernameOrId: Schema.String }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
})

export const getOrgsSlugOrIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String })),
  response: Schema.toStandardSchemaV1(FormattedApiOrgSettingsSchema),
})

export const postOrgsSlugOrIdSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slugOrId: Schema.String })),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(UpdateOrgSettingsRequestSchema),
  response: Schema.toStandardSchemaV1(FormattedApiOrgSettingsSchema),
})

export const postPluginsMarketplaceLicensesRenewHandler = defineHandler({
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(RenewMarketplaceLicenseRequestSchema),
  response: Schema.toStandardSchemaV1(MarketplaceLicenseRenewalResponseSchema),
})

export const getPluginsSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ version: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(FormattedApiPluginSchema),
})

export const getStackRegionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      countryCode: Schema.optionalKey(Schema.String),
      direction: Schema.optionalKey(Schema.Literals(['asc', 'desc'])),
      id: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      idIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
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
                .check(Schema.isInt()),
            ),
          ),
        ),
      ),
      labels: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      orderBy: Schema.optionalKey(Schema.Literals(['id', 'createdAt', 'updatedAt', 'sortOrder'])),
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      provider: Schema.optionalKey(
        Schema.Literals(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
      ),
      providerRegion: Schema.optionalKey(Schema.String),
      slug: Schema.optionalKey(Schema.String),
      slugIn: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetStackRegions200ResponseSchema),
})

export const getStackRegionsClosestHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      provider: Schema.optionalKey(
        Schema.Literals(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FormattedApiStackRegionSchema),
})

export const getV1AccesspoliciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      name: Schema.optionalKey(Schema.String),
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageCursor: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      realmIdentifier: Schema.optionalKey(Schema.String),
      realmType: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(GetAccessPolicies200ResponseSchema),
})

export const postV1AccesspoliciesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(PostAccessPoliciesRequestSchema),
  response: Schema.toStandardSchemaV1(AuthAccessPolicySchema),
})

export const getV1AccesspoliciesConfigHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      includeOrgMetadata: Schema.optionalKey(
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
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccessPoliciesConfigSchema),
})

export const getV1AccesspoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthAccessPolicySchema),
})

export const postV1AccesspoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(PostAccessPolicyRequestSchema),
  response: Schema.toStandardSchemaV1(AuthAccessPolicySchema),
})

export const deleteV1AccesspoliciesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
})

export const getV1TokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      accessPolicyId: Schema.optionalKey(Schema.String),
      accessPolicyIds: Schema.optionalKey(Schema.String),
      accessPolicyName: Schema.optionalKey(Schema.String),
      accessPolicyRealmIdentifier: Schema.optionalKey(Schema.String),
      accessPolicyRealmType: Schema.optionalKey(Schema.String),
      accessPolicyStatus: Schema.optionalKey(Schema.String),
      expiresAfter: Schema.optionalKey(Schema.String),
      expiresBefore: Schema.optionalKey(Schema.String),
      includeExpired: Schema.optionalKey(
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
      name: Schema.optionalKey(Schema.String),
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
      pageCursor: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccessPolicyListResponseSchema),
})

export const postV1TokensHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(PostTokensRequestSchema),
  response: Schema.toStandardSchemaV1(AuthTokenWithSecretSchema),
})

export const getV1TokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AuthTokenSchema),
})

export const postV1TokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  json: Schema.toStandardSchemaV1(PostTokenRequestSchema),
  response: Schema.toStandardSchemaV1(AuthTokenSchema),
})

export const deleteV1TokensIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      region: Schema.String,
      orgId: Schema.optionalKey(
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
          .check(Schema.isInt()),
      ),
    }),
  ),
  header: Schema.toStandardSchemaV1(Schema.Struct({ 'x-request-id': Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Struct({})),
})

export const getV1StacksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      org: Schema.String.annotate({ description: 'slug of the org to restrict the search to' }),
      page: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1n)))
        .annotate({ description: 'page to retrieve' }),
      pageSize: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10n)))
        .annotate({ description: 'page size to retrieve' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PaginatedResponseStackV1Schema),
})

export const postV1StacksHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StackCreateRequestV1Schema),
  response: Schema.toStandardSchemaV1(StackV1Schema),
})

export const postV1StacksCheckUrlHandler = defineHandler({
  json: Schema.toStandardSchemaV1(StackCheckRequestV1Schema),
  response: Schema.toStandardSchemaV1(StackCheckV1Schema),
})

export const getV1StacksIdOrSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idOrSlug: Schema.String.annotate({ description: 'id of the stack to get' }) }),
  ),
  response: Schema.toStandardSchemaV1(StackV1Schema),
})

export const postV1StacksIdOrSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idOrSlug: Schema.String.annotate({ description: 'id of the stack to update' }),
    }),
  ),
  json: Schema.toStandardSchemaV1(StackUpdateRequestV1Schema),
  response: Schema.toStandardSchemaV1(StackV1Schema),
})

export const deleteV1StacksIdOrSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idOrSlug: Schema.String.annotate({ description: 'id of the stack to delete' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(StackV1Schema),
})

export const getV1StacksIdOrSlugConnectionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idOrSlug: Schema.String.annotate({ description: 'id or slug of the stack' }) }),
  ),
  response: Schema.toStandardSchemaV1(StackConnectionsV1Schema),
})

export const getV1StacksIdOrSlugReadinessHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idOrSlug: Schema.String.annotate({ description: 'id of the stack to check readiness' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(StackCheckReadinessV1Schema),
})
