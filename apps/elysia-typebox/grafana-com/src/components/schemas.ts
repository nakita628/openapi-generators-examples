import { t } from 'elysia'

export const RealmsInnerAnyOfSchema = t.Object(
  { type: t.Literal('org', { title: 'type' }), identifier: t.String({ title: 'identifier' }) },
  { example: { identifier: 'identifier', type: 'org' } },
)

export const RealmsInnerAnyOf1Schema = t.Object({
  type: t.Literal('stack', { title: 'type' }),
  identifier: t.String({ title: 'identifier' }),
})

export const RealmsInnerSchema = t.Union([RealmsInnerAnyOfSchema, RealmsInnerAnyOf1Schema])

export const ScopesInnerSchema = t.Object(
  {
    name: t.String({ title: 'name' }),
    description: t.String({ title: 'description' }),
    requiresRealmType: t.Optional(t.String({ title: 'requiresRealmType' })),
  },
  { example: { requiresRealmType: 'requiresRealmType', name: 'name', description: 'description' } },
)

export const SetsInnerSchema = t.Object(
  {
    name: t.String({ title: 'name' }),
    scopes: t.Optional(t.Array(t.String(), { title: 'scopes' })),
  },
  { example: { name: 'name', scopes: ['scopes', 'scopes'] } },
)

export const AccessPoliciesConfigSchema = t.Object(
  {
    realms: t.Array(RealmsInnerSchema, { title: 'realms' }),
    scopes: t.Array(ScopesInnerSchema, { title: 'scopes' }),
    sets: t.Array(SetsInnerSchema, { title: 'sets' }),
  },
  {
    example: {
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
  },
)

export const PaginationSchema = t.Object(
  {
    pageCursor: t.Optional(t.Union([t.String({ title: 'pageCursor' }), t.Null()])),
    nextPage: t.Optional(t.Union([t.String({ title: 'nextPage' }), t.Null()])),
    pageSize: t.Number({ title: 'pageSize' }),
  },
  {
    example: { nextPage: 'nextPage', pageSize: 0.8008281904610115, pageCursor: 'pageCursor' },
    title: 'pagination',
  },
)

export const MetadataSchema = t.Object(
  { pagination: PaginationSchema },
  {
    example: {
      pagination: { nextPage: 'nextPage', pageSize: 0.8008281904610115, pageCursor: 'pageCursor' },
    },
    title: 'metadata',
  },
)

export const AccessPolicyListResponseSchema = t.Object(
  { items: t.Array(t.Object({}), { title: 'items' }), metadata: MetadataSchema },
  {
    example: {
      metadata: {
        pagination: {
          nextPage: 'nextPage',
          pageSize: 0.8008281904610115,
          pageCursor: 'pageCursor',
        },
      },
      items: ['{}', '{}'],
    },
  },
)

export const AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema = t.Object(
  { selector: t.Optional(t.String({ example: '{env != "dev"}', description: 'Label selector' })) },
  { example: { selector: '{env != "dev"}' } },
)

export const AuthAccessPolicyRealmsInnerSchema = t.Object(
  {
    type: t.Optional(
      t.UnionEnum(['org', 'stack', 'system'], {
        example: 'stack',
        description: 'Type of the realm',
        default: undefined,
      }),
    ),
    identifier: t.Optional(
      t.String({ example: '123', description: 'The unique identifier of a realm (org or stack).' }),
    ),
    labelPolicies: t.Optional(t.Array(AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema)),
  },
  {
    example: {
      identifier: '123',
      labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
      type: 'stack',
    },
  },
)

export const AuthAccessPolicyConditionsAllowedSubnetsInnerSchema = t.Union([t.String(), t.String()])

export const AuthAccessPolicyConditionsSchema = t.Object(
  {
    allowedSubnets: t.Optional(
      t.Array(AuthAccessPolicyConditionsAllowedSubnetsInnerSchema, {
        description:
          'An array of IP addresses with subnet masks in CIDR notation (both IPv4 or IPv6 are supported) that is used to restrict access to only hosts that are part of at least one of the subnets. Providing an empty array is equivalent to providing an empty `conditions` object, and results in the removal of the `conditions` object from the Access Policy.\nNote that an IP address is not valid CIDR notation. For specifying a single IP address use a subnet mask of `/32` for IPv4 and `/128` for IPv6.\nExamples: 192.168.0.10/32 2001:db0:82a3:0:0:8a2e:370:1234/128\n',
      }),
    ),
  },
  {
    example: {
      allowedSubnets: [
        'AuthAccessPolicy_conditions_allowedSubnets_inner',
        'AuthAccessPolicy_conditions_allowedSubnets_inner',
      ],
    },
    description:
      'A set of criteria that is used to restrict access of the Access Policy and Tokens. Providing an empty object ("{}") results in the complete removal of the `conditions` object.\n',
  },
)

export const AuthAccessPolicyAttributesLokiQueryPolicySchema = t.Object(
  {
    queryTimeout: t.Optional(
      t.String({
        example: '10s',
        description: 'String which represents a duration. For example "10s", "2w", "5h".',
      }),
    ),
    maxEntriesLimitPerQuery: t.Optional(
      t.Integer({
        format: 'integer',
        maximum: 9007199254740991,
        example: 20,
        description: 'Ordinary integer.',
      }),
    ),
    maxQueryLookback: t.Optional(
      t.String({
        example: '30d',
        description: 'String which represents a duration. For example "10s", "2w", "5h".',
      }),
    ),
    maxQueryLength: t.Optional(
      t.String({
        example: '7d',
        description: 'String which represents a duration. For example "10s", "2w", "5h".',
      }),
    ),
  },
  {
    example: {
      queryTimeout: '10s',
      maxQueryLookback: '30d',
      maxQueryLength: '7d',
      maxEntriesLimitPerQuery: 20,
    },
  },
)

export const AuthAccessPolicyAttributesPdcConfigurationSchema = t.Object(
  {
    limitedHosts: t.Optional(
      t.Array(
        t.String({
          example: 'mysql.example.com:3306',
          description: 'Hostname and port of host PDC is limited to access.',
        }),
        {
          description:
            'List of hosts that Grafana is able to access through a PDC. All hosts are allowed if not provided.',
        },
      ),
    ),
  },
  { example: { limitedHosts: ['mysql.example.com:3306', 'mysql.example.com:3306'] } },
)

export const AuthAccessPolicyAttributesSchema = t.Object(
  {
    lokiQueryPolicy: t.Optional(AuthAccessPolicyAttributesLokiQueryPolicySchema),
    allowedScopes: t.Optional(
      t.Array(t.String(), {
        example: ['metrics:read', 'logs:read', 'traces:read', 'alerts:read'],
        description:
          'List of scopes allowed to be signed by an access policy (required if the access policy contains `grafana-id-token:sign`).\n',
      }),
    ),
    pdcConfiguration: t.Optional(AuthAccessPolicyAttributesPdcConfigurationSchema),
    allowedAudiences: t.Optional(
      t.Array(t.String(), {
        description: 'List of audience claims allowed to be included when signing access tokens.\n',
      }),
    ),
  },
  {
    example: {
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
    description:
      'A set of criteria that can be to the backend service via headers through the gateway, or used to make authentication decisions.\n',
  },
)

export const AuthAccessPolicySchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ format: 'uuid', example: 'c45485b6-8321-4cf2-bcec-12006df755ff', readOnly: true }),
    ),
    orgId: t.ReadonlyOptional(t.String({ example: '1', readOnly: true })),
    name: t.String({ example: 'stack-readers' }),
    displayName: t.Optional(
      t.String({ example: 'Stack Readers', description: 'Will be set to `name` if not provided.' }),
    ),
    source: t.Optional(
      t.UnionEnum(['user', 'cloud'], {
        example: 'user',
        description: 'Source of the Access Policy (requires system token).',
        default: undefined,
      }),
    ),
    scopes: t.Array(
      t.UnionEnum(
        [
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
        ],
        { default: undefined },
      ),
      { example: ['metrics:read', 'logs:read', 'traces:read', 'alerts:read'] },
    ),
    realms: t.Array(AuthAccessPolicyRealmsInnerSchema),
    createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
    updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
    conditions: t.Optional(AuthAccessPolicyConditionsSchema),
    attributes: t.Optional(AuthAccessPolicyAttributesSchema),
    status: t.Optional(
      t.UnionEnum(['active', 'inactive'], {
        example: 'active',
        description: 'The status of the access policy.',
        default: undefined,
      }),
    ),
  },
  {
    example: {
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
  },
)

