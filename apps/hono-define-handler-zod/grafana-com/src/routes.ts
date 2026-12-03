import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const RealmsInnerAnyOfSchema = z
  .object({ type: z.literal('org'), identifier: z.string() })
  .meta({ examples: [{ identifier: 'identifier', type: 'org' }] })

export type RealmsInnerAnyOf = z.infer<typeof RealmsInnerAnyOfSchema>

export const RealmsInnerAnyOf1Schema = z.object({
  type: z.literal('stack'),
  identifier: z.string(),
})

export type RealmsInnerAnyOf1 = z.infer<typeof RealmsInnerAnyOf1Schema>

export const RealmsInnerSchema = z.union([RealmsInnerAnyOfSchema, RealmsInnerAnyOf1Schema])

export type RealmsInner = z.infer<typeof RealmsInnerSchema>

export const ScopesInnerSchema = z
  .object({
    name: z.string(),
    description: z.string(),
    requiresRealmType: z.string().exactOptional(),
  })
  .meta({
    examples: [
      { requiresRealmType: 'requiresRealmType', name: 'name', description: 'description' },
    ],
  })

export type ScopesInner = z.infer<typeof ScopesInnerSchema>

export const SetsInnerSchema = z
  .object({ name: z.string(), scopes: z.array(z.string()).exactOptional() })
  .meta({ examples: [{ name: 'name', scopes: ['scopes', 'scopes'] }] })

export type SetsInner = z.infer<typeof SetsInnerSchema>

export const AccessPoliciesConfigSchema = z
  .object({
    realms: z.array(RealmsInnerSchema),
    scopes: z.array(ScopesInnerSchema),
    sets: z.array(SetsInnerSchema),
  })
  .meta({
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
  })

export type AccessPoliciesConfig = z.infer<typeof AccessPoliciesConfigSchema>

export const PaginationSchema = z
  .object({
    pageCursor: z.string().nullable().exactOptional(),
    nextPage: z.string().nullable().exactOptional(),
    pageSize: z.number(),
  })
  .meta({
    examples: [{ nextPage: 'nextPage', pageSize: 0.8008281904610115, pageCursor: 'pageCursor' }],
  })

export type Pagination = z.infer<typeof PaginationSchema>

export const MetadataSchema = z
  .object({ pagination: PaginationSchema })
  .meta({
    examples: [
      {
        pagination: {
          nextPage: 'nextPage',
          pageSize: 0.8008281904610115,
          pageCursor: 'pageCursor',
        },
      },
    ],
  })

export type Metadata = z.infer<typeof MetadataSchema>

export const AccessPolicyListResponseSchema = z
  .object({ items: z.array(z.object({})), metadata: MetadataSchema })
  .meta({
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
  })

export type AccessPolicyListResponse = z.infer<typeof AccessPolicyListResponseSchema>

export const AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema = z
  .object({
    selector: z
      .string()
      .meta({ description: 'Label selector', examples: ['{env != "dev"}'] })
      .exactOptional(),
  })
  .meta({ examples: [{ selector: '{env != "dev"}' }] })

export type AuthAccessPolicyRealmsInnerLabelPoliciesInner = z.infer<
  typeof AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema
>

export const AuthAccessPolicyRealmsInnerSchema = z
  .object({
    type: z
      .enum(['org', 'stack', 'system'])
      .meta({ description: 'Type of the realm', examples: ['stack'] })
      .exactOptional(),
    identifier: z
      .string()
      .meta({ description: 'The unique identifier of a realm (org or stack).', examples: ['123'] })
      .exactOptional(),
    labelPolicies: z.array(AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema).exactOptional(),
  })
  .meta({
    examples: [
      {
        identifier: '123',
        labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
        type: 'stack',
      },
    ],
  })

export type AuthAccessPolicyRealmsInner = z.infer<typeof AuthAccessPolicyRealmsInnerSchema>

export const AuthAccessPolicyConditionsAllowedSubnetsInnerSchema = z.xor([z.string(), z.string()])

export type AuthAccessPolicyConditionsAllowedSubnetsInner = z.infer<
  typeof AuthAccessPolicyConditionsAllowedSubnetsInnerSchema
>

