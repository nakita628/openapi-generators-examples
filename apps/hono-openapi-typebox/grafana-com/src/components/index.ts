import { Type, type Static } from 'typebox'

export const RealmsInnerAnyOfSchema = Type.Object(
  { type: Type.Literal('org'), identifier: Type.String() },
  { ref: 'realms_inner_anyOf', examples: [{ identifier: 'identifier', type: 'org' }] },
)

export type RealmsInnerAnyOf = Static<typeof RealmsInnerAnyOfSchema>

export const RealmsInnerAnyOf1Schema = Type.Object(
  { type: Type.Literal('stack'), identifier: Type.String() },
  { ref: 'realms_inner_anyOf_1' },
)

export type RealmsInnerAnyOf1 = Static<typeof RealmsInnerAnyOf1Schema>

export const RealmsInnerSchema = Type.Union([RealmsInnerAnyOfSchema, RealmsInnerAnyOf1Schema], {
  ref: 'realms_inner',
})

export type RealmsInner = Static<typeof RealmsInnerSchema>

export const ScopesInnerSchema = Type.Object(
  {
    name: Type.String(),
    description: Type.String(),
    requiresRealmType: Type.Optional(Type.String()),
  },
  {
    ref: 'scopes_inner',
    examples: [
      { requiresRealmType: 'requiresRealmType', name: 'name', description: 'description' },
    ],
  },
)

export type ScopesInner = Static<typeof ScopesInnerSchema>

export const SetsInnerSchema = Type.Object(
  { name: Type.String(), scopes: Type.Optional(Type.Array(Type.String())) },
  { ref: 'sets_inner', examples: [{ name: 'name', scopes: ['scopes', 'scopes'] }] },
)

export type SetsInner = Static<typeof SetsInnerSchema>

export const AccessPoliciesConfigSchema = Type.Object(
  {
    realms: Type.Array(RealmsInnerSchema),
    scopes: Type.Array(ScopesInnerSchema),
    sets: Type.Array(SetsInnerSchema),
  },
  {
    ref: 'AccessPoliciesConfig',
    examples: [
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
  },
)

export type AccessPoliciesConfig = Static<typeof AccessPoliciesConfigSchema>

export const PaginationSchema = Type.Object(
  {
    pageCursor: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    nextPage: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    pageSize: Type.Number(),
  },
  {
    ref: 'pagination',
    examples: [{ nextPage: 'nextPage', pageSize: 0.8008281904610115, pageCursor: 'pageCursor' }],
  },
)

export type Pagination = Static<typeof PaginationSchema>

export const MetadataSchema = Type.Object(
  { pagination: PaginationSchema },
  {
    ref: 'metadata',
    examples: [
      {
        pagination: {
          nextPage: 'nextPage',
          pageSize: 0.8008281904610115,
          pageCursor: 'pageCursor',
        },
      },
    ],
  },
)

export type Metadata = Static<typeof MetadataSchema>

export const AccessPolicyListResponseSchema = Type.Object(
  { items: Type.Array(Type.Object({})), metadata: MetadataSchema },
  {
    ref: 'AccessPolicyListResponse',
    examples: [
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
  },
)

export type AccessPolicyListResponse = Static<typeof AccessPolicyListResponseSchema>

export const AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema = Type.Object(
  {
    selector: Type.Optional(
      Type.String({ description: 'Label selector', examples: ['{env != "dev"}'] }),
    ),
  },
  {
    ref: 'AuthAccessPolicy_realms_inner_labelPolicies_inner',
    examples: [{ selector: '{env != "dev"}' }],
  },
)

export type AuthAccessPolicyRealmsInnerLabelPoliciesInner = Static<
  typeof AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema
>

export const AuthAccessPolicyRealmsInnerSchema = Type.Object(
  {
    type: Type.Optional(
      Type.Union([Type.Literal('org'), Type.Literal('stack'), Type.Literal('system')], {
        description: 'Type of the realm',
        examples: ['stack'],
      }),
    ),
    identifier: Type.Optional(
      Type.String({
        description: 'The unique identifier of a realm (org or stack).',
        examples: ['123'],
      }),
    ),
    labelPolicies: Type.Optional(Type.Array(AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema)),
  },
  {
    ref: 'AuthAccessPolicy_realms_inner',
    examples: [
      {
        identifier: '123',
        labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
        type: 'stack',
      },
    ],
  },
)

export type AuthAccessPolicyRealmsInner = Static<typeof AuthAccessPolicyRealmsInnerSchema>

export const AuthAccessPolicyConditionsAllowedSubnetsInnerSchema = Type.Union(
  [Type.String(), Type.String()],
  { ref: 'AuthAccessPolicy_conditions_allowedSubnets_inner' },
)

export type AuthAccessPolicyConditionsAllowedSubnetsInner = Static<
  typeof AuthAccessPolicyConditionsAllowedSubnetsInnerSchema
>

export const AuthAccessPolicyConditionsSchema = Type.Object(
  {
    allowedSubnets: Type.Optional(
      Type.Array(AuthAccessPolicyConditionsAllowedSubnetsInnerSchema, {
        description:
          'An array of IP addresses with subnet masks in CIDR notation (both IPv4 or IPv6 are supported) that is used to restrict access to only hosts that are part of at least one of the subnets. Providing an empty array is equivalent to providing an empty `conditions` object, and results in the removal of the `conditions` object from the Access Policy.\nNote that an IP address is not valid CIDR notation. For specifying a single IP address use a subnet mask of `/32` for IPv4 and `/128` for IPv6.\nExamples: 192.168.0.10/32 2001:db0:82a3:0:0:8a2e:370:1234/128\n',
      }),
    ),
  },
  {
    ref: 'AuthAccessPolicy_conditions',
    description:
      'A set of criteria that is used to restrict access of the Access Policy and Tokens. Providing an empty object ("{}") results in the complete removal of the `conditions` object.\n',
    examples: [
      {
        allowedSubnets: [
          'AuthAccessPolicy_conditions_allowedSubnets_inner',
          'AuthAccessPolicy_conditions_allowedSubnets_inner',
        ],
      },
    ],
  },
)

export type AuthAccessPolicyConditions = Static<typeof AuthAccessPolicyConditionsSchema>

export const AuthAccessPolicyAttributesLokiQueryPolicySchema = Type.Object(
  {
    queryTimeout: Type.Optional(
      Type.String({
        description: 'String which represents a duration. For example "10s", "2w", "5h".',
        examples: ['10s'],
      }),
    ),
    maxEntriesLimitPerQuery: Type.Optional(
      Type.Integer({ description: 'Ordinary integer.', examples: [20] }),
    ),
    maxQueryLookback: Type.Optional(
      Type.String({
        description: 'String which represents a duration. For example "10s", "2w", "5h".',
        examples: ['30d'],
      }),
    ),
    maxQueryLength: Type.Optional(
      Type.String({
        description: 'String which represents a duration. For example "10s", "2w", "5h".',
        examples: ['7d'],
      }),
    ),
  },
  {
    ref: 'AuthAccessPolicy_attributes_lokiQueryPolicy',
    examples: [
      {
        queryTimeout: '10s',
        maxQueryLookback: '30d',
        maxQueryLength: '7d',
        maxEntriesLimitPerQuery: 20,
      },
    ],
  },
)

export type AuthAccessPolicyAttributesLokiQueryPolicy = Static<
  typeof AuthAccessPolicyAttributesLokiQueryPolicySchema
>

export const AuthAccessPolicyAttributesPdcConfigurationSchema = Type.Object(
  {
    limitedHosts: Type.Optional(
      Type.Array(
        Type.String({
          description: 'Hostname and port of host PDC is limited to access.',
          examples: ['mysql.example.com:3306'],
        }),
        {
          description:
            'List of hosts that Grafana is able to access through a PDC. All hosts are allowed if not provided.',
        },
      ),
    ),
  },
  {
    ref: 'AuthAccessPolicy_attributes_pdcConfiguration',
    examples: [{ limitedHosts: ['mysql.example.com:3306', 'mysql.example.com:3306'] }],
  },
)

export type AuthAccessPolicyAttributesPdcConfiguration = Static<
  typeof AuthAccessPolicyAttributesPdcConfigurationSchema
>

export const AuthAccessPolicyAttributesSchema = Type.Object(
  {
    lokiQueryPolicy: Type.Optional(AuthAccessPolicyAttributesLokiQueryPolicySchema),
    allowedScopes: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of scopes allowed to be signed by an access policy (required if the access policy contains `grafana-id-token:sign`).\n',
        examples: [['metrics:read', 'logs:read', 'traces:read', 'alerts:read']],
      }),
    ),
    pdcConfiguration: Type.Optional(AuthAccessPolicyAttributesPdcConfigurationSchema),
    allowedAudiences: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of audience claims allowed to be included when signing access tokens.\n',
      }),
    ),
  },
  {
    ref: 'AuthAccessPolicy_attributes',
    description:
      'A set of criteria that can be to the backend service via headers through the gateway, or used to make authentication decisions.\n',
    examples: [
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
  },
)

export type AuthAccessPolicyAttributes = Static<typeof AuthAccessPolicyAttributesSchema>

export const AuthAccessPolicySchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        format: 'uuid',
        examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'],
        readOnly: true,
      }),
    ),
    orgId: Type.Optional(Type.String({ examples: ['1'], readOnly: true })),
    name: Type.String({ examples: ['stack-readers'] }),
    displayName: Type.Optional(
      Type.String({
        description: 'Will be set to `name` if not provided.',
        examples: ['Stack Readers'],
      }),
    ),
    source: Type.Optional(
      Type.Union([Type.Literal('user'), Type.Literal('cloud')], {
        description: 'Source of the Access Policy (requires system token).',
        examples: ['user'],
      }),
    ),
    scopes: Type.Array(
      Type.Union([
        Type.Literal('accesspolicies:read'),
        Type.Literal('accesspolicies:write'),
        Type.Literal('accesspolicies:delete'),
        Type.Literal('billing-metrics:read'),
        Type.Literal('metrics:read'),
        Type.Literal('metrics:write'),
        Type.Literal('metrics:delete'),
        Type.Literal('metrics:import'),
        Type.Literal('logs:read'),
        Type.Literal('logs:write'),
        Type.Literal('logs:delete'),
        Type.Literal('traces:read'),
        Type.Literal('traces:write'),
        Type.Literal('traces:delete'),
        Type.Literal('alerts:read'),
        Type.Literal('alerts:write'),
        Type.Literal('rules:read'),
        Type.Literal('rules:write'),
      ]),
      { examples: [['metrics:read', 'logs:read', 'traces:read', 'alerts:read']] },
    ),
    realms: Type.Array(AuthAccessPolicyRealmsInnerSchema),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    conditions: Type.Optional(AuthAccessPolicyConditionsSchema),
    attributes: Type.Optional(AuthAccessPolicyAttributesSchema),
    status: Type.Optional(
      Type.Union([Type.Literal('active'), Type.Literal('inactive')], {
        description: 'The status of the access policy.',
        examples: ['active'],
      }),
    ),
  },
  {
    ref: 'AuthAccessPolicy',
    examples: [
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
  },
)

export type AuthAccessPolicy = Static<typeof AuthAccessPolicySchema>

export const AuthTokenSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'], readOnly: true }),
    ),
    accessPolicyId: Type.String({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'] }),
    name: Type.String({ examples: ['mytoken'] }),
    displayName: Type.Optional(
      Type.String({
        description: 'Will be set to `name` if not provided.',
        examples: ['My Token'],
      }),
    ),
    expiresAt: Type.Optional(
      Type.String({ format: 'date-time', description: 'Token does not expire if not provided.' }),
    ),
    firstUsedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    lastUsedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
    orgId: Type.Optional(Type.String({ examples: ['1'], readOnly: true })),
  },
  {
    ref: 'AuthToken',
    examples: [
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
  },
)

export type AuthToken = Static<typeof AuthTokenSchema>

export const AuthTokenWithSecretSchema = Type.Intersect(
  [
    Type.Object({
      id: Type.Optional(
        Type.String({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'], readOnly: true }),
      ),
      accessPolicyId: Type.String({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'] }),
      name: Type.String({ examples: ['mytoken'] }),
      displayName: Type.Optional(
        Type.String({
          description: 'Will be set to `name` if not provided.',
          examples: ['My Token'],
        }),
      ),
      expiresAt: Type.Optional(
        Type.String({ format: 'date-time', description: 'Token does not expire if not provided.' }),
      ),
      firstUsedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      lastUsedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      createdAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      updatedAt: Type.Optional(Type.String({ format: 'date-time', readOnly: true })),
      orgId: Type.Optional(Type.String({ examples: ['1'], readOnly: true })),
    }),
    Type.Object({
      token: Type.Optional(
        Type.String({
          description: 'This token is auto generated and will be shown only once.',
          examples: [
            'glc_eyJrIjoiZjI0YzZkNGEwZDBmZmZjMmUzNTU2ODcxMmY0ZWZlNTQ1NTljMDFjOCIsIm4iOiJteXRva2VuIiwiaWQiOjF9',
          ],
        }),
      ),
    }),
  ],
  {
    ref: 'AuthTokenWithSecret',
    examples: [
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
  },
)

export type AuthTokenWithSecret = Static<typeof AuthTokenWithSecretSchema>

export const CreditsInnerSchema = Type.Object(
  { amount: Type.Number(), dimensionId: Type.String(), dimensionName: Type.String() },
  {
    ref: 'credits_inner',
    examples: [
      { amount: 7.386281948385884, dimensionId: 'dimensionId', dimensionName: 'dimensionName' },
    ],
  },
)

export type CreditsInner = Static<typeof CreditsInnerSchema>

export const UsagesInnerSchema = Type.Object(
  {
    activeSeries: Type.Optional(Type.Number()),
    activeUsers: Type.Optional(Type.Number()),
    anonymousUsers: Type.Optional(Type.Number()),
    attributedCost: Type.Optional(Type.Number()),
    attributedUsage: Type.Optional(Type.Number()),
    browserUsage: Type.Optional(Type.Number()),
    credits: Type.Optional(Type.Array(CreditsInnerSchema)),
    dpm: Type.Optional(Type.Number()),
    grafanaUsage: Type.Optional(Type.Number()),
    id: Type.Number(),
    incidentUsage: Type.Optional(Type.Number()),
    ingestUsage: Type.Optional(Type.Number()),
    isProrated: Type.Boolean(),
    onCallUsage: Type.Optional(Type.Number()),
    periodEnd: Type.String(),
    periodStart: Type.String(),
    protocolUsage: Type.Optional(Type.Number()),
    queryUsage: Type.Optional(Type.Number()),
    stackId: Type.Number(),
    totalUsage: Type.Number(),
    stackName: Type.String(),
    stackLabels: Type.Object({}),
  },
  {
    ref: 'usages_inner',
    examples: [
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
  },
)

export type UsagesInner = Static<typeof UsagesInnerSchema>

export const BilledUsageSchema = Type.Object(
  {
    id: Type.Number(),
    periodStart: Type.String(),
    periodEnd: Type.String(),
    notes: Type.String(),
    description: Type.String(),
    overage: Type.Number(),
    dimensionId: Type.Union([
      Type.Literal('agent-generations'),
      Type.Literal('ai-tokens'),
      Type.Literal('app-o11y'),
      Type.Literal('assistant'),
      Type.Literal('db-o11y-hosts'),
      Type.Literal('fe-o11y'),
      Type.Literal('fe-o11y-session-replay'),
      Type.Literal('ge-instances'),
      Type.Literal('ge-users'),
      Type.Literal('hg'),
      Type.Literal('hg-plugin-users'),
      Type.Literal('hl'),
      Type.Literal('hl-process'),
      Type.Literal('hl-query'),
      Type.Literal('hl-retention'),
      Type.Literal('hm'),
      Type.Literal('hm-graphite'),
      Type.Literal('hm-query'),
      Type.Literal('hp'),
      Type.Literal('hp-process'),
      Type.Literal('hp-retention'),
      Type.Literal('ht'),
      Type.Literal('ht-process'),
      Type.Literal('ht-retention'),
      Type.Literal('infra-o11y-containers'),
      Type.Literal('infra-o11y-hosts'),
      Type.Literal('irm'),
      Type.Literal('k6-ip'),
      Type.Literal('k6-vuh'),
      Type.Literal('marketplace-plugin-users'),
      Type.Literal('sm'),
      Type.Literal('sm-browser'),
    ]),
    orgRates: Type.Any(),
    totalUsage: Type.Number(),
    amountDue: Type.Number(),
    dimensionName: Type.String(),
    includedUsage: Type.Number(),
    unit: Type.String(),
    usages: Type.Array(UsagesInnerSchema),
  },
  {
    ref: 'BilledUsage',
    examples: [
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
  },
)

export type BilledUsage = Static<typeof BilledUsageSchema>

export const ErrorConflictSchema = Type.Object(
  {
    message: Type.Optional(
      Type.String({ examples: ['Invalid arguments: wrong or missing parameters'] }),
    ),
    code: Type.Optional(Type.Literal('Conflict')),
  },
  {
    ref: 'ErrorConflict',
    examples: [{ code: 'Conflict', message: 'Invalid arguments: wrong or missing parameters' }],
  },
)

export type ErrorConflict = Static<typeof ErrorConflictSchema>

export const ErrorForbiddenSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ examples: ['Forbidden'] })),
    code: Type.Optional(Type.Literal('Forbidden')),
  },
  { ref: 'ErrorForbidden', examples: [{ code: 'Forbidden', message: 'Forbidden' }] },
)

export type ErrorForbidden = Static<typeof ErrorForbiddenSchema>

export const ErrorInvalidCredentialsSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ examples: ['Login Required or invalid credentials'] })),
    code: Type.Optional(Type.Literal('InvalidCredentials')),
  },
  {
    ref: 'ErrorInvalidCredentials',
    examples: [{ code: 'InvalidCredentials', message: 'Login Required or invalid credentials' }],
  },
)