export const AuthTokenSchema = t.Object(
  {
    id: t.ReadonlyOptional(
      t.String({ example: 'c45485b6-8321-4cf2-bcec-12006df755ff', readOnly: true }),
    ),
    accessPolicyId: t.String({ example: 'c45485b6-8321-4cf2-bcec-12006df755ff' }),
    name: t.String({ example: 'mytoken' }),
    displayName: t.Optional(
      t.String({ example: 'My Token', description: 'Will be set to `name` if not provided.' }),
    ),
    expiresAt: t.Optional(t.Date({ description: 'Token does not expire if not provided.' })),
    firstUsedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
    lastUsedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
    createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
    updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
    orgId: t.ReadonlyOptional(t.String({ example: '1', readOnly: true })),
  },
  {
    example: {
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
  },
)

export const AuthTokenWithSecretSchema = t.Intersect(
  [
    t.Object({
      id: t.ReadonlyOptional(
        t.String({ example: 'c45485b6-8321-4cf2-bcec-12006df755ff', readOnly: true }),
      ),
      accessPolicyId: t.String({ example: 'c45485b6-8321-4cf2-bcec-12006df755ff' }),
      name: t.String({ example: 'mytoken' }),
      displayName: t.Optional(
        t.String({ example: 'My Token', description: 'Will be set to `name` if not provided.' }),
      ),
      expiresAt: t.Optional(t.Date({ description: 'Token does not expire if not provided.' })),
      firstUsedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
      lastUsedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
      createdAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
      updatedAt: t.ReadonlyOptional(t.Date({ readOnly: true })),
      orgId: t.ReadonlyOptional(t.String({ example: '1', readOnly: true })),
    }),
    t.Object({
      token: t.Optional(
        t.String({
          example:
            'glc_eyJrIjoiZjI0YzZkNGEwZDBmZmZjMmUzNTU2ODcxMmY0ZWZlNTQ1NTljMDFjOCIsIm4iOiJteXRva2VuIiwiaWQiOjF9',
          description: 'This token is auto generated and will be shown only once.',
        }),
      ),
    }),
  ],
  {
    example: {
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
  },
)

export const CreditsInnerSchema = t.Object(
  {
    amount: t.Number({ title: 'amount' }),
    dimensionId: t.String({ title: 'dimensionId' }),
    dimensionName: t.String({ title: 'dimensionName' }),
  },
  {
    example: {
      amount: 7.386281948385884,
      dimensionId: 'dimensionId',
      dimensionName: 'dimensionName',
    },
  },
)

export const UsagesInnerSchema = t.Object(
  {
    activeSeries: t.Optional(t.Number({ title: 'activeSeries' })),
    activeUsers: t.Optional(t.Number({ title: 'activeUsers' })),
    anonymousUsers: t.Optional(t.Number({ title: 'anonymousUsers' })),
    attributedCost: t.Optional(t.Number({ title: 'attributedCost' })),
    attributedUsage: t.Optional(t.Number({ title: 'attributedUsage' })),
    browserUsage: t.Optional(t.Number({ title: 'browserUsage' })),
    credits: t.Optional(t.Array(CreditsInnerSchema, { title: 'credits' })),
    dpm: t.Optional(t.Number({ title: 'dpm' })),
    grafanaUsage: t.Optional(t.Number({ title: 'grafanaUsage' })),
    id: t.Number({ title: 'id' }),
    incidentUsage: t.Optional(t.Number({ title: 'incidentUsage' })),
    ingestUsage: t.Optional(t.Number({ title: 'ingestUsage' })),
    isProrated: t.Boolean({ title: 'isProrated' }),
    onCallUsage: t.Optional(t.Number({ title: 'onCallUsage' })),
    periodEnd: t.String({ title: 'periodEnd' }),
    periodStart: t.String({ title: 'periodStart' }),
    protocolUsage: t.Optional(t.Number({ title: 'protocolUsage' })),
    queryUsage: t.Optional(t.Number({ title: 'queryUsage' })),
    stackId: t.Number({ title: 'stackId' }),
    totalUsage: t.Number({ title: 'totalUsage' }),
    stackName: t.String({ title: 'stackName' }),
    stackLabels: t.Object({}, { title: 'stackLabels' }),
  },
  {
    example: {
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
  },
)

export const BilledUsageSchema = t.Object(
  {
    id: t.Number({ title: 'id' }),
    periodStart: t.String({ title: 'periodStart' }),
    periodEnd: t.String({ title: 'periodEnd' }),
    notes: t.String({ title: 'notes' }),
    description: t.String({ title: 'description' }),
    overage: t.Number({ title: 'overage' }),
    dimensionId: t.UnionEnum(
      [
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
      ],
      { title: 'dimensionId', default: undefined },
    ),
    orgRates: t.Unknown(),
    totalUsage: t.Number({ title: 'totalUsage' }),
    amountDue: t.Number({ title: 'amountDue' }),
    dimensionName: t.String({ title: 'dimensionName' }),
    includedUsage: t.Number({ title: 'includedUsage' }),
    unit: t.String({ title: 'unit' }),
    usages: t.Array(UsagesInnerSchema, { title: 'usages' }),
  },
  {
    example: {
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
  },
)

export const ErrorConflictSchema = t.Object(
  {
    message: t.Optional(t.String({ example: 'Invalid arguments: wrong or missing parameters' })),
    code: t.Optional(t.Literal('Conflict')),
  },
  { example: { code: 'Conflict', message: 'Invalid arguments: wrong or missing parameters' } },
)

export const ErrorForbiddenSchema = t.Object(
  {
    message: t.Optional(t.String({ example: 'Forbidden' })),
    code: t.Optional(t.Literal('Forbidden')),
  },
  { example: { code: 'Forbidden', message: 'Forbidden' } },
)

export const ErrorInvalidCredentialsSchema = t.Object(
  {
    message: t.Optional(t.String({ example: 'Login Required or invalid credentials' })),
    code: t.Optional(t.Literal('InvalidCredentials')),
  },
  { example: { code: 'InvalidCredentials', message: 'Login Required or invalid credentials' } },
)

export const ErrorNotFoundSchema = t.Object(
  {
    message: t.Optional(t.String({ example: 'Element not found' })),
    code: t.Optional(t.Literal('NotFound')),
  },
  { example: { code: 'NotFound', message: 'Element not found' } },
)

export const ErrorServiceUnavailableSchema = t.Object(
  {
    message: t.Optional(t.String({ example: 'Service is currently unavailable' })),
    code: t.Optional(t.Literal('ServiceUnavailable')),
  },
  { example: { code: 'ServiceUnavailable', message: 'Service is currently unavailable' } },
)

export const LinksInnerSchema = t.Object(
  { rel: t.String({ title: 'rel' }), href: t.String({ title: 'href' }) },
  { example: { rel: 'rel', href: 'href' } },
)

export const FormattedApiInstanceSchema = t.Object(
  {
    alertCnt: t.Number({ title: 'alertCnt' }),
    alertQuota: t.Number({ title: 'alertQuota' }),
    amInstanceGeneratorUrl: t.String({ title: 'amInstanceGeneratorUrl' }),
    amInstanceGeneratorUrlDatasource: t.String({ title: 'amInstanceGeneratorUrlDatasource' }),
    amInstanceId: t.Integer({ maximum: 9007199254740991, title: 'amInstanceId' }),
    amInstanceName: t.String({ title: 'amInstanceName' }),
    amInstanceStatus: t.UnionEnum(['active', 'deleted', 'suspended', 'unknown'], {
      title: 'amInstanceStatus',
      default: undefined,
    }),
    amInstanceUrl: t.String({ title: 'amInstanceUrl' }),
    amInstanceClusterId: t.Integer({ maximum: 9007199254740991, title: 'amInstanceClusterId' }),
    billingActiveUsers: t.Number({ title: 'billingActiveUsers' }),
    billingEndDate: t.Union([t.String({ title: 'billingEndDate' }), t.Null()]),
    billingGrafanaActiveUsers: t.Number({ title: 'billingGrafanaActiveUsers' }),
    billingOnCallActiveUsers: t.Number({ title: 'billingOnCallActiveUsers' }),
    billingStartDate: t.String({ title: 'billingStartDate' }),
    clusterId: t.Integer({ maximum: 9007199254740991, title: 'clusterId' }),
    clusterName: t.String({ title: 'clusterName' }),
    clusterSlug: t.String({ title: 'clusterSlug' }),
    createdAt: t.String({ title: 'createdAt' }),
    createdBy: t.String({ title: 'createdBy' }),
    currentActiveAdminUsers: t.Number({ title: 'currentActiveAdminUsers' }),
    currentActiveEditorUsers: t.Number({ title: 'currentActiveEditorUsers' }),
    currentActiveUsers: t.Number({ title: 'currentActiveUsers' }),
    currentActiveViewerUsers: t.Number({ title: 'currentActiveViewerUsers' }),
    customAuth: t.Boolean({ title: 'customAuth' }),
    customDomain: t.Boolean({ title: 'customDomain' }),
    dailyAdminCnt: t.Number({ title: 'dailyAdminCnt' }),
    dailyEditorCnt: t.Number({ title: 'dailyEditorCnt' }),
    dailyUserCnt: t.Number({ title: 'dailyUserCnt' }),
    dailyViewerCnt: t.Number({ title: 'dailyViewerCnt' }),
    dashboardCnt: t.Number({ title: 'dashboardCnt' }),
    dashboardQuota: t.Number({ title: 'dashboardQuota' }),
    datasourceCnts: t.Object({}, { title: 'datasourceCnts' }),
    description: t.String({ title: 'description' }),
    gateway: t.String({ title: 'gateway' }),
    hlInstanceCurrentUsage: t.Number({ title: 'hlInstanceCurrentUsage' }),
    hlInstanceBillingUsage: t.Number({ title: 'hlInstanceBillingUsage' }),
    hlInstanceId: t.Integer({ maximum: 9007199254740991, title: 'hlInstanceId' }),
    hlInstanceName: t.String({ title: 'hlInstanceName' }),
    hlInstanceStatus: t.UnionEnum(['active', 'deleted', 'suspended', 'unknown'], {
      title: 'hlInstanceStatus',
      default: undefined,
    }),
    hlInstanceUrl: t.String({ title: 'hlInstanceUrl' }),
    hlInstanceClusterId: t.Integer({ maximum: 9007199254740991, title: 'hlInstanceClusterId' }),
    hmInstanceGraphiteCurrentUsage: t.Number({ title: 'hmInstanceGraphiteCurrentUsage' }),
    hmInstanceGraphiteBillingUsage: t.Number({ title: 'hmInstanceGraphiteBillingUsage' }),
    hmInstanceGraphiteId: t.Integer({ maximum: 9007199254740991, title: 'hmInstanceGraphiteId' }),
    hmInstanceGraphiteName: t.String({ title: 'hmInstanceGraphiteName' }),
    hmInstanceGraphiteStatus: t.UnionEnum(['active', 'deleted', 'suspended', 'unknown'], {
      title: 'hmInstanceGraphiteStatus',
      default: undefined,
    }),
    hmInstanceGraphiteType: t.String({ title: 'hmInstanceGraphiteType' }),
    hmInstanceGraphiteUrl: t.String({ title: 'hmInstanceGraphiteUrl' }),
    hmInstancePromClusterId: t.Integer({
      maximum: 9007199254740991,
      title: 'hmInstancePromClusterId',
    }),
    hmInstancePromCurrentActiveSeries: t.Union([
      t.Number({ title: 'hmInstancePromCurrentActiveSeries' }),
      t.Null(),
    ]),
    hmInstancePromCurrentUsage: t.Number({ title: 'hmInstancePromCurrentUsage' }),
    hmInstancePromBillingUsage: t.Number({ title: 'hmInstancePromBillingUsage' }),
    hmInstancePromId: t.Integer({ maximum: 9007199254740991, title: 'hmInstancePromId' }),
    hmInstancePromName: t.String({ title: 'hmInstancePromName' }),
    hmInstancePromStatus: t.UnionEnum(['active', 'deleted', 'suspended', 'unknown'], {
      title: 'hmInstancePromStatus',
      default: undefined,
    }),
    hmInstancePromUrl: t.String({ title: 'hmInstancePromUrl' }),
    hmInstanceGraphiteClusterId: t.Integer({
      maximum: 9007199254740991,
      title: 'hmInstanceGraphiteClusterId',
    }),
    htInstanceId: t.Integer({ maximum: 9007199254740991, title: 'htInstanceId' }),
    htInstanceName: t.String({ title: 'htInstanceName' }),
    htInstanceStatus: t.UnionEnum(['active', 'deleted', 'suspended', 'unknown'], {
      title: 'htInstanceStatus',
      default: undefined,
    }),
    htInstanceUrl: t.String({ title: 'htInstanceUrl' }),
    htInstanceClusterId: t.Integer({ maximum: 9007199254740991, title: 'htInstanceClusterId' }),
    htInstanceCurrentUsage: t.Number({ title: 'htInstanceCurrentUsage' }),
    htInstanceBillingUsage: t.Number({ title: 'htInstanceBillingUsage' }),
    hpInstanceId: t.Integer({ maximum: 9007199254740991, title: 'hpInstanceId' }),
    hpInstanceName: t.String({ title: 'hpInstanceName' }),
    hpInstanceStatus: t.UnionEnum(['active', 'deleted', 'suspended', 'unknown'], {
      title: 'hpInstanceStatus',
      default: undefined,
    }),
    hpInstanceUrl: t.String({ title: 'hpInstanceUrl' }),
    hpInstanceClusterId: t.Integer({ maximum: 9007199254740991, title: 'hpInstanceClusterId' }),
    hpInstanceCurrentUsage: t.Number({ title: 'hpInstanceCurrentUsage' }),
    hpInstanceBillingUsage: t.Number({ title: 'hpInstanceBillingUsage' }),
    id: t.Integer({ maximum: 9007199254740991, title: 'id' }),
    incident: t.Number({ title: 'incident' }),
    labels: t.Optional(t.Object({}, { title: 'labels' })),
    machineLearning: t.Number({ title: 'machineLearning' }),
    name: t.String({ title: 'name' }),
    orgId: t.Integer({ maximum: 9007199254740991, title: 'orgId' }),
    orgName: t.String({ title: 'orgName' }),
    orgSlug: t.String({ title: 'orgSlug' }),
    orgCreatedAt: t.String({ title: 'orgCreatedAt' }),
    plan: t.UnionEnum(
      [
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
      ],
      { title: 'plan', default: undefined },
    ),
    planName: t.String({ title: 'planName' }),
    regionId: t.Integer({ maximum: 9007199254740991, title: 'regionId' }),
    regionSlug: t.String({ title: 'regionSlug' }),
    regionPublicName: t.String({ title: 'regionPublicName' }),
    provider: t.String({ title: 'provider' }),
    providerRegion: t.String({ title: 'providerRegion' }),
    runningVersion: t.String({ title: 'runningVersion' }),
    slug: t.String({ title: 'slug' }),
    ssl: t.Boolean({ title: 'ssl' }),
    status: t.UnionEnum(
      [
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
      ],
      { title: 'status', default: undefined },
    ),
    support: t.Boolean({ title: 'support' }),
    trial: t.Number({ title: 'trial' }),
    trialExpiresAt: t.Union([t.String({ title: 'trialExpiresAt' }), t.Null()]),
    updatedAt: t.Union([t.String({ title: 'updatedAt' }), t.Null()]),
    updatedBy: t.Union([t.String({ title: 'updatedBy' }), t.Null()]),
    statusUpdatedAt: t.Optional(t.Union([t.String({ title: 'statusUpdatedAt' }), t.Null()])),
    url: t.String({ title: 'url' }),
    userQuota: t.Number({ title: 'userQuota' }),
    version: t.String({ title: 'version' }),
    versionIssueLink: t.Optional(t.String({ title: 'versionIssueLink' })),
    agentManagementInstanceId: t.Integer({
      maximum: 9007199254740991,
      title: 'agentManagementInstanceId',
    }),
    agentManagementInstanceUrl: t.String({ title: 'agentManagementInstanceUrl' }),
    agentManagementInstanceName: t.String({ title: 'agentManagementInstanceName' }),
    agentManagementInstanceStatus: t.UnionEnum(['active', 'deleted', 'suspended', 'unknown'], {
      title: 'agentManagementInstanceStatus',
      default: undefined,
    }),
    agentManagementInstanceClusterId: t.Integer({
      maximum: 9007199254740991,
      title: 'agentManagementInstanceClusterId',
    }),
    config: t.Optional(t.Object({}, { title: 'config' })),
    type: t.Literal('grafana', { title: 'type' }),
    stackType: t.String({ title: 'stackType' }),
    k6OrgId: t.Union([t.Integer({ maximum: 9007199254740991, title: 'k6OrgId' }), t.Null()]),
    machineLearningLogsToken: t.String({ title: 'machineLearningLogsToken' }),
    usageStatsId: t.String({ title: 'usageStatsId' }),
    regionStackStateServiceUrl: t.String({ title: 'regionStackStateServiceUrl' }),
    regionSyntheticMonitoringApiUrl: t.String({ title: 'regionSyntheticMonitoringApiUrl' }),
    regionInsightsApiUrl: t.String({ title: 'regionInsightsApiUrl' }),
    regionIntegrationsApiUrl: t.String({ title: 'regionIntegrationsApiUrl' }),
    regionHostedExportersApiUrl: t.String({ title: 'regionHostedExportersApiUrl' }),
    regionMachineLearningApiUrl: t.String({ title: 'regionMachineLearningApiUrl' }),
    regionLLMGatewayUrl: t.String({ title: 'regionLLMGatewayUrl' }),
    regionAssistantUrl: t.String({ title: 'regionAssistantUrl' }),
    regionSigilUrl: t.String({ title: 'regionSigilUrl' }),
    regionAgentO11YUrl: t.String({ title: 'regionAgentO11YUrl' }),
    links: t.Array(LinksInnerSchema, { title: 'links' }),
    deleteProtection: t.Boolean({ title: 'deleteProtection' }),
  },
  {
    example: {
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
  },
)

export const LinksInner1Schema = t.Object(
  { rel: t.String({ title: 'rel', default: 'self' }), href: t.String({ title: 'href' }) },
  { example: { rel: 'self', href: 'href' } },
)

export const FormattedApiInstancePluginSchema = t.Object(
  {
    id: t.Number({ title: 'id' }),
    instanceId: t.Number({ title: 'instanceId' }),
    instanceUrl: t.String({ title: 'instanceUrl' }),
    instanceSlug: t.String({ title: 'instanceSlug' }),
    pluginId: t.Number({ title: 'pluginId' }),
    pluginSlug: t.String({ title: 'pluginSlug' }),
    pluginName: t.String({ title: 'pluginName' }),
    version: t.String({ title: 'version' }),
    latestVersion: t.String({ title: 'latestVersion' }),
    createdAt: t.String({ title: 'createdAt' }),
    updatedAt: t.Optional(t.Date({ title: 'updatedAt' })),
    links: t.Array(LinksInner1Schema, { title: 'links' }),
  },
  {
    example: {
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
  },
)

export const FormattedApiInstanceReadinessSchema = t.Object(
  { ready: t.Boolean({ title: 'ready' }) },
  { example: { ready: true } },
)

export const FormattedApiOrgPublicAllowGCloudTrialSchema = t.Union([t.Boolean(), t.Number()])

export const CurrentSchema = t.Object(
  {
    product: t.Unknown(),
    isTrial: t.Boolean({ title: 'isTrial' }),
    startDate: t.Unknown(),
    endDate: t.Unknown(),
    payload: t.Object({}, { title: 'payload' }),
    plan: t.Unknown(),
    publicName: t.Unknown(),
    enterprisePluginsAdded: t.Boolean({ title: 'enterprisePluginsAdded' }),
    planBillingCycle: t.Unknown(),
  },
  {
    example: {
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
    title: 'current',
  },
)

export const SubscriptionsAnyOfSchema = t.Object(
  { current: CurrentSchema, next: t.Unknown() },
  {
    example: {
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
  },
)

export const PayloadSchema = t.Object(
  {
    withAddons: t.Optional(t.Array(t.String(), { title: 'withAddons' })),
    licenseAllPlugins: t.Optional(t.Boolean({ title: 'licenseAllPlugins' })),
    caseId: t.Optional(t.String({ title: 'caseId' })),
  },
  { additionalProperties: t.Unknown(), title: 'payload' },
)

export const Current1Schema = t.Object(
  {
    product: t.UnionEnum(
      [
        'grafana-cloud-advanced',
        'grafana-cloud-fedramp',
        'grafana-cloud-free',
        'grafana-cloud-pro',
        'grafana-cloud-ss-advanced',
      ],
      { title: 'product', default: undefined },
    ),
    isTrial: t.Boolean({ title: 'isTrial' }),
    startDate: t.Date({ title: 'startDate' }),
    endDate: t.Date({ title: 'endDate' }),
    payload: PayloadSchema,
    plan: t.Union([t.String({ title: 'plan' }), t.Null()]),
    publicName: t.Union([t.String({ title: 'publicName' }), t.Null()]),
    enterprisePluginsAdded: t.Boolean({ title: 'enterprisePluginsAdded' }),
    planBillingCycle: t.String({ title: 'planBillingCycle' }),
  },
  { title: 'current' },
)

export const NextSchema = t.Object(
  {
    product: t.UnionEnum(
      [
        'grafana-cloud-advanced',
        'grafana-cloud-fedramp',
        'grafana-cloud-free',
        'grafana-cloud-pro',
        'grafana-cloud-ss-advanced',
      ],
      { title: 'product', default: undefined },
    ),
    payload: PayloadSchema,
    plan: t.Union([t.String({ title: 'plan' }), t.Null()]),
    publicName: t.Union([t.String({ title: 'publicName' }), t.Null()]),
  },
  { title: 'next' },
)

export const SubscriptionsAnyOf1Schema = t.Object({ current: Current1Schema, next: NextSchema })

export const Current2Schema = t.Object(
  {
    product: t.UnionEnum(
      [
        'grafana-cloud-advanced',
        'grafana-cloud-fedramp',
        'grafana-cloud-free',
        'grafana-cloud-pro',
        'grafana-cloud-ss-advanced',
      ],
      { title: 'product', default: undefined },
    ),
    isTrial: t.Boolean({ title: 'isTrial' }),
    startDate: t.Date({ title: 'startDate' }),
    endDate: t.Unknown(),
    payload: PayloadSchema,
    plan: t.Union([t.String({ title: 'plan' }), t.Null()]),
    publicName: t.Union([t.String({ title: 'publicName' }), t.Null()]),
    enterprisePluginsAdded: t.Boolean({ title: 'enterprisePluginsAdded' }),
    planBillingCycle: t.String({ title: 'planBillingCycle' }),
  },
  { title: 'current' },
)

export const SubscriptionsAnyOf2Schema = t.Object({ current: Current2Schema, next: t.Unknown() })

export const SubscriptionsSchema = t.Union(
  [SubscriptionsAnyOfSchema, SubscriptionsAnyOf1Schema, SubscriptionsAnyOf2Schema],
  { title: 'subscriptions' },
)

export const FormattedApiOrgPublicSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'id' }),
    slug: t.String({ title: 'slug' }),
    name: t.String({ title: 'name' }),
    url: t.String({ title: 'url' }),
    createdAt: t.String({ title: 'createdAt' }),
    createdBy: t.Union([t.String({ title: 'createdBy' }), t.Null()]),
    updatedAt: t.Union([t.String({ title: 'updatedAt' }), t.Null()]),
    updatedBy: t.Union([t.String({ title: 'updatedBy' }), t.Null()]),
    avatar: t.Union([t.String({ title: 'avatar' }), t.Null()]),
    isource: t.Union([t.String({ title: 'isource' }), t.Null()]),
    osource: t.Union([t.String({ title: 'osource' }), t.Null()]),
    isStaff: t.Boolean({ title: 'isStaff' }),
    checksPerMonth: t.Number({ title: 'checksPerMonth' }),
    wpPlan: t.String({ title: 'wpPlan' }),
    hgInstanceLimit: t.Number({ title: 'hgInstanceLimit' }),
    hmInstanceLimit: t.Number({ title: 'hmInstanceLimit' }),
    hlInstanceLimit: t.Number({ title: 'hlInstanceLimit' }),
    userQuota: t.Number({ title: 'userQuota' }),
    supportPlan: t.String({ title: 'supportPlan' }),
    creditApproved: t.Number({ title: 'creditApproved' }),
    msaSignedAt: t.Union([t.String({ title: 'msaSignedAt' }), t.Null()]),
    msaSignedBy: t.Union([t.String({ title: 'msaSignedBy' }), t.Null()]),
    enterprisePlugins: t.Number({ title: 'enterprisePlugins' }),
    licenseProducts: t.Array(t.String(), { title: 'licenseProducts' }),
    grafanaCloud: t.UnionEnum([0, 1, 11, 2, 31, 4, 41, 6, 9], {
      title: 'grafanaCloud',
      default: undefined,
    }),
    privacy: t.String({ title: 'privacy' }),
    reseller: t.String({ title: 'reseller' }),
    resellerId: t.Union([t.Number({ title: 'resellerId' }), t.Null()]),
    resellerName: t.Union([t.String({ title: 'resellerName' }), t.Null()]),
    emergencySupport: t.Boolean({ title: 'emergencySupport' }),
    gcloudMonthlyCost: t.Number({ title: 'gcloudMonthlyCost' }),
    hgUsage: t.Number({ title: 'hgUsage' }),
    hgCurrentActiveUsers: t.Number({ title: 'hgCurrentActiveUsers' }),
    hgGrafanaUsage: t.Number({ title: 'hgGrafanaUsage' }),
    hgOnCallUsage: t.Number({ title: 'hgOnCallUsage' }),
    hmUsage: t.Number({ title: 'hmUsage' }),
    hmCurrentUsage: t.Number({ title: 'hmCurrentUsage' }),
    hmGraphiteUsage: t.Number({ title: 'hmGraphiteUsage' }),
    hlUsage: t.Number({ title: 'hlUsage' }),
    hlRetentionUsage: t.Number({ title: 'hlRetentionUsage' }),
    htUsage: t.Number({ title: 'htUsage' }),
    hpUsage: t.Number({ title: 'hpUsage' }),
    irmUsage: t.Number({ title: 'irmUsage' }),
    k6VuhUsage: t.Number({ title: 'k6VuhUsage' }),
    k6IPUsage: t.Number({ title: 'k6IPUsage' }),
    feO11YUsage: t.Number({ title: 'feO11YUsage' }),
    appO11YUsage: t.Number({ title: 'appO11YUsage' }),
    smUsage: t.Number({ title: 'smUsage' }),
    infraO11YHostsUsage: t.Number({ title: 'infraO11YHostsUsage' }),
    infraO11YContainersUsage: t.Number({ title: 'infraO11YContainersUsage' }),
    geUsersUsage: t.Number({ title: 'geUsersUsage' }),
    geInstancesUsage: t.Number({ title: 'geInstancesUsage' }),
    smBrowserUsage: t.Number({ title: 'smBrowserUsage' }),
    awsMarketplaceSupport: t.Number({ title: 'awsMarketplaceSupport' }),
    trialStartDate: t.Union([t.String({ title: 'trialStartDate' }), t.Null()]),
    trialEndDate: t.Union([t.String({ title: 'trialEndDate' }), t.Null()]),
    trialLengthDays: t.Union([t.Number({ title: 'trialLengthDays' }), t.Null()]),
    trialNoticeDate: t.Union([t.String({ title: 'trialNoticeDate' }), t.Null()]),
    cancellationDate: t.Union([t.String({ title: 'cancellationDate' }), t.Null()]),
    retainedStackId: t.Integer({ maximum: 9007199254740991, title: 'retainedStackId' }),
    allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
    pluginSignatureType: t.String({ title: 'pluginSignatureType' }),
    contractType: t.String({ title: 'contractType' }),
    contractTypeId: t.UnionEnum([0, 1, 2], { title: 'contractTypeId', default: undefined }),
    liveChatEnabled: t.Boolean({ title: 'liveChatEnabled' }),
    kapaDeflectorEnabled: t.Boolean({ title: 'kapaDeflectorEnabled' }),
    disableTokenExpirationEmails: t.Boolean({ title: 'disableTokenExpirationEmails' }),
    maxTokenExpirationDays: t.Number({ title: 'maxTokenExpirationDays' }),
    mfaRequired: t.Optional(t.Boolean({ title: 'mfaRequired' })),
    mfaAdminRecoveryOnly: t.Optional(t.Boolean({ title: 'mfaAdminRecoveryOnly' })),
    links: t.Array(LinksInnerSchema, { title: 'links' }),
    subscriptions: SubscriptionsSchema,
  },
  {
    example: {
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
  },
)

export const FormattedApiOrgSettingsSchema = t.Object(
  {
    aiDataSharingOptOut: t.Optional(
      t.Union([t.Boolean({ title: 'aiDataSharingOptOut' }), t.Null()]),
    ),
    disableTokenExpirationEmails: t.Optional(
      t.Union([t.Boolean({ title: 'disableTokenExpirationEmails' }), t.Null()]),
    ),
    maxTokenExpirationDays: t.Optional(
      t.Union([t.Number({ title: 'maxTokenExpirationDays' }), t.Null()]),
    ),
    mfaAdminRecoveryOnly: t.Optional(
      t.Union([t.Boolean({ title: 'mfaAdminRecoveryOnly' }), t.Null()]),
    ),
    mfaRequired: t.Optional(t.Union([t.Boolean({ title: 'mfaRequired' }), t.Null()])),
    allowedInviteDomains: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
  },
  {
    example: {
      aiDataSharingOptOut: true,
      mfaAdminRecoveryOnly: true,
      allowedInviteDomains: ['allowedInviteDomains', 'allowedInviteDomains'],
      maxTokenExpirationDays: 0.8008281904610115,
      disableTokenExpirationEmails: true,
      mfaRequired: true,
    },
  },
)

export const FormattedApiOrgStackRegionSchema = t.Object(
  {
    id: t.Number({ title: 'id' }),
    stackRegionId: t.Number({ title: 'stackRegionId' }),
    orgId: t.Number({ title: 'orgId' }),
    createdAt: t.String({ title: 'createdAt' }),
    updatedAt: t.Union([t.String({ title: 'updatedAt' }), t.Null()]),
  },
  {
    example: {
      createdAt: 'createdAt',
      id: 0.8008281904610115,
      orgId: 1.4658129805029452,
      stackRegionId: 6.027456183070403,
      updatedAt: 'updatedAt',
    },
  },
)

export const AuthorSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: "Author's name." })),
    email: t.Optional(t.String({ title: 'email', description: "Author's name." })),
    url: t.Optional(t.String({ title: 'url', description: "Link to author's website." })),
  },
  {
    example: { name: 'name', email: 'email', url: 'url' },
    title: 'author',
    description: 'Information about the plugin author.',
  },
)