export const AuthAccessPolicyConditionsSchema = z
  .object({
    allowedSubnets: z
      .array(AuthAccessPolicyConditionsAllowedSubnetsInnerSchema)
      .meta({
        description:
          'An array of IP addresses with subnet masks in CIDR notation (both IPv4 or IPv6 are supported) that is used to restrict access to only hosts that are part of at least one of the subnets. Providing an empty array is equivalent to providing an empty `conditions` object, and results in the removal of the `conditions` object from the Access Policy.\nNote that an IP address is not valid CIDR notation. For specifying a single IP address use a subnet mask of `/32` for IPv4 and `/128` for IPv6.\nExamples: 192.168.0.10/32 2001:db0:82a3:0:0:8a2e:370:1234/128\n',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type AuthAccessPolicyConditions = z.infer<typeof AuthAccessPolicyConditionsSchema>

export const AuthAccessPolicyAttributesLokiQueryPolicySchema = z
  .object({
    queryTimeout: z
      .string()
      .meta({
        description: 'String which represents a duration. For example "10s", "2w", "5h".',
        examples: ['10s'],
      })
      .exactOptional(),
    maxEntriesLimitPerQuery: z
      .int()
      .meta({ description: 'Ordinary integer.', examples: [20] })
      .exactOptional(),
    maxQueryLookback: z
      .string()
      .meta({
        description: 'String which represents a duration. For example "10s", "2w", "5h".',
        examples: ['30d'],
      })
      .exactOptional(),
    maxQueryLength: z
      .string()
      .meta({
        description: 'String which represents a duration. For example "10s", "2w", "5h".',
        examples: ['7d'],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        queryTimeout: '10s',
        maxQueryLookback: '30d',
        maxQueryLength: '7d',
        maxEntriesLimitPerQuery: 20,
      },
    ],
  })

export type AuthAccessPolicyAttributesLokiQueryPolicy = z.infer<
  typeof AuthAccessPolicyAttributesLokiQueryPolicySchema
>

export const AuthAccessPolicyAttributesPdcConfigurationSchema = z
  .object({
    limitedHosts: z
      .array(
        z
          .string()
          .meta({
            description: 'Hostname and port of host PDC is limited to access.',
            examples: ['mysql.example.com:3306'],
          }),
      )
      .meta({
        description:
          'List of hosts that Grafana is able to access through a PDC. All hosts are allowed if not provided.',
      })
      .exactOptional(),
  })
  .meta({ examples: [{ limitedHosts: ['mysql.example.com:3306', 'mysql.example.com:3306'] }] })

export type AuthAccessPolicyAttributesPdcConfiguration = z.infer<
  typeof AuthAccessPolicyAttributesPdcConfigurationSchema
>

export const AuthAccessPolicyAttributesSchema = z
  .object({
    lokiQueryPolicy: AuthAccessPolicyAttributesLokiQueryPolicySchema.exactOptional(),
    allowedScopes: z
      .array(z.string())
      .meta({
        description:
          'List of scopes allowed to be signed by an access policy (required if the access policy contains `grafana-id-token:sign`).\n',
        examples: [['metrics:read', 'logs:read', 'traces:read', 'alerts:read']],
      })
      .exactOptional(),
    pdcConfiguration: AuthAccessPolicyAttributesPdcConfigurationSchema.exactOptional(),
    allowedAudiences: z
      .array(z.string())
      .meta({
        description: 'List of audience claims allowed to be included when signing access tokens.\n',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type AuthAccessPolicyAttributes = z.infer<typeof AuthAccessPolicyAttributesSchema>

export const AuthAccessPolicySchema = z
  .object({
    id: z
      .uuid()
      .meta({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'], readOnly: true })
      .exactOptional(),
    orgId: z
      .string()
      .meta({ examples: ['1'], readOnly: true })
      .exactOptional(),
    name: z.string().meta({ examples: ['stack-readers'] }),
    displayName: z
      .string()
      .meta({ description: 'Will be set to `name` if not provided.', examples: ['Stack Readers'] })
      .exactOptional(),
    source: z
      .enum(['user', 'cloud'])
      .meta({
        description: 'Source of the Access Policy (requires system token).',
        examples: ['user'],
      })
      .exactOptional(),
    scopes: z
      .array(
        z.enum([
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
      )
      .meta({ examples: [['metrics:read', 'logs:read', 'traces:read', 'alerts:read']] }),
    realms: z.array(AuthAccessPolicyRealmsInnerSchema),
    createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    conditions: AuthAccessPolicyConditionsSchema.exactOptional(),
    attributes: AuthAccessPolicyAttributesSchema.exactOptional(),
    status: z
      .enum(['active', 'inactive'])
      .meta({ description: 'The status of the access policy.', examples: ['active'] })
      .exactOptional(),
  })
  .meta({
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
  })

export type AuthAccessPolicy = z.infer<typeof AuthAccessPolicySchema>

export const AuthTokenSchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'], readOnly: true })
      .exactOptional(),
    accessPolicyId: z.string().meta({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'] }),
    name: z.string().meta({ examples: ['mytoken'] }),
    displayName: z
      .string()
      .meta({ description: 'Will be set to `name` if not provided.', examples: ['My Token'] })
      .exactOptional(),
    expiresAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Token does not expire if not provided.' })
      .exactOptional(),
    firstUsedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    lastUsedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
    orgId: z
      .string()
      .meta({ examples: ['1'], readOnly: true })
      .exactOptional(),
  })
  .meta({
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
  })

export type AuthToken = z.infer<typeof AuthTokenSchema>

export const AuthTokenWithSecretSchema = z
  .intersection(
    z.object({
      id: z
        .string()
        .meta({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'], readOnly: true })
        .exactOptional(),
      accessPolicyId: z.string().meta({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'] }),
      name: z.string().meta({ examples: ['mytoken'] }),
      displayName: z
        .string()
        .meta({ description: 'Will be set to `name` if not provided.', examples: ['My Token'] })
        .exactOptional(),
      expiresAt: z.iso
        .datetime({ offset: true })
        .meta({ description: 'Token does not expire if not provided.' })
        .exactOptional(),
      firstUsedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      lastUsedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      createdAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      updatedAt: z.iso.datetime({ offset: true }).meta({ readOnly: true }).exactOptional(),
      orgId: z
        .string()
        .meta({ examples: ['1'], readOnly: true })
        .exactOptional(),
    }),
    z.object({
      token: z
        .string()
        .meta({
          description: 'This token is auto generated and will be shown only once.',
          examples: [
            'glc_eyJrIjoiZjI0YzZkNGEwZDBmZmZjMmUzNTU2ODcxMmY0ZWZlNTQ1NTljMDFjOCIsIm4iOiJteXRva2VuIiwiaWQiOjF9',
          ],
        })
        .exactOptional(),
    }),
  )
  .meta({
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
  })

export type AuthTokenWithSecret = z.infer<typeof AuthTokenWithSecretSchema>

export const CreditsInnerSchema = z
  .object({ amount: z.number(), dimensionId: z.string(), dimensionName: z.string() })
  .meta({
    examples: [
      { amount: 7.386281948385884, dimensionId: 'dimensionId', dimensionName: 'dimensionName' },
    ],
  })

export type CreditsInner = z.infer<typeof CreditsInnerSchema>

export const UsagesInnerSchema = z
  .object({
    activeSeries: z.number().exactOptional(),
    activeUsers: z.number().exactOptional(),
    anonymousUsers: z.number().exactOptional(),
    attributedCost: z.number().exactOptional(),
    attributedUsage: z.number().exactOptional(),
    browserUsage: z.number().exactOptional(),
    credits: z.array(CreditsInnerSchema).exactOptional(),
    dpm: z.number().exactOptional(),
    grafanaUsage: z.number().exactOptional(),
    id: z.number(),
    incidentUsage: z.number().exactOptional(),
    ingestUsage: z.number().exactOptional(),
    isProrated: z.boolean(),
    onCallUsage: z.number().exactOptional(),
    periodEnd: z.string(),
    periodStart: z.string(),
    protocolUsage: z.number().exactOptional(),
    queryUsage: z.number().exactOptional(),
    stackId: z.number(),
    totalUsage: z.number(),
    stackName: z.string(),
    stackLabels: z.object({}),
  })
  .meta({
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
  })

export type UsagesInner = z.infer<typeof UsagesInnerSchema>

export const BilledUsageSchema = z
  .object({
    id: z.number(),
    periodStart: z.string(),
    periodEnd: z.string(),
    notes: z.string(),
    description: z.string(),
    overage: z.number(),
    dimensionId: z.enum([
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
    orgRates: z.any(),
    totalUsage: z.number(),
    amountDue: z.number(),
    dimensionName: z.string(),
    includedUsage: z.number(),
    unit: z.string(),
    usages: z.array(UsagesInnerSchema),
  })
  .meta({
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
  })

export type BilledUsage = z.infer<typeof BilledUsageSchema>

export const ErrorConflictSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Invalid arguments: wrong or missing parameters'] })
      .exactOptional(),
    code: z.literal('Conflict').exactOptional(),
  })
  .meta({
    examples: [{ code: 'Conflict', message: 'Invalid arguments: wrong or missing parameters' }],
  })

export type ErrorConflict = z.infer<typeof ErrorConflictSchema>

export const ErrorForbiddenSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Forbidden'] })
      .exactOptional(),
    code: z.literal('Forbidden').exactOptional(),
  })
  .meta({ examples: [{ code: 'Forbidden', message: 'Forbidden' }] })

export type ErrorForbidden = z.infer<typeof ErrorForbiddenSchema>

export const ErrorInvalidCredentialsSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Login Required or invalid credentials'] })
      .exactOptional(),
    code: z.literal('InvalidCredentials').exactOptional(),
  })
  .meta({
    examples: [{ code: 'InvalidCredentials', message: 'Login Required or invalid credentials' }],
  })

export type ErrorInvalidCredentials = z.infer<typeof ErrorInvalidCredentialsSchema>

export const ErrorNotFoundSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Element not found'] })
      .exactOptional(),
    code: z.literal('NotFound').exactOptional(),
  })
  .meta({ examples: [{ code: 'NotFound', message: 'Element not found' }] })

export type ErrorNotFound = z.infer<typeof ErrorNotFoundSchema>

export const ErrorServiceUnavailableSchema = z
  .object({
    message: z
      .string()
      .meta({ examples: ['Service is currently unavailable'] })
      .exactOptional(),
    code: z.literal('ServiceUnavailable').exactOptional(),
  })
  .meta({ examples: [{ code: 'ServiceUnavailable', message: 'Service is currently unavailable' }] })

export type ErrorServiceUnavailable = z.infer<typeof ErrorServiceUnavailableSchema>

export const LinksInnerSchema = z
  .object({ rel: z.string(), href: z.string() })
  .meta({ examples: [{ rel: 'rel', href: 'href' }] })

export type LinksInner = z.infer<typeof LinksInnerSchema>

export const FormattedApiInstanceSchema = z
  .object({
    alertCnt: z.number(),
    alertQuota: z.number(),
    amInstanceGeneratorUrl: z.string(),
    amInstanceGeneratorUrlDatasource: z.string(),
    amInstanceId: z.int(),
    amInstanceName: z.string(),
    amInstanceStatus: z.enum(['active', 'deleted', 'suspended', 'unknown']),
    amInstanceUrl: z.string(),
    amInstanceClusterId: z.int(),
    billingActiveUsers: z.number(),
    billingEndDate: z.string().nullable(),
    billingGrafanaActiveUsers: z.number(),
    billingOnCallActiveUsers: z.number(),
    billingStartDate: z.string(),
    clusterId: z.int(),
    clusterName: z.string(),
    clusterSlug: z.string(),
    createdAt: z.string(),
    createdBy: z.string(),
    currentActiveAdminUsers: z.number(),
    currentActiveEditorUsers: z.number(),
    currentActiveUsers: z.number(),
    currentActiveViewerUsers: z.number(),
    customAuth: z.boolean(),
    customDomain: z.boolean(),
    dailyAdminCnt: z.number(),
    dailyEditorCnt: z.number(),
    dailyUserCnt: z.number(),
    dailyViewerCnt: z.number(),
    dashboardCnt: z.number(),
    dashboardQuota: z.number(),
    datasourceCnts: z.object({}),
    description: z.string(),
    gateway: z.string(),
    hlInstanceCurrentUsage: z.number(),
    hlInstanceBillingUsage: z.number(),
    hlInstanceId: z.int(),
    hlInstanceName: z.string(),
    hlInstanceStatus: z.enum(['active', 'deleted', 'suspended', 'unknown']),
    hlInstanceUrl: z.string(),
    hlInstanceClusterId: z.int(),
    hmInstanceGraphiteCurrentUsage: z.number(),
    hmInstanceGraphiteBillingUsage: z.number(),
    hmInstanceGraphiteId: z.int(),
    hmInstanceGraphiteName: z.string(),
    hmInstanceGraphiteStatus: z.enum(['active', 'deleted', 'suspended', 'unknown']),
    hmInstanceGraphiteType: z.string(),
    hmInstanceGraphiteUrl: z.string(),
    hmInstancePromClusterId: z.int(),
    hmInstancePromCurrentActiveSeries: z.number().nullable(),
    hmInstancePromCurrentUsage: z.number(),
    hmInstancePromBillingUsage: z.number(),
    hmInstancePromId: z.int(),
    hmInstancePromName: z.string(),
    hmInstancePromStatus: z.enum(['active', 'deleted', 'suspended', 'unknown']),
    hmInstancePromUrl: z.string(),
    hmInstanceGraphiteClusterId: z.int(),
    htInstanceId: z.int(),
    htInstanceName: z.string(),
    htInstanceStatus: z.enum(['active', 'deleted', 'suspended', 'unknown']),
    htInstanceUrl: z.string(),
    htInstanceClusterId: z.int(),
    htInstanceCurrentUsage: z.number(),
    htInstanceBillingUsage: z.number(),
    hpInstanceId: z.int(),
    hpInstanceName: z.string(),
    hpInstanceStatus: z.enum(['active', 'deleted', 'suspended', 'unknown']),
    hpInstanceUrl: z.string(),
    hpInstanceClusterId: z.int(),
    hpInstanceCurrentUsage: z.number(),
    hpInstanceBillingUsage: z.number(),
    id: z.int(),
    incident: z.number(),
    labels: z.object({}).exactOptional(),
    machineLearning: z.number(),
    name: z.string(),
    orgId: z.int(),
    orgName: z.string(),
    orgSlug: z.string(),
    orgCreatedAt: z.string(),
    plan: z.enum([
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
    planName: z.string(),
    regionId: z.int(),
    regionSlug: z.string(),
    regionPublicName: z.string(),
    provider: z.string(),
    providerRegion: z.string(),
    runningVersion: z.string(),
    slug: z.string(),
    ssl: z.boolean(),
    status: z.enum([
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
    support: z.boolean(),
    trial: z.number(),
    trialExpiresAt: z.string().nullable(),
    updatedAt: z.string().nullable(),
    updatedBy: z.string().nullable(),
    statusUpdatedAt: z.string().nullable().exactOptional(),
    url: z.string(),
    userQuota: z.number(),
    version: z.string(),
    versionIssueLink: z.string().exactOptional(),
    agentManagementInstanceId: z.int(),
    agentManagementInstanceUrl: z.string(),
    agentManagementInstanceName: z.string(),
    agentManagementInstanceStatus: z.enum(['active', 'deleted', 'suspended', 'unknown']),
    agentManagementInstanceClusterId: z.int(),
    config: z.object({}).exactOptional(),
    type: z.literal('grafana'),
    stackType: z.string(),
    k6OrgId: z.int().nullable(),
    machineLearningLogsToken: z.string(),
    usageStatsId: z.string(),
    regionStackStateServiceUrl: z.string(),
    regionSyntheticMonitoringApiUrl: z.string(),
    regionInsightsApiUrl: z.string(),
    regionIntegrationsApiUrl: z.string(),
    regionHostedExportersApiUrl: z.string(),
    regionMachineLearningApiUrl: z.string(),
    regionLLMGatewayUrl: z.string(),
    regionAssistantUrl: z.string(),
    regionSigilUrl: z.string(),
    regionAgentO11YUrl: z.string(),
    links: z.array(LinksInnerSchema),
    deleteProtection: z.boolean(),
  })
  .meta({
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
  })

export type FormattedApiInstance = z.infer<typeof FormattedApiInstanceSchema>

export const LinksInner1Schema = z
  .object({ rel: z.string().default('self'), href: z.string() })
  .meta({ examples: [{ rel: 'self', href: 'href' }] })

export type LinksInner1 = z.infer<typeof LinksInner1Schema>

export const FormattedApiInstancePluginSchema = z
  .object({
    id: z.number(),
    instanceId: z.number(),
    instanceUrl: z.string(),
    instanceSlug: z.string(),
    pluginId: z.number(),
    pluginSlug: z.string(),
    pluginName: z.string(),
    version: z.string(),
    latestVersion: z.string(),
    createdAt: z.string(),
    updatedAt: z.iso.datetime({ offset: true }).exactOptional(),
    links: z.array(LinksInner1Schema),
  })
  .meta({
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
  })

export type FormattedApiInstancePlugin = z.infer<typeof FormattedApiInstancePluginSchema>

export const FormattedApiInstanceReadinessSchema = z
  .object({ ready: z.boolean() })
  .meta({ examples: [{ ready: true }] })

export type FormattedApiInstanceReadiness = z.infer<typeof FormattedApiInstanceReadinessSchema>

export const FormattedApiOrgPublicAllowGCloudTrialSchema = z.union([z.boolean(), z.number()])

export type FormattedApiOrgPublicAllowGCloudTrial = z.infer<
  typeof FormattedApiOrgPublicAllowGCloudTrialSchema
>

export const CurrentSchema = z
  .object({
    product: z.any().nullable(),
    isTrial: z.boolean(),
    startDate: z.any().nullable(),
    endDate: z.any().nullable(),
    payload: z.object({}),
    plan: z.any().nullable(),
    publicName: z.any().nullable(),
    enterprisePluginsAdded: z.boolean(),
    planBillingCycle: z.any().nullable(),
  })
  .meta({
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
  })

export type Current = z.infer<typeof CurrentSchema>

export const SubscriptionsAnyOfSchema = z
  .object({ current: CurrentSchema, next: z.any().nullable() })
  .meta({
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
  })

export type SubscriptionsAnyOf = z.infer<typeof SubscriptionsAnyOfSchema>

export const PayloadSchema = z
  .looseObject({
    withAddons: z.array(z.string()).exactOptional(),
    licenseAllPlugins: z.boolean().exactOptional(),
    caseId: z.string().exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['withAddons', 'licenseAllPlugins', 'caseId'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )

export type Payload = z.infer<typeof PayloadSchema>

export const Current1Schema = z.object({
  product: z.enum([
    'grafana-cloud-advanced',
    'grafana-cloud-fedramp',
    'grafana-cloud-free',
    'grafana-cloud-pro',
    'grafana-cloud-ss-advanced',
  ]),
  isTrial: z.boolean(),
  startDate: z.iso.datetime({ offset: true }),
  endDate: z.iso.datetime({ offset: true }),
  payload: PayloadSchema,
  plan: z.string().nullable(),
  publicName: z.string().nullable(),
  enterprisePluginsAdded: z.boolean(),
  planBillingCycle: z.string(),
})

export type Current1 = z.infer<typeof Current1Schema>

export const NextSchema = z.object({
  product: z.enum([
    'grafana-cloud-advanced',
    'grafana-cloud-fedramp',
    'grafana-cloud-free',
    'grafana-cloud-pro',
    'grafana-cloud-ss-advanced',
  ]),
  payload: PayloadSchema,
  plan: z.string().nullable(),
  publicName: z.string().nullable(),
})

export type Next = z.infer<typeof NextSchema>

export const SubscriptionsAnyOf1Schema = z.object({ current: Current1Schema, next: NextSchema })

export type SubscriptionsAnyOf1 = z.infer<typeof SubscriptionsAnyOf1Schema>

export const Current2Schema = z.object({
  product: z.enum([
    'grafana-cloud-advanced',
    'grafana-cloud-fedramp',
    'grafana-cloud-free',
    'grafana-cloud-pro',
    'grafana-cloud-ss-advanced',
  ]),
  isTrial: z.boolean(),
  startDate: z.iso.datetime({ offset: true }),
  endDate: z.any().nullable(),
  payload: PayloadSchema,
  plan: z.string().nullable(),
  publicName: z.string().nullable(),
  enterprisePluginsAdded: z.boolean(),
  planBillingCycle: z.string(),
})

export type Current2 = z.infer<typeof Current2Schema>

export const SubscriptionsAnyOf2Schema = z.object({
  current: Current2Schema,
  next: z.any().nullable(),
})

export type SubscriptionsAnyOf2 = z.infer<typeof SubscriptionsAnyOf2Schema>

export const SubscriptionsSchema = z.union([
  SubscriptionsAnyOfSchema,
  SubscriptionsAnyOf1Schema,
  SubscriptionsAnyOf2Schema,
])

export type Subscriptions = z.infer<typeof SubscriptionsSchema>

export const FormattedApiOrgPublicSchema = z
  .object({
    id: z.int(),
    slug: z.string(),
    name: z.string(),
    url: z.string(),
    createdAt: z.string(),
    createdBy: z.string().nullable(),
    updatedAt: z.string().nullable(),
    updatedBy: z.string().nullable(),
    avatar: z.string().nullable(),
    isource: z.string().nullable(),
    osource: z.string().nullable(),
    isStaff: z.boolean(),
    checksPerMonth: z.number(),
    wpPlan: z.string(),
    hgInstanceLimit: z.number(),
    hmInstanceLimit: z.number(),
    hlInstanceLimit: z.number(),
    userQuota: z.number(),
    supportPlan: z.string(),
    creditApproved: z.number(),
    msaSignedAt: z.string().nullable(),
    msaSignedBy: z.string().nullable(),
    enterprisePlugins: z.number(),
    licenseProducts: z.array(z.string()),
    grafanaCloud: z.union([
      z.literal(0),
      z.literal(1),
      z.literal(11),
      z.literal(2),
      z.literal(31),
      z.literal(4),
      z.literal(41),
      z.literal(6),
      z.literal(9),
    ]),
    privacy: z.string(),
    reseller: z.string(),
    resellerId: z.number().nullable(),
    resellerName: z.string().nullable(),
    emergencySupport: z.boolean(),
    gcloudMonthlyCost: z.number(),
    hgUsage: z.number(),
    hgCurrentActiveUsers: z.number(),
    hgGrafanaUsage: z.number(),
    hgOnCallUsage: z.number(),
    hmUsage: z.number(),
    hmCurrentUsage: z.number(),
    hmGraphiteUsage: z.number(),
    hlUsage: z.number(),
    hlRetentionUsage: z.number(),
    htUsage: z.number(),
    hpUsage: z.number(),
    irmUsage: z.number(),
    k6VuhUsage: z.number(),
    k6IPUsage: z.number(),
    feO11YUsage: z.number(),
    appO11YUsage: z.number(),
    smUsage: z.number(),
    infraO11YHostsUsage: z.number(),
    infraO11YContainersUsage: z.number(),
    geUsersUsage: z.number(),
    geInstancesUsage: z.number(),
    smBrowserUsage: z.number(),
    awsMarketplaceSupport: z.number(),
    trialStartDate: z.string().nullable(),
    trialEndDate: z.string().nullable(),
    trialLengthDays: z.number().nullable(),
    trialNoticeDate: z.string().nullable(),
    cancellationDate: z.string().nullable(),
    retainedStackId: z.int(),
    allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
    pluginSignatureType: z.string(),
    contractType: z.string(),
    contractTypeId: z.union([z.literal(0), z.literal(1), z.literal(2)]),
    liveChatEnabled: z.boolean(),
    kapaDeflectorEnabled: z.boolean(),
    disableTokenExpirationEmails: z.boolean(),
    maxTokenExpirationDays: z.number(),
    mfaRequired: z.boolean().exactOptional(),
    mfaAdminRecoveryOnly: z.boolean().exactOptional(),
    links: z.array(LinksInnerSchema),
    subscriptions: SubscriptionsSchema,
  })
  .meta({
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
  })

export type FormattedApiOrgPublic = z.infer<typeof FormattedApiOrgPublicSchema>

export const FormattedApiOrgSettingsSchema = z
  .object({
    aiDataSharingOptOut: z.boolean().nullable().exactOptional(),
    disableTokenExpirationEmails: z.boolean().nullable().exactOptional(),
    maxTokenExpirationDays: z.number().nullable().exactOptional(),
    mfaAdminRecoveryOnly: z.boolean().nullable().exactOptional(),
    mfaRequired: z.boolean().nullable().exactOptional(),
    allowedInviteDomains: z.array(z.string()).nullable().exactOptional(),
  })
  .meta({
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
  })

export type FormattedApiOrgSettings = z.infer<typeof FormattedApiOrgSettingsSchema>

export const FormattedApiOrgStackRegionSchema = z
  .object({
    id: z.number(),
    stackRegionId: z.number(),
    orgId: z.number(),
    createdAt: z.string(),
    updatedAt: z.string().nullable(),
  })
  .meta({
    examples: [
      {
        createdAt: 'createdAt',
        id: 0.8008281904610115,
        orgId: 1.4658129805029452,
        stackRegionId: 6.027456183070403,
        updatedAt: 'updatedAt',
      },
    ],
  })

export type FormattedApiOrgStackRegion = z.infer<typeof FormattedApiOrgStackRegionSchema>

export const AuthorSchema = z
  .object({
    name: z.string().meta({ description: "Author's name." }).exactOptional(),
    email: z.string().meta({ description: "Author's name." }).exactOptional(),
    url: z.string().meta({ description: "Link to author's website." }).exactOptional(),
  })
  .meta({
    description: 'Information about the plugin author.',
    examples: [{ name: 'name', email: 'email', url: 'url' }],
  })

export type Author = z.infer<typeof AuthorSchema>

export const BuildSchema = z
  .object({
    time: z
      .number()
      .meta({ description: 'Time when the plugin was built, as a Unix timestamp.' })
      .exactOptional(),
    repo: z.string().exactOptional(),
    branch: z
      .string()
      .meta({ description: 'Git branch the plugin was built from.' })
      .exactOptional(),
    hash: z
      .string()
      .meta({ description: 'Git hash of the commit the plugin was built from' })
      .exactOptional(),
    number: z.number().exactOptional(),
    pr: z
      .number()
      .meta({ description: 'GitHub pull request the plugin was built from' })
      .exactOptional(),
    build: z
      .number()
      .meta({ description: 'Build job number used to build this plugin.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Build = z.infer<typeof BuildSchema>

export const LinksInner2Schema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Display name of the link. Special names with predefined behavior: <br/>• `documentation` - sets Documentation link on plugins detail page<br/>• `repository` - used to determine and link to repository of the plugin<br/>• `license` - sets License link on plugins detail page. **Required for marketplace plugins**<br/>• `privacy` - sets Privacy link on plugins detail page. **Required for marketplace plugins**<br/>• `raise issue` - sets `Raise an Issue` link on plugins detail page<br/>• `sponsorship` - sets `Sponsor this developer` link on plugins detail page to direct users to how they can support your work',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'URL value to use for this specific link.' })
      .exactOptional(),
    target: z
      .enum(['_blank', '_parent', '_self', '_top'])
      .meta({ description: 'A string that indicates where to display the linked resource' })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'name', url: 'url', target: '_blank' }] })

export type LinksInner2 = z.infer<typeof LinksInner2Schema>

export const LogosSchema = z
  .object({
    small: z
      .string()
      .meta({
        description:
          'Link to the "small" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
      }),
    large: z
      .string()
      .meta({
        description:
          'Link to the "large" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
      }),
  })
  .meta({
    description: 'SVG images that are used as plugin icons.',
    examples: [{ small: 'small', large: 'large' }],
  })

export type Logos = z.infer<typeof LogosSchema>

export const ScreenshotsInnerSchema = z
  .object({ name: z.string().exactOptional(), path: z.string().exactOptional() })
  .meta({ examples: [{ path: 'path', name: 'name' }] })

export type ScreenshotsInner = z.infer<typeof ScreenshotsInnerSchema>

export const InfoSchema = z
  .object({
    author: AuthorSchema.exactOptional(),
    build: BuildSchema.exactOptional(),
    description: z
      .string()
      .meta({
        description:
          'Description of plugin. Used on the plugins page in Grafana and for search on grafana.com.',
      })
      .exactOptional(),
    keywords: z
      .array(z.string())
      .min(1)
      .meta({ description: 'Array of plugin keywords. Used for search on grafana.com.' }),
    links: z
      .array(LinksInner2Schema)
      .meta({
        description:
          "An array of link objects to be displayed on this plugin's project page in the form `{name: 'foo', url: 'http://example.com'}`. **This field is mandatory**. If you leave this field blank, you'll be asked to submit your plugin again.",
      })
      .exactOptional(),
    logos: LogosSchema,
    screenshots: z
      .array(ScreenshotsInnerSchema)
      .meta({
        description:
          "An array of screenshot objects in the form `{name: 'bar', path: 'img/screenshot.png'}`.",
      })
      .exactOptional(),
    updated: z.string().meta({ description: 'Date when this plugin was built.' }),
    version: z
      .string()
      .meta({ description: '[SemVer](https://semver.org/) version of this commit, e.g. `6.7.1`.' }),
  })
  .meta({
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
  })

export type Info = z.infer<typeof InfoSchema>

export const PluginsInnerSchema = z
  .looseObject({ id: z.string(), type: z.enum(['app', 'datasource', 'panel']), name: z.string() })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['id', 'type', 'name'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({ examples: [{ name: 'name', id: 'id', type: 'app' }] })

export type PluginsInner = z.infer<typeof PluginsInnerSchema>

export const ExtensionsSchema = z
  .looseObject({
    exposedComponents: z
      .array(z.string())
      .meta({ description: 'An array of exposed component ids that this plugin depends on.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['exposedComponents'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
    description: 'Plugin extensions that this plugin depends on.',
    examples: [{ exposedComponents: ['exposedComponents', 'exposedComponents'] }],
  })

export type Extensions = z.infer<typeof ExtensionsSchema>

export const DependenciesSchema = z
  .object({
    grafanaVersion: z
      .string()
      .meta({
        description:
          '(Deprecated) Required Grafana version for this plugin, e.g. `6.x.x 7.x.x` to denote plugin requires Grafana v6.x.x or v7.x.x.',
      })
      .exactOptional(),
    grafanaDependency: z
      .string()
      .meta({
        description:
          'Required Grafana version for this plugin. Validated using https://github.com/npm/node-semver.',
      }),
    plugins: z
      .array(PluginsInnerSchema)
      .meta({
        description:
          'An array of required plugins on which this plugin depends. Only non-core (that is, external plugins) have to be specified in this list.',
      })
      .exactOptional(),
    extensions: ExtensionsSchema.exactOptional(),
  })
  .meta({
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
  })

export type Dependencies = z.infer<typeof DependenciesSchema>

export const EnterpriseFeaturesSchema = z
  .looseObject({
    healthDiagnosticsErrors: z
      .boolean()
      .meta({ description: 'Enable/Disable health diagnostics errors. Requires Grafana >=7.5.5.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['healthDiagnosticsErrors'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
    description: 'Features specific to Grafana Enterprise.',
    examples: [{ healthDiagnosticsErrors: true }],
  })

export type EnterpriseFeatures = z.infer<typeof EnterpriseFeaturesSchema>

export const IncludesInnerSchema = z
  .looseObject({
    uid: z
      .string()
      .meta({ description: 'Unique identifier of the included resource' })
      .exactOptional(),
    type: z.enum(['dashboard', 'datasource', 'page', 'panel']),
    name: z.string().exactOptional(),
    component: z
      .string()
      .meta({ description: '(Legacy) The Angular component to use for a page.' })
      .exactOptional(),
    role: z
      .enum(['Admin', 'Editor', 'Viewer'])
      .meta({
        description: 'The minimum role a user must have to see this page in the navigation menu.',
      })
      .exactOptional(),
    action: z
      .string()
      .meta({
        description:
          'The RBAC action a user must have to see this page in the navigation menu. **Warning**: unless the action targets the plugin, only the action is verified, not what it applies to.',
      })
      .exactOptional(),
    path: z.string().meta({ description: 'Used for app plugins.' }).exactOptional(),
    addToNav: z
      .boolean()
      .meta({ description: 'Add the include to the navigation menu.' })
      .exactOptional(),
    defaultNav: z
      .boolean()
      .meta({ description: 'Page or dashboard when user clicks the icon in the side menu.' })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description:
          'Icon to use in the side menu. For information on available icon, refer to [Icons Overview](https://developers.grafana.com/ui/latest/index.html?path=/story/docs-overview-icon--icons-overview).',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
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
        ].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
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
  })

export type IncludesInner = z.infer<typeof IncludesInnerSchema>

export const QueryOptionsSchema = z
  .object({
    maxDataPoints: z
      .boolean()
      .meta({
        description:
          'For data source plugins. If the `max data points` option should be shown in the query options section in the query editor.',
      })
      .exactOptional(),
    minInterval: z
      .boolean()
      .meta({
        description:
          'For data source plugins. If the `min interval` option should be shown in the query options section in the query editor.',
      })
      .exactOptional(),
    cacheTimeout: z
      .boolean()
      .meta({
        description:
          'For data source plugins. If the `cache timeout` option should be shown in the query options section in the query editor.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      "For data source plugins. There is a query options section in the plugin's query editor and these options can be turned on if needed.",
    examples: [{ maxDataPoints: true, cacheTimeout: true, minInterval: true }],
  })

export type QueryOptions = z.infer<typeof QueryOptionsSchema>

export const ParamsSchema = z
  .looseObject({
    grant_type: z.string().meta({ description: 'OAuth grant type' }).exactOptional(),
    client_id: z.string().meta({ description: 'OAuth client ID' }).exactOptional(),
    client_secret: z
      .string()
      .meta({
        description:
          'OAuth client secret. Usually populated by decrypting the secret from the SecureJson blob.',
      })
      .exactOptional(),
    resource: z.string().meta({ description: 'OAuth resource' }).exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['grant_type', 'client_id', 'client_secret', 'resource'].includes(key) ||
        z.any().safeParse(value).success,
    ),
  )
  .meta({
    description: 'Parameters for the token authentication request.',
    examples: [
      {
        grant_type: 'grant_type',
        resource: 'resource',
        client_secret: 'client_secret',
        client_id: 'client_id',
      },
    ],
  })

export type Params = z.infer<typeof ParamsSchema>

export const TokenAuthSchema = z
  .object({
    url: z.string().meta({ description: 'URL to fetch the authentication token.' }).exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description: 'The list of scopes that your application should be granted access to.',
      })
      .exactOptional(),
    params: ParamsSchema.exactOptional(),
  })
  .meta({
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
  })

export type TokenAuth = z.infer<typeof TokenAuthSchema>

export const Params1Schema = z
  .object({
    token_uri: z.string().exactOptional(),
    client_email: z.string().exactOptional(),
    private_key: z.string().exactOptional(),
  })
  .meta({
    description: 'Parameters for the JWT token authentication request.',
    examples: [
      { token_uri: 'token_uri', client_email: 'client_email', private_key: 'private_key' },
    ],
  })

export type Params1 = z.infer<typeof Params1Schema>

export const JwtTokenAuthSchema = z
  .looseObject({
    url: z.string().meta({ description: 'URL to fetch the JWT token.' }).exactOptional(),
    scopes: z
      .array(z.string())
      .meta({
        description: 'The list of scopes that your application should be granted access to.',
      })
      .exactOptional(),
    params: Params1Schema.exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['url', 'scopes', 'params'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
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
  })

export type JwtTokenAuth = z.infer<typeof JwtTokenAuthSchema>

export const UrlParamsInnerSchema = z
  .object({
    name: z.string().meta({ description: 'Name of the URL parameter' }).exactOptional(),
    content: z.string().meta({ description: 'Value of the URL parameter' }).exactOptional(),
  })
  .meta({ examples: [{ name: 'name', content: 'content' }] })

export type UrlParamsInner = z.infer<typeof UrlParamsInnerSchema>

export const RoutesInnerSchema = z
  .object({
    path: z
      .string()
      .meta({
        description:
          'For data source plugins. The route path that is replaced by the route URL field when proxying the call. **Warning**: Don\'t use an empty string ("").',
      }),
    method: z
      .string()
      .meta({
        description:
          'For data source plugins. Route method matches the HTTP verb like `GET` or `POST`. Multiple methods can be provided as a comma-separated list.',
      })
      .exactOptional(),
    url: z
      .string()
      .meta({
        description: 'For data source plugins. Route URL is where the request is proxied to.',
      })
      .exactOptional(),
    reqSignedIn: z.boolean().exactOptional(),
    reqRole: z.string().exactOptional(),
    reqAction: z
      .string()
      .meta({
        description:
          'The RBAC action a user must have to use this route. **Warning**: unless the action targets the plugin (or a nested datasource plugin), only the action is verified, not what it applies to.',
      })
      .exactOptional(),
    headers: z
      .array(z.any())
      .meta({
        description:
          'For data source plugins. Route headers adds HTTP headers to the proxied request.',
      })
      .exactOptional(),
    body: z
      .record(z.string(), z.any())
      .meta({
        description:
          'For data source plugins. Route headers set the body content and length to the proxied request.',
      })
      .exactOptional(),
    tokenAuth: TokenAuthSchema.exactOptional(),
    jwtTokenAuth: JwtTokenAuthSchema.exactOptional(),
    urlParams: z
      .array(UrlParamsInnerSchema)
      .meta({ description: 'Add URL parameters to a proxy route' })
      .exactOptional(),
  })
  .meta({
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
  })

export type RoutesInner = z.infer<typeof RoutesInnerSchema>

export const PermissionsInnerSchema = z
  .object({
    action: z.string().meta({ description: 'Action, for example: `teams:read`.' }).exactOptional(),
    scope: z
      .string()
      .meta({ description: 'The scope that the plugin needs to access e.g: `teams:*`.' })
      .exactOptional(),
  })
  .meta({ examples: [{ scope: 'scope', action: 'action' }] })

export type PermissionsInner = z.infer<typeof PermissionsInnerSchema>

export const IamSchema = z
  .looseObject({
    permissions: z
      .array(PermissionsInnerSchema)
      .meta({
        description:
          'Permissions are the permissions that the plugin needs its associated service account to have to query Grafana.',
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) => ['permissions'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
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
  })

export type Iam = z.infer<typeof IamSchema>

export const PermissionsInner1Schema = z
  .object({ action: z.string().exactOptional(), scope: z.string().exactOptional() })
  .meta({ examples: [{ scope: 'scope', action: 'action' }] })

export type PermissionsInner1 = z.infer<typeof PermissionsInner1Schema>

export const RoleSchema = z
  .object({
    name: z.string().meta({ description: 'Display name of the role.' }).exactOptional(),
    description: z.string().meta({ description: 'Describes the aim of the role.' }).exactOptional(),
    permissions: z
      .array(PermissionsInner1Schema)
      .meta({ description: 'RBAC permission on the plugin.' })
      .exactOptional(),
  })
  .meta({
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
  })

export type Role = z.infer<typeof RoleSchema>

export const RolesInnerSchema = z
  .object({
    role: RoleSchema.exactOptional(),
    grants: z
      .array(z.string())
      .meta({
        description:
          'Default assignments of the role to Grafana basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`).',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type RolesInner = z.infer<typeof RolesInnerSchema>

export const AddedComponentsInnerSchema = z
  .looseObject({
    targets: z
      .array(z.string())
      .meta({
        description:
          'The extension point ids your plugin registers the extension to, e.g. `["grafana/user/profile/tab"]`',
      }),
    title: z.string().meta({ description: 'The title of your component extension.' }),
    description: z
      .string()
      .meta({ description: 'Additional information about your component extension.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['targets', 'title', 'description'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
    examples: [{ description: 'description', title: 'title', targets: ['targets', 'targets'] }],
  })

export type AddedComponentsInner = z.infer<typeof AddedComponentsInnerSchema>

export const AddedLinksInnerSchema = z
  .looseObject({
    targets: z
      .array(z.string())
      .meta({
        description:
          'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
      }),
    title: z.string().meta({ description: 'The title of your link extension.' }),
    description: z
      .string()
      .meta({ description: 'Additional information about your link extension.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['targets', 'title', 'description'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
    examples: [{ description: 'description', title: 'title', targets: ['targets', 'targets'] }],
  })

export type AddedLinksInner = z.infer<typeof AddedLinksInnerSchema>

export const AddedFunctionsInnerSchema = z
  .looseObject({
    targets: z
      .array(z.string())
      .meta({
        description:
          'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
      }),
    title: z.string().meta({ description: 'The title of your function extension.' }),
    description: z
      .string()
      .meta({ description: 'Additional information about your function extension.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['targets', 'title', 'description'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
    examples: [{ description: 'description', title: 'title', targets: ['targets', 'targets'] }],
  })

export type AddedFunctionsInner = z.infer<typeof AddedFunctionsInnerSchema>

export const ExposedComponentsInnerSchema = z
  .looseObject({
    id: z
      .string()
      .meta({
        description:
          'A unique identifier for your exposed component. This is used to reference the component in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-component/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/exposed-component/v1`.',
      }),
    title: z.string().meta({ description: 'The title of your exposed component.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Additional information about your exposed component.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['id', 'title', 'description'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({ examples: [{ description: 'description', id: 'id', title: 'title' }] })

export type ExposedComponentsInner = z.infer<typeof ExposedComponentsInnerSchema>

export const ExtensionPointsInnerSchema = z
  .looseObject({
    id: z
      .string()
      .meta({
        description:
          'A unique identifier for your extension point. This is used to reference the extension point in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-my-extension-point/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/extension-point/v1`.',
      }),
    title: z.string().meta({ description: 'The title of your extension point.' }).exactOptional(),
    description: z
      .string()
      .meta({ description: 'Additional information about your extension point.' })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        ['id', 'title', 'description'].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({ examples: [{ description: 'description', id: 'id', title: 'title' }] })

export type ExtensionPointsInner = z.infer<typeof ExtensionPointsInnerSchema>

export const Extensions1Schema = z
  .looseObject({
    addedComponents: z
      .array(AddedComponentsInnerSchema)
      .meta({
        description:
          "This list must contain all component extensions that your plugin registers to other extension points using [`.addComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addcomponent). **Components that are not listed here won't work.**",
      })
      .exactOptional(),
    addedLinks: z
      .array(AddedLinksInnerSchema)
      .meta({
        description:
          "This list must contain all link extensions that your plugin registers to other extension points using [`.addLink()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addlink). **Links that are not listed here won't work.**",
      })
      .exactOptional(),
    addedFunctions: z
      .array(AddedFunctionsInnerSchema)
      .meta({
        description:
          "This list must contain all function extensions that your plugin registers to other extension points using [`.addedFunctions()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addfunction). **Functions that are not listed here won't work.**",
      })
      .exactOptional(),
    exposedComponents: z
      .array(ExposedComponentsInnerSchema)
      .meta({
        description:
          "This list must contain all components that your plugin exposes using [`.exposeComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#exposecomponent). **Components that are not listed here won't work.**",
      })
      .exactOptional(),
    extensionPoints: z
      .array(ExtensionPointsInnerSchema)
      .meta({
        description:
          "This list must contain all extension points that your plugin defines using [`usePluginLinks()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#usepluginlinks) or [`usePluginComponents()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#useplugincomponents). **Extension points that are not listed in here won't work.**",
      })
      .exactOptional(),
  })
  .refine((val) =>
    Object.entries(val).every(
      ([key, value]) =>
        [
          'addedComponents',
          'addedLinks',
          'addedFunctions',
          'exposedComponents',
          'extensionPoints',
        ].includes(key) || z.any().safeParse(value).success,
    ),
  )
  .meta({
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
  })

export type Extensions1 = z.infer<typeof Extensions1Schema>

export const JsonSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Unique name of the plugin. If the plugin is published on grafana.com, then the plugin `id` has to follow the naming conventions.',
      }),
    type: z.enum(['app', 'datasource', 'panel', 'renderer']).meta({ description: 'Plugin type.' }),
    info: InfoSchema,
    name: z
      .string()
      .meta({
        description: 'Human-readable name of the plugin that is shown to the user in the UI.',
      }),
    dependencies: DependenciesSchema,
    $schema: z
      .string()
      .meta({
        description:
          'Schema definition for the plugin.json file. Used primarily for schema validation.',
      })
      .exactOptional(),
    alerting: z
      .boolean()
      .meta({
        description:
          'For data source plugins, if the plugin supports alerting. Requires `backend` to be set to `true`.',
      })
      .exactOptional(),
    annotations: z
      .boolean()
      .meta({ description: 'For data source plugins, if the plugin supports annotation queries.' })
      .exactOptional(),
    autoEnabled: z
      .boolean()
      .meta({
        description:
          'Set to true for app plugins that should be enabled and pinned to the navigation bar in all orgs.',
      })
      .exactOptional(),
    backend: z
      .boolean()
      .meta({ description: 'If the plugin has a backend component.' })
      .exactOptional(),
    buildMode: z
      .string()
      .meta({
        description:
          'The build mode of the plugin. This field is set automatically at build time, so it should not be provided manually.',
      })
      .exactOptional(),
    builtIn: z
      .boolean()
      .meta({
        description:
          "[internal only] Indicates whether the plugin is developed and shipped as part of Grafana. Also known as a 'core plugin'.",
      })
      .exactOptional(),
    category: z
      .string()
      .meta({
        description:
          'Plugin category used on the Add new connection page. Can be one from the list: "tsdb", "logging", "cloud", "tracing", "profiling", "sql", "enterprise", "iot", "other", empty string or custom string',
      })
      .exactOptional(),
    docsPath: z
      .string()
      .meta({ description: 'Path to the directory containing plugin documentation.' })
      .exactOptional(),
    enterpriseFeatures: EnterpriseFeaturesSchema.exactOptional(),
    executable: z
      .string()
      .meta({
        description:
          'The first part of the file name of the backend component executable. There can be multiple executables built for different operating system and architecture. Grafana will check for executables named `<executable>_<$GOOS>_<lower case $GOARCH><.exe for Windows>`, e.g. `plugin_linux_amd64`. Combination of $GOOS and $GOARCH can be found here: https://golang.org/doc/install/source#environment.',
      })
      .exactOptional(),
    hideFromList: z
      .boolean()
      .meta({
        description:
          "[internal only] Excludes the plugin from listings in Grafana's UI. Only allowed for `builtIn` plugins.",
      })
      .exactOptional(),
    includes: z
      .array(IncludesInnerSchema)
      .meta({ description: 'Resources to include in plugin.' })
      .exactOptional(),
    logs: z
      .boolean()
      .meta({
        description:
          'For data source plugins, if the plugin supports logs. It may be used to filter logs only features.',
      })
      .exactOptional(),
    metrics: z
      .boolean()
      .meta({
        description:
          'For data source plugins, if the plugin supports metric queries. Used to enable the plugin in the panel editor.',
      })
      .exactOptional(),
    mixed: z
      .boolean()
      .meta({
        description:
          "[internal only] For data source plugins, marks the plugin as a 'mixed' data source — one whose queries each carry their own `datasource` reference and are delegated to other data sources. When `true`, Grafana preserves the per-query `datasource` field instead of overwriting it with the plugin's own ref. Used by the built-in `-- Mixed --` data source. Setting this on a regular data source plugin will break query routing.",
      })
      .exactOptional(),
    multiValueFilterOperators: z
      .boolean()
      .meta({
        description:
          'For data source plugins, if the plugin supports multi value operators in filters.',
      })
      .exactOptional(),
    pascalName: z
      .string()
      .meta({
        description:
          '[internal only] The PascalCase name for the plugin. Used for creating machine-friendly identifiers, typically in code generation. If not provided, defaults to name, but title-cased and sanitized (only alphabetical characters allowed).',
      })
      .exactOptional(),
    preload: z
      .boolean()
      .meta({
        description:
          'Initialize plugin on startup. By default, the plugin initializes on first use, but when preload is set to true the plugin loads when the Grafana web app loads the first time. Only applicable to app plugins. When setting to `true`, implement [frontend code splitting](https://grafana.com/developers/plugin-tools/get-started/best-practices#app-plugins) to minimise performance implications.',
      })
      .exactOptional(),
    suggestions: z
      .boolean()
      .meta({
        description:
          "For panel plugins. If set to true, the plugin's suggestions supplier will be invoked and any suggestions returned will be included in the Suggestions pane in the Panel Editor.",
      })
      .exactOptional(),
    queryOptions: QueryOptionsSchema.exactOptional(),
    routes: z
      .array(RoutesInnerSchema)
      .meta({
        description:
          'For data source plugins. Proxy routes used for plugin authentication and adding headers to HTTP requests made by the plugin. For more information, refer to [Authentication for data source plugins](https://grafana.com/developers/plugin-tools/how-to-guides/data-source-plugins/add-authentication-for-data-source-plugins).',
      })
      .exactOptional(),
    skipDataQuery: z
      .boolean()
      .meta({ description: 'For panel plugins. Hides the query editor.' })
      .exactOptional(),
    skipDefaultQuery: z
      .boolean()
      .meta({
        description:
          'Alpha. For panel plugins, suppress the automatic starter query while allowing users to add queries explicitly. If both skipDataQuery and skipDefaultQuery are true, skipDataQuery takes precedence.',
      })
      .exactOptional(),
    state: z
      .enum(['alpha', 'beta', 'deprecated', 'stable'])
      .meta({ description: 'Describes plugins life cycle status' })
      .exactOptional(),
    streaming: z
      .boolean()
      .meta({
        description:
          'For data source plugins, if the plugin supports streaming. Used in Explore to start live streaming.',
      })
      .exactOptional(),
    tracing: z
      .boolean()
      .meta({
        description:
          'For data source plugins, if the plugin supports tracing. Used for example to link logs (e.g. Loki logs) with tracing plugins.',
      })
      .exactOptional(),
    iam: IamSchema.exactOptional(),
    roles: z
      .array(RolesInnerSchema)
      .meta({
        description:
          'List of RBAC roles defined by the plugin and their default assignments to basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`). Requires Grafana version 9.4.0 or later.',
      })
      .exactOptional(),
    extensions: Extensions1Schema.exactOptional(),
    languages: z
      .array(z.string())
      .meta({
        description:
          'The list of languages supported by the plugin. Each entry should be a locale identifier in the format `language-COUNTRY`, for example `en-US`, `es-ES`, or `de-DE`.',
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Json = z.infer<typeof JsonSchema>

export const ManagedSchema = z
  .object({ enabled: z.boolean(), strategy: z.string().exactOptional() })
  .meta({ examples: [{ strategy: 'strategy', enabled: true }] })

export type Managed = z.infer<typeof ManagedSchema>

export const FormattedApiPluginSchema = z
  .object({
    status: z.string(),
    id: z.number(),
    typeId: z.number(),
    typeName: z.string(),
    typeCode: z.string(),
    slug: z.string(),
    name: z.string(),
    description: z.string(),
    version: z.string(),
    versionStatus: z.string(),
    versionSignatureType: z.string(),
    versionDistributionType: z.string(),
    versionSignedByOrg: z.string(),
    versionSignedByOrgName: z.string(),
    userId: z.number(),
    orgId: z.number(),
    orgName: z.string(),
    orgSlug: z.string(),
    orgUrl: z.string(),
    url: z.string(),
    createdAt: z.string(),
    updatedAt: z.string(),
    releaseCountLastYear: z.number().exactOptional(),
    activeInstances: z.number().nullable().exactOptional(),
    downloads: z.number(),
    verified: z.boolean(),
    featured: z.number(),
    internal: z.boolean(),
    downloadSlug: z.string(),
    popularity: z.number(),
    datasourceQueryCount: z.number().nullable().exactOptional(),
    signatureType: z.string(),
    packages: z.object({}),
    links: z.array(LinksInnerSchema),
    angularDetected: z.boolean(),
    licenseUrl: z.string().exactOptional(),
    documentationUrl: z.string().exactOptional(),
    json: JsonSchema.exactOptional(),
    category: z.string().exactOptional(),
    managed: ManagedSchema.exactOptional(),
    hasDocumentation: z.boolean().exactOptional(),
    prices: z.object({}).exactOptional(),
  })
  .meta({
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
  })

export type FormattedApiPlugin = z.infer<typeof FormattedApiPluginSchema>

export const FormattedApiStackRegionAnyOfSchema = z
  .object({
    id: z.number(),
    status: z.string(),
    visibility: z.string(),
    slug: z.string(),
    name: z.string(),
    publicName: z.string(),
    description: z.string(),
    provider: z.enum(['aws', 'azure', 'fedramp-palantir', 'gcp', 'metal']),
    createdAt: z.string(),
    updatedAt: z.string().nullable(),
    sortOrder: z.number(),
  })
  .meta({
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
  })

export type FormattedApiStackRegionAnyOf = z.infer<typeof FormattedApiStackRegionAnyOfSchema>

export const PdcPrivateConnectivityInfoAnyOfSchema = z
  .object({
    privateDNS: z.string(),
    serviceName: z.string(),
    regions: z.array(z.string()).exactOptional(),
    endpointName: z.string().exactOptional(),
    serviceId: z.string().exactOptional(),
    availabilityZones: z.array(z.string()).exactOptional(),
    availabilityZoneIds: z.array(z.string()).exactOptional(),
  })
  .nullable()

export type PdcPrivateConnectivityInfoAnyOf = z.infer<typeof PdcPrivateConnectivityInfoAnyOfSchema>

export const PdcPrivateConnectivityInfoAnyOf1Schema = z
  .object({
    serviceAttachment: z.string(),
    domainNames: z.array(z.string()),
    endpointName: z.string(),
  })
  .nullable()

export type PdcPrivateConnectivityInfoAnyOf1 = z.infer<
  typeof PdcPrivateConnectivityInfoAnyOf1Schema
>

export const PdcPrivateConnectivityInfoAnyOf2Schema = z
  .object({ alias: z.string(), endpointName: z.string().exactOptional() })
  .nullable()

export type PdcPrivateConnectivityInfoAnyOf2 = z.infer<
  typeof PdcPrivateConnectivityInfoAnyOf2Schema
>

export const ApiAnyOfSchema = z.object({
  privateDNS: z.string(),
  serviceName: z.string(),
  regions: z.array(z.string()).exactOptional(),
  endpointName: z.string().exactOptional(),
  serviceId: z.string().exactOptional(),
  availabilityZones: z.array(z.string()).exactOptional(),
  availabilityZoneIds: z.array(z.string()).exactOptional(),
})

export type ApiAnyOf = z.infer<typeof ApiAnyOfSchema>

export const ApiAnyOf1Schema = z.object({
  serviceAttachment: z.string(),
  domainNames: z.array(z.string()),
  endpointName: z.string(),
})

export type ApiAnyOf1 = z.infer<typeof ApiAnyOf1Schema>

export const ApiAnyOf2Schema = z.object({
  alias: z.string(),
  endpointName: z.string().exactOptional(),
})

export type ApiAnyOf2 = z.infer<typeof ApiAnyOf2Schema>

export const ApiSchema = z.union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Api = z.infer<typeof ApiSchema>

export const GatewaySchema = z.union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Gateway = z.infer<typeof GatewaySchema>

export const PdcPrivateConnectivityInfoAnyOf3Schema = z
  .object({ api: ApiSchema, gateway: GatewaySchema })
  .nullable()

export type PdcPrivateConnectivityInfoAnyOf3 = z.infer<
  typeof PdcPrivateConnectivityInfoAnyOf3Schema
>

export const MimirSchema = z.union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Mimir = z.infer<typeof MimirSchema>

export const GraphiteSchema = z.union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Graphite = z.infer<typeof GraphiteSchema>

export const OtlpSchema = z.union([
  PdcPrivateConnectivityInfoAnyOfSchema,
  PdcPrivateConnectivityInfoAnyOf1Schema,
  PdcPrivateConnectivityInfoAnyOf2Schema,
])

export type Otlp = z.infer<typeof OtlpSchema>

export const PdcPrivateConnectivityInfoAnyOf4Schema = z
  .object({
    mimir: MimirSchema,
    graphite: GraphiteSchema.exactOptional(),
    otlp: OtlpSchema.exactOptional(),
  })
  .nullable()

export type PdcPrivateConnectivityInfoAnyOf4 = z.infer<
  typeof PdcPrivateConnectivityInfoAnyOf4Schema
>

export const PdcPrivateConnectivityInfoSchema = z.union([
  PdcPrivateConnectivityInfoAnyOfSchema,
  PdcPrivateConnectivityInfoAnyOf1Schema,
  PdcPrivateConnectivityInfoAnyOf2Schema,
  PdcPrivateConnectivityInfoAnyOf3Schema,
  PdcPrivateConnectivityInfoAnyOf4Schema,
])

export type PdcPrivateConnectivityInfo = z.infer<typeof PdcPrivateConnectivityInfoSchema>

export const OtlpPrivateConnectivityInfoSchema = z.union([
  PdcPrivateConnectivityInfoAnyOfSchema,
  PdcPrivateConnectivityInfoAnyOf1Schema,
  PdcPrivateConnectivityInfoAnyOf2Schema,
  PdcPrivateConnectivityInfoAnyOf3Schema,
  PdcPrivateConnectivityInfoAnyOf4Schema,
])

export type OtlpPrivateConnectivityInfo = z.infer<typeof OtlpPrivateConnectivityInfoSchema>

export const FormattedApiStackRegionAnyOf1Schema = z.object({
  stackStateServiceUrl: z.string(),
  syntheticMonitoringApiUrl: z.string(),
  insightsApiUrl: z.string(),
  integrationsApiUrl: z.string(),
  hostedExportersApiUrl: z.string(),
  machineLearningApiUrl: z.string(),
  llmGatewayUrl: z.string(),
  assistantUrl: z.string(),
  sigilUrl: z.string(),
  agentO11YUrl: z.string(),
  workflowEngineUrl: z.string(),
  mobileGatewayUrl: z.string(),
  slackServiceUrl: z.string(),
  sensitiveDataUrl: z.string(),
  incidentApiUrl: z.string(),
  oncallApiUrl: z.string(),
  faroEndpointUrl: z.string(),
  pdcClusterSlug: z.string(),
  pdcHostname: z.string(),
  pdcPrivateConnectivityInfo: PdcPrivateConnectivityInfoSchema,
  otlpHttpUrl: z.string().nullable(),
  otlpPrivateConnectivityInfo: OtlpPrivateConnectivityInfoSchema,
  authApiUrl: z.string(),
  authApiTokenSet: z.boolean(),
  hgClusterId: z.number(),
  hgClusterSlug: z.string(),
  hgClusterName: z.string(),
  hgClusterUrl: z.string(),
  hmPromClusterId: z.number(),
  hmPromClusterSlug: z.string(),
  hmPromClusterName: z.string(),
  hmPromClusterUrl: z.string(),
  hmGraphiteClusterId: z.number(),
  hmGraphiteClusterSlug: z.string(),
  hmGraphiteClusterName: z.string(),
  hmGraphiteClusterUrl: z.string(),
  hlClusterId: z.number(),
  hlClusterSlug: z.string(),
  hlClusterName: z.string(),
  hlClusterUrl: z.string(),
  amClusterId: z.number(),
  amClusterSlug: z.string(),
  amClusterName: z.string(),
  amClusterUrl: z.string(),
  htClusterId: z.number(),
  htClusterSlug: z.string(),
  htClusterName: z.string(),
  htClusterUrl: z.string(),
  hpClusterId: z.number(),
  hpClusterSlug: z.string(),
  hpClusterName: z.string(),
  hpClusterUrl: z.string(),
  agmClusterId: z.number(),
  agmClusterSlug: z.string(),
  agmClusterName: z.string(),
  agmClusterUrl: z.string(),
  assertsGraphClusterId: z.number(),
  assertsGraphClusterSlug: z.string(),
  assertsGraphClusterName: z.string(),
  assertsGraphClusterApiUrl: z.string().nullable().exactOptional(),
  providerRegion: z.string(),
  isStub: z.boolean(),
  geoLocation: z.array(z.number()).exactOptional(),
  countryCode: z.string().exactOptional(),
  complete: z.boolean(),
  readyForStacks: z.boolean(),
  labels: z.object({}).exactOptional(),
  id: z.number(),
  status: z.string(),
  visibility: z.string(),
  slug: z.string(),
  name: z.string(),
  publicName: z.string(),
  description: z.string(),
  provider: z.enum(['aws', 'azure', 'fedramp-palantir', 'gcp', 'metal']),
  createdAt: z.string(),
  updatedAt: z.string().nullable(),
  sortOrder: z.number(),
})

export type FormattedApiStackRegionAnyOf1 = z.infer<typeof FormattedApiStackRegionAnyOf1Schema>

export const FormattedApiStackRegionSchema = z.union([
  FormattedApiStackRegionAnyOfSchema,
  FormattedApiStackRegionAnyOf1Schema,
])

export type FormattedApiStackRegion = z.infer<typeof FormattedApiStackRegionSchema>

export const FormattedOrgMembershipMarketplaceSubscriptionSchema = z
  .object({ provider: z.enum(['aws', 'azure', 'gcp']), isLegacy: z.boolean() })
  .nullable()
  .meta({ examples: [{ isLegacy: true, provider: 'aws' }] })

export type FormattedOrgMembershipMarketplaceSubscription = z.infer<
  typeof FormattedOrgMembershipMarketplaceSubscriptionSchema
>

export const FormattedOrgMembershipGrafanaStaffAccessSchema = z
  .object({
    accessExpiresAt: z.iso.datetime({ offset: true }),
    ticketId: z.string().nullable().exactOptional(),
    publicReason: z.string().nullable().exactOptional(),
  })
  .nullable()
  .meta({
    examples: [
      {
        publicReason: 'publicReason',
        accessExpiresAt: '2000-01-23T04:56:07.000+00:00',
        ticketId: 'ticketId',
      },
    ],
  })

export type FormattedOrgMembershipGrafanaStaffAccess = z.infer<
  typeof FormattedOrgMembershipGrafanaStaffAccessSchema
>

export const FormattedOrgMembershipSchema = z
  .object({
    id: z.int(),
    orgId: z.int(),
    userId: z.int(),
    status: z.number(),
    createdAt: z.string(),
    updatedAt: z.string().nullable(),
    defaultOrg: z.number(),
    role: z.enum(['Admin', 'Editor', 'None', 'SSO Access', 'Viewer']),
    privacy: z.number(),
    billing: z.number(),
    security: z.number(),
    createdBy: z.string(),
    updatedBy: z.string(),
    orgName: z.string(),
    orgSlug: z.string(),
    orgUrl: z.string(),
    grafanaCloud: z.union([
      z.literal(0),
      z.literal(1),
      z.literal(11),
      z.literal(2),
      z.literal(31),
      z.literal(4),
      z.literal(41),
      z.literal(6),
      z.literal(9),
    ]),
    resellerId: z.number().nullable(),
    contractTypeId: z.union([z.literal(0), z.literal(1), z.literal(2)]),
    allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
    hlUsage: z.number(),
    hmCurrentGraphiteUsage: z.number(),
    hmCurrentPrometheusUsage: z.number(),
    hgDatasourceCnts: z.string(),
    userFirstName: z.string(),
    userLastName: z.string(),
    userUsername: z.string(),
    userStatus: z.enum(['active', 'deleted', 'pending', 'unknown']).exactOptional(),
    userEmail: z.string(),
    userName: z.string(),
    subscriptions: SubscriptionsSchema,
    marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
    mfaEnabled: z.boolean().exactOptional(),
    extraPermissions: z
      .array(
        z.enum([
          'accesspolicies:write',
          'orgs:read',
          'support-ticket-comments:write',
          'support-tickets:read',
          'support-tickets:write',
        ]),
      )
      .exactOptional(),
    grafanaStaffAccess: FormattedOrgMembershipGrafanaStaffAccessSchema.exactOptional(),
  })
  .meta({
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
  })

export type FormattedOrgMembership = z.infer<typeof FormattedOrgMembershipSchema>

export const MarketplaceLicenseRenewalResponseSchema = z
  .object({ token: z.string() })
  .meta({ examples: [{ token: 'token' }] })

export type MarketplaceLicenseRenewalResponse = z.infer<
  typeof MarketplaceLicenseRenewalResponseSchema
>

export const ItemsInnerSchema = z
  .object({ month: z.number(), year: z.number() })
  .meta({ examples: [{ month: 0.8008281904610115, year: 6.027456183070403 }] })

export type ItemsInner = z.infer<typeof ItemsInnerSchema>

export const OrgBilledUsageHistorySchema = z
  .object({
    $schema: z
      .string()
      .meta({ description: 'A URL to the JSON Schema for this object.' })
      .exactOptional(),
    items: z.array(ItemsInnerSchema),
  })
  .meta({
    examples: [
      {
        $schema: '$schema',
        items: [
          { month: 0.8008281904610115, year: 6.027456183070403 },
          { month: 0.8008281904610115, year: 6.027456183070403 },
        ],
      },
    ],
  })

export type OrgBilledUsageHistory = z.infer<typeof OrgBilledUsageHistorySchema>

export const ItemsInner1Schema = z
  .object({
    id: z.int(),
    orgId: z.int(),
    userId: z.int(),
    status: z.number(),
    createdAt: z.string(),
    updatedAt: z.string().nullable(),
    defaultOrg: z.number(),
    role: z.enum(['Admin', 'Editor', 'None', 'SSO Access', 'Viewer']),
    privacy: z.number(),
    billing: z.number(),
    security: z.number(),
    createdBy: z.string(),
    updatedBy: z.string(),
    orgName: z.string(),
    orgSlug: z.string(),
    orgUrl: z.string(),
    grafanaCloud: z.union([
      z.literal(0),
      z.literal(1),
      z.literal(11),
      z.literal(2),
      z.literal(31),
      z.literal(4),
      z.literal(41),
      z.literal(6),
      z.literal(9),
    ]),
    resellerId: z.number().nullable(),
    contractTypeId: z.union([z.literal(0), z.literal(1), z.literal(2)]),
    allowGCloudTrial: z.boolean(),
    hlUsage: z.number(),
    hmCurrentGraphiteUsage: z.number(),
    hmCurrentPrometheusUsage: z.number(),
    hgDatasourceCnts: z.string(),
    userFirstName: z.string(),
    userLastName: z.string(),
    userUsername: z.string(),
    userStatus: z.enum(['active', 'deleted', 'pending', 'unknown']).exactOptional(),
    userEmail: z.string(),
    userName: z.string(),
    subscriptions: SubscriptionsSchema,
    marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
    mfaEnabled: z.boolean().exactOptional(),
    extraPermissions: z
      .array(
        z.enum([
          'accesspolicies:write',
          'orgs:read',
          'support-ticket-comments:write',
          'support-tickets:read',
          'support-tickets:write',
        ]),
      )
      .exactOptional(),
    grafanaStaffAccess: FormattedOrgMembershipGrafanaStaffAccessSchema.exactOptional(),
  })
  .meta({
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
  })

export type ItemsInner1 = z.infer<typeof ItemsInner1Schema>

export const OrgMemberListResponseSchema = z
  .object({
    total: z.number().exactOptional(),
    pages: z.number().exactOptional(),
    page: z.number().exactOptional(),
    perPage: z.number().exactOptional(),
    totalCount: z.number().exactOptional(),
    orderBy: z.string().exactOptional(),
    direction: z.string().exactOptional(),
    cursor: z.number().exactOptional(),
    nextCursor: z.number().exactOptional(),
    items: z.array(ItemsInner1Schema),
    links: z.array(LinksInnerSchema),
  })
  .meta({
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
  })

export type OrgMemberListResponse = z.infer<typeof OrgMemberListResponseSchema>

export const StackRegionV1Schema = z.strictObject({
  description: z.string().nullable(),
  id: z
    .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
    .transform((val) => BigInt(val))
    .pipe(z.int64())
    .meta({ description: 'id of the region' }),
  name: z.string(),
  provider: z.string(),
  publicName: z.string().nullable(),
  slug: z.string().meta({ description: 'slug of the region' }),
  visibility: z.enum(['public', 'private', 'customer-restricted']),
})

export type StackRegionV1 = z.infer<typeof StackRegionV1Schema>

export const APIListResponseStackRegionV1Schema = z.strictObject({
  items: z.array(StackRegionV1Schema).nullable(),
})

export type APIListResponseStackRegionV1 = z.infer<typeof APIListResponseStackRegionV1Schema>

export const BasicPrivateConnectivityInfoSchema = z
  .strictObject({
    alias: z.string().exactOptional(),
    availabilityZoneIds: z.array(z.string()).nullable().exactOptional(),
    availabilityZones: z.array(z.string()).nullable().exactOptional(),
    domainNames: z.array(z.string()).nullable().exactOptional(),
    endpointName: z.string().exactOptional(),
    privateDNS: z.string().exactOptional(),
    regions: z.array(z.string()).nullable().exactOptional(),
    serviceAttachment: z.string().exactOptional(),
    serviceName: z.string().exactOptional(),
  })
  .meta({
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
  })

export type BasicPrivateConnectivityInfo = z.infer<typeof BasicPrivateConnectivityInfoSchema>

export const CreateServiceAccountBodyIsDisabledSchema = z
  .xor([z.boolean(), z.int(), z.string()])
  .meta({ description: 'whether the service account is disabled' })

export type CreateServiceAccountBodyIsDisabled = z.infer<
  typeof CreateServiceAccountBodyIsDisabledSchema
>

export const CreateServiceAccountBodySchema = z
  .strictObject({
    isDisabled: CreateServiceAccountBodyIsDisabledSchema.exactOptional(),
    name: z.string().meta({ description: 'service account name' }),
    role: z.string().meta({ description: "the service account's role" }),
  })
  .meta({ examples: [{ role: 'role', name: 'name', isDisabled: true }] })

export type CreateServiceAccountBody = z.infer<typeof CreateServiceAccountBodySchema>

export const CreateServiceAccountTokenBodySchema = z
  .strictObject({
    name: z.string().meta({ description: 'service account token name' }),
    secondsToLive: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'seconds until expiry; omit for no expiry' })
      .exactOptional(),
  })
  .meta({ examples: [{ name: 'name', secondsToLive: 0 }] })

export type CreateServiceAccountTokenBody = z.infer<typeof CreateServiceAccountTokenBodySchema>

export const ErrorPayloadSchema = z
  .strictObject({
    code: z.string(),
    message: z.string(),
    requestId: z.string(),
    statusCode: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64()),
  })
  .meta({ examples: [{ code: 'code', requestId: 'requestId', message: 'message', statusCode: 6 }] })

export type ErrorPayload = z.infer<typeof ErrorPayloadSchema>

export const StackConnectionAppPlatformV1Schema = z
  .strictObject({ caData: z.string().exactOptional(), url: z.string() })
  .meta({ examples: [{ url: 'url', caData: 'caData' }] })

export type StackConnectionAppPlatformV1 = z.infer<typeof StackConnectionAppPlatformV1Schema>

export const StackConnectionPdcV1Schema = z
  .strictObject({
    api: BasicPrivateConnectivityInfoSchema,
    gateway: BasicPrivateConnectivityInfoSchema,
  })
  .meta({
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
  })

export type StackConnectionPdcV1 = z.infer<typeof StackConnectionPdcV1Schema>

export const InstanceConnectionTenantSchema = z
  .strictObject({
    allowlistUrl: z.string().meta({ description: 'Allowlist API endpoint' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'tenant id' }),
    info: BasicPrivateConnectivityInfoSchema.exactOptional(),
    ipAllowListCNAME: z.string().nullable().meta({ description: 'IP allow list CNAME' }),
    type: z.string().meta({ description: 'tenant type' }),
  })
  .meta({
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
  })

export type InstanceConnectionTenant = z.infer<typeof InstanceConnectionTenantSchema>

export const FormattedApiInstancePrivateConnectivityInfoSchema = z
  .strictObject({
    otlp: BasicPrivateConnectivityInfoSchema.exactOptional(),
    pdc: StackConnectionPdcV1Schema.exactOptional(),
    tenants: z.array(InstanceConnectionTenantSchema).nullable(),
  })
  .meta({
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
  })

export type FormattedApiInstancePrivateConnectivityInfo = z.infer<
  typeof FormattedApiInstancePrivateConnectivityInfoSchema
>

export const FormattedApiInstanceConnectionsSchema = z
  .strictObject({
    appPlatform: StackConnectionAppPlatformV1Schema.exactOptional(),
    influxUrl: z.string().exactOptional(),
    oncallApiUrl: z.string().exactOptional(),
    otlpHttpUrl: z.string().nullable(),
    otlpMultiAZ: z.boolean(),
    privateConnectivityInfo: FormattedApiInstancePrivateConnectivityInfoSchema,
    syntheticMonitoringApiUrl: z.string().exactOptional(),
  })
  .meta({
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
  })

export type FormattedApiInstanceConnections = z.infer<typeof FormattedApiInstanceConnectionsSchema>

export const InstanceUserSchema = z
  .strictObject({
    createdAt: z.string().meta({ description: 'when the user was created' }),
    email: z.string().meta({ description: 'email of the user' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'id of the user' }),
    isServiceAccount: z.boolean().meta({ description: 'whether the user is a service account' }),
    lastSeenAt: z
      .string()
      .nullable()
      .meta({ description: 'when the user was last seen, null if never' }),
    login: z.string().meta({ description: 'login/username of the user' }),
    name: z.string().meta({ description: 'full name of the user' }),
    role: z.string().meta({ description: 'role of the user on the instance' }),
    updatedAt: z.string().meta({ description: 'when the user was last updated' }),
  })
  .meta({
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
  })

export type InstanceUser = z.infer<typeof InstanceUserSchema>

export const InstanceUsersResponseSchema = z
  .strictObject({
    items: z.array(InstanceUserSchema).nullable().meta({ description: "the instance's users" }),
  })
  .meta({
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
  })

export type InstanceUsersResponse = z.infer<typeof InstanceUsersResponseSchema>

export const NewApiKeyResultSchema = z
  .strictObject({
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'service account token id' }),
    key: z.string().meta({ description: 'the generated service account token secret' }),
    name: z.string().meta({ description: 'service account token name' }),
  })
  .meta({ examples: [{ name: 'name', id: 0, key: 'key' }] })

export type NewApiKeyResult = z.infer<typeof NewApiKeyResultSchema>

export const StackV1Schema = z
  .strictObject({
    deleteProtection: z.boolean().meta({ description: 'protection active or not for the stack' }),
    description: z.string().nullable().meta({ description: 'description of the stack' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'id of the stack' }),
    labels: z.record(z.string(), z.string()).meta({ description: 'labels to add to the stack' }),
    name: z.string().meta({ description: 'of the stack' }),
    orgId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'id of the org' }),
    orgSlug: z.string().meta({ description: 'org owning the stack' }),
    region: z.string().meta({ description: 'region of the stack' }),
    slug: z.string().meta({ description: 'slug of the stack' }),
    url: z.string().meta({ description: 'url for the stack' }),
  })
  .meta({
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
  })

export type StackV1 = z.infer<typeof StackV1Schema>

export const PaginatedResponseStackV1Schema = z
  .strictObject({
    items: z
      .array(StackV1Schema)
      .nullable()
      .meta({ description: 'items requested for the current page' }),
    page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'index of the current page (starting on 1)' }),
    pageSize: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'applied page size' }),
    pages: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'number of pages' }),
    total: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'total of amount of items matching the request' }),
  })
  .meta({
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
  })

export type PaginatedResponseStackV1 = z.infer<typeof PaginatedResponseStackV1Schema>

export const ServiceAccountDTOSchema = z
  .strictObject({
    accessControl: z
      .record(z.string(), z.boolean())
      .meta({ description: 'resolved access control permissions' })
      .exactOptional(),
    avatarUrl: z.string().meta({ description: "the service account's avatar url" }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'service account id' }),
    isDisabled: z.boolean().meta({ description: 'whether the service account is disabled' }),
    isExternal: z
      .boolean()
      .meta({ description: 'whether the service account is externally managed' })
      .exactOptional(),
    login: z.string().meta({ description: 'service account login' }),
    name: z.string().meta({ description: 'service account name' }),
    orgId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'grafana org id the service account belongs to' }),
    role: z.string().meta({ description: "the service account's role" }),
    tokens: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'number of tokens on the service account' }),
    uid: z.string().meta({ description: 'service account uid' }).exactOptional(),
  })
  .meta({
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
  })

export type ServiceAccountDTO = z.infer<typeof ServiceAccountDTOSchema>

export const ServiceAccountProfileDTOSchema = z
  .strictObject({
    accessControl: z
      .record(z.string(), z.boolean())
      .meta({ description: 'resolved access control permissions' })
      .exactOptional(),
    avatarUrl: z.string().meta({ description: "the service account's avatar url" }),
    createdAt: z.string().meta({ description: 'when the service account was created (RFC3339)' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'service account id' }),
    isDisabled: z.boolean().meta({ description: 'whether the service account is disabled' }),
    isExternal: z
      .boolean()
      .meta({ description: 'whether the service account is externally managed' })
      .exactOptional(),
    login: z.string().meta({ description: 'service account login' }),
    name: z.string().meta({ description: 'service account name' }),
    orgId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'grafana org id the service account belongs to' }),
    requiredBy: z
      .string()
      .meta({ description: 'the external service requiring this service account' })
      .exactOptional(),
    role: z.string().meta({ description: "the service account's role" }),
    teams: z
      .array(z.string())
      .nullable()
      .meta({ description: 'names of the teams the service account belongs to' }),
    tokens: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'number of tokens on the service account' })
      .exactOptional(),
    uid: z.string().meta({ description: 'service account uid' }).exactOptional(),
    updatedAt: z
      .string()
      .meta({ description: 'when the service account was last updated (RFC3339)' }),
  })
  .meta({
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
  })

export type ServiceAccountProfileDTO = z.infer<typeof ServiceAccountProfileDTOSchema>

export const ServiceAccountSearchResponseSchema = z
  .strictObject({
    page: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'the current page number' }),
    perPage: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'the number of service accounts per page' }),
    serviceAccounts: z
      .array(ServiceAccountDTOSchema)
      .meta({ description: 'service accounts on this page' }),
    totalCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'total number of service accounts matching the query' }),
  })
  .meta({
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
  })

export type ServiceAccountSearchResponse = z.infer<typeof ServiceAccountSearchResponseSchema>

export const StackCheckReadinessV1Schema = z
  .strictObject({
    ready: z
      .boolean()
      .meta({ description: 'true if the stack can be used already, false otherwise' }),
  })
  .meta({ examples: [{ ready: true }] })

export type StackCheckReadinessV1 = z.infer<typeof StackCheckReadinessV1Schema>

export const StackCheckRequestV1Schema = z
  .strictObject({
    org: z.string().meta({ description: 'org owning the stack' }).exactOptional(),
    url: z.string().meta({ description: 'url for the stack' }),
  })
  .meta({ examples: [{ org: 'org', url: 'url' }] })

export type StackCheckRequestV1 = z.infer<typeof StackCheckRequestV1Schema>

export const StackCheckV1Schema = z
  .strictObject({
    slug: z.string().meta({ description: 'slug of the stack' }),
    url: z.string().meta({ description: 'url for the stack' }),
  })
  .meta({ examples: [{ slug: 'slug', url: 'url' }] })

export type StackCheckV1 = z.infer<typeof StackCheckV1Schema>

export const StackConnectionOtlpV1Schema = z
  .strictObject({
    multiAZ: z.boolean().meta({ description: 'whether OTLP is multi-AZ' }),
    privateConnectivityInfo: BasicPrivateConnectivityInfoSchema.exactOptional(),
    url: z.string().meta({ description: 'OTLP HTTP endpoint URL' }).exactOptional(),
  })
  .meta({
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
  })

export type StackConnectionOtlpV1 = z.infer<typeof StackConnectionOtlpV1Schema>

export const StackConnectionServicesV1Schema = z
  .strictObject({
    influxUrl: z.string().exactOptional(),
    oncallApiUrl: z.string().exactOptional(),
    syntheticMonitoringApiUrl: z.string().exactOptional(),
  })
  .meta({
    examples: [
      {
        influxUrl: 'influxUrl',
        oncallApiUrl: 'oncallApiUrl',
        syntheticMonitoringApiUrl: 'syntheticMonitoringApiUrl',
      },
    ],
  })

export type StackConnectionServicesV1 = z.infer<typeof StackConnectionServicesV1Schema>

export const StackConnectionTenantV1Schema = z
  .strictObject({
    allowlistUrl: z.string().meta({ description: 'Allowlist API endpoint' }).exactOptional(),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'tenant id' }),
    privateConnectivityInfo: BasicPrivateConnectivityInfoSchema.exactOptional(),
    type: z.string().meta({ description: 'tenant type' }),
    url: z.string().meta({ description: 'URL for the tenant' }).exactOptional(),
  })
  .meta({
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
  })

export type StackConnectionTenantV1 = z.infer<typeof StackConnectionTenantV1Schema>

export const StackConnectionsV1Schema = z
  .strictObject({
    appPlatform: StackConnectionAppPlatformV1Schema.exactOptional(),
    otlp: StackConnectionOtlpV1Schema.exactOptional(),
    pdc: StackConnectionPdcV1Schema.exactOptional(),
    services: StackConnectionServicesV1Schema.exactOptional(),
    tenants: z.array(StackConnectionTenantV1Schema).nullable(),
  })
  .meta({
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
  })

export type StackConnectionsV1 = z.infer<typeof StackConnectionsV1Schema>

export const StackCreateRequestV1Schema = z
  .strictObject({
    deleteProtection: z
      .boolean()
      .nullable()
      .default(true)
      .meta({ description: 'protection active or not for the stack' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'description of the stack' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'labels to add to the stack' })
      .exactOptional(),
    name: z.string().meta({ description: 'of the stack' }),
    org: z.string().meta({ description: 'org owning the stack' }),
    plugins: z
      .array(z.string())
      .nullable()
      .meta({ description: 'plugins to install to the stack' })
      .exactOptional(),
    region: z.string().meta({ description: 'region of the stack' }),
    slug: z.string().meta({ description: 'slug of the stack' }),
    stackType: z
      .string()
      .default('cloud')
      .meta({ description: 'type of the stack' })
      .exactOptional(),
    url: z.string().nullable().meta({ description: 'url for the stack' }).exactOptional(),
  })
  .meta({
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
  })

export type StackCreateRequestV1 = z.infer<typeof StackCreateRequestV1Schema>

export const StackUpdateRequestV1Schema = z
  .strictObject({
    deleteProtection: z
      .boolean()
      .nullable()
      .meta({ description: 'protection active or not for the stack' })
      .exactOptional(),
    description: z
      .string()
      .nullable()
      .meta({ description: 'description of the stack' })
      .exactOptional(),
    labels: z
      .record(z.string(), z.string())
      .meta({ description: 'labels to add to the stack' })
      .exactOptional(),
    name: z.string().nullable().meta({ description: 'of the stack' }).exactOptional(),
    slug: z.string().nullable().meta({ description: 'slug of the stack' }).exactOptional(),
    url: z.string().nullable().meta({ description: 'url for the stack' }).exactOptional(),
  })
  .meta({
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
  })

export type StackUpdateRequestV1 = z.infer<typeof StackUpdateRequestV1Schema>

export const TokenDTOSchema = z
  .strictObject({
    created: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'when the token was created (RFC3339)' }),
    expiration: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'when the token expires (RFC3339)' }),
    hasExpired: z.boolean().meta({ description: 'whether the token has expired' }),
    id: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'service account token id' }),
    isRevoked: z.boolean().nullable().meta({ description: 'whether the token has been revoked' }),
    lastUsedAt: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ description: 'when the token was last used (RFC3339)' }),
    name: z.string().meta({ description: 'service account token name' }),
    secondsUntilExpiration: z
      .number()
      .nullable()
      .meta({ description: 'seconds until the token expires' }),
  })
  .meta({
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
  })