export type ErrorInvalidCredentials = Static<typeof ErrorInvalidCredentialsSchema>

export const ErrorNotFoundSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ examples: ['Element not found'] })),
    code: Type.Optional(Type.Literal('NotFound')),
  },
  { ref: 'ErrorNotFound', examples: [{ code: 'NotFound', message: 'Element not found' }] },
)

export type ErrorNotFound = Static<typeof ErrorNotFoundSchema>

export const ErrorServiceUnavailableSchema = Type.Object(
  {
    message: Type.Optional(Type.String({ examples: ['Service is currently unavailable'] })),
    code: Type.Optional(Type.Literal('ServiceUnavailable')),
  },
  {
    ref: 'ErrorServiceUnavailable',
    examples: [{ code: 'ServiceUnavailable', message: 'Service is currently unavailable' }],
  },
)

export type ErrorServiceUnavailable = Static<typeof ErrorServiceUnavailableSchema>

export const LinksInnerSchema = Type.Object(
  { rel: Type.String(), href: Type.String() },
  { ref: 'links_inner', examples: [{ rel: 'rel', href: 'href' }] },
)

export type LinksInner = Static<typeof LinksInnerSchema>

export const FormattedApiInstanceSchema = Type.Object(
  {
    alertCnt: Type.Number(),
    alertQuota: Type.Number(),
    amInstanceGeneratorUrl: Type.String(),
    amInstanceGeneratorUrlDatasource: Type.String(),
    amInstanceId: Type.Integer(),
    amInstanceName: Type.String(),
    amInstanceStatus: Type.Union([
      Type.Literal('active'),
      Type.Literal('deleted'),
      Type.Literal('suspended'),
      Type.Literal('unknown'),
    ]),
    amInstanceUrl: Type.String(),
    amInstanceClusterId: Type.Integer(),
    billingActiveUsers: Type.Number(),
    billingEndDate: Type.Union([Type.String(), Type.Null()]),
    billingGrafanaActiveUsers: Type.Number(),
    billingOnCallActiveUsers: Type.Number(),
    billingStartDate: Type.String(),
    clusterId: Type.Integer(),
    clusterName: Type.String(),
    clusterSlug: Type.String(),
    createdAt: Type.String(),
    createdBy: Type.String(),
    currentActiveAdminUsers: Type.Number(),
    currentActiveEditorUsers: Type.Number(),
    currentActiveUsers: Type.Number(),
    currentActiveViewerUsers: Type.Number(),
    customAuth: Type.Boolean(),
    customDomain: Type.Boolean(),
    dailyAdminCnt: Type.Number(),
    dailyEditorCnt: Type.Number(),
    dailyUserCnt: Type.Number(),
    dailyViewerCnt: Type.Number(),
    dashboardCnt: Type.Number(),
    dashboardQuota: Type.Number(),
    datasourceCnts: Type.Object({}),
    description: Type.String(),
    gateway: Type.String(),
    hlInstanceCurrentUsage: Type.Number(),
    hlInstanceBillingUsage: Type.Number(),
    hlInstanceId: Type.Integer(),
    hlInstanceName: Type.String(),
    hlInstanceStatus: Type.Union([
      Type.Literal('active'),
      Type.Literal('deleted'),
      Type.Literal('suspended'),
      Type.Literal('unknown'),
    ]),
    hlInstanceUrl: Type.String(),
    hlInstanceClusterId: Type.Integer(),
    hmInstanceGraphiteCurrentUsage: Type.Number(),
    hmInstanceGraphiteBillingUsage: Type.Number(),
    hmInstanceGraphiteId: Type.Integer(),
    hmInstanceGraphiteName: Type.String(),
    hmInstanceGraphiteStatus: Type.Union([
      Type.Literal('active'),
      Type.Literal('deleted'),
      Type.Literal('suspended'),
      Type.Literal('unknown'),
    ]),
    hmInstanceGraphiteType: Type.String(),
    hmInstanceGraphiteUrl: Type.String(),
    hmInstancePromClusterId: Type.Integer(),
    hmInstancePromCurrentActiveSeries: Type.Union([Type.Number(), Type.Null()]),
    hmInstancePromCurrentUsage: Type.Number(),
    hmInstancePromBillingUsage: Type.Number(),
    hmInstancePromId: Type.Integer(),
    hmInstancePromName: Type.String(),
    hmInstancePromStatus: Type.Union([
      Type.Literal('active'),
      Type.Literal('deleted'),
      Type.Literal('suspended'),
      Type.Literal('unknown'),
    ]),
    hmInstancePromUrl: Type.String(),
    hmInstanceGraphiteClusterId: Type.Integer(),
    htInstanceId: Type.Integer(),
    htInstanceName: Type.String(),
    htInstanceStatus: Type.Union([
      Type.Literal('active'),
      Type.Literal('deleted'),
      Type.Literal('suspended'),
      Type.Literal('unknown'),
    ]),
    htInstanceUrl: Type.String(),
    htInstanceClusterId: Type.Integer(),
    htInstanceCurrentUsage: Type.Number(),
    htInstanceBillingUsage: Type.Number(),
    hpInstanceId: Type.Integer(),
    hpInstanceName: Type.String(),
    hpInstanceStatus: Type.Union([
      Type.Literal('active'),
      Type.Literal('deleted'),
      Type.Literal('suspended'),
      Type.Literal('unknown'),
    ]),
    hpInstanceUrl: Type.String(),
    hpInstanceClusterId: Type.Integer(),
    hpInstanceCurrentUsage: Type.Number(),
    hpInstanceBillingUsage: Type.Number(),
    id: Type.Integer(),
    incident: Type.Number(),
    labels: Type.Optional(Type.Object({})),
    machineLearning: Type.Number(),
    name: Type.String(),
    orgId: Type.Integer(),
    orgName: Type.String(),
    orgSlug: Type.String(),
    orgCreatedAt: Type.String(),
    plan: Type.Union([
      Type.Literal('advanced'),
      Type.Literal('basic'),
      Type.Literal('basic-prom'),
      Type.Literal('bundled'),
      Type.Literal('enterprise'),
      Type.Literal('fedramp'),
      Type.Literal('fog'),
      Type.Literal('free'),
      Type.Literal('free-trial'),
      Type.Literal('gcloud'),
      Type.Literal('logsdemo'),
      Type.Literal('payg'),
      Type.Literal('starter'),
      Type.Literal('starter-prom'),
      Type.Literal('trial'),
    ]),
    planName: Type.String(),
    regionId: Type.Integer(),
    regionSlug: Type.String(),
    regionPublicName: Type.String(),
    provider: Type.String(),
    providerRegion: Type.String(),
    runningVersion: Type.String(),
    slug: Type.String(),
    ssl: Type.Boolean(),
    status: Type.Union([
      Type.Literal('active'),
      Type.Literal('archived'),
      Type.Literal('archiving'),
      Type.Literal('deleted'),
      Type.Literal('deleting'),
      Type.Literal('migrated'),
      Type.Literal('migrating'),
      Type.Literal('paused'),
      Type.Literal('pending'),
      Type.Literal('restoring'),
      Type.Literal('starting'),
      Type.Literal('suspended'),
      Type.Literal('suspending'),
      Type.Literal('unknown'),
    ]),
    support: Type.Boolean(),
    trial: Type.Number(),
    trialExpiresAt: Type.Union([Type.String(), Type.Null()]),
    updatedAt: Type.Union([Type.String(), Type.Null()]),
    updatedBy: Type.Union([Type.String(), Type.Null()]),
    statusUpdatedAt: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    url: Type.String(),
    userQuota: Type.Number(),
    version: Type.String(),
    versionIssueLink: Type.Optional(Type.String()),
    agentManagementInstanceId: Type.Integer(),
    agentManagementInstanceUrl: Type.String(),
    agentManagementInstanceName: Type.String(),
    agentManagementInstanceStatus: Type.Union([
      Type.Literal('active'),
      Type.Literal('deleted'),
      Type.Literal('suspended'),
      Type.Literal('unknown'),
    ]),
    agentManagementInstanceClusterId: Type.Integer(),
    config: Type.Optional(Type.Object({})),
    type: Type.Literal('grafana'),
    stackType: Type.String(),
    k6OrgId: Type.Union([Type.Integer(), Type.Null()]),
    machineLearningLogsToken: Type.String(),
    usageStatsId: Type.String(),
    regionStackStateServiceUrl: Type.String(),
    regionSyntheticMonitoringApiUrl: Type.String(),
    regionInsightsApiUrl: Type.String(),
    regionIntegrationsApiUrl: Type.String(),
    regionHostedExportersApiUrl: Type.String(),
    regionMachineLearningApiUrl: Type.String(),
    regionLLMGatewayUrl: Type.String(),
    regionAssistantUrl: Type.String(),
    regionSigilUrl: Type.String(),
    regionAgentO11YUrl: Type.String(),
    links: Type.Array(LinksInnerSchema),
    deleteProtection: Type.Boolean(),
  },
  {
    ref: 'FormattedApiInstance',
    examples: [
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
  },
)

export type FormattedApiInstance = Static<typeof FormattedApiInstanceSchema>

export const LinksInner1Schema = Type.Object(
  { rel: Type.Optional(Type.String({ default: 'self' })), href: Type.String() },
  { ref: 'links_inner_1', examples: [{ rel: 'self', href: 'href' }] },
)

export type LinksInner1 = Static<typeof LinksInner1Schema>

export const FormattedApiInstancePluginSchema = Type.Object(
  {
    id: Type.Number(),
    instanceId: Type.Number(),
    instanceUrl: Type.String(),
    instanceSlug: Type.String(),
    pluginId: Type.Number(),
    pluginSlug: Type.String(),
    pluginName: Type.String(),
    version: Type.String(),
    latestVersion: Type.String(),
    createdAt: Type.String(),
    updatedAt: Type.Optional(Type.String({ format: 'date-time' })),
    links: Type.Array(LinksInner1Schema),
  },
  {
    ref: 'FormattedApiInstancePlugin',
    examples: [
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
  },
)

export type FormattedApiInstancePlugin = Static<typeof FormattedApiInstancePluginSchema>

export const FormattedApiInstanceReadinessSchema = Type.Object(
  { ready: Type.Boolean() },
  { ref: 'FormattedApiInstanceReadiness', examples: [{ ready: true }] },
)

export type FormattedApiInstanceReadiness = Static<typeof FormattedApiInstanceReadinessSchema>

export const FormattedApiOrgPublicAllowGCloudTrialSchema = Type.Union(
  [Type.Boolean(), Type.Number()],
  { ref: 'FormattedApiOrgPublic_allowGCloudTrial' },
)

export type FormattedApiOrgPublicAllowGCloudTrial = Static<
  typeof FormattedApiOrgPublicAllowGCloudTrialSchema
>

export const CurrentSchema = Type.Object(
  {
    product: Type.Union([Type.Any(), Type.Null()]),
    isTrial: Type.Boolean(),
    startDate: Type.Union([Type.Any(), Type.Null()]),
    endDate: Type.Union([Type.Any(), Type.Null()]),
    payload: Type.Object({}),
    plan: Type.Union([Type.Any(), Type.Null()]),
    publicName: Type.Union([Type.Any(), Type.Null()]),
    enterprisePluginsAdded: Type.Boolean(),
    planBillingCycle: Type.Union([Type.Any(), Type.Null()]),
  },
  {
    ref: 'current',
    examples: [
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
  },
)

export type Current = Static<typeof CurrentSchema>

export const SubscriptionsAnyOfSchema = Type.Object(
  { current: CurrentSchema, next: Type.Union([Type.Any(), Type.Null()]) },
  {
    ref: 'subscriptions_anyOf',
    examples: [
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
  },
)

export type SubscriptionsAnyOf = Static<typeof SubscriptionsAnyOfSchema>

export const PayloadSchema = Type.Object(
  {
    withAddons: Type.Optional(Type.Array(Type.String())),
    licenseAllPlugins: Type.Optional(Type.Boolean()),
    caseId: Type.Optional(Type.String()),
  },
  { ref: 'payload', additionalProperties: Type.Any() },
)

export type Payload = Static<typeof PayloadSchema>

export const Current1Schema = Type.Object(
  {
    product: Type.Union([
      Type.Literal('grafana-cloud-advanced'),
      Type.Literal('grafana-cloud-fedramp'),
      Type.Literal('grafana-cloud-free'),
      Type.Literal('grafana-cloud-pro'),
      Type.Literal('grafana-cloud-ss-advanced'),
    ]),
    isTrial: Type.Boolean(),
    startDate: Type.String({ format: 'date-time' }),
    endDate: Type.String({ format: 'date-time' }),
    payload: PayloadSchema,
    plan: Type.Union([Type.String(), Type.Null()]),
    publicName: Type.Union([Type.String(), Type.Null()]),
    enterprisePluginsAdded: Type.Boolean(),
    planBillingCycle: Type.String(),
  },
  { ref: 'current_1' },
)

export type Current1 = Static<typeof Current1Schema>

export const NextSchema = Type.Object(
  {
    product: Type.Union([
      Type.Literal('grafana-cloud-advanced'),
      Type.Literal('grafana-cloud-fedramp'),
      Type.Literal('grafana-cloud-free'),
      Type.Literal('grafana-cloud-pro'),
      Type.Literal('grafana-cloud-ss-advanced'),
    ]),
    payload: PayloadSchema,
    plan: Type.Union([Type.String(), Type.Null()]),
    publicName: Type.Union([Type.String(), Type.Null()]),
  },
  { ref: 'next' },
)

export type Next = Static<typeof NextSchema>

export const SubscriptionsAnyOf1Schema = Type.Object(
  { current: Current1Schema, next: NextSchema },
  { ref: 'subscriptions_anyOf_1' },
)

export type SubscriptionsAnyOf1 = Static<typeof SubscriptionsAnyOf1Schema>

export const Current2Schema = Type.Object(
  {
    product: Type.Union([
      Type.Literal('grafana-cloud-advanced'),
      Type.Literal('grafana-cloud-fedramp'),
      Type.Literal('grafana-cloud-free'),
      Type.Literal('grafana-cloud-pro'),
      Type.Literal('grafana-cloud-ss-advanced'),
    ]),
    isTrial: Type.Boolean(),
    startDate: Type.String({ format: 'date-time' }),
    endDate: Type.Union([Type.Any(), Type.Null()]),
    payload: PayloadSchema,
    plan: Type.Union([Type.String(), Type.Null()]),
    publicName: Type.Union([Type.String(), Type.Null()]),
    enterprisePluginsAdded: Type.Boolean(),
    planBillingCycle: Type.String(),
  },
  { ref: 'current_2' },
)

export type Current2 = Static<typeof Current2Schema>

export const SubscriptionsAnyOf2Schema = Type.Object(
  { current: Current2Schema, next: Type.Union([Type.Any(), Type.Null()]) },
  { ref: 'subscriptions_anyOf_2' },
)

export type SubscriptionsAnyOf2 = Static<typeof SubscriptionsAnyOf2Schema>

export const SubscriptionsSchema = Type.Union(
  [SubscriptionsAnyOfSchema, SubscriptionsAnyOf1Schema, SubscriptionsAnyOf2Schema],
  { ref: 'subscriptions' },
)

export type Subscriptions = Static<typeof SubscriptionsSchema>

export const FormattedApiOrgPublicSchema = Type.Object(
  {
    id: Type.Integer(),
    slug: Type.String(),
    name: Type.String(),
    url: Type.String(),
    createdAt: Type.String(),
    createdBy: Type.Union([Type.String(), Type.Null()]),
    updatedAt: Type.Union([Type.String(), Type.Null()]),
    updatedBy: Type.Union([Type.String(), Type.Null()]),
    avatar: Type.Union([Type.String(), Type.Null()]),
    isource: Type.Union([Type.String(), Type.Null()]),
    osource: Type.Union([Type.String(), Type.Null()]),
    isStaff: Type.Boolean(),
    checksPerMonth: Type.Number(),
    wpPlan: Type.String(),
    hgInstanceLimit: Type.Number(),
    hmInstanceLimit: Type.Number(),
    hlInstanceLimit: Type.Number(),
    userQuota: Type.Number(),
    supportPlan: Type.String(),
    creditApproved: Type.Number(),
    msaSignedAt: Type.Union([Type.String(), Type.Null()]),
    msaSignedBy: Type.Union([Type.String(), Type.Null()]),
    enterprisePlugins: Type.Number(),
    licenseProducts: Type.Array(Type.String()),
    grafanaCloud: Type.Union([
      Type.Literal(0),
      Type.Literal(1),
      Type.Literal(11),
      Type.Literal(2),
      Type.Literal(31),
      Type.Literal(4),
      Type.Literal(41),
      Type.Literal(6),
      Type.Literal(9),
    ]),
    privacy: Type.String(),
    reseller: Type.String(),
    resellerId: Type.Union([Type.Number(), Type.Null()]),
    resellerName: Type.Union([Type.String(), Type.Null()]),
    emergencySupport: Type.Boolean(),
    gcloudMonthlyCost: Type.Number(),
    hgUsage: Type.Number(),
    hgCurrentActiveUsers: Type.Number(),
    hgGrafanaUsage: Type.Number(),
    hgOnCallUsage: Type.Number(),
    hmUsage: Type.Number(),
    hmCurrentUsage: Type.Number(),
    hmGraphiteUsage: Type.Number(),
    hlUsage: Type.Number(),
    hlRetentionUsage: Type.Number(),
    htUsage: Type.Number(),
    hpUsage: Type.Number(),
    irmUsage: Type.Number(),
    k6VuhUsage: Type.Number(),
    k6IPUsage: Type.Number(),
    feO11YUsage: Type.Number(),
    appO11YUsage: Type.Number(),
    smUsage: Type.Number(),
    infraO11YHostsUsage: Type.Number(),
    infraO11YContainersUsage: Type.Number(),
    geUsersUsage: Type.Number(),
    geInstancesUsage: Type.Number(),
    smBrowserUsage: Type.Number(),
    awsMarketplaceSupport: Type.Number(),
    trialStartDate: Type.Union([Type.String(), Type.Null()]),
    trialEndDate: Type.Union([Type.String(), Type.Null()]),
    trialLengthDays: Type.Union([Type.Number(), Type.Null()]),
    trialNoticeDate: Type.Union([Type.String(), Type.Null()]),
    cancellationDate: Type.Union([Type.String(), Type.Null()]),
    retainedStackId: Type.Integer(),
    allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
    pluginSignatureType: Type.String(),
    contractType: Type.String(),
    contractTypeId: Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)]),
    liveChatEnabled: Type.Boolean(),
    kapaDeflectorEnabled: Type.Boolean(),
    disableTokenExpirationEmails: Type.Boolean(),
    maxTokenExpirationDays: Type.Number(),
    mfaRequired: Type.Optional(Type.Boolean()),
    mfaAdminRecoveryOnly: Type.Optional(Type.Boolean()),
    links: Type.Array(LinksInnerSchema),
    subscriptions: SubscriptionsSchema,
  },
  {
    ref: 'FormattedApiOrgPublic',
    examples: [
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
  },
)

export type FormattedApiOrgPublic = Static<typeof FormattedApiOrgPublicSchema>

export const FormattedApiOrgSettingsSchema = Type.Object(
  {
    aiDataSharingOptOut: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    disableTokenExpirationEmails: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    maxTokenExpirationDays: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    mfaAdminRecoveryOnly: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    mfaRequired: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allowedInviteDomains: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  {
    ref: 'FormattedApiOrgSettings',
    examples: [
      {
        aiDataSharingOptOut: true,
        mfaAdminRecoveryOnly: true,
        allowedInviteDomains: ['allowedInviteDomains', 'allowedInviteDomains'],
        maxTokenExpirationDays: 0.8008281904610115,
        disableTokenExpirationEmails: true,
        mfaRequired: true,
      },
    ],
  },
)

export type FormattedApiOrgSettings = Static<typeof FormattedApiOrgSettingsSchema>

export const FormattedApiOrgStackRegionSchema = Type.Object(
  {
    id: Type.Number(),
    stackRegionId: Type.Number(),
    orgId: Type.Number(),
    createdAt: Type.String(),
    updatedAt: Type.Union([Type.String(), Type.Null()]),
  },
  {
    ref: 'FormattedApiOrgStackRegion',
    examples: [
      {
        createdAt: 'createdAt',
        id: 0.8008281904610115,
        orgId: 1.4658129805029452,
        stackRegionId: 6.027456183070403,
        updatedAt: 'updatedAt',
      },
    ],
  },
)

export type FormattedApiOrgStackRegion = Static<typeof FormattedApiOrgStackRegionSchema>

export const AuthorSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: "Author's name." })),
    email: Type.Optional(Type.String({ description: "Author's name." })),
    url: Type.Optional(Type.String({ description: "Link to author's website." })),
  },
  {
    ref: 'author',
    description: 'Information about the plugin author.',
    examples: [{ name: 'name', email: 'email', url: 'url' }],
  },
)

