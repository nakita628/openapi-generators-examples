import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RealmsInnerAnyOfSchema = v.pipe(
  v.object({ type: v.literal('org'), identifier: v.string() }),
  v.metadata({ examples: [{ identifier: 'identifier', type: 'org' }] }),
)

export type RealmsInnerAnyOf = v.InferOutput<typeof RealmsInnerAnyOfSchema>

export const RealmsInnerAnyOf1Schema = v.object({
  type: v.literal('stack'),
  identifier: v.string(),
})

export type RealmsInnerAnyOf1 = v.InferOutput<typeof RealmsInnerAnyOf1Schema>

export const RealmsInnerSchema = v.union([RealmsInnerAnyOfSchema, RealmsInnerAnyOf1Schema])

export type RealmsInner = v.InferOutput<typeof RealmsInnerSchema>

export const ScopesInnerSchema = v.pipe(
  v.object({
    name: v.string(),
    description: v.string(),
    requiresRealmType: v.optional(v.string()),
  }),
  v.metadata({
    examples: [
      { requiresRealmType: 'requiresRealmType', name: 'name', description: 'description' },
    ],
  }),
)

export type ScopesInner = v.InferOutput<typeof ScopesInnerSchema>

export const SetsInnerSchema = v.pipe(
  v.object({ name: v.string(), scopes: v.optional(v.array(v.string())) }),
  v.metadata({ examples: [{ name: 'name', scopes: ['scopes', 'scopes'] }] }),
)

export type SetsInner = v.InferOutput<typeof SetsInnerSchema>

export const AccessPoliciesConfigSchema = v.pipe(
  v.object({
    realms: v.array(RealmsInnerSchema),
    scopes: v.array(ScopesInnerSchema),
    sets: v.array(SetsInnerSchema),
  }),
  v.metadata({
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
  }),
)

export type AccessPoliciesConfig = v.InferOutput<typeof AccessPoliciesConfigSchema>

export const PaginationSchema = v.pipe(
  v.object({
    pageCursor: v.optional(v.nullable(v.string())),
    nextPage: v.optional(v.nullable(v.string())),
    pageSize: v.number(),
  }),
  v.metadata({
    examples: [{ nextPage: 'nextPage', pageSize: 0.8008281904610115, pageCursor: 'pageCursor' }],
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const MetadataSchema = v.pipe(
  v.object({ pagination: PaginationSchema }),
  v.metadata({
    examples: [
      {
        pagination: {
          nextPage: 'nextPage',
          pageSize: 0.8008281904610115,
          pageCursor: 'pageCursor',
        },
      },
    ],
  }),
)

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const AccessPolicyListResponseSchema = v.pipe(
  v.object({ items: v.array(v.object({})), metadata: MetadataSchema }),
  v.metadata({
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
  }),
)

export type AccessPolicyListResponse = v.InferOutput<typeof AccessPolicyListResponseSchema>

export const AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema = v.pipe(
  v.partial(
    v.object({
      selector: v.pipe(
        v.string(),
        v.description('Label selector'),
        v.metadata({ examples: ['{env != "dev"}'] }),
      ),
    }),
  ),
  v.metadata({ examples: [{ selector: '{env != "dev"}' }] }),
)

export type AuthAccessPolicyRealmsInnerLabelPoliciesInner = v.InferOutput<
  typeof AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema
>

export const AuthAccessPolicyRealmsInnerSchema = v.pipe(
  v.partial(
    v.object({
      type: v.pipe(
        v.picklist(['org', 'stack', 'system']),
        v.description('Type of the realm'),
        v.metadata({ examples: ['stack'] }),
      ),
      identifier: v.pipe(
        v.string(),
        v.description('The unique identifier of a realm (org or stack).'),
        v.metadata({ examples: ['123'] }),
      ),
      labelPolicies: v.array(AuthAccessPolicyRealmsInnerLabelPoliciesInnerSchema),
    }),
  ),
  v.metadata({
    examples: [
      {
        identifier: '123',
        labelPolicies: [{ selector: '{env != "dev"}' }, { selector: '{env != "dev"}' }],
        type: 'stack',
      },
    ],
  }),
)

export type AuthAccessPolicyRealmsInner = v.InferOutput<typeof AuthAccessPolicyRealmsInnerSchema>

export const AuthAccessPolicyConditionsAllowedSubnetsInnerSchema = v.union([v.string(), v.string()])

export type AuthAccessPolicyConditionsAllowedSubnetsInner = v.InferOutput<
  typeof AuthAccessPolicyConditionsAllowedSubnetsInnerSchema
>

export const AuthAccessPolicyConditionsSchema = v.pipe(
  v.partial(
    v.object({
      allowedSubnets: v.pipe(
        v.array(AuthAccessPolicyConditionsAllowedSubnetsInnerSchema),
        v.description(
          'An array of IP addresses with subnet masks in CIDR notation (both IPv4 or IPv6 are supported) that is used to restrict access to only hosts that are part of at least one of the subnets. Providing an empty array is equivalent to providing an empty `conditions` object, and results in the removal of the `conditions` object from the Access Policy.\nNote that an IP address is not valid CIDR notation. For specifying a single IP address use a subnet mask of `/32` for IPv4 and `/128` for IPv6.\nExamples: 192.168.0.10/32 2001:db0:82a3:0:0:8a2e:370:1234/128\n',
        ),
      ),
    }),
  ),
  v.description(
    'A set of criteria that is used to restrict access of the Access Policy and Tokens. Providing an empty object ("{}") results in the complete removal of the `conditions` object.\n',
  ),
  v.metadata({
    examples: [
      {
        allowedSubnets: [
          'AuthAccessPolicy_conditions_allowedSubnets_inner',
          'AuthAccessPolicy_conditions_allowedSubnets_inner',
        ],
      },
    ],
  }),
)

export type AuthAccessPolicyConditions = v.InferOutput<typeof AuthAccessPolicyConditionsSchema>

export const AuthAccessPolicyAttributesLokiQueryPolicySchema = v.pipe(
  v.partial(
    v.object({
      queryTimeout: v.pipe(
        v.string(),
        v.description('String which represents a duration. For example "10s", "2w", "5h".'),
        v.metadata({ examples: ['10s'] }),
      ),
      maxEntriesLimitPerQuery: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('Ordinary integer.'),
        v.metadata({ examples: [20] }),
      ),
      maxQueryLookback: v.pipe(
        v.string(),
        v.description('String which represents a duration. For example "10s", "2w", "5h".'),
        v.metadata({ examples: ['30d'] }),
      ),
      maxQueryLength: v.pipe(
        v.string(),
        v.description('String which represents a duration. For example "10s", "2w", "5h".'),
        v.metadata({ examples: ['7d'] }),
      ),
    }),
  ),
  v.metadata({
    examples: [
      {
        queryTimeout: '10s',
        maxQueryLookback: '30d',
        maxQueryLength: '7d',
        maxEntriesLimitPerQuery: 20,
      },
    ],
  }),
)

export type AuthAccessPolicyAttributesLokiQueryPolicy = v.InferOutput<
  typeof AuthAccessPolicyAttributesLokiQueryPolicySchema
>

export const AuthAccessPolicyAttributesPdcConfigurationSchema = v.pipe(
  v.partial(
    v.object({
      limitedHosts: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Hostname and port of host PDC is limited to access.'),
            v.metadata({ examples: ['mysql.example.com:3306'] }),
          ),
        ),
        v.description(
          'List of hosts that Grafana is able to access through a PDC. All hosts are allowed if not provided.',
        ),
      ),
    }),
  ),
  v.metadata({
    examples: [{ limitedHosts: ['mysql.example.com:3306', 'mysql.example.com:3306'] }],
  }),
)

export type AuthAccessPolicyAttributesPdcConfiguration = v.InferOutput<
  typeof AuthAccessPolicyAttributesPdcConfigurationSchema
>

export const AuthAccessPolicyAttributesSchema = v.pipe(
  v.partial(
    v.object({
      lokiQueryPolicy: AuthAccessPolicyAttributesLokiQueryPolicySchema,
      allowedScopes: v.pipe(
        v.array(v.string()),
        v.description(
          'List of scopes allowed to be signed by an access policy (required if the access policy contains `grafana-id-token:sign`).\n',
        ),
        v.metadata({ examples: [['metrics:read', 'logs:read', 'traces:read', 'alerts:read']] }),
      ),
      pdcConfiguration: AuthAccessPolicyAttributesPdcConfigurationSchema,
      allowedAudiences: v.pipe(
        v.array(v.string()),
        v.description(
          'List of audience claims allowed to be included when signing access tokens.\n',
        ),
      ),
    }),
  ),
  v.description(
    'A set of criteria that can be to the backend service via headers through the gateway, or used to make authentication decisions.\n',
  ),
  v.metadata({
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
  }),
)

export type AuthAccessPolicyAttributes = v.InferOutput<typeof AuthAccessPolicyAttributesSchema>

export const AuthAccessPolicySchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'], readOnly: true }),
      ),
    ),
    orgId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'], readOnly: true }))),
    name: v.pipe(v.string(), v.metadata({ examples: ['stack-readers'] })),
    displayName: v.optional(
      v.pipe(
        v.string(),
        v.description('Will be set to `name` if not provided.'),
        v.metadata({ examples: ['Stack Readers'] }),
      ),
    ),
    source: v.optional(
      v.pipe(
        v.picklist(['user', 'cloud']),
        v.description('Source of the Access Policy (requires system token).'),
        v.metadata({ examples: ['user'] }),
      ),
    ),
    scopes: v.pipe(
      v.array(
        v.picklist([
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
      ),
      v.metadata({ examples: [['metrics:read', 'logs:read', 'traces:read', 'alerts:read']] }),
    ),
    realms: v.array(AuthAccessPolicyRealmsInnerSchema),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    conditions: v.optional(AuthAccessPolicyConditionsSchema),
    attributes: v.optional(AuthAccessPolicyAttributesSchema),
    status: v.optional(
      v.pipe(
        v.picklist(['active', 'inactive']),
        v.description('The status of the access policy.'),
        v.metadata({ examples: ['active'] }),
      ),
    ),
  }),
  v.metadata({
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
  }),
)

export type AuthAccessPolicy = v.InferOutput<typeof AuthAccessPolicySchema>

export const AuthTokenSchema = v.pipe(
  v.object({
    id: v.optional(
      v.pipe(
        v.string(),
        v.metadata({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'], readOnly: true }),
      ),
    ),
    accessPolicyId: v.pipe(
      v.string(),
      v.metadata({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'] }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['mytoken'] })),
    displayName: v.optional(
      v.pipe(
        v.string(),
        v.description('Will be set to `name` if not provided.'),
        v.metadata({ examples: ['My Token'] }),
      ),
    ),
    expiresAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Token does not expire if not provided.'),
      ),
    ),
    firstUsedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    lastUsedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    orgId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'], readOnly: true }))),
  }),
  v.metadata({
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
  }),
)

export type AuthToken = v.InferOutput<typeof AuthTokenSchema>

export const AuthTokenWithSecretSchema = v.pipe(
  v.intersect([
    v.object({
      id: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'], readOnly: true }),
        ),
      ),
      accessPolicyId: v.pipe(
        v.string(),
        v.metadata({ examples: ['c45485b6-8321-4cf2-bcec-12006df755ff'] }),
      ),
      name: v.pipe(v.string(), v.metadata({ examples: ['mytoken'] })),
      displayName: v.optional(
        v.pipe(
          v.string(),
          v.description('Will be set to `name` if not provided.'),
          v.metadata({ examples: ['My Token'] }),
        ),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Token does not expire if not provided.'),
        ),
      ),
      firstUsedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      lastUsedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      createdAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      orgId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['1'], readOnly: true }))),
    }),
    v.partial(
      v.object({
        token: v.pipe(
          v.string(),
          v.description('This token is auto generated and will be shown only once.'),
          v.metadata({
            examples: [
              'glc_eyJrIjoiZjI0YzZkNGEwZDBmZmZjMmUzNTU2ODcxMmY0ZWZlNTQ1NTljMDFjOCIsIm4iOiJteXRva2VuIiwiaWQiOjF9',
            ],
          }),
        ),
      }),
    ),
  ]),
  v.metadata({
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
  }),
)

export type AuthTokenWithSecret = v.InferOutput<typeof AuthTokenWithSecretSchema>

export const CreditsInnerSchema = v.pipe(
  v.object({ amount: v.number(), dimensionId: v.string(), dimensionName: v.string() }),
  v.metadata({
    examples: [
      { amount: 7.386281948385884, dimensionId: 'dimensionId', dimensionName: 'dimensionName' },
    ],
  }),
)

export type CreditsInner = v.InferOutput<typeof CreditsInnerSchema>

export const UsagesInnerSchema = v.pipe(
  v.object({
    activeSeries: v.optional(v.number()),
    activeUsers: v.optional(v.number()),
    anonymousUsers: v.optional(v.number()),
    attributedCost: v.optional(v.number()),
    attributedUsage: v.optional(v.number()),
    browserUsage: v.optional(v.number()),
    credits: v.optional(v.array(CreditsInnerSchema)),
    dpm: v.optional(v.number()),
    grafanaUsage: v.optional(v.number()),
    id: v.number(),
    incidentUsage: v.optional(v.number()),
    ingestUsage: v.optional(v.number()),
    isProrated: v.boolean(),
    onCallUsage: v.optional(v.number()),
    periodEnd: v.string(),
    periodStart: v.string(),
    protocolUsage: v.optional(v.number()),
    queryUsage: v.optional(v.number()),
    stackId: v.number(),
    totalUsage: v.number(),
    stackName: v.string(),
    stackLabels: v.object({}),
  }),
  v.metadata({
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
  }),
)

export type UsagesInner = v.InferOutput<typeof UsagesInnerSchema>

export const BilledUsageSchema = v.pipe(
  v.object({
    id: v.number(),
    periodStart: v.string(),
    periodEnd: v.string(),
    notes: v.string(),
    description: v.string(),
    overage: v.number(),
    dimensionId: v.picklist([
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
    orgRates: v.any(),
    totalUsage: v.number(),
    amountDue: v.number(),
    dimensionName: v.string(),
    includedUsage: v.number(),
    unit: v.string(),
    usages: v.array(UsagesInnerSchema),
  }),
  v.metadata({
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
  }),
)

export type BilledUsage = v.InferOutput<typeof BilledUsageSchema>

export const ErrorConflictSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Invalid arguments: wrong or missing parameters'] }),
      ),
      code: v.literal('Conflict'),
    }),
  ),
  v.metadata({
    examples: [{ code: 'Conflict', message: 'Invalid arguments: wrong or missing parameters' }],
  }),
)

export type ErrorConflict = v.InferOutput<typeof ErrorConflictSchema>

export const ErrorForbiddenSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.metadata({ examples: ['Forbidden'] })),
      code: v.literal('Forbidden'),
    }),
  ),
  v.metadata({ examples: [{ code: 'Forbidden', message: 'Forbidden' }] }),
)

export type ErrorForbidden = v.InferOutput<typeof ErrorForbiddenSchema>

export const ErrorInvalidCredentialsSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(
        v.string(),
        v.metadata({ examples: ['Login Required or invalid credentials'] }),
      ),
      code: v.literal('InvalidCredentials'),
    }),
  ),
  v.metadata({
    examples: [{ code: 'InvalidCredentials', message: 'Login Required or invalid credentials' }],
  }),
)