export type TokenDTO = z.infer<typeof TokenDTOSchema>

export const FormattedApiApiKeyIdSchema = z.union([z.string(), z.number()])

export type FormattedApiApiKeyId = z.infer<typeof FormattedApiApiKeyIdSchema>

export const FormattedApiApiKeySchema = z.object({ id: FormattedApiApiKeyIdSchema.exactOptional() })

export type FormattedApiApiKey = z.infer<typeof FormattedApiApiKeySchema>

export const FormattedApiApiKeyListResponseItemsInnerSchema = z.object({
  id: FormattedApiApiKeyIdSchema.exactOptional(),
})

export type FormattedApiApiKeyListResponseItemsInner = z.infer<
  typeof FormattedApiApiKeyListResponseItemsInnerSchema
>

export const FormattedApiApiKeyListResponseSchema = z.object({
  items: z.array(FormattedApiApiKeyListResponseItemsInnerSchema).exactOptional(),
})

export type FormattedApiApiKeyListResponse = z.infer<typeof FormattedApiApiKeyListResponseSchema>

export const GetInstances200ResponseSchema = z
  .object({
    items: z.array(FormattedApiInstanceSchema),
    orderBy: z.string(),
    direction: z.enum(['asc', 'desc']),
    total: z.number(),
    pages: z.number(),
    pageSize: z.number(),
    page: z.number(),
  })
  .meta({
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
  })