export type Author = Static<typeof AuthorSchema>

export const BuildSchema = Type.Object(
  {
    time: Type.Optional(
      Type.Number({ description: 'Time when the plugin was built, as a Unix timestamp.' }),
    ),
    repo: Type.Optional(Type.String()),
    branch: Type.Optional(Type.String({ description: 'Git branch the plugin was built from.' })),
    hash: Type.Optional(
      Type.String({ description: 'Git hash of the commit the plugin was built from' }),
    ),
    number: Type.Optional(Type.Number()),
    pr: Type.Optional(
      Type.Number({ description: 'GitHub pull request the plugin was built from' }),
    ),
    build: Type.Optional(
      Type.Number({ description: 'Build job number used to build this plugin.' }),
    ),
  },
  {
    ref: 'build',
    description: 'Build information.',
    examples: [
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
  },
)

export type Build = Static<typeof BuildSchema>

export const LinksInner2Schema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Display name of the link. Special names with predefined behavior: <br/>• `documentation` - sets Documentation link on plugins detail page<br/>• `repository` - used to determine and link to repository of the plugin<br/>• `license` - sets License link on plugins detail page. **Required for marketplace plugins**<br/>• `privacy` - sets Privacy link on plugins detail page. **Required for marketplace plugins**<br/>• `raise issue` - sets `Raise an Issue` link on plugins detail page<br/>• `sponsorship` - sets `Sponsor this developer` link on plugins detail page to direct users to how they can support your work',
      }),
    ),
    url: Type.Optional(Type.String({ description: 'URL value to use for this specific link.' })),
    target: Type.Optional(
      Type.Union(
        [
          Type.Literal('_blank'),
          Type.Literal('_parent'),
          Type.Literal('_self'),
          Type.Literal('_top'),
        ],
        { description: 'A string that indicates where to display the linked resource' },
      ),
    ),
  },
  { ref: 'links_inner_2', examples: [{ name: 'name', url: 'url', target: '_blank' }] },
)

export type LinksInner2 = Static<typeof LinksInner2Schema>

export const LogosSchema = Type.Object(
  {
    small: Type.String({
      description:
        'Link to the "small" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
    }),
    large: Type.String({
      description:
        'Link to the "large" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
    }),
  },
  {
    ref: 'logos',
    description: 'SVG images that are used as plugin icons.',
    examples: [{ small: 'small', large: 'large' }],
  },
)

export type Logos = Static<typeof LogosSchema>

export const ScreenshotsInnerSchema = Type.Object(
  { name: Type.Optional(Type.String()), path: Type.Optional(Type.String()) },
  { ref: 'screenshots_inner', examples: [{ path: 'path', name: 'name' }] },
)

export type ScreenshotsInner = Static<typeof ScreenshotsInnerSchema>

export const InfoSchema = Type.Object(
  {
    author: Type.Optional(AuthorSchema),
    build: Type.Optional(BuildSchema),
    description: Type.Optional(
      Type.String({
        description:
          'Description of plugin. Used on the plugins page in Grafana and for search on grafana.com.',
      }),
    ),
    keywords: Type.Array(Type.String(), {
      minItems: 1,
      description: 'Array of plugin keywords. Used for search on grafana.com.',
    }),
    links: Type.Optional(
      Type.Array(LinksInner2Schema, {
        description:
          "An array of link objects to be displayed on this plugin's project page in the form `{name: 'foo', url: 'http://example.com'}`. **This field is mandatory**. If you leave this field blank, you'll be asked to submit your plugin again.",
      }),
    ),
    logos: LogosSchema,
    screenshots: Type.Optional(
      Type.Array(ScreenshotsInnerSchema, {
        description:
          "An array of screenshot objects in the form `{name: 'bar', path: 'img/screenshot.png'}`.",
      }),
    ),
    updated: Type.String({ description: 'Date when this plugin was built.' }),
    version: Type.String({
      description: '[SemVer](https://semver.org/) version of this commit, e.g. `6.7.1`.',
    }),
  },
  {
    ref: 'info',
    description:
      "Metadata for the plugin. **Some fields are mandatory**, since they're used on the plugins page in Grafana and/or on grafana.com if the plugin is published. Read the [info section](#info) in detail.",
    examples: [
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
  },
)

export type Info = Static<typeof InfoSchema>

export const PluginsInnerSchema = Type.Object(
  {
    id: Type.String(),
    type: Type.Union([Type.Literal('app'), Type.Literal('datasource'), Type.Literal('panel')]),
    name: Type.String(),
  },
  {
    ref: 'plugins_inner',
    additionalProperties: Type.Any(),
    examples: [{ name: 'name', id: 'id', type: 'app' }],
  },
)

export type PluginsInner = Static<typeof PluginsInnerSchema>

export const ExtensionsSchema = Type.Object(
  {
    exposedComponents: Type.Optional(
      Type.Array(Type.String(), {
        description: 'An array of exposed component ids that this plugin depends on.',
      }),
    ),
  },
  {
    ref: 'extensions',
    additionalProperties: Type.Any(),
    description: 'Plugin extensions that this plugin depends on.',
    examples: [{ exposedComponents: ['exposedComponents', 'exposedComponents'] }],
  },
)

export type Extensions = Static<typeof ExtensionsSchema>

export const DependenciesSchema = Type.Object(
  {
    grafanaVersion: Type.Optional(
      Type.String({
        description:
          '(Deprecated) Required Grafana version for this plugin, e.g. `6.x.x 7.x.x` to denote plugin requires Grafana v6.x.x or v7.x.x.',
      }),
    ),
    grafanaDependency: Type.String({
      description:
        'Required Grafana version for this plugin. Validated using https://github.com/npm/node-semver.',
    }),
    plugins: Type.Optional(
      Type.Array(PluginsInnerSchema, {
        description:
          'An array of required plugins on which this plugin depends. Only non-core (that is, external plugins) have to be specified in this list.',
      }),
    ),
    extensions: Type.Optional(ExtensionsSchema),
  },
  {
    ref: 'dependencies',
    description: 'Dependency information related to Grafana and other plugins.',
    examples: [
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
  },
)

export type Dependencies = Static<typeof DependenciesSchema>

export const EnterpriseFeaturesSchema = Type.Object(
  {
    healthDiagnosticsErrors: Type.Optional(
      Type.Boolean({
        description: 'Enable/Disable health diagnostics errors. Requires Grafana >=7.5.5.',
      }),
    ),
  },
  {
    ref: 'enterpriseFeatures',
    additionalProperties: Type.Any(),
    description: 'Features specific to Grafana Enterprise.',
    examples: [{ healthDiagnosticsErrors: true }],
  },
)

export type EnterpriseFeatures = Static<typeof EnterpriseFeaturesSchema>

export const IncludesInnerSchema = Type.Object(
  {
    uid: Type.Optional(Type.String({ description: 'Unique identifier of the included resource' })),
    type: Type.Union([
      Type.Literal('dashboard'),
      Type.Literal('datasource'),
      Type.Literal('page'),
      Type.Literal('panel'),
    ]),
    name: Type.Optional(Type.String()),
    component: Type.Optional(
      Type.String({ description: '(Legacy) The Angular component to use for a page.' }),
    ),
    role: Type.Optional(
      Type.Union([Type.Literal('Admin'), Type.Literal('Editor'), Type.Literal('Viewer')], {
        description: 'The minimum role a user must have to see this page in the navigation menu.',
      }),
    ),
    action: Type.Optional(
      Type.String({
        description:
          'The RBAC action a user must have to see this page in the navigation menu. **Warning**: unless the action targets the plugin, only the action is verified, not what it applies to.',
      }),
    ),
    path: Type.Optional(Type.String({ description: 'Used for app plugins.' })),
    addToNav: Type.Optional(
      Type.Boolean({ description: 'Add the include to the navigation menu.' }),
    ),
    defaultNav: Type.Optional(
      Type.Boolean({
        description: 'Page or dashboard when user clicks the icon in the side menu.',
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description:
          'Icon to use in the side menu. For information on available icon, refer to [Icons Overview](https://developers.grafana.com/ui/latest/index.html?path=/story/docs-overview-icon--icons-overview).',
      }),
    ),
  },
  {
    ref: 'includes_inner',
    additionalProperties: Type.Any(),
    examples: [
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
  },
)

export type IncludesInner = Static<typeof IncludesInnerSchema>

export const QueryOptionsSchema = Type.Object(
  {
    maxDataPoints: Type.Optional(
      Type.Boolean({
        description:
          'For data source plugins. If the `max data points` option should be shown in the query options section in the query editor.',
      }),
    ),
    minInterval: Type.Optional(
      Type.Boolean({
        description:
          'For data source plugins. If the `min interval` option should be shown in the query options section in the query editor.',
      }),
    ),
    cacheTimeout: Type.Optional(
      Type.Boolean({
        description:
          'For data source plugins. If the `cache timeout` option should be shown in the query options section in the query editor.',
      }),
    ),
  },
  {
    ref: 'queryOptions',
    description:
      "For data source plugins. There is a query options section in the plugin's query editor and these options can be turned on if needed.",
    examples: [{ maxDataPoints: true, cacheTimeout: true, minInterval: true }],
  },
)

export type QueryOptions = Static<typeof QueryOptionsSchema>

export const ParamsSchema = Type.Object(
  {
    grant_type: Type.Optional(Type.String({ description: 'OAuth grant type' })),
    client_id: Type.Optional(Type.String({ description: 'OAuth client ID' })),
    client_secret: Type.Optional(
      Type.String({
        description:
          'OAuth client secret. Usually populated by decrypting the secret from the SecureJson blob.',
      }),
    ),
    resource: Type.Optional(Type.String({ description: 'OAuth resource' })),
  },
  {
    ref: 'params',
    additionalProperties: Type.Any(),
    description: 'Parameters for the token authentication request.',
    examples: [
      {
        grant_type: 'grant_type',
        resource: 'resource',
        client_secret: 'client_secret',
        client_id: 'client_id',
      },
    ],
  },
)

export type Params = Static<typeof ParamsSchema>

export const TokenAuthSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ description: 'URL to fetch the authentication token.' })),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of scopes that your application should be granted access to.',
      }),
    ),
    params: Type.Optional(ParamsSchema),
  },
  {
    ref: 'tokenAuth',
    description: 'For data source plugins. Token authentication section used with an OAuth API.',
    examples: [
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
  },
)