export const BuildSchema = t.Object(
  {
    time: t.Optional(
      t.Number({
        title: 'time',
        description: 'Time when the plugin was built, as a Unix timestamp.',
      }),
    ),
    repo: t.Optional(t.String({ title: 'repo' })),
    branch: t.Optional(
      t.String({ title: 'branch', description: 'Git branch the plugin was built from.' }),
    ),
    hash: t.Optional(
      t.String({ title: 'hash', description: 'Git hash of the commit the plugin was built from' }),
    ),
    number: t.Optional(t.Number({ title: 'number' })),
    pr: t.Optional(
      t.Number({ title: 'pr', description: 'GitHub pull request the plugin was built from' }),
    ),
    build: t.Optional(
      t.Number({ title: 'build', description: 'Build job number used to build this plugin.' }),
    ),
  },
  {
    example: {
      number: 7.386281948385884,
      pr: 1.2315135367772556,
      build: 1.0246457001441578,
      repo: 'repo',
      time: 4.145608029883936,
      branch: 'branch',
      hash: 'hash',
    },
    title: 'build',
    description: 'Build information.',
  },
)

export const LinksInner2Schema = t.Object(
  {
    name: t.Optional(
      t.String({
        title: 'name',
        description:
          'Display name of the link. Special names with predefined behavior: <br/>• `documentation` - sets Documentation link on plugins detail page<br/>• `repository` - used to determine and link to repository of the plugin<br/>• `license` - sets License link on plugins detail page. **Required for marketplace plugins**<br/>• `privacy` - sets Privacy link on plugins detail page. **Required for marketplace plugins**<br/>• `raise issue` - sets `Raise an Issue` link on plugins detail page<br/>• `sponsorship` - sets `Sponsor this developer` link on plugins detail page to direct users to how they can support your work',
      }),
    ),
    url: t.Optional(
      t.String({ title: 'url', description: 'URL value to use for this specific link.' }),
    ),
    target: t.Optional(
      t.UnionEnum(['_blank', '_parent', '_self', '_top'], {
        title: 'target',
        description: 'A string that indicates where to display the linked resource',
        default: undefined,
      }),
    ),
  },
  { example: { name: 'name', url: 'url', target: '_blank' } },
)

export const LogosSchema = t.Object(
  {
    small: t.String({
      title: 'small',
      description:
        'Link to the "small" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
    }),
    large: t.String({
      title: 'large',
      description:
        'Link to the "large" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
    }),
  },
  {
    example: { small: 'small', large: 'large' },
    title: 'logos',
    description: 'SVG images that are used as plugin icons.',
  },
)

export const ScreenshotsInnerSchema = t.Object(
  { name: t.Optional(t.String({ title: 'name' })), path: t.Optional(t.String({ title: 'path' })) },
  { example: { path: 'path', name: 'name' } },
)