export type GetInstances200Response = z.infer<typeof GetInstances200ResponseSchema>

export const PostInstancesRequestSchema = z.object({
  adminUserInstance: z.boolean().exactOptional(),
  agmCluster: z.string().exactOptional(),
  alerts: z.boolean().exactOptional(),
  amCluster: z.string().exactOptional(),
  cluster: z.string().exactOptional(),
  deleteProtection: z.boolean().default(false).exactOptional(),
  description: z.string().exactOptional(),
  eventsCluster: z.string().exactOptional(),
  grafanaSqlCluster: z.string().exactOptional(),
  graphite: z.boolean().exactOptional(),
  hlCluster: z.string().exactOptional(),
  hmGraphiteCluster: z.string().exactOptional(),
  hmPromCluster: z.string().exactOptional(),
  hosted: z.boolean().exactOptional(),
  hpCluster: z.string().exactOptional(),
  htCluster: z.string().exactOptional(),
  issueLink: z.string().exactOptional(),
  k6OrgId: z.int().exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
  logs: z.boolean().exactOptional(),
  name: z.string(),
  org: z.string().exactOptional(),
  plan: z
    .enum([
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
    ])
    .exactOptional(),
  plugins: z.array(z.string()).exactOptional(),
  prometheus: z.boolean().exactOptional(),
  publicInstance: z.boolean().exactOptional(),
  reasonType: z
    .enum([
      'bug',
      'securityVulnerability',
      'customerUpgradeShy',
      'customerBreaksUseCase',
      'customerRequest',
      'other',
    ])
    .exactOptional(),
  region: z.string().exactOptional(),
  slug: z.string().exactOptional(),
  stackType: z.string().default('cloud').exactOptional(),
  url: z.string().exactOptional(),
  usernameOrEmail: z.string().exactOptional(),
  version: z.string().exactOptional(),
  waitForReadiness: z.boolean().default(true).exactOptional(),
})