export type ErrorInvalidCredentials = v.InferOutput<typeof ErrorInvalidCredentialsSchema>

export const ErrorNotFoundSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.metadata({ examples: ['Element not found'] })),
      code: v.literal('NotFound'),
    }),
  ),
  v.metadata({ examples: [{ code: 'NotFound', message: 'Element not found' }] }),
)

export type ErrorNotFound = v.InferOutput<typeof ErrorNotFoundSchema>

export const ErrorServiceUnavailableSchema = v.pipe(
  v.partial(
    v.object({
      message: v.pipe(v.string(), v.metadata({ examples: ['Service is currently unavailable'] })),
      code: v.literal('ServiceUnavailable'),
    }),
  ),
  v.metadata({
    examples: [{ code: 'ServiceUnavailable', message: 'Service is currently unavailable' }],
  }),
)

export type ErrorServiceUnavailable = v.InferOutput<typeof ErrorServiceUnavailableSchema>

export const LinksInnerSchema = v.pipe(
  v.object({ rel: v.string(), href: v.string() }),
  v.metadata({ examples: [{ rel: 'rel', href: 'href' }] }),
)

export type LinksInner = v.InferOutput<typeof LinksInnerSchema>

export const FormattedApiInstanceSchema = v.pipe(
  v.object({
    alertCnt: v.number(),
    alertQuota: v.number(),
    amInstanceGeneratorUrl: v.string(),
    amInstanceGeneratorUrlDatasource: v.string(),
    amInstanceId: v.pipe(v.number(), v.integer()),
    amInstanceName: v.string(),
    amInstanceStatus: v.picklist(['active', 'deleted', 'suspended', 'unknown']),
    amInstanceUrl: v.string(),
    amInstanceClusterId: v.pipe(v.number(), v.integer()),
    billingActiveUsers: v.number(),
    billingEndDate: v.nullable(v.string()),
    billingGrafanaActiveUsers: v.number(),
    billingOnCallActiveUsers: v.number(),
    billingStartDate: v.string(),
    clusterId: v.pipe(v.number(), v.integer()),
    clusterName: v.string(),
    clusterSlug: v.string(),
    createdAt: v.string(),
    createdBy: v.string(),
    currentActiveAdminUsers: v.number(),
    currentActiveEditorUsers: v.number(),
    currentActiveUsers: v.number(),
    currentActiveViewerUsers: v.number(),
    customAuth: v.boolean(),
    customDomain: v.boolean(),
    dailyAdminCnt: v.number(),
    dailyEditorCnt: v.number(),
    dailyUserCnt: v.number(),
    dailyViewerCnt: v.number(),
    dashboardCnt: v.number(),
    dashboardQuota: v.number(),
    datasourceCnts: v.object({}),
    description: v.string(),
    gateway: v.string(),
    hlInstanceCurrentUsage: v.number(),
    hlInstanceBillingUsage: v.number(),
    hlInstanceId: v.pipe(v.number(), v.integer()),
    hlInstanceName: v.string(),
    hlInstanceStatus: v.picklist(['active', 'deleted', 'suspended', 'unknown']),
    hlInstanceUrl: v.string(),
    hlInstanceClusterId: v.pipe(v.number(), v.integer()),
    hmInstanceGraphiteCurrentUsage: v.number(),
    hmInstanceGraphiteBillingUsage: v.number(),
    hmInstanceGraphiteId: v.pipe(v.number(), v.integer()),
    hmInstanceGraphiteName: v.string(),
    hmInstanceGraphiteStatus: v.picklist(['active', 'deleted', 'suspended', 'unknown']),
    hmInstanceGraphiteType: v.string(),
    hmInstanceGraphiteUrl: v.string(),
    hmInstancePromClusterId: v.pipe(v.number(), v.integer()),
    hmInstancePromCurrentActiveSeries: v.nullable(v.number()),
    hmInstancePromCurrentUsage: v.number(),
    hmInstancePromBillingUsage: v.number(),
    hmInstancePromId: v.pipe(v.number(), v.integer()),
    hmInstancePromName: v.string(),
    hmInstancePromStatus: v.picklist(['active', 'deleted', 'suspended', 'unknown']),
    hmInstancePromUrl: v.string(),
    hmInstanceGraphiteClusterId: v.pipe(v.number(), v.integer()),
    htInstanceId: v.pipe(v.number(), v.integer()),
    htInstanceName: v.string(),
    htInstanceStatus: v.picklist(['active', 'deleted', 'suspended', 'unknown']),
    htInstanceUrl: v.string(),
    htInstanceClusterId: v.pipe(v.number(), v.integer()),
    htInstanceCurrentUsage: v.number(),
    htInstanceBillingUsage: v.number(),
    hpInstanceId: v.pipe(v.number(), v.integer()),
    hpInstanceName: v.string(),
    hpInstanceStatus: v.picklist(['active', 'deleted', 'suspended', 'unknown']),
    hpInstanceUrl: v.string(),
    hpInstanceClusterId: v.pipe(v.number(), v.integer()),
    hpInstanceCurrentUsage: v.number(),
    hpInstanceBillingUsage: v.number(),
    id: v.pipe(v.number(), v.integer()),
    incident: v.number(),
    labels: v.optional(v.object({})),
    machineLearning: v.number(),
    name: v.string(),
    orgId: v.pipe(v.number(), v.integer()),
    orgName: v.string(),
    orgSlug: v.string(),
    orgCreatedAt: v.string(),
    plan: v.picklist([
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
    planName: v.string(),
    regionId: v.pipe(v.number(), v.integer()),
    regionSlug: v.string(),
    regionPublicName: v.string(),
    provider: v.string(),
    providerRegion: v.string(),
    runningVersion: v.string(),
    slug: v.string(),
    ssl: v.boolean(),
    status: v.picklist([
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
    support: v.boolean(),
    trial: v.number(),
    trialExpiresAt: v.nullable(v.string()),
    updatedAt: v.nullable(v.string()),
    updatedBy: v.nullable(v.string()),
    statusUpdatedAt: v.optional(v.nullable(v.string())),
    url: v.string(),
    userQuota: v.number(),
    version: v.string(),
    versionIssueLink: v.optional(v.string()),
    agentManagementInstanceId: v.pipe(v.number(), v.integer()),
    agentManagementInstanceUrl: v.string(),
    agentManagementInstanceName: v.string(),
    agentManagementInstanceStatus: v.picklist(['active', 'deleted', 'suspended', 'unknown']),
    agentManagementInstanceClusterId: v.pipe(v.number(), v.integer()),
    config: v.optional(v.object({})),
    type: v.literal('grafana'),
    stackType: v.string(),
    k6OrgId: v.nullable(v.pipe(v.number(), v.integer())),
    machineLearningLogsToken: v.string(),
    usageStatsId: v.string(),
    regionStackStateServiceUrl: v.string(),
    regionSyntheticMonitoringApiUrl: v.string(),
    regionInsightsApiUrl: v.string(),
    regionIntegrationsApiUrl: v.string(),
    regionHostedExportersApiUrl: v.string(),
    regionMachineLearningApiUrl: v.string(),
    regionLLMGatewayUrl: v.string(),
    regionAssistantUrl: v.string(),
    regionSigilUrl: v.string(),
    regionAgentO11YUrl: v.string(),
    links: v.array(LinksInnerSchema),
    deleteProtection: v.boolean(),
  }),
  v.metadata({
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
  }),
)

export type FormattedApiInstance = v.InferOutput<typeof FormattedApiInstanceSchema>

export const LinksInner1Schema = v.pipe(
  v.object({ rel: v.optional(v.string(), 'self'), href: v.string() }),
  v.metadata({ examples: [{ rel: 'self', href: 'href' }] }),
)

export type LinksInner1 = v.InferOutput<typeof LinksInner1Schema>

export const FormattedApiInstancePluginSchema = v.pipe(
  v.object({
    id: v.number(),
    instanceId: v.number(),
    instanceUrl: v.string(),
    instanceSlug: v.string(),
    pluginId: v.number(),
    pluginSlug: v.string(),
    pluginName: v.string(),
    version: v.string(),
    latestVersion: v.string(),
    createdAt: v.string(),
    updatedAt: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    links: v.array(LinksInner1Schema),
  }),
  v.metadata({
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
  }),
)

export type FormattedApiInstancePlugin = v.InferOutput<typeof FormattedApiInstancePluginSchema>

export const FormattedApiInstanceReadinessSchema = v.pipe(
  v.object({ ready: v.boolean() }),
  v.metadata({ examples: [{ ready: true }] }),
)

export type FormattedApiInstanceReadiness = v.InferOutput<
  typeof FormattedApiInstanceReadinessSchema
>

export const FormattedApiOrgPublicAllowGCloudTrialSchema = v.union([v.boolean(), v.number()])

export type FormattedApiOrgPublicAllowGCloudTrial = v.InferOutput<
  typeof FormattedApiOrgPublicAllowGCloudTrialSchema
>

export const CurrentSchema = v.pipe(
  v.object({
    product: v.nullable(v.any()),
    isTrial: v.boolean(),
    startDate: v.nullable(v.any()),
    endDate: v.nullable(v.any()),
    payload: v.object({}),
    plan: v.nullable(v.any()),
    publicName: v.nullable(v.any()),
    enterprisePluginsAdded: v.boolean(),
    planBillingCycle: v.nullable(v.any()),
  }),
  v.metadata({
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
  }),
)

export type Current = v.InferOutput<typeof CurrentSchema>

export const SubscriptionsAnyOfSchema = v.pipe(
  v.object({ current: CurrentSchema, next: v.nullable(v.any()) }),
  v.metadata({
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
  }),
)

export type SubscriptionsAnyOf = v.InferOutput<typeof SubscriptionsAnyOfSchema>

export const PayloadSchema = v.pipe(
  v.partial(
    v.looseObject({
      withAddons: v.array(v.string()),
      licenseAllPlugins: v.boolean(),
      caseId: v.string(),
    }),
  ),
  v.check((input) =>
    Object.entries(input).every(
      ([key, value]) =>
        ['withAddons', 'licenseAllPlugins', 'caseId'].includes(key) ||
        v.safeParse(v.any(), value).success,
    ),
  ),
)

export type Payload = v.InferOutput<typeof PayloadSchema>

export const Current1Schema = v.object({
  product: v.picklist([
    'grafana-cloud-advanced',
    'grafana-cloud-fedramp',
    'grafana-cloud-free',
    'grafana-cloud-pro',
    'grafana-cloud-ss-advanced',
  ]),
  isTrial: v.boolean(),
  startDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  endDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  payload: PayloadSchema,
  plan: v.nullable(v.string()),
  publicName: v.nullable(v.string()),
  enterprisePluginsAdded: v.boolean(),
  planBillingCycle: v.string(),
})

export type Current1 = v.InferOutput<typeof Current1Schema>

export const NextSchema = v.object({
  product: v.picklist([
    'grafana-cloud-advanced',
    'grafana-cloud-fedramp',
    'grafana-cloud-free',
    'grafana-cloud-pro',
    'grafana-cloud-ss-advanced',
  ]),
  payload: PayloadSchema,
  plan: v.nullable(v.string()),
  publicName: v.nullable(v.string()),
})

export type Next = v.InferOutput<typeof NextSchema>

export const SubscriptionsAnyOf1Schema = v.object({ current: Current1Schema, next: NextSchema })

export type SubscriptionsAnyOf1 = v.InferOutput<typeof SubscriptionsAnyOf1Schema>

export const Current2Schema = v.object({
  product: v.picklist([
    'grafana-cloud-advanced',
    'grafana-cloud-fedramp',
    'grafana-cloud-free',
    'grafana-cloud-pro',
    'grafana-cloud-ss-advanced',
  ]),
  isTrial: v.boolean(),
  startDate: v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  endDate: v.nullable(v.any()),
  payload: PayloadSchema,
  plan: v.nullable(v.string()),
  publicName: v.nullable(v.string()),
  enterprisePluginsAdded: v.boolean(),
  planBillingCycle: v.string(),
})

export type Current2 = v.InferOutput<typeof Current2Schema>

export const SubscriptionsAnyOf2Schema = v.object({
  current: Current2Schema,
  next: v.nullable(v.any()),
})

export type SubscriptionsAnyOf2 = v.InferOutput<typeof SubscriptionsAnyOf2Schema>

export const SubscriptionsSchema = v.union([
  SubscriptionsAnyOfSchema,
  SubscriptionsAnyOf1Schema,
  SubscriptionsAnyOf2Schema,
])

export type Subscriptions = v.InferOutput<typeof SubscriptionsSchema>

export const FormattedApiOrgPublicSchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    slug: v.string(),
    name: v.string(),
    url: v.string(),
    createdAt: v.string(),
    createdBy: v.nullable(v.string()),
    updatedAt: v.nullable(v.string()),
    updatedBy: v.nullable(v.string()),
    avatar: v.nullable(v.string()),
    isource: v.nullable(v.string()),
    osource: v.nullable(v.string()),
    isStaff: v.boolean(),
    checksPerMonth: v.number(),
    wpPlan: v.string(),
    hgInstanceLimit: v.number(),
    hmInstanceLimit: v.number(),
    hlInstanceLimit: v.number(),
    userQuota: v.number(),
    supportPlan: v.string(),
    creditApproved: v.number(),
    msaSignedAt: v.nullable(v.string()),
    msaSignedBy: v.nullable(v.string()),
    enterprisePlugins: v.number(),
    licenseProducts: v.array(v.string()),
    grafanaCloud: v.union([
      v.literal(0),
      v.literal(1),
      v.literal(11),
      v.literal(2),
      v.literal(31),
      v.literal(4),
      v.literal(41),
      v.literal(6),
      v.literal(9),
    ]),
    privacy: v.string(),
    reseller: v.string(),
    resellerId: v.nullable(v.number()),
    resellerName: v.nullable(v.string()),
    emergencySupport: v.boolean(),
    gcloudMonthlyCost: v.number(),
    hgUsage: v.number(),
    hgCurrentActiveUsers: v.number(),
    hgGrafanaUsage: v.number(),
    hgOnCallUsage: v.number(),
    hmUsage: v.number(),
    hmCurrentUsage: v.number(),
    hmGraphiteUsage: v.number(),
    hlUsage: v.number(),
    hlRetentionUsage: v.number(),
    htUsage: v.number(),
    hpUsage: v.number(),
    irmUsage: v.number(),
    k6VuhUsage: v.number(),
    k6IPUsage: v.number(),
    feO11YUsage: v.number(),
    appO11YUsage: v.number(),
    smUsage: v.number(),
    infraO11YHostsUsage: v.number(),
    infraO11YContainersUsage: v.number(),
    geUsersUsage: v.number(),
    geInstancesUsage: v.number(),
    smBrowserUsage: v.number(),
    awsMarketplaceSupport: v.number(),
    trialStartDate: v.nullable(v.string()),
    trialEndDate: v.nullable(v.string()),
    trialLengthDays: v.nullable(v.number()),
    trialNoticeDate: v.nullable(v.string()),
    cancellationDate: v.nullable(v.string()),
    retainedStackId: v.pipe(v.number(), v.integer()),
    allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
    pluginSignatureType: v.string(),
    contractType: v.string(),
    contractTypeId: v.union([v.literal(0), v.literal(1), v.literal(2)]),
    liveChatEnabled: v.boolean(),
    kapaDeflectorEnabled: v.boolean(),
    disableTokenExpirationEmails: v.boolean(),
    maxTokenExpirationDays: v.number(),
    mfaRequired: v.optional(v.boolean()),
    mfaAdminRecoveryOnly: v.optional(v.boolean()),
    links: v.array(LinksInnerSchema),
    subscriptions: SubscriptionsSchema,
  }),
  v.metadata({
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
  }),
)

export type FormattedApiOrgPublic = v.InferOutput<typeof FormattedApiOrgPublicSchema>

export const FormattedApiOrgSettingsSchema = v.pipe(
  v.partial(
    v.object({
      aiDataSharingOptOut: v.nullable(v.boolean()),
      disableTokenExpirationEmails: v.nullable(v.boolean()),
      maxTokenExpirationDays: v.nullable(v.number()),
      mfaAdminRecoveryOnly: v.nullable(v.boolean()),
      mfaRequired: v.nullable(v.boolean()),
      allowedInviteDomains: v.nullable(v.array(v.string())),
    }),
  ),
  v.metadata({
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
  }),
)

export type FormattedApiOrgSettings = v.InferOutput<typeof FormattedApiOrgSettingsSchema>

export const FormattedApiOrgStackRegionSchema = v.pipe(
  v.object({
    id: v.number(),
    stackRegionId: v.number(),
    orgId: v.number(),
    createdAt: v.string(),
    updatedAt: v.nullable(v.string()),
  }),
  v.metadata({
    examples: [
      {
        createdAt: 'createdAt',
        id: 0.8008281904610115,
        orgId: 1.4658129805029452,
        stackRegionId: 6.027456183070403,
        updatedAt: 'updatedAt',
      },
    ],
  }),
)

export type FormattedApiOrgStackRegion = v.InferOutput<typeof FormattedApiOrgStackRegionSchema>

export const AuthorSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description("Author's name.")),
      email: v.pipe(v.string(), v.description("Author's name.")),
      url: v.pipe(v.string(), v.description("Link to author's website.")),
    }),
  ),
  v.description('Information about the plugin author.'),
  v.metadata({ examples: [{ name: 'name', email: 'email', url: 'url' }] }),
)