export const InfoSchema = t.Object(
  {
    author: t.Optional(AuthorSchema),
    build: t.Optional(BuildSchema),
    description: t.Optional(
      t.String({
        title: 'description',
        description:
          'Description of plugin. Used on the plugins page in Grafana and for search on grafana.com.',
      }),
    ),
    keywords: t.Array(t.String(), {
      minItems: 1,
      title: 'keywords',
      description: 'Array of plugin keywords. Used for search on grafana.com.',
    }),
    links: t.Optional(
      t.Array(LinksInner2Schema, {
        title: 'links',
        description:
          "An array of link objects to be displayed on this plugin's project page in the form `{name: 'foo', url: 'http://example.com'}`. **This field is mandatory**. If you leave this field blank, you'll be asked to submit your plugin again.",
      }),
    ),
    logos: LogosSchema,
    screenshots: t.Optional(
      t.Array(ScreenshotsInnerSchema, {
        title: 'screenshots',
        description:
          "An array of screenshot objects in the form `{name: 'bar', path: 'img/screenshot.png'}`.",
      }),
    ),
    updated: t.String({ title: 'updated', description: 'Date when this plugin was built.' }),
    version: t.String({
      title: 'version',
      description: '[SemVer](https://semver.org/) version of this commit, e.g. `6.7.1`.',
    }),
  },
  {
    example: {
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
    title: 'info',
    description:
      "Metadata for the plugin. **Some fields are mandatory**, since they're used on the plugins page in Grafana and/or on grafana.com if the plugin is published. Read the [info section](#info) in detail.",
  },
)

export const PluginsInnerSchema = t.Object(
  {
    id: t.String({ title: 'id' }),
    type: t.UnionEnum(['app', 'datasource', 'panel'], { title: 'type', default: undefined }),
    name: t.String({ title: 'name' }),
  },
  { additionalProperties: t.Unknown(), example: { name: 'name', id: 'id', type: 'app' } },
)

export const ExtensionsSchema = t.Object(
  {
    exposedComponents: t.Optional(
      t.Array(t.String(), {
        title: 'exposedComponents',
        description: 'An array of exposed component ids that this plugin depends on.',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    example: { exposedComponents: ['exposedComponents', 'exposedComponents'] },
    title: 'extensions',
    description: 'Plugin extensions that this plugin depends on.',
  },
)

export const DependenciesSchema = t.Object(
  {
    grafanaVersion: t.Optional(
      t.String({
        title: 'grafanaVersion',
        description:
          '(Deprecated) Required Grafana version for this plugin, e.g. `6.x.x 7.x.x` to denote plugin requires Grafana v6.x.x or v7.x.x.',
      }),
    ),
    grafanaDependency: t.String({
      title: 'grafanaDependency',
      description:
        'Required Grafana version for this plugin. Validated using https://github.com/npm/node-semver.',
    }),
    plugins: t.Optional(
      t.Array(PluginsInnerSchema, {
        title: 'plugins',
        description:
          'An array of required plugins on which this plugin depends. Only non-core (that is, external plugins) have to be specified in this list.',
      }),
    ),
    extensions: t.Optional(ExtensionsSchema),
  },
  {
    example: {
      extensions: { exposedComponents: ['exposedComponents', 'exposedComponents'] },
      plugins: [
        { name: 'name', id: 'id', type: 'app' },
        { name: 'name', id: 'id', type: 'app' },
      ],
      grafanaVersion: 'grafanaVersion',
      grafanaDependency: 'grafanaDependency',
    },
    title: 'dependencies',
    description: 'Dependency information related to Grafana and other plugins.',
  },
)

export const EnterpriseFeaturesSchema = t.Object(
  {
    healthDiagnosticsErrors: t.Optional(
      t.Boolean({
        title: 'healthDiagnosticsErrors',
        description: 'Enable/Disable health diagnostics errors. Requires Grafana >=7.5.5.',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    example: { healthDiagnosticsErrors: true },
    title: 'enterpriseFeatures',
    description: 'Features specific to Grafana Enterprise.',
  },
)

export const IncludesInnerSchema = t.Object(
  {
    uid: t.Optional(
      t.String({ title: 'uid', description: 'Unique identifier of the included resource' }),
    ),
    type: t.UnionEnum(['dashboard', 'datasource', 'page', 'panel'], {
      title: 'type',
      default: undefined,
    }),
    name: t.Optional(t.String({ title: 'name' })),
    component: t.Optional(
      t.String({
        title: 'component',
        description: '(Legacy) The Angular component to use for a page.',
      }),
    ),
    role: t.Optional(
      t.UnionEnum(['Admin', 'Editor', 'Viewer'], {
        title: 'role',
        description: 'The minimum role a user must have to see this page in the navigation menu.',
        default: undefined,
      }),
    ),
    action: t.Optional(
      t.String({
        title: 'action',
        description:
          'The RBAC action a user must have to see this page in the navigation menu. **Warning**: unless the action targets the plugin, only the action is verified, not what it applies to.',
      }),
    ),
    path: t.Optional(t.String({ title: 'path', description: 'Used for app plugins.' })),
    addToNav: t.Optional(
      t.Boolean({ title: 'addToNav', description: 'Add the include to the navigation menu.' }),
    ),
    defaultNav: t.Optional(
      t.Boolean({
        title: 'defaultNav',
        description: 'Page or dashboard when user clicks the icon in the side menu.',
      }),
    ),
    icon: t.Optional(
      t.String({
        title: 'icon',
        description:
          'Icon to use in the side menu. For information on available icon, refer to [Icons Overview](https://developers.grafana.com/ui/latest/index.html?path=/story/docs-overview-icon--icons-overview).',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    example: {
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
  },
)

export const QueryOptionsSchema = t.Object(
  {
    maxDataPoints: t.Optional(
      t.Boolean({
        title: 'maxDataPoints',
        description:
          'For data source plugins. If the `max data points` option should be shown in the query options section in the query editor.',
      }),
    ),
    minInterval: t.Optional(
      t.Boolean({
        title: 'minInterval',
        description:
          'For data source plugins. If the `min interval` option should be shown in the query options section in the query editor.',
      }),
    ),
    cacheTimeout: t.Optional(
      t.Boolean({
        title: 'cacheTimeout',
        description:
          'For data source plugins. If the `cache timeout` option should be shown in the query options section in the query editor.',
      }),
    ),
  },
  {
    example: { maxDataPoints: true, cacheTimeout: true, minInterval: true },
    title: 'queryOptions',
    description:
      "For data source plugins. There is a query options section in the plugin's query editor and these options can be turned on if needed.",
  },
)

export const ParamsSchema = t.Object(
  {
    grant_type: t.Optional(t.String({ title: 'grant_type', description: 'OAuth grant type' })),
    client_id: t.Optional(t.String({ title: 'client_id', description: 'OAuth client ID' })),
    client_secret: t.Optional(
      t.String({
        title: 'client_secret',
        description:
          'OAuth client secret. Usually populated by decrypting the secret from the SecureJson blob.',
      }),
    ),
    resource: t.Optional(t.String({ title: 'resource', description: 'OAuth resource' })),
  },
  {
    additionalProperties: t.Unknown(),
    example: {
      grant_type: 'grant_type',
      resource: 'resource',
      client_secret: 'client_secret',
      client_id: 'client_id',
    },
    title: 'params',
    description: 'Parameters for the token authentication request.',
  },
)

export const TokenAuthSchema = t.Object(
  {
    url: t.Optional(
      t.String({ title: 'url', description: 'URL to fetch the authentication token.' }),
    ),
    scopes: t.Optional(
      t.Array(t.String(), {
        title: 'scopes',
        description: 'The list of scopes that your application should be granted access to.',
      }),
    ),
    params: t.Optional(ParamsSchema),
  },
  {
    example: {
      scopes: ['scopes', 'scopes'],
      params: {
        grant_type: 'grant_type',
        resource: 'resource',
        client_secret: 'client_secret',
        client_id: 'client_id',
      },
      url: 'url',
    },
    title: 'tokenAuth',
    description: 'For data source plugins. Token authentication section used with an OAuth API.',
  },
)

export const Params1Schema = t.Object(
  {
    token_uri: t.Optional(t.String({ title: 'token_uri' })),
    client_email: t.Optional(t.String({ title: 'client_email' })),
    private_key: t.Optional(t.String({ title: 'private_key' })),
  },
  {
    example: { token_uri: 'token_uri', client_email: 'client_email', private_key: 'private_key' },
    title: 'params',
    description: 'Parameters for the JWT token authentication request.',
  },
)

export const JwtTokenAuthSchema = t.Object(
  {
    url: t.Optional(t.String({ title: 'url', description: 'URL to fetch the JWT token.' })),
    scopes: t.Optional(
      t.Array(t.String(), {
        title: 'scopes',
        description: 'The list of scopes that your application should be granted access to.',
      }),
    ),
    params: t.Optional(Params1Schema),
  },
  {
    additionalProperties: t.Unknown(),
    example: {
      scopes: ['scopes', 'scopes'],
      params: { token_uri: 'token_uri', client_email: 'client_email', private_key: 'private_key' },
      url: 'url',
    },
    title: 'jwtTokenAuth',
    description:
      'For data source plugins. Token authentication section used with an JWT OAuth API.',
  },
)

export const UrlParamsInnerSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: 'Name of the URL parameter' })),
    content: t.Optional(t.String({ title: 'content', description: 'Value of the URL parameter' })),
  },
  { example: { name: 'name', content: 'content' } },
)

export const RoutesInnerSchema = t.Object(
  {
    path: t.String({
      title: 'path',
      description:
        'For data source plugins. The route path that is replaced by the route URL field when proxying the call. **Warning**: Don\'t use an empty string ("").',
    }),
    method: t.Optional(
      t.String({
        title: 'method',
        description:
          'For data source plugins. Route method matches the HTTP verb like `GET` or `POST`. Multiple methods can be provided as a comma-separated list.',
      }),
    ),
    url: t.Optional(
      t.String({
        title: 'url',
        description: 'For data source plugins. Route URL is where the request is proxied to.',
      }),
    ),
    reqSignedIn: t.Optional(t.Boolean({ title: 'reqSignedIn' })),
    reqRole: t.Optional(t.String({ title: 'reqRole' })),
    reqAction: t.Optional(
      t.String({
        title: 'reqAction',
        description:
          'The RBAC action a user must have to use this route. **Warning**: unless the action targets the plugin (or a nested datasource plugin), only the action is verified, not what it applies to.',
      }),
    ),
    headers: t.Optional(
      t.Array(t.Unknown(), {
        title: 'headers',
        description:
          'For data source plugins. Route headers adds HTTP headers to the proxied request.',
      }),
    ),
    body: t.Optional(
      t.Record(t.String(), t.Unknown(), {
        title: 'body',
        description:
          'For data source plugins. Route headers set the body content and length to the proxied request.',
      }),
    ),
    tokenAuth: t.Optional(TokenAuthSchema),
    jwtTokenAuth: t.Optional(JwtTokenAuthSchema),
    urlParams: t.Optional(
      t.Array(UrlParamsInnerSchema, {
        title: 'urlParams',
        description: 'Add URL parameters to a proxy route',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const PermissionsInnerSchema = t.Object(
  {
    action: t.Optional(
      t.String({ title: 'action', description: 'Action, for example: `teams:read`.' }),
    ),
    scope: t.Optional(
      t.String({
        title: 'scope',
        description: 'The scope that the plugin needs to access e.g: `teams:*`.',
      }),
    ),
  },
  { example: { scope: 'scope', action: 'action' } },
)

export const IamSchema = t.Object(
  {
    permissions: t.Optional(
      t.Array(PermissionsInnerSchema, {
        title: 'permissions',
        description:
          'Permissions are the permissions that the plugin needs its associated service account to have to query Grafana.',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    example: {
      permissions: [
        { scope: 'scope', action: 'action' },
        { scope: 'scope', action: 'action' },
      ],
    },
    title: 'iam',
    description:
      "Grafana reads the Identity and Access Management section and initializes a service account for the plugin, with a tailored set of [Grafana RBAC permissions](https://grafana.com/docs/grafana/latest/administration/roles-and-permissions/access-control/custom-role-actions-scopes/#rbac-permissions-actions-and-scopes). Grafana will share the service account's bearer token with the plugin backend using the `GF_PLUGIN_APP_CLIENT_SECRET` environment variable. Requires Grafana version 10.3.0 or later. Currently, this is behind the `externalServiceAccounts` feature toggle. To try this feature out, follow this [guide](https://grafana.com/developers/plugin-tools/how-to-guides/app-plugins/implement-rbac-in-app-plugins).",
  },
)

export const PermissionsInner1Schema = t.Object(
  {
    action: t.Optional(t.String({ title: 'action' })),
    scope: t.Optional(t.String({ title: 'scope' })),
  },
  { example: { scope: 'scope', action: 'action' } },
)

export const RoleSchema = t.Object(
  {
    name: t.Optional(t.String({ title: 'name', description: 'Display name of the role.' })),
    description: t.Optional(
      t.String({ title: 'description', description: 'Describes the aim of the role.' }),
    ),
    permissions: t.Optional(
      t.Array(PermissionsInner1Schema, {
        title: 'permissions',
        description: 'RBAC permission on the plugin.',
      }),
    ),
  },
  {
    example: {
      permissions: [
        { scope: 'scope', action: 'action' },
        { scope: 'scope', action: 'action' },
      ],
      name: 'name',
      description: 'description',
    },
    title: 'role',
    description:
      "A role groups your plugin's related RBAC permissions (ex: `Projects Admin` would group permissions to create, read, write and delete projects). The RBAC actions defined in your role must start with your plugin `id` (ex: `grafana-test-app.projects:read`).",
  },
)

export const RolesInnerSchema = t.Object(
  {
    role: t.Optional(RoleSchema),
    grants: t.Optional(
      t.Array(t.String(), {
        title: 'grants',
        description:
          'Default assignments of the role to Grafana basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`).',
      }),
    ),
  },
  {
    example: {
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
  },
)

export const AddedComponentsInnerSchema = t.Object(
  {
    targets: t.Array(t.String(), {
      title: 'targets',
      description:
        'The extension point ids your plugin registers the extension to, e.g. `["grafana/user/profile/tab"]`',
    }),
    title: t.String({ title: 'title', description: 'The title of your component extension.' }),
    description: t.Optional(
      t.String({
        title: 'description',
        description: 'Additional information about your component extension.',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    example: { description: 'description', title: 'title', targets: ['targets', 'targets'] },
  },
)

export const AddedLinksInnerSchema = t.Object(
  {
    targets: t.Array(t.String(), {
      title: 'targets',
      description:
        'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
    }),
    title: t.String({ title: 'title', description: 'The title of your link extension.' }),
    description: t.Optional(
      t.String({
        title: 'description',
        description: 'Additional information about your link extension.',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    example: { description: 'description', title: 'title', targets: ['targets', 'targets'] },
  },
)

export const AddedFunctionsInnerSchema = t.Object(
  {
    targets: t.Array(t.String(), {
      title: 'targets',
      description:
        'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
    }),
    title: t.String({ title: 'title', description: 'The title of your function extension.' }),
    description: t.Optional(
      t.String({
        title: 'description',
        description: 'Additional information about your function extension.',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    example: { description: 'description', title: 'title', targets: ['targets', 'targets'] },
  },
)

export const ExposedComponentsInnerSchema = t.Object(
  {
    id: t.String({
      title: 'id',
      description:
        'A unique identifier for your exposed component. This is used to reference the component in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-component/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/exposed-component/v1`.',
    }),
    title: t.Optional(
      t.String({ title: 'title', description: 'The title of your exposed component.' }),
    ),
    description: t.Optional(
      t.String({
        title: 'description',
        description: 'Additional information about your exposed component.',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    example: { description: 'description', id: 'id', title: 'title' },
  },
)

export const ExtensionPointsInnerSchema = t.Object(
  {
    id: t.String({
      title: 'id',
      description:
        'A unique identifier for your extension point. This is used to reference the extension point in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-my-extension-point/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/extension-point/v1`.',
    }),
    title: t.Optional(
      t.String({ title: 'title', description: 'The title of your extension point.' }),
    ),
    description: t.Optional(
      t.String({
        title: 'description',
        description: 'Additional information about your extension point.',
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    example: { description: 'description', id: 'id', title: 'title' },
  },
)

export const Extensions1Schema = t.Object(
  {
    addedComponents: t.Optional(
      t.Array(AddedComponentsInnerSchema, {
        title: 'addedComponents',
        description:
          "This list must contain all component extensions that your plugin registers to other extension points using [`.addComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addcomponent). **Components that are not listed here won't work.**",
      }),
    ),
    addedLinks: t.Optional(
      t.Array(AddedLinksInnerSchema, {
        title: 'addedLinks',
        description:
          "This list must contain all link extensions that your plugin registers to other extension points using [`.addLink()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addlink). **Links that are not listed here won't work.**",
      }),
    ),
    addedFunctions: t.Optional(
      t.Array(AddedFunctionsInnerSchema, {
        title: 'addedFunctions',
        description:
          "This list must contain all function extensions that your plugin registers to other extension points using [`.addedFunctions()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addfunction). **Functions that are not listed here won't work.**",
      }),
    ),
    exposedComponents: t.Optional(
      t.Array(ExposedComponentsInnerSchema, {
        title: 'exposedComponents',
        description:
          "This list must contain all components that your plugin exposes using [`.exposeComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#exposecomponent). **Components that are not listed here won't work.**",
      }),
    ),
    extensionPoints: t.Optional(
      t.Array(ExtensionPointsInnerSchema, {
        title: 'extensionPoints',
        description:
          "This list must contain all extension points that your plugin defines using [`usePluginLinks()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#usepluginlinks) or [`usePluginComponents()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#useplugincomponents). **Extension points that are not listed in here won't work.**",
      }),
    ),
  },
  {
    additionalProperties: t.Unknown(),
    example: {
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
    title: 'extensions',
    description:
      'Plugin extensions are a way to extend either the UI of core Grafana or other plugins.',
  },
)

export const JsonSchema = t.Object(
  {
    id: t.String({
      title: 'id',
      description:
        'Unique name of the plugin. If the plugin is published on grafana.com, then the plugin `id` has to follow the naming conventions.',
    }),
    type: t.UnionEnum(['app', 'datasource', 'panel', 'renderer'], {
      title: 'type',
      description: 'Plugin type.',
      default: undefined,
    }),
    info: InfoSchema,
    name: t.String({
      title: 'name',
      description: 'Human-readable name of the plugin that is shown to the user in the UI.',
    }),
    dependencies: DependenciesSchema,
    $schema: t.Optional(
      t.String({
        title: '$schema',
        description:
          'Schema definition for the plugin.json file. Used primarily for schema validation.',
      }),
    ),
    alerting: t.Optional(
      t.Boolean({
        title: 'alerting',
        description:
          'For data source plugins, if the plugin supports alerting. Requires `backend` to be set to `true`.',
      }),
    ),
    annotations: t.Optional(
      t.Boolean({
        title: 'annotations',
        description: 'For data source plugins, if the plugin supports annotation queries.',
      }),
    ),
    autoEnabled: t.Optional(
      t.Boolean({
        title: 'autoEnabled',
        description:
          'Set to true for app plugins that should be enabled and pinned to the navigation bar in all orgs.',
      }),
    ),
    backend: t.Optional(
      t.Boolean({ title: 'backend', description: 'If the plugin has a backend component.' }),
    ),
    buildMode: t.Optional(
      t.String({
        title: 'buildMode',
        description:
          'The build mode of the plugin. This field is set automatically at build time, so it should not be provided manually.',
      }),
    ),
    builtIn: t.Optional(
      t.Boolean({
        title: 'builtIn',
        description:
          "[internal only] Indicates whether the plugin is developed and shipped as part of Grafana. Also known as a 'core plugin'.",
      }),
    ),
    category: t.Optional(
      t.String({
        title: 'category',
        description:
          'Plugin category used on the Add new connection page. Can be one from the list: "tsdb", "logging", "cloud", "tracing", "profiling", "sql", "enterprise", "iot", "other", empty string or custom string',
      }),
    ),
    docsPath: t.Optional(
      t.String({
        title: 'docsPath',
        description: 'Path to the directory containing plugin documentation.',
      }),
    ),
    enterpriseFeatures: t.Optional(EnterpriseFeaturesSchema),
    executable: t.Optional(
      t.String({
        title: 'executable',
        description:
          'The first part of the file name of the backend component executable. There can be multiple executables built for different operating system and architecture. Grafana will check for executables named `<executable>_<$GOOS>_<lower case $GOARCH><.exe for Windows>`, e.g. `plugin_linux_amd64`. Combination of $GOOS and $GOARCH can be found here: https://golang.org/doc/install/source#environment.',
      }),
    ),
    hideFromList: t.Optional(
      t.Boolean({
        title: 'hideFromList',
        description:
          "[internal only] Excludes the plugin from listings in Grafana's UI. Only allowed for `builtIn` plugins.",
      }),
    ),
    includes: t.Optional(
      t.Array(IncludesInnerSchema, {
        title: 'includes',
        description: 'Resources to include in plugin.',
      }),
    ),
    logs: t.Optional(
      t.Boolean({
        title: 'logs',
        description:
          'For data source plugins, if the plugin supports logs. It may be used to filter logs only features.',
      }),
    ),
    metrics: t.Optional(
      t.Boolean({
        title: 'metrics',
        description:
          'For data source plugins, if the plugin supports metric queries. Used to enable the plugin in the panel editor.',
      }),
    ),
    mixed: t.Optional(
      t.Boolean({
        title: 'mixed',
        description:
          "[internal only] For data source plugins, marks the plugin as a 'mixed' data source — one whose queries each carry their own `datasource` reference and are delegated to other data sources. When `true`, Grafana preserves the per-query `datasource` field instead of overwriting it with the plugin's own ref. Used by the built-in `-- Mixed --` data source. Setting this on a regular data source plugin will break query routing.",
      }),
    ),
    multiValueFilterOperators: t.Optional(
      t.Boolean({
        title: 'multiValueFilterOperators',
        description:
          'For data source plugins, if the plugin supports multi value operators in filters.',
      }),
    ),
    pascalName: t.Optional(
      t.String({
        title: 'pascalName',
        description:
          '[internal only] The PascalCase name for the plugin. Used for creating machine-friendly identifiers, typically in code generation. If not provided, defaults to name, but title-cased and sanitized (only alphabetical characters allowed).',
      }),
    ),
    preload: t.Optional(
      t.Boolean({
        title: 'preload',
        description:
          'Initialize plugin on startup. By default, the plugin initializes on first use, but when preload is set to true the plugin loads when the Grafana web app loads the first time. Only applicable to app plugins. When setting to `true`, implement [frontend code splitting](https://grafana.com/developers/plugin-tools/get-started/best-practices#app-plugins) to minimise performance implications.',
      }),
    ),
    suggestions: t.Optional(
      t.Boolean({
        title: 'suggestions',
        description:
          "For panel plugins. If set to true, the plugin's suggestions supplier will be invoked and any suggestions returned will be included in the Suggestions pane in the Panel Editor.",
      }),
    ),
    queryOptions: t.Optional(QueryOptionsSchema),
    routes: t.Optional(
      t.Array(RoutesInnerSchema, {
        title: 'routes',
        description:
          'For data source plugins. Proxy routes used for plugin authentication and adding headers to HTTP requests made by the plugin. For more information, refer to [Authentication for data source plugins](https://grafana.com/developers/plugin-tools/how-to-guides/data-source-plugins/add-authentication-for-data-source-plugins).',
      }),
    ),
    skipDataQuery: t.Optional(
      t.Boolean({
        title: 'skipDataQuery',
        description: 'For panel plugins. Hides the query editor.',
      }),
    ),
    skipDefaultQuery: t.Optional(
      t.Boolean({
        title: 'skipDefaultQuery',
        description:
          'Alpha. For panel plugins, suppress the automatic starter query while allowing users to add queries explicitly. If both skipDataQuery and skipDefaultQuery are true, skipDataQuery takes precedence.',
      }),
    ),
    state: t.Optional(
      t.UnionEnum(['alpha', 'beta', 'deprecated', 'stable'], {
        title: 'state',
        description: 'Describes plugins life cycle status',
        default: undefined,
      }),
    ),
    streaming: t.Optional(
      t.Boolean({
        title: 'streaming',
        description:
          'For data source plugins, if the plugin supports streaming. Used in Explore to start live streaming.',
      }),
    ),
    tracing: t.Optional(
      t.Boolean({
        title: 'tracing',
        description:
          'For data source plugins, if the plugin supports tracing. Used for example to link logs (e.g. Loki logs) with tracing plugins.',
      }),
    ),
    iam: t.Optional(IamSchema),
    roles: t.Optional(
      t.Array(RolesInnerSchema, {
        title: 'roles',
        description:
          'List of RBAC roles defined by the plugin and their default assignments to basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`). Requires Grafana version 9.4.0 or later.',
      }),
    ),
    extensions: t.Optional(Extensions1Schema),
    languages: t.Optional(
      t.Array(t.String(), {
        title: 'languages',
        description:
          'The list of languages supported by the plugin. Each entry should be a locale identifier in the format `language-COUNTRY`, for example `en-US`, `es-ES`, or `de-DE`.',
      }),
    ),
  },
  {
    example: {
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
    title: 'json',
    description:
      'The `plugin.json` file is required for all plugins. When Grafana starts, it scans the plugin folders and mounts every folder that contains a `plugin.json` file unless the folder contains a subfolder named `dist`. In that case, Grafana mounts the `dist` folder instead.',
  },
)

export const ManagedSchema = t.Object(
  {
    enabled: t.Boolean({ title: 'enabled' }),
    strategy: t.Optional(t.String({ title: 'strategy' })),
  },
  { example: { strategy: 'strategy', enabled: true }, title: 'managed' },
)

export const FormattedApiPluginSchema = t.Object(
  {
    status: t.String({ title: 'status' }),
    id: t.Number({ title: 'id' }),
    typeId: t.Number({ title: 'typeId' }),
    typeName: t.String({ title: 'typeName' }),
    typeCode: t.String({ title: 'typeCode' }),
    slug: t.String({ title: 'slug' }),
    name: t.String({ title: 'name' }),
    description: t.String({ title: 'description' }),
    version: t.String({ title: 'version' }),
    versionStatus: t.String({ title: 'versionStatus' }),
    versionSignatureType: t.String({ title: 'versionSignatureType' }),
    versionDistributionType: t.String({ title: 'versionDistributionType' }),
    versionSignedByOrg: t.String({ title: 'versionSignedByOrg' }),
    versionSignedByOrgName: t.String({ title: 'versionSignedByOrgName' }),
    userId: t.Number({ title: 'userId' }),
    orgId: t.Number({ title: 'orgId' }),
    orgName: t.String({ title: 'orgName' }),
    orgSlug: t.String({ title: 'orgSlug' }),
    orgUrl: t.String({ title: 'orgUrl' }),
    url: t.String({ title: 'url' }),
    createdAt: t.String({ title: 'createdAt' }),
    updatedAt: t.String({ title: 'updatedAt' }),
    releaseCountLastYear: t.Optional(t.Number({ title: 'releaseCountLastYear' })),
    activeInstances: t.Optional(t.Union([t.Number({ title: 'activeInstances' }), t.Null()])),
    downloads: t.Number({ title: 'downloads' }),
    verified: t.Boolean({ title: 'verified' }),
    featured: t.Number({ title: 'featured' }),
    internal: t.Boolean({ title: 'internal' }),
    downloadSlug: t.String({ title: 'downloadSlug' }),
    popularity: t.Number({ title: 'popularity' }),
    datasourceQueryCount: t.Optional(
      t.Union([t.Number({ title: 'datasourceQueryCount' }), t.Null()]),
    ),
    signatureType: t.String({ title: 'signatureType' }),
    packages: t.Object({}, { title: 'packages' }),
    links: t.Array(LinksInnerSchema, { title: 'links' }),
    angularDetected: t.Boolean({ title: 'angularDetected' }),
    licenseUrl: t.Optional(t.String({ title: 'licenseUrl' })),
    documentationUrl: t.Optional(t.String({ title: 'documentationUrl' })),
    json: t.Optional(JsonSchema),
    category: t.Optional(t.String({ title: 'category' })),
    managed: t.Optional(ManagedSchema),
    hasDocumentation: t.Optional(t.Boolean({ title: 'hasDocumentation' })),
    prices: t.Optional(t.Object({}, { title: 'prices' })),
  },
  {
    example: {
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
  },
)

export const FormattedApiStackRegionAnyOfSchema = t.Object(
  {
    id: t.Number({ title: 'id' }),
    status: t.String({ title: 'status' }),
    visibility: t.String({ title: 'visibility' }),
    slug: t.String({ title: 'slug' }),
    name: t.String({ title: 'name' }),
    publicName: t.String({ title: 'publicName' }),
    description: t.String({ title: 'description' }),
    provider: t.UnionEnum(['aws', 'azure', 'fedramp-palantir', 'gcp', 'metal'], {
      title: 'provider',
      default: undefined,
    }),
    createdAt: t.String({ title: 'createdAt' }),
    updatedAt: t.Union([t.String({ title: 'updatedAt' }), t.Null()]),
    sortOrder: t.Number({ title: 'sortOrder' }),
  },
  {
    example: {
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
  },
)

export const PdcPrivateConnectivityInfoAnyOfSchema = t.Union([
  t.Object({
    privateDNS: t.String({ title: 'privateDNS' }),
    serviceName: t.String({ title: 'serviceName' }),
    regions: t.Optional(t.Array(t.String(), { title: 'regions' })),
    endpointName: t.Optional(t.String({ title: 'endpointName' })),
    serviceId: t.Optional(t.String({ title: 'serviceId' })),
    availabilityZones: t.Optional(t.Array(t.String(), { title: 'availabilityZones' })),
    availabilityZoneIds: t.Optional(t.Array(t.String(), { title: 'availabilityZoneIds' })),
  }),
  t.Null(),
])

export const PdcPrivateConnectivityInfoAnyOf1Schema = t.Union([
  t.Object({
    serviceAttachment: t.String({ title: 'serviceAttachment' }),
    domainNames: t.Array(t.String(), { title: 'domainNames' }),
    endpointName: t.String({ title: 'endpointName' }),
  }),
  t.Null(),
])

export const PdcPrivateConnectivityInfoAnyOf2Schema = t.Union([
  t.Object({
    alias: t.String({ title: 'alias' }),
    endpointName: t.Optional(t.String({ title: 'endpointName' })),
  }),
  t.Null(),
])

export const ApiAnyOfSchema = t.Object({
  privateDNS: t.String({ title: 'privateDNS' }),
  serviceName: t.String({ title: 'serviceName' }),
  regions: t.Optional(t.Array(t.String(), { title: 'regions' })),
  endpointName: t.Optional(t.String({ title: 'endpointName' })),
  serviceId: t.Optional(t.String({ title: 'serviceId' })),
  availabilityZones: t.Optional(t.Array(t.String(), { title: 'availabilityZones' })),
  availabilityZoneIds: t.Optional(t.Array(t.String(), { title: 'availabilityZoneIds' })),
})

export const ApiAnyOf1Schema = t.Object({
  serviceAttachment: t.String({ title: 'serviceAttachment' }),
  domainNames: t.Array(t.String(), { title: 'domainNames' }),
  endpointName: t.String({ title: 'endpointName' }),
})

export const ApiAnyOf2Schema = t.Object({
  alias: t.String({ title: 'alias' }),
  endpointName: t.Optional(t.String({ title: 'endpointName' })),
})

export const ApiSchema = t.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema], {
  title: 'api',
})

export const GatewaySchema = t.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema], {
  title: 'gateway',
})

export const PdcPrivateConnectivityInfoAnyOf3Schema = t.Union([
  t.Object({ api: ApiSchema, gateway: GatewaySchema }),
  t.Null(),
])

export const MimirSchema = t.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema], {
  title: 'mimir',
})

export const GraphiteSchema = t.Union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema], {
  title: 'graphite',
})

export const OtlpSchema = t.Union(
  [
    PdcPrivateConnectivityInfoAnyOfSchema,
    PdcPrivateConnectivityInfoAnyOf1Schema,
    PdcPrivateConnectivityInfoAnyOf2Schema,
  ],
  { title: 'otlp' },
)

export const PdcPrivateConnectivityInfoAnyOf4Schema = t.Union([
  t.Object({
    mimir: MimirSchema,
    graphite: t.Optional(GraphiteSchema),
    otlp: t.Optional(OtlpSchema),
  }),
  t.Null(),
])

export const PdcPrivateConnectivityInfoSchema = t.Union(
  [
    PdcPrivateConnectivityInfoAnyOfSchema,
    PdcPrivateConnectivityInfoAnyOf1Schema,
    PdcPrivateConnectivityInfoAnyOf2Schema,
    PdcPrivateConnectivityInfoAnyOf3Schema,
    PdcPrivateConnectivityInfoAnyOf4Schema,
  ],
  { title: 'pdcPrivateConnectivityInfo' },
)

export const OtlpPrivateConnectivityInfoSchema = t.Union(
  [
    PdcPrivateConnectivityInfoAnyOfSchema,
    PdcPrivateConnectivityInfoAnyOf1Schema,
    PdcPrivateConnectivityInfoAnyOf2Schema,
    PdcPrivateConnectivityInfoAnyOf3Schema,
    PdcPrivateConnectivityInfoAnyOf4Schema,
  ],
  { title: 'otlpPrivateConnectivityInfo' },
)

export const FormattedApiStackRegionAnyOf1Schema = t.Object({
  stackStateServiceUrl: t.String({ title: 'stackStateServiceUrl' }),
  syntheticMonitoringApiUrl: t.String({ title: 'syntheticMonitoringApiUrl' }),
  insightsApiUrl: t.String({ title: 'insightsApiUrl' }),
  integrationsApiUrl: t.String({ title: 'integrationsApiUrl' }),
  hostedExportersApiUrl: t.String({ title: 'hostedExportersApiUrl' }),
  machineLearningApiUrl: t.String({ title: 'machineLearningApiUrl' }),
  llmGatewayUrl: t.String({ title: 'llmGatewayUrl' }),
  assistantUrl: t.String({ title: 'assistantUrl' }),
  sigilUrl: t.String({ title: 'sigilUrl' }),
  agentO11YUrl: t.String({ title: 'agentO11YUrl' }),
  workflowEngineUrl: t.String({ title: 'workflowEngineUrl' }),
  mobileGatewayUrl: t.String({ title: 'mobileGatewayUrl' }),
  slackServiceUrl: t.String({ title: 'slackServiceUrl' }),
  sensitiveDataUrl: t.String({ title: 'sensitiveDataUrl' }),
  incidentApiUrl: t.String({ title: 'incidentApiUrl' }),
  oncallApiUrl: t.String({ title: 'oncallApiUrl' }),
  faroEndpointUrl: t.String({ title: 'faroEndpointUrl' }),
  pdcClusterSlug: t.String({ title: 'pdcClusterSlug' }),
  pdcHostname: t.String({ title: 'pdcHostname' }),
  pdcPrivateConnectivityInfo: PdcPrivateConnectivityInfoSchema,
  otlpHttpUrl: t.Union([t.String({ title: 'otlpHttpUrl' }), t.Null()]),
  otlpPrivateConnectivityInfo: OtlpPrivateConnectivityInfoSchema,
  authApiUrl: t.String({ title: 'authApiUrl' }),
  authApiTokenSet: t.Boolean({ title: 'authApiTokenSet' }),
  hgClusterId: t.Number({ title: 'hgClusterId' }),
  hgClusterSlug: t.String({ title: 'hgClusterSlug' }),
  hgClusterName: t.String({ title: 'hgClusterName' }),
  hgClusterUrl: t.String({ title: 'hgClusterUrl' }),
  hmPromClusterId: t.Number({ title: 'hmPromClusterId' }),
  hmPromClusterSlug: t.String({ title: 'hmPromClusterSlug' }),
  hmPromClusterName: t.String({ title: 'hmPromClusterName' }),
  hmPromClusterUrl: t.String({ title: 'hmPromClusterUrl' }),
  hmGraphiteClusterId: t.Number({ title: 'hmGraphiteClusterId' }),
  hmGraphiteClusterSlug: t.String({ title: 'hmGraphiteClusterSlug' }),
  hmGraphiteClusterName: t.String({ title: 'hmGraphiteClusterName' }),
  hmGraphiteClusterUrl: t.String({ title: 'hmGraphiteClusterUrl' }),
  hlClusterId: t.Number({ title: 'hlClusterId' }),
  hlClusterSlug: t.String({ title: 'hlClusterSlug' }),
  hlClusterName: t.String({ title: 'hlClusterName' }),
  hlClusterUrl: t.String({ title: 'hlClusterUrl' }),
  amClusterId: t.Number({ title: 'amClusterId' }),
  amClusterSlug: t.String({ title: 'amClusterSlug' }),
  amClusterName: t.String({ title: 'amClusterName' }),
  amClusterUrl: t.String({ title: 'amClusterUrl' }),
  htClusterId: t.Number({ title: 'htClusterId' }),
  htClusterSlug: t.String({ title: 'htClusterSlug' }),
  htClusterName: t.String({ title: 'htClusterName' }),
  htClusterUrl: t.String({ title: 'htClusterUrl' }),
  hpClusterId: t.Number({ title: 'hpClusterId' }),
  hpClusterSlug: t.String({ title: 'hpClusterSlug' }),
  hpClusterName: t.String({ title: 'hpClusterName' }),
  hpClusterUrl: t.String({ title: 'hpClusterUrl' }),
  agmClusterId: t.Number({ title: 'agmClusterId' }),
  agmClusterSlug: t.String({ title: 'agmClusterSlug' }),
  agmClusterName: t.String({ title: 'agmClusterName' }),
  agmClusterUrl: t.String({ title: 'agmClusterUrl' }),
  assertsGraphClusterId: t.Number({ title: 'assertsGraphClusterId' }),
  assertsGraphClusterSlug: t.String({ title: 'assertsGraphClusterSlug' }),
  assertsGraphClusterName: t.String({ title: 'assertsGraphClusterName' }),
  assertsGraphClusterApiUrl: t.Optional(
    t.Union([t.String({ title: 'assertsGraphClusterApiUrl' }), t.Null()]),
  ),
  providerRegion: t.String({ title: 'providerRegion' }),
  isStub: t.Boolean({ title: 'isStub' }),
  geoLocation: t.Optional(t.Array(t.Number(), { title: 'geoLocation' })),
  countryCode: t.Optional(t.String({ title: 'countryCode' })),
  complete: t.Boolean({ title: 'complete' }),
  readyForStacks: t.Boolean({ title: 'readyForStacks' }),
  labels: t.Optional(t.Object({}, { title: 'labels' })),
  id: t.Number({ title: 'id' }),
  status: t.String({ title: 'status' }),
  visibility: t.String({ title: 'visibility' }),
  slug: t.String({ title: 'slug' }),
  name: t.String({ title: 'name' }),
  publicName: t.String({ title: 'publicName' }),
  description: t.String({ title: 'description' }),
  provider: t.UnionEnum(['aws', 'azure', 'fedramp-palantir', 'gcp', 'metal'], {
    title: 'provider',
    default: undefined,
  }),
  createdAt: t.String({ title: 'createdAt' }),
  updatedAt: t.Union([t.String({ title: 'updatedAt' }), t.Null()]),
  sortOrder: t.Number({ title: 'sortOrder' }),
})

export const FormattedApiStackRegionSchema = t.Union([
  FormattedApiStackRegionAnyOfSchema,
  FormattedApiStackRegionAnyOf1Schema,
])

export const FormattedOrgMembershipMarketplaceSubscriptionSchema = t.Union([
  t.Object(
    {
      provider: t.UnionEnum(['aws', 'azure', 'gcp'], { title: 'provider', default: undefined }),
      isLegacy: t.Boolean({ title: 'isLegacy' }),
    },
    { example: { isLegacy: true, provider: 'aws' } },
  ),
  t.Null(),
])

export const FormattedOrgMembershipGrafanaStaffAccessSchema = t.Union([
  t.Object(
    {
      accessExpiresAt: t.Date({ title: 'accessExpiresAt' }),
      ticketId: t.Optional(t.Union([t.String({ title: 'ticketId' }), t.Null()])),
      publicReason: t.Optional(t.Union([t.String({ title: 'publicReason' }), t.Null()])),
    },
    {
      example: {
        publicReason: 'publicReason',
        accessExpiresAt: '2000-01-23T04:56:07.000+00:00',
        ticketId: 'ticketId',
      },
    },
  ),
  t.Null(),
])

export const FormattedOrgMembershipSchema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'id' }),
    orgId: t.Integer({ maximum: 9007199254740991, title: 'orgId' }),
    userId: t.Integer({ maximum: 9007199254740991, title: 'userId' }),
    status: t.Number({ title: 'status' }),
    createdAt: t.String({ title: 'createdAt' }),
    updatedAt: t.Union([t.String({ title: 'updatedAt' }), t.Null()]),
    defaultOrg: t.Number({ title: 'defaultOrg' }),
    role: t.UnionEnum(['Admin', 'Editor', 'None', 'SSO Access', 'Viewer'], {
      title: 'role',
      default: undefined,
    }),
    privacy: t.Number({ title: 'privacy' }),
    billing: t.Number({ title: 'billing' }),
    security: t.Number({ title: 'security' }),
    createdBy: t.String({ title: 'createdBy' }),
    updatedBy: t.String({ title: 'updatedBy' }),
    orgName: t.String({ title: 'orgName' }),
    orgSlug: t.String({ title: 'orgSlug' }),
    orgUrl: t.String({ title: 'orgUrl' }),
    grafanaCloud: t.UnionEnum([0, 1, 11, 2, 31, 4, 41, 6, 9], {
      title: 'grafanaCloud',
      default: undefined,
    }),
    resellerId: t.Union([t.Number({ title: 'resellerId' }), t.Null()]),
    contractTypeId: t.UnionEnum([0, 1, 2], { title: 'contractTypeId', default: undefined }),
    allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
    hlUsage: t.Number({ title: 'hlUsage' }),
    hmCurrentGraphiteUsage: t.Number({ title: 'hmCurrentGraphiteUsage' }),
    hmCurrentPrometheusUsage: t.Number({ title: 'hmCurrentPrometheusUsage' }),
    hgDatasourceCnts: t.String({ title: 'hgDatasourceCnts' }),
    userFirstName: t.String({ title: 'userFirstName' }),
    userLastName: t.String({ title: 'userLastName' }),
    userUsername: t.String({ title: 'userUsername' }),
    userStatus: t.Optional(
      t.UnionEnum(['active', 'deleted', 'pending', 'unknown'], {
        title: 'userStatus',
        default: undefined,
      }),
    ),
    userEmail: t.String({ title: 'userEmail' }),
    userName: t.String({ title: 'userName' }),
    subscriptions: SubscriptionsSchema,
    marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
    mfaEnabled: t.Optional(t.Boolean({ title: 'mfaEnabled' })),
    extraPermissions: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'accesspolicies:write',
            'orgs:read',
            'support-ticket-comments:write',
            'support-tickets:read',
            'support-tickets:write',
          ],
          { default: undefined },
        ),
        { title: 'extraPermissions' },
      ),
    ),
    grafanaStaffAccess: t.Optional(FormattedOrgMembershipGrafanaStaffAccessSchema),
  },
  {
    example: {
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
  },
)

export const MarketplaceLicenseRenewalResponseSchema = t.Object(
  { token: t.String({ title: 'token' }) },
  { example: { token: 'token' } },
)

export const ItemsInnerSchema = t.Object(
  { month: t.Number({ title: 'month' }), year: t.Number({ title: 'year' }) },
  { example: { month: 0.8008281904610115, year: 6.027456183070403 } },
)

export const OrgBilledUsageHistorySchema = t.Object(
  {
    $schema: t.Optional(
      t.String({ title: '$schema', description: 'A URL to the JSON Schema for this object.' }),
    ),
    items: t.Array(ItemsInnerSchema, { title: 'items' }),
  },
  {
    example: {
      $schema: '$schema',
      items: [
        { month: 0.8008281904610115, year: 6.027456183070403 },
        { month: 0.8008281904610115, year: 6.027456183070403 },
      ],
    },
  },
)

export const ItemsInner1Schema = t.Object(
  {
    id: t.Integer({ maximum: 9007199254740991, title: 'id' }),
    orgId: t.Integer({ maximum: 9007199254740991, title: 'orgId' }),
    userId: t.Integer({ maximum: 9007199254740991, title: 'userId' }),
    status: t.Number({ title: 'status' }),
    createdAt: t.String({ title: 'createdAt' }),
    updatedAt: t.Union([t.String({ title: 'updatedAt' }), t.Null()]),
    defaultOrg: t.Number({ title: 'defaultOrg' }),
    role: t.UnionEnum(['Admin', 'Editor', 'None', 'SSO Access', 'Viewer'], {
      title: 'role',
      default: undefined,
    }),
    privacy: t.Number({ title: 'privacy' }),
    billing: t.Number({ title: 'billing' }),
    security: t.Number({ title: 'security' }),
    createdBy: t.String({ title: 'createdBy' }),
    updatedBy: t.String({ title: 'updatedBy' }),
    orgName: t.String({ title: 'orgName' }),
    orgSlug: t.String({ title: 'orgSlug' }),
    orgUrl: t.String({ title: 'orgUrl' }),
    grafanaCloud: t.UnionEnum([0, 1, 11, 2, 31, 4, 41, 6, 9], {
      title: 'grafanaCloud',
      default: undefined,
    }),
    resellerId: t.Union([t.Number({ title: 'resellerId' }), t.Null()]),
    contractTypeId: t.UnionEnum([0, 1, 2], { title: 'contractTypeId', default: undefined }),
    allowGCloudTrial: t.Boolean({ title: 'allowGCloudTrial' }),
    hlUsage: t.Number({ title: 'hlUsage' }),
    hmCurrentGraphiteUsage: t.Number({ title: 'hmCurrentGraphiteUsage' }),
    hmCurrentPrometheusUsage: t.Number({ title: 'hmCurrentPrometheusUsage' }),
    hgDatasourceCnts: t.String({ title: 'hgDatasourceCnts' }),
    userFirstName: t.String({ title: 'userFirstName' }),
    userLastName: t.String({ title: 'userLastName' }),
    userUsername: t.String({ title: 'userUsername' }),
    userStatus: t.Optional(
      t.UnionEnum(['active', 'deleted', 'pending', 'unknown'], {
        title: 'userStatus',
        default: undefined,
      }),
    ),
    userEmail: t.String({ title: 'userEmail' }),
    userName: t.String({ title: 'userName' }),
    subscriptions: SubscriptionsSchema,
    marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
    mfaEnabled: t.Optional(t.Boolean({ title: 'mfaEnabled' })),
    extraPermissions: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'accesspolicies:write',
            'orgs:read',
            'support-ticket-comments:write',
            'support-tickets:read',
            'support-tickets:write',
          ],
          { default: undefined },
        ),
        { title: 'extraPermissions' },
      ),
    ),
    grafanaStaffAccess: t.Optional(FormattedOrgMembershipGrafanaStaffAccessSchema),
  },
  {
    example: {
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
  },
)

export const OrgMemberListResponseSchema = t.Object(
  {
    total: t.Optional(t.Number({ title: 'total' })),
    pages: t.Optional(t.Number({ title: 'pages' })),
    page: t.Optional(t.Number({ title: 'page' })),
    perPage: t.Optional(t.Number({ title: 'perPage' })),
    totalCount: t.Optional(t.Number({ title: 'totalCount' })),
    orderBy: t.Optional(t.String({ title: 'orderBy' })),
    direction: t.Optional(t.String({ title: 'direction' })),
    cursor: t.Optional(t.Number({ title: 'cursor' })),
    nextCursor: t.Optional(t.Number({ title: 'nextCursor' })),
    items: t.Array(ItemsInner1Schema, { title: 'items' }),
    links: t.Array(LinksInnerSchema, { title: 'links' }),
  },
  {
    example: {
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
  },
)

export const StackRegionV1Schema = t.Object(
  {
    description: t.Union([t.String(), t.Null()]),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'id of the region' }),
    name: t.String(),
    provider: t.String(),
    publicName: t.Union([t.String(), t.Null()]),
    slug: t.String({ description: 'slug of the region' }),
    visibility: t.UnionEnum(['public', 'private', 'customer-restricted'], { default: undefined }),
  },
  { additionalProperties: false },
)

export const APIListResponseStackRegionV1Schema = t.Object(
  { items: t.Union([t.Array(StackRegionV1Schema), t.Null()]) },
  { additionalProperties: false },
)

export const BasicPrivateConnectivityInfoSchema = t.Object(
  {
    alias: t.Optional(t.String()),
    availabilityZoneIds: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    availabilityZones: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    domainNames: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    endpointName: t.Optional(t.String()),
    privateDNS: t.Optional(t.String()),
    regions: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
    serviceAttachment: t.Optional(t.String()),
    serviceName: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    example: {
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
)

export const CreateServiceAccountBodyIsDisabledSchema = t.Union(
  [t.Boolean(), t.Integer({ maximum: 9007199254740991 }), t.String()],
  { description: 'whether the service account is disabled' },
)

export const CreateServiceAccountBodySchema = t.Object(
  {
    isDisabled: t.Optional(CreateServiceAccountBodyIsDisabledSchema),
    name: t.String({ description: 'service account name' }),
    role: t.String({ description: "the service account's role" }),
  },
  { additionalProperties: false, example: { role: 'role', name: 'name', isDisabled: true } },
)

export const CreateServiceAccountTokenBodySchema = t.Object(
  {
    name: t.String({ description: 'service account token name' }),
    secondsToLive: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'seconds until expiry; omit for no expiry',
      }),
    ),
  },
  { additionalProperties: false, example: { name: 'name', secondsToLive: 0 } },
)

export const ErrorPayloadSchema = t.Object(
  {
    code: t.String(),
    message: t.String(),
    requestId: t.String(),
    statusCode: t.Integer({ format: 'int64', maximum: 9007199254740991 }),
  },
  {
    additionalProperties: false,
    example: { code: 'code', requestId: 'requestId', message: 'message', statusCode: 6 },
  },
)

export const StackConnectionAppPlatformV1Schema = t.Object(
  { caData: t.Optional(t.String()), url: t.String() },
  { additionalProperties: false, example: { url: 'url', caData: 'caData' } },
)

export const StackConnectionPdcV1Schema = t.Object(
  { api: BasicPrivateConnectivityInfoSchema, gateway: BasicPrivateConnectivityInfoSchema },
  {
    additionalProperties: false,
    example: {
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
)

export const InstanceConnectionTenantSchema = t.Object(
  {
    allowlistUrl: t.Optional(t.String({ description: 'Allowlist API endpoint' })),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'tenant id' }),
    info: t.Optional(BasicPrivateConnectivityInfoSchema),
    ipAllowListCNAME: t.Union([t.String({ description: 'IP allow list CNAME' }), t.Null()]),
    type: t.String({ description: 'tenant type' }),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const FormattedApiInstancePrivateConnectivityInfoSchema = t.Object(
  {
    otlp: t.Optional(BasicPrivateConnectivityInfoSchema),
    pdc: t.Optional(StackConnectionPdcV1Schema),
    tenants: t.Union([t.Array(InstanceConnectionTenantSchema), t.Null()]),
  },
  {
    additionalProperties: false,
    example: {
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
)

export const FormattedApiInstanceConnectionsSchema = t.Object(
  {
    appPlatform: t.Optional(StackConnectionAppPlatformV1Schema),
    influxUrl: t.Optional(t.String()),
    oncallApiUrl: t.Optional(t.String()),
    otlpHttpUrl: t.Union([t.String(), t.Null()]),
    otlpMultiAZ: t.Boolean(),
    privateConnectivityInfo: FormattedApiInstancePrivateConnectivityInfoSchema,
    syntheticMonitoringApiUrl: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const InstanceUserSchema = t.Object(
  {
    createdAt: t.String({ description: 'when the user was created' }),
    email: t.String({ description: 'email of the user' }),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'id of the user' }),
    isServiceAccount: t.Boolean({ description: 'whether the user is a service account' }),
    lastSeenAt: t.Union([
      t.String({ description: 'when the user was last seen, null if never' }),
      t.Null(),
    ]),
    login: t.String({ description: 'login/username of the user' }),
    name: t.String({ description: 'full name of the user' }),
    role: t.String({ description: 'role of the user on the instance' }),
    updatedAt: t.String({ description: 'when the user was last updated' }),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const InstanceUsersResponseSchema = t.Object(
  {
    items: t.Union([
      t.Array(InstanceUserSchema, { description: "the instance's users" }),
      t.Null(),
    ]),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const NewApiKeyResultSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'service account token id',
    }),
    key: t.String({ description: 'the generated service account token secret' }),
    name: t.String({ description: 'service account token name' }),
  },
  { additionalProperties: false, example: { name: 'name', id: 0, key: 'key' } },
)

export const StackV1Schema = t.Object(
  {
    deleteProtection: t.Boolean({ description: 'protection active or not for the stack' }),
    description: t.Union([t.String({ description: 'description of the stack' }), t.Null()]),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'id of the stack' }),
    labels: t.Record(t.String(), t.String(), { description: 'labels to add to the stack' }),
    name: t.String({ description: 'of the stack' }),
    orgId: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'id of the org' }),
    orgSlug: t.String({ description: 'org owning the stack' }),
    region: t.String({ description: 'region of the stack' }),
    slug: t.String({ description: 'slug of the stack' }),
    url: t.String({ description: 'url for the stack' }),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const PaginatedResponseStackV1Schema = t.Object(
  {
    items: t.Union([
      t.Array(StackV1Schema, { description: 'items requested for the current page' }),
      t.Null(),
    ]),
    page: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'index of the current page (starting on 1)',
    }),
    pageSize: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'applied page size',
    }),
    pages: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'number of pages',
    }),
    total: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'total of amount of items matching the request',
    }),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const ServiceAccountDTOSchema = t.Object(
  {
    accessControl: t.Optional(
      t.Record(t.String(), t.Boolean(), { description: 'resolved access control permissions' }),
    ),
    avatarUrl: t.String({ description: "the service account's avatar url" }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'service account id',
    }),
    isDisabled: t.Boolean({ description: 'whether the service account is disabled' }),
    isExternal: t.Optional(
      t.Boolean({ description: 'whether the service account is externally managed' }),
    ),
    login: t.String({ description: 'service account login' }),
    name: t.String({ description: 'service account name' }),
    orgId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'grafana org id the service account belongs to',
    }),
    role: t.String({ description: "the service account's role" }),
    tokens: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'number of tokens on the service account',
    }),
    uid: t.Optional(t.String({ description: 'service account uid' })),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const ServiceAccountProfileDTOSchema = t.Object(
  {
    accessControl: t.Optional(
      t.Record(t.String(), t.Boolean(), { description: 'resolved access control permissions' }),
    ),
    avatarUrl: t.String({ description: "the service account's avatar url" }),
    createdAt: t.String({ description: 'when the service account was created (RFC3339)' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'service account id',
    }),
    isDisabled: t.Boolean({ description: 'whether the service account is disabled' }),
    isExternal: t.Optional(
      t.Boolean({ description: 'whether the service account is externally managed' }),
    ),
    login: t.String({ description: 'service account login' }),
    name: t.String({ description: 'service account name' }),
    orgId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'grafana org id the service account belongs to',
    }),
    requiredBy: t.Optional(
      t.String({ description: 'the external service requiring this service account' }),
    ),
    role: t.String({ description: "the service account's role" }),
    teams: t.Union([
      t.Array(t.String(), { description: 'names of the teams the service account belongs to' }),
      t.Null(),
    ]),
    tokens: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        description: 'number of tokens on the service account',
      }),
    ),
    uid: t.Optional(t.String({ description: 'service account uid' })),
    updatedAt: t.String({ description: 'when the service account was last updated (RFC3339)' }),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const ServiceAccountSearchResponseSchema = t.Object(
  {
    page: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'the current page number',
    }),
    perPage: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'the number of service accounts per page',
    }),
    serviceAccounts: t.Array(ServiceAccountDTOSchema, {
      description: 'service accounts on this page',
    }),
    totalCount: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'total number of service accounts matching the query',
    }),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const StackCheckReadinessV1Schema = t.Object(
  { ready: t.Boolean({ description: 'true if the stack can be used already, false otherwise' }) },
  { additionalProperties: false, example: { ready: true } },
)