export type TokenAuth = Static<typeof TokenAuthSchema>

export const Params1Schema = Type.Object(
  {
    token_uri: Type.Optional(Type.String()),
    client_email: Type.Optional(Type.String()),
    private_key: Type.Optional(Type.String()),
  },
  {
    ref: 'params_1',
    description: 'Parameters for the JWT token authentication request.',
    examples: [
      { token_uri: 'token_uri', client_email: 'client_email', private_key: 'private_key' },
    ],
  },
)

export type Params1 = Static<typeof Params1Schema>

export const JwtTokenAuthSchema = Type.Object(
  {
    url: Type.Optional(Type.String({ description: 'URL to fetch the JWT token.' })),
    scopes: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The list of scopes that your application should be granted access to.',
      }),
    ),
    params: Type.Optional(Params1Schema),
  },
  {
    ref: 'jwtTokenAuth',
    additionalProperties: Type.Any(),
    description:
      'For data source plugins. Token authentication section used with an JWT OAuth API.',
    examples: [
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
  },
)

export type JwtTokenAuth = Static<typeof JwtTokenAuthSchema>

export const UrlParamsInnerSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Name of the URL parameter' })),
    content: Type.Optional(Type.String({ description: 'Value of the URL parameter' })),
  },
  { ref: 'urlParams_inner', examples: [{ name: 'name', content: 'content' }] },
)

export type UrlParamsInner = Static<typeof UrlParamsInnerSchema>

export const RoutesInnerSchema = Type.Object(
  {
    path: Type.String({
      description:
        'For data source plugins. The route path that is replaced by the route URL field when proxying the call. **Warning**: Don\'t use an empty string ("").',
    }),
    method: Type.Optional(
      Type.String({
        description:
          'For data source plugins. Route method matches the HTTP verb like `GET` or `POST`. Multiple methods can be provided as a comma-separated list.',
      }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'For data source plugins. Route URL is where the request is proxied to.',
      }),
    ),
    reqSignedIn: Type.Optional(Type.Boolean()),
    reqRole: Type.Optional(Type.String()),
    reqAction: Type.Optional(
      Type.String({
        description:
          'The RBAC action a user must have to use this route. **Warning**: unless the action targets the plugin (or a nested datasource plugin), only the action is verified, not what it applies to.',
      }),
    ),
    headers: Type.Optional(
      Type.Array(Type.Any(), {
        description:
          'For data source plugins. Route headers adds HTTP headers to the proxied request.',
      }),
    ),
    body: Type.Optional(
      Type.Record(Type.String(), Type.Any(), {
        description:
          'For data source plugins. Route headers set the body content and length to the proxied request.',
      }),
    ),
    tokenAuth: Type.Optional(TokenAuthSchema),
    jwtTokenAuth: Type.Optional(JwtTokenAuthSchema),
    urlParams: Type.Optional(
      Type.Array(UrlParamsInnerSchema, { description: 'Add URL parameters to a proxy route' }),
    ),
  },
  {
    ref: 'routes_inner',
    examples: [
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
  },
)

export type RoutesInner = Static<typeof RoutesInnerSchema>

export const PermissionsInnerSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ description: 'Action, for example: `teams:read`.' })),
    scope: Type.Optional(
      Type.String({ description: 'The scope that the plugin needs to access e.g: `teams:*`.' }),
    ),
  },
  { ref: 'permissions_inner', examples: [{ scope: 'scope', action: 'action' }] },
)

export type PermissionsInner = Static<typeof PermissionsInnerSchema>

export const IamSchema = Type.Object(
  {
    permissions: Type.Optional(
      Type.Array(PermissionsInnerSchema, {
        description:
          'Permissions are the permissions that the plugin needs its associated service account to have to query Grafana.',
      }),
    ),
  },
  {
    ref: 'iam',
    additionalProperties: Type.Any(),
    description:
      "Grafana reads the Identity and Access Management section and initializes a service account for the plugin, with a tailored set of [Grafana RBAC permissions](https://grafana.com/docs/grafana/latest/administration/roles-and-permissions/access-control/custom-role-actions-scopes/#rbac-permissions-actions-and-scopes). Grafana will share the service account's bearer token with the plugin backend using the `GF_PLUGIN_APP_CLIENT_SECRET` environment variable. Requires Grafana version 10.3.0 or later. Currently, this is behind the `externalServiceAccounts` feature toggle. To try this feature out, follow this [guide](https://grafana.com/developers/plugin-tools/how-to-guides/app-plugins/implement-rbac-in-app-plugins).",
    examples: [
      {
        permissions: [
          { scope: 'scope', action: 'action' },
          { scope: 'scope', action: 'action' },
        ],
      },
    ],
  },
)

export type Iam = Static<typeof IamSchema>

export const PermissionsInner1Schema = Type.Object(
  { action: Type.Optional(Type.String()), scope: Type.Optional(Type.String()) },
  { ref: 'permissions_inner_1', examples: [{ scope: 'scope', action: 'action' }] },
)

export type PermissionsInner1 = Static<typeof PermissionsInner1Schema>

export const RoleSchema = Type.Object(
  {
    name: Type.Optional(Type.String({ description: 'Display name of the role.' })),
    description: Type.Optional(Type.String({ description: 'Describes the aim of the role.' })),
    permissions: Type.Optional(
      Type.Array(PermissionsInner1Schema, { description: 'RBAC permission on the plugin.' }),
    ),
  },
  {
    ref: 'role',
    description:
      "A role groups your plugin's related RBAC permissions (ex: `Projects Admin` would group permissions to create, read, write and delete projects). The RBAC actions defined in your role must start with your plugin `id` (ex: `grafana-test-app.projects:read`).",
    examples: [
      {
        permissions: [
          { scope: 'scope', action: 'action' },
          { scope: 'scope', action: 'action' },
        ],
        name: 'name',
        description: 'description',
      },
    ],
  },
)

export type Role = Static<typeof RoleSchema>

export const RolesInnerSchema = Type.Object(
  {
    role: Type.Optional(RoleSchema),
    grants: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Default assignments of the role to Grafana basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`).',
      }),
    ),
  },
  {
    ref: 'roles_inner',
    examples: [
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
  },
)

export type RolesInner = Static<typeof RolesInnerSchema>

export const AddedComponentsInnerSchema = Type.Object(
  {
    targets: Type.Array(Type.String(), {
      description:
        'The extension point ids your plugin registers the extension to, e.g. `["grafana/user/profile/tab"]`',
    }),
    title: Type.String({ description: 'The title of your component extension.' }),
    description: Type.Optional(
      Type.String({ description: 'Additional information about your component extension.' }),
    ),
  },
  {
    ref: 'addedComponents_inner',
    additionalProperties: Type.Any(),
    examples: [{ description: 'description', title: 'title', targets: ['targets', 'targets'] }],
  },
)

export type AddedComponentsInner = Static<typeof AddedComponentsInnerSchema>

export const AddedLinksInnerSchema = Type.Object(
  {
    targets: Type.Array(Type.String(), {
      description:
        'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
    }),
    title: Type.String({ description: 'The title of your link extension.' }),
    description: Type.Optional(
      Type.String({ description: 'Additional information about your link extension.' }),
    ),
  },
  {
    ref: 'addedLinks_inner',
    additionalProperties: Type.Any(),
    examples: [{ description: 'description', title: 'title', targets: ['targets', 'targets'] }],
  },
)

export type AddedLinksInner = Static<typeof AddedLinksInnerSchema>

export const AddedFunctionsInnerSchema = Type.Object(
  {
    targets: Type.Array(Type.String(), {
      description:
        'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
    }),
    title: Type.String({ description: 'The title of your function extension.' }),
    description: Type.Optional(
      Type.String({ description: 'Additional information about your function extension.' }),
    ),
  },
  {
    ref: 'addedFunctions_inner',
    additionalProperties: Type.Any(),
    examples: [{ description: 'description', title: 'title', targets: ['targets', 'targets'] }],
  },
)

export type AddedFunctionsInner = Static<typeof AddedFunctionsInnerSchema>

export const ExposedComponentsInnerSchema = Type.Object(
  {
    id: Type.String({
      description:
        'A unique identifier for your exposed component. This is used to reference the component in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-component/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/exposed-component/v1`.',
    }),
    title: Type.Optional(Type.String({ description: 'The title of your exposed component.' })),
    description: Type.Optional(
      Type.String({ description: 'Additional information about your exposed component.' }),
    ),
  },
  {
    ref: 'exposedComponents_inner',
    additionalProperties: Type.Any(),
    examples: [{ description: 'description', id: 'id', title: 'title' }],
  },
)

export type ExposedComponentsInner = Static<typeof ExposedComponentsInnerSchema>

export const ExtensionPointsInnerSchema = Type.Object(
  {
    id: Type.String({
      description:
        'A unique identifier for your extension point. This is used to reference the extension point in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-my-extension-point/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/extension-point/v1`.',
    }),
    title: Type.Optional(Type.String({ description: 'The title of your extension point.' })),
    description: Type.Optional(
      Type.String({ description: 'Additional information about your extension point.' }),
    ),
  },
  {
    ref: 'extensionPoints_inner',
    additionalProperties: Type.Any(),
    examples: [{ description: 'description', id: 'id', title: 'title' }],
  },
)

export type ExtensionPointsInner = Static<typeof ExtensionPointsInnerSchema>