export type Author = v.InferOutput<typeof AuthorSchema>

export const BuildSchema = v.pipe(
  v.partial(
    v.object({
      time: v.pipe(
        v.number(),
        v.description('Time when the plugin was built, as a Unix timestamp.'),
      ),
      repo: v.string(),
      branch: v.pipe(v.string(), v.description('Git branch the plugin was built from.')),
      hash: v.pipe(v.string(), v.description('Git hash of the commit the plugin was built from')),
      number: v.number(),
      pr: v.pipe(v.number(), v.description('GitHub pull request the plugin was built from')),
      build: v.pipe(v.number(), v.description('Build job number used to build this plugin.')),
    }),
  ),
  v.description('Build information.'),
  v.metadata({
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
  }),
)

export type Build = v.InferOutput<typeof BuildSchema>

export const LinksInner2Schema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Display name of the link. Special names with predefined behavior: <br/>• `documentation` - sets Documentation link on plugins detail page<br/>• `repository` - used to determine and link to repository of the plugin<br/>• `license` - sets License link on plugins detail page. **Required for marketplace plugins**<br/>• `privacy` - sets Privacy link on plugins detail page. **Required for marketplace plugins**<br/>• `raise issue` - sets `Raise an Issue` link on plugins detail page<br/>• `sponsorship` - sets `Sponsor this developer` link on plugins detail page to direct users to how they can support your work',
        ),
      ),
      url: v.pipe(v.string(), v.description('URL value to use for this specific link.')),
      target: v.pipe(
        v.picklist(['_blank', '_parent', '_self', '_top']),
        v.description('A string that indicates where to display the linked resource'),
      ),
    }),
  ),
  v.metadata({ examples: [{ name: 'name', url: 'url', target: '_blank' }] }),
)

export type LinksInner2 = v.InferOutput<typeof LinksInner2Schema>

export const LogosSchema = v.pipe(
  v.object({
    small: v.pipe(
      v.string(),
      v.description(
        'Link to the "small" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
      ),
    ),
    large: v.pipe(
      v.string(),
      v.description(
        'Link to the "large" version of the plugin logo, which must be an SVG image. "Large" and "small" logos can be the same image.',
      ),
    ),
  }),
  v.description('SVG images that are used as plugin icons.'),
  v.metadata({ examples: [{ small: 'small', large: 'large' }] }),
)

export type Logos = v.InferOutput<typeof LogosSchema>

export const ScreenshotsInnerSchema = v.pipe(
  v.partial(v.object({ name: v.string(), path: v.string() })),
  v.metadata({ examples: [{ path: 'path', name: 'name' }] }),
)

export type ScreenshotsInner = v.InferOutput<typeof ScreenshotsInnerSchema>

export const InfoSchema = v.pipe(
  v.object({
    author: v.optional(AuthorSchema),
    build: v.optional(BuildSchema),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Description of plugin. Used on the plugins page in Grafana and for search on grafana.com.',
        ),
      ),
    ),
    keywords: v.pipe(
      v.pipe(v.array(v.string()), v.minLength(1)),
      v.description('Array of plugin keywords. Used for search on grafana.com.'),
    ),
    links: v.optional(
      v.pipe(
        v.array(LinksInner2Schema),
        v.description(
          "An array of link objects to be displayed on this plugin's project page in the form `{name: 'foo', url: 'http://example.com'}`. **This field is mandatory**. If you leave this field blank, you'll be asked to submit your plugin again.",
        ),
      ),
    ),
    logos: LogosSchema,
    screenshots: v.optional(
      v.pipe(
        v.array(ScreenshotsInnerSchema),
        v.description(
          "An array of screenshot objects in the form `{name: 'bar', path: 'img/screenshot.png'}`.",
        ),
      ),
    ),
    updated: v.pipe(v.string(), v.description('Date when this plugin was built.')),
    version: v.pipe(
      v.string(),
      v.description('[SemVer](https://semver.org/) version of this commit, e.g. `6.7.1`.'),
    ),
  }),
  v.description(
    "Metadata for the plugin. **Some fields are mandatory**, since they're used on the plugins page in Grafana and/or on grafana.com if the plugin is published. Read the [info section](#info) in detail.",
  ),
  v.metadata({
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
  }),
)

export type Info = v.InferOutput<typeof InfoSchema>

export const PluginsInnerSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.string(),
      type: v.picklist(['app', 'datasource', 'panel']),
      name: v.string(),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['id', 'type', 'name'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({ examples: [{ name: 'name', id: 'id', type: 'app' }] }),
)

export type PluginsInner = v.InferOutput<typeof PluginsInnerSchema>

export const ExtensionsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        exposedComponents: v.pipe(
          v.array(v.string()),
          v.description('An array of exposed component ids that this plugin depends on.'),
        ),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['exposedComponents'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.description('Plugin extensions that this plugin depends on.'),
  v.metadata({ examples: [{ exposedComponents: ['exposedComponents', 'exposedComponents'] }] }),
)

export type Extensions = v.InferOutput<typeof ExtensionsSchema>

export const DependenciesSchema = v.pipe(
  v.object({
    grafanaVersion: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '(Deprecated) Required Grafana version for this plugin, e.g. `6.x.x 7.x.x` to denote plugin requires Grafana v6.x.x or v7.x.x.',
        ),
      ),
    ),
    grafanaDependency: v.pipe(
      v.string(),
      v.description(
        'Required Grafana version for this plugin. Validated using https://github.com/npm/node-semver.',
      ),
    ),
    plugins: v.optional(
      v.pipe(
        v.array(PluginsInnerSchema),
        v.description(
          'An array of required plugins on which this plugin depends. Only non-core (that is, external plugins) have to be specified in this list.',
        ),
      ),
    ),
    extensions: v.optional(ExtensionsSchema),
  }),
  v.description('Dependency information related to Grafana and other plugins.'),
  v.metadata({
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
  }),
)

export type Dependencies = v.InferOutput<typeof DependenciesSchema>

export const EnterpriseFeaturesSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        healthDiagnosticsErrors: v.pipe(
          v.boolean(),
          v.description('Enable/Disable health diagnostics errors. Requires Grafana >=7.5.5.'),
        ),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['healthDiagnosticsErrors'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.description('Features specific to Grafana Enterprise.'),
  v.metadata({ examples: [{ healthDiagnosticsErrors: true }] }),
)

export type EnterpriseFeatures = v.InferOutput<typeof EnterpriseFeaturesSchema>

export const IncludesInnerSchema = v.pipe(
  v.pipe(
    v.looseObject({
      uid: v.optional(
        v.pipe(v.string(), v.description('Unique identifier of the included resource')),
      ),
      type: v.picklist(['dashboard', 'datasource', 'page', 'panel']),
      name: v.optional(v.string()),
      component: v.optional(
        v.pipe(v.string(), v.description('(Legacy) The Angular component to use for a page.')),
      ),
      role: v.optional(
        v.pipe(
          v.picklist(['Admin', 'Editor', 'Viewer']),
          v.description(
            'The minimum role a user must have to see this page in the navigation menu.',
          ),
        ),
      ),
      action: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The RBAC action a user must have to see this page in the navigation menu. **Warning**: unless the action targets the plugin, only the action is verified, not what it applies to.',
          ),
        ),
      ),
      path: v.optional(v.pipe(v.string(), v.description('Used for app plugins.'))),
      addToNav: v.optional(
        v.pipe(v.boolean(), v.description('Add the include to the navigation menu.')),
      ),
      defaultNav: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Page or dashboard when user clicks the icon in the side menu.'),
        ),
      ),
      icon: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Icon to use in the side menu. For information on available icon, refer to [Icons Overview](https://developers.grafana.com/ui/latest/index.html?path=/story/docs-overview-icon--icons-overview).',
          ),
        ),
      ),
    }),
    v.check((input) =>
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
          ].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({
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
  }),
)

export type IncludesInner = v.InferOutput<typeof IncludesInnerSchema>

export const QueryOptionsSchema = v.pipe(
  v.partial(
    v.object({
      maxDataPoints: v.pipe(
        v.boolean(),
        v.description(
          'For data source plugins. If the `max data points` option should be shown in the query options section in the query editor.',
        ),
      ),
      minInterval: v.pipe(
        v.boolean(),
        v.description(
          'For data source plugins. If the `min interval` option should be shown in the query options section in the query editor.',
        ),
      ),
      cacheTimeout: v.pipe(
        v.boolean(),
        v.description(
          'For data source plugins. If the `cache timeout` option should be shown in the query options section in the query editor.',
        ),
      ),
    }),
  ),
  v.description(
    "For data source plugins. There is a query options section in the plugin's query editor and these options can be turned on if needed.",
  ),
  v.metadata({ examples: [{ maxDataPoints: true, cacheTimeout: true, minInterval: true }] }),
)

export type QueryOptions = v.InferOutput<typeof QueryOptionsSchema>

export const ParamsSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        grant_type: v.pipe(v.string(), v.description('OAuth grant type')),
        client_id: v.pipe(v.string(), v.description('OAuth client ID')),
        client_secret: v.pipe(
          v.string(),
          v.description(
            'OAuth client secret. Usually populated by decrypting the secret from the SecureJson blob.',
          ),
        ),
        resource: v.pipe(v.string(), v.description('OAuth resource')),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['grant_type', 'client_id', 'client_secret', 'resource'].includes(key) ||
          v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.description('Parameters for the token authentication request.'),
  v.metadata({
    examples: [
      {
        grant_type: 'grant_type',
        resource: 'resource',
        client_secret: 'client_secret',
        client_id: 'client_id',
      },
    ],
  }),
)

export type Params = v.InferOutput<typeof ParamsSchema>

export const TokenAuthSchema = v.pipe(
  v.partial(
    v.object({
      url: v.pipe(v.string(), v.description('URL to fetch the authentication token.')),
      scopes: v.pipe(
        v.array(v.string()),
        v.description('The list of scopes that your application should be granted access to.'),
      ),
      params: ParamsSchema,
    }),
  ),
  v.description('For data source plugins. Token authentication section used with an OAuth API.'),
  v.metadata({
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
  }),
)

export type TokenAuth = v.InferOutput<typeof TokenAuthSchema>

export const Params1Schema = v.pipe(
  v.partial(v.object({ token_uri: v.string(), client_email: v.string(), private_key: v.string() })),
  v.description('Parameters for the JWT token authentication request.'),
  v.metadata({
    examples: [
      { token_uri: 'token_uri', client_email: 'client_email', private_key: 'private_key' },
    ],
  }),
)

export type Params1 = v.InferOutput<typeof Params1Schema>

export const JwtTokenAuthSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        url: v.pipe(v.string(), v.description('URL to fetch the JWT token.')),
        scopes: v.pipe(
          v.array(v.string()),
          v.description('The list of scopes that your application should be granted access to.'),
        ),
        params: Params1Schema,
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['url', 'scopes', 'params'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.description(
    'For data source plugins. Token authentication section used with an JWT OAuth API.',
  ),
  v.metadata({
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
  }),
)

export type JwtTokenAuth = v.InferOutput<typeof JwtTokenAuthSchema>

export const UrlParamsInnerSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Name of the URL parameter')),
      content: v.pipe(v.string(), v.description('Value of the URL parameter')),
    }),
  ),
  v.metadata({ examples: [{ name: 'name', content: 'content' }] }),
)

export type UrlParamsInner = v.InferOutput<typeof UrlParamsInnerSchema>

export const RoutesInnerSchema = v.pipe(
  v.object({
    path: v.pipe(
      v.string(),
      v.description(
        'For data source plugins. The route path that is replaced by the route URL field when proxying the call. **Warning**: Don\'t use an empty string ("").',
      ),
    ),
    method: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'For data source plugins. Route method matches the HTTP verb like `GET` or `POST`. Multiple methods can be provided as a comma-separated list.',
        ),
      ),
    ),
    url: v.optional(
      v.pipe(
        v.string(),
        v.description('For data source plugins. Route URL is where the request is proxied to.'),
      ),
    ),
    reqSignedIn: v.optional(v.boolean()),
    reqRole: v.optional(v.string()),
    reqAction: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The RBAC action a user must have to use this route. **Warning**: unless the action targets the plugin (or a nested datasource plugin), only the action is verified, not what it applies to.',
        ),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.array(v.any()),
        v.description(
          'For data source plugins. Route headers adds HTTP headers to the proxied request.',
        ),
      ),
    ),
    body: v.optional(
      v.pipe(
        v.record(v.string(), v.any()),
        v.description(
          'For data source plugins. Route headers set the body content and length to the proxied request.',
        ),
      ),
    ),
    tokenAuth: v.optional(TokenAuthSchema),
    jwtTokenAuth: v.optional(JwtTokenAuthSchema),
    urlParams: v.optional(
      v.pipe(v.array(UrlParamsInnerSchema), v.description('Add URL parameters to a proxy route')),
    ),
  }),
  v.metadata({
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
  }),
)

export type RoutesInner = v.InferOutput<typeof RoutesInnerSchema>

export const PermissionsInnerSchema = v.pipe(
  v.partial(
    v.object({
      action: v.pipe(v.string(), v.description('Action, for example: `teams:read`.')),
      scope: v.pipe(
        v.string(),
        v.description('The scope that the plugin needs to access e.g: `teams:*`.'),
      ),
    }),
  ),
  v.metadata({ examples: [{ scope: 'scope', action: 'action' }] }),
)