export type PostInstancesRequest = z.infer<typeof PostInstancesRequestSchema>

export const PostInstanceRequestSchema = z.object({
  alerts: z.boolean().exactOptional(),
  deleteProtection: z.boolean().exactOptional(),
  description: z.string().exactOptional(),
  graphite: z.boolean().exactOptional(),
  issueLink: z.string().exactOptional(),
  k6OrgId: z.int().nullable().exactOptional(),
  labels: z.record(z.string(), z.string()).exactOptional(),
  logs: z.boolean().exactOptional(),
  name: z.string().exactOptional(),
  plan: z
    .enum([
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
    ])
    .exactOptional(),
  prometheus: z.boolean().exactOptional(),
  reasonType: z
    .enum([
      'bug',
      'securityVulnerability',
      'customerUpgradeShy',
      'customerBreaksUseCase',
      'customerRequest',
      'other',
    ])
    .exactOptional(),
  slug: z.string().exactOptional(),
  url: z.string().exactOptional(),
  version: z.string().exactOptional(),
  waitForReadiness: z.boolean().default(true).exactOptional(),
})

export type PostInstanceRequest = z.infer<typeof PostInstanceRequestSchema>

export const GetInstancePlugins200ResponseSchema = z
  .object({
    items: z.array(FormattedApiInstancePluginSchema),
    orderBy: z.string(),
    direction: z.enum(['asc', 'desc']),
    total: z.number(),
    pages: z.number(),
    pageSize: z.number(),
    page: z.number(),
  })
  .meta({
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
  })