export const StackCheckRequestV1Schema = t.Object(
  {
    org: t.Optional(t.String({ description: 'org owning the stack' })),
    url: t.String({ description: 'url for the stack' }),
  },
  { additionalProperties: false, example: { org: 'org', url: 'url' } },
)

export const StackCheckV1Schema = t.Object(
  {
    slug: t.String({ description: 'slug of the stack' }),
    url: t.String({ description: 'url for the stack' }),
  },
  { additionalProperties: false, example: { slug: 'slug', url: 'url' } },
)

export const StackConnectionOtlpV1Schema = t.Object(
  {
    multiAZ: t.Boolean({ description: 'whether OTLP is multi-AZ' }),
    privateConnectivityInfo: t.Optional(BasicPrivateConnectivityInfoSchema),
    url: t.Optional(t.String({ description: 'OTLP HTTP endpoint URL' })),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const StackConnectionServicesV1Schema = t.Object(
  {
    influxUrl: t.Optional(t.String()),
    oncallApiUrl: t.Optional(t.String()),
    syntheticMonitoringApiUrl: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    example: {
      influxUrl: 'influxUrl',
      oncallApiUrl: 'oncallApiUrl',
      syntheticMonitoringApiUrl: 'syntheticMonitoringApiUrl',
    },
  },
)

export const StackConnectionTenantV1Schema = t.Object(
  {
    allowlistUrl: t.Optional(t.String({ description: 'Allowlist API endpoint' })),
    id: t.Integer({ format: 'int64', maximum: 9007199254740991, description: 'tenant id' }),
    privateConnectivityInfo: t.Optional(BasicPrivateConnectivityInfoSchema),
    type: t.String({ description: 'tenant type' }),
    url: t.Optional(t.String({ description: 'URL for the tenant' })),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const StackConnectionsV1Schema = t.Object(
  {
    appPlatform: t.Optional(StackConnectionAppPlatformV1Schema),
    otlp: t.Optional(StackConnectionOtlpV1Schema),
    pdc: t.Optional(StackConnectionPdcV1Schema),
    services: t.Optional(StackConnectionServicesV1Schema),
    tenants: t.Union([t.Array(StackConnectionTenantV1Schema), t.Null()]),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const StackCreateRequestV1Schema = t.Object(
  {
    deleteProtection: t.Optional(
      t.Union([
        t.Boolean({ description: 'protection active or not for the stack', default: true }),
        t.Null(),
      ]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'description of the stack' }), t.Null()]),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'labels to add to the stack' }),
    ),
    name: t.String({ description: 'of the stack' }),
    org: t.String({ description: 'org owning the stack' }),
    plugins: t.Optional(
      t.Union([t.Array(t.String(), { description: 'plugins to install to the stack' }), t.Null()]),
    ),
    region: t.String({ description: 'region of the stack' }),
    slug: t.String({ description: 'slug of the stack' }),
    stackType: t.Optional(t.String({ description: 'type of the stack', default: 'cloud' })),
    url: t.Optional(t.Union([t.String({ description: 'url for the stack' }), t.Null()])),
  },
  {
    additionalProperties: false,
    example: {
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
  },
)

export const StackUpdateRequestV1Schema = t.Object(
  {
    deleteProtection: t.Optional(
      t.Union([t.Boolean({ description: 'protection active or not for the stack' }), t.Null()]),
    ),
    description: t.Optional(
      t.Union([t.String({ description: 'description of the stack' }), t.Null()]),
    ),
    labels: t.Optional(
      t.Record(t.String(), t.String(), { description: 'labels to add to the stack' }),
    ),
    name: t.Optional(t.Union([t.String({ description: 'of the stack' }), t.Null()])),
    slug: t.Optional(t.Union([t.String({ description: 'slug of the stack' }), t.Null()])),
    url: t.Optional(t.Union([t.String({ description: 'url for the stack' }), t.Null()])),
  },
  {
    additionalProperties: false,
    example: {
      deleteProtection: true,
      name: 'name',
      description: 'description',
      slug: 'slug',
      url: 'url',
      labels: { key: 'labels' },
    },
  },
)

export const TokenDTOSchema = t.Object(
  {
    created: t.Union([t.Date({ description: 'when the token was created (RFC3339)' }), t.Null()]),
    expiration: t.Union([t.Date({ description: 'when the token expires (RFC3339)' }), t.Null()]),
    hasExpired: t.Boolean({ description: 'whether the token has expired' }),
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      description: 'service account token id',
    }),
    isRevoked: t.Union([
      t.Boolean({ description: 'whether the token has been revoked' }),
      t.Null(),
    ]),
    lastUsedAt: t.Union([
      t.Date({ description: 'when the token was last used (RFC3339)' }),
      t.Null(),
    ]),
    name: t.String({ description: 'service account token name' }),
    secondsUntilExpiration: t.Union([
      t.Number({ format: 'double', description: 'seconds until the token expires' }),
      t.Null(),
    ]),
  },
  {
    additionalProperties: false,
    example: {
      isRevoked: true,
      hasExpired: true,
      lastUsedAt: '2000-01-23T04:56:07.000+00:00',
      created: '2000-01-23T04:56:07.000+00:00',
      name: 'name',
      secondsUntilExpiration: 6.027456183070403,
      expiration: '2000-01-23T04:56:07.000+00:00',
      id: 0,
    },
  },
)