export type PermissionsInner = v.InferOutput<typeof PermissionsInnerSchema>

export const IamSchema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        permissions: v.pipe(
          v.array(PermissionsInnerSchema),
          v.description(
            'Permissions are the permissions that the plugin needs its associated service account to have to query Grafana.',
          ),
        ),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) => ['permissions'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.description(
    "Grafana reads the Identity and Access Management section and initializes a service account for the plugin, with a tailored set of [Grafana RBAC permissions](https://grafana.com/docs/grafana/latest/administration/roles-and-permissions/access-control/custom-role-actions-scopes/#rbac-permissions-actions-and-scopes). Grafana will share the service account's bearer token with the plugin backend using the `GF_PLUGIN_APP_CLIENT_SECRET` environment variable. Requires Grafana version 10.3.0 or later. Currently, this is behind the `externalServiceAccounts` feature toggle. To try this feature out, follow this [guide](https://grafana.com/developers/plugin-tools/how-to-guides/app-plugins/implement-rbac-in-app-plugins).",
  ),
  v.metadata({
    examples: [
      {
        permissions: [
          { scope: 'scope', action: 'action' },
          { scope: 'scope', action: 'action' },
        ],
      },
    ],
  }),
)

export type Iam = v.InferOutput<typeof IamSchema>

export const PermissionsInner1Schema = v.pipe(
  v.partial(v.object({ action: v.string(), scope: v.string() })),
  v.metadata({ examples: [{ scope: 'scope', action: 'action' }] }),
)

export type PermissionsInner1 = v.InferOutput<typeof PermissionsInner1Schema>

export const RoleSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('Display name of the role.')),
      description: v.pipe(v.string(), v.description('Describes the aim of the role.')),
      permissions: v.pipe(
        v.array(PermissionsInner1Schema),
        v.description('RBAC permission on the plugin.'),
      ),
    }),
  ),
  v.description(
    "A role groups your plugin's related RBAC permissions (ex: `Projects Admin` would group permissions to create, read, write and delete projects). The RBAC actions defined in your role must start with your plugin `id` (ex: `grafana-test-app.projects:read`).",
  ),
  v.metadata({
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
  }),
)

export type Role = v.InferOutput<typeof RoleSchema>

export const RolesInnerSchema = v.pipe(
  v.partial(
    v.object({
      role: RoleSchema,
      grants: v.pipe(
        v.array(v.string()),
        v.description(
          'Default assignments of the role to Grafana basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`).',
        ),
      ),
    }),
  ),
  v.metadata({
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
  }),
)

export type RolesInner = v.InferOutput<typeof RolesInnerSchema>

export const AddedComponentsInnerSchema = v.pipe(
  v.pipe(
    v.looseObject({
      targets: v.pipe(
        v.array(v.string()),
        v.description(
          'The extension point ids your plugin registers the extension to, e.g. `["grafana/user/profile/tab"]`',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title of your component extension.')),
      description: v.optional(
        v.pipe(v.string(), v.description('Additional information about your component extension.')),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['targets', 'title', 'description'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({
    examples: [{ description: 'description', title: 'title', targets: ['targets', 'targets'] }],
  }),
)

export type AddedComponentsInner = v.InferOutput<typeof AddedComponentsInnerSchema>

export const AddedLinksInnerSchema = v.pipe(
  v.pipe(
    v.looseObject({
      targets: v.pipe(
        v.array(v.string()),
        v.description(
          'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title of your link extension.')),
      description: v.optional(
        v.pipe(v.string(), v.description('Additional information about your link extension.')),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['targets', 'title', 'description'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({
    examples: [{ description: 'description', title: 'title', targets: ['targets', 'targets'] }],
  }),
)

export type AddedLinksInner = v.InferOutput<typeof AddedLinksInnerSchema>

export const AddedFunctionsInnerSchema = v.pipe(
  v.pipe(
    v.looseObject({
      targets: v.pipe(
        v.array(v.string()),
        v.description(
          'The extension point ids your plugin registers the extension to, e.g. `["grafana/dashboard/panel/menu"]`',
        ),
      ),
      title: v.pipe(v.string(), v.description('The title of your function extension.')),
      description: v.optional(
        v.pipe(v.string(), v.description('Additional information about your function extension.')),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['targets', 'title', 'description'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({
    examples: [{ description: 'description', title: 'title', targets: ['targets', 'targets'] }],
  }),
)

export type AddedFunctionsInner = v.InferOutput<typeof AddedFunctionsInnerSchema>

export const ExposedComponentsInnerSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for your exposed component. This is used to reference the component in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-component/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/exposed-component/v1`.',
        ),
      ),
      title: v.optional(v.pipe(v.string(), v.description('The title of your exposed component.'))),
      description: v.optional(
        v.pipe(v.string(), v.description('Additional information about your exposed component.')),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['id', 'title', 'description'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({ examples: [{ description: 'description', id: 'id', title: 'title' }] }),
)

export type ExposedComponentsInner = v.InferOutput<typeof ExposedComponentsInnerSchema>

export const ExtensionPointsInnerSchema = v.pipe(
  v.pipe(
    v.looseObject({
      id: v.pipe(
        v.string(),
        v.description(
          'A unique identifier for your extension point. This is used to reference the extension point in other plugins. It must be in the following format: `{PLUGIN_ID}/name-of-my-extension-point/v1`. It is recommended to add a version suffix to prevent future breaking changes. E.g.: `myorg-extensions-app/extension-point/v1`.',
        ),
      ),
      title: v.optional(v.pipe(v.string(), v.description('The title of your extension point.'))),
      description: v.optional(
        v.pipe(v.string(), v.description('Additional information about your extension point.')),
      ),
    }),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['id', 'title', 'description'].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.metadata({ examples: [{ description: 'description', id: 'id', title: 'title' }] }),
)

export type ExtensionPointsInner = v.InferOutput<typeof ExtensionPointsInnerSchema>

export const Extensions1Schema = v.pipe(
  v.pipe(
    v.partial(
      v.looseObject({
        addedComponents: v.pipe(
          v.array(AddedComponentsInnerSchema),
          v.description(
            "This list must contain all component extensions that your plugin registers to other extension points using [`.addComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addcomponent). **Components that are not listed here won't work.**",
          ),
        ),
        addedLinks: v.pipe(
          v.array(AddedLinksInnerSchema),
          v.description(
            "This list must contain all link extensions that your plugin registers to other extension points using [`.addLink()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addlink). **Links that are not listed here won't work.**",
          ),
        ),
        addedFunctions: v.pipe(
          v.array(AddedFunctionsInnerSchema),
          v.description(
            "This list must contain all function extensions that your plugin registers to other extension points using [`.addedFunctions()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#addfunction). **Functions that are not listed here won't work.**",
          ),
        ),
        exposedComponents: v.pipe(
          v.array(ExposedComponentsInnerSchema),
          v.description(
            "This list must contain all components that your plugin exposes using [`.exposeComponent()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#exposecomponent). **Components that are not listed here won't work.**",
          ),
        ),
        extensionPoints: v.pipe(
          v.array(ExtensionPointsInnerSchema),
          v.description(
            "This list must contain all extension points that your plugin defines using [`usePluginLinks()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#usepluginlinks) or [`usePluginComponents()`](https://grafana.com/developers/plugin-tools/reference/ui-extensions-reference/ui-extensions#useplugincomponents). **Extension points that are not listed in here won't work.**",
          ),
        ),
      }),
    ),
    v.check((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          [
            'addedComponents',
            'addedLinks',
            'addedFunctions',
            'exposedComponents',
            'extensionPoints',
          ].includes(key) || v.safeParse(v.any(), value).success,
      ),
    ),
  ),
  v.description(
    'Plugin extensions are a way to extend either the UI of core Grafana or other plugins.',
  ),
  v.metadata({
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
  }),
)

export type Extensions1 = v.InferOutput<typeof Extensions1Schema>

export const JsonSchema = v.pipe(
  v.object({
    id: v.pipe(
      v.string(),
      v.description(
        'Unique name of the plugin. If the plugin is published on grafana.com, then the plugin `id` has to follow the naming conventions.',
      ),
    ),
    type: v.pipe(
      v.picklist(['app', 'datasource', 'panel', 'renderer']),
      v.description('Plugin type.'),
    ),
    info: InfoSchema,
    name: v.pipe(
      v.string(),
      v.description('Human-readable name of the plugin that is shown to the user in the UI.'),
    ),
    dependencies: DependenciesSchema,
    $schema: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Schema definition for the plugin.json file. Used primarily for schema validation.',
        ),
      ),
    ),
    alerting: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For data source plugins, if the plugin supports alerting. Requires `backend` to be set to `true`.',
        ),
      ),
    ),
    annotations: v.optional(
      v.pipe(
        v.boolean(),
        v.description('For data source plugins, if the plugin supports annotation queries.'),
      ),
    ),
    autoEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to true for app plugins that should be enabled and pinned to the navigation bar in all orgs.',
        ),
      ),
    ),
    backend: v.optional(
      v.pipe(v.boolean(), v.description('If the plugin has a backend component.')),
    ),
    buildMode: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The build mode of the plugin. This field is set automatically at build time, so it should not be provided manually.',
        ),
      ),
    ),
    builtIn: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "[internal only] Indicates whether the plugin is developed and shipped as part of Grafana. Also known as a 'core plugin'.",
        ),
      ),
    ),
    category: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Plugin category used on the Add new connection page. Can be one from the list: "tsdb", "logging", "cloud", "tracing", "profiling", "sql", "enterprise", "iot", "other", empty string or custom string',
        ),
      ),
    ),
    docsPath: v.optional(
      v.pipe(v.string(), v.description('Path to the directory containing plugin documentation.')),
    ),
    enterpriseFeatures: v.optional(EnterpriseFeaturesSchema),
    executable: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The first part of the file name of the backend component executable. There can be multiple executables built for different operating system and architecture. Grafana will check for executables named `<executable>_<$GOOS>_<lower case $GOARCH><.exe for Windows>`, e.g. `plugin_linux_amd64`. Combination of $GOOS and $GOARCH can be found here: https://golang.org/doc/install/source#environment.',
        ),
      ),
    ),
    hideFromList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "[internal only] Excludes the plugin from listings in Grafana's UI. Only allowed for `builtIn` plugins.",
        ),
      ),
    ),
    includes: v.optional(
      v.pipe(v.array(IncludesInnerSchema), v.description('Resources to include in plugin.')),
    ),
    logs: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For data source plugins, if the plugin supports logs. It may be used to filter logs only features.',
        ),
      ),
    ),
    metrics: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For data source plugins, if the plugin supports metric queries. Used to enable the plugin in the panel editor.',
        ),
      ),
    ),
    mixed: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "[internal only] For data source plugins, marks the plugin as a 'mixed' data source — one whose queries each carry their own `datasource` reference and are delegated to other data sources. When `true`, Grafana preserves the per-query `datasource` field instead of overwriting it with the plugin's own ref. Used by the built-in `-- Mixed --` data source. Setting this on a regular data source plugin will break query routing.",
        ),
      ),
    ),
    multiValueFilterOperators: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For data source plugins, if the plugin supports multi value operators in filters.',
        ),
      ),
    ),
    pascalName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          '[internal only] The PascalCase name for the plugin. Used for creating machine-friendly identifiers, typically in code generation. If not provided, defaults to name, but title-cased and sanitized (only alphabetical characters allowed).',
        ),
      ),
    ),
    preload: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Initialize plugin on startup. By default, the plugin initializes on first use, but when preload is set to true the plugin loads when the Grafana web app loads the first time. Only applicable to app plugins. When setting to `true`, implement [frontend code splitting](https://grafana.com/developers/plugin-tools/get-started/best-practices#app-plugins) to minimise performance implications.',
        ),
      ),
    ),
    suggestions: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "For panel plugins. If set to true, the plugin's suggestions supplier will be invoked and any suggestions returned will be included in the Suggestions pane in the Panel Editor.",
        ),
      ),
    ),
    queryOptions: v.optional(QueryOptionsSchema),
    routes: v.optional(
      v.pipe(
        v.array(RoutesInnerSchema),
        v.description(
          'For data source plugins. Proxy routes used for plugin authentication and adding headers to HTTP requests made by the plugin. For more information, refer to [Authentication for data source plugins](https://grafana.com/developers/plugin-tools/how-to-guides/data-source-plugins/add-authentication-for-data-source-plugins).',
        ),
      ),
    ),
    skipDataQuery: v.optional(
      v.pipe(v.boolean(), v.description('For panel plugins. Hides the query editor.')),
    ),
    skipDefaultQuery: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Alpha. For panel plugins, suppress the automatic starter query while allowing users to add queries explicitly. If both skipDataQuery and skipDefaultQuery are true, skipDataQuery takes precedence.',
        ),
      ),
    ),
    state: v.optional(
      v.pipe(
        v.picklist(['alpha', 'beta', 'deprecated', 'stable']),
        v.description('Describes plugins life cycle status'),
      ),
    ),
    streaming: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For data source plugins, if the plugin supports streaming. Used in Explore to start live streaming.',
        ),
      ),
    ),
    tracing: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'For data source plugins, if the plugin supports tracing. Used for example to link logs (e.g. Loki logs) with tracing plugins.',
        ),
      ),
    ),
    iam: v.optional(IamSchema),
    roles: v.optional(
      v.pipe(
        v.array(RolesInnerSchema),
        v.description(
          'List of RBAC roles defined by the plugin and their default assignments to basic roles (`Viewer`, `Editor`, `Admin`, `Grafana Admin`). Requires Grafana version 9.4.0 or later.',
        ),
      ),
    ),
    extensions: v.optional(Extensions1Schema),
    languages: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'The list of languages supported by the plugin. Each entry should be a locale identifier in the format `language-COUNTRY`, for example `en-US`, `es-ES`, or `de-DE`.',
        ),
      ),
    ),
  }),
  v.description(
    'The `plugin.json` file is required for all plugins. When Grafana starts, it scans the plugin folders and mounts every folder that contains a `plugin.json` file unless the folder contains a subfolder named `dist`. In that case, Grafana mounts the `dist` folder instead.',
  ),
  v.metadata({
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
  }),
)

export type Json = v.InferOutput<typeof JsonSchema>

export const ManagedSchema = v.pipe(
  v.object({ enabled: v.boolean(), strategy: v.optional(v.string()) }),
  v.metadata({ examples: [{ strategy: 'strategy', enabled: true }] }),
)

export type Managed = v.InferOutput<typeof ManagedSchema>

export const FormattedApiPluginSchema = v.pipe(
  v.object({
    status: v.string(),
    id: v.number(),
    typeId: v.number(),
    typeName: v.string(),
    typeCode: v.string(),
    slug: v.string(),
    name: v.string(),
    description: v.string(),
    version: v.string(),
    versionStatus: v.string(),
    versionSignatureType: v.string(),
    versionDistributionType: v.string(),
    versionSignedByOrg: v.string(),
    versionSignedByOrgName: v.string(),
    userId: v.number(),
    orgId: v.number(),
    orgName: v.string(),
    orgSlug: v.string(),
    orgUrl: v.string(),
    url: v.string(),
    createdAt: v.string(),
    updatedAt: v.string(),
    releaseCountLastYear: v.optional(v.number()),
    activeInstances: v.optional(v.nullable(v.number())),
    downloads: v.number(),
    verified: v.boolean(),
    featured: v.number(),
    internal: v.boolean(),
    downloadSlug: v.string(),
    popularity: v.number(),
    datasourceQueryCount: v.optional(v.nullable(v.number())),
    signatureType: v.string(),
    packages: v.object({}),
    links: v.array(LinksInnerSchema),
    angularDetected: v.boolean(),
    licenseUrl: v.optional(v.string()),
    documentationUrl: v.optional(v.string()),
    json: v.optional(JsonSchema),
    category: v.optional(v.string()),
    managed: v.optional(ManagedSchema),
    hasDocumentation: v.optional(v.boolean()),
    prices: v.optional(v.object({})),
  }),
  v.metadata({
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
  }),
)