export type GetInstancePlugins200Response = z.infer<typeof GetInstancePlugins200ResponseSchema>

export const PostInstancePluginsRequestSchema = z.object({
  noRestart: z.boolean().exactOptional(),
  plugin: z.string(),
  version: z.string().exactOptional(),
})

export type PostInstancePluginsRequest = z.infer<typeof PostInstancePluginsRequestSchema>

export const PostInstancePluginRequestSchema = z.object({
  noRestart: z.boolean().exactOptional(),
  version: z.string().exactOptional(),
})

export type PostInstancePluginRequest = z.infer<typeof PostInstancePluginRequestSchema>

export const GetOrgStackRegions200ResponseSchema = z
  .object({
    items: z.array(FormattedApiOrgStackRegionSchema),
    orderBy: z.string(),
    direction: z.enum(['asc', 'desc']),
    total: z.number(),
    pages: z.number(),
    pageSize: z.number(),
    page: z.number(),
  })
  .meta({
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
  })

export type GetOrgStackRegions200Response = z.infer<typeof GetOrgStackRegions200ResponseSchema>

export const GetOrgBilledUsage200ResponseSchema = z
  .object({
    items: z.array(BilledUsageSchema),
    orderBy: z.string(),
    direction: z.enum(['asc', 'desc']),
    total: z.number(),
    pages: z.number(),
    pageSize: z.number(),
    page: z.number(),
  })
  .meta({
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
  })