export const FormattedApiApiKeyIdSchema = t.Union([t.String(), t.Number()])

export const FormattedApiApiKeySchema = t.Object({ id: t.Optional(FormattedApiApiKeyIdSchema) })

export const FormattedApiApiKeyListResponseItemsInnerSchema = t.Object({
  id: t.Optional(FormattedApiApiKeyIdSchema),
})

export const FormattedApiApiKeyListResponseSchema = t.Object({
  items: t.Optional(t.Array(FormattedApiApiKeyListResponseItemsInnerSchema)),
})

export const GetInstances200ResponseSchema = t.Object(
  {
    items: t.Array(FormattedApiInstanceSchema, { title: 'items' }),
    orderBy: t.String({ title: 'orderBy' }),
    direction: t.UnionEnum(['asc', 'desc'], { title: 'direction', default: undefined }),
    total: t.Number({ title: 'total' }),
    pages: t.Number({ title: 'pages' }),
    pageSize: t.Number({ title: 'pageSize' }),
    page: t.Number({ title: 'page' }),
  },
  {
    example: {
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
  },
)

export const PostInstancesRequestSchema = t.Object({
  adminUserInstance: t.Optional(t.Boolean()),
  agmCluster: t.Optional(t.String()),
  alerts: t.Optional(t.Boolean()),
  amCluster: t.Optional(t.String()),
  cluster: t.Optional(t.String()),
  deleteProtection: t.Optional(t.Boolean({ default: false })),
  description: t.Optional(t.String()),
  eventsCluster: t.Optional(t.String()),
  grafanaSqlCluster: t.Optional(t.String()),
  graphite: t.Optional(t.Boolean()),
  hlCluster: t.Optional(t.String()),
  hmGraphiteCluster: t.Optional(t.String()),
  hmPromCluster: t.Optional(t.String()),
  hosted: t.Optional(t.Boolean()),
  hpCluster: t.Optional(t.String()),
  htCluster: t.Optional(t.String()),
  issueLink: t.Optional(t.String()),
  k6OrgId: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  labels: t.Optional(t.Record(t.String(), t.String())),
  logs: t.Optional(t.Boolean()),
  name: t.String(),
  org: t.Optional(t.String()),
  plan: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  plugins: t.Optional(t.Array(t.String())),
  prometheus: t.Optional(t.Boolean()),
  publicInstance: t.Optional(t.Boolean()),
  reasonType: t.Optional(
    t.UnionEnum(
      [
        'bug',
        'securityVulnerability',
        'customerUpgradeShy',
        'customerBreaksUseCase',
        'customerRequest',
        'other',
      ],
      { default: undefined },
    ),
  ),
  region: t.Optional(t.String()),
  slug: t.Optional(t.String()),
  stackType: t.Optional(t.String({ default: 'cloud' })),
  url: t.Optional(t.String()),
  usernameOrEmail: t.Optional(t.String()),
  version: t.Optional(t.String()),
  waitForReadiness: t.Optional(t.Boolean({ default: true })),
})

export const PostInstanceRequestSchema = t.Object({
  alerts: t.Optional(t.Boolean()),
  deleteProtection: t.Optional(t.Boolean()),
  description: t.Optional(t.String()),
  graphite: t.Optional(t.Boolean()),
  issueLink: t.Optional(t.String()),
  k6OrgId: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  labels: t.Optional(t.Record(t.String(), t.String())),
  logs: t.Optional(t.Boolean()),
  name: t.Optional(t.String()),
  plan: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  prometheus: t.Optional(t.Boolean()),
  reasonType: t.Optional(
    t.UnionEnum(
      [
        'bug',
        'securityVulnerability',
        'customerUpgradeShy',
        'customerBreaksUseCase',
        'customerRequest',
        'other',
      ],
      { default: undefined },
    ),
  ),
  slug: t.Optional(t.String()),
  url: t.Optional(t.String()),
  version: t.Optional(t.String()),
  waitForReadiness: t.Optional(t.Boolean({ default: true })),
})

export const GetInstancePlugins200ResponseSchema = t.Object(
  {
    items: t.Array(FormattedApiInstancePluginSchema, { title: 'items' }),
    orderBy: t.String({ title: 'orderBy' }),
    direction: t.UnionEnum(['asc', 'desc'], { title: 'direction', default: undefined }),
    total: t.Number({ title: 'total' }),
    pages: t.Number({ title: 'pages' }),
    pageSize: t.Number({ title: 'pageSize' }),
    page: t.Number({ title: 'page' }),
  },
  {
    example: {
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
  },
)

export const PostInstancePluginsRequestSchema = t.Object({
  noRestart: t.Optional(t.Boolean()),
  plugin: t.String(),
  version: t.Optional(t.String()),
})

export const PostInstancePluginRequestSchema = t.Object({
  noRestart: t.Optional(t.Boolean()),
  version: t.Optional(t.String()),
})

export const GetOrgStackRegions200ResponseSchema = t.Object(
  {
    items: t.Array(FormattedApiOrgStackRegionSchema, { title: 'items' }),
    orderBy: t.String({ title: 'orderBy' }),
    direction: t.UnionEnum(['asc', 'desc'], { title: 'direction', default: undefined }),
    total: t.Number({ title: 'total' }),
    pages: t.Number({ title: 'pages' }),
    pageSize: t.Number({ title: 'pageSize' }),
    page: t.Number({ title: 'page' }),
  },
  {
    example: {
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
  },
)

export const GetOrgBilledUsage200ResponseSchema = t.Object(
  {
    items: t.Array(BilledUsageSchema, { title: 'items' }),
    orderBy: t.String({ title: 'orderBy' }),
    direction: t.UnionEnum(['asc', 'desc'], { title: 'direction', default: undefined }),
    total: t.Number({ title: 'total' }),
    pages: t.Number({ title: 'pages' }),
    pageSize: t.Number({ title: 'pageSize' }),
    page: t.Number({ title: 'page' }),
  },
  {
    example: {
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
  },
)

export const PostOrgMembersRequestSchema = t.Object({
  billing: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  privacy: t.Optional(t.String()),
  role: t.Optional(t.String()),
  security: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  username: t.String(),
})

export const PostOrgMemberRequestSchema = t.Object({
  billing: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  defaultOrg: t.Optional(t.String()),
  privacy: t.Optional(t.String()),
  role: t.Optional(t.String()),
  security: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const UpdateOrgSettingsRequestSchema = t.Object({
  aiDataSharingOptOut: t.Optional(t.Union([t.Boolean(), t.Null()])),
  allowedInviteDomains: t.Optional(t.Union([t.String(), t.Null()])),
  disableTokenExpirationEmails: t.Optional(t.Union([t.Boolean(), t.Null()])),
  maxTokenExpirationDays: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  mfaAdminRecoveryOnly: t.Optional(t.Union([t.Boolean(), t.Null()])),
  mfaRequired: t.Optional(t.Union([t.Boolean(), t.Null()])),
})

export const RenewMarketplaceLicenseRequestSchema = t.Object({
  token: t.String({ maxLength: 16384 }),
})

export const GetStackRegions200ResponseSchema = t.Object(
  {
    items: t.Array(FormattedApiStackRegionSchema, { title: 'items' }),
    orderBy: t.String({ title: 'orderBy' }),
    direction: t.UnionEnum(['asc', 'desc'], { title: 'direction', default: undefined }),
    total: t.Number({ title: 'total' }),
    pages: t.Number({ title: 'pages' }),
    pageSize: t.Number({ title: 'pageSize' }),
    page: t.Number({ title: 'page' }),
  },
  {
    example: {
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
  },
)

export const GetAccessPolicies200ResponseSchema = t.Object(
  { items: t.Optional(t.Array(AuthAccessPolicySchema)) },
  {
    example: {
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
  },
)

export const PostAccessPoliciesRequestAttributesLokiQueryPolicySchema = t.Object({
  maxEntriesLimitPerQuery: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  ),
  maxQueryBytesRead: t.Optional(t.Union([t.String(), t.Null()])),
  maxQueryInterval: t.Optional(t.Union([t.String(), t.Null()])),
  maxQueryLength: t.Optional(t.Union([t.String(), t.Null()])),
  maxQueryLookback: t.Optional(t.Union([t.String(), t.Null()])),
  maxQueryTime: t.Optional(t.Union([t.String(), t.Null()])),
  minimumLabelsNumber: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  requiredLabels: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
})

export const PostAccessPoliciesRequestAttributesPdcConfigurationSchema = t.Object({
  limitedHosts: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
})

export const PostAccessPoliciesRequestAttributesSchema = t.Union([
  t.Object({
    lokiQueryPolicy: t.Optional(PostAccessPoliciesRequestAttributesLokiQueryPolicySchema),
    pdcConfiguration: t.Optional(PostAccessPoliciesRequestAttributesPdcConfigurationSchema),
  }),
  t.Null(),
])

export const PostAccessPoliciesRequestConditionsSchema = t.Union([
  t.Object({ allowedSubnets: t.Optional(t.Union([t.Array(t.String()), t.Null()])) }),
  t.Null(),
])

export const PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema = t.Object({
  selector: t.String(),
})

export const PostAccessPoliciesRequestRealmsInnerSchema = t.Object({
  identifier: t.String(),
  labelPolicies: t.Optional(t.Array(PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema)),
  type: t.UnionEnum(['stack', 'org'], { default: undefined }),
})

export const PostAccessPoliciesRequestSchema = t.Object({
  attributes: t.Optional(PostAccessPoliciesRequestAttributesSchema),
  conditions: t.Optional(PostAccessPoliciesRequestConditionsSchema),
  displayName: t.Optional(t.String()),
  name: t.String(),
  realms: t.Array(PostAccessPoliciesRequestRealmsInnerSchema),
  scopes: t.Array(t.String()),
})

export const PostAccessPolicyRequestSchema = t.Object({
  attributes: t.Optional(PostAccessPoliciesRequestAttributesSchema),
  conditions: t.Optional(PostAccessPoliciesRequestConditionsSchema),
  displayName: t.Optional(t.String()),
  realms: t.Optional(t.Array(PostAccessPoliciesRequestRealmsInnerSchema)),
  scopes: t.Optional(t.Array(t.String())),
  status: t.Optional(t.String()),
})

export const PostTokensRequestSchema = t.Object({
  accessPolicyId: t.String(),
  displayName: t.Optional(t.String()),
  expiresAt: t.Optional(t.Date()),
  name: t.String(),
})

export const PostTokenRequestSchema = t.Object({
  displayName: t.Optional(t.String()),
  expiresAt: t.Optional(t.Union([t.Date(), t.Null()])),
})