export type FormattedApiPlugin = v.InferOutput<typeof FormattedApiPluginSchema>

export const FormattedApiStackRegionAnyOfSchema = v.pipe(
  v.object({
    id: v.number(),
    status: v.string(),
    visibility: v.string(),
    slug: v.string(),
    name: v.string(),
    publicName: v.string(),
    description: v.string(),
    provider: v.picklist(['aws', 'azure', 'fedramp-palantir', 'gcp', 'metal']),
    createdAt: v.string(),
    updatedAt: v.nullable(v.string()),
    sortOrder: v.number(),
  }),
  v.metadata({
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
  }),
)

export type FormattedApiStackRegionAnyOf = v.InferOutput<typeof FormattedApiStackRegionAnyOfSchema>

export const PdcPrivateConnectivityInfoAnyOfSchema = v.nullable(
  v.object({
    privateDNS: v.string(),
    serviceName: v.string(),
    regions: v.optional(v.array(v.string())),
    endpointName: v.optional(v.string()),
    serviceId: v.optional(v.string()),
    availabilityZones: v.optional(v.array(v.string())),
    availabilityZoneIds: v.optional(v.array(v.string())),
  }),
)

export type PdcPrivateConnectivityInfoAnyOf = v.InferOutput<
  typeof PdcPrivateConnectivityInfoAnyOfSchema
>

export const PdcPrivateConnectivityInfoAnyOf1Schema = v.nullable(
  v.object({
    serviceAttachment: v.string(),
    domainNames: v.array(v.string()),
    endpointName: v.string(),
  }),
)

export type PdcPrivateConnectivityInfoAnyOf1 = v.InferOutput<
  typeof PdcPrivateConnectivityInfoAnyOf1Schema
>

export const PdcPrivateConnectivityInfoAnyOf2Schema = v.nullable(
  v.object({ alias: v.string(), endpointName: v.optional(v.string()) }),
)

export type PdcPrivateConnectivityInfoAnyOf2 = v.InferOutput<
  typeof PdcPrivateConnectivityInfoAnyOf2Schema
>

export const ApiAnyOfSchema = v.object({
  privateDNS: v.string(),
  serviceName: v.string(),
  regions: v.optional(v.array(v.string())),
  endpointName: v.optional(v.string()),
  serviceId: v.optional(v.string()),
  availabilityZones: v.optional(v.array(v.string())),
  availabilityZoneIds: v.optional(v.array(v.string())),
})

export type ApiAnyOf = v.InferOutput<typeof ApiAnyOfSchema>

export const ApiAnyOf1Schema = v.object({
  serviceAttachment: v.string(),
  domainNames: v.array(v.string()),
  endpointName: v.string(),
})

export type ApiAnyOf1 = v.InferOutput<typeof ApiAnyOf1Schema>

export const ApiAnyOf2Schema = v.object({ alias: v.string(), endpointName: v.optional(v.string()) })

export type ApiAnyOf2 = v.InferOutput<typeof ApiAnyOf2Schema>

export const ApiSchema = v.union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Api = v.InferOutput<typeof ApiSchema>

export const GatewaySchema = v.union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Gateway = v.InferOutput<typeof GatewaySchema>

export const PdcPrivateConnectivityInfoAnyOf3Schema = v.nullable(
  v.object({ api: ApiSchema, gateway: GatewaySchema }),
)

export type PdcPrivateConnectivityInfoAnyOf3 = v.InferOutput<
  typeof PdcPrivateConnectivityInfoAnyOf3Schema
>

export const MimirSchema = v.union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Mimir = v.InferOutput<typeof MimirSchema>

export const GraphiteSchema = v.union([ApiAnyOfSchema, ApiAnyOf1Schema, ApiAnyOf2Schema])

export type Graphite = v.InferOutput<typeof GraphiteSchema>

export const OtlpSchema = v.union([
  PdcPrivateConnectivityInfoAnyOfSchema,
  PdcPrivateConnectivityInfoAnyOf1Schema,
  PdcPrivateConnectivityInfoAnyOf2Schema,
])

export type Otlp = v.InferOutput<typeof OtlpSchema>

export const PdcPrivateConnectivityInfoAnyOf4Schema = v.nullable(
  v.object({
    mimir: MimirSchema,
    graphite: v.optional(GraphiteSchema),
    otlp: v.optional(OtlpSchema),
  }),
)

export type PdcPrivateConnectivityInfoAnyOf4 = v.InferOutput<
  typeof PdcPrivateConnectivityInfoAnyOf4Schema
>

export const PdcPrivateConnectivityInfoSchema = v.union([
  PdcPrivateConnectivityInfoAnyOfSchema,
  PdcPrivateConnectivityInfoAnyOf1Schema,
  PdcPrivateConnectivityInfoAnyOf2Schema,
  PdcPrivateConnectivityInfoAnyOf3Schema,
  PdcPrivateConnectivityInfoAnyOf4Schema,
])

export type PdcPrivateConnectivityInfo = v.InferOutput<typeof PdcPrivateConnectivityInfoSchema>

export const OtlpPrivateConnectivityInfoSchema = v.union([
  PdcPrivateConnectivityInfoAnyOfSchema,
  PdcPrivateConnectivityInfoAnyOf1Schema,
  PdcPrivateConnectivityInfoAnyOf2Schema,
  PdcPrivateConnectivityInfoAnyOf3Schema,
  PdcPrivateConnectivityInfoAnyOf4Schema,
])

export type OtlpPrivateConnectivityInfo = v.InferOutput<typeof OtlpPrivateConnectivityInfoSchema>

export const FormattedApiStackRegionAnyOf1Schema = v.object({
  stackStateServiceUrl: v.string(),
  syntheticMonitoringApiUrl: v.string(),
  insightsApiUrl: v.string(),
  integrationsApiUrl: v.string(),
  hostedExportersApiUrl: v.string(),
  machineLearningApiUrl: v.string(),
  llmGatewayUrl: v.string(),
  assistantUrl: v.string(),
  sigilUrl: v.string(),
  agentO11YUrl: v.string(),
  workflowEngineUrl: v.string(),
  mobileGatewayUrl: v.string(),
  slackServiceUrl: v.string(),
  sensitiveDataUrl: v.string(),
  incidentApiUrl: v.string(),
  oncallApiUrl: v.string(),
  faroEndpointUrl: v.string(),
  pdcClusterSlug: v.string(),
  pdcHostname: v.string(),
  pdcPrivateConnectivityInfo: PdcPrivateConnectivityInfoSchema,
  otlpHttpUrl: v.nullable(v.string()),
  otlpPrivateConnectivityInfo: OtlpPrivateConnectivityInfoSchema,
  authApiUrl: v.string(),
  authApiTokenSet: v.boolean(),
  hgClusterId: v.number(),
  hgClusterSlug: v.string(),
  hgClusterName: v.string(),
  hgClusterUrl: v.string(),
  hmPromClusterId: v.number(),
  hmPromClusterSlug: v.string(),
  hmPromClusterName: v.string(),
  hmPromClusterUrl: v.string(),
  hmGraphiteClusterId: v.number(),
  hmGraphiteClusterSlug: v.string(),
  hmGraphiteClusterName: v.string(),
  hmGraphiteClusterUrl: v.string(),
  hlClusterId: v.number(),
  hlClusterSlug: v.string(),
  hlClusterName: v.string(),
  hlClusterUrl: v.string(),
  amClusterId: v.number(),
  amClusterSlug: v.string(),
  amClusterName: v.string(),
  amClusterUrl: v.string(),
  htClusterId: v.number(),
  htClusterSlug: v.string(),
  htClusterName: v.string(),
  htClusterUrl: v.string(),
  hpClusterId: v.number(),
  hpClusterSlug: v.string(),
  hpClusterName: v.string(),
  hpClusterUrl: v.string(),
  agmClusterId: v.number(),
  agmClusterSlug: v.string(),
  agmClusterName: v.string(),
  agmClusterUrl: v.string(),
  assertsGraphClusterId: v.number(),
  assertsGraphClusterSlug: v.string(),
  assertsGraphClusterName: v.string(),
  assertsGraphClusterApiUrl: v.optional(v.nullable(v.string())),
  providerRegion: v.string(),
  isStub: v.boolean(),
  geoLocation: v.optional(v.array(v.number())),
  countryCode: v.optional(v.string()),
  complete: v.boolean(),
  readyForStacks: v.boolean(),
  labels: v.optional(v.object({})),
  id: v.number(),
  status: v.string(),
  visibility: v.string(),
  slug: v.string(),
  name: v.string(),
  publicName: v.string(),
  description: v.string(),
  provider: v.picklist(['aws', 'azure', 'fedramp-palantir', 'gcp', 'metal']),
  createdAt: v.string(),
  updatedAt: v.nullable(v.string()),
  sortOrder: v.number(),
})

export type FormattedApiStackRegionAnyOf1 = v.InferOutput<
  typeof FormattedApiStackRegionAnyOf1Schema
>

export const FormattedApiStackRegionSchema = v.union([
  FormattedApiStackRegionAnyOfSchema,
  FormattedApiStackRegionAnyOf1Schema,
])

export type FormattedApiStackRegion = v.InferOutput<typeof FormattedApiStackRegionSchema>

export const FormattedOrgMembershipMarketplaceSubscriptionSchema = v.pipe(
  v.nullable(v.object({ provider: v.picklist(['aws', 'azure', 'gcp']), isLegacy: v.boolean() })),
  v.metadata({ examples: [{ isLegacy: true, provider: 'aws' }] }),
)

export type FormattedOrgMembershipMarketplaceSubscription = v.InferOutput<
  typeof FormattedOrgMembershipMarketplaceSubscriptionSchema
>

export const FormattedOrgMembershipGrafanaStaffAccessSchema = v.pipe(
  v.nullable(
    v.object({
      accessExpiresAt: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      ticketId: v.optional(v.nullable(v.string())),
      publicReason: v.optional(v.nullable(v.string())),
    }),
  ),
  v.metadata({
    examples: [
      {
        publicReason: 'publicReason',
        accessExpiresAt: '2000-01-23T04:56:07.000+00:00',
        ticketId: 'ticketId',
      },
    ],
  }),
)

export type FormattedOrgMembershipGrafanaStaffAccess = v.InferOutput<
  typeof FormattedOrgMembershipGrafanaStaffAccessSchema
>

export const FormattedOrgMembershipSchema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    orgId: v.pipe(v.number(), v.integer()),
    userId: v.pipe(v.number(), v.integer()),
    status: v.number(),
    createdAt: v.string(),
    updatedAt: v.nullable(v.string()),
    defaultOrg: v.number(),
    role: v.picklist(['Admin', 'Editor', 'None', 'SSO Access', 'Viewer']),
    privacy: v.number(),
    billing: v.number(),
    security: v.number(),
    createdBy: v.string(),
    updatedBy: v.string(),
    orgName: v.string(),
    orgSlug: v.string(),
    orgUrl: v.string(),
    grafanaCloud: v.union([
      v.literal(0),
      v.literal(1),
      v.literal(11),
      v.literal(2),
      v.literal(31),
      v.literal(4),
      v.literal(41),
      v.literal(6),
      v.literal(9),
    ]),
    resellerId: v.nullable(v.number()),
    contractTypeId: v.union([v.literal(0), v.literal(1), v.literal(2)]),
    allowGCloudTrial: FormattedApiOrgPublicAllowGCloudTrialSchema,
    hlUsage: v.number(),
    hmCurrentGraphiteUsage: v.number(),
    hmCurrentPrometheusUsage: v.number(),
    hgDatasourceCnts: v.string(),
    userFirstName: v.string(),
    userLastName: v.string(),
    userUsername: v.string(),
    userStatus: v.optional(v.picklist(['active', 'deleted', 'pending', 'unknown'])),
    userEmail: v.string(),
    userName: v.string(),
    subscriptions: SubscriptionsSchema,
    marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
    mfaEnabled: v.optional(v.boolean()),
    extraPermissions: v.optional(
      v.array(
        v.picklist([
          'accesspolicies:write',
          'orgs:read',
          'support-ticket-comments:write',
          'support-tickets:read',
          'support-tickets:write',
        ]),
      ),
    ),
    grafanaStaffAccess: v.optional(FormattedOrgMembershipGrafanaStaffAccessSchema),
  }),
  v.metadata({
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
  }),
)

export type FormattedOrgMembership = v.InferOutput<typeof FormattedOrgMembershipSchema>

export const MarketplaceLicenseRenewalResponseSchema = v.pipe(
  v.object({ token: v.string() }),
  v.metadata({ examples: [{ token: 'token' }] }),
)

export type MarketplaceLicenseRenewalResponse = v.InferOutput<
  typeof MarketplaceLicenseRenewalResponseSchema
>

export const ItemsInnerSchema = v.pipe(
  v.object({ month: v.number(), year: v.number() }),
  v.metadata({ examples: [{ month: 0.8008281904610115, year: 6.027456183070403 }] }),
)

export type ItemsInner = v.InferOutput<typeof ItemsInnerSchema>

export const OrgBilledUsageHistorySchema = v.pipe(
  v.object({
    $schema: v.optional(
      v.pipe(v.string(), v.description('A URL to the JSON Schema for this object.')),
    ),
    items: v.array(ItemsInnerSchema),
  }),
  v.metadata({
    examples: [
      {
        $schema: '$schema',
        items: [
          { month: 0.8008281904610115, year: 6.027456183070403 },
          { month: 0.8008281904610115, year: 6.027456183070403 },
        ],
      },
    ],
  }),
)

export type OrgBilledUsageHistory = v.InferOutput<typeof OrgBilledUsageHistorySchema>

export const ItemsInner1Schema = v.pipe(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    orgId: v.pipe(v.number(), v.integer()),
    userId: v.pipe(v.number(), v.integer()),
    status: v.number(),
    createdAt: v.string(),
    updatedAt: v.nullable(v.string()),
    defaultOrg: v.number(),
    role: v.picklist(['Admin', 'Editor', 'None', 'SSO Access', 'Viewer']),
    privacy: v.number(),
    billing: v.number(),
    security: v.number(),
    createdBy: v.string(),
    updatedBy: v.string(),
    orgName: v.string(),
    orgSlug: v.string(),
    orgUrl: v.string(),
    grafanaCloud: v.union([
      v.literal(0),
      v.literal(1),
      v.literal(11),
      v.literal(2),
      v.literal(31),
      v.literal(4),
      v.literal(41),
      v.literal(6),
      v.literal(9),
    ]),
    resellerId: v.nullable(v.number()),
    contractTypeId: v.union([v.literal(0), v.literal(1), v.literal(2)]),
    allowGCloudTrial: v.boolean(),
    hlUsage: v.number(),
    hmCurrentGraphiteUsage: v.number(),
    hmCurrentPrometheusUsage: v.number(),
    hgDatasourceCnts: v.string(),
    userFirstName: v.string(),
    userLastName: v.string(),
    userUsername: v.string(),
    userStatus: v.optional(v.picklist(['active', 'deleted', 'pending', 'unknown'])),
    userEmail: v.string(),
    userName: v.string(),
    subscriptions: SubscriptionsSchema,
    marketplaceSubscription: FormattedOrgMembershipMarketplaceSubscriptionSchema,
    mfaEnabled: v.optional(v.boolean()),
    extraPermissions: v.optional(
      v.array(
        v.picklist([
          'accesspolicies:write',
          'orgs:read',
          'support-ticket-comments:write',
          'support-tickets:read',
          'support-tickets:write',
        ]),
      ),
    ),
    grafanaStaffAccess: v.optional(FormattedOrgMembershipGrafanaStaffAccessSchema),
  }),
  v.metadata({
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
  }),
)