export const Extensions1Schema = Type.Object(
  {
    addedComponents: Type.Optional(
      Type.Array(AddedComponentsInnerSchema, {
        description:
          "This list must contain all component extensions that your plugin registers to other extension points using [`.addComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addcomponent). **Components that are not listed here won't work.**",
      }),
    ),
    addedLinks: Type.Optional(
      Type.Array(AddedLinksInnerSchema, {
        description:
          "This list must contain all link extensions that your plugin registers to other extension points using [`.addLink()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addlink). **Links that are not listed here won't work.**",
      }),
    ),
    addedFunctions: Type.Optional(
      Type.Array(AddedFunctionsInnerSchema, {
        description:
          "This list must contain all function extensions that your plugin registers to other extension points using [`.addedFunctions()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addfunction). **Functions that are not listed here won't work.**",
      }),
    ),
    exposedComponents: Type.Optional(
      Type.Array(ExposedComponentsInnerSchema, {
        description:
          "This list must contain all components that your plugin exposes using [`.exposeComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#exposecomponent). **Components that are not listed here won't work.**",
      }),
    ),
    extensionPoints: Type.Optional(
      Type.Array(ExtensionPointsInnerSchema, {
        description:
          "This list must contain all extension points that your plugin defines using [`usePluginLinks()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#usepluginlinks) or [`usePluginComponents()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#useplugincomponents). **Extension points that are not listed in here won't work.**",
      }),
    ),
  },
  {
    ref: 'extensions_1',
    additionalProperties: Type.Any(),
    description:
      'Plugin extensions are a way to extend either the UI of core Grafana or other plugins.',
    examples: [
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
  },
)

export type Extensions1 = Static<typeof Extensions1Schema>

export const JsonSchema = Type.Object(
  {
    id: Type.String({
      description:
        'Unique name of the plugin. If the plugin is published on grafana.com, then the plugin `id` has to follow the naming conventions.',
    }),
    type: Type.Union(
      [
        Type.Literal('app'),
        Type.Literal('datasource'),
        Type.Literal('panel'),
        Type.Literal('renderer'),
      ],
      { description: 'Plugin type.' },
    ),
    info: InfoSchema,
    name: Type.String({
      description: 'Human-readable name of the plugin that is shown to the user in the UI.',
    }),
    dependencies: DependenciesSchema,
    $schema: Type.Optional(
      Type.String({
        description:
          'Schema definition for the plugin.json file. Used primarily for schema validation.',
      }),
    ),
    alerting: Type.Optional(
      Type.Boolean({
        description:
          'For data source plugins, if the plugin supports alerting. Requires `backend` to be set to `true`.',
      }),
    ),
    annotations: Type.Optional(
      Type.Boolean({
        description: 'For data source plugins, if the plugin supports annotation queries.',
      }),
    ),
    autoEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Set to true for app plugins that should be enabled and pinned to the navigation bar in all orgs.',
      }),
    ),
    backend: Type.Optional(Type.Boolean({ description: 'If the plugin has a backend component.' })),
    buildMode: Type.Optional(
      Type.String({
        description:
          'The build mode of the plugin. This field is set automatically at build time, so it should not be provided manually.',
      }),
    ),
    builtIn: Type.Optional(
      Type.Boolean({
        description:
          "[internal only] Indicates whether the plugin is developed and shipped as part of Grafana. Also known as a 'core plugin'.",
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'Plugin category used on the Add new connection page. Can be one from the list: "tsdb", "logging", "cloud", "tracing", "profiling", "sql", "enterprise", "iot", "other", empty string or custom string',
      }),
    ),
    docsPath: Type.Optional(
      Type.String({ description: 'Path to the directory containing plugin documentation.' }),
    ),
    enterpriseFeatures: Type.Optional(EnterpriseFeaturesSchema),
    executable: Type.Optional(
      Type.String({
        description:
          'The first part of the file name of the backend component executable. There can be multiple executables built for different operating system and architecture. Grafana will check for executables named `<executable>_<$GOOS>_<lower case $GOARCH><.exe for Windows>`, e.g. `plugin_linux_amd64`. Combination of $GOOS and $GOARCH can be found here: https://golang.org/doc/install/source#environment.',
      }),
    ),
    hideFromList: Type.Optional(
      Type.Boolean({
        description:
          "[internal only] Excludes the plugin from listings in Grafana's UI. Only allowed for `builtIn` plugins.",
      }),
    ),
    includes: Type.Optional(
      Type.Array(IncludesInnerSchema, { description: 'Resources to include in plugin.' }),
    ),
    logs: Type.Optional(
      Type.Boolean({
        description:
          'For data source plugins, if the plugin supports logs. It may be used to filter logs only features.',
      }),
    ),
    metrics: Type.Optional(
      Type.Boolean({
        description:
          'For data source plugins, if the plugin supports metric queries. Used to enable the plugin in the panel editor.',
      }),
    ),
    mixed: Type.Optional(
      Type.Boolean({
        description:
          "[internal only] For data source plugins, marks the plugin as a 'mixed' data source — one whose queries each carry their own `datasource` reference and are delegated to other data sources. When `true`, Grafana preserves the per-query `datasource` field instead of overwriting it with the plugin's own ref. Used by the built-in `-- Mixed --` data source. Setting this on a regular data source plugin will break query routing.",
      }),
    ),
    multiValueFilterOperators: Type.Optional(
      Type.Boolean({
        description:
          'For data source plugins, if the plugin supports multi value operators in filters.',
      }),
    ),
    pascalName: Type.Optional(
      Type.String({
        description:
          '[internal only] The PascalCase name for the plugin. Used for creating machine-friendly identifiers, typically in code generation. If not provided, defaults to name, but title-cased and sanitized (only alphabetical characters allowed).',
      }),
    ),
    preload: Type.Optional(
      Type.Boolean({
        description:
          'Initialize plugin on startup. By default, the plugin initializes on first use, but when preload is set to true the plugin loads when the Grafana web app loads the first time. Only applicable to app plugins. When setting to `true`, implement [frontend code splitting](https://grafana.com/developers/plugin-tools/get-started/best-practices#app-plugins) to minimise performance implications.',
      }),
    ),
    suggestions: Type.Optional(
      Type.Boolean({
        description:
          "For panel plugins. If set to true, the plugin's suggestions supplier will be invoked and any suggestions returned will be included in the Suggestions pane in the Panel Editor.",
      }),
    ),
    queryOptions: Type.Optional(QueryOptionsSchema),
    routes: Type.Optional(
      Type.Array(RoutesInnerSchema, {
        description:
          'For data source plugins. Proxy routes used for plugin authentication and adding headers to HTTP requests made by the plugin. For more information, refer to [Authentication for data source plugins](https://grafana.com/developers/plugin-tools/how-to-guides/data-source-plugins/add-authentication-for-data-source-plugins).',
      }),
    ),
    skipDataQuery: Type.Optional(
      Type.Boolean({ description: 'For panel plugins. Hides the query editor.' }),
    ),
    skipDefaultQuery: Type.Optional(
      Type.Boolean({
        description:
          'Alpha. For panel plugins, suppress the automatic starter query while allowing users to add queries explicitly. If both skipDataQuery and skipDefaultQuery are true, skipDataQuery takes precedence.',
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('alpha'),
          Type.Literal('beta'),
          Type.Literal('deprecated'),
          Type.Literal('stable'),
        ],
        { description: 'Describes plugins life cycle status' },
      ),
    ),
    streaming: Type.Optional(
      Type.Boolean({
        description:
          'For data source plugins, if the plugin supports streaming. Used in Explore to start live streaming.',
      }),
    ),
    tracing: Type.Optional(
      Type.Boolean({
        description:
          'For data source plugins, if the plugin supports tracing. Used for example to link logs (e.g. Loki logs) with tracing plugins.',
      }),
    ),
    iam: Type.Optional(IamSchema),
    roles: Type.Optional(
      Type.Array(RolesInnerSchema, {
        description:
          'List of RBAC roles defined by the plugin and their default assignments to basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`). Requires Grafana version 9.4.0 or later.',
      }),
    ),
    extensions: Type.Optional(Extensions1Schema),
    languages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The list of languages supported by the plugin. Each entry should be a locale identifier in the format `language-COUNTRY`, for example `en-US`, `es-ES`, or `de-DE`.',
      }),
    ),
  },
  {
    ref: 'json',
    description:
      'The `plugin.json` file is required for all plugins. When Grafana starts, it scans the plugin folders and mounts every folder that contains a `plugin.json` file unless the folder contains a subfolder named `dist`. In that case, Grafana mounts the `dist` folder instead.',
    examples: [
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
  },
)

export type Json = Static<typeof JsonSchema>

export const ManagedSchema = Type.Object(
  { enabled: Type.Boolean(), strategy: Type.Optional(Type.String()) },
  { ref: 'managed', examples: [{ strategy: 'strategy', enabled: true }] },
)

export type Managed = Static<typeof ManagedSchema>

export const FormattedApiPluginSchema = Type.Object(
  {
    status: Type.String(),
    id: Type.Number(),
    typeId: Type.Number(),
    typeName: Type.String(),
    typeCode: Type.String(),
    slug: Type.String(),
    name: Type.String(),
    description: Type.String(),
    version: Type.String(),
    versionStatus: Type.String(),
    versionSignatureType: Type.String(),
    versionDistributionType: Type.String(),
    versionSignedByOrg: Type.String(),
    versionSignedByOrgName: Type.String(),
    userId: Type.Number(),
    orgId: Type.Number(),
    orgName: Type.String(),
    orgSlug: Type.String(),
    orgUrl: Type.String(),
    url: Type.String(),
    createdAt: Type.String(),
    updatedAt: Type.String(),
    releaseCountLastYear: Type.Optional(Type.Number()),
    activeInstances: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    downloads: Type.Number(),
    verified: Type.Boolean(),
    featured: Type.Number(),
    internal: Type.Boolean(),
    downloadSlug: Type.String(),
    popularity: Type.Number(),
    datasourceQueryCount: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
    signatureType: Type.String(),
    packages: Type.Object({}),
    links: Type.Array(LinksInnerSchema),
    angularDetected: Type.Boolean(),
    licenseUrl: Type.Optional(Type.String()),
    documentationUrl: Type.Optional(Type.String()),
    json: Type.Optional(JsonSchema),
    category: Type.Optional(Type.String()),
    managed: Type.Optional(ManagedSchema),
    hasDocumentation: Type.Optional(Type.Boolean()),
    prices: Type.Optional(Type.Object({})),
  },
  {
    ref: 'FormattedApiPlugin',
    examples: [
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
  },
)

export type FormattedApiPlugin = Static<typeof FormattedApiPluginSchema>

export const FormattedApiStackRegionAnyOfSchema = Type.Object(
  {
    id: Type.Number(),
    status: Type.String(),
    visibility: Type.String(),
    slug: Type.String(),
    name: Type.String(),
    publicName: Type.String(),
    description: Type.String(),
    provider: Type.Union([
      Type.Literal('aws'),
      Type.Literal('azure'),
      Type.Literal('fedramp-palantir'),
      Type.Literal('gcp'),
      Type.Literal('metal'),
    ]),
    createdAt: Type.String(),
    updatedAt: Type.Union([Type.String(), Type.Null()]),
    sortOrder: Type.Number(),
  },
  {
    ref: 'FormattedApiStackRegion_anyOf',
    examples: [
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
  },
)

export type FormattedApiStackRegionAnyOf = Static<typeof FormattedApiStackRegionAnyOfSchema>

export const PdcPrivateConnectivityInfoAnyOfSchema = Type.Union([
  Type.Object(
    {
      privateDNS: Type.String(),
      serviceName: Type.String(),
      regions: Type.Optional(Type.Array(Type.String())),
      endpointName: Type.Optional(Type.String()),
      serviceId: Type.Optional(Type.String()),
      availabilityZones: Type.Optional(Type.Array(Type.String())),
      availabilityZoneIds: Type.Optional(Type.Array(Type.String())),
    },
    { ref: 'pdcPrivateConnectivityInfo_anyOf' },
  ),
  Type.Null(),
])

export type PdcPrivateConnectivityInfoAnyOf = Static<typeof PdcPrivateConnectivityInfoAnyOfSchema>

export const PdcPrivateConnectivityInfoAnyOf1Schema = Type.Union([
  Type.Object(
    {
      serviceAttachment: Type.String(),
      domainNames: Type.Array(Type.String()),
      endpointName: Type.String(),
    },
    { ref: 'pdcPrivateConnectivityInfo_anyOf_1' },
  ),
  Type.Null(),
])

export type PdcPrivateConnectivityInfoAnyOf1 = Static<typeof PdcPrivateConnectivityInfoAnyOf1Schema>

export const PdcPrivateConnectivityInfoAnyOf2Schema = Type.Union([
  Type.Object(
    { alias: Type.String(), endpointName: Type.Optional(Type.String()) },
    { ref: 'pdcPrivateConnectivityInfo_anyOf_2' },
  ),
  Type.Null(),
])

export type PdcPrivateConnectivityInfoAnyOf2 = Static<typeof PdcPrivateConnectivityInfoAnyOf2Schema>

export const ApiAnyOfSchema = Type.Object(
  {
    privateDNS: Type.String(),
    serviceName: Type.String(),
    regions: Type.Optional(Type.Array(Type.String())),
    endpointName: Type.Optional(Type.String()),
    serviceId: Type.Optional(Type.String()),
    availabilityZones: Type.Optional(Type.Array(Type.String())),
    availabilityZoneIds: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'api_anyOf' },
)

export type ApiAnyOf = Static<typeof ApiAnyOfSchema>

export const ApiAnyOf1Schema = Type.Object(
  {
    serviceAttachment: Type.String(),
    domainNames: Type.Array(Type.String()),
    endpointName: Type.String(),
  },
  { ref: 'api_anyOf_1' },
)

export type ApiAnyOf1 = Static<typeof ApiAnyOf1Schema>

export const ApiAnyOf2Schema = Type.Object(
  { alias: Type.String(), endpointName: Type.Optional(Type.String()) },
  { ref: 'api_anyOf_2' },
)

export type ApiAnyOf2 = Static<typeof ApiAnyOf2Schema>

export const ApiSchema = Type.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema], {
  ref: 'api',
})

export type Api = Static<typeof ApiSchema>

export const GatewaySchema = Type.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema], {
  ref: 'gateway',
})

export type Gateway = Static<typeof GatewaySchema>

export const PdcPrivateConnectivityInfoAnyOf3Schema = Type.Union([
  Type.Object(
    { api: ApiSchema, gateway: GatewaySchema },
    { ref: 'pdcPrivateConnectivityInfo_anyOf_3' },
  ),
  Type.Null(),
])

export type PdcPrivateConnectivityInfoAnyOf3 = Static<typeof PdcPrivateConnectivityInfoAnyOf3Schema>

export const MimirSchema = Type.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema], {
  ref: 'mimir',
})

export type Mimir = Static<typeof MimirSchema>

export const GraphiteSchema = Type.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema], {
  ref: 'graphite',
})

export type Graphite = Static<typeof GraphiteSchema>

export const OtlpSchema = Type.Union(
  [
    PdcPrivateConnectivityInfoAnyOfSchema,
    PdcPrivateConnectivityInfoAnyOf1Schema,
    PdcPrivateConnectivityInfoAnyOf2Schema,
  ],
  { ref: 'otlp' },
)

export type Otlp = Static<typeof OtlpSchema>

export const PdcPrivateConnectivityInfoAnyOf4Schema = Type.Union([
  Type.Object(
    {
      mimir: MimirSchema,
      graphite: Type.Optional(GraphiteSchema),
      otlp: Type.Optional(OtlpSchema),
    },
    { ref: 'pdcPrivateConnectivityInfo_anyOf_4' },
  ),
  Type.Null(),
])

export type PdcPrivateConnectivityInfoAnyOf4 = Static<typeof PdcPrivateConnectivityInfoAnyOf4Schema>

export const PdcPrivateConnectivityInfoSchema = Type.Union(
  [
    PdcPrivateConnectivityInfoAnyOfSchema,
    PdcPrivateConnectivityInfoAnyOf1Schema,
    PdcPrivateConnectivityInfoAnyOf2Schema,
    PdcPrivateConnectivityInfoAnyOf3Schema,
    PdcPrivateConnectivityInfoAnyOf4Schema,
  ],
  { ref: 'pdcPrivateConnectivityInfo' },
)

export type PdcPrivateConnectivityInfo = Static<typeof PdcPrivateConnectivityInfoSchema>

export const OtlpPrivateConnectivityInfoSchema = Type.Union(
  [
    PdcPrivateConnectivityInfoAnyOfSchema,
    PdcPrivateConnectivityInfoAnyOf1Schema,
    PdcPrivateConnectivityInfoAnyOf2Schema,
    PdcPrivateConnectivityInfoAnyOf3Schema,
    PdcPrivateConnectivityInfoAnyOf4Schema,
  ],
  { ref: 'otlpPrivateConnectivityInfo' },
)

export type OtlpPrivateConnectivityInfo = Static<typeof OtlpPrivateConnectivityInfoSchema>