export type GetOrgBilledUsage200Response = z.infer<typeof GetOrgBilledUsage200ResponseSchema>

export const PostOrgMembersRequestSchema = z.object({
  billing: z.int().exactOptional(),
  privacy: z.string().exactOptional(),
  role: z.string().exactOptional(),
  security: z.int().exactOptional(),
  username: z.string(),
})

export type PostOrgMembersRequest = z.infer<typeof PostOrgMembersRequestSchema>

export const PostOrgMemberRequestSchema = z.object({
  billing: z.int().exactOptional(),
  defaultOrg: z.string().exactOptional(),
  privacy: z.string().exactOptional(),
  role: z.string().exactOptional(),
  security: z.int().exactOptional(),
})

export type PostOrgMemberRequest = z.infer<typeof PostOrgMemberRequestSchema>

export const UpdateOrgSettingsRequestSchema = z.object({
  aiDataSharingOptOut: z.boolean().nullable().exactOptional(),
  allowedInviteDomains: z.string().nullable().exactOptional(),
  disableTokenExpirationEmails: z.boolean().nullable().exactOptional(),
  maxTokenExpirationDays: z.int().nullable().exactOptional(),
  mfaAdminRecoveryOnly: z.boolean().nullable().exactOptional(),
  mfaRequired: z.boolean().nullable().exactOptional(),
})

export type UpdateOrgSettingsRequest = z.infer<typeof UpdateOrgSettingsRequestSchema>

export const RenewMarketplaceLicenseRequestSchema = z.object({ token: z.string().max(16384) })

export type RenewMarketplaceLicenseRequest = z.infer<typeof RenewMarketplaceLicenseRequestSchema>

export const GetStackRegions200ResponseSchema = z
  .object({
    items: z.array(FormattedApiStackRegionSchema),
    orderBy: z.string(),
    direction: z.enum(['asc', 'desc']),
    total: z.number(),
    pages: z.number(),
    pageSize: z.number(),
    page: z.number(),
  })
  .meta({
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
  })

export type GetStackRegions200Response = z.infer<typeof GetStackRegions200ResponseSchema>

export const GetAccessPolicies200ResponseSchema = z
  .object({ items: z.array(AuthAccessPolicySchema).exactOptional() })
  .meta({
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
  })

export type GetAccessPolicies200Response = z.infer<typeof GetAccessPolicies200ResponseSchema>

export const PostAccessPoliciesRequestAttributesLokiQueryPolicySchema = z.object({
  maxEntriesLimitPerQuery: z.int().nullable().exactOptional(),
  maxQueryBytesRead: z.string().nullable().exactOptional(),
  maxQueryInterval: z.string().nullable().exactOptional(),
  maxQueryLength: z.string().nullable().exactOptional(),
  maxQueryLookback: z.string().nullable().exactOptional(),
  maxQueryTime: z.string().nullable().exactOptional(),
  minimumLabelsNumber: z.int().nullable().exactOptional(),
  requiredLabels: z.array(z.string()).nullable().exactOptional(),
})

export type PostAccessPoliciesRequestAttributesLokiQueryPolicy = z.infer<
  typeof PostAccessPoliciesRequestAttributesLokiQueryPolicySchema
>

export const PostAccessPoliciesRequestAttributesPdcConfigurationSchema = z.object({
  limitedHosts: z.array(z.string()).nullable().exactOptional(),
})

export type PostAccessPoliciesRequestAttributesPdcConfiguration = z.infer<
  typeof PostAccessPoliciesRequestAttributesPdcConfigurationSchema
>

export const PostAccessPoliciesRequestAttributesSchema = z
  .object({
    lokiQueryPolicy: PostAccessPoliciesRequestAttributesLokiQueryPolicySchema.exactOptional(),
    pdcConfiguration: PostAccessPoliciesRequestAttributesPdcConfigurationSchema.exactOptional(),
  })
  .nullable()

export type PostAccessPoliciesRequestAttributes = z.infer<
  typeof PostAccessPoliciesRequestAttributesSchema
>

export const PostAccessPoliciesRequestConditionsSchema = z
  .object({ allowedSubnets: z.array(z.string()).nullable().exactOptional() })
  .nullable()

export type PostAccessPoliciesRequestConditions = z.infer<
  typeof PostAccessPoliciesRequestConditionsSchema
>

export const PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema = z.object({
  selector: z.string(),
})

export type PostAccessPoliciesRequestRealmsInnerLabelPoliciesInner = z.infer<
  typeof PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema
>

export const PostAccessPoliciesRequestRealmsInnerSchema = z.object({
  identifier: z.string(),
  labelPolicies: z
    .array(PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema)
    .exactOptional(),
  type: z.enum(['stack', 'org']),
})

export type PostAccessPoliciesRequestRealmsInner = z.infer<
  typeof PostAccessPoliciesRequestRealmsInnerSchema
>

export const PostAccessPoliciesRequestSchema = z.object({
  attributes: PostAccessPoliciesRequestAttributesSchema.exactOptional(),
  conditions: PostAccessPoliciesRequestConditionsSchema.exactOptional(),
  displayName: z.string().exactOptional(),
  name: z.string(),
  realms: z.array(PostAccessPoliciesRequestRealmsInnerSchema),
  scopes: z.array(z.string()),
})

export type PostAccessPoliciesRequest = z.infer<typeof PostAccessPoliciesRequestSchema>

export const PostAccessPolicyRequestSchema = z.object({
  attributes: PostAccessPoliciesRequestAttributesSchema.exactOptional(),
  conditions: PostAccessPoliciesRequestConditionsSchema.exactOptional(),
  displayName: z.string().exactOptional(),
  realms: z.array(PostAccessPoliciesRequestRealmsInnerSchema).exactOptional(),
  scopes: z.array(z.string()).exactOptional(),
  status: z.string().exactOptional(),
})

export type PostAccessPolicyRequest = z.infer<typeof PostAccessPolicyRequestSchema>

export const PostTokensRequestSchema = z.object({
  accessPolicyId: z.string(),
  displayName: z.string().exactOptional(),
  expiresAt: z.iso.datetime({ offset: true }).exactOptional(),
  name: z.string(),
})

export type PostTokensRequest = z.infer<typeof PostTokensRequestSchema>

export const PostTokenRequestSchema = z.object({
  displayName: z.string().exactOptional(),
  expiresAt: z.iso.datetime({ offset: true }).nullable().exactOptional(),
})