export type ItemsInner1 = v.InferOutput<typeof ItemsInner1Schema>

export const OrgMemberListResponseSchema = v.pipe(
  v.object({
    total: v.optional(v.number()),
    pages: v.optional(v.number()),
    page: v.optional(v.number()),
    perPage: v.optional(v.number()),
    totalCount: v.optional(v.number()),
    orderBy: v.optional(v.string()),
    direction: v.optional(v.string()),
    cursor: v.optional(v.number()),
    nextCursor: v.optional(v.number()),
    items: v.array(ItemsInner1Schema),
    links: v.array(LinksInnerSchema),
  }),
  v.metadata({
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
  }),
)

export type OrgMemberListResponse = v.InferOutput<typeof OrgMemberListResponseSchema>

export const StackRegionV1Schema = v.strictObject({
  description: v.nullable(v.string()),
  id: v.pipe(
    v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    v.description('id of the region'),
  ),
  name: v.string(),
  provider: v.string(),
  publicName: v.nullable(v.string()),
  slug: v.pipe(v.string(), v.description('slug of the region')),
  visibility: v.picklist(['public', 'private', 'customer-restricted']),
})

export type StackRegionV1 = v.InferOutput<typeof StackRegionV1Schema>

export const APIListResponseStackRegionV1Schema = v.strictObject({
  items: v.nullable(v.array(StackRegionV1Schema)),
})

export type APIListResponseStackRegionV1 = v.InferOutput<typeof APIListResponseStackRegionV1Schema>

export const BasicPrivateConnectivityInfoSchema = v.pipe(
  v.partial(
    v.strictObject({
      alias: v.string(),
      availabilityZoneIds: v.nullable(v.array(v.string())),
      availabilityZones: v.nullable(v.array(v.string())),
      domainNames: v.nullable(v.array(v.string())),
      endpointName: v.string(),
      privateDNS: v.string(),
      regions: v.nullable(v.array(v.string())),
      serviceAttachment: v.string(),
      serviceName: v.string(),
    }),
  ),
  v.metadata({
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
  }),
)

export type BasicPrivateConnectivityInfo = v.InferOutput<typeof BasicPrivateConnectivityInfoSchema>

export const CreateServiceAccountBodyIsDisabledSchema = v.pipe(
  v.union([v.boolean(), v.pipe(v.number(), v.integer()), v.string()]),
  v.description('whether the service account is disabled'),
)

export type CreateServiceAccountBodyIsDisabled = v.InferOutput<
  typeof CreateServiceAccountBodyIsDisabledSchema
>

export const CreateServiceAccountBodySchema = v.pipe(
  v.strictObject({
    isDisabled: v.optional(CreateServiceAccountBodyIsDisabledSchema),
    name: v.pipe(v.string(), v.description('service account name')),
    role: v.pipe(v.string(), v.description("the service account's role")),
  }),
  v.metadata({ examples: [{ role: 'role', name: 'name', isDisabled: true }] }),
)

export type CreateServiceAccountBody = v.InferOutput<typeof CreateServiceAccountBodySchema>

export const CreateServiceAccountTokenBodySchema = v.pipe(
  v.strictObject({
    name: v.pipe(v.string(), v.description('service account token name')),
    secondsToLive: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('seconds until expiry; omit for no expiry'),
      ),
    ),
  }),
  v.metadata({ examples: [{ name: 'name', secondsToLive: 0 }] }),
)

export type CreateServiceAccountTokenBody = v.InferOutput<
  typeof CreateServiceAccountTokenBodySchema
>

export const ErrorPayloadSchema = v.pipe(
  v.strictObject({
    code: v.string(),
    message: v.string(),
    requestId: v.string(),
    statusCode: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
  v.metadata({
    examples: [{ code: 'code', requestId: 'requestId', message: 'message', statusCode: 6 }],
  }),
)

export type ErrorPayload = v.InferOutput<typeof ErrorPayloadSchema>

export const StackConnectionAppPlatformV1Schema = v.pipe(
  v.strictObject({ caData: v.optional(v.string()), url: v.string() }),
  v.metadata({ examples: [{ url: 'url', caData: 'caData' }] }),
)

export type StackConnectionAppPlatformV1 = v.InferOutput<typeof StackConnectionAppPlatformV1Schema>

export const StackConnectionPdcV1Schema = v.pipe(
  v.strictObject({
    api: BasicPrivateConnectivityInfoSchema,
    gateway: BasicPrivateConnectivityInfoSchema,
  }),
  v.metadata({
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
  }),
)

export type StackConnectionPdcV1 = v.InferOutput<typeof StackConnectionPdcV1Schema>

export const InstanceConnectionTenantSchema = v.pipe(
  v.strictObject({
    allowlistUrl: v.optional(v.pipe(v.string(), v.description('Allowlist API endpoint'))),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('tenant id'),
    ),
    info: v.optional(BasicPrivateConnectivityInfoSchema),
    ipAllowListCNAME: v.pipe(v.nullable(v.string()), v.description('IP allow list CNAME')),
    type: v.pipe(v.string(), v.description('tenant type')),
  }),
  v.metadata({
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
  }),
)

export type InstanceConnectionTenant = v.InferOutput<typeof InstanceConnectionTenantSchema>

export const FormattedApiInstancePrivateConnectivityInfoSchema = v.pipe(
  v.strictObject({
    otlp: v.optional(BasicPrivateConnectivityInfoSchema),
    pdc: v.optional(StackConnectionPdcV1Schema),
    tenants: v.nullable(v.array(InstanceConnectionTenantSchema)),
  }),
  v.metadata({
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
  }),
)

export type FormattedApiInstancePrivateConnectivityInfo = v.InferOutput<
  typeof FormattedApiInstancePrivateConnectivityInfoSchema
>

export const FormattedApiInstanceConnectionsSchema = v.pipe(
  v.strictObject({
    appPlatform: v.optional(StackConnectionAppPlatformV1Schema),
    influxUrl: v.optional(v.string()),
    oncallApiUrl: v.optional(v.string()),
    otlpHttpUrl: v.nullable(v.string()),
    otlpMultiAZ: v.boolean(),
    privateConnectivityInfo: FormattedApiInstancePrivateConnectivityInfoSchema,
    syntheticMonitoringApiUrl: v.optional(v.string()),
  }),
  v.metadata({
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
  }),
)

export type FormattedApiInstanceConnections = v.InferOutput<
  typeof FormattedApiInstanceConnectionsSchema
>

export const InstanceUserSchema = v.pipe(
  v.strictObject({
    createdAt: v.pipe(v.string(), v.description('when the user was created')),
    email: v.pipe(v.string(), v.description('email of the user')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('id of the user'),
    ),
    isServiceAccount: v.pipe(v.boolean(), v.description('whether the user is a service account')),
    lastSeenAt: v.pipe(
      v.nullable(v.string()),
      v.description('when the user was last seen, null if never'),
    ),
    login: v.pipe(v.string(), v.description('login/username of the user')),
    name: v.pipe(v.string(), v.description('full name of the user')),
    role: v.pipe(v.string(), v.description('role of the user on the instance')),
    updatedAt: v.pipe(v.string(), v.description('when the user was last updated')),
  }),
  v.metadata({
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
  }),
)

export type InstanceUser = v.InferOutput<typeof InstanceUserSchema>

export const InstanceUsersResponseSchema = v.pipe(
  v.strictObject({
    items: v.pipe(v.nullable(v.array(InstanceUserSchema)), v.description("the instance's users")),
  }),
  v.metadata({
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
  }),
)

export type InstanceUsersResponse = v.InferOutput<typeof InstanceUsersResponseSchema>

export const NewApiKeyResultSchema = v.pipe(
  v.strictObject({
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('service account token id'),
    ),
    key: v.pipe(v.string(), v.description('the generated service account token secret')),
    name: v.pipe(v.string(), v.description('service account token name')),
  }),
  v.metadata({ examples: [{ name: 'name', id: 0, key: 'key' }] }),
)

export type NewApiKeyResult = v.InferOutput<typeof NewApiKeyResultSchema>

export const StackV1Schema = v.pipe(
  v.strictObject({
    deleteProtection: v.pipe(v.boolean(), v.description('protection active or not for the stack')),
    description: v.pipe(v.nullable(v.string()), v.description('description of the stack')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('id of the stack'),
    ),
    labels: v.pipe(v.record(v.string(), v.string()), v.description('labels to add to the stack')),
    name: v.pipe(v.string(), v.description('of the stack')),
    orgId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('id of the org'),
    ),
    orgSlug: v.pipe(v.string(), v.description('org owning the stack')),
    region: v.pipe(v.string(), v.description('region of the stack')),
    slug: v.pipe(v.string(), v.description('slug of the stack')),
    url: v.pipe(v.string(), v.description('url for the stack')),
  }),
  v.metadata({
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
  }),
)

export type StackV1 = v.InferOutput<typeof StackV1Schema>

export const PaginatedResponseStackV1Schema = v.pipe(
  v.strictObject({
    items: v.pipe(
      v.nullable(v.array(StackV1Schema)),
      v.description('items requested for the current page'),
    ),
    page: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('index of the current page (starting on 1)'),
    ),
    pageSize: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('applied page size'),
    ),
    pages: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('number of pages'),
    ),
    total: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('total of amount of items matching the request'),
    ),
  }),
  v.metadata({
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
  }),
)

export type PaginatedResponseStackV1 = v.InferOutput<typeof PaginatedResponseStackV1Schema>

export const ServiceAccountDTOSchema = v.pipe(
  v.strictObject({
    accessControl: v.optional(
      v.pipe(
        v.record(v.string(), v.boolean()),
        v.description('resolved access control permissions'),
      ),
    ),
    avatarUrl: v.pipe(v.string(), v.description("the service account's avatar url")),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('service account id'),
    ),
    isDisabled: v.pipe(v.boolean(), v.description('whether the service account is disabled')),
    isExternal: v.optional(
      v.pipe(v.boolean(), v.description('whether the service account is externally managed')),
    ),
    login: v.pipe(v.string(), v.description('service account login')),
    name: v.pipe(v.string(), v.description('service account name')),
    orgId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('grafana org id the service account belongs to'),
    ),
    role: v.pipe(v.string(), v.description("the service account's role")),
    tokens: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('number of tokens on the service account'),
    ),
    uid: v.optional(v.pipe(v.string(), v.description('service account uid'))),
  }),
  v.metadata({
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
  }),
)

export type ServiceAccountDTO = v.InferOutput<typeof ServiceAccountDTOSchema>

export const ServiceAccountProfileDTOSchema = v.pipe(
  v.strictObject({
    accessControl: v.optional(
      v.pipe(
        v.record(v.string(), v.boolean()),
        v.description('resolved access control permissions'),
      ),
    ),
    avatarUrl: v.pipe(v.string(), v.description("the service account's avatar url")),
    createdAt: v.pipe(v.string(), v.description('when the service account was created (RFC3339)')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('service account id'),
    ),
    isDisabled: v.pipe(v.boolean(), v.description('whether the service account is disabled')),
    isExternal: v.optional(
      v.pipe(v.boolean(), v.description('whether the service account is externally managed')),
    ),
    login: v.pipe(v.string(), v.description('service account login')),
    name: v.pipe(v.string(), v.description('service account name')),
    orgId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('grafana org id the service account belongs to'),
    ),
    requiredBy: v.optional(
      v.pipe(v.string(), v.description('the external service requiring this service account')),
    ),
    role: v.pipe(v.string(), v.description("the service account's role")),
    teams: v.pipe(
      v.nullable(v.array(v.string())),
      v.description('names of the teams the service account belongs to'),
    ),
    tokens: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('number of tokens on the service account'),
      ),
    ),
    uid: v.optional(v.pipe(v.string(), v.description('service account uid'))),
    updatedAt: v.pipe(
      v.string(),
      v.description('when the service account was last updated (RFC3339)'),
    ),
  }),
  v.metadata({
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
  }),
)

export type ServiceAccountProfileDTO = v.InferOutput<typeof ServiceAccountProfileDTOSchema>

export const ServiceAccountSearchResponseSchema = v.pipe(
  v.strictObject({
    page: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('the current page number'),
    ),
    perPage: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('the number of service accounts per page'),
    ),
    serviceAccounts: v.pipe(
      v.array(ServiceAccountDTOSchema),
      v.description('service accounts on this page'),
    ),
    totalCount: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('total number of service accounts matching the query'),
    ),
  }),
  v.metadata({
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
  }),
)

export type ServiceAccountSearchResponse = v.InferOutput<typeof ServiceAccountSearchResponseSchema>

export const StackCheckReadinessV1Schema = v.pipe(
  v.strictObject({
    ready: v.pipe(
      v.boolean(),
      v.description('true if the stack can be used already, false otherwise'),
    ),
  }),
  v.metadata({ examples: [{ ready: true }] }),
)

export type StackCheckReadinessV1 = v.InferOutput<typeof StackCheckReadinessV1Schema>

export const StackCheckRequestV1Schema = v.pipe(
  v.strictObject({
    org: v.optional(v.pipe(v.string(), v.description('org owning the stack'))),
    url: v.pipe(v.string(), v.description('url for the stack')),
  }),
  v.metadata({ examples: [{ org: 'org', url: 'url' }] }),
)

export type StackCheckRequestV1 = v.InferOutput<typeof StackCheckRequestV1Schema>

export const StackCheckV1Schema = v.pipe(
  v.strictObject({
    slug: v.pipe(v.string(), v.description('slug of the stack')),
    url: v.pipe(v.string(), v.description('url for the stack')),
  }),
  v.metadata({ examples: [{ slug: 'slug', url: 'url' }] }),
)

export type StackCheckV1 = v.InferOutput<typeof StackCheckV1Schema>

export const StackConnectionOtlpV1Schema = v.pipe(
  v.strictObject({
    multiAZ: v.pipe(v.boolean(), v.description('whether OTLP is multi-AZ')),
    privateConnectivityInfo: v.optional(BasicPrivateConnectivityInfoSchema),
    url: v.optional(v.pipe(v.string(), v.description('OTLP HTTP endpoint URL'))),
  }),
  v.metadata({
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
  }),
)

export type StackConnectionOtlpV1 = v.InferOutput<typeof StackConnectionOtlpV1Schema>