export const FormattedApiStackRegionAnyOf1Schema = Type.Object(
  {
    stackStateServiceUrl: Type.String(),
    syntheticMonitoringApiUrl: Type.String(),
    insightsApiUrl: Type.String(),
    integrationsApiUrl: Type.String(),
    hostedExportersApiUrl: Type.String(),
    machineLearningApiUrl: Type.String(),
    llmGatewayUrl: Type.String(),
    assistantUrl: Type.String(),
    sigilUrl: Type.String(),
    agentO11YUrl: Type.String(),
    workflowEngineUrl: Type.String(),
    mobileGatewayUrl: Type.String(),
    slackServiceUrl: Type.String(),
    sensitiveDataUrl: Type.String(),
    incidentApiUrl: Type.String(),
    oncallApiUrl: Type.String(),
    faroEndpointUrl: Type.String(),
    pdcClusterSlug: Type.String(),
    pdcHostname: Type.String(),
    pdcPrivateConnectivityInfo: PdcPrivateConnectivityInfoSchema,
    otlpHttpUrl: Type.Union([Type.String(), Type.Null()]),
    otlpPrivateConnectivityInfo: OtlpPrivateConnectivityInfoSchema,
    authApiUrl: Type.String(),
    authApiTokenSet: Type.Boolean(),
    hgClusterId: Type.Number(),
    hgClusterSlug: Type.String(),
    hgClusterName: Type.String(),
    hgClusterUrl: Type.String(),
    hmPromClusterId: Type.Number(),
    hmPromClusterSlug: Type.String(),
    hmPromClusterName: Type.String(),
    hmPromClusterUrl: Type.String(),
    hmGraphiteClusterId: Type.Number(),
    hmGraphiteClusterSlug: Type.String(),
    hmGraphiteClusterName: Type.String(),
    hmGraphiteClusterUrl: Type.String(),
    hlClusterId: Type.Number(),
    hlClusterSlug: Type.String(),
    hlClusterName: Type.String(),
    hlClusterUrl: Type.String(),
    amClusterId: Type.Number(),
    amClusterSlug: Type.String(),
    amClusterName: Type.String(),
    amClusterUrl: Type.String(),
    htClusterId: Type.Number(),
    htClusterSlug: Type.String(),
    htClusterName: Type.String(),
    htClusterUrl: Type.String(),
    hpClusterId: Type.Number(),
    hpClusterSlug: Type.String(),
    hpClusterName: Type.String(),
    hpClusterUrl: Type.String(),
    agmClusterId: Type.Number(),
    agmClusterSlug: Type.String(),
    agmClusterName: Type.String(),
    agmClusterUrl: Type.String(),
    assertsGraphClusterId: Type.Number(),
    assertsGraphClusterSlug: Type.String(),
    assertsGraphClusterName: Type.String(),
    assertsGraphClusterApiUrl: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    providerRegion: Type.String(),
    isStub: Type.Boolean(),
    geoLocation: Type.Optional(Type.Array(Type.Number())),
    countryCode: Type.Optional(Type.String()),
    complete: Type.Boolean(),
    readyForStacks: Type.Boolean(),
    labels: Type.Optional(Type.Object({})),
    id: Type.Number(),
    status: Type.String(),
    visibility: Type.String(),
    slug: Type.String(),
    name: Type.String(),
    publicName: Type.String(),
    description: Type.String(),
    provider: Type.Union([
      Type.Literal('aws'),
      Type.Literal('azure'),
      Type.Literal('fedramp-palantir'),
      Type.Literal('gcp'),
      Type.Literal('metal'),
    ]),
    createdAt: Type.String(),
    updatedAt: Type.Union([Type.String(), Type.Null()]),
    sortOrder: Type.Number(),
  },
  { ref: 'FormattedApiStackRegion_anyOf_1' },
)

export type FormattedApiStackRegionAnyOf1 = Static<typeof FormattedApiStackRegionAnyOf1Schema>

export const FormattedApiStackRegionSchema = Type.Union(
  [FormattedApiStackRegionAnyOfSchema, FormattedApiStackRegionAnyOf1Schema],
  { ref: 'FormattedApiStackRegion' },
)

export type FormattedApiStackRegion = Static<typeof FormattedApiStackRegionSchema>

export const FormattedOrgMembershipMarketplaceSubscriptionSchema = Type.Union([
  Type.Object(
    {
      provider: Type.Union([Type.Literal('aws'), Type.Literal('azure'), Type.Literal('gcp')]),
      isLegacy: Type.Boolean(),
    },
    {
      ref: 'FormattedOrgMembership_marketplaceSubscription',
      examples: [{ isLegacy: true, provider: 'aws' }],
    },
  ),
  Type.Null(),
])

export type FormattedOrgMembershipMarketplaceSubscription = Static<
  typeof FormattedOrgMembershipMarketplaceSubscriptionSchema
>

export const FormattedOrgMembershipGrafanaStaffAccessSchema = Type.Union([
  Type.Object(
    {
      accessExpiresAt: Type.String({ format: 'date-time' }),
      ticketId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
      publicReason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    },
    {
      ref: 'FormattedOrgMembership_grafanaStaffAccess',
      examples: [
        {
          publicReason: 'publicReason',
          accessExpiresAt: '2000-01-23T04:56:07.000+00:00',
          ticketId: 'ticketId',
        },
      ],
    },
  ),
  Type.Null(),
])

export type FormattedOrgMembershipGrafanaStaffAccess = Static<
  typeof FormattedOrgMembershipGrafanaStaffAccessSchema
>

export const FormattedOrgMembershipSchema = Type.Object(
  {
    id: Type.Integer(),
    orgId: Type.Integer(),
    userId: Type.Integer(),
    status: Type.Number(),
    createdAt: Type.String(),
    updatedAt: Type.Union([Type.String(), Type.Null()]),
    defaultOrg: Type.Number(),
    role: Type.Union([
      Type.Literal('Admin'),
      Type.Literal('Editor'),
      Type.Literal('None'),
      Type.Literal('SSO Access'),
      Type.Literal('Viewer'),
    ]),
    privacy: Type.Number(),
    billing: Type.Number(),
    security: Type.Number(),
    createdBy: Type.String(),
    updatedBy: Type.String(),
    orgName: Type.String(),
    orgSlug: Type.String(),
    orgUrl: Type.String(),
    grafanaCloud: Type.Union([
      Type.Literal(0),
      Type.Literal(1),
      Type.Literal(11),
      Type.Literal(2),
      Type.Literal(31),
      Type.Literal(4),
      Type.Literal(41),
      Type.Literal(6),
      Type.Literal(9),
    ]),
    resellerId: Type.Union([Type.Number(), Type.Null()]),
    contractTypeId: Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)]),
    allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
    hlUsage: Type.Number(),
    hmCurrentGraphiteUsage: Type.Number(),
    hmCurrentPrometheusUsage: Type.Number(),
    hgDatasourceCnts: Type.String(),
    userFirstName: Type.String(),
    userLastName: Type.String(),
    userUsername: Type.String(),
    userStatus: Type.Optional(
      Type.Union([
        Type.Literal('active'),
        Type.Literal('deleted'),
        Type.Literal('pending'),
        Type.Literal('unknown'),
      ]),
    ),
    userEmail: Type.String(),
    userName: Type.String(),
    subscriptions: SubscriptionsSchema,
    marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
    mfaEnabled: Type.Optional(Type.Boolean()),
    extraPermissions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('accesspolicies:write'),
          Type.Literal('orgs:read'),
          Type.Literal('support-ticket-comments:write'),
          Type.Literal('support-tickets:read'),
          Type.Literal('support-tickets:write'),
        ]),
      ),
    ),
    grafanaStaffAccess: Type.Optional(FormattedOrgMembershipGrafanaStaffAccessSchema),
  },
  {
    ref: 'FormattedOrgMembership',
    examples: [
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
  },
)

export type FormattedOrgMembership = Static<typeof FormattedOrgMembershipSchema>

export const MarketplaceLicenseRenewalResponseSchema = Type.Object(
  { token: Type.String() },
  { ref: 'MarketplaceLicenseRenewalResponse', examples: [{ token: 'token' }] },
)

export type MarketplaceLicenseRenewalResponse = Static<
  typeof MarketplaceLicenseRenewalResponseSchema
>

export const ItemsInnerSchema = Type.Object(
  { month: Type.Number(), year: Type.Number() },
  { ref: 'items_inner', examples: [{ month: 0.8008281904610115, year: 6.027456183070403 }] },
)

export type ItemsInner = Static<typeof ItemsInnerSchema>

export const OrgBilledUsageHistorySchema = Type.Object(
  {
    $schema: Type.Optional(
      Type.String({ description: 'A URL to the JSON Schema for this object.' }),
    ),
    items: Type.Array(ItemsInnerSchema),
  },
  {
    ref: 'OrgBilledUsageHistory',
    examples: [
      {
        $schema: '$schema',
        items: [
          { month: 0.8008281904610115, year: 6.027456183070403 },
          { month: 0.8008281904610115, year: 6.027456183070403 },
        ],
      },
    ],
  },
)

export type OrgBilledUsageHistory = Static<typeof OrgBilledUsageHistorySchema>

export const ItemsInner1Schema = Type.Object(
  {
    id: Type.Integer(),
    orgId: Type.Integer(),
    userId: Type.Integer(),
    status: Type.Number(),
    createdAt: Type.String(),
    updatedAt: Type.Union([Type.String(), Type.Null()]),
    defaultOrg: Type.Number(),
    role: Type.Union([
      Type.Literal('Admin'),
      Type.Literal('Editor'),
      Type.Literal('None'),
      Type.Literal('SSO Access'),
      Type.Literal('Viewer'),
    ]),
    privacy: Type.Number(),
    billing: Type.Number(),
    security: Type.Number(),
    createdBy: Type.String(),
    updatedBy: Type.String(),
    orgName: Type.String(),
    orgSlug: Type.String(),
    orgUrl: Type.String(),
    grafanaCloud: Type.Union([
      Type.Literal(0),
      Type.Literal(1),
      Type.Literal(11),
      Type.Literal(2),
      Type.Literal(31),
      Type.Literal(4),
      Type.Literal(41),
      Type.Literal(6),
      Type.Literal(9),
    ]),
    resellerId: Type.Union([Type.Number(), Type.Null()]),
    contractTypeId: Type.Union([Type.Literal(0), Type.Literal(1), Type.Literal(2)]),
    allowGCloudTrial: Type.Boolean(),
    hlUsage: Type.Number(),
    hmCurrentGraphiteUsage: Type.Number(),
    hmCurrentPrometheusUsage: Type.Number(),
    hgDatasourceCnts: Type.String(),
    userFirstName: Type.String(),
    userLastName: Type.String(),
    userUsername: Type.String(),
    userStatus: Type.Optional(
      Type.Union([
        Type.Literal('active'),
        Type.Literal('deleted'),
        Type.Literal('pending'),
        Type.Literal('unknown'),
      ]),
    ),
    userEmail: Type.String(),
    userName: Type.String(),
    subscriptions: SubscriptionsSchema,
    marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
    mfaEnabled: Type.Optional(Type.Boolean()),
    extraPermissions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('accesspolicies:write'),
          Type.Literal('orgs:read'),
          Type.Literal('support-ticket-comments:write'),
          Type.Literal('support-tickets:read'),
          Type.Literal('support-tickets:write'),
        ]),
      ),
    ),
    grafanaStaffAccess: Type.Optional(FormattedOrgMembershipGrafanaStaffAccessSchema),
  },
  {
    ref: 'items_inner_1',
    examples: [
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
  },
)

export type ItemsInner1 = Static<typeof ItemsInner1Schema>