export type PostTokenRequest = z.infer<typeof PostTokenRequestSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getInstancesHandler = defineHandler({
  query: z.object({
    cluster: z.string().exactOptional(),
    clusterIdIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    cursor: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    direction: z.enum(['asc', 'desc']).exactOptional(),
    hosted: z.stringbool().exactOptional(),
    id: z.string().exactOptional(),
    idIn: z.string().exactOptional(),
    idMin: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    includeLabels: z.stringbool().exactOptional(),
    includePromCurrentActiveSeries: z.stringbool().exactOptional(),
    labels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    nameIn: z.string().exactOptional(),
    orderBy: z
      .enum([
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
      ])
      .exactOptional(),
    orgId: z.string().exactOptional(),
    orgIdIn: z.string().exactOptional(),
    orgSlug: z.string().exactOptional(),
    orgSlugIn: z.string().exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    plan: z.string().exactOptional(),
    planIn: z.string().exactOptional(),
    planNot: z.string().exactOptional(),
    region: z.string().exactOptional(),
    regionIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    slug: z.string().exactOptional(),
    slugIn: z.string().exactOptional(),
    status: z.string().exactOptional(),
    updatedOrCreatedAtMin: z.iso.datetime({ offset: true }).exactOptional(),
    url: z.string().exactOptional(),
    version: z.string().exactOptional(),
    versionIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    versionNot: z.string().exactOptional(),
    versionNotIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GetInstances200ResponseSchema,
})

export const postInstancesHandler = defineHandler({
  header: z.object({ 'x-request-id': z.string() }),
  json: PostInstancesRequestSchema,
  response: FormattedApiInstanceSchema,
})

export const getInstancesInstanceIdHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  query: z.object({ config: z.stringbool().exactOptional() }),
  response: FormattedApiInstanceSchema,
})

export const postInstancesInstanceIdHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  header: z.object({ 'x-request-id': z.string() }),
  json: PostInstanceRequestSchema,
  response: FormattedApiInstanceSchema,
})

export const deleteInstancesInstanceIdHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  header: z.object({ 'x-request-id': z.string() }),
  response: FormattedApiInstanceSchema,
})

export const getInstancesInstanceIdPluginsHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  query: z.object({
    direction: z.enum(['asc', 'desc']).exactOptional(),
    orderBy: z.enum(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']).exactOptional(),
  }),
  response: GetInstancePlugins200ResponseSchema,
})

export const postInstancesInstanceIdPluginsHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  header: z.object({ 'x-request-id': z.string() }),
  json: PostInstancePluginsRequestSchema,
  response: FormattedApiInstancePluginSchema,
})

export const getInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: z.object({ instanceId: z.string(), pluginSlugOrId: z.string() }),
  response: FormattedApiInstancePluginSchema,
})

export const postInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: z.object({ instanceId: z.string(), pluginSlugOrId: z.string() }),
  header: z.object({ 'x-request-id': z.string() }),
  json: PostInstancePluginRequestSchema,
  response: FormattedApiInstancePluginSchema,
})

export const deleteInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: z.object({ instanceId: z.string(), pluginSlugOrId: z.string() }),
  query: z.object({ noRestart: z.stringbool().exactOptional() }),
  header: z.object({ 'x-request-id': z.string() }),
  response: FormattedApiInstancePluginSchema,
})

export const getInstancesInstanceIdReadinessHandler = defineHandler({
  param: z.object({ instanceId: z.string() }),
  response: FormattedApiInstanceReadinessSchema,
})

export const getInstancesInstanceIdConnectionsHandler = defineHandler({
  param: z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
  response: FormattedApiInstanceConnectionsSchema,
})

export const postInstancesInstanceIdApiServiceaccountsHandler = defineHandler({
  param: z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
  header: z.object({ 'x-request-id': z.string().exactOptional() }),
  json: CreateServiceAccountBodySchema,
  response: ServiceAccountDTOSchema,
})

export const getInstancesInstanceIdApiServiceaccountsSearchHandler = defineHandler({
  param: z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
  query: z.object({
    perpage: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'number of service accounts per page' })
      .exactOptional(),
    page: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ description: 'page number to return' })
      .exactOptional(),
    query: z
      .string()
      .meta({ description: 'filter by service account name or login' })
      .exactOptional(),
  }),
  response: ServiceAccountSearchResponseSchema,
})

export const getInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler = defineHandler({
  param: z.object({
    instanceId: z.string().meta({ description: 'id or slug of the instance' }),
    serviceAccountId: z.string().meta({ description: 'id of the service account' }),
  }),
  response: ServiceAccountProfileDTOSchema,
})

export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler = defineHandler({
  param: z.object({
    instanceId: z.string().meta({ description: 'id or slug of the instance' }),
    serviceAccountId: z.string().meta({ description: 'id of the service account' }),
  }),
  header: z.object({ 'x-request-id': z.string().exactOptional() }),
})

export const getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler = defineHandler({
  param: z.object({
    instanceId: z.string().meta({ description: 'id or slug of the instance' }),
    serviceAccountId: z.string().meta({ description: 'id of the service account' }),
  }),
  response: z.array(TokenDTOSchema),
})

export const postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler = defineHandler(
  {
    param: z.object({
      instanceId: z.string().meta({ description: 'id or slug of the instance' }),
      serviceAccountId: z.string().meta({ description: 'id of the service account' }),
    }),
    header: z.object({ 'x-request-id': z.string().exactOptional() }),
    json: CreateServiceAccountTokenBodySchema,
    response: NewApiKeyResultSchema,
  },
)

export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdHandler =
  defineHandler({
    param: z.object({
      instanceId: z.string().meta({ description: 'id or slug of the instance' }),
      serviceAccountId: z.string().meta({ description: 'id of the service account' }),
      tokenId: z.string().meta({ description: 'id of the service account token' }),
    }),
    header: z.object({ 'x-request-id': z.string().exactOptional() }),
  })

export const getInstancesInstanceIdUsersHandler = defineHandler({
  param: z.object({ instanceId: z.string().meta({ description: 'id or slug of the instance' }) }),
  query: z.object({
    active: z
      .string()
      .meta({
        description: 'only return users seen in the last month, ignored when activeSince is set',
      })
      .exactOptional(),
    activeSince: z
      .string()
      .meta({ description: 'only return users seen since this timestamp' })
      .exactOptional(),
    includeInternal: z
      .string()
      .meta({ description: 'include Grafana Labs internal users' })
      .exactOptional(),
  }),
  response: InstanceUsersResponseSchema,
})

export const getOrgStackRegionsHandler = defineHandler({
  query: z.object({
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    regionSlugOrId: z.string().exactOptional(),
  }),
  response: GetOrgStackRegions200ResponseSchema,
})

export const getOrgsOrgSlugOrIdBilledUsageHandler = defineHandler({
  param: z.object({ orgSlugOrId: z.string() }),
  query: z.object({
    month: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    year: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    format: z.literal('csv').exactOptional(),
  }),
  response: GetOrgBilledUsage200ResponseSchema,
})

export const getOrgsOrgSlugOrIdBilledUsageHistoryHandler = defineHandler({
  param: z.object({ orgSlugOrId: z.string() }),
  response: OrgBilledUsageHistorySchema,
})

export const getOrgsOrgSlugInstancesHandler = defineHandler({
  param: z.object({ orgSlug: z.string() }),
  query: z.object({
    cluster: z.string().exactOptional(),
    direction: z.enum(['asc', 'desc']).exactOptional(),
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    idIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    name: z.string().exactOptional(),
    nameIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    orderBy: z
      .enum([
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
      ])
      .exactOptional(),
    plan: z
      .enum([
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
      ])
      .exactOptional(),
    planIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.enum([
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
      )
      .exactOptional(),
    planNot: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    slugIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    url: z.string().exactOptional(),
    urlIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GetInstances200ResponseSchema,
})

export const getOrgsSlugOrIdHandler = defineHandler({
  param: z.object({ slugOrId: z.string() }),
  response: FormattedApiOrgPublicSchema,
})

export const getOrgsSlugOrIdCheckVisibilityHandler = defineHandler({
  param: z.object({ slugOrId: z.string() }),
})

export const getOrgsSlugOrIdMembersHandler = defineHandler({
  param: z.object({ slugOrId: z.string() }),
  query: z.object({
    billing: z.string().exactOptional(),
    direction: z.string().exactOptional(),
    orderBy: z.string().exactOptional(),
    privacy: z.string().exactOptional(),
    privacyIn: z.string().exactOptional(),
  }),
  response: OrgMemberListResponseSchema,
})

export const postOrgsSlugOrIdMembersHandler = defineHandler({
  param: z.object({ slugOrId: z.string() }),
  header: z.object({ 'x-request-id': z.string() }),
  json: PostOrgMembersRequestSchema,
  response: FormattedOrgMembershipSchema,
})

export const getOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: z.object({ slugOrId: z.string(), usernameOrId: z.string() }),
  response: FormattedOrgMembershipSchema,
})

export const postOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: z.object({ slugOrId: z.string(), usernameOrId: z.string() }),
  header: z.object({ 'x-request-id': z.string() }),
  json: PostOrgMemberRequestSchema,
  response: FormattedOrgMembershipSchema,
})

export const deleteOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: z.object({ slugOrId: z.string(), usernameOrId: z.string() }),
  header: z.object({ 'x-request-id': z.string() }),
})

export const getOrgsSlugOrIdSettingsHandler = defineHandler({
  param: z.object({ slugOrId: z.string() }),
  response: FormattedApiOrgSettingsSchema,
})

export const postOrgsSlugOrIdSettingsHandler = defineHandler({
  param: z.object({ slugOrId: z.string() }),
  header: z.object({ 'x-request-id': z.string() }),
  json: UpdateOrgSettingsRequestSchema,
  response: FormattedApiOrgSettingsSchema,
})

export const postPluginsMarketplaceLicensesRenewHandler = defineHandler({
  header: z.object({ 'x-request-id': z.string() }),
  json: RenewMarketplaceLicenseRequestSchema,
  response: MarketplaceLicenseRenewalResponseSchema,
})

export const getPluginsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  query: z.object({ version: z.string().exactOptional() }),
  response: FormattedApiPluginSchema,
})

export const getStackRegionsHandler = defineHandler({
  query: z.object({
    countryCode: z.string().exactOptional(),
    direction: z.enum(['asc', 'desc']).exactOptional(),
    id: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    idIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(
          z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
        ),
      )
      .exactOptional(),
    labels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
    orderBy: z.enum(['id', 'createdAt', 'updatedAt', 'sortOrder']).exactOptional(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
    providerRegion: z.string().exactOptional(),
    slug: z.string().exactOptional(),
    slugIn: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.string()),
      )
      .exactOptional(),
  }),
  response: GetStackRegions200ResponseSchema,
})

export const getStackRegionsClosestHandler = defineHandler({
  query: z.object({
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    provider: z.enum(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']).exactOptional(),
  }),
  response: FormattedApiStackRegionSchema,
})

export const getV1AccesspoliciesHandler = defineHandler({
  query: z.object({
    region: z.string(),
    name: z.string().exactOptional(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageCursor: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    realmIdentifier: z.string().exactOptional(),
    realmType: z.string().exactOptional(),
    status: z.string().exactOptional(),
  }),
  response: GetAccessPolicies200ResponseSchema,
})

export const postV1AccesspoliciesHandler = defineHandler({
  query: z.object({
    region: z.string(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-request-id': z.string() }),
  json: PostAccessPoliciesRequestSchema,
  response: AuthAccessPolicySchema,
})

export const getV1AccesspoliciesConfigHandler = defineHandler({
  query: z.object({
    region: z.string(),
    includeOrgMetadata: z.stringbool().exactOptional(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: AccessPoliciesConfigSchema,
})

export const getV1AccesspoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    region: z.string(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: AuthAccessPolicySchema,
})

export const postV1AccesspoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    region: z.string(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-request-id': z.string() }),
  json: PostAccessPolicyRequestSchema,
  response: AuthAccessPolicySchema,
})

export const deleteV1AccesspoliciesIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    region: z.string(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-request-id': z.string() }),
})

export const getV1TokensHandler = defineHandler({
  query: z.object({
    region: z.string(),
    accessPolicyId: z.string().exactOptional(),
    accessPolicyIds: z.string().exactOptional(),
    accessPolicyName: z.string().exactOptional(),
    accessPolicyRealmIdentifier: z.string().exactOptional(),
    accessPolicyRealmType: z.string().exactOptional(),
    accessPolicyStatus: z.string().exactOptional(),
    expiresAfter: z.string().exactOptional(),
    expiresBefore: z.string().exactOptional(),
    includeExpired: z.stringbool().exactOptional(),
    name: z.string().exactOptional(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageCursor: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: AccessPolicyListResponseSchema,
})

export const postV1TokensHandler = defineHandler({
  query: z.object({
    region: z.string(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-request-id': z.string() }),
  json: PostTokensRequestSchema,
  response: AuthTokenWithSecretSchema,
})

export const getV1TokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    region: z.string(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  response: AuthTokenSchema,
})

export const postV1TokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    region: z.string(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-request-id': z.string() }),
  json: PostTokenRequestSchema,
  response: AuthTokenSchema,
})

export const deleteV1TokensIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    region: z.string(),
    orgId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
  }),
  header: z.object({ 'x-request-id': z.string() }),
  response: z.object({}),
})

export const getV1StacksHandler = defineHandler({
  query: z.object({
    org: z.string().meta({ description: 'slug of the org to restrict the search to' }),
    page: z.coerce.bigint().pipe(z.int64()).default(1n).meta({ description: 'page to retrieve' }),
    pageSize: z.coerce
      .bigint()
      .pipe(z.int64())
      .default(10n)
      .meta({ description: 'page size to retrieve' }),
  }),
  response: PaginatedResponseStackV1Schema,
})

export const postV1StacksHandler = defineHandler({
  json: StackCreateRequestV1Schema,
  response: StackV1Schema,
})

export const postV1StacksCheckUrlHandler = defineHandler({
  json: StackCheckRequestV1Schema,
  response: StackCheckV1Schema,
})

export const getV1StacksIdOrSlugHandler = defineHandler({
  param: z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to get' }) }),
  response: StackV1Schema,
})

export const postV1StacksIdOrSlugHandler = defineHandler({
  param: z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to update' }) }),
  json: StackUpdateRequestV1Schema,
  response: StackV1Schema,
})

export const deleteV1StacksIdOrSlugHandler = defineHandler({
  param: z.object({ idOrSlug: z.string().meta({ description: 'id of the stack to delete' }) }),
  response: StackV1Schema,
})

export const getV1StacksIdOrSlugConnectionsHandler = defineHandler({
  param: z.object({ idOrSlug: z.string().meta({ description: 'id or slug of the stack' }) }),
  response: StackConnectionsV1Schema,
})

export const getV1StacksIdOrSlugReadinessHandler = defineHandler({
  param: z.object({
    idOrSlug: z.string().meta({ description: 'id of the stack to check readiness' }),
  }),
  response: StackCheckReadinessV1Schema,
})