export const StackConnectionServicesV1Schema = v.pipe(
  v.partial(
    v.strictObject({
      influxUrl: v.string(),
      oncallApiUrl: v.string(),
      syntheticMonitoringApiUrl: v.string(),
    }),
  ),
  v.metadata({
    examples: [
      {
        influxUrl: 'influxUrl',
        oncallApiUrl: 'oncallApiUrl',
        syntheticMonitoringApiUrl: 'syntheticMonitoringApiUrl',
      },
    ],
  }),
)

export type StackConnectionServicesV1 = v.InferOutput<typeof StackConnectionServicesV1Schema>

export const StackConnectionTenantV1Schema = v.pipe(
  v.strictObject({
    allowlistUrl: v.optional(v.pipe(v.string(), v.description('Allowlist API endpoint'))),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('tenant id'),
    ),
    privateConnectivityInfo: v.optional(BasicPrivateConnectivityInfoSchema),
    type: v.pipe(v.string(), v.description('tenant type')),
    url: v.optional(v.pipe(v.string(), v.description('URL for the tenant'))),
  }),
  v.metadata({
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
  }),
)

export type StackConnectionTenantV1 = v.InferOutput<typeof StackConnectionTenantV1Schema>

export const StackConnectionsV1Schema = v.pipe(
  v.strictObject({
    appPlatform: v.optional(StackConnectionAppPlatformV1Schema),
    otlp: v.optional(StackConnectionOtlpV1Schema),
    pdc: v.optional(StackConnectionPdcV1Schema),
    services: v.optional(StackConnectionServicesV1Schema),
    tenants: v.nullable(v.array(StackConnectionTenantV1Schema)),
  }),
  v.metadata({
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
  }),
)

export type StackConnectionsV1 = v.InferOutput<typeof StackConnectionsV1Schema>

export const StackCreateRequestV1Schema = v.pipe(
  v.strictObject({
    deleteProtection: v.pipe(
      v.optional(v.nullable(v.boolean()), true),
      v.description('protection active or not for the stack'),
    ),
    description: v.optional(
      v.pipe(v.nullable(v.string()), v.description('description of the stack')),
    ),
    labels: v.optional(
      v.pipe(v.record(v.string(), v.string()), v.description('labels to add to the stack')),
    ),
    name: v.pipe(v.string(), v.description('of the stack')),
    org: v.pipe(v.string(), v.description('org owning the stack')),
    plugins: v.optional(
      v.pipe(v.nullable(v.array(v.string())), v.description('plugins to install to the stack')),
    ),
    region: v.pipe(v.string(), v.description('region of the stack')),
    slug: v.pipe(v.string(), v.description('slug of the stack')),
    stackType: v.pipe(v.optional(v.string(), 'cloud'), v.description('type of the stack')),
    url: v.optional(v.pipe(v.nullable(v.string()), v.description('url for the stack'))),
  }),
  v.metadata({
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
  }),
)

export type StackCreateRequestV1 = v.InferOutput<typeof StackCreateRequestV1Schema>

export const StackUpdateRequestV1Schema = v.pipe(
  v.partial(
    v.strictObject({
      deleteProtection: v.pipe(
        v.nullable(v.boolean()),
        v.description('protection active or not for the stack'),
      ),
      description: v.pipe(v.nullable(v.string()), v.description('description of the stack')),
      labels: v.pipe(v.record(v.string(), v.string()), v.description('labels to add to the stack')),
      name: v.pipe(v.nullable(v.string()), v.description('of the stack')),
      slug: v.pipe(v.nullable(v.string()), v.description('slug of the stack')),
      url: v.pipe(v.nullable(v.string()), v.description('url for the stack')),
    }),
  ),
  v.metadata({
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
  }),
)

export type StackUpdateRequestV1 = v.InferOutput<typeof StackUpdateRequestV1Schema>

export const TokenDTOSchema = v.pipe(
  v.strictObject({
    created: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('when the token was created (RFC3339)'),
    ),
    expiration: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('when the token expires (RFC3339)'),
    ),
    hasExpired: v.pipe(v.boolean(), v.description('whether the token has expired')),
    id: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('service account token id'),
    ),
    isRevoked: v.pipe(v.nullable(v.boolean()), v.description('whether the token has been revoked')),
    lastUsedAt: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.description('when the token was last used (RFC3339)'),
    ),
    name: v.pipe(v.string(), v.description('service account token name')),
    secondsUntilExpiration: v.pipe(
      v.nullable(v.number()),
      v.description('seconds until the token expires'),
    ),
  }),
  v.metadata({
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
  }),
)

export type TokenDTO = v.InferOutput<typeof TokenDTOSchema>

export const FormattedApiApiKeyIdSchema = v.union([v.string(), v.number()])

export type FormattedApiApiKeyId = v.InferOutput<typeof FormattedApiApiKeyIdSchema>

export const FormattedApiApiKeySchema = v.partial(v.object({ id: FormattedApiApiKeyIdSchema }))

export type FormattedApiApiKey = v.InferOutput<typeof FormattedApiApiKeySchema>

export const FormattedApiApiKeyListResponseItemsInnerSchema = v.partial(
  v.object({ id: FormattedApiApiKeyIdSchema }),
)

export type FormattedApiApiKeyListResponseItemsInner = v.InferOutput<
  typeof FormattedApiApiKeyListResponseItemsInnerSchema
>

export const FormattedApiApiKeyListResponseSchema = v.partial(
  v.object({ items: v.array(FormattedApiApiKeyListResponseItemsInnerSchema) }),
)

export type FormattedApiApiKeyListResponse = v.InferOutput<
  typeof FormattedApiApiKeyListResponseSchema
>

export const GetInstances200ResponseSchema = v.pipe(
  v.object({
    items: v.array(FormattedApiInstanceSchema),
    orderBy: v.string(),
    direction: v.picklist(['asc', 'desc']),
    total: v.number(),
    pages: v.number(),
    pageSize: v.number(),
    page: v.number(),
  }),
  v.metadata({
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
  }),
)

export type GetInstances200Response = v.InferOutput<typeof GetInstances200ResponseSchema>

export const PostInstancesRequestSchema = v.object({
  adminUserInstance: v.optional(v.boolean()),
  agmCluster: v.optional(v.string()),
  alerts: v.optional(v.boolean()),
  amCluster: v.optional(v.string()),
  cluster: v.optional(v.string()),
  deleteProtection: v.optional(v.boolean(), false),
  description: v.optional(v.string()),
  eventsCluster: v.optional(v.string()),
  grafanaSqlCluster: v.optional(v.string()),
  graphite: v.optional(v.boolean()),
  hlCluster: v.optional(v.string()),
  hmGraphiteCluster: v.optional(v.string()),
  hmPromCluster: v.optional(v.string()),
  hosted: v.optional(v.boolean()),
  hpCluster: v.optional(v.string()),
  htCluster: v.optional(v.string()),
  issueLink: v.optional(v.string()),
  k6OrgId: v.optional(v.pipe(v.number(), v.integer())),
  labels: v.optional(v.record(v.string(), v.string())),
  logs: v.optional(v.boolean()),
  name: v.string(),
  org: v.optional(v.string()),
  plan: v.optional(
    v.picklist([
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
  plugins: v.optional(v.array(v.string())),
  prometheus: v.optional(v.boolean()),
  publicInstance: v.optional(v.boolean()),
  reasonType: v.optional(
    v.picklist([
      'bug',
      'securityVulnerability',
      'customerUpgradeShy',
      'customerBreaksUseCase',
      'customerRequest',
      'other',
    ]),
  ),
  region: v.optional(v.string()),
  slug: v.optional(v.string()),
  stackType: v.optional(v.string(), 'cloud'),
  url: v.optional(v.string()),
  usernameOrEmail: v.optional(v.string()),
  version: v.optional(v.string()),
  waitForReadiness: v.optional(v.boolean(), true),
})

export type PostInstancesRequest = v.InferOutput<typeof PostInstancesRequestSchema>

export const PostInstanceRequestSchema = v.object({
  alerts: v.optional(v.boolean()),
  deleteProtection: v.optional(v.boolean()),
  description: v.optional(v.string()),
  graphite: v.optional(v.boolean()),
  issueLink: v.optional(v.string()),
  k6OrgId: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
  labels: v.optional(v.record(v.string(), v.string())),
  logs: v.optional(v.boolean()),
  name: v.optional(v.string()),
  plan: v.optional(
    v.picklist([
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
  prometheus: v.optional(v.boolean()),
  reasonType: v.optional(
    v.picklist([
      'bug',
      'securityVulnerability',
      'customerUpgradeShy',
      'customerBreaksUseCase',
      'customerRequest',
      'other',
    ]),
  ),
  slug: v.optional(v.string()),
  url: v.optional(v.string()),
  version: v.optional(v.string()),
  waitForReadiness: v.optional(v.boolean(), true),
})

export type PostInstanceRequest = v.InferOutput<typeof PostInstanceRequestSchema>

export const GetInstancePlugins200ResponseSchema = v.pipe(
  v.object({
    items: v.array(FormattedApiInstancePluginSchema),
    orderBy: v.string(),
    direction: v.picklist(['asc', 'desc']),
    total: v.number(),
    pages: v.number(),
    pageSize: v.number(),
    page: v.number(),
  }),
  v.metadata({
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
  }),
)

export type GetInstancePlugins200Response = v.InferOutput<
  typeof GetInstancePlugins200ResponseSchema
>

export const PostInstancePluginsRequestSchema = v.object({
  noRestart: v.optional(v.boolean()),
  plugin: v.string(),
  version: v.optional(v.string()),
})

export type PostInstancePluginsRequest = v.InferOutput<typeof PostInstancePluginsRequestSchema>

export const PostInstancePluginRequestSchema = v.partial(
  v.object({ noRestart: v.boolean(), version: v.string() }),
)

export type PostInstancePluginRequest = v.InferOutput<typeof PostInstancePluginRequestSchema>

export const GetOrgStackRegions200ResponseSchema = v.pipe(
  v.object({
    items: v.array(FormattedApiOrgStackRegionSchema),
    orderBy: v.string(),
    direction: v.picklist(['asc', 'desc']),
    total: v.number(),
    pages: v.number(),
    pageSize: v.number(),
    page: v.number(),
  }),
  v.metadata({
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
  }),
)

export type GetOrgStackRegions200Response = v.InferOutput<
  typeof GetOrgStackRegions200ResponseSchema
>

export const GetOrgBilledUsage200ResponseSchema = v.pipe(
  v.object({
    items: v.array(BilledUsageSchema),
    orderBy: v.string(),
    direction: v.picklist(['asc', 'desc']),
    total: v.number(),
    pages: v.number(),
    pageSize: v.number(),
    page: v.number(),
  }),
  v.metadata({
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
  }),
)

export type GetOrgBilledUsage200Response = v.InferOutput<typeof GetOrgBilledUsage200ResponseSchema>

export const PostOrgMembersRequestSchema = v.object({
  billing: v.optional(v.pipe(v.number(), v.integer())),
  privacy: v.optional(v.string()),
  role: v.optional(v.string()),
  security: v.optional(v.pipe(v.number(), v.integer())),
  username: v.string(),
})

export type PostOrgMembersRequest = v.InferOutput<typeof PostOrgMembersRequestSchema>

export const PostOrgMemberRequestSchema = v.partial(
  v.object({
    billing: v.pipe(v.number(), v.integer()),
    defaultOrg: v.string(),
    privacy: v.string(),
    role: v.string(),
    security: v.pipe(v.number(), v.integer()),
  }),
)

export type PostOrgMemberRequest = v.InferOutput<typeof PostOrgMemberRequestSchema>

export const UpdateOrgSettingsRequestSchema = v.partial(
  v.object({
    aiDataSharingOptOut: v.nullable(v.boolean()),
    allowedInviteDomains: v.nullable(v.string()),
    disableTokenExpirationEmails: v.nullable(v.boolean()),
    maxTokenExpirationDays: v.nullable(v.pipe(v.number(), v.integer())),
    mfaAdminRecoveryOnly: v.nullable(v.boolean()),
    mfaRequired: v.nullable(v.boolean()),
  }),
)

export type UpdateOrgSettingsRequest = v.InferOutput<typeof UpdateOrgSettingsRequestSchema>

export const RenewMarketplaceLicenseRequestSchema = v.object({
  token: v.pipe(v.string(), v.maxCodePoints(16384)),
})

export type RenewMarketplaceLicenseRequest = v.InferOutput<
  typeof RenewMarketplaceLicenseRequestSchema
>

export const GetStackRegions200ResponseSchema = v.pipe(
  v.object({
    items: v.array(FormattedApiStackRegionSchema),
    orderBy: v.string(),
    direction: v.picklist(['asc', 'desc']),
    total: v.number(),
    pages: v.number(),
    pageSize: v.number(),
    page: v.number(),
  }),
  v.metadata({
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
  }),
)

export type GetStackRegions200Response = v.InferOutput<typeof GetStackRegions200ResponseSchema>

export const GetAccessPolicies200ResponseSchema = v.pipe(
  v.partial(v.object({ items: v.array(AuthAccessPolicySchema) })),
  v.metadata({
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
  }),
)

export type GetAccessPolicies200Response = v.InferOutput<typeof GetAccessPolicies200ResponseSchema>

export const PostAccessPoliciesRequestAttributesLokiQueryPolicySchema = v.partial(
  v.object({
    maxEntriesLimitPerQuery: v.nullable(v.pipe(v.number(), v.integer())),
    maxQueryBytesRead: v.nullable(v.string()),
    maxQueryInterval: v.nullable(v.string()),
    maxQueryLength: v.nullable(v.string()),
    maxQueryLookback: v.nullable(v.string()),
    maxQueryTime: v.nullable(v.string()),
    minimumLabelsNumber: v.nullable(v.pipe(v.number(), v.integer())),
    requiredLabels: v.nullable(v.array(v.string())),
  }),
)

export type PostAccessPoliciesRequestAttributesLokiQueryPolicy = v.InferOutput<
  typeof PostAccessPoliciesRequestAttributesLokiQueryPolicySchema
>

export const PostAccessPoliciesRequestAttributesPdcConfigurationSchema = v.partial(
  v.object({ limitedHosts: v.nullable(v.array(v.string())) }),
)

export type PostAccessPoliciesRequestAttributesPdcConfiguration = v.InferOutput<
  typeof PostAccessPoliciesRequestAttributesPdcConfigurationSchema
>

export const PostAccessPoliciesRequestAttributesSchema = v.nullable(
  v.partial(
    v.object({
      lokiQueryPolicy: PostAccessPoliciesRequestAttributesLokiQueryPolicySchema,
      pdcConfiguration: PostAccessPoliciesRequestAttributesPdcConfigurationSchema,
    }),
  ),
)

export type PostAccessPoliciesRequestAttributes = v.InferOutput<
  typeof PostAccessPoliciesRequestAttributesSchema
>

export const PostAccessPoliciesRequestConditionsSchema = v.nullable(
  v.partial(v.object({ allowedSubnets: v.nullable(v.array(v.string())) })),
)

export type PostAccessPoliciesRequestConditions = v.InferOutput<
  typeof PostAccessPoliciesRequestConditionsSchema
>

export const PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema = v.object({
  selector: v.string(),
})

export type PostAccessPoliciesRequestRealmsInnerLabelPoliciesInner = v.InferOutput<
  typeof PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema
>

export const PostAccessPoliciesRequestRealmsInnerSchema = v.object({
  identifier: v.string(),
  labelPolicies: v.optional(v.array(PostAccessPoliciesRequestRealmsInnerLabelPoliciesInnerSchema)),
  type: v.picklist(['stack', 'org']),
})

export type PostAccessPoliciesRequestRealmsInner = v.InferOutput<
  typeof PostAccessPoliciesRequestRealmsInnerSchema
>

export const PostAccessPoliciesRequestSchema = v.object({
  attributes: v.optional(PostAccessPoliciesRequestAttributesSchema),
  conditions: v.optional(PostAccessPoliciesRequestConditionsSchema),
  displayName: v.optional(v.string()),
  name: v.string(),
  realms: v.array(PostAccessPoliciesRequestRealmsInnerSchema),
  scopes: v.array(v.string()),
})

export type PostAccessPoliciesRequest = v.InferOutput<typeof PostAccessPoliciesRequestSchema>

export const PostAccessPolicyRequestSchema = v.partial(
  v.object({
    attributes: PostAccessPoliciesRequestAttributesSchema,
    conditions: PostAccessPoliciesRequestConditionsSchema,
    displayName: v.string(),
    realms: v.array(PostAccessPoliciesRequestRealmsInnerSchema),
    scopes: v.array(v.string()),
    status: v.string(),
  }),
)

export type PostAccessPolicyRequest = v.InferOutput<typeof PostAccessPolicyRequestSchema>

export const PostTokensRequestSchema = v.object({
  accessPolicyId: v.string(),
  displayName: v.optional(v.string()),
  expiresAt: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  name: v.string(),
})

export type PostTokensRequest = v.InferOutput<typeof PostTokensRequestSchema>

export const PostTokenRequestSchema = v.partial(
  v.object({
    displayName: v.string(),
    expiresAt: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
)

export type PostTokenRequest = v.InferOutput<typeof PostTokenRequestSchema>

export const BearerAuthSecurityScheme = { scheme: 'bearer', type: 'http' }

export const getInstancesHandler = defineHandler({
  query: v.partial(
    v.object({
      cluster: v.string(),
      clusterIdIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      cursor: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      direction: v.picklist(['asc', 'desc']),
      hosted: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      id: v.string(),
      idIn: v.string(),
      idMin: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      includeLabels: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includePromCurrentActiveSeries: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      labels: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      name: v.string(),
      nameIn: v.string(),
      orderBy: v.picklist([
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
      orgId: v.string(),
      orgIdIn: v.string(),
      orgSlug: v.string(),
      orgSlugIn: v.string(),
      page: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      plan: v.string(),
      planIn: v.string(),
      planNot: v.string(),
      region: v.string(),
      regionIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      slug: v.string(),
      slugIn: v.string(),
      status: v.string(),
      updatedOrCreatedAtMin: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      url: v.string(),
      version: v.string(),
      versionIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      versionNot: v.string(),
      versionNotIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GetInstances200ResponseSchema,
})

export const postInstancesHandler = defineHandler({
  header: v.object({ 'x-request-id': v.string() }),
  json: PostInstancesRequestSchema,
  response: FormattedApiInstanceSchema,
})

export const getInstancesInstanceIdHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  query: v.partial(
    v.object({
      config: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: FormattedApiInstanceSchema,
})

export const postInstancesInstanceIdHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  header: v.object({ 'x-request-id': v.string() }),
  json: PostInstanceRequestSchema,
  response: FormattedApiInstanceSchema,
})

export const deleteInstancesInstanceIdHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  header: v.object({ 'x-request-id': v.string() }),
  response: FormattedApiInstanceSchema,
})

export const getInstancesInstanceIdPluginsHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  query: v.partial(
    v.object({
      direction: v.picklist(['asc', 'desc']),
      orderBy: v.picklist(['instanceId', 'pluginId', 'pluginSlug', 'pluginName']),
    }),
  ),
  response: GetInstancePlugins200ResponseSchema,
})

export const postInstancesInstanceIdPluginsHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  header: v.object({ 'x-request-id': v.string() }),
  json: PostInstancePluginsRequestSchema,
  response: FormattedApiInstancePluginSchema,
})

export const getInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: v.object({ instanceId: v.string(), pluginSlugOrId: v.string() }),
  response: FormattedApiInstancePluginSchema,
})

export const postInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: v.object({ instanceId: v.string(), pluginSlugOrId: v.string() }),
  header: v.object({ 'x-request-id': v.string() }),
  json: PostInstancePluginRequestSchema,
  response: FormattedApiInstancePluginSchema,
})

export const deleteInstancesInstanceIdPluginsPluginSlugOrIdHandler = defineHandler({
  param: v.object({ instanceId: v.string(), pluginSlugOrId: v.string() }),
  query: v.partial(
    v.object({
      noRestart: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  header: v.object({ 'x-request-id': v.string() }),
  response: FormattedApiInstancePluginSchema,
})

export const getInstancesInstanceIdReadinessHandler = defineHandler({
  param: v.object({ instanceId: v.string() }),
  response: FormattedApiInstanceReadinessSchema,
})

export const getInstancesInstanceIdConnectionsHandler = defineHandler({
  param: v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
  response: FormattedApiInstanceConnectionsSchema,
})

export const postInstancesInstanceIdApiServiceaccountsHandler = defineHandler({
  param: v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
  json: CreateServiceAccountBodySchema,
  response: ServiceAccountDTOSchema,
})

export const getInstancesInstanceIdApiServiceaccountsSearchHandler = defineHandler({
  param: v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
  query: v.partial(
    v.object({
      perpage: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('number of service accounts per page'),
      ),
      page: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('page number to return'),
      ),
      query: v.pipe(v.string(), v.description('filter by service account name or login')),
    }),
  ),
  response: ServiceAccountSearchResponseSchema,
})

export const getInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler = defineHandler({
  param: v.object({
    instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
    serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
  }),
  response: ServiceAccountProfileDTOSchema,
})

export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdHandler = defineHandler({
  param: v.object({
    instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
    serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
  }),
  header: v.partial(v.object({ 'x-request-id': v.string() })),
})

export const getInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler = defineHandler({
  param: v.object({
    instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
    serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
  }),
  response: v.array(TokenDTOSchema),
})

export const postInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensHandler = defineHandler(
  {
    param: v.object({
      instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
      serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
    }),
    header: v.partial(v.object({ 'x-request-id': v.string() })),
    json: CreateServiceAccountTokenBodySchema,
    response: NewApiKeyResultSchema,
  },
)

export const deleteInstancesInstanceIdApiServiceaccountsServiceAccountIdTokensTokenIdHandler =
  defineHandler({
    param: v.object({
      instanceId: v.pipe(v.string(), v.description('id or slug of the instance')),
      serviceAccountId: v.pipe(v.string(), v.description('id of the service account')),
      tokenId: v.pipe(v.string(), v.description('id of the service account token')),
    }),
    header: v.partial(v.object({ 'x-request-id': v.string() })),
  })

export const getInstancesInstanceIdUsersHandler = defineHandler({
  param: v.object({ instanceId: v.pipe(v.string(), v.description('id or slug of the instance')) }),
  query: v.partial(
    v.object({
      active: v.pipe(
        v.string(),
        v.description('only return users seen in the last month, ignored when activeSince is set'),
      ),
      activeSince: v.pipe(v.string(), v.description('only return users seen since this timestamp')),
      includeInternal: v.pipe(v.string(), v.description('include Grafana Labs internal users')),
    }),
  ),
  response: InstanceUsersResponseSchema,
})

export const getOrgStackRegionsHandler = defineHandler({
  query: v.partial(
    v.object({
      orgId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      regionSlugOrId: v.string(),
    }),
  ),
  response: GetOrgStackRegions200ResponseSchema,
})

export const getOrgsOrgSlugOrIdBilledUsageHandler = defineHandler({
  param: v.object({ orgSlugOrId: v.string() }),
  query: v.object({
    month: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    year: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    format: v.optional(v.literal('csv')),
  }),
  response: GetOrgBilledUsage200ResponseSchema,
})

export const getOrgsOrgSlugOrIdBilledUsageHistoryHandler = defineHandler({
  param: v.object({ orgSlugOrId: v.string() }),
  response: OrgBilledUsageHistorySchema,
})

export const getOrgsOrgSlugInstancesHandler = defineHandler({
  param: v.object({ orgSlug: v.string() }),
  query: v.partial(
    v.object({
      cluster: v.string(),
      direction: v.picklist(['asc', 'desc']),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      idIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      name: v.string(),
      nameIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      orderBy: v.picklist([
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
      plan: v.picklist([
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
      planIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.picklist([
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
      planNot: v.string(),
      slug: v.string(),
      slugIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      url: v.string(),
      urlIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GetInstances200ResponseSchema,
})

export const getOrgsSlugOrIdHandler = defineHandler({
  param: v.object({ slugOrId: v.string() }),
  response: FormattedApiOrgPublicSchema,
})

export const getOrgsSlugOrIdCheckVisibilityHandler = defineHandler({
  param: v.object({ slugOrId: v.string() }),
})

export const getOrgsSlugOrIdMembersHandler = defineHandler({
  param: v.object({ slugOrId: v.string() }),
  query: v.partial(
    v.object({
      billing: v.string(),
      direction: v.string(),
      orderBy: v.string(),
      privacy: v.string(),
      privacyIn: v.string(),
    }),
  ),
  response: OrgMemberListResponseSchema,
})

export const postOrgsSlugOrIdMembersHandler = defineHandler({
  param: v.object({ slugOrId: v.string() }),
  header: v.object({ 'x-request-id': v.string() }),
  json: PostOrgMembersRequestSchema,
  response: FormattedOrgMembershipSchema,
})

export const getOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: v.object({ slugOrId: v.string(), usernameOrId: v.string() }),
  response: FormattedOrgMembershipSchema,
})

export const postOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: v.object({ slugOrId: v.string(), usernameOrId: v.string() }),
  header: v.object({ 'x-request-id': v.string() }),
  json: PostOrgMemberRequestSchema,
  response: FormattedOrgMembershipSchema,
})

export const deleteOrgsSlugOrIdMembersUsernameOrIdHandler = defineHandler({
  param: v.object({ slugOrId: v.string(), usernameOrId: v.string() }),
  header: v.object({ 'x-request-id': v.string() }),
})

export const getOrgsSlugOrIdSettingsHandler = defineHandler({
  param: v.object({ slugOrId: v.string() }),
  response: FormattedApiOrgSettingsSchema,
})

export const postOrgsSlugOrIdSettingsHandler = defineHandler({
  param: v.object({ slugOrId: v.string() }),
  header: v.object({ 'x-request-id': v.string() }),
  json: UpdateOrgSettingsRequestSchema,
  response: FormattedApiOrgSettingsSchema,
})

export const postPluginsMarketplaceLicensesRenewHandler = defineHandler({
  header: v.object({ 'x-request-id': v.string() }),
  json: RenewMarketplaceLicenseRequestSchema,
  response: MarketplaceLicenseRenewalResponseSchema,
})

export const getPluginsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  query: v.partial(v.object({ version: v.string() })),
  response: FormattedApiPluginSchema,
})

export const getStackRegionsHandler = defineHandler({
  query: v.partial(
    v.object({
      countryCode: v.string(),
      direction: v.picklist(['asc', 'desc']),
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      idIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      ),
      labels: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
      orderBy: v.picklist(['id', 'createdAt', 'updatedAt', 'sortOrder']),
      orgId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      provider: v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
      providerRegion: v.string(),
      slug: v.string(),
      slugIn: v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    }),
  ),
  response: GetStackRegions200ResponseSchema,
})

export const getStackRegionsClosestHandler = defineHandler({
  query: v.partial(
    v.object({
      orgId: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      provider: v.picklist(['aws', 'gcp', 'azure', 'fedramp-palantir', 'metal']),
    }),
  ),
  response: FormattedApiStackRegionSchema,
})

export const getV1AccesspoliciesHandler = defineHandler({
  query: v.object({
    region: v.string(),
    name: v.optional(v.string()),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageCursor: v.optional(v.string()),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    realmIdentifier: v.optional(v.string()),
    realmType: v.optional(v.string()),
    status: v.optional(v.string()),
  }),
  response: GetAccessPolicies200ResponseSchema,
})

export const postV1AccesspoliciesHandler = defineHandler({
  query: v.object({
    region: v.string(),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'x-request-id': v.string() }),
  json: PostAccessPoliciesRequestSchema,
  response: AuthAccessPolicySchema,
})

export const getV1AccesspoliciesConfigHandler = defineHandler({
  query: v.object({
    region: v.string(),
    includeOrgMetadata: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: AccessPoliciesConfigSchema,
})

export const getV1AccesspoliciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    region: v.string(),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: AuthAccessPolicySchema,
})

export const postV1AccesspoliciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    region: v.string(),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'x-request-id': v.string() }),
  json: PostAccessPolicyRequestSchema,
  response: AuthAccessPolicySchema,
})

export const deleteV1AccesspoliciesIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    region: v.string(),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'x-request-id': v.string() }),
})

export const getV1TokensHandler = defineHandler({
  query: v.object({
    region: v.string(),
    accessPolicyId: v.optional(v.string()),
    accessPolicyIds: v.optional(v.string()),
    accessPolicyName: v.optional(v.string()),
    accessPolicyRealmIdentifier: v.optional(v.string()),
    accessPolicyRealmType: v.optional(v.string()),
    accessPolicyStatus: v.optional(v.string()),
    expiresAfter: v.optional(v.string()),
    expiresBefore: v.optional(v.string()),
    includeExpired: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    name: v.optional(v.string()),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    pageCursor: v.optional(v.string()),
    pageSize: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: AccessPolicyListResponseSchema,
})

export const postV1TokensHandler = defineHandler({
  query: v.object({
    region: v.string(),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'x-request-id': v.string() }),
  json: PostTokensRequestSchema,
  response: AuthTokenWithSecretSchema,
})

export const getV1TokensIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    region: v.string(),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  response: AuthTokenSchema,
})

export const postV1TokensIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    region: v.string(),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'x-request-id': v.string() }),
  json: PostTokenRequestSchema,
  response: AuthTokenSchema,
})

export const deleteV1TokensIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({
    region: v.string(),
    orgId: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
  }),
  header: v.object({ 'x-request-id': v.string() }),
  response: v.object({}),
})

export const getV1StacksHandler = defineHandler({
  query: v.object({
    org: v.pipe(v.string(), v.description('slug of the org to restrict the search to')),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '1',
      ),
      v.description('page to retrieve'),
    ),
    pageSize: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        '10',
      ),
      v.description('page size to retrieve'),
    ),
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
  param: v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to get')) }),
  response: StackV1Schema,
})

export const postV1StacksIdOrSlugHandler = defineHandler({
  param: v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to update')) }),
  json: StackUpdateRequestV1Schema,
  response: StackV1Schema,
})

export const deleteV1StacksIdOrSlugHandler = defineHandler({
  param: v.object({ idOrSlug: v.pipe(v.string(), v.description('id of the stack to delete')) }),
  response: StackV1Schema,
})

export const getV1StacksIdOrSlugConnectionsHandler = defineHandler({
  param: v.object({ idOrSlug: v.pipe(v.string(), v.description('id or slug of the stack')) }),
  response: StackConnectionsV1Schema,
})

export const getV1StacksIdOrSlugReadinessHandler = defineHandler({
  param: v.object({
    idOrSlug: v.pipe(v.string(), v.description('id of the stack to check readiness')),
  }),
  response: StackCheckReadinessV1Schema,
})