export const OrgMemberListResponseSchema = Type.Object(
  {
    total: Type.Optional(Type.Number()),
    pages: Type.Optional(Type.Number()),
    page: Type.Optional(Type.Number()),
    perPage: Type.Optional(Type.Number()),
    totalCount: Type.Optional(Type.Number()),
    orderBy: Type.Optional(Type.String()),
    direction: Type.Optional(Type.String()),
    cursor: Type.Optional(Type.Number()),
    nextCursor: Type.Optional(Type.Number()),
    items: Type.Array(ItemsInner1Schema),
    links: Type.Array(LinksInnerSchema),
  },
  {
    ref: 'OrgMemberListResponse',
    examples: [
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
  },
)

export type OrgMemberListResponse = Static<typeof OrgMemberListResponseSchema>

export const StackRegionV1Schema = Type.Object(
  {
    description: Type.Union([Type.String(), Type.Null()]),
    id: Type.Integer({ description: 'id of the region' }),
    name: Type.String(),
    provider: Type.String(),
    publicName: Type.Union([Type.String(), Type.Null()]),
    slug: Type.String({ description: 'slug of the region' }),
    visibility: Type.Union([
      Type.Literal('public'),
      Type.Literal('private'),
      Type.Literal('customer-restricted'),
    ]),
  },
  { ref: 'StackRegionV1', additionalProperties: false },
)

export type StackRegionV1 = Static<typeof StackRegionV1Schema>

export const APIListResponseStackRegionV1Schema = Type.Object(
  { items: Type.Union([Type.Array(StackRegionV1Schema), Type.Null()]) },
  { ref: 'APIListResponseStackRegionV1', additionalProperties: false },
)

export type APIListResponseStackRegionV1 = Static<typeof APIListResponseStackRegionV1Schema>

export const BasicPrivateConnectivityInfoSchema = Type.Object(
  {
    alias: Type.Optional(Type.String()),
    availabilityZoneIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    availabilityZones: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    domainNames: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    endpointName: Type.Optional(Type.String()),
    privateDNS: Type.Optional(Type.String()),
    regions: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
    serviceAttachment: Type.Optional(Type.String()),
    serviceName: Type.Optional(Type.String()),
  },
  {
    ref: 'BasicPrivateConnectivityInfo',
    additionalProperties: false,
    examples: [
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
  },
)

export type BasicPrivateConnectivityInfo = Static<typeof BasicPrivateConnectivityInfoSchema>

export const CreateServiceAccountBodyIsDisabledSchema = Type.Union(
  [Type.Boolean(), Type.Integer(), Type.String()],
  {
    ref: 'CreateServiceAccountBody_isDisabled',
    description: 'whether the service account is disabled',
  },
)

export type CreateServiceAccountBodyIsDisabled = Static<
  typeof CreateServiceAccountBodyIsDisabledSchema
>

export const CreateServiceAccountBodySchema = Type.Object(
  {
    isDisabled: Type.Optional(CreateServiceAccountBodyIsDisabledSchema),
    name: Type.String({ description: 'service account name' }),
    role: Type.String({ description: "the service account's role" }),
  },
  {
    ref: 'CreateServiceAccountBody',
    additionalProperties: false,
    examples: [{ role: 'role', name: 'name', isDisabled: true }],
  },
)

export type CreateServiceAccountBody = Static<typeof CreateServiceAccountBodySchema>

export const CreateServiceAccountTokenBodySchema = Type.Object(
  {
    name: Type.String({ description: 'service account token name' }),
    secondsToLive: Type.Optional(
      Type.Integer({ description: 'seconds until expiry; omit for no expiry' }),
    ),
  },
  {
    ref: 'CreateServiceAccountTokenBody',
    additionalProperties: false,
    examples: [{ name: 'name', secondsToLive: 0 }],
  },
)

export type CreateServiceAccountTokenBody = Static<typeof CreateServiceAccountTokenBodySchema>

export const ErrorPayloadSchema = Type.Object(
  {
    code: Type.String(),
    message: Type.String(),
    requestId: Type.String(),
    statusCode: Type.Integer(),
  },
  {
    ref: 'ErrorPayload',
    additionalProperties: false,
    examples: [{ code: 'code', requestId: 'requestId', message: 'message', statusCode: 6 }],
  },
)

export type ErrorPayload = Static<typeof ErrorPayloadSchema>

export const StackConnectionAppPlatformV1Schema = Type.Object(
  { caData: Type.Optional(Type.String()), url: Type.String() },
  {
    ref: 'StackConnectionAppPlatformV1',
    additionalProperties: false,
    examples: [{ url: 'url', caData: 'caData' }],
  },
)

export type StackConnectionAppPlatformV1 = Static<typeof StackConnectionAppPlatformV1Schema>

export const StackConnectionPdcV1Schema = Type.Object(
  { api: BasicPrivateConnectivityInfoSchema, gateway: BasicPrivateConnectivityInfoSchema },
  {
    ref: 'StackConnectionPdcV1',
    additionalProperties: false,
    examples: [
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
  },
)

export type StackConnectionPdcV1 = Static<typeof StackConnectionPdcV1Schema>

export const InstanceConnectionTenantSchema = Type.Object(
  {
    allowlistUrl: Type.Optional(Type.String({ description: 'Allowlist API endpoint' })),
    id: Type.Integer({ description: 'tenant id' }),
    info: Type.Optional(BasicPrivateConnectivityInfoSchema),
    ipAllowListCNAME: Type.Union([
      Type.String({ description: 'IP allow list CNAME' }),
      Type.Null(),
    ]),
    type: Type.String({ description: 'tenant type' }),
  },
  {
    ref: 'InstanceConnectionTenant',
    additionalProperties: false,
    examples: [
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
  },
)

export type InstanceConnectionTenant = Static<typeof InstanceConnectionTenantSchema>

export const FormattedApiInstancePrivateConnectivityInfoSchema = Type.Object(
  {
    otlp: Type.Optional(BasicPrivateConnectivityInfoSchema),
    pdc: Type.Optional(StackConnectionPdcV1Schema),
    tenants: Type.Union([Type.Array(InstanceConnectionTenantSchema), Type.Null()]),
  },
  {
    ref: 'FormattedApiInstancePrivateConnectivityInfo',
    additionalProperties: false,
    examples: [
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
  },
)

export type FormattedApiInstancePrivateConnectivityInfo = Static<
  typeof FormattedApiInstancePrivateConnectivityInfoSchema
>

export const FormattedApiInstanceConnectionsSchema = Type.Object(
  {
    appPlatform: Type.Optional(StackConnectionAppPlatformV1Schema),
    influxUrl: Type.Optional(Type.String()),
    oncallApiUrl: Type.Optional(Type.String()),
    otlpHttpUrl: Type.Union([Type.String(), Type.Null()]),
    otlpMultiAZ: Type.Boolean(),
    privateConnectivityInfo: FormattedApiInstancePrivateConnectivityInfoSchema,
    syntheticMonitoringApiUrl: Type.Optional(Type.String()),
  },
  {
    ref: 'FormattedApiInstanceConnections',
    additionalProperties: false,
    examples: [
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
  },
)

export type FormattedApiInstanceConnections = Static<typeof FormattedApiInstanceConnectionsSchema>

export const InstanceUserSchema = Type.Object(
  {
    createdAt: Type.String({ description: 'when the user was created' }),
    email: Type.String({ description: 'email of the user' }),
    id: Type.Integer({ description: 'id of the user' }),
    isServiceAccount: Type.Boolean({ description: 'whether the user is a service account' }),
    lastSeenAt: Type.Union([
      Type.String({ description: 'when the user was last seen, null if never' }),
      Type.Null(),
    ]),
    login: Type.String({ description: 'login/username of the user' }),
    name: Type.String({ description: 'full name of the user' }),
    role: Type.String({ description: 'role of the user on the instance' }),
    updatedAt: Type.String({ description: 'when the user was last updated' }),
  },
  {
    ref: 'InstanceUser',
    additionalProperties: false,
    examples: [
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
)

export type InstanceUser = Static<typeof InstanceUserSchema>

export const InstanceUsersResponseSchema = Type.Object(
  {
    items: Type.Union([
      Type.Array(InstanceUserSchema, { description: "the instance's users" }),
      Type.Null(),
    ]),
  },
  {
    ref: 'InstanceUsersResponse',
    additionalProperties: false,
    examples: [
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
  },
)

export type InstanceUsersResponse = Static<typeof InstanceUsersResponseSchema>

export const NewApiKeyResultSchema = Type.Object(
  {
    id: Type.Integer({ description: 'service account token id' }),
    key: Type.String({ description: 'the generated service account token secret' }),
    name: Type.String({ description: 'service account token name' }),
  },
  {
    ref: 'NewApiKeyResult',
    additionalProperties: false,
    examples: [{ name: 'name', id: 0, key: 'key' }],
  },
)

export type NewApiKeyResult = Static<typeof NewApiKeyResultSchema>

export const StackV1Schema = Type.Object(
  {
    deleteProtection: Type.Boolean({ description: 'protection active or not for the stack' }),
    description: Type.Union([
      Type.String({ description: 'description of the stack' }),
      Type.Null(),
    ]),
    id: Type.Integer({ description: 'id of the stack' }),
    labels: Type.Record(Type.String(), Type.String(), {
      description: 'labels to add to the stack',
    }),
    name: Type.String({ description: 'of the stack' }),
    orgId: Type.Integer({ description: 'id of the org' }),
    orgSlug: Type.String({ description: 'org owning the stack' }),
    region: Type.String({ description: 'region of the stack' }),
    slug: Type.String({ description: 'slug of the stack' }),
    url: Type.String({ description: 'url for the stack' }),
  },
  {
    ref: 'StackV1',
    additionalProperties: false,
    examples: [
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
)

export type StackV1 = Static<typeof StackV1Schema>

export const PaginatedResponseStackV1Schema = Type.Object(
  {
    items: Type.Union([
      Type.Array(StackV1Schema, { description: 'items requested for the current page' }),
      Type.Null(),
    ]),
    page: Type.Integer({ description: 'index of the current page (starting on 1)' }),
    pageSize: Type.Integer({ description: 'applied page size' }),
    pages: Type.Integer({ description: 'number of pages' }),
    total: Type.Integer({ description: 'total of amount of items matching the request' }),
  },
  {
    ref: 'PaginatedResponseStackV1',
    additionalProperties: false,
    examples: [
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
  },
)

export type PaginatedResponseStackV1 = Static<typeof PaginatedResponseStackV1Schema>

export const ServiceAccountDTOSchema = Type.Object(
  {
    accessControl: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), {
        description: 'resolved access control permissions',
      }),
    ),
    avatarUrl: Type.String({ description: "the service account's avatar url" }),
    id: Type.Integer({ description: 'service account id' }),
    isDisabled: Type.Boolean({ description: 'whether the service account is disabled' }),
    isExternal: Type.Optional(
      Type.Boolean({ description: 'whether the service account is externally managed' }),
    ),
    login: Type.String({ description: 'service account login' }),
    name: Type.String({ description: 'service account name' }),
    orgId: Type.Integer({ description: 'grafana org id the service account belongs to' }),
    role: Type.String({ description: "the service account's role" }),
    tokens: Type.Integer({ description: 'number of tokens on the service account' }),
    uid: Type.Optional(Type.String({ description: 'service account uid' })),
  },
  {
    ref: 'ServiceAccountDTO',
    additionalProperties: false,
    examples: [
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
  },
)

export type ServiceAccountDTO = Static<typeof ServiceAccountDTOSchema>

export const ServiceAccountProfileDTOSchema = Type.Object(
  {
    accessControl: Type.Optional(
      Type.Record(Type.String(), Type.Boolean(), {
        description: 'resolved access control permissions',
      }),
    ),
    avatarUrl: Type.String({ description: "the service account's avatar url" }),
    createdAt: Type.String({ description: 'when the service account was created (RFC3339)' }),
    id: Type.Integer({ description: 'service account id' }),
    isDisabled: Type.Boolean({ description: 'whether the service account is disabled' }),
    isExternal: Type.Optional(
      Type.Boolean({ description: 'whether the service account is externally managed' }),
    ),
    login: Type.String({ description: 'service account login' }),
    name: Type.String({ description: 'service account name' }),
    orgId: Type.Integer({ description: 'grafana org id the service account belongs to' }),
    requiredBy: Type.Optional(
      Type.String({ description: 'the external service requiring this service account' }),
    ),
    role: Type.String({ description: "the service account's role" }),
    teams: Type.Union([
      Type.Array(Type.String(), {
        description: 'names of the teams the service account belongs to',
      }),
      Type.Null(),
    ]),
    tokens: Type.Optional(Type.Integer({ description: 'number of tokens on the service account' })),
    uid: Type.Optional(Type.String({ description: 'service account uid' })),
    updatedAt: Type.String({ description: 'when the service account was last updated (RFC3339)' }),
  },
  {
    ref: 'ServiceAccountProfileDTO',
    additionalProperties: false,
    examples: [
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
  },
)

export type ServiceAccountProfileDTO = Static<typeof ServiceAccountProfileDTOSchema>

export const ServiceAccountSearchResponseSchema = Type.Object(
  {
    page: Type.Integer({ description: 'the current page number' }),
    perPage: Type.Integer({ description: 'the number of service accounts per page' }),
    serviceAccounts: Type.Array(ServiceAccountDTOSchema, {
      description: 'service accounts on this page',
    }),
    totalCount: Type.Integer({
      description: 'total number of service accounts matching the query',
    }),
  },
  {
    ref: 'ServiceAccountSearchResponse',
    additionalProperties: false,
    examples: [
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
  },
)

export type ServiceAccountSearchResponse = Static<typeof ServiceAccountSearchResponseSchema>

export const StackCheckReadinessV1Schema = Type.Object(
  {
    ready: Type.Boolean({ description: 'true if the stack can be used already, false otherwise' }),
  },
  { ref: 'StackCheckReadinessV1', additionalProperties: false, examples: [{ ready: true }] },
)

export type StackCheckReadinessV1 = Static<typeof StackCheckReadinessV1Schema>

export const StackCheckRequestV1Schema = Type.Object(
  {
    org: Type.Optional(Type.String({ description: 'org owning the stack' })),
    url: Type.String({ description: 'url for the stack' }),
  },
  {
    ref: 'StackCheckRequestV1',
    additionalProperties: false,
    examples: [{ org: 'org', url: 'url' }],
  },
)

export type StackCheckRequestV1 = Static<typeof StackCheckRequestV1Schema>

export const StackCheckV1Schema = Type.Object(
  {
    slug: Type.String({ description: 'slug of the stack' }),
    url: Type.String({ description: 'url for the stack' }),
  },
  { ref: 'StackCheckV1', additionalProperties: false, examples: [{ slug: 'slug', url: 'url' }] },
)

export type StackCheckV1 = Static<typeof StackCheckV1Schema>

export const StackConnectionOtlpV1Schema = Type.Object(
  {
    multiAZ: Type.Boolean({ description: 'whether OTLP is multi-AZ' }),
    privateConnectivityInfo: Type.Optional(BasicPrivateConnectivityInfoSchema),
    url: Type.Optional(Type.String({ description: 'OTLP HTTP endpoint URL' })),
  },
  {
    ref: 'StackConnectionOtlpV1',
    additionalProperties: false,
    examples: [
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
  },
)

export type StackConnectionOtlpV1 = Static<typeof StackConnectionOtlpV1Schema>

export const StackConnectionServicesV1Schema = Type.Object(
  {
    influxUrl: Type.Optional(Type.String()),
    oncallApiUrl: Type.Optional(Type.String()),
    syntheticMonitoringApiUrl: Type.Optional(Type.String()),
  },
  {
    ref: 'StackConnectionServicesV1',
    additionalProperties: false,
    examples: [
      {
        influxUrl: 'influxUrl',
        oncallApiUrl: 'oncallApiUrl',
        syntheticMonitoringApiUrl: 'syntheticMonitoringApiUrl',
      },
    ],
  },
)

export type StackConnectionServicesV1 = Static<typeof StackConnectionServicesV1Schema>

export const StackConnectionTenantV1Schema = Type.Object(
  {
    allowlistUrl: Type.Optional(Type.String({ description: 'Allowlist API endpoint' })),
    id: Type.Integer({ description: 'tenant id' }),
    privateConnectivityInfo: Type.Optional(BasicPrivateConnectivityInfoSchema),
    type: Type.String({ description: 'tenant type' }),
    url: Type.Optional(Type.String({ description: 'URL for the tenant' })),
  },
  {
    ref: 'StackConnectionTenantV1',
    additionalProperties: false,
    examples: [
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
  },
)

export type StackConnectionTenantV1 = Static<typeof StackConnectionTenantV1Schema>

export const StackConnectionsV1Schema = Type.Object(
  {
    appPlatform: Type.Optional(StackConnectionAppPlatformV1Schema),
    otlp: Type.Optional(StackConnectionOtlpV1Schema),
    pdc: Type.Optional(StackConnectionPdcV1Schema),
    services: Type.Optional(StackConnectionServicesV1Schema),
    tenants: Type.Union([Type.Array(StackConnectionTenantV1Schema), Type.Null()]),
  },
  {
    ref: 'StackConnectionsV1',
    additionalProperties: false,
    examples: [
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
  },
)

export type StackConnectionsV1 = Static<typeof StackConnectionsV1Schema>

export const StackCreateRequestV1Schema = Type.Object(
  {
    deleteProtection: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'protection active or not for the stack', default: true }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'description of the stack' }), Type.Null()]),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'labels to add to the stack' }),
    ),
    name: Type.String({ description: 'of the stack' }),
    org: Type.String({ description: 'org owning the stack' }),
    plugins: Type.Optional(
      Type.Union([
        Type.Array(Type.String(), { description: 'plugins to install to the stack' }),
        Type.Null(),
      ]),
    ),
    region: Type.String({ description: 'region of the stack' }),
    slug: Type.String({ description: 'slug of the stack' }),
    stackType: Type.Optional(Type.String({ description: 'type of the stack', default: 'cloud' })),
    url: Type.Optional(
      Type.Union([Type.String({ description: 'url for the stack' }), Type.Null()]),
    ),
  },
  {
    ref: 'StackCreateRequestV1',
    additionalProperties: false,
    examples: [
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
  },
)

export type StackCreateRequestV1 = Static<typeof StackCreateRequestV1Schema>

export const StackUpdateRequestV1Schema = Type.Object(
  {
    deleteProtection: Type.Optional(
      Type.Union([
        Type.Boolean({ description: 'protection active or not for the stack' }),
        Type.Null(),
      ]),
    ),
    description: Type.Optional(
      Type.Union([Type.String({ description: 'description of the stack' }), Type.Null()]),
    ),
    labels: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'labels to add to the stack' }),
    ),
    name: Type.Optional(Type.Union([Type.String({ description: 'of the stack' }), Type.Null()])),
    slug: Type.Optional(
      Type.Union([Type.String({ description: 'slug of the stack' }), Type.Null()]),
    ),
    url: Type.Optional(
      Type.Union([Type.String({ description: 'url for the stack' }), Type.Null()]),
    ),
  },
  {
    ref: 'StackUpdateRequestV1',
    additionalProperties: false,
    examples: [
      {
        deleteProtection: true,
        name: 'name',
        description: 'description',
        slug: 'slug',
        url: 'url',
        labels: { key: 'labels' },
      },
    ],
  },
)

export type StackUpdateRequestV1 = Static<typeof StackUpdateRequestV1Schema>

export const TokenDTOSchema = Type.Object(
  {
    created: Type.Union([
      Type.String({ format: 'date-time', description: 'when the token was created (RFC3339)' }),
      Type.Null(),
    ]),
    expiration: Type.Union([
      Type.String({ format: 'date-time', description: 'when the token expires (RFC3339)' }),
      Type.Null(),
    ]),
    hasExpired: Type.Boolean({ description: 'whether the token has expired' }),
    id: Type.Integer({ description: 'service account token id' }),
    isRevoked: Type.Union([
      Type.Boolean({ description: 'whether the token has been revoked' }),
      Type.Null(),
    ]),
    lastUsedAt: Type.Union([
      Type.String({ format: 'date-time', description: 'when the token was last used (RFC3339)' }),
      Type.Null(),
    ]),
    name: Type.String({ description: 'service account token name' }),
    secondsUntilExpiration: Type.Union([
      Type.Number({ description: 'seconds until the token expires' }),
      Type.Null(),
    ]),
  },
  {
    ref: 'TokenDTO',
    additionalProperties: false,
    examples: [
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
  },
)

export type TokenDTO = Static<typeof TokenDTOSchema>

export const FormattedApiApiKeyIdSchema = Type.Union([Type.String(), Type.Number()], {
  ref: 'FormattedApiApiKey_id',
})

export type FormattedApiApiKeyId = Static<typeof FormattedApiApiKeyIdSchema>

export const FormattedApiApiKeySchema = Type.Object(
  { id: Type.Optional(FormattedApiApiKeyIdSchema) },
  { ref: 'FormattedApiApiKey' },
)

export type FormattedApiApiKey = Static<typeof FormattedApiApiKeySchema>

export const FormattedApiApiKeyListResponseItemsInnerSchema = Type.Object(
  { id: Type.Optional(FormattedApiApiKeyIdSchema) },
  { ref: 'FormattedApiApiKeyListResponse_items_inner' },
)

export type FormattedApiApiKeyListResponseItemsInner = Static<
  typeof FormattedApiApiKeyListResponseItemsInnerSchema
>

export const FormattedApiApiKeyListResponseSchema = Type.Object(
  { items: Type.Optional(Type.Array(FormattedApiApiKeyListResponseItemsInnerSchema)) },
  { ref: 'FormattedApiApiKeyListResponse' },
)

export type FormattedApiApiKeyListResponse = Static<typeof FormattedApiApiKeyListResponseSchema>

export const GetInstances200ResponseSchema = Type.Object(
  {
    items: Type.Array(FormattedApiInstanceSchema),
    orderBy: Type.String(),
    direction: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
    total: Type.Number(),
    pages: Type.Number(),
    pageSize: Type.Number(),
    page: Type.Number(),
  },
  {
    ref: 'getInstances_200_response',
    examples: [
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
  },
)

export type GetInstances200Response = Static<typeof GetInstances200ResponseSchema>

export const PostInstancesRequestSchema = Type.Object(
  {
    adminUserInstance: Type.Optional(Type.Boolean()),
    agmCluster: Type.Optional(Type.String()),
    alerts: Type.Optional(Type.Boolean()),
    amCluster: Type.Optional(Type.String()),
    cluster: Type.Optional(Type.String()),
    deleteProtection: Type.Optional(Type.Boolean({ default: false })),
    description: Type.Optional(Type.String()),
    eventsCluster: Type.Optional(Type.String()),
    grafanaSqlCluster: Type.Optional(Type.String()),
    graphite: Type.Optional(Type.Boolean()),
    hlCluster: Type.Optional(Type.String()),
    hmGraphiteCluster: Type.Optional(Type.String()),
    hmPromCluster: Type.Optional(Type.String()),
    hosted: Type.Optional(Type.Boolean()),
    hpCluster: Type.Optional(Type.String()),
    htCluster: Type.Optional(Type.String()),
    issueLink: Type.Optional(Type.String()),
    k6OrgId: Type.Optional(Type.Integer()),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    logs: Type.Optional(Type.Boolean()),
    name: Type.String(),
    org: Type.Optional(Type.String()),
    plan: Type.Optional(
      Type.Union([
        Type.Literal('free'),
        Type.Literal('free-trial'),
        Type.Literal('gcloud'),
        Type.Literal('enterprise'),
        Type.Literal('advanced'),
        Type.Literal('payg'),
        Type.Literal('fedramp'),
        Type.Literal('trial'),
        Type.Literal('logsdemo'),
        Type.Literal('starter'),
        Type.Literal('starter-prom'),
        Type.Literal('basic'),
        Type.Literal('basic-prom'),
        Type.Literal('bundled'),
        Type.Literal('fog'),
      ]),
    ),
    plugins: Type.Optional(Type.Array(Type.String())),
    prometheus: Type.Optional(Type.Boolean()),
    publicInstance: Type.Optional(Type.Boolean()),
    reasonType: Type.Optional(
      Type.Union([
        Type.Literal('bug'),
        Type.Literal('securityVulnerability'),
        Type.Literal('customerUpgradeShy'),
        Type.Literal('customerBreaksUseCase'),
        Type.Literal('customerRequest'),
        Type.Literal('other'),
      ]),
    ),
    region: Type.Optional(Type.String()),
    slug: Type.Optional(Type.String()),
    stackType: Type.Optional(Type.String({ default: 'cloud' })),
    url: Type.Optional(Type.String()),
    usernameOrEmail: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
    waitForReadiness: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'postInstances_request' },
)

export type PostInstancesRequest = Static<typeof PostInstancesRequestSchema>

export const PostInstanceRequestSchema = Type.Object(
  {
    alerts: Type.Optional(Type.Boolean()),
    deleteProtection: Type.Optional(Type.Boolean()),
    description: Type.Optional(Type.String()),
    graphite: Type.Optional(Type.Boolean()),
    issueLink: Type.Optional(Type.String()),
    k6OrgId: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    labels: Type.Optional(Type.Record(Type.String(), Type.String())),
    logs: Type.Optional(Type.Boolean()),
    name: Type.Optional(Type.String()),
    plan: Type.Optional(
      Type.Union([
        Type.Literal('free'),
        Type.Literal('free-trial'),
        Type.Literal('gcloud'),
        Type.Literal('enterprise'),
        Type.Literal('advanced'),
        Type.Literal('payg'),
        Type.Literal('fedramp'),
        Type.Literal('trial'),
        Type.Literal('logsdemo'),
        Type.Literal('starter'),
        Type.Literal('starter-prom'),
        Type.Literal('basic'),
        Type.Literal('basic-prom'),
        Type.Literal('bundled'),
        Type.Literal('fog'),
      ]),
    ),
    prometheus: Type.Optional(Type.Boolean()),
    reasonType: Type.Optional(
      Type.Union([
        Type.Literal('bug'),
        Type.Literal('securityVulnerability'),
        Type.Literal('customerUpgradeShy'),
        Type.Literal('customerBreaksUseCase'),
        Type.Literal('customerRequest'),
        Type.Literal('other'),
      ]),
    ),
    slug: Type.Optional(Type.String()),
    url: Type.Optional(Type.String()),
    version: Type.Optional(Type.String()),
    waitForReadiness: Type.Optional(Type.Boolean({ default: true })),
  },
  { ref: 'postInstance_request' },
)

export type PostInstanceRequest = Static<typeof PostInstanceRequestSchema>

export const GetInstancePlugins200ResponseSchema = Type.Object(
  {
    items: Type.Array(FormattedApiInstancePluginSchema),
    orderBy: Type.String(),
    direction: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
    total: Type.Number(),
    pages: Type.Number(),
    pageSize: Type.Number(),
    page: Type.Number(),
  },
  {
    ref: 'getInstancePlugins_200_response',
    examples: [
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
  },
)

export type GetInstancePlugins200Response = Static<typeof GetInstancePlugins200ResponseSchema>

export const PostInstancePluginsRequestSchema = Type.Object(
  {
    noRestart: Type.Optional(Type.Boolean()),
    plugin: Type.String(),
    version: Type.Optional(Type.String()),
  },
  { ref: 'postInstancePlugins_request' },
)

export type PostInstancePluginsRequest = Static<typeof PostInstancePluginsRequestSchema>

export const PostInstancePluginRequestSchema = Type.Object(
  { noRestart: Type.Optional(Type.Boolean()), version: Type.Optional(Type.String()) },
  { ref: 'postInstancePlugin_request' },
)

export type PostInstancePluginRequest = Static<typeof PostInstancePluginRequestSchema>

export const GetOrgStackRegions200ResponseSchema = Type.Object(
  {
    items: Type.Array(FormattedApiOrgStackRegionSchema),
    orderBy: Type.String(),
    direction: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
    total: Type.Number(),
    pages: Type.Number(),
    pageSize: Type.Number(),
    page: Type.Number(),
  },
  {
    ref: 'getOrgStackRegions_200_response',
    examples: [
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
  },
)

export type GetOrgStackRegions200Response = Static<typeof GetOrgStackRegions200ResponseSchema>

export const GetOrgBilledUsage200ResponseSchema = Type.Object(
  {
    items: Type.Array(BilledUsageSchema),
    orderBy: Type.String(),
    direction: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
    total: Type.Number(),
    pages: Type.Number(),
    pageSize: Type.Number(),
    page: Type.Number(),
  },
  {
    ref: 'getOrgBilledUsage_200_response',
    examples: [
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
  },
)

export type GetOrgBilledUsage200Response = Static<typeof GetOrgBilledUsage200ResponseSchema>

export const PostOrgMembersRequestSchema = Type.Object(
  {
    billing: Type.Optional(Type.Integer()),
    privacy: Type.Optional(Type.String()),
    role: Type.Optional(Type.String()),
    security: Type.Optional(Type.Integer()),
    username: Type.String(),
  },
  { ref: 'postOrgMembers_request' },
)

export type PostOrgMembersRequest = Static<typeof PostOrgMembersRequestSchema>

export const PostOrgMemberRequestSchema = Type.Object(
  {
    billing: Type.Optional(Type.Integer()),
    defaultOrg: Type.Optional(Type.String()),
    privacy: Type.Optional(Type.String()),
    role: Type.Optional(Type.String()),
    security: Type.Optional(Type.Integer()),
  },
  { ref: 'postOrgMember_request' },
)

export type PostOrgMemberRequest = Static<typeof PostOrgMemberRequestSchema>

export const UpdateOrgSettingsRequestSchema = Type.Object(
  {
    aiDataSharingOptOut: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    allowedInviteDomains: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    disableTokenExpirationEmails: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    maxTokenExpirationDays: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    mfaAdminRecoveryOnly: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
    mfaRequired: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
  },
  { ref: 'updateOrgSettings_request' },
)

export type UpdateOrgSettingsRequest = Static<typeof UpdateOrgSettingsRequestSchema>

export const RenewMarketplaceLicenseRequestSchema = Type.Object(
  { token: Type.String({ maxLength: 16384 }) },
  { ref: 'renewMarketplaceLicense_request' },
)

export type RenewMarketplaceLicenseRequest = Static<typeof RenewMarketplaceLicenseRequestSchema>

export const GetStackRegions200ResponseSchema = Type.Object(
  {
    items: Type.Array(FormattedApiStackRegionSchema),
    orderBy: Type.String(),
    direction: Type.Union([Type.Literal('asc'), Type.Literal('desc')]),
    total: Type.Number(),
    pages: Type.Number(),
    pageSize: Type.Number(),
    page: Type.Number(),
  },
  {
    ref: 'getStackRegions_200_response',
    examples: [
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
  },
)

export type GetStackRegions200Response = Static<typeof GetStackRegions200ResponseSchema>

export const GetAccessPolicies200ResponseSchema = Type.Object(
  { items: Type.Optional(Type.Array(AuthAccessPolicySchema)) },
  {
    ref: 'getAccessPolicies_200_response',
    examples: [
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
  },
)

export type GetAccessPolicies200Response = Static<typeof GetAccessPolicies200ResponseSchema>

export const PostAccessPoliciesRequestAttributesLokiQueryPolicySchema = Type.Object(
  {
    maxEntriesLimitPerQuery: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    maxQueryBytesRead: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxQueryInterval: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxQueryLength: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxQueryLookback: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    maxQueryTime: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    minimumLabelsNumber: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
    requiredLabels: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
  },
  { ref: 'postAccessPolicies_request_attributes_lokiQueryPolicy' },
)

export type PostAccessPoliciesRequestAttributesLokiQueryPolicy = Static<
  typeof PostAccessPoliciesRequestAttributesLokiQueryPolicySchema
>

export const PostAccessPoliciesRequestAttributesPdcConfigurationSchema = Type.Object(
  { limitedHosts: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])) },
  { ref: 'postAccessPolicies_request_attributes_pdcConfiguration' },
)

export type PostAccessPoliciesRequestAttributesPdcConfiguration = Static<
  typeof PostAccessPoliciesRequestAttributesPdcConfigurationSchema
>

export const PostAccessPoliciesRequestAttributesSchema = Type.Union([
  Type.Object(
    {
      lokiQueryPolicy: Type.Optional(PostAccessPoliciesRequestAttributesLokiQueryPolicySchema),
      pdcConfiguration: Type.Optional(PostAccessPoliciesRequestAttributesPdcConfigurationSchema),
    },
    { ref: 'postAccessPolicies_request_attributes' },
  ),
  Type.Null(),
])

export type PostAccessPoliciesRequestAttributes = Static<
  typeof PostAccessPoliciesRequestAttributesSchema
>

export const PostAccessPoliciesRequestConditionsSchema = Type.Union([
  Type.Object(
    { allowedSubnets: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])) },
    { ref: 'postAccessPolicies_request_conditions' },
  ),
  Type.Null(),
])

export type PostAccessPoliciesRequestConditions = Static<
  typeof PostAccessPoliciesRequestConditionsSchema
>

export const PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema = Type.Object(
  { selector: Type.String() },
  { ref: 'postAccessPolicies_request_realms_inner_labelPolicies_inner' },
)

export type PostAccessPoliciesRequestRealmsInnerLabelPoliciesInner = Static<
  typeof PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema
>

export const PostAccessPoliciesRequestRealmsInnerSchema = Type.Object(
  {
    identifier: Type.String(),
    labelPolicies: Type.Optional(
      Type.Array(PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema),
    ),
    type: Type.Union([Type.Literal('stack'), Type.Literal('org')]),
  },
  { ref: 'postAccessPolicies_request_realms_inner' },
)

export type PostAccessPoliciesRequestRealmsInner = Static<
  typeof PostAccessPoliciesRequestRealmsInnerSchema
>

export const PostAccessPoliciesRequestSchema = Type.Object(
  {
    attributes: Type.Optional(PostAccessPoliciesRequestAttributesSchema),
    conditions: Type.Optional(PostAccessPoliciesRequestConditionsSchema),
    displayName: Type.Optional(Type.String()),
    name: Type.String(),
    realms: Type.Array(PostAccessPoliciesRequestRealmsInnerSchema),
    scopes: Type.Array(Type.String()),
  },
  { ref: 'postAccessPolicies_request' },
)

export type PostAccessPoliciesRequest = Static<typeof PostAccessPoliciesRequestSchema>

export const PostAccessPolicyRequestSchema = Type.Object(
  {
    attributes: Type.Optional(PostAccessPoliciesRequestAttributesSchema),
    conditions: Type.Optional(PostAccessPoliciesRequestConditionsSchema),
    displayName: Type.Optional(Type.String()),
    realms: Type.Optional(Type.Array(PostAccessPoliciesRequestRealmsInnerSchema)),
    scopes: Type.Optional(Type.Array(Type.String())),
    status: Type.Optional(Type.String()),
  },
  { ref: 'postAccessPolicy_request' },
)

export type PostAccessPolicyRequest = Static<typeof PostAccessPolicyRequestSchema>

export const PostTokensRequestSchema = Type.Object(
  {
    accessPolicyId: Type.String(),
    displayName: Type.Optional(Type.String()),
    expiresAt: Type.Optional(Type.String({ format: 'date-time' })),
    name: Type.String(),
  },
  { ref: 'postTokens_request' },
)

export type PostTokensRequest = Static<typeof PostTokensRequestSchema>

export const PostTokenRequestSchema = Type.Object(
  {
    displayName: Type.Optional(Type.String()),
    expiresAt: Type.Optional(Type.Union([Type.String({ format: 'date-time' }), Type.Null()])),
  },
  { ref: 'postToken_request' },
)

export type PostTokenRequest = Static<typeof PostTokenRequestSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }
