import { Type, type Static } from 'typebox'

export const AiGatewayEvaluationFallbackConditionSchema = Type.Cyclic(
  {
    AiGatewayEvaluationFallbackConditionSchema: Type.Union([
      Type.Object(
        { confidenceBelow: Type.Number(), question: Type.Optional(Type.String()) },
        { description: 'Without a question, checks every Choice and Score question.' },
      ),
      Type.Object(
        {
          probabilityBetween: Type.Array(Type.Number(), { minItems: 2, maxItems: 2 }),
          question: Type.Optional(Type.String()),
        },
        { description: 'Without a question, checks every Boolean question.' },
      ),
      Type.Object({ any: Type.Array(Type.Ref('AiGatewayEvaluationFallbackConditionSchema')) }),
      Type.Object({ all: Type.Array(Type.Ref('AiGatewayEvaluationFallbackConditionSchema')) }),
      Type.Object({
        atLeast: Type.Object({
          conditions: Type.Array(Type.Ref('AiGatewayEvaluationFallbackConditionSchema')),
          count: Type.Number(),
        }),
      }),
    ]),
  },
  'AiGatewayEvaluationFallbackConditionSchema',
  { ref: 'AiGatewayEvaluationFallbackCondition' },
)

export type AiGatewayEvaluationFallbackCondition = Static<
  typeof AiGatewayEvaluationFallbackConditionSchema
>

export const AiGatewayProviderOptionBagSchema = Type.Any({
  ref: 'AiGatewayProviderOptionBag',
  description: 'Arbitrary per-provider AI SDK options, keyed by gateway provider slug.',
})

export type AiGatewayProviderOptionBag = Static<typeof AiGatewayProviderOptionBagSchema>

export const AiGatewayRouterSelectorOptionBagSchema = Type.Any({
  ref: 'AiGatewayRouterSelectorOptionBag',
  description:
    "For kind=router: option slices keyed by selector name; each selector owns its slice's shape.",
})

export type AiGatewayRouterSelectorOptionBag = Static<typeof AiGatewayRouterSelectorOptionBagSchema>

export const AiGatewayVirtualModelConfigSchema = Type.Object(
  {
    allowFallbackFromFast: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Allow fallback from fast to standard providers on failure.',
      }),
    ),
    autoRouterDefaultVersion: Type.Optional(
      Type.Number({
        description:
          "For the team's `auto` router: the Vercel default version the team last saved against.",
      }),
    ),
    baseUrl: Type.Optional(
      Type.String({
        description: 'For kind=relay: URL the gateway forwards requests to as a transparent proxy.',
      }),
    ),
    byokCredentialIds: Type.Optional(
      Type.Array(Type.String(), { description: 'BYOK credential IDs allowed for this VMC.' }),
    ),
    caching: Type.Optional(Type.Literal('auto', { description: 'Use caching if available.' })),
    createdAt: Type.Number({ description: 'Creation timestamp (epoch ms).' }),
    createdBy: Type.Optional(Type.String({ description: 'User or app id that created this VMC.' })),
    deleted: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description: 'Whether this VMC is soft-deleted.',
    }),
    description: Type.Optional(Type.String({ description: 'Optional description for UI.' })),
    disallowPromptTraining: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Only use providers that will not train on your prompts.',
      }),
    ),
    displayName: Type.Optional(Type.String({ description: 'Human-readable name for UI.' })),
    has: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('implicit-caching'),
            Type.Literal('reasoning'),
            Type.Literal('structured-output'),
            Type.Literal('tool-use'),
            Type.Literal('vision'),
          ],
          { description: 'Limit providers to those with these features.' },
        ),
        { description: 'Limit providers to those with these features.' },
      ),
    ),
    hipaaCompliant: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Only use HIPAA-compliant providers.',
      }),
    ),
    inferenceRegion: Type.Optional(
      Type.Object(
        {
          geoRegion: Type.Optional(Type.String({ description: 'Geo zone (e.g. "us", "eu").' })),
          providerRegion: Type.Optional(
            Type.String({ description: 'Provider-specific region identifier.' }),
          ),
          providers: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Union([
                Type.Object(
                  {
                    geoRegion: Type.Optional(
                      Type.String({ description: 'Geo zone (e.g. "us", "eu").' }),
                    ),
                    providerRegion: Type.Optional(
                      Type.String({ description: 'Provider-specific region identifier.' }),
                    ),
                    scope: Type.Optional(
                      Type.Union(
                        [Type.Literal('global'), Type.Literal('specific'), Type.Literal('zone')],
                        {
                          description:
                            'Pin scope: `specific` (one provider region), `zone` (geo zone), or `global`.',
                        },
                      ),
                    ),
                  },
                  { description: 'Per-provider region overrides keyed by provider slug.' },
                ),
                Type.Null(),
              ]),
              { description: 'Per-provider region overrides keyed by provider slug.' },
            ),
          ),
          scope: Type.Optional(
            Type.Union([Type.Literal('global'), Type.Literal('specific'), Type.Literal('zone')], {
              description:
                'Pin scope: `specific` (one provider region), `zone` (geo zone), or `global`.',
            }),
          ),
        },
        {
          description:
            'Region pinned on the VMC for system-credential routing (alias/router only).',
        },
      ),
    ),
    instanceId: Type.Optional(
      Type.String({ description: 'The concrete model-provider instance this VMC resolves to.' }),
    ),
    kind: Type.String({ description: 'VMC kind: alias, relay, or router.' }),
    models: Type.Optional(
      Type.Array(
        Type.Union([
          Type.String(),
          Type.Object(
            {
              effort: Type.Optional(
                Type.Union([
                  Type.Literal('high'),
                  Type.Literal('low'),
                  Type.Literal('medium'),
                  Type.Literal('minimal'),
                  Type.Literal('none'),
                  Type.Literal('xhigh'),
                ]),
              ),
              intelligence: Type.Optional(
                Type.Number({
                  description:
                    'Highest task level the member handles, in [0, 1]. Read by the intelligence selector.',
                }),
              ),
              slug: Type.String(),
            },
            {
              description:
                "For kind=router: ordered candidates, bare slugs/references or `{ slug, ...attributes }`. For kind=alias: ordered fallback model slugs, optionally led by one conditional `{ model, when }` entry, used when the primary model's answers match `when`.",
            },
          ),
          Type.Object(
            { model: Type.String(), when: AiGatewayEvaluationFallbackConditionSchema },
            {
              description:
                "For kind=router: ordered candidates, bare slugs/references or `{ slug, ...attributes }`. For kind=alias: ordered fallback model slugs, optionally led by one conditional `{ model, when }` entry, used when the primary model's answers match `when`.",
            },
          ),
        ]),
        {
          description:
            "For kind=router: ordered candidates, bare slugs/references or `{ slug, ...attributes }`. For kind=alias: ordered fallback model slugs, optionally led by one conditional `{ model, when }` entry, used when the primary model's answers match `when`.",
        },
      ),
    ),
    modelSlug: Type.Optional(
      Type.String({
        description:
          'Canonical model slug this VMC maps to (e.g. "creator/model"). Not used by kind=router.',
      }),
    ),
    observabilityTags: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Observability tags attached to requests through this VMC.',
      }),
    ),
    ownerId: Type.String({ description: 'Team (owner) that owns this VMC.' }),
    providerOnly: Type.Optional(
      Type.Array(Type.String(), { description: 'Restrict routing to only these providers.' }),
    ),
    providerOptions: Type.Optional(
      Type.Record(Type.String(), AiGatewayProviderOptionBagSchema, {
        description: 'Arbitrary per-provider AI SDK options, keyed by gateway provider slug.',
      }),
    ),
    providerOrder: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Ordered list of providers to try as fallbacks on failure.',
      }),
    ),
    providerTimeouts: Type.Optional(
      Type.Object(
        { byok: Type.Optional(Type.Record(Type.String(), Type.Number())) },
        {
          description:
            'Per-request provider timeouts in ms, keyed by provider slug for BYOK credentials.',
        },
      ),
    ),
    selector: Type.Optional(
      Type.Union(
        [
          Type.Literal('cost'),
          Type.Literal('intelligence'),
          Type.Literal('tps'),
          Type.Literal('ttft'),
        ],
        { description: 'For kind=router: how to order candidates. Absent means declared order.' },
      ),
    ),
    selectorOptions: Type.Optional(
      Type.Object(
        {
          cost: Type.Optional(AiGatewayRouterSelectorOptionBagSchema),
          intelligence: Type.Optional(AiGatewayRouterSelectorOptionBagSchema),
          tps: Type.Optional(AiGatewayRouterSelectorOptionBagSchema),
          ttft: Type.Optional(AiGatewayRouterSelectorOptionBagSchema),
        },
        {
          description:
            "For kind=router: option slices keyed by selector name; each selector owns its slice's shape.",
        },
      ),
    ),
    serviceTier: Type.Optional(
      Type.Union([Type.Literal('fast'), Type.Literal('flex'), Type.Literal('priority')], {
        description: 'Service tier for providers that support it.',
      }),
    ),
    sort: Type.Optional(
      Type.Union(
        [
          Type.Literal('cost'),
          Type.Literal('latency'),
          Type.Literal('price'),
          Type.Literal('throughput'),
          Type.Literal('tps'),
          Type.Literal('ttft'),
        ],
        { description: 'Rank eligible providers by an attribute.' },
      ),
    ),
    speed: Type.Optional(
      Type.Literal('fast', { description: 'Only use fastest providers with short timeouts.' }),
    ),
    status: Type.String({ description: 'UI lifecycle status: draft, active, or archived.' }),
    updatedAt: Type.Number({ description: 'Last update timestamp (epoch ms).' }),
    updatedBy: Type.Optional(
      Type.String({ description: 'User or app id that last updated this VMC.' }),
    ),
    virtualModelSlug: Type.String({
      description: 'Client-facing alias used as the model slug in Gateway calls.',
    }),
    visibility: Type.Optional(
      Type.String({ description: 'Visibility in listings: public, internal, or stealth.' }),
    ),
    zeroDataRetention: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Only use providers with zero data retention.',
      }),
    ),
  },
  {
    ref: 'AiGatewayVirtualModelConfig',
    description: 'Active and archived router configurations owned by the authenticated team.',
  },
)

export type AiGatewayVirtualModelConfig = Static<typeof AiGatewayVirtualModelConfigSchema>

export const AiGatewayVirtualModelConfigListSchema = Type.Object(
  {
    cursor: Type.Union([
      Type.String({ description: 'Cursor for the next page, or null when no more pages remain.' }),
      Type.Null(),
    ]),
    virtualModelConfigs: Type.Array(AiGatewayVirtualModelConfigSchema, {
      description: 'The page of VMCs.',
    }),
  },
  { ref: 'AiGatewayVirtualModelConfigList' },
)

export type AiGatewayVirtualModelConfigList = Static<typeof AiGatewayVirtualModelConfigListSchema>

export const AiGatewayRouterListSchema = Type.Object(
  {
    routers: Type.Array(AiGatewayVirtualModelConfigSchema, {
      description: 'Active and archived router configurations owned by the authenticated team.',
    }),
  },
  { ref: 'AiGatewayRouterList' },
)

export type AiGatewayRouterList = Static<typeof AiGatewayRouterListSchema>

export const AiGatewayRuleSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Object({
        reason: Type.Optional(Type.String()),
        rewriteModel: Type.Optional(Type.String()),
      }),
    ),
    createdAt: Type.Number(),
    createdBy: Type.Optional(Type.String()),
    deleted: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
    description: Type.Optional(Type.String()),
    enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
    match: Type.Optional(Type.Object({ model: Type.Optional(Type.String()) })),
    ownerId: Type.String(),
    ruleId: Type.String(),
    type: Type.Union([Type.Literal('deny'), Type.Literal('rewrite')]),
    updatedAt: Type.Number(),
    updatedBy: Type.Optional(Type.String()),
  },
  {
    ref: 'AiGatewayRule',
    description:
      "Public response shape for AI Gateway routing rules. Used so OpenAPI generation can avoid ElectroDB's recursive EntityItem types.",
  },
)

export type AiGatewayRule = Static<typeof AiGatewayRuleSchema>

export const AiGatewayRuleListItemSchema = Type.Object(
  {
    action: Type.Optional(
      Type.Object({
        reason: Type.Optional(Type.String()),
        rewriteModel: Type.Optional(Type.String()),
      }),
    ),
    createdAt: Type.Number(),
    createdBy: Type.Optional(Type.String()),
    deleted: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
    description: Type.Optional(Type.String()),
    enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
    match: Type.Optional(Type.Object({ model: Type.Optional(Type.String()) })),
    ownerId: Type.String(),
    ruleId: Type.String(),
    shadowedBy: Type.Optional(
      Type.String({
        description:
          'Rule that takes precedence over this enabled rule for the same model, so this one never applies',
      }),
    ),
    type: Type.Union([Type.Literal('deny'), Type.Literal('rewrite')]),
    updatedAt: Type.Number(),
    updatedBy: Type.Optional(Type.String()),
  },
  { ref: 'AiGatewayRuleListItem' },
)

export type AiGatewayRuleListItem = Static<typeof AiGatewayRuleListItemSchema>

export const AiGatewayRuleListSchema = Type.Object(
  {
    nextCursor: Type.Union([Type.String(), Type.Null()]),
    rules: Type.Array(AiGatewayRuleListItemSchema),
  },
  { ref: 'AiGatewayRuleList' },
)

export type AiGatewayRuleList = Static<typeof AiGatewayRuleListSchema>

export const AiGatewayBudgetSchema = Type.Object(
  {
    active: Type.Union([Type.Literal(false), Type.Literal(true)]),
    alertThresholds: Type.Optional(Type.Array(Type.Number())),
    archived: Type.Union([Type.Literal(false), Type.Literal(true)]),
    createdAt: Type.Number(),
    currentByokSpend: Type.Number(),
    currentSpend: Type.Number(),
    expiresAt: Type.Optional(
      Type.Number({
        description:
          "When a member's own budget change lapses and the user default applies again, in ms since the epoch. Absent means the budget is permanent.",
      }),
    ),
    includeByokInQuota: Type.Union([Type.Literal(false), Type.Literal(true)]),
    limitAmount: Type.Number(),
    name: Type.Optional(Type.String()),
    quotaEntityId: Type.String(),
    refreshPeriod: Type.Union([
      Type.Literal('daily'),
      Type.Literal('monthly'),
      Type.Literal('none'),
      Type.Literal('weekly'),
    ]),
    scopeId: Type.String({
      description:
        'The native Vercel id of the scoped entity. Team/project ids already carry their prefix, so this equals `quotaEntityId` (`team_…` / `prj_…`); user and app scopes also use the quota entity id (`usr_<userId>` / `app_<appId>`); for the api-key scope it is the api key id (the `api_key_id_` prefix stripped).',
    }),
    scopeType: Type.Union([
      Type.Literal('api-key'),
      Type.Literal('app'),
      Type.Literal('project'),
      Type.Literal('team'),
      Type.Literal('user'),
    ]),
    source: Type.Optional(
      Type.Literal('default', {
        description: "Set when the row is inherited from the team's budget default.",
      }),
    ),
    updatedAt: Type.Number(),
  },
  { ref: 'AiGatewayBudget' },
)

export type AiGatewayBudget = Static<typeof AiGatewayBudgetSchema>

export const AiGatewayBudgetListSchema = Type.Object(
  {
    budgets: Type.Array(AiGatewayBudgetSchema),
    defaultCoveredCounts: Type.Optional(
      Type.Object(
        {
          'api-key': Type.Number(),
          app: Type.Optional(
            Type.Number({ description: 'Omitted when no app row is default-covered.' }),
          ),
          project: Type.Number(),
          team: Type.Number(),
          user: Type.Number(),
        },
        {
          description:
            "Paged requests only: `source: 'default'` rows per scope type across the whole `scopeType`-filtered list, independent of the page and of `includeDefaultCovered`.",
        },
      ),
    ),
    nextCursor: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Paged requests only (`limit` or `cursor` set): pass as `cursor` to read the next page; null on the last page.',
        }),
        Type.Null(),
      ]),
    ),
  },
  { ref: 'AiGatewayBudgetList' },
)

export type AiGatewayBudgetList = Static<typeof AiGatewayBudgetListSchema>

export const AiGatewayBudgetDefaultSchema = Type.Object(
  {
    active: Type.Union([Type.Literal(false), Type.Literal(true)]),
    alertThresholds: Type.Optional(Type.Array(Type.Number())),
    appliesTo: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('team'), Type.Literal('user')], {
          description: '`api-key` scope only: key spend attributions covered. Absent means both.',
        }),
        { description: '`api-key` scope only: key spend attributions covered. Absent means both.' },
      ),
    ),
    createdAt: Type.Number(),
    limitAmount: Type.Number(),
    refreshPeriod: Type.Union([
      Type.Literal('daily'),
      Type.Literal('monthly'),
      Type.Literal('none'),
      Type.Literal('weekly'),
    ]),
    scopeType: Type.Union([
      Type.Literal('api-key'),
      Type.Literal('app'),
      Type.Literal('project'),
      Type.Literal('team'),
      Type.Literal('user'),
    ]),
    updatedAt: Type.Number(),
  },
  { ref: 'AiGatewayBudgetDefault' },
)

export type AiGatewayBudgetDefault = Static<typeof AiGatewayBudgetDefaultSchema>

export const AiGatewayBudgetDefaultListSchema = Type.Object(
  { defaults: Type.Array(AiGatewayBudgetDefaultSchema) },
  { ref: 'AiGatewayBudgetDefaultList' },
)

export type AiGatewayBudgetDefaultList = Static<typeof AiGatewayBudgetDefaultListSchema>

export const NetworkSchema = Type.Object(
  {
    awsAccountId: Type.String({
      description: 'The ID of the AWS Account in which the network exists.',
    }),
    awsAvailabilityZoneIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The IDs of the AWS Availability Zones in which the network exists.',
      }),
    ),
    awsRegion: Type.String({ description: 'The AWS Region in which the network exists.' }),
    cidr: Type.String({ description: 'The CIDR range of the Network.' }),
    connectionTesting: Type.Optional(
      Type.Object(
        { available: Type.Union([Type.Literal(false), Type.Literal(true)]) },
        {
          description:
            'Whether both dedicated connection test sources are provisioned and ready. Feature flag access and management permission are checked on submission.',
        },
      ),
    ),
    createdAt: Type.Number({
      description:
        'The date at which the Network was created, represented as a UNIX timestamp since EPOCH.',
    }),
    egressIpAddresses: Type.Optional(Type.Array(Type.String())),
    hostedZones: Type.Optional(
      Type.Object(
        {
          count: Type.Number({
            description:
              'The number of customer-managed AWS Route53 Hosted Zones associated with the Network.',
          }),
        },
        {
          description:
            'Metadata about customer-managed AWS Route53 Hosted Zones associated with the Network.',
        },
      ),
    ),
    id: Type.String({ description: 'The unique identifier of the Network.' }),
    name: Type.String({ description: 'The name of the network.' }),
    peeringConnections: Type.Optional(
      Type.Object(
        {
          count: Type.Number({
            description: 'The number of AWS VPC Peering Connections associated with the Network.',
          }),
        },
        { description: 'Metadata about any AWS Route53 Hosted Zones associated with the Network.' },
      ),
    ),
    privateLinks: Type.Optional(
      Type.Object(
        { count: Type.Number() },
        {
          description: 'The number of PrivateLink endpoints on the Network, when listing networks.',
        },
      ),
    ),
    projects: Type.Optional(
      Type.Object(
        { count: Type.Number(), ids: Type.Array(Type.String()) },
        { description: 'Metadata about any projects associated with the Network.' },
      ),
    ),
    region: Type.Optional(
      Type.String({ description: 'The Vercel region in which the Network exists.' }),
    ),
    status: Type.Union(
      [
        Type.Literal('create_in_progress'),
        Type.Literal('delete_in_progress'),
        Type.Literal('error'),
        Type.Literal('ready'),
      ],
      { description: 'The status of the Network.' },
    ),
    teamId: Type.String({
      description: 'The unique identifier of the Team that owns the Network.',
    }),
    vpcId: Type.Optional(
      Type.String({ description: 'The ID of the VPC which hosts the network.' }),
    ),
  },
  { ref: 'Network' },
)

export type Network = Static<typeof NetworkSchema>

export const PrivateLinkEndpointSchema = Type.Object(
  {
    awsDnsEntries: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The regional DNS names assigned to the endpoint by AWS. Use these to reach the service when private DNS is not enabled.',
        examples: [
          [
            'vpce-0123456789abcdef0-a1b2c3d4.vpce-svc-0123456789abcdef0.us-east-1.vpce.amazonaws.com',
          ],
        ],
      }),
    ),
    awsServiceName: Type.String({
      description: 'The AWS VPC endpoint service the endpoint connects to.',
      examples: ['com.amazonaws.vpce.us-east-1.vpce-svc-0123456789abcdef0'],
    }),
    createdAt: Type.Number({
      description:
        'Timestamp in milliseconds since the UNIX epoch for when the endpoint was created.',
      examples: [1610963878358],
    }),
    endpointId: Type.String({
      description: 'The unique identifier of the PrivateLink endpoint.',
      examples: ['ple_a1b2c3d4e5f6g7h8'],
    }),
    name: Type.String({
      description: 'The name of the PrivateLink endpoint, shown in the Vercel dashboard.',
      examples: ['payments-db'],
    }),
    privateDnsNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The private DNS names of the endpoint service, populated when private DNS is enabled for the endpoint.',
        examples: [['payments.internal.example.com']],
      }),
    ),
    projectId: Type.String({
      description: 'The identifier of the project the PrivateLink endpoint belongs to.',
      examples: ['prj_a1b2c3d4e5f6g7h8'],
    }),
    status: Type.Union(
      [
        Type.Literal('available'),
        Type.Literal('creating'),
        Type.Literal('deleting'),
        Type.Literal('failed'),
        Type.Literal('pending-acceptance'),
        Type.Literal('provisioning'),
        Type.Literal('rejected'),
      ],
      {
        description:
          'The current state of the endpoint. - `creating`: the endpoint is being created. - `pending-acceptance`: waiting for the endpoint service owner to accept the connection. Only occurs for services that require manual acceptance. - `provisioning`: the connection was accepted and AWS is finishing setup. - `available`: the endpoint is fully provisioned and ready to use. - `rejected`: the endpoint service owner rejected the connection. - `failed`: the endpoint could not be provisioned. - `deleting`: the endpoint is being deleted.',
        examples: ['available'],
      },
    ),
    statusMessage: Type.Optional(
      Type.String({
        description:
          'A human-readable explanation of why the endpoint could not be provisioned. Only set when `status` is `failed`, and absent for every other status including `rejected`, since AWS does not report a rejection reason.',
        examples: [
          'Endpoint did not become available in time. Try deleting and recreating, or visit https://vercel.com/help if the issue persists.',
        ],
      }),
    ),
    teamId: Type.String({
      description: 'The identifier of the team that owns the PrivateLink endpoint.',
      examples: ['team_a1b2c3d4e5f6g7h8'],
    }),
    updatedAt: Type.Number({
      description:
        'Timestamp in milliseconds since the UNIX epoch for when the endpoint was last updated.',
      examples: [1610963878358],
    }),
    vercelRegion: Type.String({
      description: 'The Vercel region the endpoint is provisioned in.',
      examples: ['iad1'],
    }),
    vpcEndpointId: Type.Optional(
      Type.String({
        description:
          'The identifier of the underlying AWS VPC endpoint. Absent until AWS has created the endpoint.',
        examples: ['vpce-0123456789abcdef0'],
      }),
    ),
  },
  {
    ref: 'PrivateLinkEndpoint',
    description:
      'A PrivateLink endpoint, which connects a project to an AWS VPC endpoint service in a single region so that traffic reaches the service over AWS PrivateLink rather than the public internet.',
  },
)

export type PrivateLinkEndpoint = Static<typeof PrivateLinkEndpointSchema>

export const ConnectTriggerDestinationSchema = Type.Object(
  {
    branch: Type.Optional(
      Type.String({ description: 'Git branch used to select a preview deployment.' }),
    ),
    customEnvironmentId: Type.Optional(
      Type.String({
        description:
          'Stable custom-environment ID to route this destination to. Mutually exclusive with `branch`; omitted destinations keep the legacy production behavior.',
      }),
    ),
    path: Type.Optional(
      Type.String({ description: 'Route path that receives the forwarded trigger request.' }),
    ),
    projectId: Type.String({
      description: 'Vercel project that receives matching trigger requests.',
    }),
  },
  {
    ref: 'ConnectTriggerDestination',
    description:
      'Destinations that incoming triggers should be forwarded to. Limited to 3 entries. Set the initial destination with `triggerDestination` during creation. Replace the complete set with `PATCH /v1/connect/connectors/{connector}/trigger-destinations`. Computed routing environments are stored internally, not returned here.',
  },
)

export type ConnectTriggerDestination = Static<typeof ConnectTriggerDestinationSchema>

export const ConnectTriggerConfigurationSchema = Type.Object(
  {
    enabled: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description: 'Whether incoming triggers are enabled for the connector.',
    }),
  },
  {
    ref: 'ConnectTriggerConfiguration',
    description: 'Incoming trigger configuration. Only present when enabled.',
  },
)

export type ConnectTriggerConfiguration = Static<typeof ConnectTriggerConfigurationSchema>

export const ConnectConnectorSchema = Type.Object(
  {
    accentColor: Type.Optional(
      Type.String({ description: 'Hex accent color (e.g., `#000000`) for branding.' }),
    ),
    appTokens: Type.Optional(
      Type.Object(
        {
          crossInstallation: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'Whether one app token can be used across installations.',
          }),
          isStaticCredential: Type.Union([Type.Literal(false), Type.Literal(true)]),
          permissionsUrl: Type.Optional(
            Type.String({
              description:
                "Link to the page on the service where this connector's app-level permissions are declared and granted, when the service has one and it differs from `clientUrl`.",
            }),
          ),
          requiresReinstallation: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description:
                'True when changing app token grants requires reinstalling the app, so tokens cannot be partitioned independently by requester environment.',
            }),
          ),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Known allowed app-level scopes. For Slack this is the bot scope set configured on the app; for OAuth it is the connector's enabled `clientCredentials.scopes` configuration.",
            }),
          ),
          supportedAuthorizationDetails: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Supported OAuth authorization-detail type names.',
            }),
          ),
          supportsRefinement: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'Whether callers can narrow app-token grants per request.',
          }),
          supportsResources: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description: 'Whether callers can request resource-specific app tokens.',
            }),
          ),
        },
        { description: 'App-token capabilities and known grants for the connector.' },
      ),
    ),
    backgroundColor: Type.Optional(
      Type.String({ description: 'Hex background color (e.g., `#000000`) for branding.' }),
    ),
    clientUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Provider-side URL for viewing or managing the resource represented by the connector. The destination can be an app, account, phone line, or service instance, depending on the connector type.',
        }),
        Type.Null(),
      ]),
    ),
    connectionMethod: Type.Optional(
      Type.String({
        description:
          'The connection method this connector was created from, when the create request named one.',
      }),
    ),
    createdAt: Type.Number({ description: 'Creation time in epoch milliseconds.' }),
    createdBy: Type.Optional(
      Type.Union(
        [
          Type.Object(
            { id: Type.String(), type: Type.Literal('app') },
            {
              description:
                'Principal that originally created the connector — either a Vercel user (interactive dashboard / CLI flow) or a Vercel deployment (OIDC-authenticated project, used by runtime auto-provisioning). See {@link ConnexPrincipal}. Optional: pre-existing rows from before this shape was introduced may carry no attribution at all.',
            },
          ),
          Type.Object(
            {
              id: Type.String({ description: 'Vercel user ID.' }),
              type: Type.Literal('user', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that originally created the connector — either a Vercel user (interactive dashboard / CLI flow) or a Vercel deployment (OIDC-authenticated project, used by runtime auto-provisioning). See {@link ConnexPrincipal}. Optional: pre-existing rows from before this shape was introduced may carry no attribution at all.',
            },
          ),
          Type.Object(
            {
              environment: Type.Union([
                Type.String(),
                Type.Union([
                  Type.Literal('development'),
                  Type.Literal('preview'),
                  Type.Literal('production'),
                ]),
              ]),
              id: Type.String({ description: 'Vercel project ID.' }),
              type: Type.Literal('project', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that originally created the connector — either a Vercel user (interactive dashboard / CLI flow) or a Vercel deployment (OIDC-authenticated project, used by runtime auto-provisioning). See {@link ConnexPrincipal}. Optional: pre-existing rows from before this shape was introduced may carry no attribution at all.',
            },
          ),
        ],
        { description: 'Principal that created the connector.' },
      ),
    ),
    creationMode: Type.Optional(
      Type.Union([Type.Literal('managed'), Type.Literal('manual')], {
        description:
          'How the connector row was originally created. New create paths stamp this explicitly; older rows may omit it.',
      }),
    ),
    defaultInstallationId: Type.Optional(
      Type.String({
        description: 'Installation used when a token request does not specify an installation.',
      }),
    ),
    devsite: Type.Optional(
      Type.String({ description: 'Developer website for the connected service.' }),
    ),
    displayName: Type.String({ description: 'Human-readable connector name.' }),
    docsite: Type.Optional(
      Type.String({ description: 'Developer documentation for the connected service.' }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Known events this connector subscribes to (e.g. Slack bot events, GitHub webhook events). Names are type-specific and validated by the managed-create flow when forwarded to the third-party service.',
      }),
    ),
    hasMcpEventDeliveries: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Whether Connect has successfully delivered an MCP event for this connector.',
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description:
          'Connector branding icon. SHA-1 hash that resolves to the uploaded icon through the Vercel avatar service. Consumers render this with `https://vercel.com/api/www/avatar/{icon}`.',
      }),
    ),
    id: Type.String({
      description: 'Stable `scl_` connector ID. Use this value directly in `{connector}`.',
    }),
    knownStale: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'Whether the connector is known to have been edited since the app package it publishes to the provider was last built, so that package no longer matches it. Absent when it was not computed, or when the connector type publishes no such package. Derived on every read rather than marked at edit time, so reverting an edit clears it. Only reported by connector types that publish a package a user has to re-publish by hand — Microsoft Teams today.',
      }),
    ),
    managed: Type.Optional(
      Type.Object(
        {
          sync: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description: 'Whether Vercel synchronizes provider-side configuration.',
            }),
          ),
        },
        {
          description:
            'Managed connector metadata exposed without leaking the manager connector or installation identifiers.',
        },
      ),
    ),
    mcpEventsUiVisibility: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('hide'), Type.Literal('show')], {
        description:
          'MCP Events dashboard visibility. Defaults to auto: show after the first successful delivery.',
      }),
    ),
    name: Type.String({ description: 'Connector name within the owning team.' }),
    redirectUri: Type.Optional(
      Type.String({
        description:
          "Redirect URI registered with the third-party service for this connector, if any. Used by `startAuthorization`/`startInstallation` to replay the exact URI back to the provider's token endpoint. Absent on connectors created before this field was introduced; those callers fall back to the `https://connect.vercel.com/callback` default.",
      }),
    ),
    reinstallAt: Type.Optional(
      Type.Number({
        description:
          'Time when this connector started requiring reinstallation because an installation-affecting app-token grant changed.',
      }),
    ),
    service: Type.String({
      description:
        "Best-effort identifier of the third-party service this connector represents, independent of `type`. Examples: `'slack'`, `'mcp.linear.app'`, and `'auth.example.com'`. Always present in API responses.",
    }),
    serviceIcon: Type.Optional(
      Type.String({
        description:
          'Provider logo from the known-service registry, matched by `service`. Often an SVG data URL. Absent when the service is not in the registry.',
      }),
    ),
    supportedSubjectTypes: Type.Array(Type.String(), {
      description: 'Token subject types supported by the connector.',
    }),
    supportsIcon: Type.Union([Type.Literal(false), Type.Literal('maybe'), Type.Literal(true)], {
      description: 'Whether the connector icon can propagate to the provider.',
    }),
    supportsInstallation: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description: 'Whether the connector supports an installation flow.',
    }),
    supportsManagedEjection: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Whether this managed connector can disconnect from its manager.',
      }),
    ),
    supportsRevocation: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description: 'Whether Connect can revoke tokens for this connector.',
    }),
    supportsTriggers: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description:
        'Whether this connector type supports trigger webhooks. Derived from the type definition; indicates that `triggers` and `triggerDestinations` may be meaningful for this connector.',
    }),
    target: Type.Optional(
      Type.String({
        description: "Which of the service's products/surfaces this connector points at.",
      }),
    ),
    triggerDestinations: Type.Optional(
      Type.Array(ConnectTriggerDestinationSchema, {
        description:
          'Destinations that incoming triggers should be forwarded to. Limited to 3 entries. Set the initial destination with `triggerDestination` during creation. Replace the complete set with `PATCH /v1/connect/connectors/{connector}/trigger-destinations`. Computed routing environments are stored internally, not returned here.',
      }),
    ),
    triggers: Type.Optional(ConnectTriggerConfigurationSchema),
    type: Type.Union(
      [
        Type.Literal('api-key'),
        Type.Literal('aws-oidc'),
        Type.Literal('custom'),
        Type.Literal('discord'),
        Type.Literal('github'),
        Type.Literal('linear'),
        Type.Literal('linq'),
        Type.Literal('microsoft-entra'),
        Type.Literal('microsoft-teams'),
        Type.Literal('oauth'),
        Type.Literal('photon'),
        Type.Literal('salesforce'),
        Type.Literal('sendblue'),
        Type.Literal('slack'),
        Type.Literal('snowflake'),
        Type.Literal('snowflake-wif'),
        Type.Literal('stripe-api-key'),
      ],
      { description: 'Connector implementation type.' },
    ),
    typeIcon: Type.Optional(
      Type.String({ description: 'Icon identifier supplied by the connector type.' }),
    ),
    typeName: Type.String({ description: 'Human-readable name of the connector type.' }),
    uid: Type.String({
      description: 'Team-scoped UID. URL-encode this value before using it in `{connector}`.',
    }),
    updatedAt: Type.Number({ description: 'Last update time in epoch milliseconds.' }),
    updatedBy: Type.Optional(
      Type.Union(
        [
          Type.Object(
            { id: Type.String(), type: Type.Literal('app') },
            {
              description:
                'Principal that most recently mutated the connector. Same shape as {@link createdBy} but tracks the most recent updater, not the original creator. At create time the two fields point at the same principal; they diverge on the first subsequent update.',
            },
          ),
          Type.Object(
            {
              id: Type.String({ description: 'Vercel user ID.' }),
              type: Type.Literal('user', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that most recently mutated the connector. Same shape as {@link createdBy} but tracks the most recent updater, not the original creator. At create time the two fields point at the same principal; they diverge on the first subsequent update.',
            },
          ),
          Type.Object(
            {
              environment: Type.Union([
                Type.String(),
                Type.Union([
                  Type.Literal('development'),
                  Type.Literal('preview'),
                  Type.Literal('production'),
                ]),
              ]),
              id: Type.String({ description: 'Vercel project ID.' }),
              type: Type.Literal('project', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that most recently mutated the connector. Same shape as {@link createdBy} but tracks the most recent updater, not the original creator. At create time the two fields point at the same principal; they diverge on the first subsequent update.',
            },
          ),
        ],
        { description: 'Principal that most recently updated the connector.' },
      ),
    ),
    userTokens: Type.Optional(
      Type.Object(
        {
          crossInstallation: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'Whether one user token can be used across installations.',
          }),
          isStaticCredential: Type.Union([Type.Literal(false), Type.Literal(true)]),
          manualCredentialInput: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description:
                'User authorization is completed by the Connect consent screen submitting a credential instead of an OAuth redirect.',
            }),
          ),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Known allowed user-level scopes. For Slack this is the user scope set configured on the app; for OAuth it is the connector's enabled `userAuthorization.scopes` configuration.",
            }),
          ),
          supportedAuthorizationDetails: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Supported OAuth authorization-detail type names.',
            }),
          ),
          supportsRefinement: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'Whether callers can narrow user-token grants per request.',
          }),
          supportsResources: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description: 'Whether callers can request resource-specific user tokens.',
            }),
          ),
        },
        { description: 'User-token capabilities and known grants for the connector.' },
      ),
    ),
    website: Type.Optional(
      Type.String({ description: 'Public website for the connected service.' }),
    ),
  },
  {
    ref: 'ConnectConnector',
    description: 'A connector that defines how Vercel accesses an external service.',
  },
)

export type ConnectConnector = Static<typeof ConnectConnectorSchema>

export const ConnectPaginationSchema = Type.Object(
  {
    next: Type.Union([
      Type.String({ description: 'Opaque value to pass as `cursor` on the next request.' }),
      Type.Null(),
    ]),
  },
  { ref: 'ConnectPagination', description: 'Cursor for the next page.' },
)

export type ConnectPagination = Static<typeof ConnectPaginationSchema>

export const ConnectConnectorListSchema = Type.Object(
  {
    connectors: Type.Array(ConnectConnectorSchema, { description: 'Connectors in this page.' }),
    pagination: ConnectPaginationSchema,
  },
  { ref: 'ConnectConnectorList', description: 'Page of connectors.' },
)

export type ConnectConnectorList = Static<typeof ConnectConnectorListSchema>

export const ConnectConnectorCreateResultSchema = Type.Object(
  {
    accentColor: Type.Optional(
      Type.String({ description: 'Hex accent color (e.g., `#000000`) for branding.' }),
    ),
    appTokens: Type.Optional(
      Type.Object(
        {
          crossInstallation: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'Whether one app token can be used across installations.',
          }),
          isStaticCredential: Type.Union([Type.Literal(false), Type.Literal(true)]),
          permissionsUrl: Type.Optional(
            Type.String({
              description:
                "Link to the page on the service where this connector's app-level permissions are declared and granted, when the service has one and it differs from `clientUrl`.",
            }),
          ),
          requiresReinstallation: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description:
                'True when changing app token grants requires reinstalling the app, so tokens cannot be partitioned independently by requester environment.',
            }),
          ),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Known allowed app-level scopes. For Slack this is the bot scope set configured on the app; for OAuth it is the connector's enabled `clientCredentials.scopes` configuration.",
            }),
          ),
          supportedAuthorizationDetails: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Supported OAuth authorization-detail type names.',
            }),
          ),
          supportsRefinement: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'Whether callers can narrow app-token grants per request.',
          }),
          supportsResources: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description: 'Whether callers can request resource-specific app tokens.',
            }),
          ),
        },
        { description: 'App-token capabilities and known grants for the connector.' },
      ),
    ),
    backgroundColor: Type.Optional(
      Type.String({ description: 'Hex background color (e.g., `#000000`) for branding.' }),
    ),
    clientUrl: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'Provider-side URL for viewing or managing the resource represented by the connector. The destination can be an app, account, phone line, or service instance, depending on the connector type.',
        }),
        Type.Null(),
      ]),
    ),
    connectionMethod: Type.Optional(
      Type.String({
        description:
          'The connection method this connector was created from, when the create request named one.',
      }),
    ),
    createdAt: Type.Number({ description: 'Creation time in epoch milliseconds.' }),
    createdBy: Type.Optional(
      Type.Union(
        [
          Type.Object(
            { id: Type.String(), type: Type.Literal('app') },
            {
              description:
                'Principal that originally created the connector — either a Vercel user (interactive dashboard / CLI flow) or a Vercel deployment (OIDC-authenticated project, used by runtime auto-provisioning). See {@link ConnexPrincipal}. Optional: pre-existing rows from before this shape was introduced may carry no attribution at all.',
            },
          ),
          Type.Object(
            {
              id: Type.String({ description: 'Vercel user ID.' }),
              type: Type.Literal('user', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that originally created the connector — either a Vercel user (interactive dashboard / CLI flow) or a Vercel deployment (OIDC-authenticated project, used by runtime auto-provisioning). See {@link ConnexPrincipal}. Optional: pre-existing rows from before this shape was introduced may carry no attribution at all.',
            },
          ),
          Type.Object(
            {
              environment: Type.Union([
                Type.String(),
                Type.Union([
                  Type.Literal('development'),
                  Type.Literal('preview'),
                  Type.Literal('production'),
                ]),
              ]),
              id: Type.String({ description: 'Vercel project ID.' }),
              type: Type.Literal('project', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that originally created the connector — either a Vercel user (interactive dashboard / CLI flow) or a Vercel deployment (OIDC-authenticated project, used by runtime auto-provisioning). See {@link ConnexPrincipal}. Optional: pre-existing rows from before this shape was introduced may carry no attribution at all.',
            },
          ),
        ],
        { description: 'Principal that created the connector.' },
      ),
    ),
    creationMode: Type.Optional(
      Type.Union([Type.Literal('managed'), Type.Literal('manual')], {
        description:
          'How the connector row was originally created. New create paths stamp this explicitly; older rows may omit it.',
      }),
    ),
    defaultInstallationId: Type.Optional(
      Type.String({
        description: 'Installation used when a token request does not specify an installation.',
      }),
    ),
    devsite: Type.Optional(
      Type.String({ description: 'Developer website for the connected service.' }),
    ),
    displayName: Type.String({ description: 'Human-readable connector name.' }),
    docsite: Type.Optional(
      Type.String({ description: 'Developer documentation for the connected service.' }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Known events this connector subscribes to (e.g. Slack bot events, GitHub webhook events). Names are type-specific and validated by the managed-create flow when forwarded to the third-party service.',
      }),
    ),
    hasMcpEventDeliveries: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Whether Connect has successfully delivered an MCP event for this connector.',
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description:
          'Connector branding icon. SHA-1 hash that resolves to the uploaded icon through the Vercel avatar service. Consumers render this with `https://vercel.com/api/www/avatar/{icon}`.',
      }),
    ),
    id: Type.String({
      description: 'Stable `scl_` connector ID. Use this value directly in `{connector}`.',
    }),
    knownStale: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'Whether the connector is known to have been edited since the app package it publishes to the provider was last built, so that package no longer matches it. Absent when it was not computed, or when the connector type publishes no such package. Derived on every read rather than marked at edit time, so reverting an edit clears it. Only reported by connector types that publish a package a user has to re-publish by hand — Microsoft Teams today.',
      }),
    ),
    managed: Type.Optional(
      Type.Object(
        {
          sync: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description: 'Whether Vercel synchronizes provider-side configuration.',
            }),
          ),
        },
        {
          description:
            'Managed connector metadata exposed without leaking the manager connector or installation identifiers.',
        },
      ),
    ),
    mcpEventsUiVisibility: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('hide'), Type.Literal('show')], {
        description:
          'MCP Events dashboard visibility. Defaults to auto: show after the first successful delivery.',
      }),
    ),
    name: Type.String({ description: 'Connector name within the owning team.' }),
    redirectUri: Type.Optional(
      Type.String({
        description:
          "Redirect URI registered with the third-party service for this connector, if any. Used by `startAuthorization`/`startInstallation` to replay the exact URI back to the provider's token endpoint. Absent on connectors created before this field was introduced; those callers fall back to the `https://connect.vercel.com/callback` default.",
      }),
    ),
    reinstallAt: Type.Optional(
      Type.Number({
        description:
          'Time when this connector started requiring reinstallation because an installation-affecting app-token grant changed.',
      }),
    ),
    service: Type.String({
      description:
        "Best-effort identifier of the third-party service this connector represents, independent of `type`. Examples: `'slack'`, `'mcp.linear.app'`, and `'auth.example.com'`. Always present in API responses.",
    }),
    serviceIcon: Type.Optional(
      Type.String({
        description:
          'Provider logo from the known-service registry, matched by `service`. Often an SVG data URL. Absent when the service is not in the registry.',
      }),
    ),
    supportedSubjectTypes: Type.Array(Type.String(), {
      description: 'Token subject types supported by the connector.',
    }),
    supportsIcon: Type.Union([Type.Literal(false), Type.Literal('maybe'), Type.Literal(true)], {
      description: 'Whether the connector icon can propagate to the provider.',
    }),
    supportsInstallation: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description: 'Whether the connector supports an installation flow.',
    }),
    supportsManagedEjection: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Whether this managed connector can disconnect from its manager.',
      }),
    ),
    supportsRevocation: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description: 'Whether Connect can revoke tokens for this connector.',
    }),
    supportsTriggers: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description:
        'Whether this connector type supports trigger webhooks. Derived from the type definition; indicates that `triggers` and `triggerDestinations` may be meaningful for this connector.',
    }),
    target: Type.Optional(
      Type.String({
        description: "Which of the service's products/surfaces this connector points at.",
      }),
    ),
    triggerDestinations: Type.Optional(
      Type.Array(ConnectTriggerDestinationSchema, {
        description:
          'Destinations that incoming triggers should be forwarded to. Limited to 3 entries. Set the initial destination with `triggerDestination` during creation. Replace the complete set with `PATCH /v1/connect/connectors/{connector}/trigger-destinations`. Computed routing environments are stored internally, not returned here.',
      }),
    ),
    triggers: Type.Optional(ConnectTriggerConfigurationSchema),
    type: Type.Union(
      [
        Type.Literal('api-key'),
        Type.Literal('aws-oidc'),
        Type.Literal('custom'),
        Type.Literal('discord'),
        Type.Literal('github'),
        Type.Literal('linear'),
        Type.Literal('linq'),
        Type.Literal('microsoft-entra'),
        Type.Literal('microsoft-teams'),
        Type.Literal('oauth'),
        Type.Literal('photon'),
        Type.Literal('salesforce'),
        Type.Literal('sendblue'),
        Type.Literal('slack'),
        Type.Literal('snowflake'),
        Type.Literal('snowflake-wif'),
        Type.Literal('stripe-api-key'),
      ],
      { description: 'Connector implementation type.' },
    ),
    typeIcon: Type.Optional(
      Type.String({ description: 'Icon identifier supplied by the connector type.' }),
    ),
    typeName: Type.String({ description: 'Human-readable name of the connector type.' }),
    uid: Type.String({
      description: 'Team-scoped UID. URL-encode this value before using it in `{connector}`.',
    }),
    updatedAt: Type.Number({ description: 'Last update time in epoch milliseconds.' }),
    updatedBy: Type.Optional(
      Type.Union(
        [
          Type.Object(
            { id: Type.String(), type: Type.Literal('app') },
            {
              description:
                'Principal that most recently mutated the connector. Same shape as {@link createdBy} but tracks the most recent updater, not the original creator. At create time the two fields point at the same principal; they diverge on the first subsequent update.',
            },
          ),
          Type.Object(
            {
              id: Type.String({ description: 'Vercel user ID.' }),
              type: Type.Literal('user', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that most recently mutated the connector. Same shape as {@link createdBy} but tracks the most recent updater, not the original creator. At create time the two fields point at the same principal; they diverge on the first subsequent update.',
            },
          ),
          Type.Object(
            {
              environment: Type.Union([
                Type.String(),
                Type.Union([
                  Type.Literal('development'),
                  Type.Literal('preview'),
                  Type.Literal('production'),
                ]),
              ]),
              id: Type.String({ description: 'Vercel project ID.' }),
              type: Type.Literal('project', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that most recently mutated the connector. Same shape as {@link createdBy} but tracks the most recent updater, not the original creator. At create time the two fields point at the same principal; they diverge on the first subsequent update.',
            },
          ),
        ],
        { description: 'Principal that most recently updated the connector.' },
      ),
    ),
    userTokens: Type.Optional(
      Type.Object(
        {
          crossInstallation: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'Whether one user token can be used across installations.',
          }),
          isStaticCredential: Type.Union([Type.Literal(false), Type.Literal(true)]),
          manualCredentialInput: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description:
                'User authorization is completed by the Connect consent screen submitting a credential instead of an OAuth redirect.',
            }),
          ),
          scopes: Type.Optional(
            Type.Array(Type.String(), {
              description:
                "Known allowed user-level scopes. For Slack this is the user scope set configured on the app; for OAuth it is the connector's enabled `userAuthorization.scopes` configuration.",
            }),
          ),
          supportedAuthorizationDetails: Type.Optional(
            Type.Array(Type.String(), {
              description: 'Supported OAuth authorization-detail type names.',
            }),
          ),
          supportsRefinement: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'Whether callers can narrow user-token grants per request.',
          }),
          supportsResources: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)], {
              description: 'Whether callers can request resource-specific user tokens.',
            }),
          ),
        },
        { description: 'User-token capabilities and known grants for the connector.' },
      ),
    ),
    website: Type.Optional(
      Type.String({ description: 'Public website for the connected service.' }),
    ),
  },
  { ref: 'ConnectConnectorCreateResult', description: 'Connector created by the request.' },
)

export type ConnectConnectorCreateResult = Static<typeof ConnectConnectorCreateResultSchema>

export const ConnectConnectorCreateDataSchema = Type.Union(
  [
    Type.Object(
      {
        serverUrl: Type.Optional(
          Type.String({ description: 'Authorization server base URL used for discovery.' }),
        ),
        serverConfig: Type.Optional(
          Type.Object(
            {
              issuer: Type.Optional(
                Type.String({ description: 'Authorization server issuer URL.' }),
              ),
              authorization_endpoint: Type.Optional(
                Type.String({ description: 'OAuth authorization endpoint URL.' }),
              ),
              token_endpoint: Type.Optional(
                Type.String({ description: 'OAuth token endpoint URL.' }),
              ),
              userinfo_endpoint: Type.Optional(
                Type.String({ description: 'OpenID Connect UserInfo endpoint URL.' }),
              ),
              jwks_uri: Type.Optional(
                Type.String({ description: 'URL of the authorization server JSON Web Key Set.' }),
              ),
              jwks: Type.Optional(
                Type.Object(
                  {
                    keys: Type.Array(
                      Type.Object({
                        kty: Type.String({ description: 'JSON Web Key type.' }),
                        kid: Type.Optional(
                          Type.String({ description: 'JSON Web Key identifier.' }),
                        ),
                        use: Type.Optional(
                          Type.Union([Type.Literal('sig'), Type.Literal('enc')], {
                            description: 'Intended key use: signing or encryption.',
                          }),
                        ),
                        key_ops: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Operations permitted for this key.',
                          }),
                        ),
                        alg: Type.Optional(
                          Type.String({ description: 'Algorithm intended for this key.' }),
                        ),
                      }),
                      { description: 'JSON Web Keys published by the authorization server.' },
                    ),
                  },
                  { description: 'Inline authorization server JSON Web Key Set.' },
                ),
              ),
              revocation_endpoint: Type.Optional(
                Type.String({ description: 'OAuth token revocation endpoint URL.' }),
              ),
              introspection_endpoint: Type.Optional(
                Type.String({ description: 'OAuth token introspection endpoint URL.' }),
              ),
              end_session_endpoint: Type.Optional(
                Type.String({ description: 'OpenID Connect session termination endpoint URL.' }),
              ),
              device_authorization_endpoint: Type.Optional(
                Type.String({ description: 'OAuth device authorization endpoint URL.' }),
              ),
              registration_endpoint: Type.Optional(
                Type.String({ description: 'OAuth dynamic client registration endpoint URL.' }),
              ),
              response_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OAuth response types supported by the server.',
                }),
              ),
              token_endpoint_auth_methods_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Token endpoint client authentication methods supported by the server.',
                }),
              ),
              token_endpoint_auth_signing_alg_values_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Signing algorithms supported for token endpoint authentication.',
                }),
              ),
              scopes_supported: Type.Optional(
                Type.Array(Type.String(), { description: 'OAuth scopes supported by the server.' }),
              ),
              grant_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OAuth grant types supported by the server.',
                }),
              ),
              authorization_grant_profiles_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Supported authorization grant profiles. urn:ietf:params:oauth:grant-profile:id-jag advertises XAA resource support.',
                }),
              ),
              identity_chaining_requested_token_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Token types supported for identity chaining. urn:ietf:params:oauth:token-type:id-jag advertises XAA IdP support.',
                }),
              ),
              response_modes_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OAuth response modes supported by the server.',
                }),
              ),
              subject_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OpenID Connect subject identifier types supported by the server.',
                }),
              ),
              id_token_signing_alg_values_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Signing algorithms supported for ID tokens.',
                }),
              ),
              id_token_encryption_alg_values_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Key management algorithms supported for encrypted ID tokens.',
                }),
              ),
              id_token_encryption_enc_values_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Content encryption algorithms supported for encrypted ID tokens.',
                }),
              ),
              claim_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OpenID Connect claim value types supported by the server.',
                }),
              ),
              claims_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Claims that the authorization server can return.',
                }),
              ),
              code_challenge_methods_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'PKCE code challenge methods supported by the server.',
                }),
              ),
              prompt_values_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Authorization prompt values supported by the server.',
                }),
              ),
              claims_parameter_supported: Type.Optional(
                Type.Boolean({
                  description: 'Whether authorization requests can use the claims parameter.',
                }),
              ),
              request_parameter_supported: Type.Optional(
                Type.Boolean({
                  description: 'Whether authorization requests can use signed request objects.',
                }),
              ),
              request_uri_parameter_supported: Type.Optional(
                Type.Boolean({
                  description: 'Whether authorization requests can use request_uri.',
                }),
              ),
              require_request_uri_registration: Type.Optional(
                Type.Boolean({
                  description: 'Whether request_uri values must be registered in advance.',
                }),
              ),
              service_documentation: Type.Optional(
                Type.String({ description: 'Authorization server documentation URL.' }),
              ),
              op_policy_uri: Type.Optional(
                Type.String({ description: 'Authorization server privacy policy URL.' }),
              ),
              op_tos_uri: Type.Optional(
                Type.String({ description: 'Authorization server terms of service URL.' }),
              ),
              logo_uri: Type.Optional(
                Type.String({ description: 'Authorization server logo URL.' }),
              ),
              client_id_metadata_document_supported: Type.Optional(
                Type.Boolean({
                  description: 'Whether the server supports OAuth client ID metadata documents.',
                }),
              ),
              authorization_details_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OAuth authorization-detail types supported by the server.',
                }),
              ),
            },
            {
              description:
                'Authorization server metadata. Values override discovered metadata. Empty known string fields remove their stored overrides.',
              default: {},
            },
          ),
        ),
        clientId: Type.String({ description: 'OAuth client ID assigned by the provider.' }),
        clientName: Type.Optional(Type.String({ description: 'OAuth client name.' })),
        clientSecret: Type.Optional(
          Type.String({
            description:
              'OAuth client secret. On update, an empty string removes the stored secret. An update that changes the authorization server also removes it unless the same update sends a new one.',
            writeOnly: true,
          }),
        ),
        tokenEndpointAuthMethod: Type.Optional(
          Type.String({
            description:
              'OAuth token endpoint authentication method. Common values are client_secret_post, client_secret_basic, none, and private_key_jwt. If omitted, Vercel selects a supported method from serverConfig and otherwise uses client_secret_post.',
          }),
        ),
        responseType: Type.Optional(
          Type.String({
            description:
              'OAuth authorization response type. Defaults to code. Other provider-supported values are accepted. An empty string clears the configured type.',
          }),
        ),
        pkceRequired: Type.Optional(
          Type.Boolean({ description: 'Whether user authorization must use PKCE.' }),
        ),
        codeChallengeMethod: Type.Optional(
          Type.String({
            description:
              'PKCE code challenge method. Supported values are S256 and plain. Vercel prefers S256 when the provider supports it. An empty string clears the configured method.',
          }),
        ),
        userAuthorization: Type.Optional(
          Type.Object(
            {
              enabled: Type.Boolean({ description: 'Whether this OAuth grant is enabled.' }),
              scopes: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
            },
            { additionalProperties: false, description: 'User authorization grant settings.' },
          ),
        ),
        refreshTokens: Type.Optional(
          Type.Object(
            { enabled: Type.Boolean({ description: 'Whether this OAuth grant is enabled.' }) },
            { additionalProperties: false, description: 'Refresh token settings.' },
          ),
        ),
        clientCredentials: Type.Optional(
          Type.Object(
            {
              enabled: Type.Boolean({ description: 'Whether this OAuth grant is enabled.' }),
              scopes: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
            },
            { additionalProperties: false, description: 'Client credentials grant settings.' },
          ),
        ),
        forwardedClaims: Type.Optional(
          Type.Object(
            {
              idToken: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'ID token claim names that Connect can expose.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Allow-list of extra claims to propagate, keyed by source (idToken). Only claims named here and present in that source are exposed.',
            },
          ),
        ),
        defaultAudience: Type.Optional(
          Type.String({
            description:
              'Default audience used when a token request omits one. An empty string clears the default.',
          }),
        ),
        defaultResource: Type.Optional(
          Type.String({
            description:
              'Default RFC 8707 resource sent on authorization and token requests when a token request omits one. An empty string clears the default.',
          }),
        ),
        defaultTokenExpiresIn: Type.Optional(
          Type.Number({
            minimum: 60,
            description:
              'Default token lifetime in seconds to use when the token response omits expires_in.',
          }),
        ),
        authorizationUrlParams: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description: 'Extra query parameters added to authorization URLs.',
          }),
        ),
        jwtBearer: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({ description: 'Whether JWT bearer grants are enabled.' }),
              ),
              scopes: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
              sub: Type.Optional(Type.String({ description: 'Default JWT subject claim.' })),
              iss: Type.Optional(Type.String({ description: 'Default JWT issuer claim.' })),
              aud: Type.Optional(Type.String({ description: 'Default JWT audience claim.' })),
              additionalClaims: Type.Optional(
                Type.Record(Type.String(), Type.Any(), {
                  description: 'Additional claims included in generated JWT assertions.',
                }),
              ),
              ttl: Type.Optional(
                Type.Number({ exclusiveMinimum: 0, description: 'JWT lifetime in seconds.' }),
              ),
              useClientCredentials: Type.Optional(
                Type.Boolean({
                  description: 'Whether JWT bearer requests also use client credentials.',
                }),
              ),
            },
            { additionalProperties: false, description: 'JWT bearer grant settings.' },
          ),
        ),
        clientAssertion: Type.Optional(
          Type.Object(
            {
              type: Type.Optional(
                Type.String({
                  description:
                    'OAuth client assertion type. Defaults to urn:ietf:params:oauth:client-assertion-type:jwt-bearer. An empty string clears the configured type.',
                }),
              ),
              ttl: Type.Optional(
                Type.Number({
                  exclusiveMinimum: 0,
                  description: 'Client assertion lifetime in seconds.',
                }),
              ),
              claims: Type.Optional(
                Type.Record(Type.String(), Type.Any(), {
                  description: 'Additional claims included in the client assertion.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: '`private_key_jwt` client assertion settings.',
            },
          ),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        subjectType: Type.Optional(
          Type.Union([Type.Literal('app'), Type.Literal('user')], {
            description:
              'Which subject the connector issues tokens for. Defaults to \\"app\\" (connector-level keys). \\"user\\" connectors store no connector-level values; each user supplies their own key during authorization.',
          }),
        ),
        values: Type.Optional(
          Type.Array(
            Type.Object(
              {
                value: Type.String({ description: 'API key value.', writeOnly: true }),
                scope: Type.Optional(
                  Type.String({ description: 'Optional scope associated with the API key value.' }),
                ),
                expiresAt: Type.Optional(
                  Type.Integer({
                    exclusiveMinimum: 0,
                    description: 'The timestamp when the API key value expires in milliseconds.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            { description: 'Initial API key values stored by the connector.' },
          ),
        ),
        serviceUrls: Type.Optional(
          Type.Array(Type.String({ format: 'uri' }), {
            minItems: 1,
            maxItems: 8,
            description: 'The HTTPS resources the API key authenticates against.',
          }),
        ),
        instructions: Type.Optional(
          Type.String({
            maxLength: 4000,
            description:
              'Markdown instructions shown to each user on the authorization screen, explaining how to obtain the key they should paste.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        appId: Type.Integer({ exclusiveMinimum: 0, description: 'GitHub App numeric ID.' }),
        appSlug: Type.String({ description: 'GitHub App slug.' }),
        appName: Type.String({ description: 'GitHub App display name.' }),
        clientId: Type.String({ description: 'OAuth client ID assigned by GitHub.' }),
        owner: Type.Optional(
          Type.Object(
            {
              type: Type.Union(
                [
                  Type.Literal('user'),
                  Type.Literal('organization'),
                  Type.Literal('User'),
                  Type.Literal('Organization'),
                ],
                { description: 'GitHub App owner type.' },
              ),
              id: Type.Integer({ description: 'GitHub App owner numeric ID.' }),
              slug: Type.String({ description: 'GitHub App owner login.' }),
              name: Type.Optional(Type.String({ description: 'GitHub App owner display name.' })),
            },
            { additionalProperties: false, description: 'GitHub App owner.' },
          ),
        ),
        clientSecret: Type.Optional(
          Type.String({ description: 'GitHub App OAuth client secret.', writeOnly: true }),
        ),
        privateKeyPem: Type.Optional(
          Type.String({ description: 'GitHub App private key in PEM format.', writeOnly: true }),
        ),
        webhookSecret: Type.Optional(
          Type.String({ description: 'GitHub App webhook secret.', writeOnly: true }),
        ),
        extras: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        appId: Type.Optional(Type.String({ description: 'Linear application ID.' })),
        appName: Type.Optional(Type.String({ description: 'Linear application name.' })),
        clientId: Type.String({ description: 'OAuth client ID assigned by Linear.' }),
        clientSecret: Type.String({ description: 'Linear OAuth client secret.', writeOnly: true }),
        webhookSecret: Type.Optional(
          Type.String({ description: 'Linear webhook verification secret.', writeOnly: true }),
        ),
        appScopes: Type.Optional(
          Type.Array(Type.String(), {
            description: 'OAuth scopes requested for Linear application tokens.',
          }),
        ),
        userScopes: Type.Optional(
          Type.Array(Type.String(), {
            description: 'OAuth scopes requested for Linear user tokens.',
          }),
        ),
        ownerOrganization: Type.Optional(
          Type.Object(
            {
              id: Type.String({ description: 'Linear organization ID.' }),
              slug: Type.String({ description: 'Linear organization slug.' }),
              name: Type.String({ description: 'Linear organization name.' }),
              logoUrl: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear organization logo URL.' }),
                  Type.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description: 'Linear organization that owns the OAuth application.',
            },
          ),
        ),
        application: Type.Optional(
          Type.Object(
            {
              id: Type.String({ description: 'Linear OAuth application ID.' }),
              clientId: Type.String({ description: 'Linear OAuth client ID.' }),
              name: Type.String({ description: 'Linear OAuth application name.' }),
              description: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear OAuth application description.' }),
                  Type.Null(),
                ]),
              ),
              developer: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear OAuth application developer name.' }),
                  Type.Null(),
                ]),
              ),
              developerUrl: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear OAuth application developer URL.' }),
                  Type.Null(),
                ]),
              ),
              imageUrl: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear OAuth application image URL.' }),
                  Type.Null(),
                ]),
              ),
              redirectUris: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Registered redirect URIs for the Linear OAuth application.',
                }),
              ),
              distribution: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear OAuth application distribution mode.' }),
                  Type.Null(),
                ]),
              ),
              webhookResourceTypes: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Linear resource types delivered to the webhook.',
                }),
              ),
              webhookUrl: Type.Optional(
                Type.Union([Type.String({ description: 'Linear webhook URL.' }), Type.Null()]),
              ),
              webhookEnabled: Type.Optional(
                Type.Boolean({ description: 'Whether the Linear webhook is enabled.' }),
              ),
              createdAt: Type.Optional(
                Type.String({ description: 'Linear OAuth application creation timestamp.' }),
              ),
              updatedAt: Type.Optional(
                Type.String({ description: 'Linear OAuth application update timestamp.' }),
              ),
            },
            { additionalProperties: false, description: 'Linear OAuth application metadata.' },
          ),
        ),
        extras: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        apiToken: Type.String({
          description: 'Linq partner API token for the shared line.',
          writeOnly: true,
        }),
        phoneNumbers: Type.Optional(
          Type.Array(Type.String({ pattern: '^\\\\+[1-9]\\\\d{1,14}$' })),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        consumerKey: Type.String({ description: 'Salesforce connected app consumer key.' }),
        consumerSecret: Type.String({
          description: 'Salesforce connected app consumer secret.',
          writeOnly: true,
        }),
        loginHost: Type.String({
          description: 'Salesforce login host, such as login.salesforce.com.',
        }),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        apiKeyId: Type.String({ description: 'Sendblue API key id (`sb-api-key-id`).' }),
        apiSecretKey: Type.String({
          description: 'Sendblue API secret key (`sb-api-secret-key`).',
          writeOnly: true,
        }),
        phoneNumbers: Type.Optional(
          Type.Array(Type.String({ pattern: '^\\\\+[1-9]\\\\d{1,14}$' }), {
            description:
              "E.164 Sendblue lines this connector sends and receives on. Used as the connector's display name, and the only lines its webhooks are registered for; an empty array clears them, which also removes the webhook subscription.",
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        appId: Type.String({ description: 'Slack app ID.' }),
        appName: Type.String({ description: 'Slack app display name.' }),
        clientId: Type.String({ description: 'OAuth client ID assigned by Slack.' }),
        clientSecret: Type.String({
          description: 'Slack app OAuth client secret.',
          writeOnly: true,
        }),
        slackTeam: Type.Optional(
          Type.Object(
            {
              id: Type.String({ description: 'Slack workspace ID.' }),
              name: Type.Optional(Type.String({ description: 'Slack workspace name.' })),
              domain: Type.Optional(Type.String({ description: 'Slack workspace domain.' })),
            },
            { additionalProperties: false, description: 'Slack workspace metadata.' },
          ),
        ),
        signingSecret: Type.Optional(
          Type.String({ description: 'Slack request signing secret.', writeOnly: true }),
        ),
        verificationToken: Type.Optional(
          Type.String({ description: 'Legacy Slack webhook verification token.', writeOnly: true }),
        ),
        botScopes: Type.Optional(
          Type.Array(Type.String(), {
            description: 'OAuth scopes requested for Slack bot tokens.',
          }),
        ),
        userScopes: Type.Optional(
          Type.Array(Type.String(), {
            description: 'OAuth scopes requested for Slack user tokens.',
          }),
        ),
        slashCommands: Type.Optional(
          Type.Array(
            Type.Object(
              {
                command: Type.String({
                  pattern: '^\\\\/',
                  maxLength: 32,
                  description: 'Slash command including its leading slash.',
                }),
                description: Type.String({
                  maxLength: 2000,
                  description: 'Description shown for the slash command in Slack.',
                }),
                usageHint: Type.Optional(
                  Type.String({
                    maxLength: 1000,
                    description: 'Optional usage hint shown for the slash command.',
                  }),
                ),
                shouldEscape: Type.Optional(
                  Type.Boolean({ description: 'Whether Slack should escape command arguments.' }),
                ),
              },
              { additionalProperties: false },
            ),
            { maxItems: 50, description: 'Slash commands configured for the managed Slack app.' },
          ),
        ),
        shortcuts: Type.Optional(
          Type.Array(
            Type.Object(
              {
                type: Type.Union([Type.Literal('global'), Type.Literal('message')], {
                  description: 'Where Slack exposes the shortcut.',
                }),
                name: Type.String({ description: 'Shortcut display name.' }),
                callbackId: Type.String({
                  maxLength: 255,
                  description: 'Identifier included in the shortcut callback.',
                }),
                description: Type.String({
                  maxLength: 150,
                  description: 'Description shown for the shortcut in Slack.',
                }),
              },
              { additionalProperties: false },
            ),
            {
              maxItems: 10,
              description: 'Global and message shortcuts configured for the Slack app.',
            },
          ),
        ),
        appHome: Type.Optional(
          Type.Object(
            {
              homeTabEnabled: Type.Optional(
                Type.Boolean({
                  description:
                    'Enable the Home tab for views.publish. Defaults to false for new apps.',
                }),
              ),
              messagesTabEnabled: Type.Optional(
                Type.Boolean({
                  description: 'Enable the Messages tab. Defaults to true for new apps.',
                }),
              ),
              messagesTabReadOnlyEnabled: Type.Optional(
                Type.Boolean({
                  description: 'Make the Messages tab read-only. Defaults to false for new apps.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'App Home settings for the managed Slack app. Updates preserve omitted settings.',
            },
          ),
        ),
        richPreviews: Type.Optional(
          Type.Object(
            {
              isActive: Type.Optional(
                Type.Boolean({
                  description: 'Enable Work Object previews. Defaults to false for new apps.',
                }),
              ),
              entityTypes: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Entity types to preview. An empty array clears the configured types.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Work Object preview settings for the managed Slack app. Updates preserve omitted settings.',
            },
          ),
        ),
        codeChannels: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({
                  description:
                    'Enable Slack code channels. Adds the code_channels:manage bot scope and, with triggers, the agent_session_stopped and message.session events. Defaults to false for new apps.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Code channel settings for the managed Slack app. Updates preserve omitted settings.',
            },
          ),
        ),
        extras: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        clientName: Type.Optional(Type.String({ description: 'Snowflake OAuth client name.' })),
        accountIdentifier: Type.String({ description: 'Snowflake account identifier.' }),
        defaultSessionRole: Type.Optional(
          Type.String({ description: 'Default Snowflake role for created sessions.' }),
        ),
        extras: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        clientName: Type.Optional(Type.String({ description: 'Snowflake client name.' })),
        accountIdentifier: Type.Optional(
          Type.String({ description: 'Snowflake account identifier.' }),
        ),
        extras: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        projectId: Type.String({ description: 'Photon project ID.' }),
        projectSecret: Type.String({ description: 'Photon project secret.', writeOnly: true }),
        webhookSecret: Type.Optional(
          Type.String({ description: 'Photon webhook verification secret.', writeOnly: true }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Any(),
  ],
  {
    ref: 'ConnectConnectorCreateData',
    description:
      'Provider configuration. With type, provide the complete configuration for that type. With service and connectionMethod, provide only credentials and preferences; Connect supplies the type, endpoints, templates, and defaults. Other connector types accept an arbitrary object.',
  },
)

export type ConnectConnectorCreateData = Static<typeof ConnectConnectorCreateDataSchema>

// FIXME: JSON Schema `not` is not enforced by this generator; TypeBox v1 has no runtime `Type.Not` and `Value.Check` ignores the keyword (the schema is generated without it)
export const ConnectCreateConnectorRequestSchema = Type.Union([Type.Any(), Type.Any()], {
  ref: 'ConnectCreateConnectorRequest',
  description:
    'Create a connector with full provider configuration or with a known service connection method.',
})

export type ConnectCreateConnectorRequest = Static<typeof ConnectCreateConnectorRequestSchema>

export const ConnectReconsentSchema = Type.Object(
  {
    scope: Type.Literal('user', {
      description:
        'The affected authorization scope. user means each affected user must authorize again.',
    }),
  },
  {
    ref: 'ConnectReconsent',
    description:
      "Existing authorizations no longer cover the connector's configured scopes, so they must be re-authorized.",
  },
)

export type ConnectReconsent = Static<typeof ConnectReconsentSchema>

export const ConnectServiceSyncErrorSchema = Type.Object(
  {
    fields: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Connector fields that caused the synchronization error.',
      }),
    ),
    message: Type.String({ description: 'Human-readable provider synchronization error.' }),
    vendor: Type.Optional(
      Type.Any({ description: 'Provider-specific error details that are safe to expose.' }),
    ),
  },
  {
    ref: 'ConnectServiceSyncError',
    description: 'Provider synchronization errors, when synchronization is required.',
  },
)

export type ConnectServiceSyncError = Static<typeof ConnectServiceSyncErrorSchema>

export const ConnectServiceSyncSchema = Type.Object(
  {
    errors: Type.Optional(
      Type.Array(ConnectServiceSyncErrorSchema, {
        description:
          'Provider synchronization errors. Present when serviceSync.status is required.',
      }),
    ),
    status: Type.Union([Type.Literal('done'), Type.Literal('required')], {
      description:
        'done means the external service was updated. required means the Vercel update was saved, but provider-side configuration still needs attention.',
    }),
  },
  { ref: 'ConnectServiceSync', description: 'Provider-side configuration synchronization result.' },
)

export type ConnectServiceSync = Static<typeof ConnectServiceSyncSchema>

export const ConnectConnectorUpdateResultSchema = Type.Object(
  {
    connector: ConnectConnectorSchema,
    reconsentNeeded: Type.Optional(ConnectReconsentSchema),
    reinstallNeeded: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'When true, prompt a team owner or administrator to reinstall the connector before relying on the change.',
      }),
    ),
    serviceSync: Type.Optional(ConnectServiceSyncSchema),
    uninstallNeeded: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'When true, scopes were removed. The provider keeps scopes it already granted, so remove the app from the provider workspace and install it again before the removal takes effect. Reinstalling alone does not remove scopes.',
      }),
    ),
  },
  {
    ref: 'ConnectConnectorUpdateResult',
    description: 'Updated connector and any required provider follow-up actions.',
  },
)

export type ConnectConnectorUpdateResult = Static<typeof ConnectConnectorUpdateResultSchema>

export const ConnectConnectorUpdateDataSchema = Type.Union(
  [
    Type.Object(
      {
        serverUrl: Type.Optional(
          Type.String({ description: 'Authorization server base URL used for discovery.' }),
        ),
        serverConfig: Type.Optional(
          Type.Object(
            {
              issuer: Type.Optional(
                Type.String({ description: 'Authorization server issuer URL.' }),
              ),
              authorization_endpoint: Type.Optional(
                Type.String({ description: 'OAuth authorization endpoint URL.' }),
              ),
              token_endpoint: Type.Optional(
                Type.String({ description: 'OAuth token endpoint URL.' }),
              ),
              userinfo_endpoint: Type.Optional(
                Type.String({ description: 'OpenID Connect UserInfo endpoint URL.' }),
              ),
              jwks_uri: Type.Optional(
                Type.String({ description: 'URL of the authorization server JSON Web Key Set.' }),
              ),
              jwks: Type.Optional(
                Type.Object(
                  {
                    keys: Type.Array(
                      Type.Object({
                        kty: Type.String({ description: 'JSON Web Key type.' }),
                        kid: Type.Optional(
                          Type.String({ description: 'JSON Web Key identifier.' }),
                        ),
                        use: Type.Optional(
                          Type.Union([Type.Literal('sig'), Type.Literal('enc')], {
                            description: 'Intended key use: signing or encryption.',
                          }),
                        ),
                        key_ops: Type.Optional(
                          Type.Array(Type.String(), {
                            description: 'Operations permitted for this key.',
                          }),
                        ),
                        alg: Type.Optional(
                          Type.String({ description: 'Algorithm intended for this key.' }),
                        ),
                      }),
                      { description: 'JSON Web Keys published by the authorization server.' },
                    ),
                  },
                  { description: 'Inline authorization server JSON Web Key Set.' },
                ),
              ),
              revocation_endpoint: Type.Optional(
                Type.String({ description: 'OAuth token revocation endpoint URL.' }),
              ),
              introspection_endpoint: Type.Optional(
                Type.String({ description: 'OAuth token introspection endpoint URL.' }),
              ),
              end_session_endpoint: Type.Optional(
                Type.String({ description: 'OpenID Connect session termination endpoint URL.' }),
              ),
              device_authorization_endpoint: Type.Optional(
                Type.String({ description: 'OAuth device authorization endpoint URL.' }),
              ),
              registration_endpoint: Type.Optional(
                Type.String({ description: 'OAuth dynamic client registration endpoint URL.' }),
              ),
              response_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OAuth response types supported by the server.',
                }),
              ),
              token_endpoint_auth_methods_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Token endpoint client authentication methods supported by the server.',
                }),
              ),
              token_endpoint_auth_signing_alg_values_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Signing algorithms supported for token endpoint authentication.',
                }),
              ),
              scopes_supported: Type.Optional(
                Type.Array(Type.String(), { description: 'OAuth scopes supported by the server.' }),
              ),
              grant_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OAuth grant types supported by the server.',
                }),
              ),
              authorization_grant_profiles_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Supported authorization grant profiles. urn:ietf:params:oauth:grant-profile:id-jag advertises XAA resource support.',
                }),
              ),
              identity_chaining_requested_token_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Token types supported for identity chaining. urn:ietf:params:oauth:token-type:id-jag advertises XAA IdP support.',
                }),
              ),
              response_modes_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OAuth response modes supported by the server.',
                }),
              ),
              subject_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OpenID Connect subject identifier types supported by the server.',
                }),
              ),
              id_token_signing_alg_values_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Signing algorithms supported for ID tokens.',
                }),
              ),
              id_token_encryption_alg_values_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Key management algorithms supported for encrypted ID tokens.',
                }),
              ),
              id_token_encryption_enc_values_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Content encryption algorithms supported for encrypted ID tokens.',
                }),
              ),
              claim_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OpenID Connect claim value types supported by the server.',
                }),
              ),
              claims_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Claims that the authorization server can return.',
                }),
              ),
              code_challenge_methods_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'PKCE code challenge methods supported by the server.',
                }),
              ),
              prompt_values_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Authorization prompt values supported by the server.',
                }),
              ),
              claims_parameter_supported: Type.Optional(
                Type.Boolean({
                  description: 'Whether authorization requests can use the claims parameter.',
                }),
              ),
              request_parameter_supported: Type.Optional(
                Type.Boolean({
                  description: 'Whether authorization requests can use signed request objects.',
                }),
              ),
              request_uri_parameter_supported: Type.Optional(
                Type.Boolean({
                  description: 'Whether authorization requests can use request_uri.',
                }),
              ),
              require_request_uri_registration: Type.Optional(
                Type.Boolean({
                  description: 'Whether request_uri values must be registered in advance.',
                }),
              ),
              service_documentation: Type.Optional(
                Type.String({ description: 'Authorization server documentation URL.' }),
              ),
              op_policy_uri: Type.Optional(
                Type.String({ description: 'Authorization server privacy policy URL.' }),
              ),
              op_tos_uri: Type.Optional(
                Type.String({ description: 'Authorization server terms of service URL.' }),
              ),
              logo_uri: Type.Optional(
                Type.String({ description: 'Authorization server logo URL.' }),
              ),
              client_id_metadata_document_supported: Type.Optional(
                Type.Boolean({
                  description: 'Whether the server supports OAuth client ID metadata documents.',
                }),
              ),
              authorization_details_types_supported: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'OAuth authorization-detail types supported by the server.',
                }),
              ),
            },
            {
              description:
                'Authorization server metadata. Values override discovered metadata. Empty known string fields remove their stored overrides.',
              default: {},
            },
          ),
        ),
        clientId: Type.Optional(Type.String({ description: 'OAuth client ID.' })),
        clientName: Type.Optional(Type.String({ description: 'OAuth client name.' })),
        clientSecret: Type.Optional(
          Type.String({
            description:
              'OAuth client secret. On update, an empty string removes the stored secret. An update that changes the authorization server also removes it unless the same update sends a new one.',
            writeOnly: true,
          }),
        ),
        tokenEndpointAuthMethod: Type.Optional(
          Type.String({
            description:
              'OAuth token endpoint authentication method. Common values are client_secret_post, client_secret_basic, none, and private_key_jwt. If omitted, Vercel selects a supported method from serverConfig and otherwise uses client_secret_post.',
          }),
        ),
        responseType: Type.Optional(
          Type.String({
            description:
              'OAuth authorization response type. Defaults to code. Other provider-supported values are accepted. An empty string clears the configured type.',
          }),
        ),
        pkceRequired: Type.Optional(
          Type.Boolean({ description: 'Whether user authorization must use PKCE.' }),
        ),
        codeChallengeMethod: Type.Optional(
          Type.String({
            description:
              'PKCE code challenge method. Supported values are S256 and plain. Vercel prefers S256 when the provider supports it. An empty string clears the configured method.',
          }),
        ),
        userAuthorization: Type.Optional(
          Type.Object(
            {
              enabled: Type.Boolean({ description: 'Whether this OAuth grant is enabled.' }),
              scopes: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
            },
            { additionalProperties: false, description: 'User authorization grant settings.' },
          ),
        ),
        refreshTokens: Type.Optional(
          Type.Object(
            { enabled: Type.Boolean({ description: 'Whether this OAuth grant is enabled.' }) },
            { additionalProperties: false, description: 'Refresh token settings.' },
          ),
        ),
        clientCredentials: Type.Optional(
          Type.Object(
            {
              enabled: Type.Boolean({ description: 'Whether this OAuth grant is enabled.' }),
              scopes: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
            },
            { additionalProperties: false, description: 'Client credentials grant settings.' },
          ),
        ),
        forwardedClaims: Type.Optional(
          Type.Object(
            {
              idToken: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'ID token claim names that Connect can expose.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Allow-list of extra claims to propagate, keyed by source (idToken). Only claims named here and present in that source are exposed.',
            },
          ),
        ),
        defaultAudience: Type.Optional(
          Type.String({
            description:
              'Default audience used when a token request omits one. An empty string clears the default.',
          }),
        ),
        defaultResource: Type.Optional(
          Type.String({
            description:
              'Default RFC 8707 resource sent on authorization and token requests when a token request omits one. An empty string clears the default.',
          }),
        ),
        defaultTokenExpiresIn: Type.Optional(
          Type.Number({
            minimum: 60,
            description:
              'Default token lifetime in seconds to use when the token response omits expires_in.',
          }),
        ),
        authorizationUrlParams: Type.Optional(
          Type.Record(Type.String(), Type.String(), {
            description: 'Extra query parameters added to authorization URLs.',
          }),
        ),
        jwtBearer: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({ description: 'Whether JWT bearer grants are enabled.' }),
              ),
              scopes: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
              sub: Type.Optional(Type.String({ description: 'Default JWT subject claim.' })),
              iss: Type.Optional(Type.String({ description: 'Default JWT issuer claim.' })),
              aud: Type.Optional(Type.String({ description: 'Default JWT audience claim.' })),
              additionalClaims: Type.Optional(
                Type.Record(Type.String(), Type.Any(), {
                  description: 'Additional claims included in generated JWT assertions.',
                }),
              ),
              ttl: Type.Optional(
                Type.Number({ exclusiveMinimum: 0, description: 'JWT lifetime in seconds.' }),
              ),
              useClientCredentials: Type.Optional(
                Type.Boolean({
                  description: 'Whether JWT bearer requests also use client credentials.',
                }),
              ),
            },
            { additionalProperties: false, description: 'JWT bearer grant settings.' },
          ),
        ),
        clientAssertion: Type.Optional(
          Type.Object(
            {
              type: Type.Optional(
                Type.String({
                  description:
                    'OAuth client assertion type. Defaults to urn:ietf:params:oauth:client-assertion-type:jwt-bearer. An empty string clears the configured type.',
                }),
              ),
              ttl: Type.Optional(
                Type.Number({
                  exclusiveMinimum: 0,
                  description: 'Client assertion lifetime in seconds.',
                }),
              ),
              claims: Type.Optional(
                Type.Record(Type.String(), Type.Any(), {
                  description: 'Additional claims included in the client assertion.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description: '`private_key_jwt` client assertion settings.',
            },
          ),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        toDelete: Type.Optional(
          Type.Array(Type.String(), { description: 'Stored API key value IDs to delete.' }),
        ),
        toAdd: Type.Optional(
          Type.Array(
            Type.Object(
              {
                value: Type.String({ description: 'API key value.', writeOnly: true }),
                scope: Type.Optional(
                  Type.String({ description: 'Optional scope associated with the API key value.' }),
                ),
                expiresAt: Type.Optional(
                  Type.Integer({
                    exclusiveMinimum: 0,
                    description: 'The timestamp when the API key value expires in milliseconds.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            { description: 'API key values to add.' },
          ),
        ),
        toUpdate: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({ description: 'Stored API key value ID.' }),
                value: Type.Optional(
                  Type.Union([Type.String(), Type.String()], {
                    description: 'Replacement API key value. Use null to keep the stored value.',
                    writeOnly: true,
                  }),
                ),
                scope: Type.Optional(
                  Type.Union([Type.String(), Type.String()], {
                    description: 'Replacement scope. Use null to remove the scope.',
                  }),
                ),
                expiresAt: Type.Optional(
                  Type.Union([Type.Integer({ exclusiveMinimum: 0 }), Type.String()], {
                    description: 'The timestamp when the API key value expires in milliseconds.',
                  }),
                ),
              },
              { additionalProperties: false },
            ),
            { description: 'Existing API key values to update.' },
          ),
        ),
        instructions: Type.Optional(
          Type.Union([Type.String({ maxLength: 4000 }), Type.String()], {
            description:
              'Markdown instructions shown to each user on the authorization screen, explaining how to obtain the key they should paste.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        appId: Type.Optional(
          Type.Integer({ exclusiveMinimum: 0, description: 'GitHub App numeric ID.' }),
        ),
        appSlug: Type.Optional(Type.String({ description: 'GitHub App slug.' })),
        appName: Type.Optional(Type.String({ description: 'GitHub App display name.' })),
        clientId: Type.Optional(Type.String({ description: 'GitHub App OAuth client ID.' })),
        owner: Type.Optional(
          Type.Object(
            {
              type: Type.Union(
                [
                  Type.Literal('user'),
                  Type.Literal('organization'),
                  Type.Literal('User'),
                  Type.Literal('Organization'),
                ],
                { description: 'GitHub App owner type.' },
              ),
              id: Type.Integer({ description: 'GitHub App owner numeric ID.' }),
              slug: Type.String({ description: 'GitHub App owner login.' }),
              name: Type.Optional(Type.String({ description: 'GitHub App owner display name.' })),
            },
            { additionalProperties: false, description: 'GitHub App owner.' },
          ),
        ),
        clientSecret: Type.Optional(
          Type.String({ description: 'GitHub App OAuth client secret.', writeOnly: true }),
        ),
        privateKeyPem: Type.Optional(
          Type.String({ description: 'GitHub App private key in PEM format.', writeOnly: true }),
        ),
        webhookSecret: Type.Optional(
          Type.String({ description: 'GitHub App webhook secret.', writeOnly: true }),
        ),
        extras: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        appId: Type.Optional(Type.String({ description: 'Linear application ID.' })),
        appName: Type.Optional(Type.String({ description: 'Linear application name.' })),
        clientId: Type.Optional(Type.String({ description: 'Linear OAuth client ID.' })),
        clientSecret: Type.Optional(
          Type.String({ description: 'Linear OAuth client secret.', writeOnly: true }),
        ),
        webhookSecret: Type.Optional(
          Type.String({ description: 'Linear webhook verification secret.', writeOnly: true }),
        ),
        appScopes: Type.Optional(
          Type.Array(Type.String(), {
            description: 'OAuth scopes requested for Linear application tokens.',
          }),
        ),
        userScopes: Type.Optional(
          Type.Array(Type.String(), {
            description: 'OAuth scopes requested for Linear user tokens.',
          }),
        ),
        ownerOrganization: Type.Optional(
          Type.Object(
            {
              id: Type.String({ description: 'Linear organization ID.' }),
              slug: Type.String({ description: 'Linear organization slug.' }),
              name: Type.String({ description: 'Linear organization name.' }),
              logoUrl: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear organization logo URL.' }),
                  Type.Null(),
                ]),
              ),
            },
            {
              additionalProperties: false,
              description: 'Linear organization that owns the OAuth application.',
            },
          ),
        ),
        application: Type.Optional(
          Type.Object(
            {
              id: Type.String({ description: 'Linear OAuth application ID.' }),
              clientId: Type.String({ description: 'Linear OAuth client ID.' }),
              name: Type.String({ description: 'Linear OAuth application name.' }),
              description: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear OAuth application description.' }),
                  Type.Null(),
                ]),
              ),
              developer: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear OAuth application developer name.' }),
                  Type.Null(),
                ]),
              ),
              developerUrl: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear OAuth application developer URL.' }),
                  Type.Null(),
                ]),
              ),
              imageUrl: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear OAuth application image URL.' }),
                  Type.Null(),
                ]),
              ),
              redirectUris: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Registered redirect URIs for the Linear OAuth application.',
                }),
              ),
              distribution: Type.Optional(
                Type.Union([
                  Type.String({ description: 'Linear OAuth application distribution mode.' }),
                  Type.Null(),
                ]),
              ),
              webhookResourceTypes: Type.Optional(
                Type.Array(Type.String(), {
                  description: 'Linear resource types delivered to the webhook.',
                }),
              ),
              webhookUrl: Type.Optional(
                Type.Union([Type.String({ description: 'Linear webhook URL.' }), Type.Null()]),
              ),
              webhookEnabled: Type.Optional(
                Type.Boolean({ description: 'Whether the Linear webhook is enabled.' }),
              ),
              createdAt: Type.Optional(
                Type.String({ description: 'Linear OAuth application creation timestamp.' }),
              ),
              updatedAt: Type.Optional(
                Type.String({ description: 'Linear OAuth application update timestamp.' }),
              ),
            },
            { additionalProperties: false, description: 'Linear OAuth application metadata.' },
          ),
        ),
        extras: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        consumerKey: Type.Optional(
          Type.String({ description: 'Salesforce connected app consumer key.' }),
        ),
        consumerSecret: Type.Optional(
          Type.String({
            description: 'Salesforce connected app consumer secret.',
            writeOnly: true,
          }),
        ),
        loginHost: Type.Optional(
          Type.String({ description: 'Salesforce login host, such as login.salesforce.com.' }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        appId: Type.Optional(Type.String({ description: 'Slack app ID.' })),
        appName: Type.Optional(Type.String({ description: 'Slack app display name.' })),
        clientId: Type.Optional(Type.String({ description: 'Slack app OAuth client ID.' })),
        clientSecret: Type.Optional(
          Type.String({ description: 'Slack app OAuth client secret.', writeOnly: true }),
        ),
        slackTeam: Type.Optional(
          Type.Object(
            {
              id: Type.String({ description: 'Slack workspace ID.' }),
              name: Type.Optional(Type.String({ description: 'Slack workspace name.' })),
              domain: Type.Optional(Type.String({ description: 'Slack workspace domain.' })),
            },
            { additionalProperties: false, description: 'Slack workspace metadata.' },
          ),
        ),
        signingSecret: Type.Optional(
          Type.String({ description: 'Slack request signing secret.', writeOnly: true }),
        ),
        verificationToken: Type.Optional(
          Type.String({ description: 'Legacy Slack webhook verification token.', writeOnly: true }),
        ),
        botScopes: Type.Optional(
          Type.Array(Type.String(), {
            description: 'OAuth scopes requested for Slack bot tokens.',
          }),
        ),
        userScopes: Type.Optional(
          Type.Array(Type.String(), {
            description: 'OAuth scopes requested for Slack user tokens.',
          }),
        ),
        slashCommands: Type.Optional(
          Type.Array(
            Type.Object(
              {
                command: Type.String({
                  pattern: '^\\\\/',
                  maxLength: 32,
                  description: 'Slash command including its leading slash.',
                }),
                description: Type.String({
                  maxLength: 2000,
                  description: 'Description shown for the slash command in Slack.',
                }),
                usageHint: Type.Optional(
                  Type.String({
                    maxLength: 1000,
                    description: 'Optional usage hint shown for the slash command.',
                  }),
                ),
                shouldEscape: Type.Optional(
                  Type.Boolean({ description: 'Whether Slack should escape command arguments.' }),
                ),
              },
              { additionalProperties: false },
            ),
            { maxItems: 50, description: 'Slash commands configured for the managed Slack app.' },
          ),
        ),
        shortcuts: Type.Optional(
          Type.Array(
            Type.Object(
              {
                type: Type.Union([Type.Literal('global'), Type.Literal('message')], {
                  description: 'Where Slack exposes the shortcut.',
                }),
                name: Type.String({ description: 'Shortcut display name.' }),
                callbackId: Type.String({
                  maxLength: 255,
                  description: 'Identifier included in the shortcut callback.',
                }),
                description: Type.String({
                  maxLength: 150,
                  description: 'Description shown for the shortcut in Slack.',
                }),
              },
              { additionalProperties: false },
            ),
            {
              maxItems: 10,
              description: 'Global and message shortcuts configured for the Slack app.',
            },
          ),
        ),
        appHome: Type.Optional(
          Type.Object(
            {
              homeTabEnabled: Type.Optional(
                Type.Boolean({
                  description:
                    'Enable the Home tab for views.publish. Defaults to false for new apps.',
                }),
              ),
              messagesTabEnabled: Type.Optional(
                Type.Boolean({
                  description: 'Enable the Messages tab. Defaults to true for new apps.',
                }),
              ),
              messagesTabReadOnlyEnabled: Type.Optional(
                Type.Boolean({
                  description: 'Make the Messages tab read-only. Defaults to false for new apps.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'App Home settings for the managed Slack app. Updates preserve omitted settings.',
            },
          ),
        ),
        richPreviews: Type.Optional(
          Type.Object(
            {
              isActive: Type.Optional(
                Type.Boolean({
                  description: 'Enable Work Object previews. Defaults to false for new apps.',
                }),
              ),
              entityTypes: Type.Optional(
                Type.Array(Type.String(), {
                  description:
                    'Entity types to preview. An empty array clears the configured types.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Work Object preview settings for the managed Slack app. Updates preserve omitted settings.',
            },
          ),
        ),
        codeChannels: Type.Optional(
          Type.Object(
            {
              enabled: Type.Optional(
                Type.Boolean({
                  description:
                    'Enable Slack code channels. Adds the code_channels:manage bot scope and, with triggers, the agent_session_stopped and message.session events. Defaults to false for new apps.',
                }),
              ),
            },
            {
              additionalProperties: false,
              description:
                'Code channel settings for the managed Slack app. Updates preserve omitted settings.',
            },
          ),
        ),
        extras: Type.Optional(
          Type.Record(Type.String(), Type.Any(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        accountIdentifier: Type.Optional(
          Type.String({ description: 'Snowflake account identifier.' }),
        ),
        defaultSessionRole: Type.Optional(
          Type.String({ description: 'Default Snowflake role for created sessions.' }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        accountIdentifier: Type.Optional(
          Type.String({ description: 'Snowflake account identifier.' }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        apiToken: Type.Optional(
          Type.String({
            description: 'Linq partner API token for the shared line.',
            writeOnly: true,
          }),
        ),
        phoneNumbers: Type.Optional(
          Type.Array(Type.String({ pattern: '^\\\\+[1-9]\\\\d{1,14}$' })),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        apiKeyId: Type.Optional(
          Type.String({ description: 'Sendblue API key id (`sb-api-key-id`).' }),
        ),
        apiSecretKey: Type.Optional(
          Type.String({
            description: 'Sendblue API secret key (`sb-api-secret-key`).',
            writeOnly: true,
          }),
        ),
        phoneNumbers: Type.Optional(
          Type.Array(Type.String({ pattern: '^\\\\+[1-9]\\\\d{1,14}$' }), {
            description:
              "E.164 Sendblue lines this connector sends and receives on. Used as the connector's display name, and the only lines its webhooks are registered for; an empty array clears them, which also removes the webhook subscription.",
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        projectSecret: Type.Optional(
          Type.String({ description: 'Photon project secret.', writeOnly: true }),
        ),
        webhookSecret: Type.Optional(
          Type.String({ description: 'Photon webhook verification secret.', writeOnly: true }),
        ),
        repairWebhook: Type.Optional(
          Type.Boolean({ description: 'Whether Connect should recreate the Photon webhook.' }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Any(),
  ],
  {
    ref: 'ConnectConnectorUpdateData',
    description: 'Provider configuration fields for the connector type.',
  },
)

export type ConnectConnectorUpdateData = Static<typeof ConnectConnectorUpdateDataSchema>

export const ConnectUpdateConnectorRequestSchema = Type.Object(
  {
    triggers: Type.Optional(
      Type.Boolean({ description: 'Whether the triggers are enabled for this connector.' }),
    ),
    triggerVerificationInput: Type.Optional(
      Type.Any({
        description:
          'Plaintext verification inputs, validated by the trigger driver and encrypted into stored triggerData. An empty object makes no changes.',
      }),
    ),
    triggerRegistrationInput: Type.Optional(
      Type.Any({
        description:
          'Additional registration inputs, validated by the trigger driver. Requires triggers: true. Shared verification credentials are read from triggerData.',
      }),
    ),
    events: Type.Optional(
      Type.Array(Type.String(), { description: 'Default trigger events for this connector.' }),
    ),
    mcpEventsUiVisibility: Type.Optional(
      Type.Union([Type.Literal('auto'), Type.Literal('show'), Type.Literal('hide')], {
        description:
          'MCP Events dashboard visibility. Auto (the default) shows the UI after the first successful delivery. Show and hide persist regardless of future deliveries. This does not enable or disable event delivery.',
      }),
    ),
    data: Type.Optional(ConnectConnectorUpdateDataSchema),
    icon: Type.Optional(
      Type.String({
        pattern: '^[0-9a-fA-F]{40}$',
        description:
          "SHA-1 digest of a PNG or JPEG icon that is at least 640 by 640 pixels. This field does not accept a URL or image bytes.\n\nFirst compute the digest and upload the raw image with [POST /v2/files](https://vercel.com/docs/rest-api/deployments/upload-deployment-files). Send `Content-Length` and the same 40-character digest in `x-vercel-digest`. Then set `icon` to that digest.\n\n```js\nimport { createHash } from 'node:crypto';\nimport { readFile } from 'node:fs/promises';\n\nconst VERCEL_TOKEN = process.env.VERCEL_TOKEN;\nconst connectorId = 'scl_...';\nconst bytes = await readFile('icon.png');\nconst digest = createHash('sha1').update(bytes).digest('hex');\n\nawait fetch('https://api.vercel.com/v2/files', {\n  method: 'POST',\n  headers: {\n    Authorization: `Bearer ${VERCEL_TOKEN}`,\n    'Content-Type': 'application/octet-stream',\n    'Content-Length': String(bytes.length),\n    'x-vercel-digest': digest,\n  },\n  body: bytes,\n});\n\nawait fetch(`https://api.vercel.com/v2/connect/connectors/${connectorId}`, {\n  method: 'PATCH',\n  headers: {\n    Authorization: `Bearer ${VERCEL_TOKEN}`,\n    'Content-Type': 'application/json',\n  },\n  body: JSON.stringify({ icon: digest }),\n});\n```\n",
      }),
    ),
    backgroundColor: Type.Optional(Type.String()),
    accentColor: Type.Optional(Type.String()),
    uid: Type.Optional(
      Type.String({
        description:
          'Full team- or organization-scoped UID, such as `slack/my-bot`. It cannot contain whitespace, `%`, `#`, control characters, or Vercel-owned namespaces. Changing it breaks callers that use the old UID. The stable connector ID does not change.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Display name for the connector. It is trimmed and cannot be empty or contain control characters.',
      }),
    ),
  },
  {
    ref: 'ConnectUpdateConnectorRequest',
    additionalProperties: false,
    minProperties: 1,
    description: 'Connector fields to update.',
  },
)

export type ConnectUpdateConnectorRequest = Static<typeof ConnectUpdateConnectorRequestSchema>

export const ConnectTriggerDestinationInputSchema = Type.Union(
  [
    Type.Object(
      {
        projectId: Type.String({
          minLength: 1,
          description: 'Project that receives matching trigger requests.',
        }),
        path: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 2048,
            description:
              'Route path on the linked project that receives forwarded trigger requests.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        projectId: Type.String({
          minLength: 1,
          description: 'Project that receives matching trigger requests.',
        }),
        branch: Type.String({
          minLength: 1,
          maxLength: 250,
          description: 'Git branch used to select a preview deployment.',
        }),
        path: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 2048,
            description:
              'Route path on the linked project that receives forwarded trigger requests.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        projectId: Type.String({
          minLength: 1,
          description: 'Project that receives matching trigger requests.',
        }),
        customEnvironmentId: Type.String({
          pattern: '^env_',
          description: 'Stable custom environment ID that belongs to the destination project.',
        }),
        path: Type.Optional(
          Type.String({
            minLength: 1,
            maxLength: 2048,
            description:
              'Route path on the linked project that receives forwarded trigger requests.',
          }),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  {
    ref: 'ConnectTriggerDestinationInput',
    description:
      'A destination in the complete replacement set. Each destination targets the default deployment, a branch, or a custom environment.',
  },
)

export type ConnectTriggerDestinationInput = Static<typeof ConnectTriggerDestinationInputSchema>

export const ConnectReplaceTriggerDestinationsRequestSchema = Type.Object(
  {
    destinations: Type.Array(ConnectTriggerDestinationInputSchema, {
      maxItems: 3,
      description:
        'Complete replacement set of trigger destinations. An empty array removes all destinations. Connector get and list responses expose the saved set as triggerDestinations.',
    }),
  },
  {
    ref: 'ConnectReplaceTriggerDestinationsRequest',
    additionalProperties: false,
    description: 'Complete replacement set of trigger destinations.',
  },
)

export type ConnectReplaceTriggerDestinationsRequest = Static<
  typeof ConnectReplaceTriggerDestinationsRequestSchema
>

export const ConnectProjectConnectionSchema = Type.Object(
  {
    connectorId: Type.String({
      description: 'Stable `scl_` connector ID, even when the request used a UID.',
    }),
    createdAt: Type.Number({
      description: 'Time when the project connection was created, in epoch milliseconds.',
    }),
    enabledEnvironments: Type.Array(
      Type.Union([
        Type.String(),
        Type.Union([
          Type.Literal('development'),
          Type.Literal('preview'),
          Type.Literal('production'),
        ]),
      ]),
      { description: 'Environments where the connector is enabled for the project.' },
    ),
    project: Type.Object(
      {
        customEnvironments: Type.Optional(
          Type.Array(
            Type.Object(
              {
                id: Type.String({ description: 'Stable custom environment ID.' }),
                slug: Type.String({
                  description: 'Current human-readable custom environment slug.',
                }),
              },
              {
                description:
                  'Custom environments available on the project. This list can include environments where the connector is not enabled.',
              },
            ),
            {
              description:
                'Custom environments available on the project. This list can include environments where the connector is not enabled.',
            },
          ),
        ),
        id: Type.String({
          description: "Same Vercel project ID as the connection's top-level `projectId`.",
        }),
        name: Type.String({ description: 'Current Vercel project name.' }),
      },
      { description: 'Vercel project connected to the connector.' },
    ),
    updatedAt: Type.Number({
      description: 'Time when the project connection was last updated, in epoch milliseconds.',
    }),
  },
  {
    ref: 'ConnectProjectConnection',
    description:
      'A connection between a connector and a Vercel project, including the environments where the connector is enabled.',
  },
)

export type ConnectProjectConnection = Static<typeof ConnectProjectConnectionSchema>

export const ConnectConnectorProjectConnectionListSchema = Type.Object(
  {
    pagination: ConnectPaginationSchema,
    projects: Type.Array(ConnectProjectConnectionSchema, {
      description: 'Project connections in this page.',
    }),
  },
  {
    ref: 'ConnectConnectorProjectConnectionList',
    description: 'Page of projects connected to a connector.',
  },
)

export type ConnectConnectorProjectConnectionList = Static<
  typeof ConnectConnectorProjectConnectionListSchema
>

export const ConnectUpsertProjectConnectionRequestSchema = Type.Object(
  {
    environments: Type.Array(
      Type.Union(
        [
          Type.Union([
            Type.Literal('development'),
            Type.Literal('preview'),
            Type.Literal('production'),
          ]),
          Type.String({ pattern: '^env_' }),
        ],
        {
          description:
            'A built-in environment name or the stable env_* ID of a custom environment.',
        },
      ),
      {
        minItems: 1,
        description:
          'One or more built-in environment names or stable custom environment IDs that belong to the project. Duplicate values are accepted and removed.',
      },
    ),
  },
  {
    ref: 'ConnectUpsertProjectConnectionRequest',
    description: 'Environments enabled for a connector project connection.',
  },
)

export type ConnectUpsertProjectConnectionRequest = Static<
  typeof ConnectUpsertProjectConnectionRequestSchema
>

export const ConnectProjectConnectorConnectionListSchema = Type.Object(
  {
    connectors: Type.Array(ConnectProjectConnectionSchema, {
      description: 'Connector connections in this page.',
    }),
    pagination: ConnectPaginationSchema,
  },
  {
    ref: 'ConnectProjectConnectorConnectionList',
    description: 'Page of connectors connected to a project.',
  },
)

export type ConnectProjectConnectorConnectionList = Static<
  typeof ConnectProjectConnectorConnectionListSchema
>

export const ConnectErrorSchema = Type.Object(
  {
    error: Type.Object(
      {
        code: Type.String({ description: 'Stable machine-readable error code.' }),
        message: Type.String({ description: 'Human-readable error message.' }),
      },
      { description: 'Error details.' },
    ),
  },
  {
    ref: 'ConnectError',
    additionalProperties: false,
    description: 'Error response returned by a Connect API operation.',
  },
)

export type ConnectError = Static<typeof ConnectErrorSchema>

export const ConnectEnvironmentSchema = Type.Union(
  [
    Type.Union([Type.Literal('development'), Type.Literal('preview'), Type.Literal('production')]),
    Type.String({ pattern: '^env_' }),
  ],
  {
    ref: 'ConnectEnvironment',
    description: 'A built-in Vercel environment or a stable custom environment ID.',
  },
)

export type ConnectEnvironment = Static<typeof ConnectEnvironmentSchema>

export const FlagJSONValueSchema = Type.Cyclic(
  {
    FlagJSONValueSchema: Type.Union([
      Type.Union([
        Type.String(),
        Type.Number(),
        Type.Array(Type.Ref('FlagJSONValueSchema')),
        Type.Record(Type.String(), Type.Ref('FlagJSONValueSchema')),
        Type.Union([Type.Literal(false), Type.Literal(true)]),
      ]),
      Type.Null(),
    ]),
  },
  'FlagJSONValueSchema',
  { ref: 'FlagJSONValue' },
)

export type FlagJSONValue = Static<typeof FlagJSONValueSchema>

export const PaginationSchema = Type.Object(
  {
    count: Type.Number({ description: 'Amount of items in the current page.', examples: [20] }),
    next: Type.Union([
      Type.Number({
        description: 'Timestamp that must be used to request the next page.',
        examples: [1540095775951],
      }),
      Type.Null(),
    ]),
    prev: Type.Union([
      Type.Number({
        description: 'Timestamp that must be used to request the previous page.',
        examples: [1540095775951],
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'Pagination',
    description:
      'This object contains information related to the pagination of the current request, including the necessary parameters to get the next or previous page of data.',
  },
)

export type Pagination = Static<typeof PaginationSchema>

export const TldNameSchema = Type.String({ ref: 'TldName', description: 'A valid TLD name' })

export type TldName = Static<typeof TldNameSchema>

export const PropertyKeySchema = Type.Union(
  [
    Type.String(),
    Type.Number(),
    Type.Object(
      { _tag: Type.Literal('symbol'), key: Type.String() },
      {
        additionalProperties: false,
        description: 'an object to be decoded into a globally shared symbol',
      },
    ),
  ],
  { ref: 'PropertyKey' },
)

export type PropertyKey = Static<typeof PropertyKeySchema>

export const IssueSchema = Type.Object(
  {
    path: Type.Array(PropertyKeySchema, {
      description: 'The path to the property where the issue occurred',
    }),
    message: Type.String({ description: 'A descriptive message explaining the issue' }),
  },
  {
    ref: 'Issue',
    additionalProperties: false,
    description: 'Represents an error encountered while parsing a value to match the schema',
  },
)

export type Issue = Static<typeof IssueSchema>

export const HttpApiDecodeErrorSchema = Type.Object(
  { issues: Type.Array(IssueSchema), message: Type.String() },
  {
    ref: 'HttpApiDecodeError',
    additionalProperties: false,
    description: 'The request did not match the expected schema',
  },
)

export type HttpApiDecodeError = Static<typeof HttpApiDecodeErrorSchema>

export const TooManyRequestsSchema = Type.Object(
  {
    status: Type.Literal(429),
    code: Type.Literal('too_many_requests'),
    message: Type.String(),
    retryAfter: Type.Object(
      { value: Type.Number(), str: Type.String() },
      { additionalProperties: false },
    ),
    limit: Type.Object(
      { total: Type.Number(), remaining: Type.Number(), reset: Type.Number() },
      { additionalProperties: false },
    ),
  },
  { ref: 'TooManyRequests', additionalProperties: false },
)

export type TooManyRequests = Static<typeof TooManyRequestsSchema>

export const UnauthorizedSchema = Type.Object(
  {
    status: Type.Literal(401),
    code: Type.Literal('unauthorized'),
    message: Type.String(),
    reason: Type.Optional(Type.String()),
  },
  { ref: 'Unauthorized', additionalProperties: false },
)

export type Unauthorized = Static<typeof UnauthorizedSchema>

export const NotAuthorizedForScopeSchema = Type.Object(
  {
    status: Type.Literal(403),
    code: Type.Literal('not_authorized_for_scope'),
    message: Type.String(),
  },
  { ref: 'NotAuthorizedForScope', additionalProperties: false },
)

export type NotAuthorizedForScope = Static<typeof NotAuthorizedForScopeSchema>

export const InternalServerErrorSchema = Type.Object(
  {
    status: Type.Literal(500),
    code: Type.Literal('internal_server_error'),
    message: Type.String(),
  },
  { ref: 'InternalServerError', additionalProperties: false },
)

export type InternalServerError = Static<typeof InternalServerErrorSchema>

export const TldNotSupportedSchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('tld_not_supported'), message: Type.String() },
  {
    ref: 'TldNotSupported',
    additionalProperties: false,
    description: 'The TLD is not currently supported.',
  },
)

export type TldNotSupported = Static<typeof TldNotSupportedSchema>

export const DomainNameSchema = Type.String({
  ref: 'DomainName',
  description: 'A valid domain name',
})

export type DomainName = Static<typeof DomainNameSchema>

export const NotFoundSchema = Type.Object(
  { status: Type.Literal(404), code: Type.Literal('not_found'), message: Type.String() },
  { ref: 'NotFound', additionalProperties: false },
)

export type NotFound = Static<typeof NotFoundSchema>

export const DomainTooShortSchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('domain_too_short'), message: Type.String() },
  {
    ref: 'DomainTooShort',
    additionalProperties: false,
    description: 'The domain name (excluding the TLD) is too short.',
  },
)

export type DomainTooShort = Static<typeof DomainTooShortSchema>

export const BadRequestSchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('bad_request'), message: Type.String() },
  { ref: 'BadRequest', additionalProperties: false },
)

export type BadRequest = Static<typeof BadRequestSchema>

export const RegistrantFieldSchema = Type.Union(
  [
    Type.Object(
      {
        description: Type.String(),
        required: Type.Boolean(),
        label: Type.Optional(Type.String()),
        validation: Type.Optional(Type.String()),
        required_when: Type.Optional(
          Type.Union([
            Type.String(),
            Type.Object({ value_in: Type.Array(Type.String()) }, { additionalProperties: false }),
          ]),
        ),
        type: Type.Literal('string'),
        options: Type.Optional(
          Type.Array(
            Type.Object(
              {
                value: Type.String(),
                label: Type.String(),
                fields: Type.Optional(Type.Object({})),
              },
              { additionalProperties: false },
            ),
          ),
        ),
        fields: Type.Optional(Type.Object({})),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.String(),
        required: Type.Boolean(),
        label: Type.Optional(Type.String()),
        validation: Type.Optional(Type.String()),
        required_when: Type.Optional(
          Type.Union([
            Type.String(),
            Type.Object({ value_in: Type.Array(Type.String()) }, { additionalProperties: false }),
          ]),
        ),
        type: Type.Literal('enum'),
        options: Type.Array(
          Type.Object(
            { value: Type.String(), label: Type.String(), fields: Type.Optional(Type.Object({})) },
            { additionalProperties: false },
          ),
        ),
        fields: Type.Optional(Type.Object({})),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.String(),
        required: Type.Boolean(),
        label: Type.Optional(Type.String()),
        validation: Type.Optional(Type.String()),
        required_when: Type.Optional(
          Type.Union([
            Type.String(),
            Type.Object({ value_in: Type.Array(Type.String()) }, { additionalProperties: false }),
          ]),
        ),
        type: Type.Literal('acknowledgement'),
        value: Type.Optional(Type.String()),
      },
      { additionalProperties: false },
    ),
    Type.Object(
      {
        description: Type.String(),
        required: Type.Boolean(),
        label: Type.Optional(Type.String()),
        validation: Type.Optional(Type.String()),
        required_when: Type.Optional(
          Type.Union([
            Type.String(),
            Type.Object({ value_in: Type.Array(Type.String()) }, { additionalProperties: false }),
          ]),
        ),
        type: Type.Literal('notice'),
      },
      { additionalProperties: false },
    ),
  ],
  { ref: 'RegistrantField', description: 'Schema definition for registrant fields.' },
)

export type RegistrantField = Static<typeof RegistrantFieldSchema>

export const NonEmptyTrimmedStringSchema = Type.String({
  ref: 'NonEmptyTrimmedString',
  pattern: '^\\S[\\s\\S]*\\S$|^\\S$|^$',
  minLength: 1,
  description: 'a non empty string',
})

export type NonEmptyTrimmedString = Static<typeof NonEmptyTrimmedStringSchema>

export const DomainNotRegisteredSchema = Type.Object(
  {
    status: Type.Literal(400),
    code: Type.Literal('domain_not_registered'),
    message: Type.String(),
  },
  {
    ref: 'DomainNotRegistered',
    additionalProperties: false,
    description: 'The domain is not registered with Vercel.',
  },
)

export type DomainNotRegistered = Static<typeof DomainNotRegisteredSchema>

export const DomainNotFoundSchema = Type.Object(
  { status: Type.Literal(404), code: Type.Literal('domain_not_found'), message: Type.String() },
  {
    ref: 'DomainNotFound',
    additionalProperties: false,
    description: 'The domain was not found in our system.',
  },
)

export type DomainNotFound = Static<typeof DomainNotFoundSchema>

export const DomainCannotBeTransferedOutUntilSchema = Type.Object(
  {
    status: Type.Literal(409),
    code: Type.Literal('domain_cannot_be_transfered_out_until'),
    message: Type.String(),
  },
  {
    ref: 'DomainCannotBeTransferedOutUntil',
    additionalProperties: false,
    description: 'The domain cannot be transfered out until the specified date.',
  },
)

export type DomainCannotBeTransferedOutUntil = Static<typeof DomainCannotBeTransferedOutUntilSchema>

export const ForbiddenSchema = Type.Object(
  { status: Type.Literal(403), code: Type.Literal('forbidden'), message: Type.String() },
  { ref: 'Forbidden', additionalProperties: false },
)

export type Forbidden = Static<typeof ForbiddenSchema>

export const EmailAddressSchema = Type.String({
  ref: 'EmailAddress',
  minLength: 1,
  description: 'A valid RFC 5322 email address',
})

export type EmailAddress = Static<typeof EmailAddressSchema>

export const E164PhoneNumberSchema = Type.String({
  ref: 'E164PhoneNumber',
  pattern: '^(?=(?:\\D*\\d){8,15}$)\\+[1-9]\\d{0,2}\\.?\\d+$',
  minLength: 1,
  description: 'A valid E.164 phone number',
})

export type E164PhoneNumber = Static<typeof E164PhoneNumberSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  description: 'A valid ISO 3166-1 alpha-2 country code',
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const OrderIdSchema = Type.String({ ref: 'OrderId', description: 'A valid order ID' })

export type OrderId = Static<typeof OrderIdSchema>

export const LanguageCodeRequiredSchema = Type.Object(
  {
    status: Type.Literal(400),
    code: Type.Literal('language_code_required'),
    message: Type.String(),
  },
  {
    ref: 'LanguageCodeRequired',
    additionalProperties: false,
    description: 'A language code is required for punycode domains.',
  },
)

export type LanguageCodeRequired = Static<typeof LanguageCodeRequiredSchema>

export const EmojiTldNotSupportedSchema = Type.Object(
  {
    status: Type.Literal(400),
    code: Type.Literal('emoji_tld_not_supported'),
    message: Type.String(),
  },
  {
    ref: 'EmojiTldNotSupported',
    additionalProperties: false,
    description: 'The TLD does not support emoji domain names.',
  },
)

export type EmojiTldNotSupported = Static<typeof EmojiTldNotSupportedSchema>

export const DomainNotAvailableSchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('domain_not_available'), message: Type.String() },
  {
    ref: 'DomainNotAvailable',
    additionalProperties: false,
    description: 'The domain is not available.',
  },
)

export type DomainNotAvailable = Static<typeof DomainNotAvailableSchema>

export const ExpectedPriceMismatchSchema = Type.Object(
  {
    status: Type.Literal(400),
    code: Type.Literal('expected_price_mismatch'),
    message: Type.String(),
  },
  {
    ref: 'ExpectedPriceMismatch',
    additionalProperties: false,
    description: 'The expected price passed does not match the actual price.',
  },
)

export type ExpectedPriceMismatch = Static<typeof ExpectedPriceMismatchSchema>

export const AdditionalContactInfoRequiredSchema = Type.Object(
  {
    status: Type.Literal(400),
    code: Type.Literal('additional_contact_info_required'),
    message: Type.String(),
  },
  {
    ref: 'AdditionalContactInfoRequired',
    additionalProperties: false,
    description: 'Additional contact information is required for the TLD.',
  },
)

export type AdditionalContactInfoRequired = Static<typeof AdditionalContactInfoRequiredSchema>

export const InvalidAdditionalContactInfoSchema = Type.Object(
  {
    status: Type.Literal(400),
    code: Type.Literal('invalid_additional_contact_info'),
    message: Type.String(),
  },
  {
    ref: 'InvalidAdditionalContactInfo',
    additionalProperties: false,
    description: 'Additional contact information provided for the TLD is invalid.',
  },
)

export type InvalidAdditionalContactInfo = Static<typeof InvalidAdditionalContactInfoSchema>

export const OrderTooExpensiveSchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('order_too_expensive'), message: Type.String() },
  {
    ref: 'OrderTooExpensive',
    additionalProperties: false,
    description: 'The total price of the order is too high.',
  },
)

export type OrderTooExpensive = Static<typeof OrderTooExpensiveSchema>

export const DuplicateDomainsSchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('duplicate_domains'), message: Type.String() },
  {
    ref: 'DuplicateDomains',
    additionalProperties: false,
    description: 'Duplicate domains were provided.',
  },
)

export type DuplicateDomains = Static<typeof DuplicateDomainsSchema>

export const TooManyDomainsSchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('too_many_domains'), message: Type.String() },
  {
    ref: 'TooManyDomains',
    additionalProperties: false,
    description: 'The number of domains in the order is too high.',
  },
)

export type TooManyDomains = Static<typeof TooManyDomainsSchema>

export const DNSSECEnabledSchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('dnssec_enabled'), message: Type.String() },
  {
    ref: 'DNSSECEnabled',
    additionalProperties: false,
    description: 'The operation cannot be completed because DNSSEC is enabled for the domain.',
  },
)

export type DNSSECEnabled = Static<typeof DNSSECEnabledSchema>

export const DomainAlreadyOwnedSchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('domain_already_owned'), message: Type.String() },
  {
    ref: 'DomainAlreadyOwned',
    additionalProperties: false,
    description: 'The domain is already owned by another team or user.',
  },
)

export type DomainAlreadyOwned = Static<typeof DomainAlreadyOwnedSchema>

export const DomainNotRenewableSchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('domain_not_renewable'), message: Type.String() },
  {
    ref: 'DomainNotRenewable',
    additionalProperties: false,
    description: 'The domain is not renewable.',
  },
)

export type DomainNotRenewable = Static<typeof DomainNotRenewableSchema>

export const DomainAlreadyRenewingSchema = Type.Object(
  {
    status: Type.Literal(400),
    code: Type.Literal('domain_already_renewing'),
    message: Type.String(),
  },
  {
    ref: 'DomainAlreadyRenewing',
    additionalProperties: false,
    description: 'The domain is already renewing.',
  },
)

export type DomainAlreadyRenewing = Static<typeof DomainAlreadyRenewingSchema>

export const NameserverSchema = Type.String({
  ref: 'Nameserver',
  description: 'A valid nameserver',
})

export type Nameserver = Static<typeof NameserverSchema>

export const ContactVerifiedSchema = Type.Object(
  { verified: Type.Literal(true) },
  {
    ref: 'ContactVerified',
    additionalProperties: false,
    description: 'The registrant contact has been verified.',
  },
)

export type ContactVerified = Static<typeof ContactVerifiedSchema>

export const DateFromStringSchema = Type.String({
  ref: 'DateFromString',
  description: 'a string to be decoded into a Date',
})

export type DateFromString = Static<typeof DateFromStringSchema>

export const ContactPendingVerificationSchema = Type.Object(
  { verified: Type.Literal(false), verifyBy: DateFromStringSchema, email: Type.String() },
  {
    ref: 'ContactPendingVerification',
    additionalProperties: false,
    description:
      'The registrant contact has not yet been verified. The contact must be verified by `verifyBy`, and a verification email is sent to `email`.',
  },
)

export type ContactPendingVerification = Static<typeof ContactPendingVerificationSchema>

export const BoughtTooRecentlySchema = Type.Object(
  { status: Type.Literal(400), code: Type.Literal('bought_too_recently'), message: Type.String() },
  {
    ref: 'BoughtTooRecently',
    additionalProperties: false,
    description: 'The domain was bought too recently to determine verification status.',
  },
)

export type BoughtTooRecently = Static<typeof BoughtTooRecentlySchema>

export const DriveSchema = Type.Object(
  {
    createdAt: Type.Number({
      description: 'The time when the drive was created, in milliseconds since the epoch.',
      examples: [1750344501629],
    }),
    currentSandboxName: Type.Optional(
      Type.String({
        description: 'Current sandbox name the drive is attached to, if any.',
        examples: ['my-sandbox'],
      }),
    ),
    currentSessionId: Type.Optional(
      Type.String({
        description: 'Current session ID the drive is attached to, if any.',
        examples: ['sbx_123'],
      }),
    ),
    id: Type.String({ description: 'The unique drive ID.', examples: ['drive_abc123'] }),
    maxSizeBytes: Type.Number({
      description: 'The maximum drive size in bytes.',
      examples: [1099511627776],
    }),
    name: Type.String({
      description: 'The unique drive name within the project.',
      examples: ['workspace'],
    }),
    parentDriveId: Type.Optional(
      Type.String({ description: 'The ID of the source drive when this drive is a fork.' }),
    ),
    projectId: Type.String({
      description: 'The project that owns the drive.',
      examples: ['prj_abc123'],
    }),
    region: Type.String({
      description: 'The region where the drive is stored.',
      examples: ['iad1'],
    }),
    rootDriveId: Type.Optional(
      Type.String({ description: 'The ID of the original drive at the root of this fork.' }),
    ),
    updatedAt: Type.Number({
      description: 'The last time the drive was updated, in milliseconds since the epoch.',
      examples: [1750344501629],
    }),
    workloadType: Type.Optional(
      Type.Union([Type.Literal('sandbox'), Type.Literal('v0')], {
        description: 'The workload type of this drive.',
      }),
    ),
  },
  {
    ref: 'Drive',
    description: 'This object contains information related to a Vercel Sandbox Drive.',
  },
)

export type Drive = Static<typeof DriveSchema>

export const GlobalConfigItemValueSchema = Type.Cyclic(
  {
    GlobalConfigItemValueSchema: Type.Union([
      Type.Union([
        Type.String(),
        Type.Number(),
        Type.Record(Type.String(), Type.Ref('GlobalConfigItemValueSchema')),
        Type.Array(Type.Ref('GlobalConfigItemValueSchema')),
        Type.Union([Type.Literal(false), Type.Literal(true)]),
      ]),
      Type.Null(),
    ]),
  },
  'GlobalConfigItemValueSchema',
  { ref: 'GlobalConfigItemValue' },
)

export type GlobalConfigItemValue = Static<typeof GlobalConfigItemValueSchema>

export const GlobalConfigItemSchema = Type.Object(
  {
    createdAt: Type.Number(),
    description: Type.Optional(Type.String()),
    edgeConfigId: Type.String(),
    key: Type.String(),
    updatedAt: Type.Number(),
    value: GlobalConfigItemValueSchema,
  },
  { ref: 'GlobalConfigItem', description: 'The Global Config.' },
)

export type GlobalConfigItem = Static<typeof GlobalConfigItemSchema>

export const GlobalConfigTokenSchema = Type.Object(
  {
    createdAt: Type.Number(),
    edgeConfigId: Type.String(),
    id: Type.String({
      description: 'This is not the token itself, but rather an id to identify the token by',
    }),
    label: Type.String(),
    partialToken: Type.String({
      description:
        'A partially-masked representation of the token, safe to display in UIs. The format is the first 3 characters of the token followed by a fixed 8-character `*` mask (e.g. `550e8400-e29b-41d4-a716-446655440000` → `550********`). The mask length is intentionally fixed (not proportional to the original token length) to avoid leaking the token length. Prefer this field for display/reference in UIs and logs. The full, plaintext token is only disclosed once at creation time via `POST /v1/edge-config/:edgeConfigId/token`; use `id` to reference a token in subsequent calls (e.g. when deleting).',
    }),
    token: Type.Optional(
      Type.String({
        description:
          'Deprecated: the full, plaintext token. - Returned once by `POST /v1/edge-config/:edgeConfigId/token` (create). - Still returned by `GET /v1/edge-config/:edgeConfigId/token/:token` (detail) for backwards compatibility, but scheduled for removal. - **Not** returned by `GET /v1/edge-config/:edgeConfigId/tokens` (list); use `partialToken` for display and `id` to reference tokens. Do not rely on this field being present on read operations. Prefer `partialToken` for display and `id` for references.',
      }),
    ),
  },
  { ref: 'GlobalConfigToken', description: 'The Global Config.' },
)

export type GlobalConfigToken = Static<typeof GlobalConfigTokenSchema>

export const GlobalConfigTokenMetadataSchema = Type.Object(
  {
    createdAt: Type.Number(),
    edgeConfigId: Type.String(),
    id: Type.String({
      description: 'This is not the token itself, but rather an id to identify the token by',
    }),
    label: Type.String(),
    partialToken: Type.String({
      description:
        'A partially-masked representation of the token, safe to display in UIs. The format is the first 3 characters of the token followed by a fixed 8-character `*` mask (e.g. `550e8400-e29b-41d4-a716-446655440000` → `550********`). The mask length is intentionally fixed (not proportional to the original token length) to avoid leaking the token length. Prefer this field for display/reference in UIs and logs. The full, plaintext token is only disclosed once at creation time via `POST /v1/edge-config/:edgeConfigId/token`; use `id` to reference a token in subsequent calls (e.g. when deleting).',
    }),
  },
  { ref: 'GlobalConfigTokenMetadata' },
)

export type GlobalConfigTokenMetadata = Static<typeof GlobalConfigTokenMetadataSchema>

export const DeploymentCheckUpdatedPayloadSchema = Type.Object(
  {
    checkId: Type.String(),
    checkName: Type.String(),
    next: Type.Optional(Type.Object({ targets: Type.Array(Type.String()) })),
    previous: Type.Optional(Type.Object({ targets: Type.Array(Type.String()) })),
    projectId: Type.String(),
    projectName: Type.String(),
  },
  { ref: 'DeploymentCheckUpdatedPayload', description: 'The payload of the event, if requested.' },
)

export type DeploymentCheckUpdatedPayload = Static<typeof DeploymentCheckUpdatedPayloadSchema>

export const UserEventSchema = Type.Object(
  {
    categories: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('account'),
            Type.Literal('ai'),
            Type.Literal('ai-gateway'),
            Type.Literal('billing'),
            Type.Literal('connect'),
            Type.Literal('deployment'),
            Type.Literal('domain'),
            Type.Literal('edge'),
            Type.Literal('env-variable'),
            Type.Literal('feature-flags'),
            Type.Literal('firewall'),
            Type.Literal('integration'),
            Type.Literal('microfrontends'),
            Type.Literal('network'),
            Type.Literal('observability'),
            Type.Literal('other'),
            Type.Literal('project'),
            Type.Literal('security'),
            Type.Literal('storage'),
            Type.Literal('team'),
            Type.Literal('v0'),
            Type.Literal('vercel-app'),
            Type.Literal('workflow'),
          ],
          {
            description:
              'The categories that group this event with related event types. An event can belong to multiple categories (e.g. a firewall event is both Firewall and Security). The first entry is the "primary" category. Use the `/events/types` endpoint to discover the full list of categories.',
            examples: [['deployment']],
          },
        ),
        {
          description:
            'The categories that group this event with related event types. An event can belong to multiple categories (e.g. a firewall event is both Firewall and Security). The first entry is the "primary" category. Use the `/events/types` endpoint to discover the full list of categories.',
          examples: [['deployment']],
        },
      ),
    ),
    createdAt: Type.Number({
      description: 'Timestamp (in milliseconds) of when the event was generated.',
      examples: [1632859321020],
    }),
    details: Type.Optional(
      Type.Array(
        Type.Object(
          {
            display: Type.Optional(
              Type.Literal('inline', {
                description:
                  'Recognition context that should remain visible in a compact feed row.',
              }),
            ),
            label: Type.String(),
            value: Type.String(),
          },
          { description: 'Labeled event details for progressive disclosure in the activity feed.' },
        ),
        { description: 'Labeled event details for progressive disclosure in the activity feed.' },
      ),
    ),
    entities: Type.Array(
      Type.Object(
        {
          end: Type.Number({
            description: 'The index of where the entity ends within the `text` (non-inclusive).',
            examples: [3],
          }),
          start: Type.Number({
            description: 'The index of where the entity begins within the `text` (inclusive).',
            examples: [0],
          }),
          type: Type.Union(
            [
              Type.Literal('app'),
              Type.Literal('author'),
              Type.Literal('bitbucket_login'),
              Type.Literal('bold'),
              Type.Literal('deployment_host'),
              Type.Literal('deployment_inspector'),
              Type.Literal('dns_record'),
              Type.Literal('edge-config'),
              Type.Literal('env_var_name'),
              Type.Literal('flag'),
              Type.Literal('flags-segment'),
              Type.Literal('flags-settings'),
              Type.Literal('git_link'),
              Type.Literal('github_login'),
              Type.Literal('gitlab_login'),
              Type.Literal('hook_name'),
              Type.Literal('integration'),
              Type.Literal('link'),
              Type.Literal('project_name'),
              Type.Literal('scaling_rules'),
              Type.Literal('store'),
              Type.Literal('system'),
              Type.Literal('target'),
            ],
            { description: 'The type of entity.', examples: ['author'] },
          ),
        },
        {
          description:
            'A list of "entities" within the event `text`. Useful for enhancing the displayed text with additional styling and links.',
        },
      ),
      {
        description:
          'A list of "entities" within the event `text`. Useful for enhancing the displayed text with additional styling and links.',
      },
    ),
    id: Type.String({
      description: 'The unique identifier of the Event.',
      examples: ['uev_bfmMjiMnXfnPbT97dGdpJbCN'],
    }),
    payload: Type.Optional(
      Type.Union([
        Type.Object({}, { description: 'The payload of the event, if requested.' }),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            slackConfigured: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            acceptedTokenCount: Type.Optional(Type.Number()),
            clientId: Type.Optional(Type.String()),
            clientName: Type.Optional(Type.String()),
            clientUid: Type.Optional(Type.String()),
            environments: Type.Optional(Type.Array(Type.String())),
            eventName: Type.Optional(Type.String()),
            fields: Type.Optional(Type.Array(Type.String())),
            importedTokenCount: Type.Optional(Type.Number()),
            installationId: Type.Optional(Type.String()),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
            requestId: Type.Optional(Type.String()),
            requestName: Type.Optional(Type.String()),
            result: Type.Optional(Type.String()),
            subjectType: Type.Optional(Type.Union([Type.Literal('app'), Type.Literal('user')])),
            subscriptionId: Type.Optional(Type.String()),
            tokenCount: Type.Optional(Type.Number()),
            tokensDeleted: Type.Optional(Type.Number()),
            triggerDestinationCount: Type.Optional(Type.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([
              Type.Literal('archived'),
              Type.Literal('created'),
              Type.Literal('deleted'),
              Type.Literal('unarchived'),
              Type.Literal('updated'),
            ]),
            id: Type.String(),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
            slug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([
              Type.Literal('created'),
              Type.Literal('deleted'),
              Type.Literal('transitioned'),
              Type.Literal('updated'),
            ]),
            id: Type.String(),
            name: Type.String(),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
            slug: Type.String(),
            state: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([
              Type.Literal('created'),
              Type.Literal('deleted'),
              Type.Literal('updated'),
            ]),
            id: Type.String(),
            name: Type.String(),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
            slug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([
              Type.Literal('added'),
              Type.Literal('deleted'),
              Type.Literal('rotated'),
            ]),
            environment: Type.String(),
            label: Type.Optional(Type.String()),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Literal('read'),
            environment: Type.Array(Type.String()),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { policyId: Type.String(), projectId: Type.String(), projectName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            expiresAt: Type.Union([Type.String(), Type.Null()]),
            grantId: Type.Union([Type.String(), Type.Null()]),
            namedSandboxId: Type.String(),
            permission: Type.Union([Type.String(), Type.Null()]),
            projectId: Type.String(),
            repositoryId: Type.String(),
            sandboxId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            namespace: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            scheduleId: Type.String(),
            scheduleName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            namespace: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            scheduleId: Type.String(),
            scheduleName: Type.String(),
            updatedFields: Type.Array(
              Type.Union([
                Type.Literal('expression'),
                Type.Literal('jitter'),
                Type.Literal('payload'),
                Type.Literal('target'),
                Type.Literal('timezone'),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { boardId: Type.String(), grantId: Type.String(), operationId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { boardId: Type.String(), operationId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            boardId: Type.String(),
            environment: Type.String(),
            name: Type.String(),
            operationId: Type.String(),
            projectId: Type.String(),
            userId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { boardId: Type.String(), channelId: Type.String(), operationId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            boardId: Type.String(),
            channelId: Type.String(),
            environment: Type.String(),
            name: Type.Optional(
              Type.String({
                description:
                  'Left out when the board no longer lets the team in, though its log still shows the board.',
              }),
            ),
            operationId: Type.String(),
            projectId: Type.String(),
            userId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            boardId: Type.String(),
            channelId: Type.String(),
            fields: Type.Array(Type.String()),
            operationId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            boardId: Type.String(),
            operationId: Type.String(),
            visibility: Type.Union([Type.Literal('private'), Type.Literal('team')]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            boardId: Type.String(),
            environments: Type.Array(Type.String()),
            operationId: Type.String(),
            projectId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { boardId: Type.String(), operationId: Type.String(), projectId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { operationId: Type.String(), schemaId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            provider: Type.Optional(
              Type.Union([Type.Literal('chatgpt'), Type.Literal('stripe')], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
              }),
            ),
            providerAccount: Type.Optional(
              Type.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: Type.Optional(
              Type.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: Type.Optional(
              Type.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            accountRequestId: Type.String(),
            teamId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            provider: Type.Optional(
              Type.Union([Type.Literal('chatgpt'), Type.Literal('stripe')], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
              }),
            ),
            providerAccount: Type.Optional(
              Type.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: Type.Optional(
              Type.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: Type.Optional(
              Type.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            teamId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            provider: Type.Optional(
              Type.Union([Type.Literal('chatgpt'), Type.Literal('stripe')], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
              }),
            ),
            providerAccount: Type.Optional(
              Type.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: Type.Optional(
              Type.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: Type.Optional(
              Type.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            teamId: Type.String(),
            teamSlug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            provider: Type.Optional(
              Type.Union([Type.Literal('chatgpt'), Type.Literal('stripe')], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
              }),
            ),
            providerAccount: Type.Optional(
              Type.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: Type.Optional(
              Type.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: Type.Optional(
              Type.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            blockCode: Type.String(),
            reason: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            provider: Type.Optional(
              Type.Union([Type.Literal('chatgpt'), Type.Literal('stripe')], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
              }),
            ),
            providerAccount: Type.Optional(
              Type.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: Type.Optional(
              Type.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            projectName: Type.String(),
            resourceId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            provider: Type.Optional(
              Type.Union([Type.Literal('chatgpt'), Type.Literal('stripe')], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
              }),
            ),
            providerAccount: Type.Optional(
              Type.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: Type.Optional(
              Type.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: Type.Optional(
              Type.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            teamId: Type.String(),
            actorId: Type.String({ description: 'Okta user id.' }),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            provider: Type.Optional(
              Type.Union([Type.Literal('chatgpt'), Type.Literal('stripe')], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
              }),
            ),
            providerAccount: Type.Optional(
              Type.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: Type.Optional(
              Type.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: Type.Optional(
              Type.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            fromPlan: Type.Union([Type.Literal('hobby'), Type.Literal('pro')]),
            resourceId: Type.String(),
            teamId: Type.String(),
            toPlan: Type.Union([Type.Literal('hobby'), Type.Literal('pro')]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { accessPolicy: Type.Object({ id: Type.String(), name: Type.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            accessPolicy: Type.Object({ id: Type.String(), name: Type.String() }),
            previousName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            accessPolicy: Type.Object({ id: Type.String(), name: Type.String() }),
            member: Type.Object({
              id: Type.String(),
              kind: Type.Union([
                Type.Literal('iam-access-group'),
                Type.Literal('project'),
                Type.Literal('team'),
                Type.Literal('user'),
              ]),
              name: Type.Optional(Type.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            apiKey: Type.Object({ id: Type.String(), name: Type.String() }),
            budget: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    alertThresholds: Type.Optional(Type.Array(Type.Number())),
                    expiresAt: Type.Optional(
                      Type.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: Type.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: Type.Union([
                      Type.Literal('daily'),
                      Type.Literal('monthly'),
                      Type.Literal('none'),
                      Type.Literal('weekly'),
                    ]),
                  },
                  {
                    description:
                      'Spend budget on an AI Gateway API key, scope, or budget default, as surfaced in activity messages. Defined locally (rather than imported from `@api/pubsub-types`) because `@api/pubsub-types` already depends on `@api/events`; importing it here would create a circular dependency. Must stay structurally aligned with `APIKeyBudget` in `@api/pubsub-types/event-payloads/api-keys`.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            bypassAll: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description:
                  "True when the key was created to bypass all of the team's restrictions (the ZDR-only model restriction and the provider/model allowlist).",
              }),
            ),
            zdrExemption: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description: 'True when the key was created with a ZDR exemption.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { apiKey: Type.Object({ id: Type.String(), name: Type.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            apiKey: Type.Object({ id: Type.String(), name: Type.String() }),
            budget: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    alertThresholds: Type.Optional(Type.Array(Type.Number())),
                    expiresAt: Type.Optional(
                      Type.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: Type.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: Type.Union([
                      Type.Literal('daily'),
                      Type.Literal('monthly'),
                      Type.Literal('none'),
                      Type.Literal('weekly'),
                    ]),
                  },
                  {
                    description:
                      'Spend budget on an AI Gateway API key, scope, or budget default, as surfaced in activity messages. Defined locally (rather than imported from `@api/pubsub-types`) because `@api/pubsub-types` already depends on `@api/events`; importing it here would create a circular dependency. Must stay structurally aligned with `APIKeyBudget` in `@api/pubsub-types/event-payloads/api-keys`.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            change: Type.Union([
              Type.Literal('disable'),
              Type.Literal('enable'),
              Type.Literal('remove'),
              Type.Literal('set'),
            ]),
            justification: Type.Optional(Type.String()),
            previousBudget: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    alertThresholds: Type.Optional(Type.Array(Type.Number())),
                    expiresAt: Type.Optional(
                      Type.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: Type.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: Type.Union([
                      Type.Literal('daily'),
                      Type.Literal('monthly'),
                      Type.Literal('none'),
                      Type.Literal('weekly'),
                    ]),
                  },
                  {
                    description:
                      'Spend budget on an AI Gateway API key, scope, or budget default, as surfaced in activity messages. Defined locally (rather than imported from `@api/pubsub-types`) because `@api/pubsub-types` already depends on `@api/events`; importing it here would create a circular dependency. Must stay structurally aligned with `APIKeyBudget` in `@api/pubsub-types/event-payloads/api-keys`.',
                  },
                ),
                Type.Null(),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            change: Type.Union([
              Type.Literal('disable'),
              Type.Literal('disable-commitment'),
              Type.Literal('enable'),
              Type.Literal('enable-commitment'),
              Type.Literal('update'),
              Type.Literal('update-commitment'),
            ]),
            commitment: Type.Optional(
              Type.Object({
                deferredInvoiceTargetBalance: Type.String(),
                maximumMonthlySpend: Type.Union([Type.String(), Type.Null()]),
              }),
            ),
            previous: Type.Optional(
              Type.Union([
                Type.Object({
                  maximumMonthlySpend: Type.Union([Type.String(), Type.Null()]),
                  minimumBalance: Type.String(),
                  targetBalance: Type.String(),
                }),
                Type.Object({
                  deferredInvoiceTargetBalance: Type.String(),
                  maximumMonthlySpend: Type.Union([Type.String(), Type.Null()]),
                }),
              ]),
            ),
            settings: Type.Optional(
              Type.Object({
                maximumMonthlySpend: Type.Union([Type.String(), Type.Null()]),
                minimumBalance: Type.String(),
                targetBalance: Type.String(),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            budget: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    alertThresholds: Type.Optional(Type.Array(Type.Number())),
                    expiresAt: Type.Optional(
                      Type.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: Type.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: Type.Union([
                      Type.Literal('daily'),
                      Type.Literal('monthly'),
                      Type.Literal('none'),
                      Type.Literal('weekly'),
                    ]),
                    appliesTo: Type.Optional(
                      Type.Array(Type.Union([Type.Literal('team'), Type.Literal('user')])),
                    ),
                  },
                  { description: '`api-key` defaults may cover only some key spend attributions.' },
                ),
                Type.Null(),
              ]),
            ),
            change: Type.Union([
              Type.Literal('disable'),
              Type.Literal('enable'),
              Type.Literal('remove'),
              Type.Literal('set'),
            ]),
            justification: Type.Optional(Type.String()),
            previousBudget: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    alertThresholds: Type.Optional(Type.Array(Type.Number())),
                    expiresAt: Type.Optional(
                      Type.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: Type.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: Type.Union([
                      Type.Literal('daily'),
                      Type.Literal('monthly'),
                      Type.Literal('none'),
                      Type.Literal('weekly'),
                    ]),
                    appliesTo: Type.Optional(
                      Type.Array(Type.Union([Type.Literal('team'), Type.Literal('user')])),
                    ),
                  },
                  { description: '`api-key` defaults may cover only some key spend attributions.' },
                ),
                Type.Null(),
              ]),
            ),
            scopeType: Type.Union([
              Type.Literal('api-key'),
              Type.Literal('app'),
              Type.Literal('project'),
              Type.Literal('team'),
              Type.Literal('user'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            appId: Type.Optional(
              Type.String({
                description:
                  'Associates the event with a Vercel App; rendered when `appName` is absent.',
              }),
            ),
            appName: Type.Optional(Type.String()),
            budget: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    alertThresholds: Type.Optional(Type.Array(Type.Number())),
                    expiresAt: Type.Optional(
                      Type.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: Type.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: Type.Union([
                      Type.Literal('daily'),
                      Type.Literal('monthly'),
                      Type.Literal('none'),
                      Type.Literal('weekly'),
                    ]),
                  },
                  {
                    description:
                      'Spend budget on an AI Gateway API key, scope, or budget default, as surfaced in activity messages. Defined locally (rather than imported from `@api/pubsub-types`) because `@api/pubsub-types` already depends on `@api/events`; importing it here would create a circular dependency. Must stay structurally aligned with `APIKeyBudget` in `@api/pubsub-types/event-payloads/api-keys`.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            change: Type.Union([
              Type.Literal('disable'),
              Type.Literal('enable'),
              Type.Literal('remove'),
              Type.Literal('set'),
            ]),
            justification: Type.Optional(Type.String()),
            previousBudget: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    alertThresholds: Type.Optional(Type.Array(Type.Number())),
                    expiresAt: Type.Optional(
                      Type.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: Type.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: Type.Union([
                      Type.Literal('daily'),
                      Type.Literal('monthly'),
                      Type.Literal('none'),
                      Type.Literal('weekly'),
                    ]),
                  },
                  {
                    description:
                      'Spend budget on an AI Gateway API key, scope, or budget default, as surfaced in activity messages. Defined locally (rather than imported from `@api/pubsub-types`) because `@api/pubsub-types` already depends on `@api/events`; importing it here would create a circular dependency. Must stay structurally aligned with `APIKeyBudget` in `@api/pubsub-types/event-payloads/api-keys`.',
                  },
                ),
                Type.Null(),
              ]),
            ),
            projectId: Type.Optional(
              Type.String({
                description: 'Associates the event with a project for filtering; not rendered.',
              }),
            ),
            projectName: Type.Optional(Type.String()),
            scopeType: Type.Union([
              Type.Literal('app'),
              Type.Literal('project'),
              Type.Literal('team'),
              Type.Literal('user'),
            ]),
            userId: Type.Optional(
              Type.String({
                description: 'Associates the event with a member for filtering; not rendered.',
              }),
            ),
            userName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { enabled: Type.Union([Type.Literal(false), Type.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            credential: Type.Object({
              id: Type.String(),
              name: Type.String(),
              providerSlug: Type.String(),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            changes: Type.Optional(
              Type.Object({
                active: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                keyReplaced: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                previousName: Type.Optional(Type.String()),
                zeroDataRetention: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                ),
              }),
            ),
            credential: Type.Object({
              id: Type.String(),
              name: Type.String(),
              providerSlug: Type.String(),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            added: Type.Array(Type.String()),
            changed: Type.Array(Type.String()),
            credential: Type.Object({
              id: Type.String(),
              name: Type.String(),
              providerSlug: Type.String(),
            }),
            removed: Type.Array(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { amount: Type.String(), purchaseIntentId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { added: Type.Array(Type.String()), removed: Type.Array(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { privateModel: Type.Object({ providerSlug: Type.String(), slug: Type.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { privateModel: Type.Object({ slug: Type.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { privateProvider: Type.Object({ slug: Type.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            moderationPolicyCount: Type.Number(),
            piiRedaction: Type.Object({
              from: Type.Union([Type.Literal(false), Type.Literal(true)]),
              to: Type.Union([Type.Literal(false), Type.Literal(true)]),
            }),
            policiesAdded: Type.Array(Type.String()),
            policiesModified: Type.Array(Type.String()),
            policiesRemoved: Type.Array(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { regions: Type.Array(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { countries: Type.Array(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            mode: Type.Union([Type.Literal('enforce'), Type.Literal('shadow')]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { endpointOrigin: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            failureMode: Type.Optional(Type.Union([Type.Literal('closed'), Type.Literal('open')])),
            mode: Type.Optional(Type.Union([Type.Literal('enforce'), Type.Literal('shadow')])),
            rolloutPercent: Type.Optional(Type.Number()),
            timeoutMs: Type.Optional(Type.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { previousSecretGracePeriodHours: Type.Optional(Type.Number()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { headerNames: Type.Array(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            retention: Type.Object({
              ceilingDays: Type.Optional(Type.Number()),
              ceilingMode: Type.Union([Type.Literal('days'), Type.Literal('until-requested')]),
              defaultDays: Type.Optional(Type.Number()),
              defaultMode: Type.Union([Type.Literal('days'), Type.Literal('until-requested')]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            rule: Type.Object({
              id: Type.String(),
              model: Type.Optional(Type.String()),
              rewriteModel: Type.Optional(Type.String()),
              type: Type.String(),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            changedFields: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('description'),
                  Type.Literal('enabled'),
                  Type.Literal('reason'),
                  Type.Literal('rewriteModel'),
                ]),
              ),
            ),
            enabled: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            previousRewriteModel: Type.Optional(Type.String()),
            rule: Type.Object({
              id: Type.String(),
              model: Type.Optional(Type.String()),
              rewriteModel: Type.Optional(Type.String()),
              type: Type.String(),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            virtualModelConfig: Type.Object({
              displayName: Type.Optional(Type.String()),
              id: Type.String(),
              modelSlug: Type.Optional(Type.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            changedFields: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('allowFallbackFromFast'),
                  Type.Literal('baseUrl'),
                  Type.Literal('byokCredentialIds'),
                  Type.Literal('caching'),
                  Type.Literal('description'),
                  Type.Literal('disallowPromptTraining'),
                  Type.Literal('displayName'),
                  Type.Literal('has'),
                  Type.Literal('hipaaCompliant'),
                  Type.Literal('inferenceRegion'),
                  Type.Literal('modelSlug'),
                  Type.Literal('models'),
                  Type.Literal('observabilityTags'),
                  Type.Literal('providerOnly'),
                  Type.Literal('providerOptions'),
                  Type.Literal('providerOrder'),
                  Type.Literal('providerTimeouts'),
                  Type.Literal('selector'),
                  Type.Literal('selectorOptions'),
                  Type.Literal('serviceTier'),
                  Type.Literal('sort'),
                  Type.Literal('speed'),
                  Type.Literal('status'),
                  Type.Literal('visibility'),
                  Type.Literal('zeroDataRetention'),
                ]),
              ),
            ),
            virtualModelConfig: Type.Object({
              displayName: Type.Optional(Type.String()),
              id: Type.String(),
              modelSlug: Type.Optional(Type.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            accessGroup: Type.Object({ id: Type.String(), name: Type.String() }),
            entitlements: Type.Optional(Type.Array(Type.String())),
            teamPermissions: Type.Optional(Type.Array(Type.String())),
            teamRoles: Type.Optional(Type.Array(Type.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            accessGroup: Type.Object({ id: Type.String(), name: Type.String() }),
            author: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            accessGroup: Type.Object({ id: Type.String(), name: Type.String() }),
            next_role: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.Literal('ADMIN'),
                  Type.Literal('PROJECT_DEVELOPER'),
                  Type.Literal('PROJECT_GUEST'),
                  Type.Literal('PROJECT_VIEWER'),
                ]),
                Type.Null(),
              ]),
            ),
            previous_role: Type.Optional(
              Type.Union([
                Type.Literal('ADMIN'),
                Type.Literal('PROJECT_DEVELOPER'),
                Type.Literal('PROJECT_GUEST'),
                Type.Literal('PROJECT_VIEWER'),
              ]),
            ),
            project: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            accessGroup: Type.Object({ id: Type.String(), name: Type.String() }),
            entitlementsAdded: Type.Optional(Type.Array(Type.String())),
            entitlementsRemoved: Type.Optional(Type.Array(Type.String())),
            name: Type.Optional(Type.String()),
            previousName: Type.Optional(Type.String()),
            previousTeamPermissions: Type.Optional(Type.Array(Type.String())),
            previousTeamRoles: Type.Optional(Type.Array(Type.String())),
            teamPermissions: Type.Optional(Type.Array(Type.String())),
            teamRoles: Type.Optional(Type.Array(Type.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            accessGroup: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            directoryType: Type.Optional(Type.String()),
            user: Type.Object({ id: Type.String(), username: Type.Optional(Type.String()) }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { currency: Type.Optional(Type.String()), price: Type.Optional(Type.Number()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alias: Type.Optional(Type.String()),
            aliasId: Type.Optional(Type.String()),
            aliasUpdatedAt: Type.Optional(Type.Number()),
            deployment: Type.Optional(
              Type.Union([
                Type.Object({
                  allowListedReadyStateReasonInternal: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('EARLY_IGNORE_STEP'),
                        Type.Literal('IGNORE_STEP'),
                        Type.Literal('NAMESPACE_PRUNED'),
                        Type.Literal('UNAFFECTED_PROJECT'),
                        Type.Literal('UNVERIFIED_COMMIT'),
                      ],
                      {
                        description:
                          "A narrowed subset of the deployment's `readyStateReasonInternal` — only values in the public allowlist are permitted here. Callers should run their raw reason through `toAllowListedReadyStateReasonInternal` from `@api/events` before assigning. This keeps abuse / moderation / admin reasons out of the public activity log.",
                      },
                    ),
                  ),
                  id: Type.String(),
                  meta: Type.Record(Type.String(), Type.String()),
                  name: Type.String(),
                  readyState: Type.Optional(Type.String()),
                  url: Type.String(),
                }),
                Type.Null(),
              ]),
            ),
            deploymentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            deploymentUrl: Type.Optional(Type.String()),
            oldDeploymentId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            redirect: Type.Optional(Type.String()),
            redirectStatusCode: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            ruleCount: Type.Optional(Type.Number()),
            system: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            aliasCount: Type.Number(),
            deployment: Type.Optional(
              Type.Union([
                Type.Object({
                  allowListedReadyStateReasonInternal: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('EARLY_IGNORE_STEP'),
                        Type.Literal('IGNORE_STEP'),
                        Type.Literal('NAMESPACE_PRUNED'),
                        Type.Literal('UNAFFECTED_PROJECT'),
                        Type.Literal('UNVERIFIED_COMMIT'),
                      ],
                      {
                        description:
                          "A narrowed subset of the deployment's `readyStateReasonInternal` — only values in the public allowlist are permitted here. Callers should run their raw reason through `toAllowListedReadyStateReasonInternal` from `@api/events` before assigning. This keeps abuse / moderation / admin reasons out of the public activity log.",
                      },
                    ),
                  ),
                  id: Type.String(),
                  meta: Type.Record(Type.String(), Type.String()),
                  name: Type.String(),
                  readyState: Type.Optional(Type.String()),
                  url: Type.String(),
                }),
                Type.Null(),
              ]),
            ),
            projectId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alias: Type.String(),
            name: Type.Optional(Type.String()),
            newTeam: Type.Optional(Type.Object({ name: Type.String() })),
            oldTeam: Type.Optional(Type.Object({ name: Type.String() })),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alias: Type.String(),
            aliasId: Type.String(),
            deploymentId: Type.Union([Type.String(), Type.Null()]),
            name: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alias: Type.Optional(Type.String()),
            email: Type.Optional(Type.String()),
            username: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { alias: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { alias: Type.Optional(Type.String()), email: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alias: Type.Optional(Type.String()),
            aliasId: Type.Optional(Type.String()),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([Type.Literal('created'), Type.Literal('removed')]),
            alias: Type.String(),
            projectId: Type.Optional(Type.String()),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { alias: Type.String(), deploymentUrl: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alias: Type.Optional(Type.String()),
            userId: Type.Optional(Type.String()),
            username: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alias: Type.Optional(Type.String()),
            aliasId: Type.Optional(Type.String()),
            userId: Type.Optional(Type.String()),
            username: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            appId: Type.Optional(Type.String()),
            appName: Type.String(),
            permissions: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('*'),
                  Type.Literal('manage:speed-insights'),
                  Type.Literal('manage:web-analytics'),
                  Type.Literal('read-write:access-group'),
                  Type.Literal('read-write:ai-gateway-api-key'),
                  Type.Literal('read-write:ai-gateway-budgets'),
                  Type.Literal('read-write:ai-gateway-byok-credentials'),
                  Type.Literal('read-write:ai-gateway-guardrails'),
                  Type.Literal('read-write:ai-gateway-private-models'),
                  Type.Literal('read-write:ai-gateway-rules'),
                  Type.Literal('read-write:ai-gateway-virtual-model-configs'),
                  Type.Literal('read-write:alerts'),
                  Type.Literal('read-write:automations'),
                  Type.Literal('read-write:billing'),
                  Type.Literal('read-write:blob'),
                  Type.Literal('read-write:connect'),
                  Type.Literal('read-write:connect-any-user-token'),
                  Type.Literal('read-write:connect-app-token'),
                  Type.Literal('read-write:deployment'),
                  Type.Literal('read-write:desktop-device'),
                  Type.Literal('read-write:domain'),
                  Type.Literal('read-write:domain-registrar'),
                  Type.Literal('read-write:drains'),
                  Type.Literal('read-write:drive'),
                  Type.Literal('read-write:edge-cache'),
                  Type.Literal('read-write:edge-config'),
                  Type.Literal('read-write:firewall'),
                  Type.Literal('read-write:integration-configuration'),
                  Type.Literal('read-write:integration-resource'),
                  Type.Literal('read-write:kms'),
                  Type.Literal('read-write:messageboard'),
                  Type.Literal('read-write:project'),
                  Type.Literal('read-write:project-env-vars'),
                  Type.Literal('read-write:project-env-vars-non-production'),
                  Type.Literal('read-write:project-env-vars-production'),
                  Type.Literal('read-write:project-flags-non-production'),
                  Type.Literal('read-write:project-flags-production'),
                  Type.Literal('read-write:project-members'),
                  Type.Literal('read-write:project-protection-bypass'),
                  Type.Literal('read-write:project-trusted-sources'),
                  Type.Literal('read-write:remote-cache'),
                  Type.Literal('read-write:sandbox'),
                  Type.Literal('read-write:schedule'),
                  Type.Literal('read-write:team-members'),
                  Type.Literal('read-write:vcr'),
                  Type.Literal('read-write:vercel-ci'),
                  Type.Literal('read-write:webhooks'),
                  Type.Literal('read:access-group'),
                  Type.Literal('read:ai-gateway-budgets'),
                  Type.Literal('read:ai-gateway-byok-credentials'),
                  Type.Literal('read:ai-gateway-guardrails'),
                  Type.Literal('read:ai-gateway-private-models'),
                  Type.Literal('read:ai-gateway-rules'),
                  Type.Literal('read:ai-gateway-virtual-model-configs'),
                  Type.Literal('read:alerts'),
                  Type.Literal('read:audit-log'),
                  Type.Literal('read:automations'),
                  Type.Literal('read:billing'),
                  Type.Literal('read:connect'),
                  Type.Literal('read:deployment'),
                  Type.Literal('read:deployment-check'),
                  Type.Literal('read:domain'),
                  Type.Literal('read:drive'),
                  Type.Literal('read:event'),
                  Type.Literal('read:firewall'),
                  Type.Literal('read:integration-configuration'),
                  Type.Literal('read:integration-resource'),
                  Type.Literal('read:kms'),
                  Type.Literal('read:messageboard'),
                  Type.Literal('read:monitoring'),
                  Type.Literal('read:project'),
                  Type.Literal('read:project-env-vars-non-production'),
                  Type.Literal('read:project-env-vars-production'),
                  Type.Literal('read:project-flags'),
                  Type.Literal('read:project-members'),
                  Type.Literal('read:project-trusted-sources'),
                  Type.Literal('read:remote-cache'),
                  Type.Literal('read:sandbox'),
                  Type.Literal('read:schedule'),
                  Type.Literal('read:speed-insights'),
                  Type.Literal('read:team'),
                  Type.Literal('read:user'),
                  Type.Literal('read:vcr'),
                  Type.Literal('read:vercel-ci'),
                  Type.Literal('read:web-analytics'),
                  Type.Literal('read:webhooks'),
                  Type.Literal('use:ai-gateway'),
                  Type.Literal('use:github'),
                  Type.Literal('use:private-npm'),
                  Type.Literal('use:project-flags-overrides-non-production'),
                  Type.Literal('use:project-flags-overrides-production'),
                ]),
              ),
            ),
            scopes: Type.Array(
              Type.Union([
                Type.Literal('email'),
                Type.Literal('offline_access'),
                Type.Literal('openid'),
                Type.Literal('profile'),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { appId: Type.Optional(Type.String()), appName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            appId: Type.Optional(Type.String()),
            appName: Type.String(),
            nextPermissions: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('*'),
                  Type.Literal('manage:speed-insights'),
                  Type.Literal('manage:web-analytics'),
                  Type.Literal('read-write:access-group'),
                  Type.Literal('read-write:ai-gateway-api-key'),
                  Type.Literal('read-write:ai-gateway-budgets'),
                  Type.Literal('read-write:ai-gateway-byok-credentials'),
                  Type.Literal('read-write:ai-gateway-guardrails'),
                  Type.Literal('read-write:ai-gateway-private-models'),
                  Type.Literal('read-write:ai-gateway-rules'),
                  Type.Literal('read-write:ai-gateway-virtual-model-configs'),
                  Type.Literal('read-write:alerts'),
                  Type.Literal('read-write:automations'),
                  Type.Literal('read-write:billing'),
                  Type.Literal('read-write:blob'),
                  Type.Literal('read-write:connect'),
                  Type.Literal('read-write:connect-any-user-token'),
                  Type.Literal('read-write:connect-app-token'),
                  Type.Literal('read-write:deployment'),
                  Type.Literal('read-write:desktop-device'),
                  Type.Literal('read-write:domain'),
                  Type.Literal('read-write:domain-registrar'),
                  Type.Literal('read-write:drains'),
                  Type.Literal('read-write:drive'),
                  Type.Literal('read-write:edge-cache'),
                  Type.Literal('read-write:edge-config'),
                  Type.Literal('read-write:firewall'),
                  Type.Literal('read-write:integration-configuration'),
                  Type.Literal('read-write:integration-resource'),
                  Type.Literal('read-write:kms'),
                  Type.Literal('read-write:messageboard'),
                  Type.Literal('read-write:project'),
                  Type.Literal('read-write:project-env-vars'),
                  Type.Literal('read-write:project-env-vars-non-production'),
                  Type.Literal('read-write:project-env-vars-production'),
                  Type.Literal('read-write:project-flags-non-production'),
                  Type.Literal('read-write:project-flags-production'),
                  Type.Literal('read-write:project-members'),
                  Type.Literal('read-write:project-protection-bypass'),
                  Type.Literal('read-write:project-trusted-sources'),
                  Type.Literal('read-write:remote-cache'),
                  Type.Literal('read-write:sandbox'),
                  Type.Literal('read-write:schedule'),
                  Type.Literal('read-write:team-members'),
                  Type.Literal('read-write:vcr'),
                  Type.Literal('read-write:vercel-ci'),
                  Type.Literal('read-write:webhooks'),
                  Type.Literal('read:access-group'),
                  Type.Literal('read:ai-gateway-budgets'),
                  Type.Literal('read:ai-gateway-byok-credentials'),
                  Type.Literal('read:ai-gateway-guardrails'),
                  Type.Literal('read:ai-gateway-private-models'),
                  Type.Literal('read:ai-gateway-rules'),
                  Type.Literal('read:ai-gateway-virtual-model-configs'),
                  Type.Literal('read:alerts'),
                  Type.Literal('read:audit-log'),
                  Type.Literal('read:automations'),
                  Type.Literal('read:billing'),
                  Type.Literal('read:connect'),
                  Type.Literal('read:deployment'),
                  Type.Literal('read:deployment-check'),
                  Type.Literal('read:domain'),
                  Type.Literal('read:drive'),
                  Type.Literal('read:event'),
                  Type.Literal('read:firewall'),
                  Type.Literal('read:integration-configuration'),
                  Type.Literal('read:integration-resource'),
                  Type.Literal('read:kms'),
                  Type.Literal('read:messageboard'),
                  Type.Literal('read:monitoring'),
                  Type.Literal('read:project'),
                  Type.Literal('read:project-env-vars-non-production'),
                  Type.Literal('read:project-env-vars-production'),
                  Type.Literal('read:project-flags'),
                  Type.Literal('read:project-members'),
                  Type.Literal('read:project-trusted-sources'),
                  Type.Literal('read:remote-cache'),
                  Type.Literal('read:sandbox'),
                  Type.Literal('read:schedule'),
                  Type.Literal('read:speed-insights'),
                  Type.Literal('read:team'),
                  Type.Literal('read:user'),
                  Type.Literal('read:vcr'),
                  Type.Literal('read:vercel-ci'),
                  Type.Literal('read:web-analytics'),
                  Type.Literal('read:webhooks'),
                  Type.Literal('use:ai-gateway'),
                  Type.Literal('use:github'),
                  Type.Literal('use:private-npm'),
                  Type.Literal('use:project-flags-overrides-non-production'),
                  Type.Literal('use:project-flags-overrides-production'),
                ]),
              ),
            ),
            nextScopes: Type.Array(
              Type.Union([
                Type.Literal('email'),
                Type.Literal('offline_access'),
                Type.Literal('openid'),
                Type.Literal('profile'),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            after: Type.Optional(
              Type.Object({
                permissions: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('manage:speed-insights'),
                      Type.Literal('manage:web-analytics'),
                      Type.Literal('read-write:access-group'),
                      Type.Literal('read-write:ai-gateway-api-key'),
                      Type.Literal('read-write:ai-gateway-budgets'),
                      Type.Literal('read-write:ai-gateway-byok-credentials'),
                      Type.Literal('read-write:ai-gateway-guardrails'),
                      Type.Literal('read-write:ai-gateway-private-models'),
                      Type.Literal('read-write:ai-gateway-rules'),
                      Type.Literal('read-write:ai-gateway-virtual-model-configs'),
                      Type.Literal('read-write:alerts'),
                      Type.Literal('read-write:automations'),
                      Type.Literal('read-write:billing'),
                      Type.Literal('read-write:blob'),
                      Type.Literal('read-write:connect'),
                      Type.Literal('read-write:connect-any-user-token'),
                      Type.Literal('read-write:connect-app-token'),
                      Type.Literal('read-write:deployment'),
                      Type.Literal('read-write:domain'),
                      Type.Literal('read-write:domain-registrar'),
                      Type.Literal('read-write:drains'),
                      Type.Literal('read-write:drive'),
                      Type.Literal('read-write:edge-cache'),
                      Type.Literal('read-write:edge-config'),
                      Type.Literal('read-write:firewall'),
                      Type.Literal('read-write:integration-configuration'),
                      Type.Literal('read-write:integration-resource'),
                      Type.Literal('read-write:kms'),
                      Type.Literal('read-write:messageboard'),
                      Type.Literal('read-write:project'),
                      Type.Literal('read-write:project-env-vars'),
                      Type.Literal('read-write:project-env-vars-non-production'),
                      Type.Literal('read-write:project-env-vars-production'),
                      Type.Literal('read-write:project-flags-non-production'),
                      Type.Literal('read-write:project-flags-production'),
                      Type.Literal('read-write:project-members'),
                      Type.Literal('read-write:project-protection-bypass'),
                      Type.Literal('read-write:project-trusted-sources'),
                      Type.Literal('read-write:remote-cache'),
                      Type.Literal('read-write:sandbox'),
                      Type.Literal('read-write:schedule'),
                      Type.Literal('read-write:team-members'),
                      Type.Literal('read-write:vcr'),
                      Type.Literal('read-write:vercel-ci'),
                      Type.Literal('read-write:webhooks'),
                      Type.Literal('read:access-group'),
                      Type.Literal('read:ai-gateway-budgets'),
                      Type.Literal('read:ai-gateway-byok-credentials'),
                      Type.Literal('read:ai-gateway-guardrails'),
                      Type.Literal('read:ai-gateway-private-models'),
                      Type.Literal('read:ai-gateway-rules'),
                      Type.Literal('read:ai-gateway-virtual-model-configs'),
                      Type.Literal('read:alerts'),
                      Type.Literal('read:audit-log'),
                      Type.Literal('read:automations'),
                      Type.Literal('read:billing'),
                      Type.Literal('read:connect'),
                      Type.Literal('read:deployment'),
                      Type.Literal('read:deployment-check'),
                      Type.Literal('read:domain'),
                      Type.Literal('read:drive'),
                      Type.Literal('read:event'),
                      Type.Literal('read:firewall'),
                      Type.Literal('read:integration-configuration'),
                      Type.Literal('read:integration-resource'),
                      Type.Literal('read:kms'),
                      Type.Literal('read:messageboard'),
                      Type.Literal('read:monitoring'),
                      Type.Literal('read:project'),
                      Type.Literal('read:project-env-vars-non-production'),
                      Type.Literal('read:project-env-vars-production'),
                      Type.Literal('read:project-flags'),
                      Type.Literal('read:project-members'),
                      Type.Literal('read:project-trusted-sources'),
                      Type.Literal('read:remote-cache'),
                      Type.Literal('read:sandbox'),
                      Type.Literal('read:schedule'),
                      Type.Literal('read:speed-insights'),
                      Type.Literal('read:team'),
                      Type.Literal('read:vcr'),
                      Type.Literal('read:vercel-ci'),
                      Type.Literal('read:web-analytics'),
                      Type.Literal('read:webhooks'),
                      Type.Literal('use:ai-gateway'),
                      Type.Literal('use:private-npm'),
                      Type.Literal('use:project-flags-overrides-non-production'),
                      Type.Literal('use:project-flags-overrides-production'),
                    ]),
                  ),
                ),
                resources: Type.Optional(
                  Type.Object({
                    projectIds: Type.Object(
                      {
                        items: Type.Object({ type: Type.Literal('string') }),
                        required: Type.Literal(true),
                        type: Type.Literal('list'),
                      },
                      {
                        description: "Specific project IDs or all projects on the team (`['*']`).",
                      },
                    ),
                  }),
                ),
              }),
            ),
            appId: Type.Optional(Type.String()),
            appName: Type.String(),
            before: Type.Optional(
              Type.Object({
                permissions: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('manage:speed-insights'),
                      Type.Literal('manage:web-analytics'),
                      Type.Literal('read-write:access-group'),
                      Type.Literal('read-write:ai-gateway-api-key'),
                      Type.Literal('read-write:ai-gateway-budgets'),
                      Type.Literal('read-write:ai-gateway-byok-credentials'),
                      Type.Literal('read-write:ai-gateway-guardrails'),
                      Type.Literal('read-write:ai-gateway-private-models'),
                      Type.Literal('read-write:ai-gateway-rules'),
                      Type.Literal('read-write:ai-gateway-virtual-model-configs'),
                      Type.Literal('read-write:alerts'),
                      Type.Literal('read-write:automations'),
                      Type.Literal('read-write:billing'),
                      Type.Literal('read-write:blob'),
                      Type.Literal('read-write:connect'),
                      Type.Literal('read-write:connect-any-user-token'),
                      Type.Literal('read-write:connect-app-token'),
                      Type.Literal('read-write:deployment'),
                      Type.Literal('read-write:domain'),
                      Type.Literal('read-write:domain-registrar'),
                      Type.Literal('read-write:drains'),
                      Type.Literal('read-write:drive'),
                      Type.Literal('read-write:edge-cache'),
                      Type.Literal('read-write:edge-config'),
                      Type.Literal('read-write:firewall'),
                      Type.Literal('read-write:integration-configuration'),
                      Type.Literal('read-write:integration-resource'),
                      Type.Literal('read-write:kms'),
                      Type.Literal('read-write:messageboard'),
                      Type.Literal('read-write:project'),
                      Type.Literal('read-write:project-env-vars'),
                      Type.Literal('read-write:project-env-vars-non-production'),
                      Type.Literal('read-write:project-env-vars-production'),
                      Type.Literal('read-write:project-flags-non-production'),
                      Type.Literal('read-write:project-flags-production'),
                      Type.Literal('read-write:project-members'),
                      Type.Literal('read-write:project-protection-bypass'),
                      Type.Literal('read-write:project-trusted-sources'),
                      Type.Literal('read-write:remote-cache'),
                      Type.Literal('read-write:sandbox'),
                      Type.Literal('read-write:schedule'),
                      Type.Literal('read-write:team-members'),
                      Type.Literal('read-write:vcr'),
                      Type.Literal('read-write:vercel-ci'),
                      Type.Literal('read-write:webhooks'),
                      Type.Literal('read:access-group'),
                      Type.Literal('read:ai-gateway-budgets'),
                      Type.Literal('read:ai-gateway-byok-credentials'),
                      Type.Literal('read:ai-gateway-guardrails'),
                      Type.Literal('read:ai-gateway-private-models'),
                      Type.Literal('read:ai-gateway-rules'),
                      Type.Literal('read:ai-gateway-virtual-model-configs'),
                      Type.Literal('read:alerts'),
                      Type.Literal('read:audit-log'),
                      Type.Literal('read:automations'),
                      Type.Literal('read:billing'),
                      Type.Literal('read:connect'),
                      Type.Literal('read:deployment'),
                      Type.Literal('read:deployment-check'),
                      Type.Literal('read:domain'),
                      Type.Literal('read:drive'),
                      Type.Literal('read:event'),
                      Type.Literal('read:firewall'),
                      Type.Literal('read:integration-configuration'),
                      Type.Literal('read:integration-resource'),
                      Type.Literal('read:kms'),
                      Type.Literal('read:messageboard'),
                      Type.Literal('read:monitoring'),
                      Type.Literal('read:project'),
                      Type.Literal('read:project-env-vars-non-production'),
                      Type.Literal('read:project-env-vars-production'),
                      Type.Literal('read:project-flags'),
                      Type.Literal('read:project-members'),
                      Type.Literal('read:project-trusted-sources'),
                      Type.Literal('read:remote-cache'),
                      Type.Literal('read:sandbox'),
                      Type.Literal('read:schedule'),
                      Type.Literal('read:speed-insights'),
                      Type.Literal('read:team'),
                      Type.Literal('read:vcr'),
                      Type.Literal('read:vercel-ci'),
                      Type.Literal('read:web-analytics'),
                      Type.Literal('read:webhooks'),
                      Type.Literal('use:ai-gateway'),
                      Type.Literal('use:private-npm'),
                      Type.Literal('use:project-flags-overrides-non-production'),
                      Type.Literal('use:project-flags-overrides-production'),
                    ]),
                  ),
                ),
                resources: Type.Optional(
                  Type.Object({
                    projectIds: Type.Object(
                      {
                        items: Type.Object({ type: Type.Literal('string') }),
                        required: Type.Literal(true),
                        type: Type.Literal('list'),
                      },
                      {
                        description: "Specific project IDs or all projects on the team (`['*']`).",
                      },
                    ),
                  }),
                ),
              }),
            ),
            installationId: Type.Optional(Type.String()),
            organizationId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            appId: Type.Optional(Type.String()),
            appName: Type.String(),
            organizationId: Type.Optional(Type.String()),
            permissions: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('manage:speed-insights'),
                  Type.Literal('manage:web-analytics'),
                  Type.Literal('read-write:access-group'),
                  Type.Literal('read-write:ai-gateway-api-key'),
                  Type.Literal('read-write:ai-gateway-budgets'),
                  Type.Literal('read-write:ai-gateway-byok-credentials'),
                  Type.Literal('read-write:ai-gateway-guardrails'),
                  Type.Literal('read-write:ai-gateway-private-models'),
                  Type.Literal('read-write:ai-gateway-rules'),
                  Type.Literal('read-write:ai-gateway-virtual-model-configs'),
                  Type.Literal('read-write:alerts'),
                  Type.Literal('read-write:automations'),
                  Type.Literal('read-write:billing'),
                  Type.Literal('read-write:blob'),
                  Type.Literal('read-write:connect'),
                  Type.Literal('read-write:connect-any-user-token'),
                  Type.Literal('read-write:connect-app-token'),
                  Type.Literal('read-write:deployment'),
                  Type.Literal('read-write:domain'),
                  Type.Literal('read-write:domain-registrar'),
                  Type.Literal('read-write:drains'),
                  Type.Literal('read-write:drive'),
                  Type.Literal('read-write:edge-cache'),
                  Type.Literal('read-write:edge-config'),
                  Type.Literal('read-write:firewall'),
                  Type.Literal('read-write:integration-configuration'),
                  Type.Literal('read-write:integration-resource'),
                  Type.Literal('read-write:kms'),
                  Type.Literal('read-write:messageboard'),
                  Type.Literal('read-write:project'),
                  Type.Literal('read-write:project-env-vars'),
                  Type.Literal('read-write:project-env-vars-non-production'),
                  Type.Literal('read-write:project-env-vars-production'),
                  Type.Literal('read-write:project-flags-non-production'),
                  Type.Literal('read-write:project-flags-production'),
                  Type.Literal('read-write:project-members'),
                  Type.Literal('read-write:project-protection-bypass'),
                  Type.Literal('read-write:project-trusted-sources'),
                  Type.Literal('read-write:remote-cache'),
                  Type.Literal('read-write:sandbox'),
                  Type.Literal('read-write:schedule'),
                  Type.Literal('read-write:team-members'),
                  Type.Literal('read-write:vcr'),
                  Type.Literal('read-write:vercel-ci'),
                  Type.Literal('read-write:webhooks'),
                  Type.Literal('read:access-group'),
                  Type.Literal('read:ai-gateway-budgets'),
                  Type.Literal('read:ai-gateway-byok-credentials'),
                  Type.Literal('read:ai-gateway-guardrails'),
                  Type.Literal('read:ai-gateway-private-models'),
                  Type.Literal('read:ai-gateway-rules'),
                  Type.Literal('read:ai-gateway-virtual-model-configs'),
                  Type.Literal('read:alerts'),
                  Type.Literal('read:audit-log'),
                  Type.Literal('read:automations'),
                  Type.Literal('read:billing'),
                  Type.Literal('read:connect'),
                  Type.Literal('read:deployment'),
                  Type.Literal('read:deployment-check'),
                  Type.Literal('read:domain'),
                  Type.Literal('read:drive'),
                  Type.Literal('read:event'),
                  Type.Literal('read:firewall'),
                  Type.Literal('read:integration-configuration'),
                  Type.Literal('read:integration-resource'),
                  Type.Literal('read:kms'),
                  Type.Literal('read:messageboard'),
                  Type.Literal('read:monitoring'),
                  Type.Literal('read:project'),
                  Type.Literal('read:project-env-vars-non-production'),
                  Type.Literal('read:project-env-vars-production'),
                  Type.Literal('read:project-flags'),
                  Type.Literal('read:project-members'),
                  Type.Literal('read:project-trusted-sources'),
                  Type.Literal('read:remote-cache'),
                  Type.Literal('read:sandbox'),
                  Type.Literal('read:schedule'),
                  Type.Literal('read:speed-insights'),
                  Type.Literal('read:team'),
                  Type.Literal('read:vcr'),
                  Type.Literal('read:vercel-ci'),
                  Type.Literal('read:web-analytics'),
                  Type.Literal('read:webhooks'),
                  Type.Literal('use:ai-gateway'),
                  Type.Literal('use:private-npm'),
                  Type.Literal('use:project-flags-overrides-non-production'),
                  Type.Literal('use:project-flags-overrides-production'),
                ]),
              ),
            ),
            resources: Type.Optional(
              Type.Object({
                projectIds: Type.Object(
                  {
                    items: Type.Object({ type: Type.Literal('string') }),
                    required: Type.Literal(true),
                    type: Type.Literal('list'),
                  },
                  { description: "Specific project IDs or all projects on the team (`['*']`)." },
                ),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            appId: Type.Optional(Type.String()),
            appName: Type.String(),
            secretLastFourChars: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            app: Type.Optional(
              Type.Object(
                {
                  id: Type.String({ description: "The App's ID." }),
                  name: Type.String({
                    description:
                      "The App's name at the moment this even was published (it may have changed since then).",
                  }),
                },
                { description: 'Note that not all historical events have this field.' },
              ),
            ),
            appId: Type.Optional(
              Type.String({
                description: "The App's ID. Note that not all historical events have this field.",
              }),
            ),
            appName: Type.String({
              description:
                "The App's name at the moment this even was published (it may have changed since then).",
            }),
            issuedBefore: Type.Optional(
              Type.Number({
                description:
                  'UNIX timestamp in seconds. Tokens issued before this timestamp will be revoked. Note that not all historical events have this field.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            appId: Type.Optional(Type.String()),
            appName: Type.String(),
            organizationId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            attackModeActiveUntil: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            attackModeEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            prevAttackModeActiveUntil: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            prevAttackModeEnabled: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)]),
            ),
            projectId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            expiresAt: Type.Number({ description: 'UNIX timestamp in milliseconds.' }),
            name: Type.Optional(Type.String()),
            originSessionId: Type.String({ description: 'The session it was started from.' }),
            sessionId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { name: Type.Optional(Type.String()), sessionId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            autoExposeSystemEnvs: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.Optional(Type.String()),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { avatar: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            amount: Type.Number(),
            invoiceId: Type.String(),
            lineItemCount: Type.Number(),
            refundReason: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            amount: Type.Number(),
            invoiceId: Type.String(),
            newInvoiceId: Type.String(),
            settlementMethod: Type.Union([
              Type.Literal('credited-paid'),
              Type.Literal('credited-payment-pending'),
              Type.Literal('refunded-paid'),
              Type.Literal('refunded-payment-pending'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { subscriptionId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { paymentMethodId: Type.String(), subscriptionId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            brand: Type.Optional(Type.String()),
            last4: Type.Optional(Type.String()),
            paymentMethodId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            changedFields: Type.Array(
              Type.Union([
                Type.Literal('address'),
                Type.Literal('email'),
                Type.Literal('language'),
                Type.Literal('name'),
                Type.Literal('purchaseOrder'),
                Type.Literal('tax'),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { subscriptionId: Type.Optional(Type.String()), planSlug: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            subscriptionId: Type.Optional(Type.String()),
            action: Type.Literal('cancel_plan'),
            data: Type.Union([
              Type.Object({
                planSlug: Type.Union([Type.Literal('v0_business'), Type.Literal('v0_teams')]),
                reason: Type.Optional(Type.Literal('non-payment')),
              }),
              Type.Object({ planSlug: Type.Literal('hobby') }),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            subscriptionId: Type.Optional(Type.String()),
            action: Type.Literal('resume_plan'),
            data: Type.Object({
              planSlug: Type.Union([Type.Literal('v0_business'), Type.Literal('v0_teams')]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            subscriptionId: Type.Optional(Type.String()),
            action: Type.Literal('mutate'),
            data: Type.Any(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            subscriptionId: Type.Optional(Type.String()),
            productAliases: Type.Array(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            bulkRedirectsLimit: Type.Number(),
            prevBulkRedirectsLimit: Type.Number(),
            project: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            project: Type.Object({ id: Type.String(), name: Type.String() }),
            versionId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            cn: Type.Optional(Type.String()),
            cns: Type.Optional(Type.Array(Type.String())),
            custom: Type.Union([Type.Literal(false), Type.Literal(true)]),
            id: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            cns: Type.Array(Type.String()),
            custom: Type.Union([Type.Literal(false), Type.Literal(true)]),
            id: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            cn: Type.Optional(Type.String()),
            cns: Type.Optional(Type.Array(Type.String())),
            id: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            id: Type.String(),
            newTeam: Type.Optional(Type.Object({ name: Type.String() })),
            oldTeam: Type.Optional(Type.Object({ name: Type.String() })),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { dst: Type.String(), src: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            cn: Type.Optional(Type.String()),
            cns: Type.Optional(Type.Array(Type.String())),
            id: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { cn: Type.Optional(Type.String()), cns: Type.Optional(Type.Array(Type.String())) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            actorAccountId: Type.Union([
              Type.Number({ description: 'Stable GitHub user id.' }),
              Type.Null(),
            ]),
            actorLogin: Type.String({
              description: 'Display name only. Logins are mutable; join on `actorAccountId`.',
            }),
            gitOwnerName: Type.String(),
            gitRepositoryName: Type.String(),
            headSha: Type.String(),
            isAuthor: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description:
                  'The actor opted in on their own pull request instead of approving it.',
              }),
            ),
            prNumber: Type.Number(),
            reviewUrl: Type.String(),
            team: Type.String({
              description: 'The `:must-assume` team the approval counted for, e.g. "vercel/leads".',
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            gitOwnerName: Type.String(),
            gitRepositoryName: Type.String(),
            next: Type.Object({
              autoAddReviewers: Type.Union([Type.Literal(false), Type.Literal(true)]),
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            }),
            previous: Type.Object({
              autoAddReviewers: Type.Union([Type.Literal(false), Type.Literal(true)]),
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            documentId: Type.String(),
            fingerprint: Type.String(),
            slug: Type.String(),
            title: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            count: Type.Number(),
            documents: Type.Array(
              Type.Object(
                {
                  documentId: Type.String(),
                  fingerprint: Type.String(),
                  slug: Type.String(),
                  title: Type.String(),
                },
                { description: 'A single document included in a bulk compliance download.' },
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { configuration: Type.Object({ id: Type.String(), name: Type.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            buildsEnabled: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            configuration: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            project: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            team: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            buildsEnabled: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            configuration: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            passive: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            project: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            team: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configuration: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            project: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            team: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configuration: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            newName: Type.String(),
            team: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { githubLogin: Type.String(), host: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { githubLogin: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { githubLogin: Type.String(), host: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            gitlabEmail: Type.String(),
            gitlabLogin: Type.String(),
            gitlabName: Type.Optional(Type.String()),
            zeitAccount: Type.Optional(Type.String()),
            zeitAccountType: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { gitlabLogin: Type.String(), gitlabUserId: Type.Number() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            bitbucketEmail: Type.String(),
            bitbucketLogin: Type.String(),
            bitbucketName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { bitbucketAccountId: Type.String(), bitbucketLogin: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            prevPurchasedAmount: Type.Number(),
            project: Type.Object({ id: Type.String(), name: Type.String() }),
            purchasedAmount: Type.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { metricName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { reason: Type.Optional(Type.String()), suffix: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { status: Type.String(), suffix: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { suffix: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            oldPasswordProtection: Type.Union([
              Type.Object({
                deploymentType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('all_except_custom_domains'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                ]),
              }),
              Type.Null(),
            ]),
            passwordChanged: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            passwordProtection: Type.Union([
              Type.Object({
                deploymentType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('all_except_custom_domains'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                ]),
              }),
              Type.Null(),
            ]),
            scope: Type.Literal('team'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            oldSsoProtection: Type.Union([
              Type.Object({
                april2026SecurityIncidentMigrationAppliedFrom: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('all'),
                      Type.Literal('all_except_custom_domains'),
                      Type.Literal('preview'),
                      Type.Literal('prod_deployment_urls_and_all_previews'),
                    ]),
                    Type.Null(),
                  ]),
                ),
                cve55182MigrationAppliedFrom: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('all'),
                      Type.Literal('all_except_custom_domains'),
                      Type.Literal('preview'),
                      Type.Literal('prod_deployment_urls_and_all_previews'),
                    ]),
                    Type.Null(),
                  ]),
                ),
                deploymentType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('all_except_custom_domains'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                ]),
              }),
              Type.Null(),
            ]),
            scope: Type.Union([Type.Literal('organization'), Type.Literal('team')]),
            ssoProtection: Type.Union([
              Type.Object({
                april2026SecurityIncidentMigrationAppliedFrom: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('all'),
                      Type.Literal('all_except_custom_domains'),
                      Type.Literal('preview'),
                      Type.Literal('prod_deployment_urls_and_all_previews'),
                    ]),
                    Type.Null(),
                  ]),
                ),
                cve55182MigrationAppliedFrom: Type.Optional(
                  Type.Union([
                    Type.Union([
                      Type.Literal('all'),
                      Type.Literal('all_except_custom_domains'),
                      Type.Literal('preview'),
                      Type.Literal('prod_deployment_urls_and_all_previews'),
                    ]),
                    Type.Null(),
                  ]),
                ),
                deploymentType: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('all_except_custom_domains'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                ]),
              }),
              Type.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            hookName: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            ref: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            job: Type.Object({
              deployHook: Type.Object({
                createdAt: Type.Number(),
                id: Type.String(),
                name: Type.String(),
                ref: Type.String(),
              }),
              state: Type.String(),
            }),
            project: Type.Object({ name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            checkId: Type.String(),
            checkName: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        DeploymentCheckUpdatedPayloadSchema,
        Type.Object(
          {
            alias: Type.Optional(Type.Array(Type.String())),
            deployment: Type.Optional(
              Type.Union([
                Type.Object({
                  allowListedReadyStateReasonInternal: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('EARLY_IGNORE_STEP'),
                        Type.Literal('IGNORE_STEP'),
                        Type.Literal('NAMESPACE_PRUNED'),
                        Type.Literal('UNAFFECTED_PROJECT'),
                        Type.Literal('UNVERIFIED_COMMIT'),
                      ],
                      {
                        description:
                          "A narrowed subset of the deployment's `readyStateReasonInternal` — only values in the public allowlist are permitted here. Callers should run their raw reason through `toAllowListedReadyStateReasonInternal` from `@api/events` before assigning. This keeps abuse / moderation / admin reasons out of the public activity log.",
                      },
                    ),
                  ),
                  id: Type.String(),
                  meta: Type.Record(Type.String(), Type.String()),
                  name: Type.String(),
                  readyState: Type.Optional(Type.String()),
                  url: Type.String(),
                }),
                Type.Null(),
              ]),
            ),
            deploymentId: Type.Optional(Type.String()),
            forced: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            gitCredentialSource: Type.Optional(Type.Literal('external-token')),
            name: Type.Optional(Type.String()),
            plan: Type.Optional(Type.String()),
            project: Type.Optional(Type.String()),
            projectId: Type.Optional(Type.String()),
            regions: Type.Optional(Type.Array(Type.String())),
            target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            type: Type.Optional(Type.String()),
            url: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            job: Type.Union([
              Type.Object({
                authorized: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                authorizedBy: Type.Optional(Type.String()),
                commitVerification: Type.Optional(
                  Type.Union(
                    [Type.Literal('unknown'), Type.Literal('unverified'), Type.Literal('verified')],
                    {
                      description:
                        "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    },
                  ),
                ),
                connectedProjectCount: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                createdAt: Type.Optional(Type.Number()),
                customEnvId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                deployHook: Type.Optional(
                  Type.Object({
                    createdAt: Type.Number(),
                    id: Type.String(),
                    name: Type.String(),
                    ref: Type.String(),
                  }),
                ),
                deploymentId: Type.Optional(Type.String()),
                eventful: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                forceNew: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                gitComments: Type.Optional(
                  Type.Object(
                    {
                      onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('#VERCEL_BUILD_MACHINE=TURBO'),
                        Type.Literal('#VERCEL_BUILD_PRIO_1'),
                        Type.Literal('#VERCEL_BUILD_PRIO_10'),
                        Type.Literal('#VERCEL_BUILD_PRIO_2'),
                        Type.Literal('#VERCEL_BUILD_PRIO_3'),
                        Type.Literal('#VERCEL_BUILD_PRIO_4'),
                        Type.Literal('#VERCEL_BUILD_PRIO_5'),
                        Type.Literal('#VERCEL_BUILD_PRIO_6'),
                        Type.Literal('#VERCEL_BUILD_PRIO_7'),
                        Type.Literal('#VERCEL_BUILD_PRIO_8'),
                        Type.Literal('#VERCEL_BUILD_PRIO_9'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR'),
                        Type.Literal('#VERCEL_SKIP'),
                        Type.Literal('#VERCEL_V0_MESSAGE'),
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                headInfo: Type.Object({
                  owner: Type.String(),
                  ref: Type.String(),
                  repoUuid: Type.String(),
                  sha: Type.String(),
                  slug: Type.String(),
                }),
                isManualGitDeploy: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                jobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    }),
                    {
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    },
                  ),
                ),
                jobProjectIds: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: Type.Optional(Type.String()),
                name: Type.String(),
                nsnbSideEffect: Type.Optional(
                  Type.Object(
                    {
                      action: Type.Union([
                        Type.Literal('auto-approved-member'),
                        Type.Literal('auto-approved-pending-invite'),
                      ]),
                      gitUserLogin: Type.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                owner: Type.String(),
                prId: Type.Optional(Type.Number()),
                prIdOrZero: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                projectId: Type.Optional(Type.String()),
                provider: Type.Literal('bitbucket'),
                ref: Type.String(),
                repoPushedAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                repoUuid: Type.String(),
                sha: Type.String(),
                silent: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                skippedJobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    }),
                    {
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    },
                  ),
                ),
                slug: Type.String(),
                target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                type: Type.Literal('bitbucket-push'),
                url: Type.Optional(Type.String()),
                withCache: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                workspaceUuid: Type.String(),
              }),
              Type.Object(
                {
                  createdAt: Type.Optional(Type.Number()),
                  customEnvId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  eventful: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                  gitComments: Type.Optional(
                    Type.Object({
                      onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    }),
                  ),
                  headInfo: Type.Object({
                    owner: Type.String(),
                    ref: Type.String(),
                    repoUuid: Type.String(),
                    sha: Type.String(),
                    slug: Type.String(),
                  }),
                  linkedProjectId: Type.Optional(Type.String()),
                  name: Type.String(),
                  owner: Type.String(),
                  prId: Type.Number(),
                  projectId: Type.Optional(Type.String()),
                  provider: Type.Literal('bitbucket'),
                  ref: Type.String(),
                  repoUuid: Type.String(),
                  sha: Type.String(),
                  slug: Type.String(),
                  type: Type.Literal('bitbucket-now-comment'),
                  workspaceUuid: Type.String(),
                },
                {
                  description:
                    'Represents the payload for a Bitbucket comment job This interface defines the structure of data needed when creating a job to handle comments on Bitbucket pull requests or commits.',
                },
              ),
              Type.Object({
                authorized: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                authorizedBy: Type.Optional(Type.String()),
                beforeSha: Type.Optional(Type.String()),
                committerGitUserId: Type.Optional(
                  Type.Number({
                    description:
                      'Remote account id of the committer details (github id etc, not vercel). Note that the committer name/email are user input verbatim and not verified. Github does appear to resolve the given email to the username so we can trust that. If the username matches that of the sender, which is verified info, then we can use the account id and account type. See api-incoming, where we determine and set this property Note that even with that, the account may still have been spoofed.',
                  }),
                ),
                committerGitUserType: Type.Optional(
                  Type.String({
                    description:
                      'Remote account type of the committer details (github type etc, not vercel). Note that the committer name/email are user input verbatim and not verified. Github does appear to resolve the given email to the username so we can trust that. If the username matches that of the sender, which is verified info, then we can use the account id and account type. See api-incoming, where we determine and set this property Note that even with that, the account may still have been spoofed.',
                  }),
                ),
                commitVerification: Type.Optional(
                  Type.Union(
                    [Type.Literal('unknown'), Type.Literal('unverified'), Type.Literal('verified')],
                    {
                      description:
                        "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    },
                  ),
                ),
                connectedProjectCount: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                createdAt: Type.Optional(Type.Number()),
                customEnvId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                customHost: Type.Optional(Type.String()),
                defaultBranch: Type.Optional(Type.String()),
                deployHook: Type.Optional(
                  Type.Object({
                    createdAt: Type.Number(),
                    id: Type.String(),
                    name: Type.String(),
                    ref: Type.String(),
                  }),
                ),
                deploymentId: Type.Optional(Type.String()),
                eventful: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                forceNew: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                gitComments: Type.Optional(
                  Type.Object(
                    {
                      onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('#VERCEL_BUILD_MACHINE=TURBO'),
                        Type.Literal('#VERCEL_BUILD_PRIO_1'),
                        Type.Literal('#VERCEL_BUILD_PRIO_10'),
                        Type.Literal('#VERCEL_BUILD_PRIO_2'),
                        Type.Literal('#VERCEL_BUILD_PRIO_3'),
                        Type.Literal('#VERCEL_BUILD_PRIO_4'),
                        Type.Literal('#VERCEL_BUILD_PRIO_5'),
                        Type.Literal('#VERCEL_BUILD_PRIO_6'),
                        Type.Literal('#VERCEL_BUILD_PRIO_7'),
                        Type.Literal('#VERCEL_BUILD_PRIO_8'),
                        Type.Literal('#VERCEL_BUILD_PRIO_9'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR'),
                        Type.Literal('#VERCEL_SKIP'),
                        Type.Literal('#VERCEL_V0_MESSAGE'),
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                githubDeploymentId: Type.Optional(Type.String()),
                headInfo: Type.Object(
                  {
                    org: Type.String(),
                    ref: Type.String(),
                    repo: Type.String(),
                    repoId: Type.Number(),
                    sha: Type.String(),
                  },
                  {
                    description: 'Information about the head commit/branch for a GitHub repository',
                  },
                ),
                installationId: Type.Number(),
                isManualGitDeploy: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                isPrivate: Type.Union([Type.Literal(false), Type.Literal(true)]),
                jobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    }),
                    {
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    },
                  ),
                ),
                jobProjectIds: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: Type.Optional(Type.String()),
                nsnbSideEffect: Type.Optional(
                  Type.Object(
                    {
                      action: Type.Union([
                        Type.Literal('auto-approved-member'),
                        Type.Literal('auto-approved-pending-invite'),
                      ]),
                      gitUserLogin: Type.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                org: Type.String(),
                prId: Type.Number(),
                prIdOrZero: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                projectId: Type.Optional(Type.String()),
                provider: Type.Union([
                  Type.Literal('github'),
                  Type.Literal('github-custom-host'),
                  Type.Literal('github-limited'),
                ]),
                repo: Type.String(),
                repoId: Type.Number(),
                skippedJobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    }),
                    {
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    },
                  ),
                ),
                target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                type: Type.Literal('pr'),
                url: Type.Optional(Type.String()),
                withCache: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
              }),
              Type.Object({
                authorized: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                authorizedBy: Type.Optional(Type.String()),
                beforeSha: Type.Optional(Type.String()),
                commitInfo: Type.Optional(
                  Type.Object({ earliestSha: Type.Optional(Type.String()), total: Type.Number() }),
                ),
                committerGitUserId: Type.Optional(
                  Type.Number({
                    description:
                      'Remote account id of the committer details (github id etc, not vercel). Note that the committer name/email are user input verbatim and not verified. Github does appear to resolve the given email to the username so we can trust that. If the username matches that of the sender, which is verified info, then we can use the account id and account type. See api-incoming, where we determine and set this property Note that even with that, the account may still have been spoofed.',
                  }),
                ),
                committerGitUserType: Type.Optional(
                  Type.String({
                    description:
                      'Remote account type of the committer details (github type etc, not vercel). Note that the committer name/email are user input verbatim and not verified. Github does appear to resolve the given email to the username so we can trust that. If the username matches that of the sender, which is verified info, then we can use the account id and account type. See api-incoming, where we determine and set this property Note that even with that, the account may still have been spoofed.',
                  }),
                ),
                commitVerification: Type.Optional(
                  Type.Union(
                    [Type.Literal('unknown'), Type.Literal('unverified'), Type.Literal('verified')],
                    {
                      description:
                        "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    },
                  ),
                ),
                connectedProjectCount: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                createdAt: Type.Optional(Type.Number()),
                customEnvId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                customHost: Type.Optional(Type.String()),
                defaultBranch: Type.Optional(Type.String()),
                deployHook: Type.Optional(
                  Type.Object({
                    createdAt: Type.Number(),
                    id: Type.String(),
                    name: Type.String(),
                    ref: Type.String(),
                  }),
                ),
                deploymentId: Type.Optional(Type.String()),
                eventful: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                forced: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                forceNew: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                gitComments: Type.Optional(
                  Type.Object(
                    {
                      onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('#VERCEL_BUILD_MACHINE=TURBO'),
                        Type.Literal('#VERCEL_BUILD_PRIO_1'),
                        Type.Literal('#VERCEL_BUILD_PRIO_10'),
                        Type.Literal('#VERCEL_BUILD_PRIO_2'),
                        Type.Literal('#VERCEL_BUILD_PRIO_3'),
                        Type.Literal('#VERCEL_BUILD_PRIO_4'),
                        Type.Literal('#VERCEL_BUILD_PRIO_5'),
                        Type.Literal('#VERCEL_BUILD_PRIO_6'),
                        Type.Literal('#VERCEL_BUILD_PRIO_7'),
                        Type.Literal('#VERCEL_BUILD_PRIO_8'),
                        Type.Literal('#VERCEL_BUILD_PRIO_9'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR'),
                        Type.Literal('#VERCEL_SKIP'),
                        Type.Literal('#VERCEL_V0_MESSAGE'),
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                githubDeploymentId: Type.Optional(Type.String()),
                headInfo: Type.Object(
                  {
                    org: Type.String(),
                    ref: Type.String(),
                    repo: Type.String(),
                    repoId: Type.Number(),
                    sha: Type.String(),
                  },
                  {
                    description: 'Information about the head commit/branch for a GitHub repository',
                  },
                ),
                installationId: Type.Number(),
                isManualGitDeploy: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                isPrivate: Type.Union([Type.Literal(false), Type.Literal(true)]),
                jobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    }),
                    {
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    },
                  ),
                ),
                jobProjectIds: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: Type.Optional(Type.String()),
                nsnbSideEffect: Type.Optional(
                  Type.Object(
                    {
                      action: Type.Union([
                        Type.Literal('auto-approved-member'),
                        Type.Literal('auto-approved-pending-invite'),
                      ]),
                      gitUserLogin: Type.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                org: Type.String(),
                prId: Type.Union([Type.Number(), Type.Null()]),
                prIdOrZero: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                projectId: Type.Optional(Type.String()),
                provider: Type.Union([
                  Type.Literal('github'),
                  Type.Literal('github-custom-host'),
                  Type.Literal('github-limited'),
                ]),
                repo: Type.String(),
                repoId: Type.Number(),
                repoPushedAt: Type.Union([Type.Number(), Type.Null()]),
                skippedJobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    }),
                    {
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    },
                  ),
                ),
                target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                type: Type.Literal('push'),
                url: Type.Optional(Type.String()),
                withCache: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
              }),
              Type.Object({
                beforeSha: Type.Optional(Type.String()),
                createdAt: Type.Optional(Type.Number()),
                customEnvId: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                customHost: Type.Optional(Type.String()),
                eventful: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                gitComments: Type.Optional(
                  Type.Object({
                    onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  }),
                ),
                headInfo: Type.Object(
                  {
                    org: Type.String(),
                    ref: Type.String(),
                    repo: Type.String(),
                    repoId: Type.Number(),
                    sha: Type.String(),
                  },
                  {
                    description: 'Information about the head commit/branch for a GitHub repository',
                  },
                ),
                installationId: Type.Number(),
                isPrivate: Type.Union([Type.Literal(false), Type.Literal(true)]),
                linkedProjectId: Type.Optional(Type.String()),
                org: Type.String(),
                prId: Type.Number(),
                projectId: Type.Union([Type.Any(), Type.Null()]),
                provider: Type.Union([
                  Type.Literal('github'),
                  Type.Literal('github-custom-host'),
                  Type.Literal('github-limited'),
                ]),
                repo: Type.String(),
                repoId: Type.Number(),
                type: Type.Literal('now-comment'),
              }),
              Type.Object({
                authorized: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                authorizedBy: Type.Optional(Type.String()),
                commit: Type.Optional(
                  Type.Object({
                    authorAvatar: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    authorEmail: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    authorId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    authorLogin: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    authorName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    id: Type.String(),
                  }),
                ),
                commitVerification: Type.Optional(
                  Type.Union(
                    [Type.Literal('unknown'), Type.Literal('unverified'), Type.Literal('verified')],
                    {
                      description:
                        "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    },
                  ),
                ),
                connectedProjectCount: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                createdAt: Type.Optional(Type.Number()),
                customEnvId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                deployHook: Type.Optional(
                  Type.Object({
                    createdAt: Type.Number(),
                    id: Type.String(),
                    name: Type.String(),
                    ref: Type.String(),
                  }),
                ),
                deploymentId: Type.Optional(Type.String()),
                eventful: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                forceNew: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                gitComments: Type.Optional(
                  Type.Object(
                    {
                      onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('#VERCEL_BUILD_MACHINE=TURBO'),
                        Type.Literal('#VERCEL_BUILD_PRIO_1'),
                        Type.Literal('#VERCEL_BUILD_PRIO_10'),
                        Type.Literal('#VERCEL_BUILD_PRIO_2'),
                        Type.Literal('#VERCEL_BUILD_PRIO_3'),
                        Type.Literal('#VERCEL_BUILD_PRIO_4'),
                        Type.Literal('#VERCEL_BUILD_PRIO_5'),
                        Type.Literal('#VERCEL_BUILD_PRIO_6'),
                        Type.Literal('#VERCEL_BUILD_PRIO_7'),
                        Type.Literal('#VERCEL_BUILD_PRIO_8'),
                        Type.Literal('#VERCEL_BUILD_PRIO_9'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR'),
                        Type.Literal('#VERCEL_SKIP'),
                        Type.Literal('#VERCEL_V0_MESSAGE'),
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                headInfo: Type.Object(
                  {
                    project: Type.Object({
                      defaultBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      id: Type.String(),
                      name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      namespace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    }),
                    ref: Type.String(),
                    sha: Type.String(),
                  },
                  { description: 'GitLab' },
                ),
                isManualGitDeploy: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                jobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    }),
                    {
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    },
                  ),
                ),
                jobProjectIds: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: Type.Optional(Type.String()),
                nsnbSideEffect: Type.Optional(
                  Type.Object(
                    {
                      action: Type.Union([
                        Type.Literal('auto-approved-member'),
                        Type.Literal('auto-approved-pending-invite'),
                      ]),
                      gitUserLogin: Type.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                prId: Type.Optional(Type.Number()),
                prIdOrZero: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                project: Type.Object({
                  defaultBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  id: Type.String(),
                  name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  namespace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                }),
                projectId: Type.Optional(Type.String()),
                provider: Type.Literal('gitlab'),
                ref: Type.String(),
                repoPushedAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                sha: Type.String(),
                silent: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                skippedJobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    }),
                    {
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    },
                  ),
                ),
                target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                type: Type.Literal('gitlab-push'),
                url: Type.Optional(Type.String()),
                withCache: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
              }),
              Type.Object({
                createdAt: Type.Optional(Type.Number()),
                customEnvId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                eventful: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                gitComments: Type.Optional(
                  Type.Object({
                    onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  }),
                ),
                headInfo: Type.Object(
                  {
                    project: Type.Object({
                      defaultBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      id: Type.String(),
                      name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      namespace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    }),
                    ref: Type.String(),
                    sha: Type.String(),
                  },
                  { description: 'GitLab' },
                ),
                linkedProjectId: Type.Optional(Type.String()),
                prId: Type.Number(),
                project: Type.Object({
                  defaultBranch: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  id: Type.String(),
                  name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  namespace: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  path: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                  url: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                }),
                projectId: Type.Optional(Type.String()),
                provider: Type.Literal('gitlab'),
                ref: Type.String(),
                sha: Type.String(),
                type: Type.Literal('gitlab-now-comment'),
              }),
              Type.Object({
                authorized: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                authorizedBy: Type.Optional(Type.String()),
                commitVerification: Type.Optional(
                  Type.Union(
                    [Type.Literal('unknown'), Type.Literal('unverified'), Type.Literal('verified')],
                    {
                      description:
                        "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    },
                  ),
                ),
                connectedProjectCount: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                customEnvId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                deployHook: Type.Optional(
                  Type.Object({
                    createdAt: Type.Number(),
                    id: Type.String(),
                    name: Type.String(),
                    ref: Type.String(),
                  }),
                ),
                deploymentId: Type.Optional(Type.String()),
                gitComments: Type.Optional(
                  Type.Object(
                    {
                      onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('#VERCEL_BUILD_MACHINE=TURBO'),
                        Type.Literal('#VERCEL_BUILD_PRIO_1'),
                        Type.Literal('#VERCEL_BUILD_PRIO_10'),
                        Type.Literal('#VERCEL_BUILD_PRIO_2'),
                        Type.Literal('#VERCEL_BUILD_PRIO_3'),
                        Type.Literal('#VERCEL_BUILD_PRIO_4'),
                        Type.Literal('#VERCEL_BUILD_PRIO_5'),
                        Type.Literal('#VERCEL_BUILD_PRIO_6'),
                        Type.Literal('#VERCEL_BUILD_PRIO_7'),
                        Type.Literal('#VERCEL_BUILD_PRIO_8'),
                        Type.Literal('#VERCEL_BUILD_PRIO_9'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR'),
                        Type.Literal('#VERCEL_SKIP'),
                        Type.Literal('#VERCEL_V0_MESSAGE'),
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                headInfo: Type.Object(
                  {
                    commitMetadata: Type.Optional(
                      Type.Object({
                        author: Type.Object({
                          date: Type.String(),
                          email: Type.String(),
                          name: Type.String(),
                        }),
                        committer: Type.Object({
                          date: Type.String(),
                          email: Type.String(),
                          name: Type.String(),
                        }),
                        message: Type.String(),
                      }),
                    ),
                    org: Type.String(),
                    ref: Type.String(),
                    repo: Type.String(),
                    sha: Type.String(),
                  },
                  { description: 'Vercel' },
                ),
                isManualGitDeploy: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                jobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    }),
                    {
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    },
                  ),
                ),
                jobProjectIds: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: Type.Optional(Type.String()),
                nsnbSideEffect: Type.Optional(
                  Type.Object(
                    {
                      action: Type.Union([
                        Type.Literal('auto-approved-member'),
                        Type.Literal('auto-approved-pending-invite'),
                      ]),
                      gitUserLogin: Type.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                org: Type.String(),
                prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                prIdOrZero: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                projectId: Type.Optional(Type.String()),
                provider: Type.Literal('vercel'),
                ref: Type.String(),
                repo: Type.String(),
                repoId: Type.String(),
                repoPushedAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                sha: Type.String(),
                skippedJobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    }),
                    {
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    },
                  ),
                ),
                target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                type: Type.Literal('vercel-push'),
                url: Type.Optional(Type.String()),
              }),
              Type.Object({
                authorized: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                authorizedBy: Type.Optional(Type.String()),
                beforeSha: Type.Optional(Type.String()),
                commitVerification: Type.Optional(
                  Type.Union(
                    [Type.Literal('unknown'), Type.Literal('unverified'), Type.Literal('verified')],
                    {
                      description:
                        "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    },
                  ),
                ),
                connectedProjectCount: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                createdAt: Type.Optional(Type.Number()),
                customEnvId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                defaultBranch: Type.Optional(Type.String()),
                deployHook: Type.Optional(
                  Type.Object({
                    createdAt: Type.Number(),
                    id: Type.String(),
                    name: Type.String(),
                    ref: Type.String(),
                  }),
                ),
                deploymentId: Type.Optional(Type.String()),
                eventful: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                forced: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                forceNew: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                gitComments: Type.Optional(
                  Type.Object(
                    {
                      onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
                      onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('#VERCEL_BUILD_MACHINE=TURBO'),
                        Type.Literal('#VERCEL_BUILD_PRIO_1'),
                        Type.Literal('#VERCEL_BUILD_PRIO_10'),
                        Type.Literal('#VERCEL_BUILD_PRIO_2'),
                        Type.Literal('#VERCEL_BUILD_PRIO_3'),
                        Type.Literal('#VERCEL_BUILD_PRIO_4'),
                        Type.Literal('#VERCEL_BUILD_PRIO_5'),
                        Type.Literal('#VERCEL_BUILD_PRIO_6'),
                        Type.Literal('#VERCEL_BUILD_PRIO_7'),
                        Type.Literal('#VERCEL_BUILD_PRIO_8'),
                        Type.Literal('#VERCEL_BUILD_PRIO_9'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL'),
                        Type.Literal('#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR'),
                        Type.Literal('#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR'),
                        Type.Literal('#VERCEL_SKIP'),
                        Type.Literal('#VERCEL_V0_MESSAGE'),
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                headInfo: Type.Object(
                  {
                    owner: Type.String({ description: 'Owner (namespace) slug, e.g. `acme`.' }),
                    ownerId: Type.String({ description: 'Origin namespace id (`ns_…`).' }),
                    ref: Type.String(),
                    repo: Type.String({ description: 'Repository name, e.g. `api`.' }),
                    repoId: Type.String({ description: 'Origin repository id.' }),
                    sha: Type.String(),
                  },
                  { description: 'Cursor Origin' },
                ),
                installationId: Type.String({
                  description: 'Origin installation id (`i_…`) used to resolve the credential.',
                }),
                isManualGitDeploy: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                jobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    }),
                    {
                      description:
                        'Since December 2022 Pairs of projects and owner ids to build for this build request.',
                    },
                  ),
                ),
                jobProjectIds: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: Type.Optional(Type.String()),
                nsnbSideEffect: Type.Optional(
                  Type.Object(
                    {
                      action: Type.Union([
                        Type.Literal('auto-approved-member'),
                        Type.Literal('auto-approved-pending-invite'),
                      ]),
                      gitUserLogin: Type.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                owner: Type.String(),
                prId: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                prIdOrZero: Type.Optional(
                  Type.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                projectId: Type.Optional(Type.String()),
                provider: Type.Literal('cursor-origin'),
                ref: Type.String(),
                repo: Type.String(),
                repoId: Type.String(),
                repoPushedAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                sha: Type.String(),
                skippedJobPairs: Type.Optional(
                  Type.Array(
                    Type.Array(Type.String(), {
                      minItems: 2,
                      maxItems: 2,
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    }),
                    {
                      description:
                        'Since June 2024 Pairs of projects and owner ids to immediately finish (without building) because we want to create them in a skipped state.',
                    },
                  ),
                ),
                target: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                type: Type.Literal('cursor-origin-push'),
                url: Type.Optional(Type.String()),
              }),
              Type.Object({
                createdAt: Type.Optional(Type.Number()),
                customEnvId: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
                eventful: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                gitComments: Type.Optional(
                  Type.Object({
                    onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  }),
                ),
                headInfo: Type.Object(
                  {
                    owner: Type.String({ description: 'Owner (namespace) slug, e.g. `acme`.' }),
                    ownerId: Type.String({ description: 'Origin namespace id (`ns_…`).' }),
                    ref: Type.String(),
                    repo: Type.String({ description: 'Repository name, e.g. `api`.' }),
                    repoId: Type.String({ description: 'Origin repository id.' }),
                    sha: Type.String(),
                  },
                  { description: 'Cursor Origin' },
                ),
                installationId: Type.String({
                  description: 'Origin installation id (`i_…`) used to resolve the credential.',
                }),
                linkedProjectId: Type.Optional(Type.String()),
                owner: Type.String(),
                prId: Type.Number(),
                projectId: Type.Union([Type.Any(), Type.Null()]),
                provider: Type.Literal('cursor-origin'),
                repo: Type.String(),
                repoId: Type.String(),
                type: Type.Literal('cursor-origin-now-comment'),
              }),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            newTeam: Type.Optional(Type.Object({ name: Type.String() })),
            oldTeam: Type.Optional(Type.Object({ name: Type.String() })),
            url: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            gitCommitterName: Type.String(),
            gitUserPlatform: Type.String(),
            projectId: Type.Optional(Type.String()),
            projectName: Type.String(),
            reason: Type.Optional(Type.Literal('ip_allow_list')),
            sha: Type.String(),
            source: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deployment: Type.Object({
              id: Type.String(),
              meta: Type.Record(Type.String(), Type.String()),
              name: Type.String(),
              url: Type.String(),
            }),
            deploymentId: Type.String(),
            projectId: Type.Optional(Type.String()),
            url: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deploymentId: Type.Optional(
              Type.String({
                description:
                  "The blocked deployment's id (e.g. `dpl_…`). When present, the message links it to the deployment details (inspector) page. Optional so events emitted before this field was added still render.",
              }),
            ),
            projectId: Type.Optional(Type.String()),
            projectName: Type.String(),
            ruleName: Type.Union([Type.Literal('deploymentSources'), Type.Literal('gitSources')], {
              description: 'Which rule blocked the deploy.',
            }),
            ruleProvenance: Type.Union(
              [Type.Literal('default'), Type.Literal('project'), Type.Literal('team')],
              { description: 'Team-level or project-level rule.' },
            ),
            source: Type.String({
              description: "Classified deploy source, e.g. 'cli', 'git', 'integration'.",
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            mode: Type.Union([Type.Literal('none'), Type.Null()]),
            previousMode: Type.Union([Type.Literal('none'), Type.Null()]),
            scope: Type.Literal('organization'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            mode: Type.Union([
              Type.Literal('all'),
              Type.Literal('email-domain'),
              Type.Literal('none'),
            ]),
            previousMode: Type.Union([
              Type.Literal('all'),
              Type.Literal('email-domain'),
              Type.Literal('none'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deploymentId: Type.String(),
            deploymentName: Type.Union([Type.String(), Type.Null()]),
            deploymentUrl: Type.Union([Type.String(), Type.Null()]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurationId: Type.String(),
            integrationId: Type.String(),
            integrationName: Type.String(),
            integrationSlug: Type.String(),
            ownerId: Type.String(),
            projectIds: Type.Optional(Type.Array(Type.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            domain: Type.String(),
            id: Type.String(),
            mxPriority: Type.Optional(Type.Number()),
            name: Type.String(),
            type: Type.String(),
            value: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([
              Type.Literal('add'),
              Type.Literal('delete'),
              Type.Literal('update'),
            ]),
            domain: Type.String(),
            id: Type.String(),
            initiator: Type.Union([Type.Literal('system'), Type.Literal('user')]),
            mxPriority: Type.Optional(Type.Number()),
            name: Type.String(),
            previousValue: Type.Optional(Type.String()),
            source: Type.Optional(Type.String()),
            type: Type.String(),
            value: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            domain: Type.String(),
            id: Type.String(),
            name: Type.String(),
            type: Type.String(),
            value: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            name: Type.String(),
            zone: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { currency: Type.Optional(Type.String()), name: Type.String(), price: Type.Number() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            cdnEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            name: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            name: Type.String(),
            newTeam: Type.Optional(Type.Object({ name: Type.String() })),
            oldTeam: Type.Optional(Type.Object({ name: Type.String() })),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            name: Type.String(),
            ownerName: Type.String(),
            teamId: Type.String(),
            userId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { domainId: Type.String(), name: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            id: Type.String(),
            name: Type.String(),
            nameservers: Type.Array(Type.String()),
            previousServiceType: Type.String(),
            serviceType: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            customNameservers: Type.Union([Type.Array(Type.String()), Type.Null()]),
            domain: Type.String(),
            prevCustomNameservers: Type.Union([Type.Array(Type.String()), Type.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { domain: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            domain: Type.String(),
            echMode: Type.Union([
              Type.Literal('auto'),
              Type.Literal('disabled'),
              Type.Literal('enabled'),
            ]),
            previousEchMode: Type.Union([
              Type.Literal('auto'),
              Type.Literal('disabled'),
              Type.Literal('enabled'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { domain: Type.String(), zone: Type.Union([Type.Literal(false), Type.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            domain: Type.String(),
            initiator: Type.Union([Type.Literal('system'), Type.Literal('user')]),
            previousZone: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            source: Type.Optional(Type.String()),
            zone: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            fromId: Type.Union([Type.String(), Type.Null()]),
            fromName: Type.Union([Type.String(), Type.Null()]),
            name: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            destinationId: Type.Union([Type.String(), Type.Null()]),
            destinationName: Type.Union([Type.String(), Type.Null()]),
            name: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { destinationId: Type.String(), destinationName: Type.String(), name: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            domain: Type.String(),
            renew: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            currency: Type.Optional(Type.String()),
            name: Type.String(),
            price: Type.Optional(Type.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { name: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            drainName: Type.Union([Type.String(), Type.Null()]),
            drainUrl: Type.Union([Type.String(), Type.Null()]),
            id: Type.Optional(Type.String()),
            integrationName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            drainUrl: Type.Union([Type.String(), Type.Null()]),
            integrationName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            driveName: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            region: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            driveName: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            region: Type.String(),
            snapshotId: Type.String(),
            snapshotName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            srcImages: Type.Array(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            tags: Type.Array(Type.String()),
            target: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { path: Type.String(), projectId: Type.String(), projectName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { projectId: Type.String(), projectName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            edgeConfigDigest: Type.String(),
            edgeConfigId: Type.String(),
            edgeConfigSlug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            edgeConfigDigest: Type.String(),
            edgeConfigId: Type.String(),
            edgeConfigSlug: Type.String(),
            edgeConfigBackupVersionId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            edgeConfigId: Type.String(),
            edgeConfigSchema: Type.Optional(Type.Object({})),
            edgeConfigSlug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            edgeConfigDigest: Type.Optional(Type.String()),
            edgeConfigId: Type.String(),
            edgeConfigSlug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            edgeConfig: Type.Object({ id: Type.String(), slug: Type.String() }),
            fromAccount: Type.Object({
              id: Type.String(),
              slug: Type.Optional(Type.String()),
              type: Type.Union([Type.Literal('team'), Type.Literal('user')]),
              username: Type.Optional(Type.String()),
            }),
            toAccount: Type.Object({
              id: Type.String(),
              slug: Type.Optional(Type.String()),
              type: Type.Union([Type.Literal('team'), Type.Literal('user')]),
              username: Type.Optional(Type.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            edgeConfigId: Type.String(),
            edgeConfigSlug: Type.String(),
            edgeConfigTokenId: Type.String(),
            label: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            edgeConfigId: Type.String(),
            edgeConfigSlug: Type.String(),
            edgeConfigTokenIds: Type.Array(Type.String(), { description: 'ids of deleted tokens' }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { email: Type.String(), name: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            previousRule: Type.Object({ email: Type.String() }),
            team: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            nextRule: Type.Optional(Type.Object({ email: Type.String() })),
            previousRule: Type.Optional(Type.Object({ email: Type.String() })),
            team: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deletedUid: Type.Optional(Type.String()),
            deletedUser: Type.Optional(
              Type.Object({ email: Type.String(), username: Type.String() }),
            ),
            emailDomain: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            customEnvironmentSlugs: Type.Optional(Type.Array(Type.String())),
            edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            gitBranch: Type.Optional(Type.String()),
            id: Type.Optional(Type.String()),
            ipAddress: Type.Optional(Type.String()),
            key: Type.Optional(Type.String()),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
            source: Type.Optional(Type.String()),
            target: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            customEnvironmentSlugs: Type.Optional(Type.Array(Type.String())),
            edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            gitBranch: Type.Optional(Type.String()),
            id: Type.Optional(Type.String()),
            ipAddress: Type.Optional(Type.String()),
            key: Type.Optional(Type.String()),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
            source: Type.Optional(Type.String()),
            target: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
            updateDiff: Type.Optional(
              Type.Object({
                changedComment: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                ),
                changedGitBranch: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                ),
                changedValue: Type.Union([Type.Literal(false), Type.Literal(true)], {
                  description:
                    'Indicates a value was submitted, not whether its plaintext changed.',
                }),
                customEnvironmentSlugsById: Type.Optional(
                  Type.Record(Type.String(), Type.String()),
                ),
                key: Type.Optional(Type.String()),
                newCustomEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                newKey: Type.Optional(Type.String()),
                newTarget: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('development'),
                      Type.Literal('preview'),
                      Type.Literal('production'),
                    ]),
                  ),
                ),
                newType: Type.Optional(Type.String()),
                oldCustomEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                oldTarget: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('development'),
                      Type.Literal('preview'),
                      Type.Literal('production'),
                    ]),
                  ),
                ),
                oldType: Type.Optional(Type.String()),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            customEnvironmentSlugs: Type.Optional(Type.Array(Type.String())),
            edgeConfigId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            edgeConfigTokenId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            gitBranch: Type.Optional(Type.String()),
            id: Type.Optional(Type.String()),
            ipAddress: Type.Optional(Type.String()),
            key: Type.Optional(Type.String()),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
            source: Type.Optional(Type.String()),
            target: Type.Optional(Type.Union([Type.String(), Type.Array(Type.String())])),
            deploymentId: Type.String(),
            deploymentUrl: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            changedFields: Type.Optional(Type.Array(Type.String())),
            key: Type.String(),
            organizationId: Type.String(),
            provider: Type.String(),
            repository: Type.String(),
            visibility: Type.Union([Type.Literal('config'), Type.Literal('secret')]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            applyToAllCustomEnvironments: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description: 'whether or not this env varible applies to custom environments',
              }),
            ),
            comment: Type.Optional(
              Type.String({
                description:
                  'A user provided comment that describes what this Shared Env Var is for.',
              }),
            ),
            created: Type.Optional(
              Type.String({
                format: 'date-time',
                description: 'The date when the Shared Env Var was created.',
                examples: ['2021-02-10T13:11:49.180Z'],
              }),
            ),
            createdAt: Type.Optional(
              Type.Number({
                description: 'Timestamp for when the Shared Env Var was created.',
                examples: [1609492210000],
              }),
            ),
            createdBy: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The unique identifier of the user who created the Shared Env Var.',
                  examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                }),
                Type.Null(),
              ]),
            ),
            customEnvironmentIds: Type.Optional(
              Type.Array(Type.String(), {
                description: 'The custom environment IDs that this Shared Env Var is scoped to.',
              }),
            ),
            decrypted: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description: 'whether or not this env variable is decrypted',
              }),
            ),
            deletedAt: Type.Optional(
              Type.Number({
                description: 'Timestamp for when the Shared Env Var was (soft) deleted.',
                examples: [1609492210000],
              }),
            ),
            deletedBy: Type.Optional(
              Type.Union([
                Type.String({
                  description: 'The unique identifier of the user who deleted the Shared Env Var.',
                  examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                }),
                Type.Null(),
              ]),
            ),
            id: Type.Optional(
              Type.String({
                description: 'The unique identifier of the Shared Env Var.',
                examples: ['env_XCG7t7AIHuO2SBA8667zNUiM'],
              }),
            ),
            key: Type.Optional(
              Type.String({
                description: 'The name of the Shared Env Var.',
                examples: ['my-api-key'],
              }),
            ),
            lastEditedByDisplayName: Type.Optional(
              Type.String({ description: 'The last editor full name or username.' }),
            ),
            lastEditedByPrincipal: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    avatar: Type.Optional(Type.String()),
                    id: Type.String(),
                    name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    type: Type.Literal('user'),
                    username: Type.String(),
                  },
                  {
                    description:
                      'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                  },
                ),
                Type.Object(
                  {
                    avatar: Type.Optional(Type.String()),
                    id: Type.String(),
                    name: Type.String(),
                    type: Type.Literal('app'),
                  },
                  {
                    description:
                      'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                  },
                ),
              ]),
            ),
            ownerId: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The unique identifier of the owner (team) the Shared Env Var was created for.',
                  examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                }),
                Type.Null(),
              ]),
            ),
            projectId: Type.Optional(
              Type.Array(Type.String(), {
                description:
                  'The unique identifiers of the projects which the Shared Env Var is linked to.',
                examples: [['prj_2WjyKQmM8ZnGcJsPWMrHRHrE', 'prj_2WjyKQmM8ZnGcJsPWMrasEFg']],
              }),
            ),
            target: Type.Optional(
              Type.Array(
                Type.Union(
                  [
                    Type.Literal('development'),
                    Type.Literal('preview'),
                    Type.Literal('production'),
                  ],
                  {
                    description: 'environments this env variable targets',
                    examples: ['production'],
                  },
                ),
                { description: 'environments this env variable targets', examples: ['production'] },
              ),
            ),
            type: Type.Optional(
              Type.Union(
                [
                  Type.Literal('encrypted'),
                  Type.Literal('plain'),
                  Type.Literal('sensitive'),
                  Type.Literal('system'),
                ],
                {
                  description: 'The type of this cosmos doc instance, if blank, assume secret.',
                  examples: ['encrypted'],
                },
              ),
            ),
            updatedAt: Type.Optional(
              Type.Number({
                description: 'Timestamp for when the Shared Env Var was last updated.',
                examples: [1609492210000],
              }),
            ),
            updatedBy: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'The unique identifier of the user who last updated the Shared Env Var.',
                  examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                }),
                Type.Null(),
              ]),
            ),
            value: Type.Optional(Type.String({ description: 'The value of the Shared Env Var.' })),
            ipAddress: Type.Optional(Type.String()),
            projectNames: Type.Optional(Type.Array(Type.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            envId: Type.String(),
            envKey: Type.String(),
            organizationId: Type.String(),
            provider: Type.String(),
            repository: Type.String(),
            target: Type.Array(
              Type.Union([
                Type.Literal('development'),
                Type.Literal('preview'),
                Type.Literal('production'),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            newEnvVar: Type.Optional(
              Type.Object({
                applyToAllCustomEnvironments: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'whether or not this env varible applies to custom environments',
                  }),
                ),
                comment: Type.Optional(
                  Type.String({
                    description:
                      'A user provided comment that describes what this Shared Env Var is for.',
                  }),
                ),
                created: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'The date when the Shared Env Var was created.',
                    examples: ['2021-02-10T13:11:49.180Z'],
                  }),
                ),
                createdAt: Type.Optional(
                  Type.Number({
                    description: 'Timestamp for when the Shared Env Var was created.',
                    examples: [1609492210000],
                  }),
                ),
                createdBy: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The unique identifier of the user who created the Shared Env Var.',
                      examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                    }),
                    Type.Null(),
                  ]),
                ),
                customEnvironmentIds: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'The custom environment IDs that this Shared Env Var is scoped to.',
                  }),
                ),
                decrypted: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'whether or not this env variable is decrypted',
                  }),
                ),
                deletedAt: Type.Optional(
                  Type.Number({
                    description: 'Timestamp for when the Shared Env Var was (soft) deleted.',
                    examples: [1609492210000],
                  }),
                ),
                deletedBy: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The unique identifier of the user who deleted the Shared Env Var.',
                      examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                    }),
                    Type.Null(),
                  ]),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'The unique identifier of the Shared Env Var.',
                    examples: ['env_XCG7t7AIHuO2SBA8667zNUiM'],
                  }),
                ),
                key: Type.Optional(
                  Type.String({
                    description: 'The name of the Shared Env Var.',
                    examples: ['my-api-key'],
                  }),
                ),
                lastEditedByDisplayName: Type.Optional(
                  Type.String({ description: 'The last editor full name or username.' }),
                ),
                lastEditedByPrincipal: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        avatar: Type.Optional(Type.String()),
                        id: Type.String(),
                        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        type: Type.Literal('user'),
                        username: Type.String(),
                      },
                      {
                        description:
                          'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                      },
                    ),
                    Type.Object(
                      {
                        avatar: Type.Optional(Type.String()),
                        id: Type.String(),
                        name: Type.String(),
                        type: Type.Literal('app'),
                      },
                      {
                        description:
                          'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                      },
                    ),
                  ]),
                ),
                ownerId: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The unique identifier of the owner (team) the Shared Env Var was created for.',
                      examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                    }),
                    Type.Null(),
                  ]),
                ),
                projectId: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'The unique identifiers of the projects which the Shared Env Var is linked to.',
                    examples: [['prj_2WjyKQmM8ZnGcJsPWMrHRHrE', 'prj_2WjyKQmM8ZnGcJsPWMrasEFg']],
                  }),
                ),
                target: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('development'),
                        Type.Literal('preview'),
                        Type.Literal('production'),
                      ],
                      {
                        description: 'environments this env variable targets',
                        examples: ['production'],
                      },
                    ),
                    {
                      description: 'environments this env variable targets',
                      examples: ['production'],
                    },
                  ),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('encrypted'),
                      Type.Literal('plain'),
                      Type.Literal('sensitive'),
                      Type.Literal('system'),
                    ],
                    {
                      description: 'The type of this cosmos doc instance, if blank, assume secret.',
                      examples: ['encrypted'],
                    },
                  ),
                ),
                updatedAt: Type.Optional(
                  Type.Number({
                    description: 'Timestamp for when the Shared Env Var was last updated.',
                    examples: [1609492210000],
                  }),
                ),
                updatedBy: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The unique identifier of the user who last updated the Shared Env Var.',
                      examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                    }),
                    Type.Null(),
                  ]),
                ),
                value: Type.Optional(
                  Type.String({ description: 'The value of the Shared Env Var.' }),
                ),
              }),
            ),
            oldEnvVar: Type.Optional(
              Type.Object({
                applyToAllCustomEnvironments: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'whether or not this env varible applies to custom environments',
                  }),
                ),
                comment: Type.Optional(
                  Type.String({
                    description:
                      'A user provided comment that describes what this Shared Env Var is for.',
                  }),
                ),
                created: Type.Optional(
                  Type.String({
                    format: 'date-time',
                    description: 'The date when the Shared Env Var was created.',
                    examples: ['2021-02-10T13:11:49.180Z'],
                  }),
                ),
                createdAt: Type.Optional(
                  Type.Number({
                    description: 'Timestamp for when the Shared Env Var was created.',
                    examples: [1609492210000],
                  }),
                ),
                createdBy: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The unique identifier of the user who created the Shared Env Var.',
                      examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                    }),
                    Type.Null(),
                  ]),
                ),
                customEnvironmentIds: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'The custom environment IDs that this Shared Env Var is scoped to.',
                  }),
                ),
                decrypted: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'whether or not this env variable is decrypted',
                  }),
                ),
                deletedAt: Type.Optional(
                  Type.Number({
                    description: 'Timestamp for when the Shared Env Var was (soft) deleted.',
                    examples: [1609492210000],
                  }),
                ),
                deletedBy: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The unique identifier of the user who deleted the Shared Env Var.',
                      examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                    }),
                    Type.Null(),
                  ]),
                ),
                id: Type.Optional(
                  Type.String({
                    description: 'The unique identifier of the Shared Env Var.',
                    examples: ['env_XCG7t7AIHuO2SBA8667zNUiM'],
                  }),
                ),
                key: Type.Optional(
                  Type.String({
                    description: 'The name of the Shared Env Var.',
                    examples: ['my-api-key'],
                  }),
                ),
                lastEditedByDisplayName: Type.Optional(
                  Type.String({ description: 'The last editor full name or username.' }),
                ),
                lastEditedByPrincipal: Type.Optional(
                  Type.Union([
                    Type.Object(
                      {
                        avatar: Type.Optional(Type.String()),
                        id: Type.String(),
                        name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                        type: Type.Literal('user'),
                        username: Type.String(),
                      },
                      {
                        description:
                          'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                      },
                    ),
                    Type.Object(
                      {
                        avatar: Type.Optional(Type.String()),
                        id: Type.String(),
                        name: Type.String(),
                        type: Type.Literal('app'),
                      },
                      {
                        description:
                          'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                      },
                    ),
                  ]),
                ),
                ownerId: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The unique identifier of the owner (team) the Shared Env Var was created for.',
                      examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'],
                    }),
                    Type.Null(),
                  ]),
                ),
                projectId: Type.Optional(
                  Type.Array(Type.String(), {
                    description:
                      'The unique identifiers of the projects which the Shared Env Var is linked to.',
                    examples: [['prj_2WjyKQmM8ZnGcJsPWMrHRHrE', 'prj_2WjyKQmM8ZnGcJsPWMrasEFg']],
                  }),
                ),
                target: Type.Optional(
                  Type.Array(
                    Type.Union(
                      [
                        Type.Literal('development'),
                        Type.Literal('preview'),
                        Type.Literal('production'),
                      ],
                      {
                        description: 'environments this env variable targets',
                        examples: ['production'],
                      },
                    ),
                    {
                      description: 'environments this env variable targets',
                      examples: ['production'],
                    },
                  ),
                ),
                type: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('encrypted'),
                      Type.Literal('plain'),
                      Type.Literal('sensitive'),
                      Type.Literal('system'),
                    ],
                    {
                      description: 'The type of this cosmos doc instance, if blank, assume secret.',
                      examples: ['encrypted'],
                    },
                  ),
                ),
                updatedAt: Type.Optional(
                  Type.Number({
                    description: 'Timestamp for when the Shared Env Var was last updated.',
                    examples: [1609492210000],
                  }),
                ),
                updatedBy: Type.Optional(
                  Type.Union([
                    Type.String({
                      description:
                        'The unique identifier of the user who last updated the Shared Env Var.',
                      examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'],
                    }),
                    Type.Null(),
                  ]),
                ),
                value: Type.Optional(
                  Type.String({ description: 'The value of the Shared Env Var.' }),
                ),
              }),
            ),
            updateDiff: Type.Optional(
              Type.Object({
                changedComment: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                ),
                changedGitBranch: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                ),
                changedValue: Type.Union([Type.Literal(false), Type.Literal(true)], {
                  description:
                    'Indicates a value was submitted, not whether its plaintext changed.',
                }),
                customEnvironmentSlugsById: Type.Optional(
                  Type.Record(Type.String(), Type.String()),
                ),
                key: Type.Optional(Type.String()),
                newCustomEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                newKey: Type.Optional(Type.String()),
                newTarget: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('development'),
                      Type.Literal('preview'),
                      Type.Literal('production'),
                    ]),
                  ),
                ),
                newType: Type.Optional(Type.String()),
                oldCustomEnvironmentIds: Type.Optional(Type.Array(Type.String())),
                oldTarget: Type.Optional(
                  Type.Array(
                    Type.Union([
                      Type.Literal('development'),
                      Type.Literal('preview'),
                      Type.Literal('production'),
                    ]),
                  ),
                ),
                oldType: Type.Optional(Type.String()),
                id: Type.String(),
                newProjects: Type.Optional(
                  Type.Array(
                    Type.Object({
                      projectId: Type.String(),
                      projectName: Type.Optional(Type.String()),
                    }),
                  ),
                ),
                oldProjects: Type.Optional(
                  Type.Array(
                    Type.Object({
                      projectId: Type.String(),
                      projectName: Type.Optional(Type.String()),
                    }),
                  ),
                ),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            expiresAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            projectId: Type.String(),
            scope: Type.String(),
            source: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { projectId: Type.String(), scope: Type.String(), source: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configVersion: Type.Union([Type.String(), Type.Number()]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { configVersion: Type.Union([Type.String(), Type.Number()]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configChangeCount: Type.Optional(Type.Number()),
            configChanges: Type.Optional(Type.Array(Type.Object({}))),
            configVersion: Type.Union([Type.String(), Type.Number()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configChangeCount: Type.Number(),
            configChanges: Type.Array(Type.Object({})),
            configVersion: Type.Number(),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
            restore: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            ruleGroups: Type.Record(
              Type.String(),
              Type.Object({
                action: Type.Optional(
                  Type.Union([
                    Type.Literal('challenge'),
                    Type.Literal('deny'),
                    Type.Literal('log'),
                  ]),
                ),
                active: Type.Union([Type.Literal(false), Type.Literal(true)]),
              }),
            ),
            rulesetName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Optional(
              Type.Union([Type.Literal('challenge'), Type.Literal('deny'), Type.Literal('log')]),
            ),
            active: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            rulesetName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            consumerProjectId: Type.String(),
            consumerProjectName: Type.Optional(Type.String()),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            newOwnerId: Type.String(),
            previousOwnerId: Type.String(),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { action: Type.Union([Type.Literal('disable'), Type.Literal('enable')]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            environment: Type.String(),
            expiresIn: Type.Number({ description: 'Seconds until the overrides expire.' }),
            flags: Type.Array(Type.String(), {
              description: 'The keys of the overridden flags, never their values.',
            }),
            projectId: Type.String(),
            projectIds: Type.Array(Type.String(), {
              description: 'The projects that accept the overrides: a whole microfrontends group.',
            }),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            source: Type.Union([
              Type.Literal('create'),
              Type.Literal('enable'),
              Type.Literal('upgrade'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { effectiveAt: Type.Number() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            actorAccountId: Type.Union([
              Type.String({ description: 'Stable account id on `provider`.' }),
              Type.Null(),
            ]),
            actorLogin: Type.Union([
              Type.String({
                description: 'Display name only. Logins are mutable; join on `actorAccountId`.',
              }),
              Type.Null(),
            ]),
            destinationBranch: Type.Union([
              Type.String({
                description: 'Branch actually pushed to, or the requested one if blocked.',
              }),
              Type.Null(),
            ]),
            destinationRepo: Type.String({
              description: '"owner/name", or the raw request value if blocked before it resolved.',
            }),
            failureCode: Type.Optional(
              Type.String({ description: 'Sanitized code, never a raw error message.' }),
            ),
            failureStage: Type.Optional(
              Type.Union(
                [
                  Type.Literal('authorization'),
                  Type.Literal('push'),
                  Type.Literal('unexpected'),
                  Type.Literal('unknown'),
                  Type.Literal('validation'),
                ],
                { description: 'Mirrors `PushFailureStage` in `api-git-providers`.' },
              ),
            ),
            installationId: Type.Union([
              Type.String({
                description: 'Set only when an App installation token was minted (GitHub only).',
              }),
              Type.Null(),
            ]),
            outcome: Type.Union([Type.Literal('failure'), Type.Literal('success')]),
            provider: Type.Union([
              Type.Literal('bitbucket'),
              Type.Literal('cursor-origin'),
              Type.Literal('github'),
              Type.Literal('gitlab'),
            ]),
            resultCommitSha: Type.Union([Type.String(), Type.Null()]),
            sourceCommitSha: Type.Union([Type.String(), Type.Null()]),
            sourceRepo: Type.Union([
              Type.String({
                description:
                  'Source repository, "owner/name". Null when the pushed content was generated in-request (push-files-to-repo) rather than copied from a repository.',
              }),
              Type.Null(),
            ]),
            usedAppToken: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            fromDeploymentId: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            reason: Type.Optional(Type.String()),
            toDeploymentId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurationId: Type.String(),
            integrationId: Type.String(),
            integrationName: Type.String(),
            integrationSlug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurationId: Type.String(),
            integrationId: Type.String(),
            integrationName: Type.Optional(Type.String()),
            integrationSlug: Type.String(),
            newOwner: Type.Union([
              Type.Object({ id: Type.String(), username: Type.String() }),
              Type.Null(),
            ]),
            userId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurationId: Type.String(),
            confirmedScopes: Type.Array(Type.String()),
            integrationId: Type.String(),
            integrationName: Type.String(),
            integrationSlug: Type.String(),
            ownerId: Type.String(),
            projectIds: Type.Optional(Type.Array(Type.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            integration: Type.Object({
              configurationId: Type.String(),
              id: Type.String(),
              name: Type.String(),
              slug: Type.String(),
            }),
            destinationTeamId: Type.String(),
            destinationTeamName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            integration: Type.Object({
              configurationId: Type.String(),
              id: Type.String(),
              name: Type.String(),
              slug: Type.String(),
            }),
            originTeamId: Type.String(),
            originTeamName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurations: Type.Array(
              Type.Object({
                configurationId: Type.String(),
                integrationId: Type.String(),
                integrationName: Type.Optional(Type.String()),
                integrationSlug: Type.String(),
              }),
            ),
            ownerId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            billingPlanId: Type.String(),
            billingPlanName: Type.Optional(Type.String()),
            configurationId: Type.String(),
            integrationId: Type.String(),
            integrationName: Type.String(),
            integrationSlug: Type.String(),
            ownerId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurationId: Type.String(),
            integrationId: Type.String(),
            integrationName: Type.String(),
            integrationSlug: Type.String(),
            ownerId: Type.String(),
            projectIds: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Literal('all')])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            integrationId: Type.String(),
            integrationName: Type.String(),
            integrationSlug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurationId: Type.String(),
            databaseName: Type.String(),
            errorCode: Type.Union([Type.String(), Type.Null()]),
            failedQueryIndex: Type.Union([Type.Number(), Type.Null()]),
            integrationId: Type.String(),
            integrationProductSlug: Type.String(),
            integrationSlug: Type.String(),
            queries: Type.Array(
              Type.Object({
                command: Type.Union([Type.String(), Type.Null()]),
                primaryKey: Type.Optional(
                  Type.Array(
                    Type.Object({
                      column: Type.String(),
                      value: Type.Union([Type.String(), Type.Null()]),
                    }),
                  ),
                ),
                rowCount: Type.Optional(Type.Number()),
                tables: Type.Optional(Type.Array(Type.String())),
              }),
            ),
            queryCount: Type.Number(),
            queryType: Type.Union([
              Type.Literal('data-edit'),
              Type.Literal('data-view'),
              Type.Literal('schema'),
              Type.Literal('user'),
            ]),
            readonly: Type.Union([Type.Literal(false), Type.Literal(true)]),
            resourceId: Type.String(),
            rolledBack: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurationId: Type.String(),
            errorCode: Type.Optional(Type.String()),
            integrationId: Type.String(),
            integrationProductSlug: Type.String(),
            integrationSlug: Type.String(),
            resourceId: Type.String(),
            commands: Type.Array(
              Type.Object({ command: Type.String(), errorCode: Type.Optional(Type.String()) }),
            ),
            errorIndex: Type.Optional(Type.Number()),
            readonly: Type.Union([Type.Literal(false), Type.Literal(true)]),
            requestKind: Type.Literal('raw_commands'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurationId: Type.String(),
            errorCode: Type.Optional(Type.String()),
            integrationId: Type.String(),
            integrationProductSlug: Type.String(),
            integrationSlug: Type.String(),
            resourceId: Type.String(),
            pattern: Type.Optional(Type.String()),
            requestKind: Type.Literal('list_keys'),
            type: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurationId: Type.String(),
            errorCode: Type.Optional(Type.String()),
            integrationId: Type.String(),
            integrationProductSlug: Type.String(),
            integrationSlug: Type.String(),
            resourceId: Type.String(),
            keys: Type.Array(Type.String()),
            requestKind: Type.Literal('get_keys_metadata'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configurationId: Type.String(),
            errorCode: Type.Optional(Type.String()),
            integrationId: Type.String(),
            integrationProductSlug: Type.String(),
            integrationSlug: Type.String(),
            resourceId: Type.String(),
            key: Type.String(),
            requestKind: Type.Literal('get_key_data'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            integrationId: Type.String(),
            integrationName: Type.String(),
            integrationSlug: Type.String(),
            previousSecretExpiresAt: Type.Union([Type.Number(), Type.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            accessTokenRotation: Type.Union([Type.Literal(false), Type.Literal(true)]),
            integrationId: Type.String(),
            integrationName: Type.String(),
            integrationSlug: Type.String(),
            permanentTokensExpireAt: Type.Optional(Type.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            algorithm: Type.String(),
            issuerId: Type.String(),
            issuerName: Type.String(),
            managedBy: Type.Optional(Type.String()),
            origin: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            issuerId: Type.String(),
            issuerName: Type.String(),
            managedBy: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            issuerId: Type.String(),
            issuerName: Type.String(),
            keyId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            clientId: Type.Optional(Type.String()),
            environments: Type.Optional(Type.Array(Type.String())),
            issuerId: Type.String(),
            issuerName: Type.String(),
            kind: Type.String(),
            projectId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            issuerId: Type.String(),
            issuerName: Type.String(),
            kind: Type.String(),
            policyKey: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            integrationName: Type.Optional(Type.String()),
            logDrainUrl: Type.Union([Type.String(), Type.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { integrationName: Type.Optional(Type.String()), logDrainUrl: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            login: Type.String(),
            provider: Type.Union([
              Type.Literal('apple'),
              Type.Literal('bitbucket'),
              Type.Literal('chatgpt'),
              Type.Literal('claude'),
              Type.Literal('github'),
              Type.Literal('github-custom-host'),
              Type.Literal('github-limited'),
              Type.Literal('gitlab'),
              Type.Literal('google'),
              Type.Literal('saml'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            provider: Type.Union([
              Type.Literal('apple'),
              Type.Literal('bitbucket'),
              Type.Literal('chatgpt'),
              Type.Literal('claude'),
              Type.Literal('github'),
              Type.Literal('github-custom-host'),
              Type.Literal('github-limited'),
              Type.Literal('gitlab'),
              Type.Literal('google'),
              Type.Literal('saml'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            env: Type.Optional(Type.String()),
            factors: Type.Optional(
              Type.Union([
                Type.Array(
                  Type.Object({
                    legacy: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                    origin: Type.Union([
                      Type.Literal('apple'),
                      Type.Literal('bitbucket'),
                      Type.Literal('chatgpt'),
                      Type.Literal('claude'),
                      Type.Literal('email'),
                      Type.Literal('emu-recovery'),
                      Type.Literal('github'),
                      Type.Literal('gitlab'),
                      Type.Literal('google'),
                      Type.Literal('invite'),
                      Type.Literal('magic-link'),
                      Type.Literal('otp'),
                      Type.Literal('otp-link'),
                      Type.Literal('saml'),
                      Type.Literal('webauthn'),
                    ]),
                    ssoType: Type.Optional(Type.String()),
                    teamId: Type.Optional(Type.String()),
                    username: Type.Optional(Type.String()),
                  }),
                  { minItems: 1, maxItems: 1 },
                ),
                Type.Array(
                  Type.Union([
                    Type.Object({
                      legacy: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                      origin: Type.Union([
                        Type.Literal('apple'),
                        Type.Literal('bitbucket'),
                        Type.Literal('chatgpt'),
                        Type.Literal('claude'),
                        Type.Literal('email'),
                        Type.Literal('emu-recovery'),
                        Type.Literal('github'),
                        Type.Literal('gitlab'),
                        Type.Literal('google'),
                        Type.Literal('invite'),
                        Type.Literal('magic-link'),
                        Type.Literal('otp'),
                        Type.Literal('otp-link'),
                        Type.Literal('saml'),
                        Type.Literal('webauthn'),
                      ]),
                      ssoType: Type.Optional(Type.String()),
                      teamId: Type.Optional(Type.String()),
                      username: Type.Optional(Type.String()),
                    }),
                    Type.Object({
                      origin: Type.Union([
                        Type.Literal('recovery-code'),
                        Type.Literal('totp'),
                        Type.Literal('webauthn'),
                      ]),
                    }),
                  ]),
                  { minItems: 2, maxItems: 2 },
                ),
              ]),
            ),
            geolocation: Type.Optional(
              Type.Union([
                Type.Object({
                  city: Type.Optional(Type.Object({ names: Type.Object({ en: Type.String() }) })),
                  country: Type.Object({ names: Type.Object({ en: Type.String() }) }),
                  most_specific_subdivision: Type.Optional(
                    Type.Object({ names: Type.Object({ en: Type.String() }) }),
                  ),
                  regionName: Type.Optional(Type.String()),
                }),
                Type.Null(),
              ]),
            ),
            loginSessionId: Type.Optional(
              Type.String({
                description:
                  'Browser login correlation ID. This is not an authentication credential.',
              }),
            ),
            os: Type.Optional(Type.String()),
            ssoType: Type.Optional(Type.String()),
            userAgent: Type.Optional(Type.String()),
            username: Type.Optional(Type.String()),
            viaApple: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaBitbucket: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaGithub: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaGitlab: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaGoogle: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaOTP: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaPasskey: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaSamlSso: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { projectId: Type.String(), projectName: Type.String(), toDeploymentId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { invoiceCollection: Type.Union([Type.Literal(false), Type.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            periods: Type.Array(
              Type.Object({
                endDate: Type.String(),
                percent: Type.String(),
                periodNumber: Type.Number(),
                startDate: Type.String(),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            allowedIntegrationCount: Type.Optional(Type.Number()),
            allowedIntegrationIds: Type.Optional(Type.Array(Type.String())),
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            resourceOnlyIntegrationCount: Type.Optional(Type.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { id: Type.String(), name: Type.String(), slug: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enablePolyrepoBranchRouting: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)]),
            ),
            fallbackEnvironment: Type.Optional(Type.String()),
            id: Type.String(),
            name: Type.Optional(Type.String()),
            prev: Type.Object({
              enablePolyrepoBranchRouting: Type.Optional(
                Type.Union([Type.Literal(false), Type.Literal(true)]),
              ),
              fallbackEnvironment: Type.String(),
              name: Type.String(),
              slug: Type.String(),
            }),
            slug: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            group: Type.Object({ id: Type.String(), name: Type.String(), slug: Type.String() }),
            project: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            group: Type.Object({ id: Type.String(), name: Type.String(), slug: Type.String() }),
            prev: Type.Object({
              project: Type.Object({
                microfrontends: Type.Optional(
                  Type.Union([
                    Type.Object({
                      defaultRoute: Type.Optional(
                        Type.String({
                          description:
                            'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                        }),
                      ),
                      enabled: Type.Literal(true, {
                        description: 'Whether microfrontends are enabled for this project.',
                      }),
                      freeProjectForLegacyLimits: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                        }),
                      ),
                      groupIds: Type.Array(Type.String(), {
                        minItems: 1,
                        description:
                          'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                      }),
                      isDefaultApp: Type.Literal(true),
                      updatedAt: Type.Number({
                        description:
                          'Timestamp when the microfrontends settings were last updated.',
                      }),
                    }),
                    Type.Object({
                      defaultRoute: Type.Optional(
                        Type.String({
                          description:
                            'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                        }),
                      ),
                      doNotInheritDefaultAppManagedRules: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            "Whether requests routed to this microfrontend skip the default app's managed rulesets (OWASP Core Ruleset, Bot Protection, AI Bots), so only this project's own managed rulesets apply to its routes. The default app's custom firewall rules apply either way.",
                        }),
                      ),
                      doNotRouteWithMicrofrontendsRouting: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'Whether to add microfrontends routing to aliases. This means domains in this project will route as a microfrontend.',
                        }),
                      ),
                      enabled: Type.Literal(true, {
                        description: 'Whether microfrontends are enabled for this project.',
                      }),
                      freeProjectForLegacyLimits: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                        }),
                      ),
                      groupIds: Type.Array(Type.String(), {
                        minItems: 1,
                        description:
                          'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                      }),
                      isDefaultApp: Type.Optional(Type.Literal(false)),
                      routeObservabilityToThisProject: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)], {
                          description:
                            'Whether observability data should be routed to this microfrontend project or a root project.',
                        }),
                      ),
                      updatedAt: Type.Number({
                        description:
                          'Timestamp when the microfrontends settings were last updated.',
                      }),
                    }),
                    Type.Object({
                      enabled: Type.Literal(false),
                      freeProjectForLegacyLimits: Type.Optional(
                        Type.Union([Type.Literal(false), Type.Literal(true)]),
                      ),
                      groupIds: Type.Array(Type.Any(), { minItems: 0, maxItems: 0 }),
                      updatedAt: Type.Number(),
                    }),
                  ]),
                ),
              }),
            }),
            project: Type.Object({
              id: Type.String(),
              microfrontends: Type.Optional(
                Type.Union([
                  Type.Object({
                    defaultRoute: Type.Optional(
                      Type.String({
                        description:
                          'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                      }),
                    ),
                    enabled: Type.Literal(true, {
                      description: 'Whether microfrontends are enabled for this project.',
                    }),
                    freeProjectForLegacyLimits: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                        description:
                          'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                      }),
                    ),
                    groupIds: Type.Array(Type.String(), {
                      minItems: 1,
                      description:
                        'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                    }),
                    isDefaultApp: Type.Literal(true),
                    updatedAt: Type.Number({
                      description: 'Timestamp when the microfrontends settings were last updated.',
                    }),
                  }),
                  Type.Object({
                    defaultRoute: Type.Optional(
                      Type.String({
                        description:
                          'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                      }),
                    ),
                    doNotInheritDefaultAppManagedRules: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                        description:
                          "Whether requests routed to this microfrontend skip the default app's managed rulesets (OWASP Core Ruleset, Bot Protection, AI Bots), so only this project's own managed rulesets apply to its routes. The default app's custom firewall rules apply either way.",
                      }),
                    ),
                    doNotRouteWithMicrofrontendsRouting: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                        description:
                          'Whether to add microfrontends routing to aliases. This means domains in this project will route as a microfrontend.',
                      }),
                    ),
                    enabled: Type.Literal(true, {
                      description: 'Whether microfrontends are enabled for this project.',
                    }),
                    freeProjectForLegacyLimits: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                        description:
                          'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                      }),
                    ),
                    groupIds: Type.Array(Type.String(), {
                      minItems: 1,
                      description:
                        'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                    }),
                    isDefaultApp: Type.Optional(Type.Literal(false)),
                    routeObservabilityToThisProject: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)], {
                        description:
                          'Whether observability data should be routed to this microfrontend project or a root project.',
                      }),
                    ),
                    updatedAt: Type.Number({
                      description: 'Timestamp when the microfrontends settings were last updated.',
                    }),
                  }),
                  Type.Object({
                    enabled: Type.Literal(false),
                    freeProjectForLegacyLimits: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                    groupIds: Type.Array(Type.Any(), { minItems: 0, maxItems: 0 }),
                    updatedAt: Type.Number(),
                  }),
                ]),
              ),
              name: Type.String(),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { alertId: Type.String(), alertName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            reason: Type.String(),
            actorId: Type.String({ description: 'Okta user id.' }),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { projectId: Type.Optional(Type.String()), projectName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { organizationId: Type.String(), userId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            organizationId: Type.String(),
            organizationSlug: Type.String(),
            targetUser: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { organizationId: Type.String(), organizationSlug: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { avatar: Type.Union([Type.String(), Type.Null()]), organizationId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            name: Type.String(),
            organizationId: Type.String(),
            rootTeamId: Type.String(),
            slug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { domain: Type.String(), organizationId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { directoryId: Type.String(), organizationId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            directoryGroupId: Type.String(),
            directoryId: Type.String(),
            groupName: Type.String(),
            next: Type.Object({
              organizationPermissions: Type.Array(Type.Literal('OrgAdmin')),
              teamRoles: Type.Array(
                Type.Union([
                  Type.Literal('BILLING'),
                  Type.Literal('CONTRIBUTOR'),
                  Type.Literal('DEVELOPER'),
                  Type.Literal('MEMBER'),
                  Type.Literal('OWNER'),
                  Type.Literal('SECURITY'),
                  Type.Literal('VIEWER'),
                  Type.Literal('VIEWER_FOR_PLUS'),
                ]),
              ),
              teams: Type.Record(
                Type.String(),
                Type.Object({
                  teamRoles: Type.Array(
                    Type.Union([
                      Type.Literal('BILLING'),
                      Type.Literal('CONTRIBUTOR'),
                      Type.Literal('DEVELOPER'),
                      Type.Literal('MEMBER'),
                      Type.Literal('OWNER'),
                      Type.Literal('SECURITY'),
                      Type.Literal('VIEWER'),
                      Type.Literal('VIEWER_FOR_PLUS'),
                    ]),
                  ),
                }),
              ),
            }),
            organizationId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            directoryGroupId: Type.String(),
            directoryId: Type.String(),
            organizationId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            copiedDomains: Type.Array(Type.String()),
            enabledOrganizationEmu: Type.Union([Type.Literal(false), Type.Literal(true)]),
            enabledTeamIds: Type.Array(Type.String()),
            organizationId: Type.String(),
            teamId: Type.String(),
            teamSlug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            enforcedTeamIds: Type.Array(Type.String()),
            organizationId: Type.String(),
            previousEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            trigger: Type.Union([
              Type.Literal('directory_sync_updated'),
              Type.Literal('domain_deleted'),
              Type.Literal('domain_verified'),
              Type.Literal('organization_deleted'),
              Type.Literal('saml_updated'),
              Type.Literal('team_attached'),
              Type.Literal('team_participation_updated'),
              Type.Literal('team_removed'),
              Type.Literal('toggle'),
            ]),
            unenforcedTeamIds: Type.Array(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            organizationId: Type.String(),
            teamId: Type.String(),
            teamSlug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { name: Type.String(), organizationId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { organizationId: Type.String(), slug: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            billingPlan: Type.Union([Type.Literal('enterprise'), Type.Literal('platform')]),
            organizationId: Type.String(),
            teamId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              dsyncMode: Type.Union([Type.Literal('organization'), Type.Literal('team')]),
            }),
            organizationId: Type.String(),
            previous: Type.Object({
              dsyncMode: Type.Union([Type.Literal('organization'), Type.Literal('team')]),
            }),
            teamId: Type.String(),
            teamName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            connectionType: Type.String(),
            enforced: Type.Union([Type.Literal(false), Type.Literal(true)]),
            organizationId: Type.String(),
            organizationSlug: Type.String(),
            sourceTeamId: Type.String(),
            sourceTeamName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            connectionType: Type.String(),
            organizationId: Type.String(),
            organizationSlug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enforced: Type.Union([Type.Literal(false), Type.Literal(true)]),
            organizationId: Type.String(),
            organizationSlug: Type.String(),
            previousEnforced: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            organizationId: Type.String(),
            organizationSlug: Type.String(),
            previousEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            mode: Type.Union([Type.Literal('organization'), Type.Literal('team')]),
            organizationId: Type.String(),
            previousMode: Type.Union([Type.Literal('organization'), Type.Literal('team')]),
            teamId: Type.String(),
            teamName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            blockReason: Type.Optional(Type.String()),
            cause: Type.String(),
            ownerId: Type.String(),
            siftRoute: Type.Optional(Type.Object({ name: Type.String() })),
            source: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            cause: Type.String(),
            ownerId: Type.String(),
            reason: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            source: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            blockReason: Type.Optional(Type.String()),
            cause: Type.String(),
            ownerId: Type.String(),
            source: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { cause: Type.String(), ownerId: Type.String(), source: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              allowUnsafeScriptSrcKeywords: Type.Union([Type.Literal(false), Type.Literal(true)]),
              computedConnectSrc: Type.Optional(Type.String()),
              computedConnectSrcPreview: Type.Optional(Type.String()),
              computedScriptSrc: Type.Optional(Type.String()),
              computedScriptSrcPreview: Type.Optional(Type.String()),
              connectSrcNotificationsEnabled: Type.Optional(
                Type.Union([Type.Literal(false), Type.Literal(true)]),
              ),
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              enforcementScope: Type.Optional(
                Type.Union([Type.Literal('all'), Type.Literal('preview')]),
              ),
              enforcePercentage: Type.Number(),
              mode: Type.String(),
              newResourceBlockingPolicy: Type.Union([Type.Literal('allow'), Type.Literal('block')]),
              omitScriptNonce: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            }),
            previous: Type.Union([
              Type.Object({
                allowUnsafeScriptSrcKeywords: Type.Union([Type.Literal(false), Type.Literal(true)]),
                computedConnectSrc: Type.Optional(Type.String()),
                computedConnectSrcPreview: Type.Optional(Type.String()),
                computedScriptSrc: Type.Optional(Type.String()),
                computedScriptSrcPreview: Type.Optional(Type.String()),
                connectSrcNotificationsEnabled: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                ),
                enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                enforcementScope: Type.Optional(
                  Type.Union([Type.Literal('all'), Type.Literal('preview')]),
                ),
                enforcePercentage: Type.Number(),
                mode: Type.String(),
                newResourceBlockingPolicy: Type.Union([
                  Type.Literal('allow'),
                  Type.Literal('block'),
                ]),
                omitScriptNonce: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)]),
                ),
              }),
              Type.Null(),
            ]),
            projectId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            headerName: Type.String(),
            justification: Type.String(),
            previousStatus: Type.String(),
            projectId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            headerName: Type.String(),
            justification: Type.Union([Type.String(), Type.Null()]),
            previousStatus: Type.String(),
            projectId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            connectSrcCount: Type.Number(),
            connectSrcNormalizationRulesCleared: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)]),
            ),
            connectSrcOriginCount: Type.Number(),
            connectSrcUserNormalizationRuleCount: Type.Optional(Type.Number()),
            deletedCount: Type.Number(),
            headerCount: Type.Number(),
            projectId: Type.String(),
            projectName: Type.String(),
            scriptCount: Type.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            approvalScope: Type.Optional(
              Type.Union([Type.Literal('all'), Type.Literal('preview')]),
            ),
            justification: Type.String(),
            kind: Type.Optional(Type.Union([Type.Literal('connectSrc'), Type.Literal('script')])),
            previousStatus: Type.String(),
            projectId: Type.String(),
            url: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { projectId: Type.String(), resourceUrl: Type.String(), type: Type.Literal('script') },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { headerName: Type.String(), projectId: Type.String(), type: Type.Literal('header') },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            resourceUrl: Type.String(),
            type: Type.Literal('connectSrc'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            headerName: Type.Optional(Type.String()),
            justification: Type.Union([Type.String(), Type.Null()]),
            kind: Type.Optional(Type.Union([Type.Literal('connectSrc'), Type.Literal('script')])),
            previousStatus: Type.String(),
            projectId: Type.String(),
            url: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            justification: Type.String(),
            pattern: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { newName: Type.String(), oldName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            connectorId: Type.String(),
            connectorService: Type.String(),
            connectorType: Type.String(),
            emailVerified: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            environment: Type.String(),
            externalIssuer: Type.String(),
            externalSubject: Type.String(),
            host: Type.String(),
            installationId: Type.Optional(Type.String()),
            projectId: Type.String(),
            sessionId: Type.String(),
            tenantId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              passport: Type.Optional(
                Type.Union([
                  Type.Object({
                    connectorId: Type.String(),
                    deploymentType: Type.Union([
                      Type.Literal('all'),
                      Type.Literal('all_except_custom_domains'),
                      Type.Literal('preview'),
                      Type.Literal('prod_deployment_urls_and_all_previews'),
                    ]),
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            previous: Type.Object({
              passport: Type.Optional(
                Type.Union([
                  Type.Object({
                    connectorId: Type.String(),
                    deploymentType: Type.Union([
                      Type.Literal('all'),
                      Type.Literal('all_except_custom_domains'),
                      Type.Literal('preview'),
                      Type.Literal('prod_deployment_urls_and_all_previews'),
                    ]),
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              passport: Type.Optional(
                Type.Union([
                  Type.Object({
                    connectorId: Type.String(),
                    deploymentType: Type.Union([
                      Type.Literal('all'),
                      Type.Literal('all_except_custom_domains'),
                      Type.Literal('preview'),
                      Type.Literal('prod_deployment_urls_and_all_previews'),
                    ]),
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            previous: Type.Object({
              passport: Type.Optional(
                Type.Union([
                  Type.Object({
                    connectorId: Type.String(),
                    deploymentType: Type.Union([
                      Type.Literal('all'),
                      Type.Literal('all_except_custom_domains'),
                      Type.Literal('preview'),
                      Type.Literal('prod_deployment_urls_and_all_previews'),
                    ]),
                  }),
                  Type.Null(),
                ]),
              ),
            }),
            scope: Type.Optional(Type.Literal('organization')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            perimeter: Type.Object({
              id: Type.String(),
              name: Type.String(),
              version: Type.Number(),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            perimeter: Type.Object({
              id: Type.String(),
              name: Type.String(),
              version: Type.Number(),
            }),
            sourceVersion: Type.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Array(
              Type.Object({
                enableBuilds: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'Explicit opt-in; missing values are false.',
                  }),
                ),
                enableFunctions: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description:
                      'Explicit opt-in; missing values are false. Authorization does not enable a workload.',
                  }),
                ),
                envId: Type.Union([
                  Type.String(),
                  Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                ]),
                perimeterId: Type.String(),
              }),
            ),
            previous: Type.Array(
              Type.Object({
                enableBuilds: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'Explicit opt-in; missing values are false.',
                  }),
                ),
                enableFunctions: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description:
                      'Explicit opt-in; missing values are false. Authorization does not enable a workload.',
                  }),
                ),
                envId: Type.Union([
                  Type.String(),
                  Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                ]),
                perimeterId: Type.String(),
              }),
            ),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            automated: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description:
                  'Whether the plan change was system-initiated rather than human-initiated.',
              }),
            ),
            isDowngrade: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            isReactivate: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            isTrialUpgrade: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            plan: Type.String(),
            prevPlan: Type.Optional(Type.String()),
            priorPlan: Type.Optional(Type.String()),
            reason: Type.Optional(
              Type.String({
                description:
                  'Why the plan changed. For downgrades, this is a {@link DowngradeReason} from `@api/pubsub-types` (e.g. `user_downgrade`, `trial_expired`).',
              }),
            ),
            removedMemberCount: Type.Optional(Type.Number()),
            removedUsers: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object({
                  confirmed: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  confirmedAt: Type.Optional(Type.Number()),
                  joinedFrom: Type.Optional(
                    Type.Object({
                      commitId: Type.Optional(Type.String()),
                      dsyncConnectedAt: Type.Optional(Type.Number()),
                      dsyncUserId: Type.Optional(Type.String()),
                      gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                      gitUserLogin: Type.Optional(Type.String()),
                      idpUserId: Type.Optional(Type.String()),
                      origin: Type.Union([
                        Type.Literal('account-update'),
                        Type.Literal('bitbucket'),
                        Type.Literal('dsync'),
                        Type.Literal('feedback'),
                        Type.Literal('github'),
                        Type.Literal('gitlab'),
                        Type.Literal('import'),
                        Type.Literal('link'),
                        Type.Literal('mail'),
                        Type.Literal('nsnb-auto-approve'),
                        Type.Literal('nsnb-hobby-upgrade'),
                        Type.Literal('nsnb-invite'),
                        Type.Literal('nsnb-redeploy'),
                        Type.Literal('nsnb-redeploy-attribution-card'),
                        Type.Literal('nsnb-request-access'),
                        Type.Literal('nsnb-viewer-upgrade'),
                        Type.Literal('org-admin-sync'),
                        Type.Literal('organization-teams'),
                        Type.Literal('saml'),
                        Type.Literal('teams'),
                      ]),
                      repoId: Type.Optional(Type.String()),
                      repoPath: Type.Optional(Type.String()),
                      ssoConnectedAt: Type.Optional(Type.Number()),
                      ssoIdFingerprint: Type.Optional(
                        Type.String({
                          description:
                            'How `ssoUserId` and `idpUserId` were made; absent when unknown.',
                        }),
                      ),
                      ssoUserId: Type.Optional(Type.String()),
                    }),
                  ),
                  role: Type.Union([
                    Type.Literal('BILLING'),
                    Type.Literal('CONTRIBUTOR'),
                    Type.Literal('DEVELOPER'),
                    Type.Literal('MEMBER'),
                    Type.Literal('OWNER'),
                    Type.Literal('SECURITY'),
                    Type.Literal('VIEWER'),
                    Type.Literal('VIEWER_FOR_PLUS'),
                  ]),
                }),
              ),
            ),
            timestamp: Type.Optional(Type.Number()),
            userAgent: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            automated: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description:
                  'Whether the plan change was system-initiated rather than human-initiated.',
              }),
            ),
            isDowngrade: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            isReactivate: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            isTrialUpgrade: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            plan: Type.String(),
            prevPlan: Type.Optional(Type.String()),
            priorPlan: Type.Optional(Type.String()),
            reason: Type.Optional(
              Type.String({
                description:
                  'Why the plan changed. For downgrades, this is a {@link DowngradeReason} from `@api/pubsub-types` (e.g. `user_downgrade`, `trial_expired`).',
              }),
            ),
            removedMemberCount: Type.Optional(Type.Number()),
            removedUsers: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object({
                  confirmed: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  confirmedAt: Type.Optional(Type.Number()),
                  joinedFrom: Type.Optional(
                    Type.Object({
                      commitId: Type.Optional(Type.String()),
                      dsyncConnectedAt: Type.Optional(Type.Number()),
                      dsyncUserId: Type.Optional(Type.String()),
                      gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
                      gitUserLogin: Type.Optional(Type.String()),
                      idpUserId: Type.Optional(Type.String()),
                      origin: Type.Union([
                        Type.Literal('account-update'),
                        Type.Literal('bitbucket'),
                        Type.Literal('dsync'),
                        Type.Literal('feedback'),
                        Type.Literal('github'),
                        Type.Literal('gitlab'),
                        Type.Literal('import'),
                        Type.Literal('link'),
                        Type.Literal('mail'),
                        Type.Literal('nsnb-auto-approve'),
                        Type.Literal('nsnb-hobby-upgrade'),
                        Type.Literal('nsnb-invite'),
                        Type.Literal('nsnb-redeploy'),
                        Type.Literal('nsnb-redeploy-attribution-card'),
                        Type.Literal('nsnb-request-access'),
                        Type.Literal('nsnb-viewer-upgrade'),
                        Type.Literal('org-admin-sync'),
                        Type.Literal('organization-teams'),
                        Type.Literal('saml'),
                        Type.Literal('teams'),
                      ]),
                      repoId: Type.Optional(Type.String()),
                      repoPath: Type.Optional(Type.String()),
                      ssoConnectedAt: Type.Optional(Type.Number()),
                      ssoIdFingerprint: Type.Optional(
                        Type.String({
                          description:
                            'How `ssoUserId` and `idpUserId` were made; absent when unknown.',
                        }),
                      ),
                      ssoUserId: Type.Optional(Type.String()),
                    }),
                  ),
                  role: Type.Union([
                    Type.Literal('BILLING'),
                    Type.Literal('CONTRIBUTOR'),
                    Type.Literal('DEVELOPER'),
                    Type.Literal('MEMBER'),
                    Type.Literal('OWNER'),
                    Type.Literal('SECURITY'),
                    Type.Literal('VIEWER'),
                    Type.Literal('VIEWER_FOR_PLUS'),
                  ]),
                }),
              ),
            ),
            timestamp: Type.Optional(Type.Number()),
            userAgent: Type.Optional(Type.String()),
            actorId: Type.String({ description: 'Okta user id.' }),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            currency: Type.Optional(Type.String()),
            enabled: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            price: Type.Optional(Type.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            previewDeploymentSuffix: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            previousPreviewDeploymentSuffix: Type.Optional(
              Type.Union([Type.String(), Type.Null()]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            previousTeamSuffix: Type.Union([Type.String(), Type.Null()]),
            projectCount: Type.Number(),
            reason: Type.String(),
            actorId: Type.String({ description: 'Okta user id.' }),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            endpoint: Type.Object({
              awsServiceName: Type.String(),
              configurationId: Type.String(),
              id: Type.String(),
              name: Type.String(),
              privateDnsNames: Type.Optional(Type.Array(Type.String())),
              vercelRegion: Type.String(),
            }),
            networkName: Type.Optional(Type.String()),
            scope: Type.Literal('network'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            endpoint: Type.Object({
              awsServiceName: Type.String(),
              id: Type.String(),
              name: Type.String(),
              privateDnsNames: Type.Optional(Type.Array(Type.String())),
              projectId: Type.String(),
              vercelRegion: Type.String(),
            }),
            projectName: Type.Optional(Type.String()),
            scope: Type.Optional(Type.Literal('project')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            privateLinkEndpoint: Type.Object({ id: Type.String(), name: Type.String() }),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
            scope: Type.Optional(Type.Literal('project')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            current: Type.Object({
              awsServiceName: Type.String(),
              configurationId: Type.String(),
              id: Type.String(),
              name: Type.String(),
              privateDnsNames: Type.Optional(Type.Array(Type.String())),
              vercelRegion: Type.String(),
            }),
            networkName: Type.Optional(Type.String()),
            prev: Type.Object({
              awsServiceName: Type.String(),
              configurationId: Type.String(),
              id: Type.String(),
              name: Type.String(),
              privateDnsNames: Type.Optional(Type.Array(Type.String())),
              vercelRegion: Type.String(),
            }),
            scope: Type.Literal('network'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            current: Type.Object({
              awsServiceName: Type.String(),
              id: Type.String(),
              name: Type.String(),
              privateDnsNames: Type.Optional(Type.Array(Type.String())),
              projectId: Type.String(),
              vercelRegion: Type.String(),
            }),
            prev: Type.Object({
              awsServiceName: Type.String(),
              id: Type.String(),
              name: Type.String(),
              privateDnsNames: Type.Optional(Type.Array(Type.String())),
              projectId: Type.String(),
              vercelRegion: Type.String(),
            }),
            projectName: Type.Optional(Type.String()),
            scope: Type.Optional(Type.Literal('project')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            previousEndpoint: Type.Object({
              environmentIds: Type.Optional(Type.Array(Type.String())),
              name: Type.String(),
              privateDnsNames: Type.Optional(Type.Array(Type.String())),
            }),
            privateLinkEndpoint: Type.Object({
              id: Type.String(),
              environmentIds: Type.Optional(Type.Array(Type.String())),
              name: Type.String(),
              privateDnsNames: Type.Optional(Type.Array(Type.String())),
            }),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
            scope: Type.Optional(Type.Literal('project')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            branch: Type.String(),
            projectId: Type.Optional(Type.String()),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            directoryListing: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            prevProjectAnalytics: Type.Union([
              Type.Object({
                canceledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                disabledAt: Type.Number(),
                enabledAt: Type.Number(),
                id: Type.String(),
                paidAt: Type.Optional(Type.Number()),
                sampleRatePercent: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                spendLimitInDollars: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
              }),
              Type.Null(),
            ]),
            projectAnalytics: Type.Union([
              Type.Object({
                canceledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                disabledAt: Type.Number(),
                enabledAt: Type.Number(),
                id: Type.String(),
                paidAt: Type.Optional(Type.Number()),
                sampleRatePercent: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                spendLimitInDollars: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
              }),
              Type.Null(),
            ]),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            prevProjectAnalytics: Type.Optional(Type.Union([Type.Any(), Type.Null()])),
            projectAnalytics: Type.Optional(Type.Any()),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([
              Type.Literal('disabled'),
              Type.Literal('enabled'),
              Type.Literal('regenerated'),
              Type.Literal('updated'),
            ]),
            isEnvVar: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            note: Type.Optional(Type.String()),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            avatar: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            avatarDarkMode: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enableAffectedProjectsDeployments: Type.Union([
              Type.Literal(false),
              Type.Literal(true),
            ]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enableExternalRewriteCaching: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({}),
            previous: Type.Object({}),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            productionDeploymentsFastLane: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            sourceFilesOutsideRootDirectory: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deploymentId: Type.Optional(
              Type.String({
                description: 'Deployment whose outcome caused a system-initiated elastic resize.',
              }),
            ),
            isSystemInitiated: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            nextBuildMachineSelection: Type.String(),
            nextBuildMachineType: Type.String(),
            previousBuildMachineSelection: Type.String(),
            previousBuildMachineType: Type.Optional(Type.String()),
            projectId: Type.Optional(Type.String()),
            projectName: Type.String(),
            reason: Type.Optional(
              Type.String({
                description:
                  'For system-initiated (elastic) changes, why the build machine was upgraded/downgraded. Stored as the raw reason code (see `ElasticChangeReason` in `@api/build-machines-types`) and rendered as a human-readable clause in the activity/audit log.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            widget: Type.Union([
              Type.Union([
                Type.Literal('alert'),
                Type.Literal('analytics-online'),
                Type.Literal('analytics-page-views'),
                Type.Literal('analytics-visitors'),
                Type.Literal('firewall-allowed'),
                Type.Literal('firewall-denied'),
                Type.Literal('observability-alert'),
                Type.Literal('observability-edge-requests'),
                Type.Literal('observability-error-rate'),
                Type.Literal('observability-function-invocations'),
                Type.Literal('online'),
                Type.Literal('res'),
                Type.Literal('shortcut'),
                Type.Literal('speed-insights-cls'),
                Type.Literal('speed-insights-lcp'),
                Type.Literal('speed-insights-res'),
              ]),
              Type.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            certId: Type.Optional(Type.String()),
            origin: Type.Optional(Type.String()),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
            target: Type.Optional(Type.Array(Type.String())),
            updated: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            project: Type.Object({
              id: Type.String(),
              name: Type.Optional(Type.String()),
              newConnectConfigurations: Type.Union([
                Type.Array(
                  Type.Object({
                    aws: Type.Optional(
                      Type.Object({
                        securityGroupId: Type.Optional(Type.String()),
                        subnetIds: Type.Array(Type.String()),
                      }),
                    ),
                    buildsEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    connectConfigurationId: Type.String(),
                    createdAt: Type.Number(),
                    dc: Type.Optional(Type.String()),
                    envId: Type.Union([
                      Type.String(),
                      Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                    ]),
                    passive: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    updatedAt: Type.Number(),
                  }),
                ),
                Type.Null(),
              ]),
              oldConnectConfigurations: Type.Union([
                Type.Array(
                  Type.Object({
                    aws: Type.Optional(
                      Type.Object({
                        securityGroupId: Type.Optional(Type.String()),
                        subnetIds: Type.Array(Type.String()),
                      }),
                    ),
                    buildsEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    connectConfigurationId: Type.String(),
                    createdAt: Type.Number(),
                    dc: Type.Optional(Type.String()),
                    envId: Type.Union([
                      Type.String(),
                      Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                    ]),
                    passive: Type.Union([Type.Literal(false), Type.Literal(true)]),
                    updatedAt: Type.Number(),
                  }),
                ),
                Type.Null(),
              ]),
            }),
            team: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { projectId: Type.String(), projectName: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([Type.Literal('disabled'), Type.Literal('enabled')]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { name: Type.String(), ownerId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            buildQueueConfiguration: Type.Optional(
              Type.Union([
                Type.Literal('SKIP_NAMESPACE_QUEUE'),
                Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
              ]),
            ),
            elasticConcurrencyEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            oldBuildQueueConfiguration: Type.Optional(
              Type.Union([
                Type.Literal('SKIP_NAMESPACE_QUEUE'),
                Type.Literal('WAIT_FOR_NAMESPACE_QUEUE'),
              ]),
            ),
            oldElasticConcurrencyEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            autoAssignCustomDomains: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            previewDeploymentsEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            customEnvironmentId: Type.String(),
            customEnvironmentSlug: Type.String(),
            next: Type.Object({
              branchMatcher: Type.Optional(
                Type.Object({
                  pattern: Type.String({
                    description: 'The pattern to match against branch names',
                  }),
                  type: Type.Union(
                    [Type.Literal('endsWith'), Type.Literal('equals'), Type.Literal('startsWith')],
                    { description: 'The type of matching to perform' },
                  ),
                }),
              ),
            }),
            previous: Type.Object({
              branchMatcher: Type.Optional(
                Type.Object({
                  pattern: Type.String({
                    description: 'The pattern to match against branch names',
                  }),
                  type: Type.Union(
                    [Type.Literal('endsWith'), Type.Literal('equals'), Type.Literal('startsWith')],
                    { description: 'The type of matching to perform' },
                  ),
                }),
              ),
            }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            customEnvironmentId: Type.String(),
            customEnvironmentSlug: Type.String(),
            enableSchedulesByDefault: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            customEnvironmentId: Type.String(),
            customEnvironmentSlug: Type.String(),
            enableSchedulesByDefault: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)]),
            ),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            customEnvironmentId: Type.String(),
            customEnvironmentSlug: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enableFunctionsBeta: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({ functionDefaultTimeout: Type.Number() }),
            previous: Type.Object({
              functionDefaultTimeout: Type.Union([Type.Number(), Type.Null()]),
            }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({ functionDefaultMemoryType: Type.String() }),
            previous: Type.Object({
              functionDefaultMemoryType: Type.Union([Type.String(), Type.Null()]),
            }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({ functionDefaultRegions: Type.Array(Type.String()) }),
            previous: Type.Object({
              functionDefaultRegions: Type.Union([Type.Array(Type.String()), Type.Null()]),
            }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              functionZeroConfigFailover: Type.Union([Type.Literal(false), Type.Literal(true)]),
            }),
            previous: Type.Object({
              functionZeroConfigFailover: Type.Union([
                Type.Union([Type.Literal(false), Type.Literal(true)]),
                Type.Null(),
              ]),
            }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            previewDeploymentSuffix: Type.Union([Type.String(), Type.Null()]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { newProjectName: Type.String(), projectId: Type.String(), projectName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              gitProvider: Type.Union([
                Type.Literal('bitbucket'),
                Type.Literal('cursor-origin'),
                Type.Literal('github'),
                Type.Literal('github-custom-host'),
                Type.Literal('github-limited'),
                Type.Literal('gitlab'),
                Type.Literal('v0'),
                Type.Literal('vercel'),
              ]),
              gitRepoId: Type.String(),
              gitRepositoryName: Type.String(),
            }),
            previous: Type.Optional(
              Type.Object({
                gitProvider: Type.Union([
                  Type.Literal('bitbucket'),
                  Type.Literal('cursor-origin'),
                  Type.Literal('github'),
                  Type.Literal('github-custom-host'),
                  Type.Literal('github-limited'),
                  Type.Literal('gitlab'),
                  Type.Literal('v0'),
                  Type.Literal('vercel'),
                ]),
                gitRepoId: Type.String(),
                gitRepositoryName: Type.String(),
              }),
            ),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            gitProvider: Type.Union([
              Type.Literal('bitbucket'),
              Type.Literal('cursor-origin'),
              Type.Literal('github'),
              Type.Literal('github-custom-host'),
              Type.Literal('github-limited'),
              Type.Literal('gitlab'),
              Type.Literal('v0'),
              Type.Literal('vercel'),
            ]),
            gitRepoId: Type.String(),
            gitRepositoryName: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            onPullRequest: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            onCommit: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            disableRepositoryDispatchEvents: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            createDeployments: Type.Union([Type.Literal('disabled'), Type.Literal('enabled')]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            requireVerifiedCommits: Type.Union([
              Type.Union([Type.Literal(false), Type.Literal(true)]),
              Type.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { requireVerifiedCommits: Type.Union([Type.Literal(false), Type.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            disableRepositoryDispatchEvents: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            gitCommitStatus: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            gitLFS: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            consolidatedGitCommitStatus: Type.Union([
              Type.Object({
                enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                propagateFailures: Type.Union([Type.Literal(false), Type.Literal(true)]),
              }),
              Type.Null(),
            ]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({ commandForIgnoringBuildStep: Type.Optional(Type.String()) }),
            previous: Type.Object({ commandForIgnoringBuildStep: Type.Optional(Type.String()) }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configuredBy: Type.Optional(Type.String()),
            domain: Type.String(),
            gitBranch: Type.Union([Type.String(), Type.Null()]),
            projectId: Type.String(),
            projectName: Type.String(),
            redirect: Type.Union([Type.String(), Type.Null()]),
            redirectStatusCode: Type.Union([Type.Number(), Type.Null()]),
            target: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            domain: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            redirectStatusCode: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            target: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            domain: Type.String(),
            newProjectId: Type.String(),
            newProjectName: Type.String(),
            oldProjectId: Type.String(),
            oldProjectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            domain: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            redirect: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            redirectStatusCode: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            directoryType: Type.Optional(Type.String()),
            projects: Type.Array(
              Type.Object({
                membershipCreatedAt: Type.Number(),
                projectId: Type.String(),
                role: Type.Union([
                  Type.Literal('ADMIN'),
                  Type.Literal('PROJECT_DEVELOPER'),
                  Type.Literal('PROJECT_GUEST'),
                  Type.Literal('PROJECT_VIEWER'),
                ]),
              }),
            ),
            teamMembership: Type.Optional(
              Type.Object({ uid: Type.String(), username: Type.Optional(Type.String()) }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configuredBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            domain: Type.String(),
            prevConfiguredBy: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            projectId: Type.String(),
            projectName: Type.String(),
            target: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            project: Type.Object({ id: Type.Optional(Type.String()), name: Type.String() }),
            projectMembership: Type.Union([
              Type.Object({
                createdAt: Type.Number(),
                role: Type.Union([
                  Type.Literal('ADMIN'),
                  Type.Literal('PROJECT_DEVELOPER'),
                  Type.Literal('PROJECT_GUEST'),
                  Type.Literal('PROJECT_VIEWER'),
                ]),
                uid: Type.String(),
                username: Type.Optional(Type.String()),
              }),
              Type.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            project: Type.Object({
              id: Type.Optional(Type.String()),
              invitedUserId: Type.Optional(Type.String()),
              invitedUserName: Type.String(),
              name: Type.String(),
              role: Type.Union([
                Type.Literal('ADMIN'),
                Type.Literal('PROJECT_DEVELOPER'),
                Type.Literal('PROJECT_GUEST'),
                Type.Literal('PROJECT_VIEWER'),
              ]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            project: Type.Object({ id: Type.Optional(Type.String()), name: Type.String() }),
            removedMembership: Type.Object({
              createdAt: Type.Number(),
              role: Type.Union([
                Type.Literal('ADMIN'),
                Type.Literal('PROJECT_DEVELOPER'),
                Type.Literal('PROJECT_GUEST'),
                Type.Literal('PROJECT_VIEWER'),
              ]),
              uid: Type.String(),
              username: Type.Optional(Type.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            project: Type.Object({ id: Type.String(), name: Type.String() }),
            projectMembership: Type.Object({
              createdAt: Type.Optional(Type.Number()),
              role: Type.Optional(
                Type.Union([
                  Type.Literal('ADMIN'),
                  Type.Literal('PROJECT_DEVELOPER'),
                  Type.Literal('PROJECT_GUEST'),
                  Type.Literal('PROJECT_VIEWER'),
                ]),
              ),
              uid: Type.Optional(Type.String()),
              previousRole: Type.Optional(
                Type.Union([
                  Type.Literal('ADMIN'),
                  Type.Literal('PROJECT_DEVELOPER'),
                  Type.Literal('PROJECT_GUEST'),
                  Type.Literal('PROJECT_VIEWER'),
                ]),
              ),
              username: Type.Optional(Type.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            newProjectId: Type.Optional(Type.String()),
            newProjectName: Type.String(),
            originAccountName: Type.String(),
            previousProjectId: Type.Optional(Type.String()),
            previousProjectName: Type.String(),
            transferId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            destinationAccountName: Type.Union([Type.String(), Type.Null()]),
            previousProjectId: Type.Optional(Type.String()),
            projectName: Type.String(),
            transferId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            destinationAccountId: Type.String(),
            destinationAccountName: Type.String(),
            originAccountName: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            transferId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            destinationAccountName: Type.String(),
            newProjectId: Type.Optional(Type.String()),
            newProjectName: Type.String(),
            previousProjectId: Type.Optional(Type.String()),
            previousProjectName: Type.String(),
            transferId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { projectId: Type.String(), projectName: Type.String(), source: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            oldOptionsAllowlist: Type.Optional(
              Type.Union([
                Type.Object({ paths: Type.Array(Type.Object({ value: Type.String() })) }),
                Type.Null(),
              ]),
            ),
            optionsAllowlist: Type.Optional(
              Type.Union([
                Type.Object({ paths: Type.Array(Type.Object({ value: Type.String() })) }),
                Type.Null(),
              ]),
            ),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            removeVercelRequestHeaders: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            oldPasswordProtection: Type.Union([
              Type.Union([
                Type.Object({
                  deploymentType: Type.Union([
                    Type.Literal('all'),
                    Type.Literal('all_except_custom_domains'),
                    Type.Literal('preview'),
                    Type.Literal('prod_deployment_urls_and_all_previews'),
                  ]),
                }),
                Type.Union([
                  Type.Literal('all'),
                  Type.Literal('all_except_custom_domains'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                ]),
              ]),
              Type.Null(),
            ]),
            passwordChanged: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            passwordProtection: Type.Union([
              Type.Union([
                Type.Object({
                  deploymentType: Type.Union([
                    Type.Literal('all'),
                    Type.Literal('all_except_custom_domains'),
                    Type.Literal('preview'),
                    Type.Literal('prod_deployment_urls_and_all_previews'),
                  ]),
                }),
                Type.Union([
                  Type.Literal('all'),
                  Type.Literal('all_except_custom_domains'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                ]),
              ]),
              Type.Null(),
            ]),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { projectId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { expiresAt: Type.Number(), projectId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            budgetId: Type.Optional(
              Type.String({
                description:
                  'The budget that paused the project, for `BUDGET_REACHED`. Absent on older events.',
              }),
            ),
            budgetScope: Type.Optional(
              Type.Union([
                Type.Literal('organization'),
                Type.Literal('product'),
                Type.Literal('project'),
                Type.Literal('team'),
              ]),
            ),
            projectId: Type.String(),
            projectName: Type.Optional(
              Type.String({
                description:
                  'Display name for Activity links. Optional for events stored before it was published.',
              }),
            ),
            reasonCode: Type.Optional(
              Type.Union([
                Type.Literal('BACKOFFICE'),
                Type.Literal('BUDGET_REACHED'),
                Type.Literal('PUBLIC_API'),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            consent: Type.Union([Type.Literal('granted'), Type.Literal('refused')]),
            projectId: Type.Optional(Type.String()),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deploymentId: Type.String(),
            projectAccountId: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            rollbackDescription: Type.Optional(
              Type.Object(
                {
                  createdAt: Type.Number({
                    description: 'Timestamp of when the rollback was requested.',
                  }),
                  description: Type.String({
                    description:
                      'User-supplied explanation of why they rolled back the project. Limited to 250 characters.',
                  }),
                  principal: Type.Optional(
                    Type.Union([
                      Type.Object(
                        {
                          project: Type.Object({ id: Type.String() }),
                          type: Type.Literal('project'),
                        },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      Type.Object(
                        {
                          app: Type.Object({
                            clientId: Type.Optional(
                              Type.String({
                                description:
                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                              }),
                            ),
                            id: Type.String({
                              description:
                                'The internal ID of the Vercel App backing this principal.',
                            }),
                          }),
                          type: Type.Literal('app'),
                        },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      Type.Object(
                        {
                          integration: Type.Object({
                            configurationId: Type.String(),
                            integrationId: Type.String(),
                          }),
                          type: Type.Literal('integration'),
                        },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      Type.Object(
                        { type: Type.Literal('system') },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      Type.Object(
                        {
                          type: Type.Literal('user'),
                          via: Type.Union([
                            Type.Union([
                              Type.Object(
                                {
                                  app: Type.Object({
                                    clientId: Type.Optional(
                                      Type.String({
                                        description:
                                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                      }),
                                    ),
                                    id: Type.String({
                                      description:
                                        'The internal ID of the Vercel App backing this principal.',
                                    }),
                                  }),
                                  type: Type.Literal('app'),
                                },
                                {
                                  description:
                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                },
                              ),
                              Type.Object(
                                {
                                  integration: Type.Object({
                                    configurationId: Type.String(),
                                    integrationId: Type.String(),
                                  }),
                                  type: Type.Literal('integration'),
                                },
                                {
                                  description:
                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                },
                              ),
                            ]),
                            Type.Null(),
                          ]),
                          user: Type.Object({ id: Type.String() }),
                        },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                    ]),
                  ),
                  userId: Type.Optional(
                    Type.String({
                      description:
                        'The ID of the user who rolled back the project, when the principal was a user.',
                    }),
                  ),
                  username: Type.Optional(
                    Type.String({
                      description:
                        'The username of the user who rolled back the project, when the principal was a user.',
                    }),
                  ),
                },
                {
                  description:
                    'Description of why a project was rolled back, and by whom. Note that lastAliasRequest contains the from/to details of the rollback.',
                },
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            targetDeploymentId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            targetDeploymentId: Type.Optional(Type.String()),
            newTargetPercentage: Type.Optional(Type.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Union([
              Type.Object({
                deploymentSources: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
                gitSources: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
              }),
              Type.Null(),
            ]),
            previous: Type.Union([
              Type.Object({
                deploymentSources: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
                gitSources: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
              }),
              Type.Null(),
            ]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            failoverRegions: Type.Optional(Type.Array(Type.String())),
            projectId: Type.String(),
            projectName: Type.String(),
            region: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              issuerMode: Type.Union([Type.Literal('global'), Type.Literal('team')]),
            }),
            previous: Type.Object({
              issuerMode: Type.Optional(Type.Union([Type.Literal('global'), Type.Literal('team')])),
            }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            customerSupportCodeVisibility: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            gitForkProtection: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            protectedSourcemaps: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            inheritDeploymentProtection: Type.Union([Type.Literal(false), Type.Literal(true)]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            publicSource: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              expiration: Type.Optional(Type.String()),
              expirationCanceled: Type.Optional(Type.String()),
              expirationErrored: Type.Optional(Type.String()),
              expirationProduction: Type.Optional(Type.String()),
            }),
            previous: Type.Object({
              expiration: Type.Optional(Type.String()),
              expirationCanceled: Type.Optional(Type.String()),
              expirationErrored: Type.Optional(Type.String()),
              expirationProduction: Type.Optional(Type.String()),
            }),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({ skewProtectionBoundaryAt: Type.Number() }),
            previous: Type.Object({ skewProtectionBoundaryAt: Type.Optional(Type.Number()) }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({ skewProtectionMaxAge: Type.Number() }),
            previous: Type.Object({ skewProtectionMaxAge: Type.Optional(Type.Number()) }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({ skewProtectionAllowedDomains: Type.Array(Type.String()) }),
            previous: Type.Object({
              skewProtectionAllowedDomains: Type.Optional(Type.Array(Type.String())),
            }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            oldSsoProtection: Type.Union([
              Type.Union([
                Type.Object({
                  april2026SecurityIncidentMigrationAppliedFrom: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.Literal('all'),
                        Type.Literal('all_except_custom_domains'),
                        Type.Literal('preview'),
                        Type.Literal('prod_deployment_urls_and_all_previews'),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                  cve55182MigrationAppliedFrom: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.Literal('all'),
                        Type.Literal('all_except_custom_domains'),
                        Type.Literal('preview'),
                        Type.Literal('prod_deployment_urls_and_all_previews'),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                  deploymentType: Type.Union([
                    Type.Literal('all'),
                    Type.Literal('all_except_custom_domains'),
                    Type.Literal('preview'),
                    Type.Literal('prod_deployment_urls_and_all_previews'),
                  ]),
                }),
                Type.Union([
                  Type.Literal('all'),
                  Type.Literal('all_except_custom_domains'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                ]),
              ]),
              Type.Null(),
            ]),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
            ssoProtection: Type.Union([
              Type.Union([
                Type.Object({
                  april2026SecurityIncidentMigrationAppliedFrom: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.Literal('all'),
                        Type.Literal('all_except_custom_domains'),
                        Type.Literal('preview'),
                        Type.Literal('prod_deployment_urls_and_all_previews'),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                  cve55182MigrationAppliedFrom: Type.Optional(
                    Type.Union([
                      Type.Union([
                        Type.Literal('all'),
                        Type.Literal('all_except_custom_domains'),
                        Type.Literal('preview'),
                        Type.Literal('prod_deployment_urls_and_all_previews'),
                      ]),
                      Type.Null(),
                    ]),
                  ),
                  deploymentType: Type.Union([
                    Type.Literal('all'),
                    Type.Literal('all_except_custom_domains'),
                    Type.Literal('preview'),
                    Type.Literal('prod_deployment_urls_and_all_previews'),
                  ]),
                }),
                Type.Union([
                  Type.Literal('all'),
                  Type.Literal('all_except_custom_domains'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                ]),
              ]),
              Type.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              project: Type.Object({
                id: Type.Optional(Type.String()),
                staticIps: Type.Object({
                  buildRegion: Type.Optional(Type.String()),
                  builds: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                  enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  regions: Type.Optional(Type.Array(Type.String())),
                }),
              }),
            }),
            previous: Type.Object({
              project: Type.Object({
                id: Type.Optional(Type.String()),
                staticIps: Type.Object({
                  buildRegion: Type.Optional(Type.String()),
                  builds: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                  enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  regions: Type.Optional(Type.Array(Type.String())),
                }),
              }),
            }),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deliveryMode: Type.Union([Type.Literal('directed'), Type.Literal('link')]),
            destinationAccountId: Type.Optional(Type.String()),
            destinationAccountName: Type.Optional(Type.String()),
            originAccountId: Type.String(),
            originAccountName: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            requestedByUserId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deliveryMode: Type.Union([Type.Literal('directed'), Type.Literal('link')]),
            destinationAccountId: Type.Optional(Type.String()),
            destinationAccountName: Type.Optional(Type.String()),
            originAccountId: Type.String(),
            originAccountName: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            requestedByUserId: Type.Optional(Type.String()),
            expiresAt: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deliveryMode: Type.Union([Type.Literal('directed'), Type.Literal('link')]),
            destinationAccountId: Type.Optional(Type.String()),
            destinationAccountName: Type.Optional(Type.String()),
            originAccountId: Type.String(),
            originAccountName: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            requestedByUserId: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            addedAddresses: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
            oldTrustedIps: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.Literal('all'),
                  Type.Literal('all_except_custom_domains'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                  Type.Literal('production'),
                ]),
                Type.Null(),
              ]),
            ),
            projectId: Type.String(),
            projectName: Type.String(),
            removedAddresses: Type.Optional(Type.Union([Type.Array(Type.String()), Type.Null()])),
            trustedIps: Type.Optional(
              Type.Union([
                Type.Union([
                  Type.Literal('all'),
                  Type.Literal('all_except_custom_domains'),
                  Type.Literal('preview'),
                  Type.Literal('prod_deployment_urls_and_all_previews'),
                  Type.Literal('production'),
                ]),
                Type.Null(),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            addedProjects: Type.Array(Type.Object({ id: Type.String(), name: Type.String() })),
            addedProviders: Type.Array(Type.String()),
            enableVercelCiSameRepository: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)]),
            ),
            projectId: Type.String(),
            projectName: Type.String(),
            removedProjects: Type.Array(Type.Object({ id: Type.String(), name: Type.String() })),
            removedProviders: Type.Array(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.Optional(
              Type.String({
                description:
                  'Display name for Activity links. Optional for events stored before it was published.',
              }),
            ),
            reasonCode: Type.Optional(
              Type.Union([Type.Literal('BACKOFFICE'), Type.Literal('PUBLIC_API')]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            prevProjectWebAnalytics: Type.Optional(
              Type.Union([
                Type.Object({
                  canceledAt: Type.Optional(Type.Number()),
                  disabledAt: Type.Optional(Type.Number()),
                  enabledAt: Type.Optional(Type.Number()),
                  hasData: Type.Optional(Type.Literal(true)),
                  id: Type.String(),
                }),
                Type.Null(),
              ]),
            ),
            projectId: Type.String(),
            projectName: Type.String(),
            projectWebAnalytics: Type.Optional(
              Type.Object({
                canceledAt: Type.Optional(Type.Number()),
                disabledAt: Type.Optional(Type.Number()),
                enabledAt: Type.Optional(Type.Number()),
                hasData: Type.Optional(Type.Literal(true)),
                id: Type.String(),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            gitProvider: Type.String(),
            gitProviderGroupDescriptor: Type.String(),
            gitScope: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { connectionId: Type.String(), connectionType: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            connectionId: Type.String(),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
            certificateFingerprints: Type.Array(Type.String()),
            attributeMappingChanged: Type.Optional(Type.Literal(true)),
            attributeMappingOnly: Type.Optional(
              Type.Literal(true, {
                description: 'Only the attribute mapping changed; the IdP and its URLs are kept.',
              }),
            ),
            created: Type.Union([Type.Literal(false), Type.Literal(true)]),
            previousCertificateFingerprints: Type.Optional(Type.Array(Type.String())),
            rebind: Type.Optional(
              Type.Literal(true, {
                description:
                  'The IdP or the user id rule changed, so members re-bind by email once.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            attributeMappingChanged: Type.Optional(Type.Literal(true)),
            attributeMappingOnly: Type.Optional(
              Type.Literal(true, {
                description: 'Only the attribute mapping changed; the IdP and its URLs are kept.',
              }),
            ),
            certificateFingerprints: Type.Array(Type.String()),
            connectionId: Type.String(),
            created: Type.Union([Type.Literal(false), Type.Literal(true)]),
            previousCertificateFingerprints: Type.Optional(Type.Array(Type.String())),
            rebind: Type.Optional(
              Type.Literal(true, {
                description:
                  'The IdP or the user id rule changed, so members re-bind by email once.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            connectionId: Type.Optional(Type.String()),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Optional(Type.Literal('admin')),
            certificateFingerprints: Type.Optional(Type.Array(Type.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { certificateFingerprints: Type.Array(Type.String()), connectionId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            connectionId: Type.Optional(Type.String()),
            to: Type.Optional(Type.Union([Type.Literal('previous'), Type.Literal('vercel')])),
            certificateFingerprints: Type.Optional(Type.Array(Type.String())),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Optional(Type.Literal('admin')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            connectionId: Type.Optional(Type.String()),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Optional(Type.Literal('admin')),
            keyId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            connectionId: Type.Optional(Type.String()),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Optional(Type.Literal('admin')),
            keyId: Type.String(),
            signingEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            signingKeyId: Type.Union([Type.String(), Type.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { projectId: Type.String(), sandboxId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alias: Type.String(),
            projectId: Type.Optional(Type.String()),
            sandboxId: Type.Optional(Type.String()),
            sandboxName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            expiryNotificationLeadTime: Type.Number(),
            projectId: Type.String(),
            projectName: Type.String(),
            sandboxName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            processes: Type.Union([Type.Literal('preserve'), Type.Literal('stop')]),
            projectId: Type.String(),
            sandboxName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            snapshotId: Type.String(),
            targetRegions: Type.Array(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            email: Type.String(),
            name: Type.String(),
            projectId: Type.String(),
            sandboxId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { instances: Type.Number(), url: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { email: Type.String(), verified: Type.Union([Type.Literal(false), Type.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            email: Type.String(),
            verified: Type.Union([Type.Literal(false), Type.Literal(true)]),
            actorId: Type.String({ description: 'Okta user id.' }),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { email: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            name: Type.Union([Type.String(), Type.Object({ name: Type.String() })]),
            uid: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { newName: Type.String(), oldName: Type.String(), uid: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            firstEnabledAt: Type.Optional(Type.Number()),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
            updatedAt: Type.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { bio: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            max: Type.Number(),
            min: Type.Number(),
            scalingRules: Type.Record(
              Type.String(),
              Type.Object({ max: Type.Number(), min: Type.Number() }),
            ),
            url: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            env: Type.Optional(Type.String()),
            factors: Type.Optional(
              Type.Array(
                Type.Object({
                  legacy: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
                  origin: Type.Union([
                    Type.Literal('apple'),
                    Type.Literal('bitbucket'),
                    Type.Literal('chatgpt'),
                    Type.Literal('claude'),
                    Type.Literal('email'),
                    Type.Literal('github'),
                    Type.Literal('gitlab'),
                    Type.Literal('google'),
                    Type.Literal('otp'),
                    Type.Literal('saml'),
                  ]),
                  ssoType: Type.Optional(Type.String()),
                  teamId: Type.Optional(Type.String()),
                  username: Type.Optional(Type.String()),
                }),
                { minItems: 1, maxItems: 1 },
              ),
            ),
            geolocation: Type.Optional(
              Type.Union([
                Type.Object({
                  city: Type.Optional(Type.Object({ names: Type.Object({ en: Type.String() }) })),
                  country: Type.Object({ names: Type.Object({ en: Type.String() }) }),
                  most_specific_subdivision: Type.Optional(
                    Type.Object({ names: Type.Object({ en: Type.String() }) }),
                  ),
                  regionName: Type.Optional(Type.String()),
                }),
                Type.Null(),
              ]),
            ),
            os: Type.Optional(Type.String()),
            ssoType: Type.Optional(Type.String()),
            userAgent: Type.Optional(Type.String()),
            username: Type.Optional(Type.String()),
            viaApple: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaBitbucket: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaGithub: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaGitlab: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaGoogle: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaOTP: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaPasskey: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            viaSamlSso: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            bitbucketEmail: Type.String(),
            bitbucketLogin: Type.String(),
            bitbucketName: Type.String(),
            email: Type.String(),
            zeitAccount: Type.String(),
            zeitAccountType: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            email: Type.String(),
            githubLogin: Type.String(),
            zeitAccount: Type.String(),
            zeitAccountType: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            email: Type.String(),
            gitlabEmail: Type.String(),
            gitlabLogin: Type.String(),
            gitlabName: Type.String(),
            zeitAccount: Type.String(),
            zeitAccountType: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            analyticsId: Type.Optional(Type.String()),
            previous: Type.Object({
              sampleRatePercent: Type.Union([Type.Number(), Type.Null()]),
              spendLimitInDollars: Type.Union([Type.Number(), Type.Null()]),
            }),
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
            sampleRatePercent: Type.Union([Type.Number(), Type.Null()]),
            spendLimitInDollars: Type.Union([Type.Number(), Type.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            budget: Type.Object({
              budgetItem: Type.Object(
                {
                  createdAt: Type.Number({ description: 'Date time when budget is created' }),
                  fixedBudget: Type.Number({ description: 'Budget amount (USD / dollars)' }),
                  id: Type.String({ description: 'Sort key that needs to be unique per teamId' }),
                  isActive: Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'Is the budget currently active for a customer',
                  }),
                  notifiedAt: Type.Array(Type.Number()),
                  pauseProjects: Type.Optional(
                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                      description: 'Should all projects be paused if budget is exceeded',
                    }),
                  ),
                  previousSpend: Type.Array(Type.Number()),
                  scope: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('organization'),
                        Type.Literal('product'),
                        Type.Literal('project'),
                        Type.Literal('team'),
                      ],
                      {
                        description:
                          'Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).',
                      },
                    ),
                  ),
                  scopeId: Type.Optional(
                    Type.String({
                      description:
                        'What the budget caps: team id for `team`, organization id for `organization`, project id for `project`, product id for `product`.',
                    }),
                  ),
                  teamId: Type.String({ description: 'Partition key' }),
                  type: Type.Literal('fixed'),
                  updatedAt: Type.Optional(
                    Type.Number({ description: 'Date time when budget is updated last' }),
                  ),
                  webhookId: Type.Optional(
                    Type.String({
                      description:
                        'Webhook id that corresponds to a webhook in Cosmos webhook collection',
                    }),
                  ),
                },
                {
                  description:
                    'Represents a budget for tracking and notifying teams on their spending.',
                },
              ),
            }),
            projectId: Type.Optional(
              Type.String({
                description: 'Stored for project budgets. Same value as `budget.scopeId`.',
              }),
            ),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            budget: Type.Object(
              {
                createdAt: Type.Number({ description: 'Date time when budget is created' }),
                fixedBudget: Type.Number({ description: 'Budget amount (USD / dollars)' }),
                id: Type.String({ description: 'Sort key that needs to be unique per teamId' }),
                isActive: Type.Union([Type.Literal(false), Type.Literal(true)], {
                  description: 'Is the budget currently active for a customer',
                }),
                notifiedAt: Type.Array(Type.Number()),
                pauseProjects: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'Should all projects be paused if budget is exceeded',
                  }),
                ),
                previousSpend: Type.Array(Type.Number()),
                scope: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('organization'),
                      Type.Literal('product'),
                      Type.Literal('project'),
                      Type.Literal('team'),
                    ],
                    {
                      description:
                        'Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).',
                    },
                  ),
                ),
                scopeId: Type.Optional(
                  Type.String({
                    description:
                      'What the budget caps: team id for `team`, organization id for `organization`, project id for `project`, product id for `product`.',
                  }),
                ),
                teamId: Type.String({ description: 'Partition key' }),
                type: Type.Literal('fixed'),
                updatedAt: Type.Optional(
                  Type.Number({ description: 'Date time when budget is updated last' }),
                ),
                webhookId: Type.Optional(
                  Type.String({
                    description:
                      'Webhook id that corresponds to a webhook in Cosmos webhook collection',
                  }),
                ),
              },
              {
                description:
                  'Represents a budget for tracking and notifying teams on their spending.',
              },
            ),
            projectId: Type.Optional(
              Type.String({
                description: 'Stored for project budgets. Same value as `budget.scopeId`.',
              }),
            ),
            projectName: Type.Optional(Type.String()),
            scopeName: Type.Optional(
              Type.String({
                description:
                  "Stored when activity clients can't resolve the name, as for products.",
              }),
            ),
            webhookUrl: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            budget: Type.Object(
              {
                createdAt: Type.Number({ description: 'Date time when budget is created' }),
                fixedBudget: Type.Number({ description: 'Budget amount (USD / dollars)' }),
                id: Type.String({ description: 'Sort key that needs to be unique per teamId' }),
                isActive: Type.Union([Type.Literal(false), Type.Literal(true)], {
                  description: 'Is the budget currently active for a customer',
                }),
                notifiedAt: Type.Array(Type.Number()),
                pauseProjects: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'Should all projects be paused if budget is exceeded',
                  }),
                ),
                previousSpend: Type.Array(Type.Number()),
                scope: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('organization'),
                      Type.Literal('product'),
                      Type.Literal('project'),
                      Type.Literal('team'),
                    ],
                    {
                      description:
                        'Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).',
                    },
                  ),
                ),
                scopeId: Type.Optional(
                  Type.String({
                    description:
                      'What the budget caps: team id for `team`, organization id for `organization`, project id for `project`, product id for `product`.',
                  }),
                ),
                teamId: Type.String({ description: 'Partition key' }),
                type: Type.Literal('fixed'),
                updatedAt: Type.Optional(
                  Type.Number({ description: 'Date time when budget is updated last' }),
                ),
                webhookId: Type.Optional(
                  Type.String({
                    description:
                      'Webhook id that corresponds to a webhook in Cosmos webhook collection',
                  }),
                ),
              },
              {
                description:
                  'Represents a budget for tracking and notifying teams on their spending.',
              },
            ),
            projectId: Type.Optional(
              Type.String({
                description: 'Stored for project budgets. Same value as `budget.scopeId`.',
              }),
            ),
            projectName: Type.Optional(Type.String()),
            scopeName: Type.Optional(
              Type.String({
                description:
                  "Stored when activity clients can't resolve the name, as for products.",
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            budget: Type.Object(
              {
                createdAt: Type.Number({ description: 'Date time when budget is created' }),
                fixedBudget: Type.Number({ description: 'Budget amount (USD / dollars)' }),
                id: Type.String({ description: 'Sort key that needs to be unique per teamId' }),
                isActive: Type.Union([Type.Literal(false), Type.Literal(true)], {
                  description: 'Is the budget currently active for a customer',
                }),
                notifiedAt: Type.Array(Type.Number()),
                pauseProjects: Type.Optional(
                  Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'Should all projects be paused if budget is exceeded',
                  }),
                ),
                previousSpend: Type.Array(Type.Number()),
                scope: Type.Optional(
                  Type.Union(
                    [
                      Type.Literal('organization'),
                      Type.Literal('product'),
                      Type.Literal('project'),
                      Type.Literal('team'),
                    ],
                    {
                      description:
                        'Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).',
                    },
                  ),
                ),
                scopeId: Type.Optional(
                  Type.String({
                    description:
                      'What the budget caps: team id for `team`, organization id for `organization`, project id for `project`, product id for `product`.',
                  }),
                ),
                teamId: Type.String({ description: 'Partition key' }),
                type: Type.Literal('fixed'),
                updatedAt: Type.Optional(
                  Type.Number({ description: 'Date time when budget is updated last' }),
                ),
                webhookId: Type.Optional(
                  Type.String({
                    description:
                      'Webhook id that corresponds to a webhook in Cosmos webhook collection',
                  }),
                ),
              },
              {
                description:
                  'Represents a budget for tracking and notifying teams on their spending.',
              },
            ),
            prevBudget: Type.Optional(
              Type.Object(
                {
                  createdAt: Type.Number({ description: 'Date time when budget is created' }),
                  fixedBudget: Type.Number({ description: 'Budget amount (USD / dollars)' }),
                  id: Type.String({ description: 'Sort key that needs to be unique per teamId' }),
                  isActive: Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'Is the budget currently active for a customer',
                  }),
                  notifiedAt: Type.Array(Type.Number()),
                  pauseProjects: Type.Optional(
                    Type.Union([Type.Literal(false), Type.Literal(true)], {
                      description: 'Should all projects be paused if budget is exceeded',
                    }),
                  ),
                  previousSpend: Type.Array(Type.Number()),
                  scope: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('organization'),
                        Type.Literal('product'),
                        Type.Literal('project'),
                        Type.Literal('team'),
                      ],
                      {
                        description:
                          'Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).',
                      },
                    ),
                  ),
                  scopeId: Type.Optional(
                    Type.String({
                      description:
                        'What the budget caps: team id for `team`, organization id for `organization`, project id for `project`, product id for `product`.',
                    }),
                  ),
                  teamId: Type.String({ description: 'Partition key' }),
                  type: Type.Literal('fixed'),
                  updatedAt: Type.Optional(
                    Type.Number({ description: 'Date time when budget is updated last' }),
                  ),
                  webhookId: Type.Optional(
                    Type.String({
                      description:
                        'Webhook id that corresponds to a webhook in Cosmos webhook collection',
                    }),
                  ),
                },
                {
                  description:
                    'Represents a budget for tracking and notifying teams on their spending.',
                },
              ),
            ),
            prevWebhookUrl: Type.Optional(Type.String()),
            projectId: Type.Optional(
              Type.String({
                description: 'Stored for project budgets. Same value as `budget.scopeId`.',
              }),
            ),
            projectName: Type.Optional(
              Type.String({ description: 'Injected at read time from `payload.projectId`.' }),
            ),
            scopeName: Type.Optional(
              Type.String({
                description:
                  "Stored when activity clients can't resolve the name, as for products.",
              }),
            ),
            webhookUrl: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.Optional(Type.String()),
            projectName: Type.Optional(Type.String()),
            webhookUrl: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { storeType: Type.Union([Type.Literal('postgres'), Type.Literal('redis')]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            store: Type.Object({
              id: Type.String(),
              name: Type.Optional(Type.String()),
              type: Type.Union([
                Type.Literal('blob'),
                Type.Literal('edge-config'),
                Type.Literal('integration'),
                Type.Literal('postgres'),
                Type.Literal('redis'),
              ]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            store: Type.Object({
              id: Type.String(),
              name: Type.Optional(Type.String()),
              type: Type.Union([
                Type.Literal('blob'),
                Type.Literal('edge-config'),
                Type.Literal('integration'),
                Type.Literal('postgres'),
                Type.Literal('redis'),
              ]),
            }),
            destinationTeamId: Type.String(),
            destinationTeamName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            store: Type.Object({
              id: Type.String(),
              name: Type.Optional(Type.String()),
              type: Type.Union([
                Type.Literal('blob'),
                Type.Literal('edge-config'),
                Type.Literal('integration'),
                Type.Literal('postgres'),
                Type.Literal('redis'),
              ]),
            }),
            originTeamId: Type.String(),
            originTeamName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            access: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
            computeUnitsMax: Type.Optional(Type.Number()),
            computeUnitsMin: Type.Optional(Type.Number()),
            id: Type.String(),
            name: Type.Optional(Type.String()),
            suspendTimeoutSeconds: Type.Optional(Type.Number()),
            type: Type.Union([
              Type.Literal('blob'),
              Type.Literal('edge-config'),
              Type.Literal('integration'),
              Type.Literal('postgres'),
              Type.Literal('redis'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            ownerId: Type.Optional(Type.String()),
            store: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            access: Type.Optional(Type.Union([Type.Literal('private'), Type.Literal('public')])),
            computeUnitsMax: Type.Optional(Type.Number()),
            computeUnitsMin: Type.Optional(Type.Number()),
            id: Type.String(),
            name: Type.Optional(Type.String()),
            suspendTimeoutSeconds: Type.Optional(Type.Number()),
            type: Type.Union([
              Type.Literal('blob'),
              Type.Literal('edge-config'),
              Type.Literal('integration'),
              Type.Literal('postgres'),
              Type.Literal('redis'),
            ]),
            locked: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            actorId: Type.Optional(Type.String()),
            actorType: Type.Optional(Type.Union([Type.Literal('admin'), Type.Literal('user')])),
            caseNumber: Type.Optional(Type.String()),
            client: Type.Optional(Type.String()),
            reason: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { slug: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            billingConsent: Type.Literal('security-review-usage-billing-v1'),
            source: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([Type.Literal('enable'), Type.Literal('update')]),
            codeReviewEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            codeReviewSelection: Type.Optional(
              Type.Object({
                initial: Type.Union([Type.Literal(false), Type.Literal(true)]),
                submitted: Type.Union([Type.Literal(false), Type.Literal(true)]),
              }),
            ),
            cumulativeBalance: Type.String(),
            endpoint: Type.Literal('/v1/vade/usage-billing'),
            ledgerId: Type.String(),
            next: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              maximumOverdraft: Type.Union([Type.String(), Type.Null()]),
            }),
            previous: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              maximumOverdraft: Type.Union([Type.String(), Type.Null()]),
            }),
            removedTopupIds: Type.Array(Type.String()),
            source: Type.String(),
            topupCleanupCompleted: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Optional(
              Type.Union([Type.Literal('disable'), Type.Literal('enable'), Type.Literal('update')]),
            ),
            codeReviewSelection: Type.Optional(
              Type.Object({
                initial: Type.Union([Type.Literal(false), Type.Literal(true)]),
                submitted: Type.Union([Type.Literal(false), Type.Literal(true)]),
              }),
            ),
            endpoint: Type.Optional(
              Type.Union([
                Type.Literal('/v1/vade/code-review/configure'),
                Type.Literal('/v1/vade/configure'),
              ]),
            ),
            next: Type.Object(
              {
                enabled: Type.Union([Type.Literal(false), Type.Literal(true)], {
                  description: 'Whether automatic code reviews are enabled',
                }),
                includeDrafts: Type.Union([Type.Literal(false), Type.Literal(true)], {
                  description: 'Whether to include draft pull requests in automatic reviews',
                }),
                scope: Type.Union(
                  [
                    Type.Literal('all'),
                    Type.Literal('private'),
                    Type.Literal('public'),
                    Type.Literal('selected_repos'),
                  ],
                  { description: 'Which repository visibilities get automatic reviews' },
                ),
                selectedRepos: Type.Optional(
                  Type.Union([
                    Type.Array(Type.String(), {
                      description:
                        'GitHub repos to scope automatic reviews to. Format: "owner/repo" (lowercase). Only used when scope=\'selected_repos\'.',
                    }),
                    Type.Null(),
                  ]),
                ),
              },
              { description: 'Automatic code review settings' },
            ),
            previous: Type.Optional(
              Type.Object(
                {
                  enabled: Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'Whether automatic code reviews are enabled',
                  }),
                  includeDrafts: Type.Union([Type.Literal(false), Type.Literal(true)], {
                    description: 'Whether to include draft pull requests in automatic reviews',
                  }),
                  scope: Type.Union(
                    [
                      Type.Literal('all'),
                      Type.Literal('private'),
                      Type.Literal('public'),
                      Type.Literal('selected_repos'),
                    ],
                    { description: 'Which repository visibilities get automatic reviews' },
                  ),
                  selectedRepos: Type.Optional(
                    Type.Union([
                      Type.Array(Type.String(), {
                        description:
                          'GitHub repos to scope automatic reviews to. Format: "owner/repo" (lowercase). Only used when scope=\'selected_repos\'.',
                      }),
                      Type.Null(),
                    ]),
                  ),
                },
                { description: 'Automatic code review settings' },
              ),
            ),
            source: Type.Optional(
              Type.String({
                description:
                  'Caller-reported surface, not proof of a browser interaction or consent.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object(
              {
                enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                projectIds: Type.Optional(Type.Array(Type.String())),
                projectScope: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('none'),
                  Type.Literal('selected'),
                ]),
                repositoryScope: Type.Optional(
                  Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('selected')]),
                ),
              },
              {
                description: 'Mirrors the `security-review` setting value in `@api/api-settings`.',
              },
            ),
            previous: Type.Object(
              {
                enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                projectIds: Type.Optional(Type.Array(Type.String())),
                projectScope: Type.Union([
                  Type.Literal('all'),
                  Type.Literal('none'),
                  Type.Literal('selected'),
                ]),
                repositoryScope: Type.Optional(
                  Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('selected')]),
                ),
              },
              {
                description: 'Mirrors the `security-review` setting value in `@api/api-settings`.',
              },
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              repositoryScope: Type.Optional(
                Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('selected')]),
              ),
              attachScreenshots: Type.Optional(
                Type.Union([Type.Literal(false), Type.Literal(true)]),
              ),
            }),
            previous: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              repositoryScope: Type.Optional(
                Type.Union([Type.Literal('all'), Type.Literal('none'), Type.Literal('selected')]),
              ),
              attachScreenshots: Type.Optional(
                Type.Union([Type.Literal(false), Type.Literal(true)]),
              ),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            amount: Type.String(),
            currency: Type.String(),
            expiresAt: Type.String(),
            trialCreditsIssuedAt: Type.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            eventId: Type.String(),
            occurredAt: Type.Number(),
            sessionId: Type.String(),
            sessionKind: Type.String({
              description: 'Currently emitted session kinds: chat, investigation.',
            }),
            surface: Type.String({
              description:
                'Currently emitted surfaces: dashboard, internal, slack, automation, github.',
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            eventId: Type.String(),
            occurredAt: Type.Number(),
            sessionId: Type.String(),
            sessionKind: Type.String({
              description: 'Currently emitted session kinds: chat, investigation.',
            }),
            surface: Type.String({
              description:
                'Currently emitted surfaces: dashboard, internal, slack, automation, github.',
            }),
            elevatedScopeCount: Type.Number(),
            elevatedScopes: Type.Array(Type.String(), {
              description: 'Requested Vercel scopes that are not included in the baseline token.',
            }),
            githubScopeCount: Type.Number(),
            githubScopes: Type.Array(Type.String(), {
              description:
                'External GitHub scopes requested by the plan; these are not Vercel token scopes.',
            }),
            mergedScopeCount: Type.Number(),
            mergedScopes: Type.Array(Type.String(), {
              description: 'Baseline plus elevated Vercel scopes used when minting scoped tokens.',
            }),
            planId: Type.String(),
            requestedScopeCount: Type.Number(),
            requestedScopes: Type.Array(Type.String(), {
              description: 'Scopes requested by the model-authored plan.',
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            eventId: Type.String(),
            occurredAt: Type.Number(),
            sessionId: Type.String(),
            sessionKind: Type.String({
              description: 'Currently emitted session kinds: chat, investigation.',
            }),
            surface: Type.String({
              description:
                'Currently emitted surfaces: dashboard, internal, slack, automation, github.',
            }),
            branchRef: Type.Union([Type.String(), Type.Null()]),
            commitSha: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            deploymentId: Type.Union([
              Type.String({
                description: "Null for a repository's findings and those of an undeployed commit.",
              }),
              Type.Null(),
            ]),
            environment: Type.Union([
              Type.String({ description: "Null for a repository's findings." }),
              Type.Null(),
            ]),
            findingId: Type.String(),
            findingNumber: Type.Number(),
            pullRequestNumber: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            repository: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "The GitHub repository, such as `acme/app`, commit, and pull request the event's review read: the one that found the finding, or for a resolution, the one that fixed it. Null for uploaded files; absent from events recorded before they were sent.",
                }),
                Type.Null(),
              ]),
            ),
            severity: Type.String(),
            targetId: Type.String(),
            targetKind: Type.Union([Type.Literal('project'), Type.Literal('repository')], {
              description: "A repository's findings are in code no project runs.",
            }),
            targetName: Type.String(),
            vulnerabilityClass: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            eventId: Type.String(),
            occurredAt: Type.Number(),
            sessionId: Type.String(),
            sessionKind: Type.String({
              description: 'Currently emitted session kinds: chat, investigation.',
            }),
            surface: Type.String({
              description:
                'Currently emitted surfaces: dashboard, internal, slack, automation, github.',
            }),
            branchRef: Type.Union([Type.String(), Type.Null()]),
            commitSha: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            deploymentId: Type.Union([
              Type.String({
                description: "Null for a repository's findings and those of an undeployed commit.",
              }),
              Type.Null(),
            ]),
            environment: Type.Union([
              Type.String({ description: "Null for a repository's findings." }),
              Type.Null(),
            ]),
            findingId: Type.String(),
            findingNumber: Type.Number(),
            pullRequestNumber: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            repository: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "The GitHub repository, such as `acme/app`, commit, and pull request the event's review read: the one that found the finding, or for a resolution, the one that fixed it. Null for uploaded files; absent from events recorded before they were sent.",
                }),
                Type.Null(),
              ]),
            ),
            severity: Type.String(),
            targetId: Type.String(),
            targetKind: Type.Union([Type.Literal('project'), Type.Literal('repository')], {
              description: "A repository's findings are in code no project runs.",
            }),
            targetName: Type.String(),
            vulnerabilityClass: Type.String(),
            closeReason: Type.Union([
              Type.Literal('accepted-risk'),
              Type.Literal('false-positive'),
              Type.Literal('resolved'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            eventId: Type.String(),
            occurredAt: Type.Number(),
            sessionId: Type.String(),
            sessionKind: Type.String({
              description: 'Currently emitted session kinds: chat, investigation.',
            }),
            surface: Type.String({
              description:
                'Currently emitted surfaces: dashboard, internal, slack, automation, github.',
            }),
            branchRef: Type.Union([Type.String(), Type.Null()]),
            commitSha: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            deploymentId: Type.Union([
              Type.String({
                description: "Null for a repository's findings and those of an undeployed commit.",
              }),
              Type.Null(),
            ]),
            environment: Type.Union([
              Type.String({ description: "Null for a repository's findings." }),
              Type.Null(),
            ]),
            findingId: Type.String(),
            findingNumber: Type.Number(),
            pullRequestNumber: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            repository: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    "The GitHub repository, such as `acme/app`, commit, and pull request the event's review read: the one that found the finding, or for a resolution, the one that fixed it. Null for uploaded files; absent from events recorded before they were sent.",
                }),
                Type.Null(),
              ]),
            ),
            severity: Type.String(),
            targetId: Type.String(),
            targetKind: Type.Union([Type.Literal('project'), Type.Literal('repository')], {
              description: "A repository's findings are in code no project runs.",
            }),
            targetName: Type.String(),
            vulnerabilityClass: Type.String(),
            dismissalReason: Type.Union([
              Type.Literal('accepted-risk'),
              Type.Literal('false-positive'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            eventId: Type.String(),
            occurredAt: Type.Number(),
            projectId: Type.Union([Type.String(), Type.Null()]),
            projectName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Union([
              Type.Union([
                Type.Literal('auto-approval'),
                Type.Literal('block'),
                Type.Literal('manual-approval'),
              ]),
              Type.Null(),
            ]),
            previous: Type.Union([
              Type.Union([
                Type.Literal('auto-approval'),
                Type.Literal('block'),
                Type.Literal('manual-approval'),
              ]),
              Type.Null(),
            ]),
            teamSlug: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            disabled: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Optional(Type.Literal('admin')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            isSystemInitiated: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            next: Type.Optional(
              Type.Union([
                Type.Literal('basic'),
                Type.Literal('elastic'),
                Type.Literal('enhanced'),
                Type.Literal('standard'),
                Type.Literal('turbo'),
              ]),
            ),
            previous: Type.Optional(
              Type.Union([
                Type.Literal('basic'),
                Type.Literal('elastic'),
                Type.Literal('enhanced'),
                Type.Literal('standard'),
                Type.Literal('turbo'),
              ]),
            ),
            reason: Type.Optional(
              Type.Union([
                Type.Literal('basic-floor'),
                Type.Literal('build-timeout-failure'),
                Type.Literal('enospc-failure'),
                Type.Literal('enterprise-floor'),
                Type.Literal('high-peak-disk'),
                Type.Literal('high-peak-memory'),
                Type.Literal('long-build-duration'),
                Type.Literal('oom-failure'),
                Type.Literal('plan-change'),
                Type.Literal('project-transfer'),
                Type.Literal('short-build-duration'),
                Type.Literal('sustained-high-cpu'),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enrolled: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Optional(Type.Literal('admin')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            by: Type.String(),
            byUid: Type.Optional(Type.String()),
            reasons: Type.Optional(
              Type.Array(Type.Object({ description: Type.String(), slug: Type.String() })),
            ),
            removedMemberCount: Type.Optional(Type.Number()),
            removedUsers: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Object({
                  confirmed: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  confirmedAt: Type.Optional(Type.Number()),
                  role: Type.Union([
                    Type.Literal('BILLING'),
                    Type.Literal('CONTRIBUTOR'),
                    Type.Literal('DEVELOPER'),
                    Type.Literal('MEMBER'),
                    Type.Literal('OWNER'),
                    Type.Literal('SECURITY'),
                    Type.Literal('VIEWER'),
                    Type.Literal('VIEWER_FOR_PLUS'),
                  ]),
                }),
              ),
            ),
            slug: Type.String(),
            teamId: Type.String(),
            timestamp: Type.Optional(Type.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            scope: Type.Optional(Type.Literal('organization')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Union([
              Type.Object({
                deploymentSources: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
                gitSources: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
              }),
              Type.Null(),
            ]),
            previous: Type.Union([
              Type.Object({
                deploymentSources: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
                gitSources: Type.Optional(Type.Union([Type.Array(Type.Any()), Type.Null()])),
              }),
              Type.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([Type.Literal('reset'), Type.Literal('updated')]),
            targetId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            domain: Type.Optional(Type.String()),
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([
              Type.Union([Type.Literal(false), Type.Literal(true)]),
              Type.Null(),
            ]),
            environment: Type.Union([Type.Literal('preview'), Type.Literal('production')]),
            projectId: Type.String(),
            projectName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([
              Type.Literal('default'),
              Type.Literal('default-force'),
              Type.Literal('off'),
              Type.Literal('off-force'),
              Type.Literal('on'),
              Type.Literal('on-force'),
            ]),
            environment: Type.Union([Type.Literal('preview'), Type.Literal('production')]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { emailDomain: Type.Optional(Type.Union([Type.String(), Type.Null()])) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { deletedCount: Type.Number(), inviteIds: Type.Array(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            directoryType: Type.Optional(Type.String()),
            entitlements: Type.Optional(Type.Array(Type.String())),
            invitationRole: Type.Optional(Type.String()),
            invitedEmail: Type.Optional(Type.String()),
            invitedUid: Type.Optional(Type.String()),
            invitedUser: Type.Optional(
              Type.Object({ email: Type.String(), username: Type.String() }),
            ),
            origin: Type.Optional(Type.String()),
            ssoType: Type.Optional(Type.String()),
            teamSlug: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            bitbucketUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            githubUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            gitlabUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            gitUsername: Type.Optional(Type.String()),
            teamId: Type.Optional(Type.String()),
            teamName: Type.String(),
            updatedUid: Type.Optional(Type.String()),
            username: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            bitbucketUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            githubUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            gitlabUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            gitUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            teamName: Type.String(),
            username: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            automated: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description:
                  'Whether the removal was system-initiated rather than human-initiated.',
              }),
            ),
            bitbucketUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            deletedUid: Type.Optional(Type.String()),
            deletedUser: Type.Optional(
              Type.Object({ email: Type.String(), username: Type.String() }),
            ),
            directoryType: Type.Optional(Type.String()),
            githubUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            gitlabUsername: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            newPlan: Type.Optional(
              Type.Union([Type.Literal('enterprise'), Type.Literal('hobby'), Type.Literal('pro')]),
            ),
            previousPlan: Type.Optional(
              Type.Union([Type.Literal('enterprise'), Type.Literal('hobby'), Type.Literal('pro')]),
            ),
            reason: Type.Optional(
              Type.String({
                description:
                  'Why the member was removed. When removed due to a plan downgrade, this is a {@link DowngradeReason} from `@api/pubsub-types` (e.g. `trial_expired`, `user_downgrade`).',
              }),
            ),
            role: Type.Optional(
              Type.Union([
                Type.Literal('BILLING'),
                Type.Literal('CONTRIBUTOR'),
                Type.Literal('DEVELOPER'),
                Type.Literal('MEMBER'),
                Type.Literal('OWNER'),
                Type.Literal('SECURITY'),
                Type.Literal('VIEWER'),
                Type.Literal('VIEWER_FOR_PLUS'),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            entitlement: Type.String(),
            user: Type.Object({ id: Type.String(), username: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            entitlement: Type.String(),
            previousCanceledAt: Type.Optional(Type.String()),
            user: Type.Object({ id: Type.String(), username: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            entitlements: Type.Optional(Type.Array(Type.String())),
            invitedBy: Type.Optional(
              Type.Object({
                email: Type.String(),
                name: Type.Optional(Type.String()),
                userId: Type.Optional(Type.String()),
              }),
            ),
            origin: Type.Optional(Type.String()),
            role: Type.Optional(Type.String()),
            teamPermissions: Type.Optional(Type.Array(Type.String())),
            teamRoles: Type.Optional(Type.Array(Type.String())),
            teamSlug: Type.Optional(Type.String()),
            uid: Type.Optional(Type.String()),
            updatedUid: Type.Optional(Type.String()),
            updatedUser: Type.Optional(
              Type.Object({ email: Type.String(), username: Type.String() }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            bitbucketUsername: Type.Optional(Type.String()),
            githubUsername: Type.Optional(Type.String()),
            gitlabUsername: Type.Optional(Type.String()),
            gitUsername: Type.Optional(Type.String()),
            requestedTeamName: Type.String(),
            requestedTeamSlug: Type.Optional(Type.String()),
            requestedUserName: Type.Optional(Type.String()),
            source: Type.Optional(
              Type.Union([
                Type.Literal('account-update'),
                Type.Literal('bitbucket'),
                Type.Literal('dsync'),
                Type.Literal('feedback'),
                Type.Literal('github'),
                Type.Literal('gitlab'),
                Type.Literal('import'),
                Type.Literal('link'),
                Type.Literal('mail'),
                Type.Literal('nsnb-auto-approve'),
                Type.Literal('nsnb-hobby-upgrade'),
                Type.Literal('nsnb-invite'),
                Type.Literal('nsnb-redeploy'),
                Type.Literal('nsnb-redeploy-attribution-card'),
                Type.Literal('nsnb-request-access'),
                Type.Literal('nsnb-viewer-upgrade'),
                Type.Literal('org-admin-sync'),
                Type.Literal('organization-teams'),
                Type.Literal('saml'),
                Type.Literal('teams'),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            directoryType: Type.Optional(Type.String()),
            origin: Type.Optional(Type.String()),
            previousRole: Type.String(),
            previousTeamPermissions: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('AiGatewayBudgetManager'),
                  Type.Literal('AiGatewayCredits'),
                  Type.Literal('AiGatewaySettings'),
                  Type.Literal('AiGatewayTranscriptsManager'),
                  Type.Literal('AiGatewayTranscriptsViewer'),
                  Type.Literal('AiGatewayUser'),
                  Type.Literal('ConnectorManager'),
                  Type.Literal('CreateProject'),
                  Type.Literal('EnvVariableManager'),
                  Type.Literal('EnvironmentManager'),
                  Type.Literal('FullProductionDeployment'),
                  Type.Literal('IntegrationManager'),
                  Type.Literal('OrgAdmin'),
                  Type.Literal('OrgViewer'),
                  Type.Literal('UsageViewer'),
                  Type.Literal('V0Builder'),
                  Type.Literal('V0Chatter'),
                  Type.Literal('V0Viewer'),
                  Type.Literal('WorkflowDecryptor'),
                ]),
              ),
            ),
            previousTeamRoles: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('BILLING'),
                  Type.Literal('CONTRIBUTOR'),
                  Type.Literal('DEVELOPER'),
                  Type.Literal('MEMBER'),
                  Type.Literal('OWNER'),
                  Type.Literal('SECURITY'),
                  Type.Literal('VIEWER'),
                  Type.Literal('VIEWER_FOR_PLUS'),
                ]),
              ),
            ),
            role: Type.Optional(Type.String()),
            ssoType: Type.Optional(Type.String()),
            teamPermissions: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('AiGatewayBudgetManager'),
                  Type.Literal('AiGatewayCredits'),
                  Type.Literal('AiGatewaySettings'),
                  Type.Literal('AiGatewayTranscriptsManager'),
                  Type.Literal('AiGatewayTranscriptsViewer'),
                  Type.Literal('AiGatewayUser'),
                  Type.Literal('ConnectorManager'),
                  Type.Literal('CreateProject'),
                  Type.Literal('EnvVariableManager'),
                  Type.Literal('EnvironmentManager'),
                  Type.Literal('FullProductionDeployment'),
                  Type.Literal('IntegrationManager'),
                  Type.Literal('OrgAdmin'),
                  Type.Literal('OrgViewer'),
                  Type.Literal('UsageViewer'),
                  Type.Literal('V0Builder'),
                  Type.Literal('V0Chatter'),
                  Type.Literal('V0Viewer'),
                  Type.Literal('WorkflowDecryptor'),
                ]),
              ),
            ),
            teamRoles: Type.Optional(
              Type.Array(
                Type.Union([
                  Type.Literal('BILLING'),
                  Type.Literal('CONTRIBUTOR'),
                  Type.Literal('DEVELOPER'),
                  Type.Literal('MEMBER'),
                  Type.Literal('OWNER'),
                  Type.Literal('SECURITY'),
                  Type.Literal('VIEWER'),
                  Type.Literal('VIEWER_FOR_PLUS'),
                ]),
              ),
            ),
            teamSlug: Type.Optional(Type.String()),
            updatedUid: Type.Optional(Type.String()),
            updatedUser: Type.Optional(
              Type.Object({ email: Type.String(), username: Type.String() }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            authorized: Type.Union([Type.Literal(false), Type.Literal(true)]),
            email: Type.Optional(Type.String()),
            reason: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { enforced: Type.Union([Type.Literal(false), Type.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            expiresAt: Type.String(),
            maxUses: Type.Number(),
            name: Type.Optional(Type.String()),
            publicId: Type.String(),
            role: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { name: Type.Optional(Type.String()), publicId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { nextConcurrentBuilds: Type.Number(), previousConcurrentBuilds: Type.Number() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            plan: Type.Union([
              Type.Literal('enterprise'),
              Type.Literal('hobby'),
              Type.Literal('pro'),
            ]),
            trial: Type.Optional(
              Type.Union([Type.Object({ end: Type.Number(), start: Type.Number() }), Type.Null()]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            convertedFromTrial: Type.Union([Type.Literal(false), Type.Literal(true)]),
            invoiceId: Type.String(),
            plan: Type.Union([
              Type.Literal('enterprise'),
              Type.Literal('hobby'),
              Type.Literal('pro'),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { inviteCode: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { name: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            name: Type.Optional(Type.String()),
            actorId: Type.String({ description: 'Okta user id.' }),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            decision: Type.Union([Type.Literal('keep_on'), Type.Literal('turn_off')]),
            version: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { acceptanceId: Type.String(), termsVersion: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { consent: Type.Union([Type.Literal('granted'), Type.Literal('refused')]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            remoteCaching: Type.Optional(
              Type.Object(
                { enabled: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])) },
                { description: 'Represents configuration for remote caching' },
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { deletedCount: Type.Number() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal('default'), Type.Literal('off'), Type.Literal('on')]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            scope: Type.Union([Type.Literal('dashboard'), Type.Literal('log-drains')]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Union([
                  Type.Object({ accessGroupId: Type.String() }),
                  Type.Object({
                    teamPermissions: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('AiGatewayBudgetManager'),
                          Type.Literal('AiGatewayCredits'),
                          Type.Literal('AiGatewaySettings'),
                          Type.Literal('AiGatewayTranscriptsManager'),
                          Type.Literal('AiGatewayTranscriptsViewer'),
                          Type.Literal('AiGatewayUser'),
                          Type.Literal('ConnectorManager'),
                          Type.Literal('CreateProject'),
                          Type.Literal('EnvVariableManager'),
                          Type.Literal('EnvironmentManager'),
                          Type.Literal('FullProductionDeployment'),
                          Type.Literal('IntegrationManager'),
                          Type.Literal('OrgAdmin'),
                          Type.Literal('OrgViewer'),
                          Type.Literal('UsageViewer'),
                          Type.Literal('V0Builder'),
                          Type.Literal('V0Chatter'),
                          Type.Literal('V0Viewer'),
                          Type.Literal('WorkflowDecryptor'),
                        ]),
                      ),
                    ),
                    teamRoles: Type.Array(
                      Type.Union([
                        Type.Literal('BILLING'),
                        Type.Literal('CONTRIBUTOR'),
                        Type.Literal('DEVELOPER'),
                        Type.Literal('MEMBER'),
                        Type.Literal('OWNER'),
                        Type.Literal('SECURITY'),
                        Type.Literal('VIEWER'),
                        Type.Literal('VIEWER_FOR_PLUS'),
                      ]),
                    ),
                  }),
                  Type.Union([
                    Type.Literal('BILLING'),
                    Type.Literal('CONTRIBUTOR'),
                    Type.Literal('DEVELOPER'),
                    Type.Literal('MEMBER'),
                    Type.Literal('OWNER'),
                    Type.Literal('SECURITY'),
                    Type.Literal('VIEWER'),
                    Type.Literal('VIEWER_FOR_PLUS'),
                  ]),
                ]),
              ),
            ),
            previous: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Union([
                  Type.Object({ accessGroupId: Type.String() }),
                  Type.Object({
                    teamPermissions: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('AiGatewayBudgetManager'),
                          Type.Literal('AiGatewayCredits'),
                          Type.Literal('AiGatewaySettings'),
                          Type.Literal('AiGatewayTranscriptsManager'),
                          Type.Literal('AiGatewayTranscriptsViewer'),
                          Type.Literal('AiGatewayUser'),
                          Type.Literal('ConnectorManager'),
                          Type.Literal('CreateProject'),
                          Type.Literal('EnvVariableManager'),
                          Type.Literal('EnvironmentManager'),
                          Type.Literal('FullProductionDeployment'),
                          Type.Literal('IntegrationManager'),
                          Type.Literal('OrgAdmin'),
                          Type.Literal('OrgViewer'),
                          Type.Literal('UsageViewer'),
                          Type.Literal('V0Builder'),
                          Type.Literal('V0Chatter'),
                          Type.Literal('V0Viewer'),
                          Type.Literal('WorkflowDecryptor'),
                        ]),
                      ),
                    ),
                    teamRoles: Type.Array(
                      Type.Union([
                        Type.Literal('BILLING'),
                        Type.Literal('CONTRIBUTOR'),
                        Type.Literal('DEVELOPER'),
                        Type.Literal('MEMBER'),
                        Type.Literal('OWNER'),
                        Type.Literal('SECURITY'),
                        Type.Literal('VIEWER'),
                        Type.Literal('VIEWER_FOR_PLUS'),
                      ]),
                    ),
                  }),
                  Type.Union([
                    Type.Literal('BILLING'),
                    Type.Literal('CONTRIBUTOR'),
                    Type.Literal('DEVELOPER'),
                    Type.Literal('MEMBER'),
                    Type.Literal('OWNER'),
                    Type.Literal('SECURITY'),
                    Type.Literal('VIEWER'),
                    Type.Literal('VIEWER_FOR_PLUS'),
                  ]),
                ]),
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { domain: Type.String(), ips: Type.Array(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { tokenTypes: Type.Array(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            exportId: Type.String(),
            filters: Type.Optional(
              Type.Object({
                alertGroupId: Type.Optional(Type.String()),
                projectIds: Type.Optional(Type.Array(Type.String())),
                types: Type.Optional(Type.Array(Type.String())),
              }),
            ),
            format: Type.String(),
            from: Type.Number(),
            to: Type.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { fileId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { slug: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            slug: Type.Optional(Type.String()),
            actorId: Type.String({ description: 'Okta user id.' }),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            sampling: Type.Optional(
              Type.Array(
                Type.Object({
                  env: Type.Optional(
                    Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                  ),
                  rate: Type.Number(),
                  requestPath: Type.Optional(Type.String()),
                  type: Type.Literal('head_sampling'),
                }),
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { reason: Type.Literal('limits-exceeded') },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { organizationId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { organizationId: Type.String(), teamIds: Type.Array(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { teamName: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            actorId: Type.Optional(Type.String()),
            actorName: Type.Optional(
              Type.String({ description: 'Human-readable admin who performed the removal.' }),
            ),
            actorType: Type.Optional(Type.Union([Type.Literal('admin'), Type.Literal('user')])),
            reason: Type.Optional(Type.String()),
            recoveryCodes: Type.Number(),
            totp: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deletedAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            username: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deletedAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
            username: Type.String(),
            actorId: Type.String({ description: 'Okta user id.' }),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { username: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { teamName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { teamId: Type.String(), teamName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            actorId: Type.String(),
            actorType: Type.Literal('admin'),
            reason: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { actorId: Type.String(), actorType: Type.Literal('admin') },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            actorId: Type.String(),
            actorType: Type.Literal('admin'),
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            actorId: Type.String(),
            actorType: Type.Literal('admin'),
            autoBlockPrevented: Type.Union([Type.Literal(false), Type.Literal(true)]),
            preventUntil: Type.Optional(Type.Number()),
            reason: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            scope: Type.Union([
              Type.Literal('default'),
              Type.Literal('organization'),
              Type.Literal('team'),
            ]),
            scopeId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            flowId: Type.Optional(Type.String()),
            loginSessionId: Type.Optional(Type.String()),
            method: Type.Union([
              Type.Literal('email-otp'),
              Type.Literal('recovery-code'),
              Type.Literal('totp'),
              Type.Literal('webauthn'),
            ]),
            reason: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            allowedMethods: Type.Array(
              Type.Union([
                Type.Literal('recovery-code'),
                Type.Literal('totp'),
                Type.Literal('webauthn'),
              ]),
            ),
            firstFactor: Type.String(),
            flowId: Type.String(),
            loginSessionId: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            action: Type.Union([
              Type.Literal('add-passkey'),
              Type.Literal('add-totp'),
              Type.Literal('admin-remove'),
              Type.Literal('disable'),
              Type.Literal('enable'),
              Type.Literal('regenerate-recovery-codes'),
              Type.Literal('remove-passkey'),
            ]),
            reason: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            method: Type.Optional(
              Type.Union([
                Type.Literal('passkey'),
                Type.Literal('self_serve_recovery'),
                Type.Literal('totp'),
                Type.Literal('user_disabled'),
              ]),
            ),
            next: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              totpVerified: Type.Union([Type.Literal(false), Type.Literal(true)]),
            }),
            previous: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              totpVerified: Type.Union([Type.Literal(false), Type.Literal(true)]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            context: Type.Optional(
              Type.Union([Type.Literal('login'), Type.Literal('sudo')], {
                description: 'Absent on events predating the field; those were all logins.',
              }),
            ),
            remaining: Type.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { mfaEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            mfa: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              totpVerified: Type.Union([Type.Literal(false), Type.Literal(true)]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            totpVerified: Type.Union([Type.Literal(false), Type.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              totpVerified: Type.Union([Type.Literal(false), Type.Literal(true)]),
            }),
            previous: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              totpVerified: Type.Union([Type.Literal(false), Type.Literal(true)]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            decision: Type.Object({
              authoritative: Type.Union([Type.Literal(false), Type.Literal(true)]),
              basis: Type.Union([
                Type.Literal('gmail'),
                Type.Literal('none'),
                Type.Literal('workspace-mx'),
              ]),
              emailDomain: Type.String(),
              emailVerified: Type.Union([Type.Literal(false), Type.Literal(true)]),
              hostedDomainMatch: Type.Union([Type.Literal(false), Type.Literal(true)]),
              mxOutcome: Type.Union([
                Type.Literal('google'),
                Type.Literal('lookup-error'),
                Type.Literal('non-google'),
                Type.Literal('not-checked'),
              ]),
            }),
            outcome: Type.Union([
              Type.Literal('account-matched'),
              Type.Literal('linking-required'),
            ]),
            provider: Type.Literal('google'),
            providerSubjectId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { email: Type.String(), prevEmail: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            email: Type.String(),
            prevEmail: Type.String(),
            actorId: Type.String({ description: 'Okta user id.' }),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            username: Type.String(),
            actorId: Type.String({ description: 'Okta user id.' }),
            actorName: Type.Optional(Type.String()),
            actorType: Type.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { projectId: Type.String(), projectName: Type.String(), repositoryName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            digest: Type.String(),
            projectId: Type.String(),
            projectName: Type.String(),
            reference: Type.String(),
            repositoryName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            reference: Type.String(),
            repositoryName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            repositoryName: Type.String(),
            sharedWithTeamId: Type.String(),
            sharedWithTeamSlug: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            repositoryName: Type.String(),
            sharedWithTeamId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            public: Type.Union([Type.Literal(false), Type.Literal(true)]),
            repositoryName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            projectId: Type.String(),
            projectName: Type.String(),
            removedTeamIds: Type.Array(Type.String()),
            repositoryName: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { ruleName: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            nextProjectCount: Type.Union([Type.Number(), Type.Null()]),
            previousProjectCount: Type.Union([Type.Number(), Type.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { customAlertTitle: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alertType: Type.String(),
            groupId: Type.String(),
            projectId: Type.String(),
            severity: Type.Optional(Type.String()),
            detectionCount: Type.Number(),
            detections: Type.Array(
              Type.Object({
                alertId: Type.String(),
                startedAt: Type.Number(),
                title: Type.String(),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alertType: Type.String(),
            groupId: Type.String(),
            projectId: Type.String(),
            severity: Type.Optional(Type.String()),
            destinations: Type.Object({
              email: Type.Optional(Type.Literal(true)),
              inApp: Type.Optional(Type.Literal(true)),
              push: Type.Optional(Type.Literal(true)),
              slack: Type.Optional(
                Type.Array(
                  Type.Object({
                    channelId: Type.String(),
                    configurationId: Type.Optional(Type.String()),
                    slackWorkspaceId: Type.String(),
                  }),
                ),
              ),
              unavailable: Type.Optional(
                Type.Array(Type.Union([Type.Literal('slack'), Type.Literal('webhooks')])),
              ),
              webhooks: Type.Optional(
                Type.Array(
                  Type.Object({
                    integration: Type.Optional(Type.String()),
                    webhookId: Type.String(),
                  }),
                ),
              ),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alertType: Type.String(),
            groupId: Type.String(),
            projectId: Type.String(),
            severity: Type.Optional(Type.String()),
            destinations: Type.Object({
              email: Type.Optional(Type.Literal(true)),
              inApp: Type.Optional(Type.Literal(true)),
              push: Type.Optional(Type.Literal(true)),
              slack: Type.Optional(
                Type.Array(
                  Type.Object({
                    channelId: Type.String(),
                    configurationId: Type.Optional(Type.String()),
                    slackWorkspaceId: Type.String(),
                  }),
                ),
              ),
              unavailable: Type.Optional(
                Type.Array(Type.Union([Type.Literal('slack'), Type.Literal('webhooks')])),
              ),
              webhooks: Type.Optional(
                Type.Array(
                  Type.Object({
                    integration: Type.Optional(Type.String()),
                    webhookId: Type.String(),
                  }),
                ),
              ),
            }),
            title: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            alertType: Type.String(),
            groupId: Type.String(),
            projectId: Type.String(),
            severity: Type.Optional(Type.String()),
            alertId: Type.String(),
            resolvedAt: Type.Optional(Type.Number()),
            startedAt: Type.Number(),
            title: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            organizationId: Type.Optional(Type.String()),
            repository: Type.Optional(Type.String()),
            repositoryId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            ciEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            organizationId: Type.String(),
            repository: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            commitSha: Type.String(),
            invocationId: Type.String(),
            organizationId: Type.String(),
            pullRequestNumber: Type.Number(),
            repository: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            analysisId: Type.String(),
            commitSha: Type.String(),
            organizationId: Type.String(),
            repository: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            protectedProjectCount: Type.Number(),
            protectionEnabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
            vulnerabilities: Type.Array(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configuration: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            peering: Type.Object({
              accountId: Type.String(),
              id: Type.String(),
              region: Type.String(),
              vpcId: Type.String(),
            }),
            team: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configuration: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            peering: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            team: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            configuration: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            newName: Type.Optional(Type.String()),
            peering: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
            team: Type.Object({ id: Type.String(), name: Type.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            cadence: Type.Union([Type.Literal('monthly'), Type.Literal('weekly')]),
            projectIds: Type.Array(Type.String()),
            team: Type.Object({ id: Type.String(), name: Type.Optional(Type.String()) }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { tier: Type.Union([Type.Literal('plus'), Type.Literal('pro')]) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { id: Type.String(), url: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { chatId: Type.String(), chatTitle: Type.Optional(Type.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            chatId: Type.String(),
            events: Type.Array(
              Type.Object({
                cacheCreationInputTokens: Type.Number(),
                cacheReadInputTokens: Type.Number(),
                eventId: Type.String(),
                inputTokens: Type.Number(),
                modelId: Type.String(),
                outputTokens: Type.Number(),
                timestamp: Type.String(),
                totalTokens: Type.Number(),
              }),
            ),
            inputTokens: Type.Number(),
            messageId: Type.String(),
            model: Type.String(),
            outputTokens: Type.Number(),
            timestamp: Type.Number(),
            useCase: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            chatId: Type.String(),
            chatTitle: Type.Optional(Type.String()),
            messageId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Union([
              Type.Object({
                access: Type.Union([
                  Type.Literal('default'),
                  Type.Literal('none'),
                  Type.Literal('unlimited'),
                ]),
              }),
              Type.Object({ access: Type.Literal('limited'), limit: Type.String() }),
            ]),
            previous: Type.Union([
              Type.Object({
                access: Type.Union([
                  Type.Literal('default'),
                  Type.Literal('none'),
                  Type.Literal('unlimited'),
                ]),
              }),
              Type.Object({ access: Type.Literal('limited'), limit: Type.String() }),
            ]),
            userId: Type.String(),
            userName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Union([
              Type.Object({
                access: Type.Union([
                  Type.Literal('default'),
                  Type.Literal('none'),
                  Type.Literal('unlimited'),
                ]),
              }),
              Type.Object({ access: Type.Literal('limited'), limit: Type.String() }),
            ]),
            previous: Type.Union([
              Type.Object({
                access: Type.Union([
                  Type.Literal('default'),
                  Type.Literal('none'),
                  Type.Literal('unlimited'),
                ]),
              }),
              Type.Object({ access: Type.Literal('limited'), limit: Type.String() }),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            deploymentId: Type.String(),
            projectId: Type.String(),
            projectName: Type.Optional(Type.String()),
            runId: Type.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            next: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              issuerUrls: Type.Array(Type.String()),
            }),
            previous: Type.Object({
              enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
              issuerUrls: Type.Array(Type.String()),
            }),
            scope: Type.Union([Type.Literal('organization'), Type.Literal('team')]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            app: Type.Optional(
              Type.Object(
                {
                  clientAuthenticationUsed: Type.Object({
                    method: Type.Union([
                      Type.Literal('client_secret_basic'),
                      Type.Literal('client_secret_jwt'),
                      Type.Literal('client_secret_post'),
                      Type.Literal('none'),
                      Type.Literal('oidc_token'),
                      Type.Literal('private_key_jwt'),
                    ]),
                    secretId: Type.Optional(Type.String()),
                  }),
                  clientId: Type.String(),
                  name: Type.String({
                    description:
                      "the app's name at the time the event was published (it could have changed since then)",
                  }),
                },
                {
                  description:
                    'optional since entries prior to 2025-10-13 do not contain app information',
                },
              ),
            ),
            appName: Type.String({
              description:
                "the app's name at the time the event was published (it could have changed since then)",
            }),
            atTTL: Type.Number({ description: 'access_token TTL' }),
            authMethod: Type.Union([
              Type.Literal('app'),
              Type.Literal('apple'),
              Type.Literal('bitbucket'),
              Type.Literal('chatgpt'),
              Type.Literal('claude'),
              Type.Literal('email'),
              Type.Literal('emu'),
              Type.Literal('github'),
              Type.Literal('github-webhook'),
              Type.Literal('gitlab'),
              Type.Literal('google'),
              Type.Literal('invite'),
              Type.Literal('manual'),
              Type.Literal('otp'),
              Type.Literal('passkey'),
              Type.Literal('saml'),
              Type.Literal('sms'),
              Type.Literal('token-exchange-oidc'),
            ]),
            geolocation: Type.Optional(
              Type.Union([
                Type.Object(
                  {
                    city: Type.Optional(Type.Object({ names: Type.Object({ en: Type.String() }) })),
                    country: Type.Object({ names: Type.Object({ en: Type.String() }) }),
                    most_specific_subdivision: Type.Optional(
                      Type.Object({ names: Type.Object({ en: Type.String() }) }),
                    ),
                    regionName: Type.Optional(Type.String()),
                  },
                  {
                    description:
                      'optional since entries prior to 2026-04-23 do not contain this field',
                  },
                ),
                Type.Null(),
              ]),
            ),
            grantType: Type.Union([
              Type.Literal('authorization_code'),
              Type.Literal('urn:ietf:params:oauth:grant-type:device_code'),
              Type.Literal('urn:ietf:params:oauth:grant-type:token-exchange'),
            ]),
            includesRefreshToken: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description: 'optional since entries prior to 2025-10-13 do not contain this field',
              }),
            ),
            ip: Type.Optional(
              Type.Union([
                Type.String({
                  description:
                    'optional since entries prior to 2026-04-23 do not contain this field',
                }),
                Type.Null(),
              ]),
            ),
            issuerUrl: Type.Optional(
              Type.String({
                description:
                  'OIDC issuer (`iss`) of the token that authenticated the request. Present for OIDC-authenticated flows: the token-exchange grant, or `client_credentials` with the `oidc_token` client-authentication method.',
              }),
            ),
            oidcSubject: Type.Optional(
              Type.String({
                description:
                  '`sub` claim of the OIDC token. Present for OIDC-authenticated flows (see {@link issuerUrl}).',
              }),
            ),
            policyId: Type.Optional(
              Type.String({
                description:
                  'ID of the OIDC-exchange policy that authorized a token-exchange grant. Absent for the `client_credentials` + `oidc_token` flow, which matches an app `oidcProviders` entry rather than a policy.',
              }),
            ),
            publicId: Type.Optional(
              Type.String({
                description: 'optional since entries prior to 2025-10-13 do not contain this field',
              }),
            ),
            refreshTokenPrefix: Type.Optional(
              Type.Literal('vcr_', {
                description:
                  'optional; only present when a refresh token was issued (offline_access).',
              }),
            ),
            refreshTokenPublicId: Type.Optional(
              Type.String({
                description:
                  'optional; only present when a refresh token was issued (offline_access).',
              }),
            ),
            refreshTokenSuffix: Type.Optional(
              Type.String({
                description:
                  'optional; only present when a refresh token was issued (offline_access).',
              }),
            ),
            rtTTL: Type.Optional(Type.Number({ description: 'refresh_token TTL' })),
            scope: Type.String(),
            sessionId: Type.Optional(
              Type.String({
                description: 'optional since entries prior to 2025-10-13 do not contain this field',
              }),
            ),
            tokenPrefix: Type.Optional(
              Type.Literal('vca_', {
                description: 'optional since entries prior to 2026-04-23 do not contain this field',
              }),
            ),
            tokenSuffix: Type.Optional(
              Type.String({
                description: 'optional since entries prior to 2026-04-23 do not contain this field',
              }),
            ),
            userAgent: Type.Optional(
              Type.String({
                description: 'optional since entries prior to 2026-04-23 do not contain this field',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          { domain: Type.String(), projectId: Type.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            policy: Type.Object(
              {
                claims: Type.Array(
                  Type.Object(
                    {
                      name: Type.String(),
                      values: Type.Array(
                        Type.Object({
                          value: Type.String(),
                          wildcards: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        }),
                      ),
                    },
                    { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                  ),
                  { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                ),
                clientId: Type.String(),
                createdAt: Type.Number({ description: 'Creation time (epoch ms).' }),
                issuerUrl: Type.String(),
                name: Type.Union([
                  Type.String({
                    description: 'Human-readable policy name, or `null` when unnamed.',
                  }),
                  Type.Null(),
                ]),
                permissions: Type.Array(Type.String(), {
                  description:
                    "Permission boundary (`['*']` = the app's full declared permissions).",
                }),
                policyId: Type.String(),
                resources: Type.Union([
                  Type.Object(
                    { projectIds: Type.Array(Type.String()) },
                    { description: 'Resource boundary, or `null` when the policy has none.' },
                  ),
                  Type.Null(),
                ]),
                teamId: Type.String(),
                updatedAt: Type.Number({ description: 'Last-update time (epoch ms).' }),
              },
              {
                description:
                  "A full point-in-time snapshot of an OIDC exchange policy, captured on every lifecycle event so the audit trail records exactly what the policy looked like. Mirrors the management endpoints' public response shape.",
              },
            ),
            appName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            after: Type.Object(
              {
                claims: Type.Array(
                  Type.Object(
                    {
                      name: Type.String(),
                      values: Type.Array(
                        Type.Object({
                          value: Type.String(),
                          wildcards: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        }),
                      ),
                    },
                    { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                  ),
                  { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                ),
                clientId: Type.String(),
                createdAt: Type.Number({ description: 'Creation time (epoch ms).' }),
                issuerUrl: Type.String(),
                name: Type.Union([
                  Type.String({
                    description: 'Human-readable policy name, or `null` when unnamed.',
                  }),
                  Type.Null(),
                ]),
                permissions: Type.Array(Type.String(), {
                  description:
                    "Permission boundary (`['*']` = the app's full declared permissions).",
                }),
                policyId: Type.String(),
                resources: Type.Union([
                  Type.Object(
                    { projectIds: Type.Array(Type.String()) },
                    { description: 'Resource boundary, or `null` when the policy has none.' },
                  ),
                  Type.Null(),
                ]),
                teamId: Type.String(),
                updatedAt: Type.Number({ description: 'Last-update time (epoch ms).' }),
              },
              {
                description:
                  "A full point-in-time snapshot of an OIDC exchange policy, captured on every lifecycle event so the audit trail records exactly what the policy looked like. Mirrors the management endpoints' public response shape.",
              },
            ),
            before: Type.Object(
              {
                claims: Type.Array(
                  Type.Object(
                    {
                      name: Type.String(),
                      values: Type.Array(
                        Type.Object({
                          value: Type.String(),
                          wildcards: Type.Union([Type.Literal(false), Type.Literal(true)]),
                        }),
                      ),
                    },
                    { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                  ),
                  { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                ),
                clientId: Type.String(),
                createdAt: Type.Number({ description: 'Creation time (epoch ms).' }),
                issuerUrl: Type.String(),
                name: Type.Union([
                  Type.String({
                    description: 'Human-readable policy name, or `null` when unnamed.',
                  }),
                  Type.Null(),
                ]),
                permissions: Type.Array(Type.String(), {
                  description:
                    "Permission boundary (`['*']` = the app's full declared permissions).",
                }),
                policyId: Type.String(),
                resources: Type.Union([
                  Type.Object(
                    { projectIds: Type.Array(Type.String()) },
                    { description: 'Resource boundary, or `null` when the policy has none.' },
                  ),
                  Type.Null(),
                ]),
                teamId: Type.String(),
                updatedAt: Type.Number({ description: 'Last-update time (epoch ms).' }),
              },
              {
                description:
                  "A full point-in-time snapshot of an OIDC exchange policy, captured on every lifecycle event so the audit trail records exactly what the policy looked like. Mirrors the management endpoints' public response shape.",
              },
            ),
            appName: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            createdByParentTeamId: Type.Optional(Type.String()),
            expiresAt: Type.Optional(
              Type.Number({
                description: 'Unix epoch milliseconds. Absent when the token never expires.',
              }),
            ),
            geolocation: Type.Optional(
              Type.Union([
                Type.Object({
                  city: Type.Optional(Type.Object({ names: Type.Object({ en: Type.String() }) })),
                  country: Type.Object({ names: Type.Object({ en: Type.String() }) }),
                  most_specific_subdivision: Type.Optional(
                    Type.Object({ names: Type.Object({ en: Type.String() }) }),
                  ),
                  regionName: Type.Optional(Type.String()),
                }),
                Type.Null(),
              ]),
            ),
            hasAuthorizationDetails: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description: 'Whether the token was issued with RFC 9396 authorization details.',
              }),
            ),
            ip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            organizationScope: Type.Optional(
              Type.Union([Type.Literal(false), Type.Literal(true)], {
                description:
                  'Present when the token is also scoped to the Organization backing team, granting OrgAdmin access to child teams after the Organization enforces SSO.',
              }),
            ),
            origin: Type.Union(
              [
                Type.Literal('app'),
                Type.Literal('apple'),
                Type.Literal('bitbucket'),
                Type.Literal('chatgpt'),
                Type.Literal('claude'),
                Type.Literal('email'),
                Type.Literal('emu'),
                Type.Literal('github'),
                Type.Literal('github-webhook'),
                Type.Literal('gitlab'),
                Type.Literal('google'),
                Type.Literal('invite'),
                Type.Literal('manual'),
                Type.Literal('otp'),
                Type.Literal('passkey'),
                Type.Literal('saml'),
                Type.Literal('sms'),
                Type.Literal('token-exchange-oidc'),
              ],
              {
                description:
                  "How the token was issued. Always `'manual'` for explicit PAT creation.",
              },
            ),
            projectId: Type.Optional(
              Type.String({ description: "Present when `scope` is `'project'`." }),
            ),
            projectName: Type.Optional(
              Type.String({ description: "Present when `scope` is `'project'`." }),
            ),
            projectScope: Type.Optional(
              Type.Union([Type.Literal('account'), Type.Literal('project-only')], {
                description: "Present when `scope` is `'project'`.",
              }),
            ),
            reqId: Type.Optional(Type.String()),
            reqUrl: Type.Optional(Type.String()),
            scope: Type.Union(
              [Type.Literal('project'), Type.Literal('team'), Type.Literal('user')],
              {
                description:
                  "Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.",
              },
            ),
            source: Type.Optional(Type.Literal('v0')),
            teamId: Type.Optional(
              Type.String({ description: "Present when `scope` is `'team'` or `'project'`." }),
            ),
            teamSlug: Type.Optional(
              Type.String({ description: "Present when `scope` is `'team'` or `'project'`." }),
            ),
            tokenId: Type.String({ description: "The token's public ID." }),
            tokenName: Type.String({ description: 'User-supplied name of the token.' }),
            tokenPrefix: Type.Optional(
              Type.Literal('vcp_', {
                description:
                  'The token prefix used when showing a safe checksum-style fingerprint.',
              }),
            ),
            tokenSuffix: Type.Optional(Type.String({ description: 'The token checksum suffix.' })),
            userAgent: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            actorTokenId: Type.String({ description: "The token's public ID." }),
            createdByParentTeamId: Type.Optional(Type.String()),
            expired: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            geolocation: Type.Optional(
              Type.Union([
                Type.Object({
                  city: Type.Optional(Type.Object({ names: Type.Object({ en: Type.String() }) })),
                  country: Type.Object({ names: Type.Object({ en: Type.String() }) }),
                  most_specific_subdivision: Type.Optional(
                    Type.Object({ names: Type.Object({ en: Type.String() }) }),
                  ),
                  regionName: Type.Optional(Type.String()),
                }),
                Type.Null(),
              ]),
            ),
            ip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            leaked: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            logoutSource: Type.Optional(Type.Union([Type.Literal('v0'), Type.Literal('vercel')])),
            origin: Type.Optional(
              Type.Union([
                Type.Literal('app'),
                Type.Literal('apple'),
                Type.Literal('bitbucket'),
                Type.Literal('chatgpt'),
                Type.Literal('claude'),
                Type.Literal('email'),
                Type.Literal('emu'),
                Type.Literal('github'),
                Type.Literal('github-webhook'),
                Type.Literal('gitlab'),
                Type.Literal('google'),
                Type.Literal('invite'),
                Type.Literal('manual'),
                Type.Literal('otp'),
                Type.Literal('passkey'),
                Type.Literal('saml'),
                Type.Literal('sms'),
                Type.Literal('token-exchange-oidc'),
              ]),
            ),
            reason: Type.Optional(Type.Literal('logout')),
            reqId: Type.Optional(Type.String()),
            reqUrl: Type.Optional(Type.String()),
            revoked: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
            scope: Type.Optional(
              Type.Union([Type.Literal('project'), Type.Literal('team'), Type.Literal('user')]),
            ),
            source: Type.Optional(Type.Literal('v0')),
            teamId: Type.Optional(Type.String()),
            tokenId: Type.String(),
            tokenName: Type.String(),
            tokenType: Type.String(),
            userAgent: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        Type.Object(
          {
            actorTokenId: Type.String({ description: "The token's public ID." }),
            deletedCount: Type.Number(),
            geolocation: Type.Optional(
              Type.Union([
                Type.Object({
                  city: Type.Optional(Type.Object({ names: Type.Object({ en: Type.String() }) })),
                  country: Type.Object({ names: Type.Object({ en: Type.String() }) }),
                  most_specific_subdivision: Type.Optional(
                    Type.Object({ names: Type.Object({ en: Type.String() }) }),
                  ),
                  regionName: Type.Optional(Type.String()),
                }),
                Type.Null(),
              ]),
            ),
            ip: Type.Optional(Type.Union([Type.String(), Type.Null()])),
            reqId: Type.Optional(Type.String()),
            reqUrl: Type.Optional(Type.String()),
            userAgent: Type.Optional(Type.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
      ]),
    ),
    principal: Type.Optional(
      Type.Union([
        Type.Object(
          {
            avatar: Type.String(),
            email: Type.String(),
            slug: Type.Optional(Type.String()),
            type: Type.Optional(Type.Literal('user')),
            uid: Type.String(),
            username: Type.String(),
          },
          { description: 'Metadata for {@link principalId}.' },
        ),
        Type.Object(
          {
            clientId: Type.String({
              description: 'The OAuth 2.0 client ID, which may be a CIMD URL.',
            }),
            id: Type.Optional(
              Type.String({
                description: 'The backing Vercel App ID. When absent, defaults to `clientId`.',
              }),
            ),
            name: Type.String(),
            type: Type.Literal('app'),
          },
          { description: 'Metadata for {@link principalId}.' },
        ),
        Type.Object(
          {
            avatar: Type.Optional(Type.String()),
            id: Type.String({ description: 'The OAuth2 integration ID.' }),
            name: Type.String(),
            slug: Type.Optional(Type.String()),
            type: Type.Literal('integration'),
          },
          { description: 'Metadata for {@link principalId}.' },
        ),
        Type.Object(
          {
            email: Type.Optional(Type.String()),
            id: Type.String(),
            name: Type.String(),
            type: Type.Literal('external'),
          },
          { description: 'Metadata for {@link principalId}.' },
        ),
        Type.Object(
          { type: Type.Literal('system') },
          { description: 'Metadata for {@link principalId}.' },
        ),
      ]),
    ),
    principalId: Type.String({
      description:
        'The ID of the principal who generated the event. The principal is typically a user, but it could also be an app, an integration, etc. The principal may have delegated its authority to an acting party, and so {@link viaIds} should be checked as well.',
    }),
    requestId: Type.Optional(Type.String()),
    sessionId: Type.Optional(
      Type.String({
        description:
          "The ID of the session that the principal's token belongs to, when it belongs to one.",
      }),
    ),
    summary: Type.Optional(
      Type.String({
        description: 'Compact activity-feed text, when the event has additional details.',
      }),
    ),
    text: Type.String({
      description: 'The human-readable text of the Event.',
      examples: ['You logged in via GitHub'],
    }),
    tokenId: Type.Optional(
      Type.String({
        description:
          'The public ID of the token that the principal authenticated with, when the request behind this event carried one.',
      }),
    ),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal('access-group-created'),
          Type.Literal('access-group-deleted'),
          Type.Literal('access-group-project-updated'),
          Type.Literal('access-group-updated'),
          Type.Literal('access-group-user-added'),
          Type.Literal('access-group-user-removed'),
          Type.Literal('admin-agentic-provisioning-account-unlinked'),
          Type.Literal('admin-observability-disabled'),
          Type.Literal('admin-plan-updated'),
          Type.Literal('admin-preview-deployment-suffix-clear'),
          Type.Literal('admin-project-transfer-request-canceled'),
          Type.Literal('admin-saml-idp-material-deleted'),
          Type.Literal('admin-saml-idp-material-set'),
          Type.Literal('admin-saml-sp-signing-key-created'),
          Type.Literal('admin-saml-sp-signing-key-updated'),
          Type.Literal('admin-secondary-email-added'),
          Type.Literal('admin-secondary-email-removed'),
          Type.Literal('admin-team-name-update'),
          Type.Literal('admin-team-slug-update'),
          Type.Literal('admin-user-delete'),
          Type.Literal('admin-user-primary-email-updated'),
          Type.Literal('admin-username-updated'),
          Type.Literal('agentic-provisioning-account-blocked'),
          Type.Literal('agentic-provisioning-account-linked'),
          Type.Literal('agentic-provisioning-account-relinked'),
          Type.Literal('agentic-provisioning-account-unlinked'),
          Type.Literal('agentic-provisioning-credentials-rotated'),
          Type.Literal('agentic-provisioning-plan-changed'),
          Type.Literal('agentic-provisioning-team-created'),
          Type.Literal('ai-agent-usage-billing'),
          Type.Literal('ai-agent-usage-billing-consent'),
          Type.Literal('ai-alert-investigation'),
          Type.Literal('ai-code-review'),
          Type.Literal('ai-gateway-access-policy-created'),
          Type.Literal('ai-gateway-access-policy-deleted'),
          Type.Literal('ai-gateway-access-policy-member-added'),
          Type.Literal('ai-gateway-access-policy-member-removed'),
          Type.Literal('ai-gateway-access-policy-updated'),
          Type.Literal('ai-gateway-api-key-created'),
          Type.Literal('ai-gateway-api-key-deleted'),
          Type.Literal('ai-gateway-api-key-quota-updated'),
          Type.Literal('ai-gateway-auto-reload-updated'),
          Type.Literal('ai-gateway-budget-default-updated'),
          Type.Literal('ai-gateway-byok-credential-created'),
          Type.Literal('ai-gateway-byok-credential-deleted'),
          Type.Literal('ai-gateway-byok-credential-updated'),
          Type.Literal('ai-gateway-byok-model-mappings-updated'),
          Type.Literal('ai-gateway-credits-purchased'),
          Type.Literal('ai-gateway-guardrails-updated'),
          Type.Literal('ai-gateway-headquarters-updated'),
          Type.Literal('ai-gateway-hipaa-compliance-toggled'),
          Type.Literal('ai-gateway-inference-hooks-endpoint-updated'),
          Type.Literal('ai-gateway-inference-hooks-headers-cleared'),
          Type.Literal('ai-gateway-inference-hooks-headers-updated'),
          Type.Literal('ai-gateway-inference-hooks-previous-signing-secret-retired'),
          Type.Literal('ai-gateway-inference-hooks-removed'),
          Type.Literal('ai-gateway-inference-hooks-settings-updated'),
          Type.Literal('ai-gateway-inference-hooks-signing-secret-created'),
          Type.Literal('ai-gateway-inference-hooks-signing-secret-rotated'),
          Type.Literal('ai-gateway-inference-hooks-toggled'),
          Type.Literal('ai-gateway-inference-regions-updated'),
          Type.Literal('ai-gateway-member-budget-changes'),
          Type.Literal('ai-gateway-model-allowlist-models-updated'),
          Type.Literal('ai-gateway-model-allowlist-toggled'),
          Type.Literal('ai-gateway-model-catalog-alert-settings-updated'),
          Type.Literal('ai-gateway-private-model-created'),
          Type.Literal('ai-gateway-private-model-deleted'),
          Type.Literal('ai-gateway-private-model-updated'),
          Type.Literal('ai-gateway-private-provider-created'),
          Type.Literal('ai-gateway-private-provider-deleted'),
          Type.Literal('ai-gateway-private-provider-updated'),
          Type.Literal('ai-gateway-prompt-training-opt-out-toggled'),
          Type.Literal('ai-gateway-provider-allowlist-providers-updated'),
          Type.Literal('ai-gateway-provider-allowlist-toggled'),
          Type.Literal('ai-gateway-rule-created'),
          Type.Literal('ai-gateway-rule-deleted'),
          Type.Literal('ai-gateway-rule-updated'),
          Type.Literal('ai-gateway-scope-budget-updated'),
          Type.Literal('ai-gateway-system-credential-fallback-opt-out-toggled'),
          Type.Literal('ai-gateway-transcripts-default-disabled'),
          Type.Literal('ai-gateway-transcripts-default-enabled'),
          Type.Literal('ai-gateway-transcripts-disabled'),
          Type.Literal('ai-gateway-transcripts-enabled'),
          Type.Literal('ai-gateway-transcripts-retention-updated'),
          Type.Literal('ai-gateway-virtual-model-config-archived'),
          Type.Literal('ai-gateway-virtual-model-config-created'),
          Type.Literal('ai-gateway-virtual-model-config-deleted'),
          Type.Literal('ai-gateway-virtual-model-config-restored'),
          Type.Literal('ai-gateway-virtual-model-config-updated'),
          Type.Literal('ai-gateway-zero-data-retention-toggled'),
          Type.Literal('ai-omniagent'),
          Type.Literal('ai-security-review'),
          Type.Literal('ai-verification'),
          Type.Literal('alert-group-detected'),
          Type.Literal('alert-group-investigation-completed'),
          Type.Literal('alert-group-published'),
          Type.Literal('alert-investigation-project-allowlist-updated'),
          Type.Literal('alert-resolved'),
          Type.Literal('alert-rule-created'),
          Type.Literal('alert-rule-deleted'),
          Type.Literal('alert-rule-updated'),
          Type.Literal('alias'),
          Type.Literal('alias-chown'),
          Type.Literal('alias-delete'),
          Type.Literal('alias-invite-created'),
          Type.Literal('alias-invite-joined'),
          Type.Literal('alias-invite-revoked'),
          Type.Literal('alias-protection-bypass-created'),
          Type.Literal('alias-protection-bypass-exception'),
          Type.Literal('alias-protection-bypass-regenerated'),
          Type.Literal('alias-protection-bypass-revoked'),
          Type.Literal('alias-system'),
          Type.Literal('alias-user-scoped-access-denied'),
          Type.Literal('alias-user-scoped-access-granted'),
          Type.Literal('alias-user-scoped-access-requested'),
          Type.Literal('alias-user-scoped-access-revoked'),
          Type.Literal('aliases-assigned'),
          Type.Literal('attack-mode-disabled'),
          Type.Literal('attack-mode-enabled'),
          Type.Literal('audit-log-export-downloaded'),
          Type.Literal('audit-log-export-requested'),
          Type.Literal('authorization-session-created'),
          Type.Literal('authorization-session-revoked'),
          Type.Literal('authorize-git-deployment'),
          Type.Literal('auto-expose-system-envs'),
          Type.Literal('avatar'),
          Type.Literal('billing-settings-updated'),
          Type.Literal('bulk-redirects-settings-updated'),
          Type.Literal('bulk-redirects-version-promoted'),
          Type.Literal('bulk-redirects-version-restored'),
          Type.Literal('cert'),
          Type.Literal('cert-autorenew'),
          Type.Literal('cert-chown'),
          Type.Literal('cert-clone'),
          Type.Literal('cert-delete'),
          Type.Literal('cert-renew'),
          Type.Literal('cert-replace'),
          Type.Literal('cert-system-create'),
          Type.Literal('code-owners-assume-owners'),
          Type.Literal('code-owners-config-updated'),
          Type.Literal('compliance-document-downloaded'),
          Type.Literal('compliance-document-previewed'),
          Type.Literal('compliance-documents-bulk-downloaded'),
          Type.Literal('concurrent-builds-update'),
          Type.Literal('connect-approve-connector-request'),
          Type.Literal('connect-attach-project'),
          Type.Literal('connect-bitbucket'),
          Type.Literal('connect-bitbucket-app'),
          Type.Literal('connect-branding-updated'),
          Type.Literal('connect-cancel-mcp-event-subscription'),
          Type.Literal('connect-configuration-created'),
          Type.Literal('connect-configuration-deleted'),
          Type.Literal('connect-configuration-link-updated'),
          Type.Literal('connect-configuration-linked'),
          Type.Literal('connect-configuration-unlinked'),
          Type.Literal('connect-configuration-updated'),
          Type.Literal('connect-create-connector'),
          Type.Literal('connect-create-mcp-event-subscription'),
          Type.Literal('connect-delete-connector'),
          Type.Literal('connect-delete-connector-request'),
          Type.Literal('connect-delete-installation'),
          Type.Literal('connect-detach-project'),
          Type.Literal('connect-github'),
          Type.Literal('connect-github-custom-host'),
          Type.Literal('connect-github-limited'),
          Type.Literal('connect-gitlab'),
          Type.Literal('connect-gitlab-app'),
          Type.Literal('connect-import-tokens'),
          Type.Literal('connect-provision-connector-request'),
          Type.Literal('connect-reject-connector-request'),
          Type.Literal('connect-revoke-all-tokens'),
          Type.Literal('connect-submit-connector-request'),
          Type.Literal('connect-update-connector'),
          Type.Literal('connect-update-connector-request'),
          Type.Literal('connect-update-trigger-destinations'),
          Type.Literal('connect-upsert-installation'),
          Type.Literal('connect-withdraw-connector-request'),
          Type.Literal('custom-alert-created'),
          Type.Literal('custom-alert-deleted'),
          Type.Literal('custom-alert-updated'),
          Type.Literal('custom-environments-settings-updated'),
          Type.Literal('custom-metric-metadata-deleted'),
          Type.Literal('custom-metric-metadata-updated'),
          Type.Literal('custom-suffix-clear'),
          Type.Literal('custom-suffix-disable'),
          Type.Literal('custom-suffix-enable'),
          Type.Literal('custom-suffix-pending'),
          Type.Literal('custom-suffix-ready'),
          Type.Literal('default-password-protection'),
          Type.Literal('default-sso-protection'),
          Type.Literal('deploy-hook-created'),
          Type.Literal('deploy-hook-deduped'),
          Type.Literal('deploy-hook-deleted'),
          Type.Literal('deploy-hook-processed'),
          Type.Literal('deployment'),
          Type.Literal('deployment-check-created'),
          Type.Literal('deployment-check-deleted'),
          Type.Literal('deployment-check-updated'),
          Type.Literal('deployment-chown'),
          Type.Literal('deployment-creation-blocked'),
          Type.Literal('deployment-delete'),
          Type.Literal('deployment-policy-blocked'),
          Type.Literal('deployment-protection-access-requests'),
          Type.Literal('deployment-undeleted'),
          Type.Literal('disabled-integration-installation-removed'),
          Type.Literal('disconnect-bitbucket-app'),
          Type.Literal('disconnect-github'),
          Type.Literal('disconnect-github-custom-host'),
          Type.Literal('disconnect-github-limited'),
          Type.Literal('disconnect-gitlab-app'),
          Type.Literal('dns-add'),
          Type.Literal('dns-delete'),
          Type.Literal('dns-record-internal'),
          Type.Literal('dns-update'),
          Type.Literal('dns-zonefile-import'),
          Type.Literal('domain'),
          Type.Literal('domain-buy'),
          Type.Literal('domain-cdn'),
          Type.Literal('domain-chown'),
          Type.Literal('domain-custom-ns-change'),
          Type.Literal('domain-delegated'),
          Type.Literal('domain-delete'),
          Type.Literal('domain-ech-change'),
          Type.Literal('domain-move-in'),
          Type.Literal('domain-move-out'),
          Type.Literal('domain-move-out-request-sent'),
          Type.Literal('domain-renew-change'),
          Type.Literal('domain-service-type-updated'),
          Type.Literal('domain-transfer-in'),
          Type.Literal('domain-transfer-in-canceled'),
          Type.Literal('domain-transfer-in-completed'),
          Type.Literal('domain-zone-change'),
          Type.Literal('domain-zone-change-internal'),
          Type.Literal('drain-created'),
          Type.Literal('drain-deleted'),
          Type.Literal('drain-disabled'),
          Type.Literal('drain-enabled'),
          Type.Literal('drain-updated'),
          Type.Literal('drive-created'),
          Type.Literal('drive-deleted'),
          Type.Literal('drive-snapshot-created'),
          Type.Literal('drive-snapshot-deleted'),
          Type.Literal('edge-cache-dangerously-delete-by-src-images'),
          Type.Literal('edge-cache-dangerously-delete-by-tags'),
          Type.Literal('edge-cache-dangerously-delete-immutable-static'),
          Type.Literal('edge-cache-invalidate-by-src-images'),
          Type.Literal('edge-cache-invalidate-by-tags'),
          Type.Literal('edge-cache-purge-all'),
          Type.Literal('edge-cache-rollback-purge'),
          Type.Literal('edge-config-backup-restored'),
          Type.Literal('edge-config-created'),
          Type.Literal('edge-config-deleted'),
          Type.Literal('edge-config-items-updated'),
          Type.Literal('edge-config-schema-deleted'),
          Type.Literal('edge-config-schema-updated'),
          Type.Literal('edge-config-token-created'),
          Type.Literal('edge-config-token-deleted'),
          Type.Literal('edge-config-transfer-in'),
          Type.Literal('edge-config-transfer-out'),
          Type.Literal('edge-config-updated'),
          Type.Literal('email'),
          Type.Literal('email-notification-rule-removed'),
          Type.Literal('email-notification-rule-updated'),
          Type.Literal('emu-member-removed-unverified-domain'),
          Type.Literal('enforce-disjunctive-production-secrets'),
          Type.Literal('enforce-sensitive-environment-variables'),
          Type.Literal('env-variable-add'),
          Type.Literal('env-variable-delete'),
          Type.Literal('env-variable-edit'),
          Type.Literal('env-variable-masked'),
          Type.Literal('env-variable-read'),
          Type.Literal('env-variable-read:cli:dev'),
          Type.Literal('env-variable-read:cli:env:add'),
          Type.Literal('env-variable-read:cli:env:ls'),
          Type.Literal('env-variable-read:cli:env:pull'),
          Type.Literal('env-variable-read:cli:env:rm'),
          Type.Literal('env-variable-read:cli:pull'),
          Type.Literal('env-variable-read:unknown-source'),
          Type.Literal('env-variable-read:v0:env:pull'),
          Type.Literal('env-variable-rotated'),
          Type.Literal('experiment-created'),
          Type.Literal('experiment-deleted'),
          Type.Literal('experiment-transitioned'),
          Type.Literal('experiment-updated'),
          Type.Literal('firewall-bypass-created'),
          Type.Literal('firewall-bypass-deleted'),
          Type.Literal('firewall-conditional-bypass-created'),
          Type.Literal('firewall-conditional-bypass-deleted'),
          Type.Literal('firewall-conditional-bypass-updated'),
          Type.Literal('firewall-config-modified'),
          Type.Literal('firewall-config-promoted'),
          Type.Literal('firewall-config-removed'),
          Type.Literal('firewall-managed-rulegroup-updated'),
          Type.Literal('firewall-managed-ruleset-updated'),
          Type.Literal('flag'),
          Type.Literal('flag-archived'),
          Type.Literal('flag-created'),
          Type.Literal('flag-deleted'),
          Type.Literal('flag-unarchived'),
          Type.Literal('flag-updated'),
          Type.Literal('flags-connection-created'),
          Type.Literal('flags-connection-deleted'),
          Type.Literal('flags-explorer-subscription'),
          Type.Literal('flags-layer-created'),
          Type.Literal('flags-layer-deleted'),
          Type.Literal('flags-layer-updated'),
          Type.Literal('flags-overrides-signed'),
          Type.Literal('flags-sdk-key'),
          Type.Literal('flags-sdk-key-added'),
          Type.Literal('flags-sdk-key-deleted'),
          Type.Literal('flags-sdk-key-read'),
          Type.Literal('flags-segment'),
          Type.Literal('flags-settings'),
          Type.Literal('flags-transferred'),
          Type.Literal('flat-rate-cdn-auto-upgrade-consent'),
          Type.Literal('flat-rate-cdn-migration-opt-out'),
          Type.Literal('git-integration-repo-push'),
          Type.Literal('git_account_integration_link_added'),
          Type.Literal('global-config-backup-restored'),
          Type.Literal('global-config-created'),
          Type.Literal('global-config-deleted'),
          Type.Literal('global-config-items-updated'),
          Type.Literal('global-config-schema-deleted'),
          Type.Literal('global-config-schema-updated'),
          Type.Literal('global-config-token-created'),
          Type.Literal('global-config-token-deleted'),
          Type.Literal('global-config-transfer-in'),
          Type.Literal('global-config-transfer-out'),
          Type.Literal('global-config-updated'),
          Type.Literal('instant-rollback-created'),
          Type.Literal('integration-access-token-settings-updated'),
          Type.Literal('integration-configuration-credential-revoked'),
          Type.Literal('integration-configuration-credential-rotated'),
          Type.Literal('integration-configuration-owner-changed'),
          Type.Literal('integration-configuration-scope-change-confirmed'),
          Type.Literal('integration-configuration-transfer-in-success'),
          Type.Literal('integration-configuration-transfer-out-success'),
          Type.Literal('integration-configurations-disabled'),
          Type.Literal('integration-installation-billing-plan-updated'),
          Type.Literal('integration-installation-completed'),
          Type.Literal('integration-installation-permission-updated'),
          Type.Literal('integration-installation-removed'),
          Type.Literal('integration-previous-secret-revoked'),
          Type.Literal('integration-resource-redis-command-executed'),
          Type.Literal('integration-resource-sql-query-executed'),
          Type.Literal('integration-scope-changed'),
          Type.Literal('integration-secret-rotated'),
          Type.Literal('invoice-modified'),
          Type.Literal('invoice-refunded'),
          Type.Literal('kms-issuer-created'),
          Type.Literal('kms-issuer-deleted'),
          Type.Literal('kms-issuer-key-activated'),
          Type.Literal('kms-issuer-key-created'),
          Type.Literal('kms-issuer-key-revoked'),
          Type.Literal('kms-issuer-key-rotated'),
          Type.Literal('kms-issuer-policy-created'),
          Type.Literal('kms-issuer-policy-deleted'),
          Type.Literal('kms-issuer-policy-updated'),
          Type.Literal('kms-issuer-updated'),
          Type.Literal('log-drain-created'),
          Type.Literal('log-drain-deleted'),
          Type.Literal('log-drain-disabled'),
          Type.Literal('log-drain-enabled'),
          Type.Literal('login'),
          Type.Literal('login-connection-linked'),
          Type.Literal('login-connection-unlinked'),
          Type.Literal('manual-deployment-promotion-created'),
          Type.Literal('marketplace-auto-card-collection-updated'),
          Type.Literal('marketplace-billing-collection-updated'),
          Type.Literal('marketplace-flex-commit-opt-in'),
          Type.Literal('marketplace-integration-allowlist-updated'),
          Type.Literal('messageboard-channel-created'),
          Type.Literal('messageboard-channel-updated'),
          Type.Literal('messageboard-created'),
          Type.Literal('messageboard-grant-created'),
          Type.Literal('messageboard-grant-revoked'),
          Type.Literal('messageboard-grant-updated'),
          Type.Literal('messageboard-private-channel-created'),
          Type.Literal('messageboard-private-channel-updated'),
          Type.Literal('messageboard-private-created'),
          Type.Literal('messageboard-private-grant-created'),
          Type.Literal('messageboard-private-grant-revoked'),
          Type.Literal('messageboard-private-grant-updated'),
          Type.Literal('messageboard-private-project-granted'),
          Type.Literal('messageboard-private-project-revoked'),
          Type.Literal('messageboard-project-channel-created'),
          Type.Literal('messageboard-project-created'),
          Type.Literal('messageboard-project-granted'),
          Type.Literal('messageboard-project-private-channel-created'),
          Type.Literal('messageboard-project-revoked'),
          Type.Literal('messageboard-schema-registered'),
          Type.Literal('messageboard-visibility-updated'),
          Type.Literal('microfrontend-group-added'),
          Type.Literal('microfrontend-group-deleted'),
          Type.Literal('microfrontend-group-updated'),
          Type.Literal('microfrontend-project-added-to-group'),
          Type.Literal('microfrontend-project-removed-from-group'),
          Type.Literal('microfrontend-project-updated'),
          Type.Literal('monitoring-alert-updated'),
          Type.Literal('monitoring-disabled'),
          Type.Literal('monitoring-enabled'),
          Type.Literal('oauth-app-connection-created'),
          Type.Literal('oauth-app-connection-removed'),
          Type.Literal('oauth-app-connection-updated'),
          Type.Literal('oauth-app-created'),
          Type.Literal('oauth-app-deleted'),
          Type.Literal('oauth-app-secret-deleted'),
          Type.Literal('oauth-app-secret-generated'),
          Type.Literal('oauth-app-token-created'),
          Type.Literal('oauth-app-updated'),
          Type.Literal('observability-disabled'),
          Type.Literal('observability-enabled'),
          Type.Literal('observability-plus-project-disabled'),
          Type.Literal('observability-plus-project-enabled'),
          Type.Literal('oidc-policy-created'),
          Type.Literal('oidc-policy-deleted'),
          Type.Literal('oidc-policy-updated'),
          Type.Literal('oidc-policy-used-to-obtain-app-token'),
          Type.Literal('organization-admin-grant'),
          Type.Literal('organization-admin-invite-revoked'),
          Type.Literal('organization-admin-removed'),
          Type.Literal('organization-avatar-update'),
          Type.Literal('organization-create'),
          Type.Literal('organization-delete'),
          Type.Literal('organization-domain-verification-created'),
          Type.Literal('organization-domain-verification-deleted'),
          Type.Literal('organization-domain-verification-verified'),
          Type.Literal('organization-dsync-delete'),
          Type.Literal('organization-dsync-group-delete'),
          Type.Literal('organization-dsync-group-upsert'),
          Type.Literal('organization-dsync-sync-start'),
          Type.Literal('organization-emu-domains-merged'),
          Type.Literal('organization-emu-team-updated'),
          Type.Literal('organization-emu-updated'),
          Type.Literal('organization-name-update'),
          Type.Literal('organization-slug-update'),
          Type.Literal('organization-sso-adopted'),
          Type.Literal('organization-sso-deleted'),
          Type.Literal('organization-sso-enforced'),
          Type.Literal('organization-sso-new-teams-update'),
          Type.Literal('organization-team-add'),
          Type.Literal('organization-team-create'),
          Type.Literal('organization-team-delete'),
          Type.Literal('organization-team-dsync-update'),
          Type.Literal('organization-team-sso-update'),
          Type.Literal('organization-update-account-flow-dismissed'),
          Type.Literal('organization-update-account-flow-triggered'),
          Type.Literal('owner-blocked'),
          Type.Literal('owner-soft-blocked'),
          Type.Literal('owner-soft-unblocked'),
          Type.Literal('owner-unblocked'),
          Type.Literal('page-integrity-config-updated'),
          Type.Literal('page-integrity-header-approved'),
          Type.Literal('page-integrity-header-rejected'),
          Type.Literal('page-integrity-inventory-cleared'),
          Type.Literal('page-integrity-resource-approved'),
          Type.Literal('page-integrity-resource-deleted'),
          Type.Literal('page-integrity-resource-rejected'),
          Type.Literal('page-integrity-script-approval-rule-created'),
          Type.Literal('page-integrity-script-approval-rule-deleted'),
          Type.Literal('passkey-created'),
          Type.Literal('passkey-deleted'),
          Type.Literal('passkey-updated'),
          Type.Literal('passport-access-granted'),
          Type.Literal('password-protection-disabled'),
          Type.Literal('password-protection-enabled'),
          Type.Literal('payment-method-added'),
          Type.Literal('payment-method-default-updated'),
          Type.Literal('payment-method-removed'),
          Type.Literal('perimeter-created'),
          Type.Literal('perimeter-deleted'),
          Type.Literal('perimeter-renamed'),
          Type.Literal('perimeter-rolled-back'),
          Type.Literal('perimeter-updated'),
          Type.Literal('plan'),
          Type.Literal('preview-deployment-suffix-disabled'),
          Type.Literal('preview-deployment-suffix-enabled'),
          Type.Literal('preview-deployment-suffix-update'),
          Type.Literal('privatelink-endpoint-created'),
          Type.Literal('privatelink-endpoint-deleted'),
          Type.Literal('privatelink-endpoint-updated'),
          Type.Literal('production-branch-updated'),
          Type.Literal('project-add-alias'),
          Type.Literal('project-add-redirect'),
          Type.Literal('project-affected-projects-deployments-updated'),
          Type.Literal('project-alias-configured-change'),
          Type.Literal('project-analytics-disabled'),
          Type.Literal('project-analytics-enabled'),
          Type.Literal('project-auto-assign-custom-production-domains-updated'),
          Type.Literal('project-automation-bypass'),
          Type.Literal('project-avatar-dark-mode-update'),
          Type.Literal('project-avatar-update'),
          Type.Literal('project-build-command-updated'),
          Type.Literal('project-build-logs-and-source-protection-updated'),
          Type.Literal('project-build-machine-updated'),
          Type.Literal('project-card-widget-preference-updated'),
          Type.Literal('project-client-cert-delete'),
          Type.Literal('project-client-cert-upload'),
          Type.Literal('project-connect-configurations'),
          Type.Literal('project-consolidated-git-commit-status-updated'),
          Type.Literal('project-created'),
          Type.Literal('project-cron-jobs-toggled'),
          Type.Literal('project-custom-environment-created'),
          Type.Literal('project-custom-environment-deleted'),
          Type.Literal('project-custom-environment-schedules-default-updated'),
          Type.Literal('project-custom-environment-updated'),
          Type.Literal('project-customer-success-code-visibility-updated'),
          Type.Literal('project-delete'),
          Type.Literal('project-deployment-policy-updated'),
          Type.Literal('project-deployment-retention-updated'),
          Type.Literal('project-directory-listing'),
          Type.Literal('project-domain-deleted'),
          Type.Literal('project-domain-moved'),
          Type.Literal('project-domain-unverified'),
          Type.Literal('project-domain-updated'),
          Type.Literal('project-domain-verified'),
          Type.Literal('project-elastic-concurrency-updated'),
          Type.Literal('project-expiration-locked'),
          Type.Literal('project-expiration-reached'),
          Type.Literal('project-expiration-removed'),
          Type.Literal('project-expiration-scheduled'),
          Type.Literal('project-expiration-unlocked'),
          Type.Literal('project-external-rewrite-caching-updated'),
          Type.Literal('project-framework-updated'),
          Type.Literal('project-function-cpu-memory'),
          Type.Literal('project-function-failover'),
          Type.Literal('project-function-max-duration'),
          Type.Literal('project-function-regions'),
          Type.Literal('project-functions-beta-updated'),
          Type.Literal('project-functions-fluid-disabled'),
          Type.Literal('project-functions-fluid-enabled'),
          Type.Literal('project-git-commit-comments-toggled'),
          Type.Literal('project-git-commit-status-toggled'),
          Type.Literal('project-git-create-deployments-toggled'),
          Type.Literal('project-git-credential-attestation-created'),
          Type.Literal('project-git-credential-attestation-deleted'),
          Type.Literal('project-git-credential-bound-created'),
          Type.Literal('project-git-credential-bound-deleted'),
          Type.Literal('project-git-credential-bound-updated'),
          Type.Literal('project-git-credential-grant-attestation-revoked'),
          Type.Literal('project-git-credential-grant-attested'),
          Type.Literal('project-git-credential-grant-created'),
          Type.Literal('project-git-credential-grant-deleted'),
          Type.Literal('project-git-credential-grant-updated'),
          Type.Literal('project-git-credential-token-minted'),
          Type.Literal('project-git-fork-protection-updated'),
          Type.Literal('project-git-lfs-toggled'),
          Type.Literal('project-git-pr-comments-toggled'),
          Type.Literal('project-git-repository-connected'),
          Type.Literal('project-git-repository-disconnected'),
          Type.Literal('project-git-repository-dispatch-events-toggled'),
          Type.Literal('project-git-require-verified-commits-toggled'),
          Type.Literal('project-ignored-build-step-updated'),
          Type.Literal('project-install-command-updated'),
          Type.Literal('project-member-added'),
          Type.Literal('project-member-invited'),
          Type.Literal('project-member-removed'),
          Type.Literal('project-member-removed-batch'),
          Type.Literal('project-member-updated'),
          Type.Literal('project-move-in-success'),
          Type.Literal('project-move-out-failed'),
          Type.Literal('project-move-out-started'),
          Type.Literal('project-move-out-success'),
          Type.Literal('project-name'),
          Type.Literal('project-node-version-updated'),
          Type.Literal('project-oidc-issuer-mode-updated'),
          Type.Literal('project-oidc-token-created'),
          Type.Literal('project-options-allowlist'),
          Type.Literal('project-output-directory-updated'),
          Type.Literal('project-passport-updated'),
          Type.Literal('project-password-protection'),
          Type.Literal('project-paused'),
          Type.Literal('project-perimeters-updated'),
          Type.Literal('project-preview-deployment-suffix'),
          Type.Literal('project-preview-environment-branch-tracking-updated'),
          Type.Literal('project-prioritize-production-builds-updated'),
          Type.Literal('project-program-enrollment-changed'),
          Type.Literal('project-protected-sourcemaps-updated'),
          Type.Literal('project-remove-vercel-request-headers-updated'),
          Type.Literal('project-rollback-description-updated'),
          Type.Literal('project-rolling-release-aborted'),
          Type.Literal('project-rolling-release-approved'),
          Type.Literal('project-rolling-release-completed'),
          Type.Literal('project-rolling-release-configured'),
          Type.Literal('project-rolling-release-continued'),
          Type.Literal('project-rolling-release-disabled'),
          Type.Literal('project-rolling-release-enabled'),
          Type.Literal('project-rolling-release-paused'),
          Type.Literal('project-rolling-release-started'),
          Type.Literal('project-rolling-release-timer'),
          Type.Literal('project-root-directory-updated'),
          Type.Literal('project-routes-version-promoted'),
          Type.Literal('project-routes-version-restored'),
          Type.Literal('project-sandbox-config-updated'),
          Type.Literal('project-sandbox-url-protection-updated'),
          Type.Literal('project-skew-protection-allowed-domains-updated'),
          Type.Literal('project-skew-protection-max-age-updated'),
          Type.Literal('project-skew-protection-threshold-updated'),
          Type.Literal('project-source-files-outside-root-directory-updated'),
          Type.Literal('project-speed-insights-disabled'),
          Type.Literal('project-speed-insights-enabled'),
          Type.Literal('project-speed-insights-free-data-started'),
          Type.Literal('project-sso-protection'),
          Type.Literal('project-static-ips-updated'),
          Type.Literal('project-transfer-request-accepted'),
          Type.Literal('project-transfer-request-canceled'),
          Type.Literal('project-transfer-request-created'),
          Type.Literal('project-transfer-request-rejected'),
          Type.Literal('project-transfer-request-rejected-by-destination'),
          Type.Literal('project-trusted-ips'),
          Type.Literal('project-trusted-sources'),
          Type.Literal('project-unpaused'),
          Type.Literal('project-web-analytics-disabled'),
          Type.Literal('project-web-analytics-enabled'),
          Type.Literal('protected-git-scope-added'),
          Type.Literal('protected-git-scope-removed'),
          Type.Literal('repository-ci-env-variable-create'),
          Type.Literal('repository-ci-env-variable-delete'),
          Type.Literal('repository-ci-env-variable-update'),
          Type.Literal('runtime-cache-purge-all'),
          Type.Literal('saml-connection-created'),
          Type.Literal('saml-connection-deleted'),
          Type.Literal('saml-idp-material-deleted'),
          Type.Literal('saml-idp-material-set'),
          Type.Literal('saml-idp-material-system-deleted'),
          Type.Literal('saml-idp-material-system-set'),
          Type.Literal('saml-login-provider-changed'),
          Type.Literal('sandbox-ai-gateway-credentials-configured'),
          Type.Literal('sandbox-alias-assigned'),
          Type.Literal('sandbox-alias-delete'),
          Type.Literal('sandbox-drive-created'),
          Type.Literal('sandbox-drive-deleted'),
          Type.Literal('sandbox-drive-snapshot-created'),
          Type.Literal('sandbox-drive-snapshot-deleted'),
          Type.Literal('sandbox-expiry-notification-lead-time-updated'),
          Type.Literal('sandbox-npm-credentials-configured'),
          Type.Literal('sandbox-processes-updated'),
          Type.Literal('sandbox-signed-commit-identity-configured'),
          Type.Literal('sandbox-snapshot-regions-updated'),
          Type.Literal('scale'),
          Type.Literal('scale-auto'),
          Type.Literal('schedule-created'),
          Type.Literal('schedule-deleted'),
          Type.Literal('schedule-disabled'),
          Type.Literal('schedule-enabled'),
          Type.Literal('schedule-invoked'),
          Type.Literal('schedule-updated'),
          Type.Literal('secondary-email-added'),
          Type.Literal('secondary-email-removed'),
          Type.Literal('secondary-email-verified'),
          Type.Literal('secret-add'),
          Type.Literal('secret-delete'),
          Type.Literal('secret-rename'),
          Type.Literal('security-list-created'),
          Type.Literal('security-list-deleted'),
          Type.Literal('security-list-updated'),
          Type.Literal('security-plus-updated'),
          Type.Literal('set-bio'),
          Type.Literal('set-name'),
          Type.Literal('set-profiles'),
          Type.Literal('set-scale'),
          Type.Literal('shared-env-variable-create'),
          Type.Literal('shared-env-variable-delete'),
          Type.Literal('shared-env-variable-read'),
          Type.Literal('shared-env-variable-repo-link'),
          Type.Literal('shared-env-variable-repo-unlink'),
          Type.Literal('shared-env-variable-update'),
          Type.Literal('show-ip-addresses'),
          Type.Literal('signup'),
          Type.Literal('signup-via-bitbucket'),
          Type.Literal('signup-via-github'),
          Type.Literal('signup-via-gitlab'),
          Type.Literal('speed-insights-settings-updated'),
          Type.Literal('spend-created'),
          Type.Literal('spend-deleted'),
          Type.Literal('spend-updated'),
          Type.Literal('sso-login'),
          Type.Literal('startup-terms-accepted'),
          Type.Literal('storage-accept-tos'),
          Type.Literal('storage-access-token-set'),
          Type.Literal('storage-accessed-data-browser'),
          Type.Literal('storage-connect-project'),
          Type.Literal('storage-create'),
          Type.Literal('storage-delete'),
          Type.Literal('storage-disconnect-project'),
          Type.Literal('storage-disconnect-projects'),
          Type.Literal('storage-inactive-store-deleted'),
          Type.Literal('storage-reset-credentials'),
          Type.Literal('storage-resource-repl-command'),
          Type.Literal('storage-set-locked'),
          Type.Literal('storage-transfer-in-success'),
          Type.Literal('storage-transfer-out-success'),
          Type.Literal('storage-transfer-request-created'),
          Type.Literal('storage-update'),
          Type.Literal('storage-update-project-connection'),
          Type.Literal('storage-upgrade-project-connection-to-oidc'),
          Type.Literal('storage-view-secret'),
          Type.Literal('strict-connectors'),
          Type.Literal('strict-deployment-protection-settings'),
          Type.Literal('strict-password-protection-settings'),
          Type.Literal('strict-shareable-links'),
          Type.Literal('subscription-created'),
          Type.Literal('subscription-product-added'),
          Type.Literal('subscription-product-removed'),
          Type.Literal('subscription-updated'),
          Type.Literal('support-session-created'),
          Type.Literal('team'),
          Type.Literal('team-agent-billing-migration-decision-changed'),
          Type.Literal('team-avatar-update'),
          Type.Literal('team-collaboration-settings-updated'),
          Type.Literal('team-data-cache-user-disabled-updated'),
          Type.Literal('team-default-build-machine-updated'),
          Type.Literal('team-default-passport-updated'),
          Type.Literal('team-delete'),
          Type.Literal('team-deployment-policy-updated'),
          Type.Literal('team-deployment-storage-high-retention-opt-in'),
          Type.Literal('team-deployment-storage-retention-opt-out'),
          Type.Literal('team-domain-verification-created'),
          Type.Literal('team-domain-verification-deleted'),
          Type.Literal('team-domain-verification-verified'),
          Type.Literal('team-email-domain-update'),
          Type.Literal('team-emu-updated'),
          Type.Literal('team-ended-trial'),
          Type.Literal('team-firewall-config-modified'),
          Type.Literal('team-firewall-config-promoted'),
          Type.Literal('team-git-repository-dispatch-events-toggled'),
          Type.Literal('team-git-require-verified-commits-toggled'),
          Type.Literal('team-invite-bulk-delete'),
          Type.Literal('team-invite-code-reset'),
          Type.Literal('team-invite-link-created'),
          Type.Literal('team-invite-link-deleted'),
          Type.Literal('team-ip-blocking-rules-created'),
          Type.Literal('team-ip-blocking-rules-removed'),
          Type.Literal('team-member-add'),
          Type.Literal('team-member-confirm-request'),
          Type.Literal('team-member-decline-request'),
          Type.Literal('team-member-delete'),
          Type.Literal('team-member-entitlement-added'),
          Type.Literal('team-member-entitlement-canceled'),
          Type.Literal('team-member-entitlement-reactivated'),
          Type.Literal('team-member-entitlement-removed'),
          Type.Literal('team-member-join'),
          Type.Literal('team-member-leave'),
          Type.Literal('team-member-request-access'),
          Type.Literal('team-member-role-update'),
          Type.Literal('team-member-sso-authorization-attempt'),
          Type.Literal('team-mfa-enforcement-updated'),
          Type.Literal('team-name-update'),
          Type.Literal('team-paid-invoice'),
          Type.Literal('team-program-enrollment-changed'),
          Type.Literal('team-remote-caching-purge'),
          Type.Literal('team-remote-caching-update'),
          Type.Literal('team-runtime-cache-updated'),
          Type.Literal('team-saml-enforced'),
          Type.Literal('team-saml-roles'),
          Type.Literal('team-slug-update'),
          Type.Literal('team-tokens-invalidated'),
          Type.Literal('tracing-configured'),
          Type.Literal('tracing-disabled'),
          Type.Literal('tracing-paused'),
          Type.Literal('tracing-resumed'),
          Type.Literal('unlink-login-connection'),
          Type.Literal('update-account-flow-dismissed'),
          Type.Literal('update-account-flow-triggered'),
          Type.Literal('user-auto-block-configured'),
          Type.Literal('user-blocked'),
          Type.Literal('user-delete'),
          Type.Literal('user-delete-requested'),
          Type.Literal('user-emu-account-archived'),
          Type.Literal('user-emu-account-deleted'),
          Type.Literal('user-emu-account-recovered'),
          Type.Literal('user-emu-account-update-opted-in'),
          Type.Literal('user-emu-account-update-opted-out'),
          Type.Literal('user-emu-recovery-email-sent'),
          Type.Literal('user-emu-recovery-initiated'),
          Type.Literal('user-emu-toggled'),
          Type.Literal('user-landing-page-updated'),
          Type.Literal('user-mfa-challenge-failed'),
          Type.Literal('user-mfa-challenge-initiated'),
          Type.Literal('user-mfa-challenge-verified'),
          Type.Literal('user-mfa-change-failed'),
          Type.Literal('user-mfa-configuration-updated'),
          Type.Literal('user-mfa-recovery-code-used'),
          Type.Literal('user-mfa-recovery-codes-regenerated'),
          Type.Literal('user-mfa-removed'),
          Type.Literal('user-mfa-setup-skipped'),
          Type.Literal('user-mfa-totp-verification-started'),
          Type.Literal('user-mfa-totp-verified'),
          Type.Literal('user-phone-removed'),
          Type.Literal('user-phone-updated'),
          Type.Literal('user-primary-email-updated'),
          Type.Literal('user-provider-email-claim-evaluated'),
          Type.Literal('user-sudo-mode-removed'),
          Type.Literal('user-token-created'),
          Type.Literal('user-token-deleted'),
          Type.Literal('user-tokens-deleted'),
          Type.Literal('user-unblocked'),
          Type.Literal('username'),
          Type.Literal('v0-chat-ai-usage'),
          Type.Literal('v0-chat-created'),
          Type.Literal('v0-chat-message-sent'),
          Type.Literal('v0-migration-payment-confirmed'),
          Type.Literal('v0-migration-subscription-completed'),
          Type.Literal('v0-shared-pool-credit-limit-default-updated'),
          Type.Literal('v0-shared-pool-credit-limit-updated'),
          Type.Literal('vcr-image-deleted'),
          Type.Literal('vcr-image-pushed'),
          Type.Literal('vcr-repository-created'),
          Type.Literal('vcr-repository-deleted'),
          Type.Literal('vcr-repository-permission-added'),
          Type.Literal('vcr-repository-permission-removed'),
          Type.Literal('vcr-repository-permissions-cleared'),
          Type.Literal('vcr-repository-visibility-changed'),
          Type.Literal('vercel-agent-elevated-permissions-approved'),
          Type.Literal('vercel-agent-elevated-permissions-requested'),
          Type.Literal('vercel-agent-security-finding-closed'),
          Type.Literal('vercel-agent-security-finding-created'),
          Type.Literal('vercel-agent-security-finding-dismissed'),
          Type.Literal('vercel-agent-security-finding-reopened'),
          Type.Literal('vercel-agent-security-finding-resolved'),
          Type.Literal('vercel-agent-security-review-policy-deleted'),
          Type.Literal('vercel-agent-security-review-policy-updated'),
          Type.Literal('vercel-agent-session-created'),
          Type.Literal('vercel-agent-team-trial-credits-applied'),
          Type.Literal('vercel-app-installation-request-dismissed'),
          Type.Literal('vercel-app-installation-requested'),
          Type.Literal('vercel-app-installation-updated'),
          Type.Literal('vercel-app-installed'),
          Type.Literal('vercel-app-tokens-revoked'),
          Type.Literal('vercel-app-uninstalled'),
          Type.Literal('vercel-ci-repository-github-runners-updated'),
          Type.Literal('vercel-ci-repository-settings-updated'),
          Type.Literal('vercel-ci-run-approved'),
          Type.Literal('vercel-ci-task-analysis-created'),
          Type.Literal('vercel-toolbar'),
          Type.Literal('vpc-peering-connection-accepted'),
          Type.Literal('vpc-peering-connection-deleted'),
          Type.Literal('vpc-peering-connection-rejected'),
          Type.Literal('vpc-peering-connection-updated'),
          Type.Literal('vulnerability-banner-dismissed'),
          Type.Literal('web-analytics-summary-subscription-updated'),
          Type.Literal('web-analytics-tier-updated'),
          Type.Literal('webhook-created'),
          Type.Literal('webhook-deleted'),
          Type.Literal('webhook-updated'),
          Type.Literal('workflow-deployment-key-accessed'),
          Type.Literal('xaa-updated'),
        ],
        { description: 'The type of the event.', examples: ['login'] },
      ),
    ),
    user: Type.Optional(
      Type.Object(
        {
          avatar: Type.String(),
          email: Type.String(),
          slug: Type.Optional(Type.String()),
          uid: Type.String(),
          username: Type.String(),
        },
        { description: 'Metadata for {@link userId}.' },
      ),
    ),
    userId: Type.Optional(
      Type.String({
        description:
          'When the principal who generated the event is a user, this is their ID; otherwise, it is empty.',
        examples: ['zTuNVUXEAvvnNN3IaqinkyMw'],
      }),
    ),
    via: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              avatar: Type.String(),
              email: Type.String(),
              slug: Type.Optional(Type.String()),
              type: Type.Optional(Type.Literal('user')),
              uid: Type.String(),
              username: Type.String(),
            },
            { description: 'Metadata for {@link viaIds}.' },
          ),
          Type.Object(
            {
              clientId: Type.String({
                description: 'The OAuth 2.0 client ID, which may be a CIMD URL.',
              }),
              id: Type.Optional(
                Type.String({
                  description: 'The backing Vercel App ID. When absent, defaults to `clientId`.',
                }),
              ),
              name: Type.String(),
              type: Type.Literal('app'),
            },
            { description: 'Metadata for {@link viaIds}.' },
          ),
          Type.Object(
            {
              avatar: Type.Optional(Type.String()),
              id: Type.String({ description: 'The OAuth2 integration ID.' }),
              name: Type.String(),
              slug: Type.Optional(Type.String()),
              type: Type.Literal('integration'),
            },
            { description: 'Metadata for {@link viaIds}.' },
          ),
          Type.Object(
            {
              email: Type.Optional(Type.String()),
              id: Type.String(),
              name: Type.String(),
              type: Type.Literal('external'),
            },
            { description: 'Metadata for {@link viaIds}.' },
          ),
          Type.Object(
            { type: Type.Literal('system') },
            { description: 'Metadata for {@link viaIds}.' },
          ),
        ]),
        { description: 'Metadata for {@link viaIds}.' },
      ),
    ),
    viaIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'If the principal delegated its authority (for example, a user delegating to an app), then this array contains the ID of the current actor. For example, if `principalId` is "user123" and `viaIds` is `["app456"]`, we can say the event was triggered by - "app456 on behalf of user123", or - "user123 via app4556". Both are equivalent. Arbitrarily long chains of delegation can be represented. For example, if `principalId` is "user123" and `viaIds` is `["service1", "service2"]`, we can say the event was triggered by "user123 via service1 via service2".',
      }),
    ),
  },
  { ref: 'UserEvent', description: 'Array of events generated by the User.' },
)

export type UserEvent = Static<typeof UserEventSchema>

export const ListEventTypeSchema = Type.Object(
  {
    categories: Type.Array(
      Type.Union(
        [
          Type.Literal('account'),
          Type.Literal('ai'),
          Type.Literal('ai-gateway'),
          Type.Literal('billing'),
          Type.Literal('connect'),
          Type.Literal('deployment'),
          Type.Literal('domain'),
          Type.Literal('edge'),
          Type.Literal('env-variable'),
          Type.Literal('feature-flags'),
          Type.Literal('firewall'),
          Type.Literal('integration'),
          Type.Literal('microfrontends'),
          Type.Literal('network'),
          Type.Literal('observability'),
          Type.Literal('other'),
          Type.Literal('project'),
          Type.Literal('security'),
          Type.Literal('storage'),
          Type.Literal('team'),
          Type.Literal('v0'),
          Type.Literal('vercel-app'),
          Type.Literal('workflow'),
        ],
        {
          description: 'Categories that group this event type with related event types.',
          examples: [['deployment']],
        },
      ),
      {
        description: 'Categories that group this event type with related event types.',
        examples: [['deployment']],
      },
    ),
    deprecated: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Present only when this event type is deprecated.',
      }),
    ),
    description: Type.String({
      description: 'Description of the event, visible to users in the Activity dashboard and docs.',
    }),
    name: Type.Union(
      [
        Type.Literal('access-group-created'),
        Type.Literal('access-group-deleted'),
        Type.Literal('access-group-project-updated'),
        Type.Literal('access-group-updated'),
        Type.Literal('access-group-user-added'),
        Type.Literal('access-group-user-removed'),
        Type.Literal('admin-agentic-provisioning-account-unlinked'),
        Type.Literal('admin-observability-disabled'),
        Type.Literal('admin-plan-updated'),
        Type.Literal('admin-preview-deployment-suffix-clear'),
        Type.Literal('admin-project-transfer-request-canceled'),
        Type.Literal('admin-saml-idp-material-deleted'),
        Type.Literal('admin-saml-idp-material-set'),
        Type.Literal('admin-saml-sp-signing-key-created'),
        Type.Literal('admin-saml-sp-signing-key-updated'),
        Type.Literal('admin-secondary-email-added'),
        Type.Literal('admin-secondary-email-removed'),
        Type.Literal('admin-team-name-update'),
        Type.Literal('admin-team-slug-update'),
        Type.Literal('admin-user-delete'),
        Type.Literal('admin-user-primary-email-updated'),
        Type.Literal('admin-username-updated'),
        Type.Literal('agentic-provisioning-account-blocked'),
        Type.Literal('agentic-provisioning-account-linked'),
        Type.Literal('agentic-provisioning-account-relinked'),
        Type.Literal('agentic-provisioning-account-unlinked'),
        Type.Literal('agentic-provisioning-credentials-rotated'),
        Type.Literal('agentic-provisioning-plan-changed'),
        Type.Literal('agentic-provisioning-team-created'),
        Type.Literal('ai-agent-usage-billing'),
        Type.Literal('ai-agent-usage-billing-consent'),
        Type.Literal('ai-alert-investigation'),
        Type.Literal('ai-code-review'),
        Type.Literal('ai-gateway-access-policy-created'),
        Type.Literal('ai-gateway-access-policy-deleted'),
        Type.Literal('ai-gateway-access-policy-member-added'),
        Type.Literal('ai-gateway-access-policy-member-removed'),
        Type.Literal('ai-gateway-access-policy-updated'),
        Type.Literal('ai-gateway-api-key-created'),
        Type.Literal('ai-gateway-api-key-deleted'),
        Type.Literal('ai-gateway-api-key-quota-updated'),
        Type.Literal('ai-gateway-auto-reload-updated'),
        Type.Literal('ai-gateway-budget-default-updated'),
        Type.Literal('ai-gateway-byok-credential-created'),
        Type.Literal('ai-gateway-byok-credential-deleted'),
        Type.Literal('ai-gateway-byok-credential-updated'),
        Type.Literal('ai-gateway-byok-model-mappings-updated'),
        Type.Literal('ai-gateway-credits-purchased'),
        Type.Literal('ai-gateway-guardrails-updated'),
        Type.Literal('ai-gateway-headquarters-updated'),
        Type.Literal('ai-gateway-hipaa-compliance-toggled'),
        Type.Literal('ai-gateway-inference-hooks-endpoint-updated'),
        Type.Literal('ai-gateway-inference-hooks-headers-cleared'),
        Type.Literal('ai-gateway-inference-hooks-headers-updated'),
        Type.Literal('ai-gateway-inference-hooks-previous-signing-secret-retired'),
        Type.Literal('ai-gateway-inference-hooks-removed'),
        Type.Literal('ai-gateway-inference-hooks-settings-updated'),
        Type.Literal('ai-gateway-inference-hooks-signing-secret-created'),
        Type.Literal('ai-gateway-inference-hooks-signing-secret-rotated'),
        Type.Literal('ai-gateway-inference-hooks-toggled'),
        Type.Literal('ai-gateway-inference-regions-updated'),
        Type.Literal('ai-gateway-member-budget-changes'),
        Type.Literal('ai-gateway-model-allowlist-models-updated'),
        Type.Literal('ai-gateway-model-allowlist-toggled'),
        Type.Literal('ai-gateway-model-catalog-alert-settings-updated'),
        Type.Literal('ai-gateway-private-model-created'),
        Type.Literal('ai-gateway-private-model-deleted'),
        Type.Literal('ai-gateway-private-model-updated'),
        Type.Literal('ai-gateway-private-provider-created'),
        Type.Literal('ai-gateway-private-provider-deleted'),
        Type.Literal('ai-gateway-private-provider-updated'),
        Type.Literal('ai-gateway-prompt-training-opt-out-toggled'),
        Type.Literal('ai-gateway-provider-allowlist-providers-updated'),
        Type.Literal('ai-gateway-provider-allowlist-toggled'),
        Type.Literal('ai-gateway-rule-created'),
        Type.Literal('ai-gateway-rule-deleted'),
        Type.Literal('ai-gateway-rule-updated'),
        Type.Literal('ai-gateway-scope-budget-updated'),
        Type.Literal('ai-gateway-system-credential-fallback-opt-out-toggled'),
        Type.Literal('ai-gateway-transcripts-default-disabled'),
        Type.Literal('ai-gateway-transcripts-default-enabled'),
        Type.Literal('ai-gateway-transcripts-disabled'),
        Type.Literal('ai-gateway-transcripts-enabled'),
        Type.Literal('ai-gateway-transcripts-retention-updated'),
        Type.Literal('ai-gateway-virtual-model-config-archived'),
        Type.Literal('ai-gateway-virtual-model-config-created'),
        Type.Literal('ai-gateway-virtual-model-config-deleted'),
        Type.Literal('ai-gateway-virtual-model-config-restored'),
        Type.Literal('ai-gateway-virtual-model-config-updated'),
        Type.Literal('ai-gateway-zero-data-retention-toggled'),
        Type.Literal('ai-omniagent'),
        Type.Literal('ai-security-review'),
        Type.Literal('ai-verification'),
        Type.Literal('alert-group-detected'),
        Type.Literal('alert-group-investigation-completed'),
        Type.Literal('alert-group-published'),
        Type.Literal('alert-investigation-project-allowlist-updated'),
        Type.Literal('alert-resolved'),
        Type.Literal('alert-rule-created'),
        Type.Literal('alert-rule-deleted'),
        Type.Literal('alert-rule-updated'),
        Type.Literal('alias'),
        Type.Literal('alias-chown'),
        Type.Literal('alias-delete'),
        Type.Literal('alias-invite-created'),
        Type.Literal('alias-invite-joined'),
        Type.Literal('alias-invite-revoked'),
        Type.Literal('alias-protection-bypass-created'),
        Type.Literal('alias-protection-bypass-exception'),
        Type.Literal('alias-protection-bypass-regenerated'),
        Type.Literal('alias-protection-bypass-revoked'),
        Type.Literal('alias-system'),
        Type.Literal('alias-user-scoped-access-denied'),
        Type.Literal('alias-user-scoped-access-granted'),
        Type.Literal('alias-user-scoped-access-requested'),
        Type.Literal('alias-user-scoped-access-revoked'),
        Type.Literal('aliases-assigned'),
        Type.Literal('attack-mode-disabled'),
        Type.Literal('attack-mode-enabled'),
        Type.Literal('audit-log-export-downloaded'),
        Type.Literal('audit-log-export-requested'),
        Type.Literal('authorization-session-created'),
        Type.Literal('authorization-session-revoked'),
        Type.Literal('authorize-git-deployment'),
        Type.Literal('auto-expose-system-envs'),
        Type.Literal('avatar'),
        Type.Literal('billing-settings-updated'),
        Type.Literal('bulk-redirects-settings-updated'),
        Type.Literal('bulk-redirects-version-promoted'),
        Type.Literal('bulk-redirects-version-restored'),
        Type.Literal('cert'),
        Type.Literal('cert-autorenew'),
        Type.Literal('cert-chown'),
        Type.Literal('cert-clone'),
        Type.Literal('cert-delete'),
        Type.Literal('cert-renew'),
        Type.Literal('cert-replace'),
        Type.Literal('cert-system-create'),
        Type.Literal('code-owners-assume-owners'),
        Type.Literal('code-owners-config-updated'),
        Type.Literal('compliance-document-downloaded'),
        Type.Literal('compliance-document-previewed'),
        Type.Literal('compliance-documents-bulk-downloaded'),
        Type.Literal('concurrent-builds-update'),
        Type.Literal('connect-approve-connector-request'),
        Type.Literal('connect-attach-project'),
        Type.Literal('connect-bitbucket'),
        Type.Literal('connect-bitbucket-app'),
        Type.Literal('connect-branding-updated'),
        Type.Literal('connect-cancel-mcp-event-subscription'),
        Type.Literal('connect-configuration-created'),
        Type.Literal('connect-configuration-deleted'),
        Type.Literal('connect-configuration-link-updated'),
        Type.Literal('connect-configuration-linked'),
        Type.Literal('connect-configuration-unlinked'),
        Type.Literal('connect-configuration-updated'),
        Type.Literal('connect-create-connector'),
        Type.Literal('connect-create-mcp-event-subscription'),
        Type.Literal('connect-delete-connector'),
        Type.Literal('connect-delete-connector-request'),
        Type.Literal('connect-delete-installation'),
        Type.Literal('connect-detach-project'),
        Type.Literal('connect-github'),
        Type.Literal('connect-github-custom-host'),
        Type.Literal('connect-github-limited'),
        Type.Literal('connect-gitlab'),
        Type.Literal('connect-gitlab-app'),
        Type.Literal('connect-import-tokens'),
        Type.Literal('connect-provision-connector-request'),
        Type.Literal('connect-reject-connector-request'),
        Type.Literal('connect-revoke-all-tokens'),
        Type.Literal('connect-submit-connector-request'),
        Type.Literal('connect-update-connector'),
        Type.Literal('connect-update-connector-request'),
        Type.Literal('connect-update-trigger-destinations'),
        Type.Literal('connect-upsert-installation'),
        Type.Literal('connect-withdraw-connector-request'),
        Type.Literal('custom-alert-created'),
        Type.Literal('custom-alert-deleted'),
        Type.Literal('custom-alert-updated'),
        Type.Literal('custom-environments-settings-updated'),
        Type.Literal('custom-metric-metadata-deleted'),
        Type.Literal('custom-metric-metadata-updated'),
        Type.Literal('custom-suffix-clear'),
        Type.Literal('custom-suffix-disable'),
        Type.Literal('custom-suffix-enable'),
        Type.Literal('custom-suffix-pending'),
        Type.Literal('custom-suffix-ready'),
        Type.Literal('default-password-protection'),
        Type.Literal('default-sso-protection'),
        Type.Literal('deploy-hook-created'),
        Type.Literal('deploy-hook-deduped'),
        Type.Literal('deploy-hook-deleted'),
        Type.Literal('deploy-hook-processed'),
        Type.Literal('deployment'),
        Type.Literal('deployment-check-created'),
        Type.Literal('deployment-check-deleted'),
        Type.Literal('deployment-check-updated'),
        Type.Literal('deployment-chown'),
        Type.Literal('deployment-creation-blocked'),
        Type.Literal('deployment-delete'),
        Type.Literal('deployment-policy-blocked'),
        Type.Literal('deployment-protection-access-requests'),
        Type.Literal('deployment-undeleted'),
        Type.Literal('disabled-integration-installation-removed'),
        Type.Literal('disconnect-bitbucket-app'),
        Type.Literal('disconnect-github'),
        Type.Literal('disconnect-github-custom-host'),
        Type.Literal('disconnect-github-limited'),
        Type.Literal('disconnect-gitlab-app'),
        Type.Literal('dns-add'),
        Type.Literal('dns-delete'),
        Type.Literal('dns-record-internal'),
        Type.Literal('dns-update'),
        Type.Literal('dns-zonefile-import'),
        Type.Literal('domain'),
        Type.Literal('domain-buy'),
        Type.Literal('domain-cdn'),
        Type.Literal('domain-chown'),
        Type.Literal('domain-custom-ns-change'),
        Type.Literal('domain-delegated'),
        Type.Literal('domain-delete'),
        Type.Literal('domain-ech-change'),
        Type.Literal('domain-move-in'),
        Type.Literal('domain-move-out'),
        Type.Literal('domain-move-out-request-sent'),
        Type.Literal('domain-renew-change'),
        Type.Literal('domain-service-type-updated'),
        Type.Literal('domain-transfer-in'),
        Type.Literal('domain-transfer-in-canceled'),
        Type.Literal('domain-transfer-in-completed'),
        Type.Literal('domain-zone-change'),
        Type.Literal('domain-zone-change-internal'),
        Type.Literal('drain-created'),
        Type.Literal('drain-deleted'),
        Type.Literal('drain-disabled'),
        Type.Literal('drain-enabled'),
        Type.Literal('drain-updated'),
        Type.Literal('drive-created'),
        Type.Literal('drive-deleted'),
        Type.Literal('drive-snapshot-created'),
        Type.Literal('drive-snapshot-deleted'),
        Type.Literal('edge-cache-dangerously-delete-by-src-images'),
        Type.Literal('edge-cache-dangerously-delete-by-tags'),
        Type.Literal('edge-cache-dangerously-delete-immutable-static'),
        Type.Literal('edge-cache-invalidate-by-src-images'),
        Type.Literal('edge-cache-invalidate-by-tags'),
        Type.Literal('edge-cache-purge-all'),
        Type.Literal('edge-cache-rollback-purge'),
        Type.Literal('edge-config-backup-restored'),
        Type.Literal('edge-config-created'),
        Type.Literal('edge-config-deleted'),
        Type.Literal('edge-config-items-updated'),
        Type.Literal('edge-config-schema-deleted'),
        Type.Literal('edge-config-schema-updated'),
        Type.Literal('edge-config-token-created'),
        Type.Literal('edge-config-token-deleted'),
        Type.Literal('edge-config-transfer-in'),
        Type.Literal('edge-config-transfer-out'),
        Type.Literal('edge-config-updated'),
        Type.Literal('email'),
        Type.Literal('email-notification-rule-removed'),
        Type.Literal('email-notification-rule-updated'),
        Type.Literal('emu-member-removed-unverified-domain'),
        Type.Literal('enforce-disjunctive-production-secrets'),
        Type.Literal('enforce-sensitive-environment-variables'),
        Type.Literal('env-variable-add'),
        Type.Literal('env-variable-delete'),
        Type.Literal('env-variable-edit'),
        Type.Literal('env-variable-masked'),
        Type.Literal('env-variable-read'),
        Type.Literal('env-variable-read:cli:dev'),
        Type.Literal('env-variable-read:cli:env:add'),
        Type.Literal('env-variable-read:cli:env:ls'),
        Type.Literal('env-variable-read:cli:env:pull'),
        Type.Literal('env-variable-read:cli:env:rm'),
        Type.Literal('env-variable-read:cli:pull'),
        Type.Literal('env-variable-read:unknown-source'),
        Type.Literal('env-variable-read:v0:env:pull'),
        Type.Literal('env-variable-rotated'),
        Type.Literal('experiment-created'),
        Type.Literal('experiment-deleted'),
        Type.Literal('experiment-transitioned'),
        Type.Literal('experiment-updated'),
        Type.Literal('firewall-bypass-created'),
        Type.Literal('firewall-bypass-deleted'),
        Type.Literal('firewall-conditional-bypass-created'),
        Type.Literal('firewall-conditional-bypass-deleted'),
        Type.Literal('firewall-conditional-bypass-updated'),
        Type.Literal('firewall-config-modified'),
        Type.Literal('firewall-config-promoted'),
        Type.Literal('firewall-config-removed'),
        Type.Literal('firewall-managed-rulegroup-updated'),
        Type.Literal('firewall-managed-ruleset-updated'),
        Type.Literal('flag'),
        Type.Literal('flag-archived'),
        Type.Literal('flag-created'),
        Type.Literal('flag-deleted'),
        Type.Literal('flag-unarchived'),
        Type.Literal('flag-updated'),
        Type.Literal('flags-connection-created'),
        Type.Literal('flags-connection-deleted'),
        Type.Literal('flags-explorer-subscription'),
        Type.Literal('flags-layer-created'),
        Type.Literal('flags-layer-deleted'),
        Type.Literal('flags-layer-updated'),
        Type.Literal('flags-overrides-signed'),
        Type.Literal('flags-sdk-key'),
        Type.Literal('flags-sdk-key-added'),
        Type.Literal('flags-sdk-key-deleted'),
        Type.Literal('flags-sdk-key-read'),
        Type.Literal('flags-segment'),
        Type.Literal('flags-settings'),
        Type.Literal('flags-transferred'),
        Type.Literal('flat-rate-cdn-auto-upgrade-consent'),
        Type.Literal('flat-rate-cdn-migration-opt-out'),
        Type.Literal('git-integration-repo-push'),
        Type.Literal('git_account_integration_link_added'),
        Type.Literal('global-config-backup-restored'),
        Type.Literal('global-config-created'),
        Type.Literal('global-config-deleted'),
        Type.Literal('global-config-items-updated'),
        Type.Literal('global-config-schema-deleted'),
        Type.Literal('global-config-schema-updated'),
        Type.Literal('global-config-token-created'),
        Type.Literal('global-config-token-deleted'),
        Type.Literal('global-config-transfer-in'),
        Type.Literal('global-config-transfer-out'),
        Type.Literal('global-config-updated'),
        Type.Literal('instant-rollback-created'),
        Type.Literal('integration-access-token-settings-updated'),
        Type.Literal('integration-configuration-credential-revoked'),
        Type.Literal('integration-configuration-credential-rotated'),
        Type.Literal('integration-configuration-owner-changed'),
        Type.Literal('integration-configuration-scope-change-confirmed'),
        Type.Literal('integration-configuration-transfer-in-success'),
        Type.Literal('integration-configuration-transfer-out-success'),
        Type.Literal('integration-configurations-disabled'),
        Type.Literal('integration-installation-billing-plan-updated'),
        Type.Literal('integration-installation-completed'),
        Type.Literal('integration-installation-permission-updated'),
        Type.Literal('integration-installation-removed'),
        Type.Literal('integration-previous-secret-revoked'),
        Type.Literal('integration-resource-redis-command-executed'),
        Type.Literal('integration-resource-sql-query-executed'),
        Type.Literal('integration-scope-changed'),
        Type.Literal('integration-secret-rotated'),
        Type.Literal('invoice-modified'),
        Type.Literal('invoice-refunded'),
        Type.Literal('kms-issuer-created'),
        Type.Literal('kms-issuer-deleted'),
        Type.Literal('kms-issuer-key-activated'),
        Type.Literal('kms-issuer-key-created'),
        Type.Literal('kms-issuer-key-revoked'),
        Type.Literal('kms-issuer-key-rotated'),
        Type.Literal('kms-issuer-policy-created'),
        Type.Literal('kms-issuer-policy-deleted'),
        Type.Literal('kms-issuer-policy-updated'),
        Type.Literal('kms-issuer-updated'),
        Type.Literal('log-drain-created'),
        Type.Literal('log-drain-deleted'),
        Type.Literal('log-drain-disabled'),
        Type.Literal('log-drain-enabled'),
        Type.Literal('login'),
        Type.Literal('login-connection-linked'),
        Type.Literal('login-connection-unlinked'),
        Type.Literal('manual-deployment-promotion-created'),
        Type.Literal('marketplace-auto-card-collection-updated'),
        Type.Literal('marketplace-billing-collection-updated'),
        Type.Literal('marketplace-flex-commit-opt-in'),
        Type.Literal('marketplace-integration-allowlist-updated'),
        Type.Literal('messageboard-channel-created'),
        Type.Literal('messageboard-channel-updated'),
        Type.Literal('messageboard-created'),
        Type.Literal('messageboard-grant-created'),
        Type.Literal('messageboard-grant-revoked'),
        Type.Literal('messageboard-grant-updated'),
        Type.Literal('messageboard-private-channel-created'),
        Type.Literal('messageboard-private-channel-updated'),
        Type.Literal('messageboard-private-created'),
        Type.Literal('messageboard-private-grant-created'),
        Type.Literal('messageboard-private-grant-revoked'),
        Type.Literal('messageboard-private-grant-updated'),
        Type.Literal('messageboard-private-project-granted'),
        Type.Literal('messageboard-private-project-revoked'),
        Type.Literal('messageboard-project-channel-created'),
        Type.Literal('messageboard-project-created'),
        Type.Literal('messageboard-project-granted'),
        Type.Literal('messageboard-project-private-channel-created'),
        Type.Literal('messageboard-project-revoked'),
        Type.Literal('messageboard-schema-registered'),
        Type.Literal('messageboard-visibility-updated'),
        Type.Literal('microfrontend-group-added'),
        Type.Literal('microfrontend-group-deleted'),
        Type.Literal('microfrontend-group-updated'),
        Type.Literal('microfrontend-project-added-to-group'),
        Type.Literal('microfrontend-project-removed-from-group'),
        Type.Literal('microfrontend-project-updated'),
        Type.Literal('monitoring-alert-updated'),
        Type.Literal('monitoring-disabled'),
        Type.Literal('monitoring-enabled'),
        Type.Literal('oauth-app-connection-created'),
        Type.Literal('oauth-app-connection-removed'),
        Type.Literal('oauth-app-connection-updated'),
        Type.Literal('oauth-app-created'),
        Type.Literal('oauth-app-deleted'),
        Type.Literal('oauth-app-secret-deleted'),
        Type.Literal('oauth-app-secret-generated'),
        Type.Literal('oauth-app-token-created'),
        Type.Literal('oauth-app-updated'),
        Type.Literal('observability-disabled'),
        Type.Literal('observability-enabled'),
        Type.Literal('observability-plus-project-disabled'),
        Type.Literal('observability-plus-project-enabled'),
        Type.Literal('oidc-policy-created'),
        Type.Literal('oidc-policy-deleted'),
        Type.Literal('oidc-policy-updated'),
        Type.Literal('oidc-policy-used-to-obtain-app-token'),
        Type.Literal('organization-admin-grant'),
        Type.Literal('organization-admin-invite-revoked'),
        Type.Literal('organization-admin-removed'),
        Type.Literal('organization-avatar-update'),
        Type.Literal('organization-create'),
        Type.Literal('organization-delete'),
        Type.Literal('organization-domain-verification-created'),
        Type.Literal('organization-domain-verification-deleted'),
        Type.Literal('organization-domain-verification-verified'),
        Type.Literal('organization-dsync-delete'),
        Type.Literal('organization-dsync-group-delete'),
        Type.Literal('organization-dsync-group-upsert'),
        Type.Literal('organization-dsync-sync-start'),
        Type.Literal('organization-emu-domains-merged'),
        Type.Literal('organization-emu-team-updated'),
        Type.Literal('organization-emu-updated'),
        Type.Literal('organization-name-update'),
        Type.Literal('organization-slug-update'),
        Type.Literal('organization-sso-adopted'),
        Type.Literal('organization-sso-deleted'),
        Type.Literal('organization-sso-enforced'),
        Type.Literal('organization-sso-new-teams-update'),
        Type.Literal('organization-team-add'),
        Type.Literal('organization-team-create'),
        Type.Literal('organization-team-delete'),
        Type.Literal('organization-team-dsync-update'),
        Type.Literal('organization-team-sso-update'),
        Type.Literal('organization-update-account-flow-dismissed'),
        Type.Literal('organization-update-account-flow-triggered'),
        Type.Literal('owner-blocked'),
        Type.Literal('owner-soft-blocked'),
        Type.Literal('owner-soft-unblocked'),
        Type.Literal('owner-unblocked'),
        Type.Literal('page-integrity-config-updated'),
        Type.Literal('page-integrity-header-approved'),
        Type.Literal('page-integrity-header-rejected'),
        Type.Literal('page-integrity-inventory-cleared'),
        Type.Literal('page-integrity-resource-approved'),
        Type.Literal('page-integrity-resource-deleted'),
        Type.Literal('page-integrity-resource-rejected'),
        Type.Literal('page-integrity-script-approval-rule-created'),
        Type.Literal('page-integrity-script-approval-rule-deleted'),
        Type.Literal('passkey-created'),
        Type.Literal('passkey-deleted'),
        Type.Literal('passkey-updated'),
        Type.Literal('passport-access-granted'),
        Type.Literal('password-protection-disabled'),
        Type.Literal('password-protection-enabled'),
        Type.Literal('payment-method-added'),
        Type.Literal('payment-method-default-updated'),
        Type.Literal('payment-method-removed'),
        Type.Literal('perimeter-created'),
        Type.Literal('perimeter-deleted'),
        Type.Literal('perimeter-renamed'),
        Type.Literal('perimeter-rolled-back'),
        Type.Literal('perimeter-updated'),
        Type.Literal('plan'),
        Type.Literal('preview-deployment-suffix-disabled'),
        Type.Literal('preview-deployment-suffix-enabled'),
        Type.Literal('preview-deployment-suffix-update'),
        Type.Literal('privatelink-endpoint-created'),
        Type.Literal('privatelink-endpoint-deleted'),
        Type.Literal('privatelink-endpoint-updated'),
        Type.Literal('production-branch-updated'),
        Type.Literal('project-add-alias'),
        Type.Literal('project-add-redirect'),
        Type.Literal('project-affected-projects-deployments-updated'),
        Type.Literal('project-alias-configured-change'),
        Type.Literal('project-analytics-disabled'),
        Type.Literal('project-analytics-enabled'),
        Type.Literal('project-auto-assign-custom-production-domains-updated'),
        Type.Literal('project-automation-bypass'),
        Type.Literal('project-avatar-dark-mode-update'),
        Type.Literal('project-avatar-update'),
        Type.Literal('project-build-command-updated'),
        Type.Literal('project-build-logs-and-source-protection-updated'),
        Type.Literal('project-build-machine-updated'),
        Type.Literal('project-card-widget-preference-updated'),
        Type.Literal('project-client-cert-delete'),
        Type.Literal('project-client-cert-upload'),
        Type.Literal('project-connect-configurations'),
        Type.Literal('project-consolidated-git-commit-status-updated'),
        Type.Literal('project-created'),
        Type.Literal('project-cron-jobs-toggled'),
        Type.Literal('project-custom-environment-created'),
        Type.Literal('project-custom-environment-deleted'),
        Type.Literal('project-custom-environment-schedules-default-updated'),
        Type.Literal('project-custom-environment-updated'),
        Type.Literal('project-customer-success-code-visibility-updated'),
        Type.Literal('project-delete'),
        Type.Literal('project-deployment-policy-updated'),
        Type.Literal('project-deployment-retention-updated'),
        Type.Literal('project-directory-listing'),
        Type.Literal('project-domain-deleted'),
        Type.Literal('project-domain-moved'),
        Type.Literal('project-domain-unverified'),
        Type.Literal('project-domain-updated'),
        Type.Literal('project-domain-verified'),
        Type.Literal('project-elastic-concurrency-updated'),
        Type.Literal('project-expiration-locked'),
        Type.Literal('project-expiration-reached'),
        Type.Literal('project-expiration-removed'),
        Type.Literal('project-expiration-scheduled'),
        Type.Literal('project-expiration-unlocked'),
        Type.Literal('project-external-rewrite-caching-updated'),
        Type.Literal('project-framework-updated'),
        Type.Literal('project-function-cpu-memory'),
        Type.Literal('project-function-failover'),
        Type.Literal('project-function-max-duration'),
        Type.Literal('project-function-regions'),
        Type.Literal('project-functions-beta-updated'),
        Type.Literal('project-functions-fluid-disabled'),
        Type.Literal('project-functions-fluid-enabled'),
        Type.Literal('project-git-commit-comments-toggled'),
        Type.Literal('project-git-commit-status-toggled'),
        Type.Literal('project-git-create-deployments-toggled'),
        Type.Literal('project-git-credential-attestation-created'),
        Type.Literal('project-git-credential-attestation-deleted'),
        Type.Literal('project-git-credential-bound-created'),
        Type.Literal('project-git-credential-bound-deleted'),
        Type.Literal('project-git-credential-bound-updated'),
        Type.Literal('project-git-credential-grant-attestation-revoked'),
        Type.Literal('project-git-credential-grant-attested'),
        Type.Literal('project-git-credential-grant-created'),
        Type.Literal('project-git-credential-grant-deleted'),
        Type.Literal('project-git-credential-grant-updated'),
        Type.Literal('project-git-credential-token-minted'),
        Type.Literal('project-git-fork-protection-updated'),
        Type.Literal('project-git-lfs-toggled'),
        Type.Literal('project-git-pr-comments-toggled'),
        Type.Literal('project-git-repository-connected'),
        Type.Literal('project-git-repository-disconnected'),
        Type.Literal('project-git-repository-dispatch-events-toggled'),
        Type.Literal('project-git-require-verified-commits-toggled'),
        Type.Literal('project-ignored-build-step-updated'),
        Type.Literal('project-install-command-updated'),
        Type.Literal('project-member-added'),
        Type.Literal('project-member-invited'),
        Type.Literal('project-member-removed'),
        Type.Literal('project-member-removed-batch'),
        Type.Literal('project-member-updated'),
        Type.Literal('project-move-in-success'),
        Type.Literal('project-move-out-failed'),
        Type.Literal('project-move-out-started'),
        Type.Literal('project-move-out-success'),
        Type.Literal('project-name'),
        Type.Literal('project-node-version-updated'),
        Type.Literal('project-oidc-issuer-mode-updated'),
        Type.Literal('project-oidc-token-created'),
        Type.Literal('project-options-allowlist'),
        Type.Literal('project-output-directory-updated'),
        Type.Literal('project-passport-updated'),
        Type.Literal('project-password-protection'),
        Type.Literal('project-paused'),
        Type.Literal('project-perimeters-updated'),
        Type.Literal('project-preview-deployment-suffix'),
        Type.Literal('project-preview-environment-branch-tracking-updated'),
        Type.Literal('project-prioritize-production-builds-updated'),
        Type.Literal('project-program-enrollment-changed'),
        Type.Literal('project-protected-sourcemaps-updated'),
        Type.Literal('project-remove-vercel-request-headers-updated'),
        Type.Literal('project-rollback-description-updated'),
        Type.Literal('project-rolling-release-aborted'),
        Type.Literal('project-rolling-release-approved'),
        Type.Literal('project-rolling-release-completed'),
        Type.Literal('project-rolling-release-configured'),
        Type.Literal('project-rolling-release-continued'),
        Type.Literal('project-rolling-release-disabled'),
        Type.Literal('project-rolling-release-enabled'),
        Type.Literal('project-rolling-release-paused'),
        Type.Literal('project-rolling-release-started'),
        Type.Literal('project-rolling-release-timer'),
        Type.Literal('project-root-directory-updated'),
        Type.Literal('project-routes-version-promoted'),
        Type.Literal('project-routes-version-restored'),
        Type.Literal('project-sandbox-config-updated'),
        Type.Literal('project-sandbox-url-protection-updated'),
        Type.Literal('project-skew-protection-allowed-domains-updated'),
        Type.Literal('project-skew-protection-max-age-updated'),
        Type.Literal('project-skew-protection-threshold-updated'),
        Type.Literal('project-source-files-outside-root-directory-updated'),
        Type.Literal('project-speed-insights-disabled'),
        Type.Literal('project-speed-insights-enabled'),
        Type.Literal('project-speed-insights-free-data-started'),
        Type.Literal('project-sso-protection'),
        Type.Literal('project-static-ips-updated'),
        Type.Literal('project-transfer-request-accepted'),
        Type.Literal('project-transfer-request-canceled'),
        Type.Literal('project-transfer-request-created'),
        Type.Literal('project-transfer-request-rejected'),
        Type.Literal('project-transfer-request-rejected-by-destination'),
        Type.Literal('project-trusted-ips'),
        Type.Literal('project-trusted-sources'),
        Type.Literal('project-unpaused'),
        Type.Literal('project-web-analytics-disabled'),
        Type.Literal('project-web-analytics-enabled'),
        Type.Literal('protected-git-scope-added'),
        Type.Literal('protected-git-scope-removed'),
        Type.Literal('repository-ci-env-variable-create'),
        Type.Literal('repository-ci-env-variable-delete'),
        Type.Literal('repository-ci-env-variable-update'),
        Type.Literal('runtime-cache-purge-all'),
        Type.Literal('saml-connection-created'),
        Type.Literal('saml-connection-deleted'),
        Type.Literal('saml-idp-material-deleted'),
        Type.Literal('saml-idp-material-set'),
        Type.Literal('saml-idp-material-system-deleted'),
        Type.Literal('saml-idp-material-system-set'),
        Type.Literal('saml-login-provider-changed'),
        Type.Literal('sandbox-ai-gateway-credentials-configured'),
        Type.Literal('sandbox-alias-assigned'),
        Type.Literal('sandbox-alias-delete'),
        Type.Literal('sandbox-drive-created'),
        Type.Literal('sandbox-drive-deleted'),
        Type.Literal('sandbox-drive-snapshot-created'),
        Type.Literal('sandbox-drive-snapshot-deleted'),
        Type.Literal('sandbox-expiry-notification-lead-time-updated'),
        Type.Literal('sandbox-npm-credentials-configured'),
        Type.Literal('sandbox-processes-updated'),
        Type.Literal('sandbox-signed-commit-identity-configured'),
        Type.Literal('sandbox-snapshot-regions-updated'),
        Type.Literal('scale'),
        Type.Literal('scale-auto'),
        Type.Literal('schedule-created'),
        Type.Literal('schedule-deleted'),
        Type.Literal('schedule-disabled'),
        Type.Literal('schedule-enabled'),
        Type.Literal('schedule-invoked'),
        Type.Literal('schedule-updated'),
        Type.Literal('secondary-email-added'),
        Type.Literal('secondary-email-removed'),
        Type.Literal('secondary-email-verified'),
        Type.Literal('secret-add'),
        Type.Literal('secret-delete'),
        Type.Literal('secret-rename'),
        Type.Literal('security-list-created'),
        Type.Literal('security-list-deleted'),
        Type.Literal('security-list-updated'),
        Type.Literal('security-plus-updated'),
        Type.Literal('set-bio'),
        Type.Literal('set-name'),
        Type.Literal('set-profiles'),
        Type.Literal('set-scale'),
        Type.Literal('shared-env-variable-create'),
        Type.Literal('shared-env-variable-delete'),
        Type.Literal('shared-env-variable-read'),
        Type.Literal('shared-env-variable-repo-link'),
        Type.Literal('shared-env-variable-repo-unlink'),
        Type.Literal('shared-env-variable-update'),
        Type.Literal('show-ip-addresses'),
        Type.Literal('signup'),
        Type.Literal('signup-via-bitbucket'),
        Type.Literal('signup-via-github'),
        Type.Literal('signup-via-gitlab'),
        Type.Literal('speed-insights-settings-updated'),
        Type.Literal('spend-created'),
        Type.Literal('spend-deleted'),
        Type.Literal('spend-updated'),
        Type.Literal('sso-login'),
        Type.Literal('startup-terms-accepted'),
        Type.Literal('storage-accept-tos'),
        Type.Literal('storage-access-token-set'),
        Type.Literal('storage-accessed-data-browser'),
        Type.Literal('storage-connect-project'),
        Type.Literal('storage-create'),
        Type.Literal('storage-delete'),
        Type.Literal('storage-disconnect-project'),
        Type.Literal('storage-disconnect-projects'),
        Type.Literal('storage-inactive-store-deleted'),
        Type.Literal('storage-reset-credentials'),
        Type.Literal('storage-resource-repl-command'),
        Type.Literal('storage-set-locked'),
        Type.Literal('storage-transfer-in-success'),
        Type.Literal('storage-transfer-out-success'),
        Type.Literal('storage-transfer-request-created'),
        Type.Literal('storage-update'),
        Type.Literal('storage-update-project-connection'),
        Type.Literal('storage-upgrade-project-connection-to-oidc'),
        Type.Literal('storage-view-secret'),
        Type.Literal('strict-connectors'),
        Type.Literal('strict-deployment-protection-settings'),
        Type.Literal('strict-password-protection-settings'),
        Type.Literal('strict-shareable-links'),
        Type.Literal('subscription-created'),
        Type.Literal('subscription-product-added'),
        Type.Literal('subscription-product-removed'),
        Type.Literal('subscription-updated'),
        Type.Literal('support-session-created'),
        Type.Literal('team'),
        Type.Literal('team-agent-billing-migration-decision-changed'),
        Type.Literal('team-avatar-update'),
        Type.Literal('team-collaboration-settings-updated'),
        Type.Literal('team-data-cache-user-disabled-updated'),
        Type.Literal('team-default-build-machine-updated'),
        Type.Literal('team-default-passport-updated'),
        Type.Literal('team-delete'),
        Type.Literal('team-deployment-policy-updated'),
        Type.Literal('team-deployment-storage-high-retention-opt-in'),
        Type.Literal('team-deployment-storage-retention-opt-out'),
        Type.Literal('team-domain-verification-created'),
        Type.Literal('team-domain-verification-deleted'),
        Type.Literal('team-domain-verification-verified'),
        Type.Literal('team-email-domain-update'),
        Type.Literal('team-emu-updated'),
        Type.Literal('team-ended-trial'),
        Type.Literal('team-firewall-config-modified'),
        Type.Literal('team-firewall-config-promoted'),
        Type.Literal('team-git-repository-dispatch-events-toggled'),
        Type.Literal('team-git-require-verified-commits-toggled'),
        Type.Literal('team-invite-bulk-delete'),
        Type.Literal('team-invite-code-reset'),
        Type.Literal('team-invite-link-created'),
        Type.Literal('team-invite-link-deleted'),
        Type.Literal('team-ip-blocking-rules-created'),
        Type.Literal('team-ip-blocking-rules-removed'),
        Type.Literal('team-member-add'),
        Type.Literal('team-member-confirm-request'),
        Type.Literal('team-member-decline-request'),
        Type.Literal('team-member-delete'),
        Type.Literal('team-member-entitlement-added'),
        Type.Literal('team-member-entitlement-canceled'),
        Type.Literal('team-member-entitlement-reactivated'),
        Type.Literal('team-member-entitlement-removed'),
        Type.Literal('team-member-join'),
        Type.Literal('team-member-leave'),
        Type.Literal('team-member-request-access'),
        Type.Literal('team-member-role-update'),
        Type.Literal('team-member-sso-authorization-attempt'),
        Type.Literal('team-mfa-enforcement-updated'),
        Type.Literal('team-name-update'),
        Type.Literal('team-paid-invoice'),
        Type.Literal('team-program-enrollment-changed'),
        Type.Literal('team-remote-caching-purge'),
        Type.Literal('team-remote-caching-update'),
        Type.Literal('team-runtime-cache-updated'),
        Type.Literal('team-saml-enforced'),
        Type.Literal('team-saml-roles'),
        Type.Literal('team-slug-update'),
        Type.Literal('team-tokens-invalidated'),
        Type.Literal('tracing-configured'),
        Type.Literal('tracing-disabled'),
        Type.Literal('tracing-paused'),
        Type.Literal('tracing-resumed'),
        Type.Literal('unlink-login-connection'),
        Type.Literal('update-account-flow-dismissed'),
        Type.Literal('update-account-flow-triggered'),
        Type.Literal('user-auto-block-configured'),
        Type.Literal('user-blocked'),
        Type.Literal('user-delete'),
        Type.Literal('user-delete-requested'),
        Type.Literal('user-emu-account-archived'),
        Type.Literal('user-emu-account-deleted'),
        Type.Literal('user-emu-account-recovered'),
        Type.Literal('user-emu-account-update-opted-in'),
        Type.Literal('user-emu-account-update-opted-out'),
        Type.Literal('user-emu-recovery-email-sent'),
        Type.Literal('user-emu-recovery-initiated'),
        Type.Literal('user-emu-toggled'),
        Type.Literal('user-landing-page-updated'),
        Type.Literal('user-mfa-challenge-failed'),
        Type.Literal('user-mfa-challenge-initiated'),
        Type.Literal('user-mfa-challenge-verified'),
        Type.Literal('user-mfa-change-failed'),
        Type.Literal('user-mfa-configuration-updated'),
        Type.Literal('user-mfa-recovery-code-used'),
        Type.Literal('user-mfa-recovery-codes-regenerated'),
        Type.Literal('user-mfa-removed'),
        Type.Literal('user-mfa-setup-skipped'),
        Type.Literal('user-mfa-totp-verification-started'),
        Type.Literal('user-mfa-totp-verified'),
        Type.Literal('user-phone-removed'),
        Type.Literal('user-phone-updated'),
        Type.Literal('user-primary-email-updated'),
        Type.Literal('user-provider-email-claim-evaluated'),
        Type.Literal('user-sudo-mode-removed'),
        Type.Literal('user-token-created'),
        Type.Literal('user-token-deleted'),
        Type.Literal('user-tokens-deleted'),
        Type.Literal('user-unblocked'),
        Type.Literal('username'),
        Type.Literal('v0-chat-ai-usage'),
        Type.Literal('v0-chat-created'),
        Type.Literal('v0-chat-message-sent'),
        Type.Literal('v0-migration-payment-confirmed'),
        Type.Literal('v0-migration-subscription-completed'),
        Type.Literal('v0-shared-pool-credit-limit-default-updated'),
        Type.Literal('v0-shared-pool-credit-limit-updated'),
        Type.Literal('vcr-image-deleted'),
        Type.Literal('vcr-image-pushed'),
        Type.Literal('vcr-repository-created'),
        Type.Literal('vcr-repository-deleted'),
        Type.Literal('vcr-repository-permission-added'),
        Type.Literal('vcr-repository-permission-removed'),
        Type.Literal('vcr-repository-permissions-cleared'),
        Type.Literal('vcr-repository-visibility-changed'),
        Type.Literal('vercel-agent-elevated-permissions-approved'),
        Type.Literal('vercel-agent-elevated-permissions-requested'),
        Type.Literal('vercel-agent-security-finding-closed'),
        Type.Literal('vercel-agent-security-finding-created'),
        Type.Literal('vercel-agent-security-finding-dismissed'),
        Type.Literal('vercel-agent-security-finding-reopened'),
        Type.Literal('vercel-agent-security-finding-resolved'),
        Type.Literal('vercel-agent-security-review-policy-deleted'),
        Type.Literal('vercel-agent-security-review-policy-updated'),
        Type.Literal('vercel-agent-session-created'),
        Type.Literal('vercel-agent-team-trial-credits-applied'),
        Type.Literal('vercel-app-installation-request-dismissed'),
        Type.Literal('vercel-app-installation-requested'),
        Type.Literal('vercel-app-installation-updated'),
        Type.Literal('vercel-app-installed'),
        Type.Literal('vercel-app-tokens-revoked'),
        Type.Literal('vercel-app-uninstalled'),
        Type.Literal('vercel-ci-repository-github-runners-updated'),
        Type.Literal('vercel-ci-repository-settings-updated'),
        Type.Literal('vercel-ci-run-approved'),
        Type.Literal('vercel-ci-task-analysis-created'),
        Type.Literal('vercel-toolbar'),
        Type.Literal('vpc-peering-connection-accepted'),
        Type.Literal('vpc-peering-connection-deleted'),
        Type.Literal('vpc-peering-connection-rejected'),
        Type.Literal('vpc-peering-connection-updated'),
        Type.Literal('vulnerability-banner-dismissed'),
        Type.Literal('web-analytics-summary-subscription-updated'),
        Type.Literal('web-analytics-tier-updated'),
        Type.Literal('webhook-created'),
        Type.Literal('webhook-deleted'),
        Type.Literal('webhook-updated'),
        Type.Literal('workflow-deployment-key-accessed'),
        Type.Literal('xaa-updated'),
      ],
      { description: 'The name of the event type.', examples: ['deployment-created'] },
    ),
    replacedBy: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('access-group-created'),
            Type.Literal('access-group-deleted'),
            Type.Literal('access-group-project-updated'),
            Type.Literal('access-group-updated'),
            Type.Literal('access-group-user-added'),
            Type.Literal('access-group-user-removed'),
            Type.Literal('admin-agentic-provisioning-account-unlinked'),
            Type.Literal('admin-observability-disabled'),
            Type.Literal('admin-plan-updated'),
            Type.Literal('admin-preview-deployment-suffix-clear'),
            Type.Literal('admin-project-transfer-request-canceled'),
            Type.Literal('admin-saml-idp-material-deleted'),
            Type.Literal('admin-saml-idp-material-set'),
            Type.Literal('admin-saml-sp-signing-key-created'),
            Type.Literal('admin-saml-sp-signing-key-updated'),
            Type.Literal('admin-secondary-email-added'),
            Type.Literal('admin-secondary-email-removed'),
            Type.Literal('admin-team-name-update'),
            Type.Literal('admin-team-slug-update'),
            Type.Literal('admin-user-delete'),
            Type.Literal('admin-user-primary-email-updated'),
            Type.Literal('admin-username-updated'),
            Type.Literal('agentic-provisioning-account-blocked'),
            Type.Literal('agentic-provisioning-account-linked'),
            Type.Literal('agentic-provisioning-account-relinked'),
            Type.Literal('agentic-provisioning-account-unlinked'),
            Type.Literal('agentic-provisioning-credentials-rotated'),
            Type.Literal('agentic-provisioning-plan-changed'),
            Type.Literal('agentic-provisioning-team-created'),
            Type.Literal('ai-agent-usage-billing'),
            Type.Literal('ai-agent-usage-billing-consent'),
            Type.Literal('ai-alert-investigation'),
            Type.Literal('ai-code-review'),
            Type.Literal('ai-gateway-access-policy-created'),
            Type.Literal('ai-gateway-access-policy-deleted'),
            Type.Literal('ai-gateway-access-policy-member-added'),
            Type.Literal('ai-gateway-access-policy-member-removed'),
            Type.Literal('ai-gateway-access-policy-updated'),
            Type.Literal('ai-gateway-api-key-created'),
            Type.Literal('ai-gateway-api-key-deleted'),
            Type.Literal('ai-gateway-api-key-quota-updated'),
            Type.Literal('ai-gateway-auto-reload-updated'),
            Type.Literal('ai-gateway-budget-default-updated'),
            Type.Literal('ai-gateway-byok-credential-created'),
            Type.Literal('ai-gateway-byok-credential-deleted'),
            Type.Literal('ai-gateway-byok-credential-updated'),
            Type.Literal('ai-gateway-byok-model-mappings-updated'),
            Type.Literal('ai-gateway-credits-purchased'),
            Type.Literal('ai-gateway-guardrails-updated'),
            Type.Literal('ai-gateway-headquarters-updated'),
            Type.Literal('ai-gateway-hipaa-compliance-toggled'),
            Type.Literal('ai-gateway-inference-hooks-endpoint-updated'),
            Type.Literal('ai-gateway-inference-hooks-headers-cleared'),
            Type.Literal('ai-gateway-inference-hooks-headers-updated'),
            Type.Literal('ai-gateway-inference-hooks-previous-signing-secret-retired'),
            Type.Literal('ai-gateway-inference-hooks-removed'),
            Type.Literal('ai-gateway-inference-hooks-settings-updated'),
            Type.Literal('ai-gateway-inference-hooks-signing-secret-created'),
            Type.Literal('ai-gateway-inference-hooks-signing-secret-rotated'),
            Type.Literal('ai-gateway-inference-hooks-toggled'),
            Type.Literal('ai-gateway-inference-regions-updated'),
            Type.Literal('ai-gateway-member-budget-changes'),
            Type.Literal('ai-gateway-model-allowlist-models-updated'),
            Type.Literal('ai-gateway-model-allowlist-toggled'),
            Type.Literal('ai-gateway-model-catalog-alert-settings-updated'),
            Type.Literal('ai-gateway-private-model-created'),
            Type.Literal('ai-gateway-private-model-deleted'),
            Type.Literal('ai-gateway-private-model-updated'),
            Type.Literal('ai-gateway-private-provider-created'),
            Type.Literal('ai-gateway-private-provider-deleted'),
            Type.Literal('ai-gateway-private-provider-updated'),
            Type.Literal('ai-gateway-prompt-training-opt-out-toggled'),
            Type.Literal('ai-gateway-provider-allowlist-providers-updated'),
            Type.Literal('ai-gateway-provider-allowlist-toggled'),
            Type.Literal('ai-gateway-rule-created'),
            Type.Literal('ai-gateway-rule-deleted'),
            Type.Literal('ai-gateway-rule-updated'),
            Type.Literal('ai-gateway-scope-budget-updated'),
            Type.Literal('ai-gateway-system-credential-fallback-opt-out-toggled'),
            Type.Literal('ai-gateway-transcripts-default-disabled'),
            Type.Literal('ai-gateway-transcripts-default-enabled'),
            Type.Literal('ai-gateway-transcripts-disabled'),
            Type.Literal('ai-gateway-transcripts-enabled'),
            Type.Literal('ai-gateway-transcripts-retention-updated'),
            Type.Literal('ai-gateway-virtual-model-config-archived'),
            Type.Literal('ai-gateway-virtual-model-config-created'),
            Type.Literal('ai-gateway-virtual-model-config-deleted'),
            Type.Literal('ai-gateway-virtual-model-config-restored'),
            Type.Literal('ai-gateway-virtual-model-config-updated'),
            Type.Literal('ai-gateway-zero-data-retention-toggled'),
            Type.Literal('ai-omniagent'),
            Type.Literal('ai-security-review'),
            Type.Literal('ai-verification'),
            Type.Literal('alert-group-detected'),
            Type.Literal('alert-group-investigation-completed'),
            Type.Literal('alert-group-published'),
            Type.Literal('alert-investigation-project-allowlist-updated'),
            Type.Literal('alert-resolved'),
            Type.Literal('alert-rule-created'),
            Type.Literal('alert-rule-deleted'),
            Type.Literal('alert-rule-updated'),
            Type.Literal('alias'),
            Type.Literal('alias-chown'),
            Type.Literal('alias-delete'),
            Type.Literal('alias-invite-created'),
            Type.Literal('alias-invite-joined'),
            Type.Literal('alias-invite-revoked'),
            Type.Literal('alias-protection-bypass-created'),
            Type.Literal('alias-protection-bypass-exception'),
            Type.Literal('alias-protection-bypass-regenerated'),
            Type.Literal('alias-protection-bypass-revoked'),
            Type.Literal('alias-system'),
            Type.Literal('alias-user-scoped-access-denied'),
            Type.Literal('alias-user-scoped-access-granted'),
            Type.Literal('alias-user-scoped-access-requested'),
            Type.Literal('alias-user-scoped-access-revoked'),
            Type.Literal('aliases-assigned'),
            Type.Literal('attack-mode-disabled'),
            Type.Literal('attack-mode-enabled'),
            Type.Literal('audit-log-export-downloaded'),
            Type.Literal('audit-log-export-requested'),
            Type.Literal('authorization-session-created'),
            Type.Literal('authorization-session-revoked'),
            Type.Literal('authorize-git-deployment'),
            Type.Literal('auto-expose-system-envs'),
            Type.Literal('avatar'),
            Type.Literal('billing-settings-updated'),
            Type.Literal('bulk-redirects-settings-updated'),
            Type.Literal('bulk-redirects-version-promoted'),
            Type.Literal('bulk-redirects-version-restored'),
            Type.Literal('cert'),
            Type.Literal('cert-autorenew'),
            Type.Literal('cert-chown'),
            Type.Literal('cert-clone'),
            Type.Literal('cert-delete'),
            Type.Literal('cert-renew'),
            Type.Literal('cert-replace'),
            Type.Literal('cert-system-create'),
            Type.Literal('code-owners-assume-owners'),
            Type.Literal('code-owners-config-updated'),
            Type.Literal('compliance-document-downloaded'),
            Type.Literal('compliance-document-previewed'),
            Type.Literal('compliance-documents-bulk-downloaded'),
            Type.Literal('concurrent-builds-update'),
            Type.Literal('connect-approve-connector-request'),
            Type.Literal('connect-attach-project'),
            Type.Literal('connect-bitbucket'),
            Type.Literal('connect-bitbucket-app'),
            Type.Literal('connect-branding-updated'),
            Type.Literal('connect-cancel-mcp-event-subscription'),
            Type.Literal('connect-configuration-created'),
            Type.Literal('connect-configuration-deleted'),
            Type.Literal('connect-configuration-link-updated'),
            Type.Literal('connect-configuration-linked'),
            Type.Literal('connect-configuration-unlinked'),
            Type.Literal('connect-configuration-updated'),
            Type.Literal('connect-create-connector'),
            Type.Literal('connect-create-mcp-event-subscription'),
            Type.Literal('connect-delete-connector'),
            Type.Literal('connect-delete-connector-request'),
            Type.Literal('connect-delete-installation'),
            Type.Literal('connect-detach-project'),
            Type.Literal('connect-github'),
            Type.Literal('connect-github-custom-host'),
            Type.Literal('connect-github-limited'),
            Type.Literal('connect-gitlab'),
            Type.Literal('connect-gitlab-app'),
            Type.Literal('connect-import-tokens'),
            Type.Literal('connect-provision-connector-request'),
            Type.Literal('connect-reject-connector-request'),
            Type.Literal('connect-revoke-all-tokens'),
            Type.Literal('connect-submit-connector-request'),
            Type.Literal('connect-update-connector'),
            Type.Literal('connect-update-connector-request'),
            Type.Literal('connect-update-trigger-destinations'),
            Type.Literal('connect-upsert-installation'),
            Type.Literal('connect-withdraw-connector-request'),
            Type.Literal('custom-alert-created'),
            Type.Literal('custom-alert-deleted'),
            Type.Literal('custom-alert-updated'),
            Type.Literal('custom-environments-settings-updated'),
            Type.Literal('custom-metric-metadata-deleted'),
            Type.Literal('custom-metric-metadata-updated'),
            Type.Literal('custom-suffix-clear'),
            Type.Literal('custom-suffix-disable'),
            Type.Literal('custom-suffix-enable'),
            Type.Literal('custom-suffix-pending'),
            Type.Literal('custom-suffix-ready'),
            Type.Literal('default-password-protection'),
            Type.Literal('default-sso-protection'),
            Type.Literal('deploy-hook-created'),
            Type.Literal('deploy-hook-deduped'),
            Type.Literal('deploy-hook-deleted'),
            Type.Literal('deploy-hook-processed'),
            Type.Literal('deployment'),
            Type.Literal('deployment-check-created'),
            Type.Literal('deployment-check-deleted'),
            Type.Literal('deployment-check-updated'),
            Type.Literal('deployment-chown'),
            Type.Literal('deployment-creation-blocked'),
            Type.Literal('deployment-delete'),
            Type.Literal('deployment-policy-blocked'),
            Type.Literal('deployment-protection-access-requests'),
            Type.Literal('deployment-undeleted'),
            Type.Literal('disabled-integration-installation-removed'),
            Type.Literal('disconnect-bitbucket-app'),
            Type.Literal('disconnect-github'),
            Type.Literal('disconnect-github-custom-host'),
            Type.Literal('disconnect-github-limited'),
            Type.Literal('disconnect-gitlab-app'),
            Type.Literal('dns-add'),
            Type.Literal('dns-delete'),
            Type.Literal('dns-record-internal'),
            Type.Literal('dns-update'),
            Type.Literal('dns-zonefile-import'),
            Type.Literal('domain'),
            Type.Literal('domain-buy'),
            Type.Literal('domain-cdn'),
            Type.Literal('domain-chown'),
            Type.Literal('domain-custom-ns-change'),
            Type.Literal('domain-delegated'),
            Type.Literal('domain-delete'),
            Type.Literal('domain-ech-change'),
            Type.Literal('domain-move-in'),
            Type.Literal('domain-move-out'),
            Type.Literal('domain-move-out-request-sent'),
            Type.Literal('domain-renew-change'),
            Type.Literal('domain-service-type-updated'),
            Type.Literal('domain-transfer-in'),
            Type.Literal('domain-transfer-in-canceled'),
            Type.Literal('domain-transfer-in-completed'),
            Type.Literal('domain-zone-change'),
            Type.Literal('domain-zone-change-internal'),
            Type.Literal('drain-created'),
            Type.Literal('drain-deleted'),
            Type.Literal('drain-disabled'),
            Type.Literal('drain-enabled'),
            Type.Literal('drain-updated'),
            Type.Literal('drive-created'),
            Type.Literal('drive-deleted'),
            Type.Literal('drive-snapshot-created'),
            Type.Literal('drive-snapshot-deleted'),
            Type.Literal('edge-cache-dangerously-delete-by-src-images'),
            Type.Literal('edge-cache-dangerously-delete-by-tags'),
            Type.Literal('edge-cache-dangerously-delete-immutable-static'),
            Type.Literal('edge-cache-invalidate-by-src-images'),
            Type.Literal('edge-cache-invalidate-by-tags'),
            Type.Literal('edge-cache-purge-all'),
            Type.Literal('edge-cache-rollback-purge'),
            Type.Literal('edge-config-backup-restored'),
            Type.Literal('edge-config-created'),
            Type.Literal('edge-config-deleted'),
            Type.Literal('edge-config-items-updated'),
            Type.Literal('edge-config-schema-deleted'),
            Type.Literal('edge-config-schema-updated'),
            Type.Literal('edge-config-token-created'),
            Type.Literal('edge-config-token-deleted'),
            Type.Literal('edge-config-transfer-in'),
            Type.Literal('edge-config-transfer-out'),
            Type.Literal('edge-config-updated'),
            Type.Literal('email'),
            Type.Literal('email-notification-rule-removed'),
            Type.Literal('email-notification-rule-updated'),
            Type.Literal('emu-member-removed-unverified-domain'),
            Type.Literal('enforce-disjunctive-production-secrets'),
            Type.Literal('enforce-sensitive-environment-variables'),
            Type.Literal('env-variable-add'),
            Type.Literal('env-variable-delete'),
            Type.Literal('env-variable-edit'),
            Type.Literal('env-variable-masked'),
            Type.Literal('env-variable-read'),
            Type.Literal('env-variable-read:cli:dev'),
            Type.Literal('env-variable-read:cli:env:add'),
            Type.Literal('env-variable-read:cli:env:ls'),
            Type.Literal('env-variable-read:cli:env:pull'),
            Type.Literal('env-variable-read:cli:env:rm'),
            Type.Literal('env-variable-read:cli:pull'),
            Type.Literal('env-variable-read:unknown-source'),
            Type.Literal('env-variable-read:v0:env:pull'),
            Type.Literal('env-variable-rotated'),
            Type.Literal('experiment-created'),
            Type.Literal('experiment-deleted'),
            Type.Literal('experiment-transitioned'),
            Type.Literal('experiment-updated'),
            Type.Literal('firewall-bypass-created'),
            Type.Literal('firewall-bypass-deleted'),
            Type.Literal('firewall-conditional-bypass-created'),
            Type.Literal('firewall-conditional-bypass-deleted'),
            Type.Literal('firewall-conditional-bypass-updated'),
            Type.Literal('firewall-config-modified'),
            Type.Literal('firewall-config-promoted'),
            Type.Literal('firewall-config-removed'),
            Type.Literal('firewall-managed-rulegroup-updated'),
            Type.Literal('firewall-managed-ruleset-updated'),
            Type.Literal('flag'),
            Type.Literal('flag-archived'),
            Type.Literal('flag-created'),
            Type.Literal('flag-deleted'),
            Type.Literal('flag-unarchived'),
            Type.Literal('flag-updated'),
            Type.Literal('flags-connection-created'),
            Type.Literal('flags-connection-deleted'),
            Type.Literal('flags-explorer-subscription'),
            Type.Literal('flags-layer-created'),
            Type.Literal('flags-layer-deleted'),
            Type.Literal('flags-layer-updated'),
            Type.Literal('flags-overrides-signed'),
            Type.Literal('flags-sdk-key'),
            Type.Literal('flags-sdk-key-added'),
            Type.Literal('flags-sdk-key-deleted'),
            Type.Literal('flags-sdk-key-read'),
            Type.Literal('flags-segment'),
            Type.Literal('flags-settings'),
            Type.Literal('flags-transferred'),
            Type.Literal('flat-rate-cdn-auto-upgrade-consent'),
            Type.Literal('flat-rate-cdn-migration-opt-out'),
            Type.Literal('git-integration-repo-push'),
            Type.Literal('git_account_integration_link_added'),
            Type.Literal('global-config-backup-restored'),
            Type.Literal('global-config-created'),
            Type.Literal('global-config-deleted'),
            Type.Literal('global-config-items-updated'),
            Type.Literal('global-config-schema-deleted'),
            Type.Literal('global-config-schema-updated'),
            Type.Literal('global-config-token-created'),
            Type.Literal('global-config-token-deleted'),
            Type.Literal('global-config-transfer-in'),
            Type.Literal('global-config-transfer-out'),
            Type.Literal('global-config-updated'),
            Type.Literal('instant-rollback-created'),
            Type.Literal('integration-access-token-settings-updated'),
            Type.Literal('integration-configuration-credential-revoked'),
            Type.Literal('integration-configuration-credential-rotated'),
            Type.Literal('integration-configuration-owner-changed'),
            Type.Literal('integration-configuration-scope-change-confirmed'),
            Type.Literal('integration-configuration-transfer-in-success'),
            Type.Literal('integration-configuration-transfer-out-success'),
            Type.Literal('integration-configurations-disabled'),
            Type.Literal('integration-installation-billing-plan-updated'),
            Type.Literal('integration-installation-completed'),
            Type.Literal('integration-installation-permission-updated'),
            Type.Literal('integration-installation-removed'),
            Type.Literal('integration-previous-secret-revoked'),
            Type.Literal('integration-resource-redis-command-executed'),
            Type.Literal('integration-resource-sql-query-executed'),
            Type.Literal('integration-scope-changed'),
            Type.Literal('integration-secret-rotated'),
            Type.Literal('invoice-modified'),
            Type.Literal('invoice-refunded'),
            Type.Literal('kms-issuer-created'),
            Type.Literal('kms-issuer-deleted'),
            Type.Literal('kms-issuer-key-activated'),
            Type.Literal('kms-issuer-key-created'),
            Type.Literal('kms-issuer-key-revoked'),
            Type.Literal('kms-issuer-key-rotated'),
            Type.Literal('kms-issuer-policy-created'),
            Type.Literal('kms-issuer-policy-deleted'),
            Type.Literal('kms-issuer-policy-updated'),
            Type.Literal('kms-issuer-updated'),
            Type.Literal('log-drain-created'),
            Type.Literal('log-drain-deleted'),
            Type.Literal('log-drain-disabled'),
            Type.Literal('log-drain-enabled'),
            Type.Literal('login'),
            Type.Literal('login-connection-linked'),
            Type.Literal('login-connection-unlinked'),
            Type.Literal('manual-deployment-promotion-created'),
            Type.Literal('marketplace-auto-card-collection-updated'),
            Type.Literal('marketplace-billing-collection-updated'),
            Type.Literal('marketplace-flex-commit-opt-in'),
            Type.Literal('marketplace-integration-allowlist-updated'),
            Type.Literal('messageboard-channel-created'),
            Type.Literal('messageboard-channel-updated'),
            Type.Literal('messageboard-created'),
            Type.Literal('messageboard-grant-created'),
            Type.Literal('messageboard-grant-revoked'),
            Type.Literal('messageboard-grant-updated'),
            Type.Literal('messageboard-private-channel-created'),
            Type.Literal('messageboard-private-channel-updated'),
            Type.Literal('messageboard-private-created'),
            Type.Literal('messageboard-private-grant-created'),
            Type.Literal('messageboard-private-grant-revoked'),
            Type.Literal('messageboard-private-grant-updated'),
            Type.Literal('messageboard-private-project-granted'),
            Type.Literal('messageboard-private-project-revoked'),
            Type.Literal('messageboard-project-channel-created'),
            Type.Literal('messageboard-project-created'),
            Type.Literal('messageboard-project-granted'),
            Type.Literal('messageboard-project-private-channel-created'),
            Type.Literal('messageboard-project-revoked'),
            Type.Literal('messageboard-schema-registered'),
            Type.Literal('messageboard-visibility-updated'),
            Type.Literal('microfrontend-group-added'),
            Type.Literal('microfrontend-group-deleted'),
            Type.Literal('microfrontend-group-updated'),
            Type.Literal('microfrontend-project-added-to-group'),
            Type.Literal('microfrontend-project-removed-from-group'),
            Type.Literal('microfrontend-project-updated'),
            Type.Literal('monitoring-alert-updated'),
            Type.Literal('monitoring-disabled'),
            Type.Literal('monitoring-enabled'),
            Type.Literal('oauth-app-connection-created'),
            Type.Literal('oauth-app-connection-removed'),
            Type.Literal('oauth-app-connection-updated'),
            Type.Literal('oauth-app-created'),
            Type.Literal('oauth-app-deleted'),
            Type.Literal('oauth-app-secret-deleted'),
            Type.Literal('oauth-app-secret-generated'),
            Type.Literal('oauth-app-token-created'),
            Type.Literal('oauth-app-updated'),
            Type.Literal('observability-disabled'),
            Type.Literal('observability-enabled'),
            Type.Literal('observability-plus-project-disabled'),
            Type.Literal('observability-plus-project-enabled'),
            Type.Literal('oidc-policy-created'),
            Type.Literal('oidc-policy-deleted'),
            Type.Literal('oidc-policy-updated'),
            Type.Literal('oidc-policy-used-to-obtain-app-token'),
            Type.Literal('organization-admin-grant'),
            Type.Literal('organization-admin-invite-revoked'),
            Type.Literal('organization-admin-removed'),
            Type.Literal('organization-avatar-update'),
            Type.Literal('organization-create'),
            Type.Literal('organization-delete'),
            Type.Literal('organization-domain-verification-created'),
            Type.Literal('organization-domain-verification-deleted'),
            Type.Literal('organization-domain-verification-verified'),
            Type.Literal('organization-dsync-delete'),
            Type.Literal('organization-dsync-group-delete'),
            Type.Literal('organization-dsync-group-upsert'),
            Type.Literal('organization-dsync-sync-start'),
            Type.Literal('organization-emu-domains-merged'),
            Type.Literal('organization-emu-team-updated'),
            Type.Literal('organization-emu-updated'),
            Type.Literal('organization-name-update'),
            Type.Literal('organization-slug-update'),
            Type.Literal('organization-sso-adopted'),
            Type.Literal('organization-sso-deleted'),
            Type.Literal('organization-sso-enforced'),
            Type.Literal('organization-sso-new-teams-update'),
            Type.Literal('organization-team-add'),
            Type.Literal('organization-team-create'),
            Type.Literal('organization-team-delete'),
            Type.Literal('organization-team-dsync-update'),
            Type.Literal('organization-team-sso-update'),
            Type.Literal('organization-update-account-flow-dismissed'),
            Type.Literal('organization-update-account-flow-triggered'),
            Type.Literal('owner-blocked'),
            Type.Literal('owner-soft-blocked'),
            Type.Literal('owner-soft-unblocked'),
            Type.Literal('owner-unblocked'),
            Type.Literal('page-integrity-config-updated'),
            Type.Literal('page-integrity-header-approved'),
            Type.Literal('page-integrity-header-rejected'),
            Type.Literal('page-integrity-inventory-cleared'),
            Type.Literal('page-integrity-resource-approved'),
            Type.Literal('page-integrity-resource-deleted'),
            Type.Literal('page-integrity-resource-rejected'),
            Type.Literal('page-integrity-script-approval-rule-created'),
            Type.Literal('page-integrity-script-approval-rule-deleted'),
            Type.Literal('passkey-created'),
            Type.Literal('passkey-deleted'),
            Type.Literal('passkey-updated'),
            Type.Literal('passport-access-granted'),
            Type.Literal('password-protection-disabled'),
            Type.Literal('password-protection-enabled'),
            Type.Literal('payment-method-added'),
            Type.Literal('payment-method-default-updated'),
            Type.Literal('payment-method-removed'),
            Type.Literal('perimeter-created'),
            Type.Literal('perimeter-deleted'),
            Type.Literal('perimeter-renamed'),
            Type.Literal('perimeter-rolled-back'),
            Type.Literal('perimeter-updated'),
            Type.Literal('plan'),
            Type.Literal('preview-deployment-suffix-disabled'),
            Type.Literal('preview-deployment-suffix-enabled'),
            Type.Literal('preview-deployment-suffix-update'),
            Type.Literal('privatelink-endpoint-created'),
            Type.Literal('privatelink-endpoint-deleted'),
            Type.Literal('privatelink-endpoint-updated'),
            Type.Literal('production-branch-updated'),
            Type.Literal('project-add-alias'),
            Type.Literal('project-add-redirect'),
            Type.Literal('project-affected-projects-deployments-updated'),
            Type.Literal('project-alias-configured-change'),
            Type.Literal('project-analytics-disabled'),
            Type.Literal('project-analytics-enabled'),
            Type.Literal('project-auto-assign-custom-production-domains-updated'),
            Type.Literal('project-automation-bypass'),
            Type.Literal('project-avatar-dark-mode-update'),
            Type.Literal('project-avatar-update'),
            Type.Literal('project-build-command-updated'),
            Type.Literal('project-build-logs-and-source-protection-updated'),
            Type.Literal('project-build-machine-updated'),
            Type.Literal('project-card-widget-preference-updated'),
            Type.Literal('project-client-cert-delete'),
            Type.Literal('project-client-cert-upload'),
            Type.Literal('project-connect-configurations'),
            Type.Literal('project-consolidated-git-commit-status-updated'),
            Type.Literal('project-created'),
            Type.Literal('project-cron-jobs-toggled'),
            Type.Literal('project-custom-environment-created'),
            Type.Literal('project-custom-environment-deleted'),
            Type.Literal('project-custom-environment-schedules-default-updated'),
            Type.Literal('project-custom-environment-updated'),
            Type.Literal('project-customer-success-code-visibility-updated'),
            Type.Literal('project-delete'),
            Type.Literal('project-deployment-policy-updated'),
            Type.Literal('project-deployment-retention-updated'),
            Type.Literal('project-directory-listing'),
            Type.Literal('project-domain-deleted'),
            Type.Literal('project-domain-moved'),
            Type.Literal('project-domain-unverified'),
            Type.Literal('project-domain-updated'),
            Type.Literal('project-domain-verified'),
            Type.Literal('project-elastic-concurrency-updated'),
            Type.Literal('project-expiration-locked'),
            Type.Literal('project-expiration-reached'),
            Type.Literal('project-expiration-removed'),
            Type.Literal('project-expiration-scheduled'),
            Type.Literal('project-expiration-unlocked'),
            Type.Literal('project-external-rewrite-caching-updated'),
            Type.Literal('project-framework-updated'),
            Type.Literal('project-function-cpu-memory'),
            Type.Literal('project-function-failover'),
            Type.Literal('project-function-max-duration'),
            Type.Literal('project-function-regions'),
            Type.Literal('project-functions-beta-updated'),
            Type.Literal('project-functions-fluid-disabled'),
            Type.Literal('project-functions-fluid-enabled'),
            Type.Literal('project-git-commit-comments-toggled'),
            Type.Literal('project-git-commit-status-toggled'),
            Type.Literal('project-git-create-deployments-toggled'),
            Type.Literal('project-git-credential-attestation-created'),
            Type.Literal('project-git-credential-attestation-deleted'),
            Type.Literal('project-git-credential-bound-created'),
            Type.Literal('project-git-credential-bound-deleted'),
            Type.Literal('project-git-credential-bound-updated'),
            Type.Literal('project-git-credential-grant-attestation-revoked'),
            Type.Literal('project-git-credential-grant-attested'),
            Type.Literal('project-git-credential-grant-created'),
            Type.Literal('project-git-credential-grant-deleted'),
            Type.Literal('project-git-credential-grant-updated'),
            Type.Literal('project-git-credential-token-minted'),
            Type.Literal('project-git-fork-protection-updated'),
            Type.Literal('project-git-lfs-toggled'),
            Type.Literal('project-git-pr-comments-toggled'),
            Type.Literal('project-git-repository-connected'),
            Type.Literal('project-git-repository-disconnected'),
            Type.Literal('project-git-repository-dispatch-events-toggled'),
            Type.Literal('project-git-require-verified-commits-toggled'),
            Type.Literal('project-ignored-build-step-updated'),
            Type.Literal('project-install-command-updated'),
            Type.Literal('project-member-added'),
            Type.Literal('project-member-invited'),
            Type.Literal('project-member-removed'),
            Type.Literal('project-member-removed-batch'),
            Type.Literal('project-member-updated'),
            Type.Literal('project-move-in-success'),
            Type.Literal('project-move-out-failed'),
            Type.Literal('project-move-out-started'),
            Type.Literal('project-move-out-success'),
            Type.Literal('project-name'),
            Type.Literal('project-node-version-updated'),
            Type.Literal('project-oidc-issuer-mode-updated'),
            Type.Literal('project-oidc-token-created'),
            Type.Literal('project-options-allowlist'),
            Type.Literal('project-output-directory-updated'),
            Type.Literal('project-passport-updated'),
            Type.Literal('project-password-protection'),
            Type.Literal('project-paused'),
            Type.Literal('project-perimeters-updated'),
            Type.Literal('project-preview-deployment-suffix'),
            Type.Literal('project-preview-environment-branch-tracking-updated'),
            Type.Literal('project-prioritize-production-builds-updated'),
            Type.Literal('project-program-enrollment-changed'),
            Type.Literal('project-protected-sourcemaps-updated'),
            Type.Literal('project-remove-vercel-request-headers-updated'),
            Type.Literal('project-rollback-description-updated'),
            Type.Literal('project-rolling-release-aborted'),
            Type.Literal('project-rolling-release-approved'),
            Type.Literal('project-rolling-release-completed'),
            Type.Literal('project-rolling-release-configured'),
            Type.Literal('project-rolling-release-continued'),
            Type.Literal('project-rolling-release-disabled'),
            Type.Literal('project-rolling-release-enabled'),
            Type.Literal('project-rolling-release-paused'),
            Type.Literal('project-rolling-release-started'),
            Type.Literal('project-rolling-release-timer'),
            Type.Literal('project-root-directory-updated'),
            Type.Literal('project-routes-version-promoted'),
            Type.Literal('project-routes-version-restored'),
            Type.Literal('project-sandbox-config-updated'),
            Type.Literal('project-sandbox-url-protection-updated'),
            Type.Literal('project-skew-protection-allowed-domains-updated'),
            Type.Literal('project-skew-protection-max-age-updated'),
            Type.Literal('project-skew-protection-threshold-updated'),
            Type.Literal('project-source-files-outside-root-directory-updated'),
            Type.Literal('project-speed-insights-disabled'),
            Type.Literal('project-speed-insights-enabled'),
            Type.Literal('project-speed-insights-free-data-started'),
            Type.Literal('project-sso-protection'),
            Type.Literal('project-static-ips-updated'),
            Type.Literal('project-transfer-request-accepted'),
            Type.Literal('project-transfer-request-canceled'),
            Type.Literal('project-transfer-request-created'),
            Type.Literal('project-transfer-request-rejected'),
            Type.Literal('project-transfer-request-rejected-by-destination'),
            Type.Literal('project-trusted-ips'),
            Type.Literal('project-trusted-sources'),
            Type.Literal('project-unpaused'),
            Type.Literal('project-web-analytics-disabled'),
            Type.Literal('project-web-analytics-enabled'),
            Type.Literal('protected-git-scope-added'),
            Type.Literal('protected-git-scope-removed'),
            Type.Literal('repository-ci-env-variable-create'),
            Type.Literal('repository-ci-env-variable-delete'),
            Type.Literal('repository-ci-env-variable-update'),
            Type.Literal('runtime-cache-purge-all'),
            Type.Literal('saml-connection-created'),
            Type.Literal('saml-connection-deleted'),
            Type.Literal('saml-idp-material-deleted'),
            Type.Literal('saml-idp-material-set'),
            Type.Literal('saml-idp-material-system-deleted'),
            Type.Literal('saml-idp-material-system-set'),
            Type.Literal('saml-login-provider-changed'),
            Type.Literal('sandbox-ai-gateway-credentials-configured'),
            Type.Literal('sandbox-alias-assigned'),
            Type.Literal('sandbox-alias-delete'),
            Type.Literal('sandbox-drive-created'),
            Type.Literal('sandbox-drive-deleted'),
            Type.Literal('sandbox-drive-snapshot-created'),
            Type.Literal('sandbox-drive-snapshot-deleted'),
            Type.Literal('sandbox-expiry-notification-lead-time-updated'),
            Type.Literal('sandbox-npm-credentials-configured'),
            Type.Literal('sandbox-processes-updated'),
            Type.Literal('sandbox-signed-commit-identity-configured'),
            Type.Literal('sandbox-snapshot-regions-updated'),
            Type.Literal('scale'),
            Type.Literal('scale-auto'),
            Type.Literal('schedule-created'),
            Type.Literal('schedule-deleted'),
            Type.Literal('schedule-disabled'),
            Type.Literal('schedule-enabled'),
            Type.Literal('schedule-invoked'),
            Type.Literal('schedule-updated'),
            Type.Literal('secondary-email-added'),
            Type.Literal('secondary-email-removed'),
            Type.Literal('secondary-email-verified'),
            Type.Literal('secret-add'),
            Type.Literal('secret-delete'),
            Type.Literal('secret-rename'),
            Type.Literal('security-list-created'),
            Type.Literal('security-list-deleted'),
            Type.Literal('security-list-updated'),
            Type.Literal('security-plus-updated'),
            Type.Literal('set-bio'),
            Type.Literal('set-name'),
            Type.Literal('set-profiles'),
            Type.Literal('set-scale'),
            Type.Literal('shared-env-variable-create'),
            Type.Literal('shared-env-variable-delete'),
            Type.Literal('shared-env-variable-read'),
            Type.Literal('shared-env-variable-repo-link'),
            Type.Literal('shared-env-variable-repo-unlink'),
            Type.Literal('shared-env-variable-update'),
            Type.Literal('show-ip-addresses'),
            Type.Literal('signup'),
            Type.Literal('signup-via-bitbucket'),
            Type.Literal('signup-via-github'),
            Type.Literal('signup-via-gitlab'),
            Type.Literal('speed-insights-settings-updated'),
            Type.Literal('spend-created'),
            Type.Literal('spend-deleted'),
            Type.Literal('spend-updated'),
            Type.Literal('sso-login'),
            Type.Literal('startup-terms-accepted'),
            Type.Literal('storage-accept-tos'),
            Type.Literal('storage-access-token-set'),
            Type.Literal('storage-accessed-data-browser'),
            Type.Literal('storage-connect-project'),
            Type.Literal('storage-create'),
            Type.Literal('storage-delete'),
            Type.Literal('storage-disconnect-project'),
            Type.Literal('storage-disconnect-projects'),
            Type.Literal('storage-inactive-store-deleted'),
            Type.Literal('storage-reset-credentials'),
            Type.Literal('storage-resource-repl-command'),
            Type.Literal('storage-set-locked'),
            Type.Literal('storage-transfer-in-success'),
            Type.Literal('storage-transfer-out-success'),
            Type.Literal('storage-transfer-request-created'),
            Type.Literal('storage-update'),
            Type.Literal('storage-update-project-connection'),
            Type.Literal('storage-upgrade-project-connection-to-oidc'),
            Type.Literal('storage-view-secret'),
            Type.Literal('strict-connectors'),
            Type.Literal('strict-deployment-protection-settings'),
            Type.Literal('strict-password-protection-settings'),
            Type.Literal('strict-shareable-links'),
            Type.Literal('subscription-created'),
            Type.Literal('subscription-product-added'),
            Type.Literal('subscription-product-removed'),
            Type.Literal('subscription-updated'),
            Type.Literal('support-session-created'),
            Type.Literal('team'),
            Type.Literal('team-agent-billing-migration-decision-changed'),
            Type.Literal('team-avatar-update'),
            Type.Literal('team-collaboration-settings-updated'),
            Type.Literal('team-data-cache-user-disabled-updated'),
            Type.Literal('team-default-build-machine-updated'),
            Type.Literal('team-default-passport-updated'),
            Type.Literal('team-delete'),
            Type.Literal('team-deployment-policy-updated'),
            Type.Literal('team-deployment-storage-high-retention-opt-in'),
            Type.Literal('team-deployment-storage-retention-opt-out'),
            Type.Literal('team-domain-verification-created'),
            Type.Literal('team-domain-verification-deleted'),
            Type.Literal('team-domain-verification-verified'),
            Type.Literal('team-email-domain-update'),
            Type.Literal('team-emu-updated'),
            Type.Literal('team-ended-trial'),
            Type.Literal('team-firewall-config-modified'),
            Type.Literal('team-firewall-config-promoted'),
            Type.Literal('team-git-repository-dispatch-events-toggled'),
            Type.Literal('team-git-require-verified-commits-toggled'),
            Type.Literal('team-invite-bulk-delete'),
            Type.Literal('team-invite-code-reset'),
            Type.Literal('team-invite-link-created'),
            Type.Literal('team-invite-link-deleted'),
            Type.Literal('team-ip-blocking-rules-created'),
            Type.Literal('team-ip-blocking-rules-removed'),
            Type.Literal('team-member-add'),
            Type.Literal('team-member-confirm-request'),
            Type.Literal('team-member-decline-request'),
            Type.Literal('team-member-delete'),
            Type.Literal('team-member-entitlement-added'),
            Type.Literal('team-member-entitlement-canceled'),
            Type.Literal('team-member-entitlement-reactivated'),
            Type.Literal('team-member-entitlement-removed'),
            Type.Literal('team-member-join'),
            Type.Literal('team-member-leave'),
            Type.Literal('team-member-request-access'),
            Type.Literal('team-member-role-update'),
            Type.Literal('team-member-sso-authorization-attempt'),
            Type.Literal('team-mfa-enforcement-updated'),
            Type.Literal('team-name-update'),
            Type.Literal('team-paid-invoice'),
            Type.Literal('team-program-enrollment-changed'),
            Type.Literal('team-remote-caching-purge'),
            Type.Literal('team-remote-caching-update'),
            Type.Literal('team-runtime-cache-updated'),
            Type.Literal('team-saml-enforced'),
            Type.Literal('team-saml-roles'),
            Type.Literal('team-slug-update'),
            Type.Literal('team-tokens-invalidated'),
            Type.Literal('tracing-configured'),
            Type.Literal('tracing-disabled'),
            Type.Literal('tracing-paused'),
            Type.Literal('tracing-resumed'),
            Type.Literal('unlink-login-connection'),
            Type.Literal('update-account-flow-dismissed'),
            Type.Literal('update-account-flow-triggered'),
            Type.Literal('user-auto-block-configured'),
            Type.Literal('user-blocked'),
            Type.Literal('user-delete'),
            Type.Literal('user-delete-requested'),
            Type.Literal('user-emu-account-archived'),
            Type.Literal('user-emu-account-deleted'),
            Type.Literal('user-emu-account-recovered'),
            Type.Literal('user-emu-account-update-opted-in'),
            Type.Literal('user-emu-account-update-opted-out'),
            Type.Literal('user-emu-recovery-email-sent'),
            Type.Literal('user-emu-recovery-initiated'),
            Type.Literal('user-emu-toggled'),
            Type.Literal('user-landing-page-updated'),
            Type.Literal('user-mfa-challenge-failed'),
            Type.Literal('user-mfa-challenge-initiated'),
            Type.Literal('user-mfa-challenge-verified'),
            Type.Literal('user-mfa-change-failed'),
            Type.Literal('user-mfa-configuration-updated'),
            Type.Literal('user-mfa-recovery-code-used'),
            Type.Literal('user-mfa-recovery-codes-regenerated'),
            Type.Literal('user-mfa-removed'),
            Type.Literal('user-mfa-setup-skipped'),
            Type.Literal('user-mfa-totp-verification-started'),
            Type.Literal('user-mfa-totp-verified'),
            Type.Literal('user-phone-removed'),
            Type.Literal('user-phone-updated'),
            Type.Literal('user-primary-email-updated'),
            Type.Literal('user-provider-email-claim-evaluated'),
            Type.Literal('user-sudo-mode-removed'),
            Type.Literal('user-token-created'),
            Type.Literal('user-token-deleted'),
            Type.Literal('user-tokens-deleted'),
            Type.Literal('user-unblocked'),
            Type.Literal('username'),
            Type.Literal('v0-chat-ai-usage'),
            Type.Literal('v0-chat-created'),
            Type.Literal('v0-chat-message-sent'),
            Type.Literal('v0-migration-payment-confirmed'),
            Type.Literal('v0-migration-subscription-completed'),
            Type.Literal('v0-shared-pool-credit-limit-default-updated'),
            Type.Literal('v0-shared-pool-credit-limit-updated'),
            Type.Literal('vcr-image-deleted'),
            Type.Literal('vcr-image-pushed'),
            Type.Literal('vcr-repository-created'),
            Type.Literal('vcr-repository-deleted'),
            Type.Literal('vcr-repository-permission-added'),
            Type.Literal('vcr-repository-permission-removed'),
            Type.Literal('vcr-repository-permissions-cleared'),
            Type.Literal('vcr-repository-visibility-changed'),
            Type.Literal('vercel-agent-elevated-permissions-approved'),
            Type.Literal('vercel-agent-elevated-permissions-requested'),
            Type.Literal('vercel-agent-security-finding-closed'),
            Type.Literal('vercel-agent-security-finding-created'),
            Type.Literal('vercel-agent-security-finding-dismissed'),
            Type.Literal('vercel-agent-security-finding-reopened'),
            Type.Literal('vercel-agent-security-finding-resolved'),
            Type.Literal('vercel-agent-security-review-policy-deleted'),
            Type.Literal('vercel-agent-security-review-policy-updated'),
            Type.Literal('vercel-agent-session-created'),
            Type.Literal('vercel-agent-team-trial-credits-applied'),
            Type.Literal('vercel-app-installation-request-dismissed'),
            Type.Literal('vercel-app-installation-requested'),
            Type.Literal('vercel-app-installation-updated'),
            Type.Literal('vercel-app-installed'),
            Type.Literal('vercel-app-tokens-revoked'),
            Type.Literal('vercel-app-uninstalled'),
            Type.Literal('vercel-ci-repository-github-runners-updated'),
            Type.Literal('vercel-ci-repository-settings-updated'),
            Type.Literal('vercel-ci-run-approved'),
            Type.Literal('vercel-ci-task-analysis-created'),
            Type.Literal('vercel-toolbar'),
            Type.Literal('vpc-peering-connection-accepted'),
            Type.Literal('vpc-peering-connection-deleted'),
            Type.Literal('vpc-peering-connection-rejected'),
            Type.Literal('vpc-peering-connection-updated'),
            Type.Literal('vulnerability-banner-dismissed'),
            Type.Literal('web-analytics-summary-subscription-updated'),
            Type.Literal('web-analytics-tier-updated'),
            Type.Literal('webhook-created'),
            Type.Literal('webhook-deleted'),
            Type.Literal('webhook-updated'),
            Type.Literal('workflow-deployment-key-accessed'),
            Type.Literal('xaa-updated'),
          ],
          { description: 'Event type names that supersede this deprecated event type.' },
        ),
        { description: 'Event type names that supersede this deprecated event type.' },
      ),
    ),
  },
  { ref: 'ListEventType', description: 'A user-facing event type.' },
)

export type ListEventType = Static<typeof ListEventTypeSchema>

export const ListEventTypesResponseSchema = Type.Object(
  {
    categories: Type.Array(
      Type.Object({
        label: Type.String(),
        name: Type.Union([
          Type.Literal('account'),
          Type.Literal('ai'),
          Type.Literal('ai-gateway'),
          Type.Literal('billing'),
          Type.Literal('connect'),
          Type.Literal('deployment'),
          Type.Literal('domain'),
          Type.Literal('edge'),
          Type.Literal('env-variable'),
          Type.Literal('feature-flags'),
          Type.Literal('firewall'),
          Type.Literal('integration'),
          Type.Literal('microfrontends'),
          Type.Literal('network'),
          Type.Literal('observability'),
          Type.Literal('other'),
          Type.Literal('project'),
          Type.Literal('security'),
          Type.Literal('storage'),
          Type.Literal('team'),
          Type.Literal('v0'),
          Type.Literal('vercel-app'),
          Type.Literal('workflow'),
        ]),
      }),
    ),
    types: Type.Array(ListEventTypeSchema),
  },
  {
    ref: 'ListEventTypesResponse',
    description: 'Response returned by the List Event Types endpoint.',
  },
)

export type ListEventTypesResponse = Static<typeof ListEventTypesResponseSchema>

export const FlagSchema = Type.Object(
  {
    createdAt: Type.Number(),
    createdBy: Type.String(),
    description: Type.Optional(Type.String()),
    environments: Type.Record(
      Type.String(),
      Type.Object({
        active: Type.Union([Type.Literal(false), Type.Literal(true)]),
        fallthrough: Type.Union([
          Type.Object({ type: Type.Literal('variant'), variantId: Type.String() }),
          Type.Object({
            base: Type.Object({
              attribute: Type.String(),
              kind: Type.String(),
              type: Type.Literal('entity'),
            }),
            defaultVariantId: Type.String(),
            type: Type.Literal('split'),
            weights: Type.Record(Type.String(), Type.Number()),
          }),
          Type.Object({
            base: Type.Object({
              attribute: Type.String(),
              kind: Type.String(),
              type: Type.Literal('entity'),
            }),
            defaultVariantId: Type.String(),
            finalPromille: Type.Optional(Type.Number()),
            rollFromVariantId: Type.String(),
            rollToVariantId: Type.String(),
            slots: Type.Array(Type.Object({ durationMs: Type.Number(), promille: Type.Number() })),
            startTimestamp: Type.Number(),
            type: Type.Literal('rollout'),
          }),
        ]),
        pausedOutcome: Type.Object({ type: Type.Literal('variant'), variantId: Type.String() }),
        reuse: Type.Optional(
          Type.Object({
            active: Type.Union([Type.Literal(false), Type.Literal(true)]),
            environment: Type.String(),
          }),
        ),
        revision: Type.Optional(Type.Number()),
        rules: Type.Array(
          Type.Object({
            conditions: Type.Array(
              Type.Object({
                cmp: Type.Union([
                  Type.Literal('!contains'),
                  Type.Literal('!endsWith'),
                  Type.Literal('!eq'),
                  Type.Literal('!ex'),
                  Type.Literal('!oneOf'),
                  Type.Literal('!regex'),
                  Type.Literal('!startsWith'),
                  Type.Literal('after'),
                  Type.Literal('before'),
                  Type.Literal('contains'),
                  Type.Literal('containsAllOf'),
                  Type.Literal('containsAnyOf'),
                  Type.Literal('containsNoneOf'),
                  Type.Literal('endsWith'),
                  Type.Literal('eq'),
                  Type.Literal('ex'),
                  Type.Literal('gt'),
                  Type.Literal('gte'),
                  Type.Literal('lt'),
                  Type.Literal('lte'),
                  Type.Literal('oneOf'),
                  Type.Literal('regex'),
                  Type.Literal('startsWith'),
                ]),
                cmpOptions: Type.Optional(
                  Type.Object({
                    ignoreCase: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                  }),
                ),
                lhs: Type.Union([
                  Type.Object({ type: Type.Literal('segment') }),
                  Type.Object({
                    attribute: Type.String(),
                    kind: Type.String(),
                    type: Type.Literal('entity'),
                  }),
                ]),
                rhs: Type.Optional(
                  Type.Union([
                    Type.String(),
                    Type.Number(),
                    Type.Object({
                      items: Type.Array(
                        Type.Union([
                          Type.Object({
                            label: Type.Optional(Type.String()),
                            note: Type.Optional(Type.String()),
                            value: Type.Number(),
                          }),
                          Type.Object({
                            label: Type.Optional(Type.String()),
                            note: Type.Optional(Type.String()),
                            value: Type.String(),
                          }),
                        ]),
                      ),
                      type: Type.Union([Type.Literal('list'), Type.Literal('list/inline')]),
                    }),
                    Type.Object({
                      flags: Type.String(),
                      pattern: Type.String(),
                      type: Type.Literal('regex'),
                    }),
                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                  ]),
                ),
              }),
            ),
            id: Type.String(),
            outcome: Type.Union([
              Type.Object({ type: Type.Literal('variant'), variantId: Type.String() }),
              Type.Object({
                base: Type.Object({
                  attribute: Type.String(),
                  kind: Type.String(),
                  type: Type.Literal('entity'),
                }),
                defaultVariantId: Type.String(),
                type: Type.Literal('split'),
                weights: Type.Record(Type.String(), Type.Number()),
              }),
              Type.Object({
                base: Type.Object({
                  attribute: Type.String(),
                  kind: Type.String(),
                  type: Type.Literal('entity'),
                }),
                defaultVariantId: Type.String(),
                finalPromille: Type.Optional(Type.Number()),
                rollFromVariantId: Type.String(),
                rollToVariantId: Type.String(),
                slots: Type.Array(
                  Type.Object({ durationMs: Type.Number(), promille: Type.Number() }),
                ),
                startTimestamp: Type.Number(),
                type: Type.Literal('rollout'),
              }),
            ]),
          }),
        ),
        targets: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Record(
              Type.String(),
              Type.Record(
                Type.String(),
                Type.Array(
                  Type.Object({ note: Type.Optional(Type.String()), value: Type.String() }),
                ),
              ),
            ),
          ),
        ),
      }),
    ),
    id: Type.String(),
    kind: Type.Union([
      Type.Literal('boolean'),
      Type.Literal('json'),
      Type.Literal('number'),
      Type.Literal('string'),
    ]),
    maintainerIds: Type.Optional(Type.Array(Type.String())),
    ownerId: Type.String(),
    permanent: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
    projectId: Type.String(),
    revision: Type.Number(),
    seed: Type.Number(),
    seenInProduction: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
    slug: Type.String(),
    state: Type.Union([Type.Literal('active'), Type.Literal('archived')]),
    tags: Type.Optional(Type.Array(Type.String())),
    typeName: Type.Literal('flag'),
    updatedAt: Type.Number(),
    updatedBy: Type.Optional(Type.String()),
    variants: Type.Array(
      Type.Object({
        description: Type.Optional(Type.String()),
        id: Type.String(),
        label: Type.Optional(Type.String()),
        value: Type.Union([
          Type.Union([
            Type.String(),
            Type.Number(),
            Type.Any(),
            Type.Array(Type.Any()),
            Type.Union([Type.Literal(false), Type.Literal(true)]),
          ]),
          Type.Null(),
        ]),
      }),
    ),
    metadata: Type.Optional(
      Type.Object({
        creator: Type.Optional(Type.Object({ id: Type.String(), name: Type.String() })),
      }),
    ),
  },
  { ref: 'Flag' },
)

export type Flag = Static<typeof FlagSchema>

export const MarketplaceFlagSchema = Type.Object(
  {
    category: Type.Optional(Type.Union([Type.Literal('experiment'), Type.Literal('flag')])),
    createdAt: Type.Optional(Type.Number()),
    description: Type.Optional(Type.String()),
    externalId: Type.String(),
    id: Type.String(),
    integrationConfigurationId: Type.String(),
    name: Type.Optional(Type.String()),
    origin: Type.String(),
    ownerId: Type.String(),
    projectId: Type.String(),
    resourceId: Type.String(),
    slug: Type.String(),
    state: Type.Union([Type.Literal('active'), Type.Literal('archived')]),
    typeName: Type.Literal('marketplaceFlag'),
    updatedAt: Type.Optional(Type.Number()),
  },
  { ref: 'MarketplaceFlag' },
)

export type MarketplaceFlag = Static<typeof MarketplaceFlagSchema>

export const SegmentSchema = Type.Object(
  {
    createdAt: Type.Number(),
    createdBy: Type.Optional(Type.String()),
    data: Type.Object({
      exclude: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Record(
            Type.String(),
            Type.Array(Type.Object({ note: Type.Optional(Type.String()), value: Type.String() })),
          ),
        ),
      ),
      include: Type.Optional(
        Type.Record(
          Type.String(),
          Type.Record(
            Type.String(),
            Type.Array(Type.Object({ note: Type.Optional(Type.String()), value: Type.String() })),
          ),
        ),
      ),
      rules: Type.Optional(
        Type.Array(
          Type.Object({
            conditions: Type.Array(
              Type.Object({
                cmp: Type.Union([
                  Type.Literal('!contains'),
                  Type.Literal('!endsWith'),
                  Type.Literal('!eq'),
                  Type.Literal('!ex'),
                  Type.Literal('!oneOf'),
                  Type.Literal('!regex'),
                  Type.Literal('!startsWith'),
                  Type.Literal('after'),
                  Type.Literal('before'),
                  Type.Literal('contains'),
                  Type.Literal('containsAllOf'),
                  Type.Literal('containsAnyOf'),
                  Type.Literal('containsNoneOf'),
                  Type.Literal('endsWith'),
                  Type.Literal('eq'),
                  Type.Literal('ex'),
                  Type.Literal('gt'),
                  Type.Literal('gte'),
                  Type.Literal('lt'),
                  Type.Literal('lte'),
                  Type.Literal('oneOf'),
                  Type.Literal('regex'),
                  Type.Literal('startsWith'),
                ]),
                cmpOptions: Type.Optional(
                  Type.Object({
                    ignoreCase: Type.Optional(
                      Type.Union([Type.Literal(false), Type.Literal(true)]),
                    ),
                  }),
                ),
                lhs: Type.Union([
                  Type.Object({ type: Type.Literal('segment') }),
                  Type.Object({
                    attribute: Type.String(),
                    kind: Type.String(),
                    type: Type.Literal('entity'),
                  }),
                ]),
                rhs: Type.Optional(
                  Type.Union([
                    Type.String(),
                    Type.Number(),
                    Type.Object({
                      items: Type.Array(
                        Type.Union([
                          Type.Object({
                            label: Type.Optional(Type.String()),
                            note: Type.Optional(Type.String()),
                            value: Type.Number(),
                          }),
                          Type.Object({
                            label: Type.Optional(Type.String()),
                            note: Type.Optional(Type.String()),
                            value: Type.String(),
                          }),
                        ]),
                      ),
                      type: Type.Union([Type.Literal('list'), Type.Literal('list/inline')]),
                    }),
                    Type.Object({
                      flags: Type.String(),
                      pattern: Type.String(),
                      type: Type.Literal('regex'),
                    }),
                    Type.Union([Type.Literal(false), Type.Literal(true)]),
                  ]),
                ),
              }),
            ),
            id: Type.String(),
            outcome: Type.Union([
              Type.Object({ type: Type.Literal('all') }),
              Type.Object({
                base: Type.Object({
                  attribute: Type.String(),
                  kind: Type.String(),
                  type: Type.Literal('entity'),
                }),
                passPromille: Type.Number(),
                type: Type.Literal('split'),
              }),
            ]),
          }),
        ),
      ),
    }),
    description: Type.Optional(Type.String()),
    hint: Type.String(),
    id: Type.String(),
    label: Type.String(),
    projectId: Type.String(),
    slug: Type.String(),
    typeName: Type.Literal('segment'),
    updatedAt: Type.Number(),
    usedByFlags: Type.Optional(Type.Array(Type.String())),
    usedBySegments: Type.Optional(Type.Array(Type.String())),
    metadata: Type.Optional(
      Type.Object({
        creator: Type.Optional(Type.Object({ id: Type.String(), name: Type.String() })),
      }),
    ),
  },
  { ref: 'Segment' },
)

export type Segment = Static<typeof SegmentSchema>

export const FlagsSdkKeyWithSecretsSchema = Type.Object(
  {
    createdAt: Type.Number(),
    createdBy: Type.String(),
    deletedAt: Type.Optional(Type.Number()),
    environment: Type.String(),
    hashKey: Type.String(),
    label: Type.Optional(Type.String()),
    partialKeyValue: Type.String({
      description:
        'Partially-masked representation of the SDK key value, safe to display in UIs. The value is the `vf_<type>_` prefix followed by the first 3 characters of the secret portion and a fixed 8-character `*` mask (e.g. `vf_server_abc********`).',
    }),
    projectId: Type.String(),
    type: Type.Union([Type.Literal('client'), Type.Literal('mobile'), Type.Literal('server')]),
    updatedAt: Type.Number(),
    keyValue: Type.String({ description: 'Cleartext value of the SDK key.' }),
    tokenValue: Type.Optional(
      Type.String({
        description:
          'Cleartext value of the Global Config token, when the project has a Global Config connection.',
      }),
    ),
  },
  {
    ref: 'FlagsSdkKeyWithSecrets',
    description:
      'Representation of a Flags SDK key returned by CREATE. Includes cleartext secrets (`keyValue`, `tokenValue`, `connectionString`) which are only ever disclosed once, on creation.',
  },
)

export type FlagsSdkKeyWithSecrets = Static<typeof FlagsSdkKeyWithSecretsSchema>

export const APIKeyQuotaSchema = Type.Object(
  {
    quotaEntityId: Type.String({ description: 'The unique identifier for the quota.' }),
    limitAmount: Type.Number({ description: 'The quota limit amount.' }),
    currentSpend: Type.Number({ description: 'The current amount spent against the quota.' }),
    currentByokSpend: Type.Number({ description: 'The current BYOK spend (tracked separately).' }),
    includeByokInQuota: Type.Boolean({
      description: 'Whether BYOK (Bring Your Own Key) spend counts against the quota.',
    }),
    refreshPeriod: Type.Union([Type.String(), Type.String(), Type.String(), Type.String()], {
      description: 'How often the quota refreshes.',
    }),
    active: Type.Boolean({ description: 'Whether the quota is currently active.' }),
    archived: Type.Boolean({ description: 'Whether the quota has been archived.' }),
    alertThresholds: Type.Optional(
      Type.Array(Type.Number(), {
        description:
          'Spend percentages (a subset of [50, 75, 100]) at which to send a spend alert. Empty or undefined disables alerts.',
      }),
    ),
    createdAt: Type.Number({
      description: 'Timestamp (in milliseconds) of when the quota was created.',
    }),
    updatedAt: Type.Number({
      description: 'Timestamp (in milliseconds) of when the quota was last updated.',
    }),
  },
  { ref: 'APIKeyQuota', description: 'AI Gateway quota associated with an API key.' },
)

export type APIKeyQuota = Static<typeof APIKeyQuotaSchema>

export const APIKeySchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier of the API key.',
      examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
    }),
    name: Type.String({
      description: 'The human-readable name of the API key.',
      examples: ['API Key for AI Gateway'],
    }),
    partialKey: Type.String({
      description:
        'The last few characters of the API key string, for helping identify the API key.',
      examples: ['t7V'],
    }),
    teamId: Type.String({
      description: 'The ID of the team that the API key grants access to.',
      examples: ['team_123a6c5209bc3778245d011443644c8d27dc2c50'],
    }),
    purpose: Type.String({
      description: "The API key's purpose, i.e. what resources it can be used with.",
      examples: ['ai-gateway'],
    }),
    projectId: Type.Union([
      Type.String({
        description:
          'The ID of the project that this API key grants access to.\n\nWhen this is unset, the API key grants access to all projects in the team.',
        examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'],
      }),
      Type.Null(),
    ]),
    expiresAt: Type.Union([
      Type.Number({
        description: 'Timestamp (in milliseconds) of when the API key expires.',
        examples: [1632816536002],
      }),
      Type.Null(),
    ]),
    activeAt: Type.Number({
      description: 'Timestamp (in milliseconds) of when the API key was most recently used.',
      examples: [1632816536002],
    }),
    createdAt: Type.Number({
      description: 'Timestamp (in milliseconds) of when the API key was created.',
      examples: [1632816536002],
    }),
    createdBy: Type.String({
      description: 'The ID of the user who created the API key.',
      examples: ['ZspSRT4ljIEEmMHgoDwKWDei'],
    }),
    leakedAt: Type.Union([
      Type.Number({
        description: 'Timestamp (in milliseconds) of when the API key was marked as leaked.',
        examples: [1632816536002],
      }),
      Type.Null(),
    ]),
    leakedUrl: Type.Union([
      Type.String({ description: 'URL where the API key was discovered as leaked.' }),
      Type.Null(),
    ]),
    createdByAppId: Type.Union([
      Type.String({ description: 'The ID of the app that created the API key, if any' }),
      Type.Null(),
    ]),
    quota: Type.Optional(APIKeyQuotaSchema),
    metadata: Type.Optional(
      Type.Object(
        {},
        {
          patternProperties: { '^(.*)$': Type.Any() },
          description:
            "Generic metadata attached to the API key.\n\nThe accepted shape depends on the key's `purpose` and is validated when the key is created. For `ai-gateway` keys this carries `environment` and `spendAttribution`.",
        },
      ),
    ),
  },
  { ref: 'APIKey', description: 'Represents an API key.' },
)

export type APIKey = Static<typeof APIKeySchema>

export const ACLActionSchema = Type.Union(
  [
    Type.Literal('create'),
    Type.Literal('delete'),
    Type.Literal('list'),
    Type.Literal('read'),
    Type.Literal('update'),
  ],
  {
    ref: 'ACLAction',
    description:
      'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
  },
)

export type ACLAction = Static<typeof ACLActionSchema>

export const OrganizationSchema = Type.Object(
  {
    avatar: Type.Union([Type.String(), Type.Null()]),
    createdAt: Type.String(),
    name: Type.Optional(
      Type.String({
        description:
          "The organization's display name. Optional: organizations created before the name attribute existed have no stored value. New orgs always get one (provided or slug-derived) via the service layer.",
      }),
    ),
    organizationId: Type.String(),
    requiresAuthentication: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'Whether the user must sign in again, for example with SSO, to access the organization. Present when listing organizations.',
      }),
    ),
    slug: Type.String(),
    teamCount: Type.Number(),
    teamId: Type.String(),
    updatedAt: Type.String(),
    userRole: Type.Optional(
      Type.String({
        description:
          "The authenticated user's role in the organization. Present on read endpoints when the user holds an organization role.",
      }),
    ),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const OrganizationTeamListItemSchema = Type.Object(
  {
    avatar: Type.Union([
      Type.String({
        description: "The ID of the file used as the Team's avatar, or `null` if none.",
      }),
      Type.Null(),
    ]),
    billingPlan: Type.Optional(
      Type.Union([Type.Literal('enterprise'), Type.Literal('platform')], {
        description:
          "Billing profile of the organization link: how this team settles within the organization. This is not the team's billing.plan or planIteration. Links with `enterprise` billing participate in organization-level billing and usage rollups. This field is optional for legacy links that have no stored profile.",
      }),
    ),
    createdAt: Type.String({
      description: 'ISO timestamp of when the team was linked to the organization.',
    }),
    dsyncMode: Type.Union([Type.Literal('organization'), Type.Literal('team')], {
      description: "Whether the organization's Directory Sync manages the team's memberships.",
    }),
    memberCount: Type.Optional(
      Type.Number({
        description:
          'Present only when the request sets `includeMemberCount=true`. Number of members on the Team, including pending memberships and organization Directory Sync grants. Excludes suppressed memberships and email invitations that do not have a membership record.',
      }),
    ),
    name: Type.Union([
      Type.String({ description: "The Team's display name, or `null` if none has been set." }),
      Type.Null(),
    ]),
    organizationId: Type.String({ description: 'The ID of the organization the team belongs to.' }),
    slug: Type.String({ description: "The Team's slug, unique across Vercel." }),
    ssoMode: Type.Union([Type.Literal('organization'), Type.Literal('team')]),
    teamId: Type.String({ description: "The Team's unique identifier." }),
    updatedAt: Type.String({ description: 'ISO timestamp of when the link was last updated.' }),
  },
  {
    ref: 'OrganizationTeamListItem',
    description:
      "An org-team link enriched with the linked team's display fields, as returned by the list-teams endpoint. We project to an explicit flat interface instead of spreading the ElectroDB `OrganizationTeamItem` because its recursive generics break the OpenAPI generator (which would silently drop the route).",
  },
)

export type OrganizationTeamListItem = Static<typeof OrganizationTeamListItemSchema>

export const OrganizationTeamSchema = Type.Object(
  {
    billingPlan: Type.Optional(
      Type.Union([Type.Literal('enterprise'), Type.Literal('platform')], {
        description:
          "The child team's billing profile within the organization. Optional: links created before this attribute existed have no stored value.",
      }),
    ),
    createdAt: Type.String(),
    dsyncMode: Type.Union([Type.Literal('organization'), Type.Literal('team')], {
      description: "Whether the organization's Directory Sync manages the team's memberships.",
    }),
    organizationId: Type.String(),
    ssoMode: Type.Union([Type.Literal('organization'), Type.Literal('team')]),
    teamId: Type.String(),
    updatedAt: Type.String(),
  },
  { ref: 'OrganizationTeam' },
)

export type OrganizationTeam = Static<typeof OrganizationTeamSchema>

export const OrganizationDirectorySyncGroupSchema = Type.Object(
  {
    assignments: Type.Union([
      Type.Object(
        {
          organizationPermissions: Type.Array(Type.Literal('OrgAdmin'), {
            description: 'Organization-level permissions assigned to the directory group.',
          }),
          teamRoles: Type.Array(
            Type.Union(
              [
                Type.Literal('BILLING'),
                Type.Literal('CONTRIBUTOR'),
                Type.Literal('DEVELOPER'),
                Type.Literal('MEMBER'),
                Type.Literal('OWNER'),
                Type.Literal('SECURITY'),
                Type.Literal('VIEWER'),
                Type.Literal('VIEWER_FOR_PLUS'),
              ],
              { description: 'Roles for linked child teams without an explicit team assignment.' },
            ),
            { description: 'Roles for linked child teams without an explicit team assignment.' },
          ),
          teams: Type.Record(
            Type.String(),
            Type.Object(
              {
                teamRoles: Type.Array(
                  Type.Union([
                    Type.Literal('BILLING'),
                    Type.Literal('CONTRIBUTOR'),
                    Type.Literal('DEVELOPER'),
                    Type.Literal('MEMBER'),
                    Type.Literal('OWNER'),
                    Type.Literal('SECURITY'),
                    Type.Literal('VIEWER'),
                    Type.Literal('VIEWER_FOR_PLUS'),
                  ]),
                ),
              },
              { description: 'Replaces the default team roles for each specified child team.' },
            ),
            { description: 'Replaces the default team roles for each specified child team.' },
          ),
        },
        { description: '`null` when the group has no Directory Sync group configuration.' },
      ),
      Type.Null(),
    ]),
    createdAt: Type.Union([
      Type.String({
        description: '`null` when the group has no Directory Sync group configuration.',
      }),
      Type.Null(),
    ]),
    directoryGroupId: Type.String(),
    directoryId: Type.String(),
    name: Type.String({ description: "The group's name in the Identity Provider directory." }),
    organizationId: Type.String(),
    updatedAt: Type.Union([
      Type.String({
        description: '`null` when the group has no Directory Sync group configuration.',
      }),
      Type.Null(),
    ]),
  },
  {
    ref: 'OrganizationDirectorySyncGroup',
    description:
      "A group from the organization's Identity Provider directory, joined with its Directory Sync group configuration when one exists.",
  },
)

export type OrganizationDirectorySyncGroup = Static<typeof OrganizationDirectorySyncGroupSchema>

export const NamedSandboxSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.Union([Type.Literal('amd64'), Type.Literal('arm64')], {
        description: 'CPU architecture of the sandbox. This value does not change.',
      }),
    ),
    createdAt: Type.Number({
      description: 'The time when the named sandbox was created, in milliseconds since the epoch.',
      examples: [1750344501629],
    }),
    currentSessionId: Type.String({
      description: 'Current session ID the sandbox is pointing to.',
    }),
    currentSnapshotId: Type.Optional(
      Type.String({ description: 'Current snapshot ID that the named sandbox is pointing to.' }),
    ),
    cwd: Type.Optional(
      Type.String({
        description: 'The working directory of the sandbox.',
        examples: ['/vercel/sandbox'],
      }),
    ),
    expiresAt: Type.Optional(
      Type.Number({
        description:
          'The time at which the currently running sandbox will time out, in milliseconds since the epoch. Only present while a session is running.',
        examples: [1750344801629],
      }),
    ),
    expiryNotificationLeadTime: Type.Number({
      description:
        'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. It affects only that webhook. When a deadline is closer than the lead time, the webhook is sent right away: at the start of a session whose timeout is shorter, and after each extension that leaves the deadline within the lead time.',
      examples: [60000],
    }),
    failoverRegions: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('arn1'),
            Type.Literal('bom1'),
            Type.Literal('cdg1'),
            Type.Literal('cle1'),
            Type.Literal('cpt1'),
            Type.Literal('dub1'),
            Type.Literal('fra1'),
            Type.Literal('gru1'),
            Type.Literal('hkg1'),
            Type.Literal('hnd1'),
            Type.Literal('iad1'),
            Type.Literal('icn1'),
            Type.Literal('kix1'),
            Type.Literal('lhr1'),
            Type.Literal('pdx1'),
            Type.Literal('sfo1'),
            Type.Literal('sin1'),
            Type.Literal('syd1'),
            Type.Literal('yul1'),
          ],
          {
            description: 'The regions the sandbox fails over to. Empty when it does not fail over.',
            examples: [['sfo1', 'cle1']],
          },
        ),
        {
          description: 'The regions the sandbox fails over to. Empty when it does not fail over.',
          examples: [['sfo1', 'cle1']],
        },
      ),
    ),
    image: Type.Optional(
      Type.String({
        description:
          'Owner-qualified, digest-pinned reference of the container image the sandbox was created from ("{team}/{project}/{repository}@{manifestDigest}").',
        examples: [
          'my-team/my-project/my-repo@sha256:2c4e8f9a1b3d5e7f091a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708',
        ],
      }),
    ),
    keepLastSnapshots: Type.Optional(
      Type.Object(
        {
          count: Type.Number({
            description: 'Number of most recent snapshots to keep.',
            examples: [5],
          }),
          deleteEvicted: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'Whether to immediately delete evicted snapshots.',
            examples: [true],
          }),
          expiration: Type.Optional(
            Type.Number({
              description: 'Expiration time in milliseconds for kept snapshots.',
              examples: [604800000],
            }),
          ),
        },
        { description: 'Keep-last snapshot configuration.' },
      ),
    ),
    memory: Type.Optional(
      Type.Number({ description: 'Memory allocated in MB.', examples: [1024] }),
    ),
    mounts: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Object(
          {
            drive: Type.String(),
            mode: Type.Optional(
              Type.Union([
                Type.Literal('read-only'),
                Type.Literal('read-write'),
                Type.Literal('snapshot'),
              ]),
            ),
            snapshot: Type.Optional(Type.String()),
          },
          { description: 'Key-value pairs of mount path and drive.' },
        ),
        { description: 'Key-value pairs of mount path and drive.' },
      ),
    ),
    name: Type.String({
      description: 'The unique identifier of the sandbox.',
      examples: ['my-sandbox'],
    }),
    networkId: Type.Optional(
      Type.String({
        description: 'The Connect network id for the target Secure Compute private network.',
      }),
    ),
    networkPolicy: Type.Optional(
      Type.Object(
        {
          allowedCIDRs: Type.Optional(Type.Array(Type.String())),
          allowedDomains: Type.Optional(Type.Array(Type.String())),
          deniedCIDRs: Type.Optional(Type.Array(Type.String())),
          mode: Type.Union([
            Type.Literal('allow-all'),
            Type.Literal('custom'),
            Type.Literal('default-allow'),
            Type.Literal('default-deny'),
            Type.Literal('deny-all'),
          ]),
          s3Key: Type.Optional(Type.String()),
        },
        { description: 'Network policy configuration.' },
      ),
    ),
    persistent: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description:
        'Whether the sandbox persists its state across restarts via automatic snapshots.',
      examples: [true],
    }),
    region: Type.Optional(
      Type.String({
        description:
          'The region the sandbox is pinned to: the region stored on the sandbox, otherwise the platform default. Where a running session actually landed is reported by `session.region`.',
        examples: ['iad1'],
      }),
    ),
    runtime: Type.Optional(
      Type.String({ description: 'Runtime identifier.', examples: ['node22'] }),
    ),
    snapshotExpiration: Type.Optional(
      Type.Number({
        description: 'Default snapshot expiration time in milliseconds. 0 means no expiration.',
        examples: [604800000],
      }),
    ),
    status: Type.Union(
      [Type.Literal('running'), Type.Literal('stopped'), Type.Literal('stopping')],
      { description: 'The status of the current sandbox.', examples: ['running'] },
    ),
    statusUpdatedAt: Type.Number({
      description:
        'The time when the sandbox status was last updated, in milliseconds since the epoch.',
      examples: [1750344501629],
    }),
    tags: Type.Optional(
      Type.Record(Type.String(), Type.String(), {
        description: 'Key-value tags attached to the named sandbox.',
        examples: [{ team: 'hive', user: 'bob' }],
      }),
    ),
    timeout: Type.Optional(
      Type.Number({ description: 'Timeout in milliseconds.', examples: [300000] }),
    ),
    totalActiveCpuDurationMs: Type.Optional(
      Type.Number({
        description: 'Cumulative active CPU duration in milliseconds across all sandbox runs.',
        examples: [5000],
      }),
    ),
    totalDurationMs: Type.Optional(
      Type.Number({
        description: 'Cumulative wall-clock duration in milliseconds across all sandbox runs.',
        examples: [60000],
      }),
    ),
    totalEgressBytes: Type.Optional(
      Type.Number({
        description: 'Cumulative egress bytes across all sandbox runs.',
        examples: [4096],
      }),
    ),
    totalIngressBytes: Type.Optional(
      Type.Number({
        description: 'Cumulative ingress bytes across all sandbox runs.',
        examples: [2048],
      }),
    ),
    updatedAt: Type.Number({
      description:
        'The time when the named sandbox was last updated, in milliseconds since the epoch.',
      examples: [1750344501629],
    }),
    vcpus: Type.Optional(
      Type.Number({ description: 'Number of virtual CPUs allocated.', examples: [2] }),
    ),
    workloadType: Type.Optional(
      Type.Union([Type.Literal('sandbox'), Type.Literal('v0')], {
        description: 'The workload type of this sandbox.',
      }),
    ),
  },
  {
    ref: 'NamedSandbox',
    description: 'This object contains information related to a Vercel NamedSandbox.',
  },
)

export type NamedSandbox = Static<typeof NamedSandboxSchema>

export const SandboxPublicRouteSchema = Type.Object(
  {
    port: Type.Number({ description: 'The user port number that the route is mapped to.' }),
    subdomain: Type.String({ description: 'The subdomain assigned to this route.' }),
    system: Type.Optional(
      Type.Literal(true, {
        description: 'Whether the route is reserved by the system (e.g. for internal use).',
      }),
    ),
    url: Type.String({
      description: 'A public URL to access the corresponding port in the Sandbox.',
    }),
  },
  {
    ref: 'SandboxPublicRoute',
    description: 'This object represents a public route in a Vercel Sandbox.',
  },
)

export type SandboxPublicRoute = Static<typeof SandboxPublicRouteSchema>

export const SandboxForwardRuleSchema = Type.Object(
  {
    domain: Type.String({
      description: 'The domain (or wildcard pattern) that this forwarding rule applies to.',
    }),
    forwardURL: Type.String({ description: 'The URL to forward matching requests to.' }),
    matchDimensions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Request dimensions used to match this rule. Matcher values are omitted.',
        examples: [['path', 'method']],
      }),
    ),
  },
  {
    ref: 'SandboxForwardRule',
    description: 'Rules that forward outgoing requests matching specific domains.',
  },
)

export type SandboxForwardRule = Static<typeof SandboxForwardRuleSchema>

export const SandboxInjectionRuleSchema = Type.Object(
  {
    domain: Type.String({
      description:
        'The domain (or pattern) that this injection rule applies to. Supports wildcards like *.vercel.com.',
      examples: ['api.vercel.com'],
    }),
    headerNames: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The names of HTTP headers that have value that will be injected for requests to this domain.',
        examples: [['Authorization', 'X-API-Key']],
      }),
    ),
    matchDimensions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Request dimensions used to match this rule. Matcher values are omitted.',
        examples: [['path', 'method']],
      }),
    ),
  },
  {
    ref: 'SandboxInjectionRule',
    description: 'HTTP header injection rules for outgoing requests matching specific domains.',
  },
)

export type SandboxInjectionRule = Static<typeof SandboxInjectionRuleSchema>

export const SandboxResponseRuleSchema = Type.Object(
  {
    domain: Type.String({
      description: 'The domain (or wildcard pattern) that this response rule applies to.',
    }),
    matchDimensions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Request dimensions used to match this rule. Matcher values are omitted.',
        examples: [['path', 'method']],
      }),
    ),
    statusCode: Type.Number({
      description: 'The HTTP status code returned for matching requests.',
    }),
  },
  {
    ref: 'SandboxResponseRule',
    description: 'Rules that return custom responses for requests matching specific domains.',
  },
)

export type SandboxResponseRule = Static<typeof SandboxResponseRuleSchema>

export const SandboxNetworkPolicySchema = Type.Object(
  {
    allowedCIDRs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to.',
        examples: [['10.0.0.0/8']],
      }),
    ),
    allowedDomains: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of domain names the sandbox is allowed to connect to. Supports wildcard patterns (e.g., "*.vercel.com" matches all subdomains).',
        examples: [['api.vercel.com', '*.example.com']],
      }),
    ),
    deniedCIDRs: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
        examples: [['10.0.0.0/8']],
      }),
    ),
    forwardRules: Type.Optional(
      Type.Array(SandboxForwardRuleSchema, {
        description: 'Rules that forward outgoing requests matching specific domains.',
      }),
    ),
    injectionRules: Type.Optional(
      Type.Array(SandboxInjectionRuleSchema, {
        description: 'HTTP header injection rules for outgoing requests matching specific domains.',
      }),
    ),
    mode: Type.Union(
      [Type.Literal('allow-all'), Type.Literal('custom'), Type.Literal('deny-all')],
      {
        description:
          "The network policy mode. - 'allow-all': All traffic is allowed. - 'deny-all': All traffic is blocked. - 'custom': Traffic is controlled by explicit allow/deny rules.",
        examples: ['custom'],
      },
    ),
    responseRules: Type.Optional(
      Type.Array(SandboxResponseRuleSchema, {
        description: 'Rules that return custom responses for requests matching specific domains.',
      }),
    ),
  },
  {
    ref: 'SandboxNetworkPolicy',
    description: 'The network policy applied to this sandbox, if any.',
  },
)

export type SandboxNetworkPolicy = Static<typeof SandboxNetworkPolicySchema>

export const SessionSchema = Type.Object(
  {
    abortedAt: Type.Optional(
      Type.Number({
        description: 'The time when the sandbox was aborted, in milliseconds since the epoch.',
        examples: [1750344501629],
      }),
    ),
    activeCpuDurationMs: Type.Optional(
      Type.Number({
        description:
          'The amount of CPU time the sandbox consumed, if available, in milliseconds. This value is only available once the sandbox is stopped, and only if it stopped successfully.',
        examples: [42],
      }),
    ),
    architecture: Type.Optional(
      Type.Union([Type.Literal('amd64'), Type.Literal('arm64')], {
        description: 'CPU architecture of the sandbox.',
      }),
    ),
    createdAt: Type.Number({
      description: 'The time when the sandbox was created, in milliseconds since the epoch.',
      examples: [1750344501629],
    }),
    cwd: Type.String({
      description: 'The working directory of the sandbox.',
      examples: ['/vercel/sandbox'],
    }),
    duration: Type.Optional(
      Type.Number({
        description: 'The duration of the sandbox in milliseconds.',
        examples: [3600000],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier of the sandbox.',
      examples: ['sbx_123a6c5209bc3778245d011443644c8d27dc2c50'],
    }),
    memory: Type.Number({
      description: 'Memory allocated to this sandbox in MB.',
      examples: [2048],
    }),
    networkPolicy: Type.Optional(SandboxNetworkPolicySchema),
    networkTransfer: Type.Optional(
      Type.Object(
        { egress: Type.Number(), ingress: Type.Number() },
        {
          description:
            'The quantity of data transfered to and from the sandbox, in bytes. This value is only available once the sandbox is stopped, and only if it stopped successfully.',
          examples: [{ in: 12543852, out: 15368 }],
        },
      ),
    ),
    projectId: Type.String({
      description: 'The unique identifier of the project associated with this session.',
      examples: ['prj_123a6c5209bc3778245d011443644c8d27dc2c50'],
    }),
    region: Type.String({
      description: 'The region where the sandbox is hosted.',
      examples: ['iad1'],
    }),
    requestedAt: Type.Number({
      description: 'The time when the sandbox was requested, in milliseconds since the epoch.',
      examples: [1750344501629],
    }),
    requestedStopAt: Type.Optional(
      Type.Number({
        description:
          'The time when the sandbox was requested to stop, in milliseconds since the epoch.',
        examples: [1750344501629],
      }),
    ),
    runtime: Type.String({ description: 'The runtime of the sandbox.', examples: ['node22'] }),
    snapshottedAt: Type.Optional(
      Type.Number({
        description: 'The time when a snapshot was requested, in milliseconds since the epoch.',
        examples: [1750344501629],
      }),
    ),
    sourceSandboxName: Type.String({
      description: 'The name of the source sandbox.',
      examples: ['my-sandbox'],
    }),
    sourceSnapshotId: Type.Optional(
      Type.String({
        description: 'The unique identifier of the snapshot associated with this sandbox, if any.',
        examples: ['snap_123a6c5209bc3778245d011443644c8d27dc2c50'],
      }),
    ),
    startedAt: Type.Optional(
      Type.Number({
        description: 'The time when the sandbox was started, in milliseconds since the epoch.',
        examples: [1750344501629],
      }),
    ),
    status: Type.Union(
      [
        Type.Literal('aborted'),
        Type.Literal('failed'),
        Type.Literal('pending'),
        Type.Literal('running'),
        Type.Literal('snapshotting'),
        Type.Literal('stopped'),
        Type.Literal('stopping'),
      ],
      { description: 'The status of the sandbox.', examples: ['running'] },
    ),
    stoppedAt: Type.Optional(
      Type.Number({
        description: 'The time when the sandbox was stopped, in milliseconds since the epoch.',
        examples: [1750344501629],
      }),
    ),
    stopReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('error'),
          Type.Literal('exited'),
          Type.Literal('requested'),
          Type.Literal('snapshot'),
          Type.Literal('timeout'),
        ],
        {
          description:
            'Why the sandbox stopped: `requested` for a stop requested through the API, `snapshot` for a stop to take a snapshot, `timeout` when the sandbox reached its timeout, `exited` when its main process exited on its own, and `error` when it failed or was stopped by the platform.',
          examples: ['requested'],
        },
      ),
    ),
    timeout: Type.Number({
      description: 'The maximum amount of time the sandbox will run for in milliseconds.',
      examples: [3600000],
    }),
    updatedAt: Type.Number({
      description: 'The last time the sandbox was updated, in milliseconds since the epoch.',
      examples: [1750344501629],
    }),
    vcpus: Type.Number({
      description: 'Number of vCPUs allocated to this sandbox.',
      examples: [2],
    }),
    workloadType: Type.Optional(
      Type.Union([Type.Literal('sandbox'), Type.Literal('v0')], {
        description: 'The workload type of this sandbox.',
      }),
    ),
  },
  {
    ref: 'Session',
    description:
      'This object contains information related to a Vercel Sandbox Session. v2 endpoints return "session" instead of "sandbox" as the response wrapper key.',
  },
)

export type Session = Static<typeof SessionSchema>

export const SnapshotSchema = Type.Object(
  {
    architecture: Type.Optional(
      Type.Union([Type.Literal('amd64'), Type.Literal('arm64')], {
        description: 'CPU architecture required to restore the snapshot.',
      }),
    ),
    createdAt: Type.Number({
      description: 'The time when the snapshot was created, in milliseconds since the epoch.',
      examples: [1750344501629],
    }),
    creationMethod: Type.Optional(
      Type.Union([Type.Literal('automatic'), Type.Literal('manual')], {
        description: 'The method used to create the snapshot.',
        examples: ['manual'],
      }),
    ),
    expiresAt: Type.Optional(
      Type.Number({
        description:
          'The time when the snapshot will expire, in milliseconds since the epoch. If not set, the snapshot does not have any expiration.',
        examples: [1750344501629],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier of the snapshot.',
      examples: ['snap_123a6c5209bc3778245d011443644c8d27dc2c50'],
    }),
    lastUsedAt: Type.Number({
      description:
        'The last time the snapshot was used (e.g. to resume or create a sandbox), in milliseconds since the epoch. Falls back to `createdAt` for older snapshots that predate this field.',
      examples: [1750344501629],
    }),
    parentId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the parent snapshot, if this snapshot was created from another snapshot.',
        examples: ['snap_parent123'],
      }),
    ),
    region: Type.Optional(
      Type.String({ description: 'The region where the snapshot is stored.', examples: ['iad1'] }),
    ),
    regions: Type.Optional(
      Type.Array(Type.String(), {
        description: 'The regions where the snapshot is available.',
        examples: [['iad1', 'sfo1']],
      }),
    ),
    sizeBytes: Type.Number({
      description: 'The size of the snapshot in bytes.',
      examples: [104857600],
    }),
    sourceSessionId: Type.String({
      description: 'The unique identifier of the session from which the snapshot was created.',
      examples: ['sbx_123a6c5209bc3778245d011443644c8d27dc2c50'],
    }),
    status: Type.Union([Type.Literal('created'), Type.Literal('deleted'), Type.Literal('failed')], {
      description: 'The status of the snapshot.',
      examples: ['created'],
    }),
    updatedAt: Type.Number({
      description: 'The last time the snapshot was updated, in milliseconds since the epoch.',
      examples: [1750344501629],
    }),
    workloadType: Type.Optional(
      Type.Union([Type.Literal('sandbox'), Type.Literal('v0')], {
        description: 'The workload type of this snapshot.',
      }),
    ),
  },
  {
    ref: 'Snapshot',
    description:
      'This object contains information related to a Snapshot of a Vercel Sandbox session (v2 API).',
  },
)

export type Snapshot = Static<typeof SnapshotSchema>

export const SessionCommandSchema = Type.Object(
  {
    args: Type.Array(Type.String(), {
      description: 'The arguments of the command.',
      examples: [['run', 'build']],
    }),
    cwd: Type.String({
      description: 'The current working directory of the command.',
      examples: ['/vercel/sandbox'],
    }),
    durationMs: Type.Optional(
      Type.Number({
        description: 'Duration of the command execution in milliseconds.',
        examples: [1234],
      }),
    ),
    exitCode: Type.Union([
      Type.Number({
        description:
          'The exit code of the command, or `null` if no exit code has been recorded. The exit code is recorded only when a request waits for the command to finish (`wait=true` when running or getting the command). Polling without `wait=true` returns `null` until such a request records it, even if the command has already finished.',
        examples: [0],
      }),
      Type.Null(),
    ]),
    id: Type.String({
      description: 'The ID of the command.',
      examples: ['cmd_123a6c5209bc3778245d011443644c8d27dc2c50'],
    }),
    name: Type.String({ description: 'The name of the command.', examples: ['npm'] }),
    sessionId: Type.String({
      description: 'The ID of the session associated with the command.',
      examples: ['sbx_123a6c5209bc3778245d011443644c8d27dc2c50'],
    }),
    startedAt: Type.Number({
      description: 'When the command was started, in milliseconds since the epoch.',
      examples: [1673123456789],
    }),
  },
  {
    ref: 'SessionCommand',
    description: 'This object represents a command run in a Vercel Sandbox session (v2 API).',
  },
)

export type SessionCommand = Static<typeof SessionCommandSchema>

export const InvitedTeamMemberSchema = Type.Object(
  {
    email: Type.String({
      description: 'The email of the invited user.',
      examples: ['john@user.co'],
    }),
    role: Type.Union(
      [
        Type.Literal('BILLING'),
        Type.Literal('CONTRIBUTOR'),
        Type.Literal('DEVELOPER'),
        Type.Literal('MEMBER'),
        Type.Literal('OWNER'),
        Type.Literal('SECURITY'),
        Type.Literal('VIEWER'),
        Type.Literal('VIEWER_FOR_PLUS'),
      ],
      { description: 'The role used for the invitation', examples: ['MEMBER'] },
    ),
    teamPermissions: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('AiGatewayBudgetManager'),
            Type.Literal('AiGatewayCredits'),
            Type.Literal('AiGatewaySettings'),
            Type.Literal('AiGatewayTranscriptsManager'),
            Type.Literal('AiGatewayTranscriptsViewer'),
            Type.Literal('AiGatewayUser'),
            Type.Literal('ConnectorManager'),
            Type.Literal('CreateProject'),
            Type.Literal('EnvVariableManager'),
            Type.Literal('EnvironmentManager'),
            Type.Literal('FullProductionDeployment'),
            Type.Literal('IntegrationManager'),
            Type.Literal('OrgAdmin'),
            Type.Literal('OrgViewer'),
            Type.Literal('UsageViewer'),
            Type.Literal('V0Builder'),
            Type.Literal('V0Chatter'),
            Type.Literal('V0Viewer'),
            Type.Literal('WorkflowDecryptor'),
          ],
          { description: 'The team permissions of the user', examples: [['CreateProject']] },
        ),
        { description: 'The team permissions of the user', examples: [['CreateProject']] },
      ),
    ),
    teamRoles: Type.Optional(
      Type.Array(
        Type.Union(
          [
            Type.Literal('BILLING'),
            Type.Literal('CONTRIBUTOR'),
            Type.Literal('DEVELOPER'),
            Type.Literal('MEMBER'),
            Type.Literal('OWNER'),
            Type.Literal('SECURITY'),
            Type.Literal('VIEWER'),
            Type.Literal('VIEWER_FOR_PLUS'),
          ],
          { description: 'The team roles of the user', examples: [['MEMBER']] },
        ),
        { description: 'The team roles of the user', examples: [['MEMBER']] },
      ),
    ),
    uid: Type.String({
      description: 'The ID of the invited user',
      examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'],
    }),
    username: Type.String({
      description: 'The username of the invited user',
      examples: ['john-doe'],
    }),
  },
  { ref: 'InvitedTeamMember', description: 'The member was successfully added to the team.' },
)

export type InvitedTeamMember = Static<typeof InvitedTeamMemberSchema>

export const TeamSchema = Type.Object(
  {
    apiKeysInvalidatedAt: Type.Optional(
      Type.Number({
        description:
          'Timestamp (ms) after which API keys created at or before this time are considered invalid for this team.',
      }),
    ),
    appTokensInvalidatedAt: Type.Optional(
      Type.Number({
        description:
          'Timestamp (ms) after which Vercel App tokens created at or before this time are considered invalid for this team.',
      }),
    ),
    avatar: Type.Union([
      Type.String({
        description: 'The ID of the file used as avatar for this Team.',
        examples: ['6eb07268bcfadd309905ffb1579354084c24655c'],
      }),
      Type.Null(),
    ]),
    billing: Type.Union([
      Type.Object(
        {
          plan: Type.Union([
            Type.Literal('enterprise'),
            Type.Literal('hobby'),
            Type.Literal('pro'),
          ]),
        },
        { description: "The team's billing plan." },
      ),
      Type.Null(),
    ]),
    connect: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
      }),
    ),
    createdAt: Type.Number({
      description: 'UNIX timestamp (in milliseconds) when the Team was created.',
      examples: [1630748523395],
    }),
    creatorId: Type.String({
      description: 'The ID of the user who created the Team.',
      examples: ['R6efeCJQ2HKXywuasPDc0fOWB'],
    }),
    defaultContinuousUsageKind: Type.Optional(
      Type.Union([Type.Literal('metered'), Type.Literal('unmetered')], {
        description:
          'Default continuous-usage billing kind for projects under this team. Absent means projects stay unmetered.',
      }),
    ),
    defaultDeploymentProtection: Type.Object(
      {
        passwordProtection: Type.Optional(
          Type.Union([Type.Object({ deploymentType: Type.String() }), Type.Null()]),
        ),
        ssoProtection: Type.Optional(
          Type.Union([Type.Object({ deploymentType: Type.String() }), Type.Null()]),
        ),
      },
      {
        description:
          'Deployment protection defaults for new projects in this team. When no Vercel Authentication default is saved, `ssoProtection` shows Standard Protection. An explicitly saved `null` remains disabled. Organization policy may override the team default during project creation.',
      },
    ),
    defaultExpirationSettings: Type.Optional(
      Type.Object(
        {
          deploymentsToKeep: Type.Optional(
            Type.Number({
              description:
                'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
            }),
          ),
          expirationDays: Type.Optional(
            Type.Number({
              description:
                'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
            }),
          ),
          expirationDaysCanceled: Type.Optional(
            Type.Number({
              description: 'Number of days to keep canceled deployments before soft deletion.',
            }),
          ),
          expirationDaysErrored: Type.Optional(
            Type.Number({
              description: 'Number of days to keep errored deployments before soft deletion.',
            }),
          ),
          expirationDaysProduction: Type.Optional(
            Type.Number({
              description: 'Number of days to keep production deployments before soft deletion.',
            }),
          ),
        },
        { description: 'Default deployment expiration settings for this team' },
      ),
    ),
    defaultPassport: Type.Optional(
      Type.Union([
        Type.Object(
          {
            connectorId: Type.String({
              description: 'Default Passport configuration for new projects in this team.',
            }),
            deploymentType: Type.Union(
              [
                Type.Literal('all'),
                Type.Literal('all_except_custom_domains'),
                Type.Literal('preview'),
                Type.Literal('prod_deployment_urls_and_all_previews'),
              ],
              { description: 'Default Passport configuration for new projects in this team.' },
            ),
          },
          { description: 'Default Passport configuration for new projects in this team.' },
        ),
        Type.Null(),
      ]),
    ),
    defaultProjectJobs: Type.Optional(
      Type.Object(
        {
          'flag-definitions-present': Type.Optional(
            Type.Object(
              {
                targets: Type.Array(Type.String(), {
                  description:
                    'Default job configuration applied to new projects created in this team.',
                }),
              },
              {
                description:
                  'Default job configuration applied to new projects created in this team.',
              },
            ),
          ),
          'health-check': Type.Optional(
            Type.Object(
              {
                targets: Type.Array(Type.String(), {
                  description:
                    'Default job configuration applied to new projects created in this team.',
                }),
              },
              {
                description:
                  'Default job configuration applied to new projects created in this team.',
              },
            ),
          ),
          lint: Type.Optional(
            Type.Object(
              {
                targets: Type.Array(Type.String(), {
                  description:
                    'Default job configuration applied to new projects created in this team.',
                }),
              },
              {
                description:
                  'Default job configuration applied to new projects created in this team.',
              },
            ),
          ),
          'mfe-config-present': Type.Optional(
            Type.Object(
              {
                targets: Type.Array(Type.String(), {
                  description:
                    'Default job configuration applied to new projects created in this team.',
                }),
              },
              {
                description:
                  'Default job configuration applied to new projects created in this team.',
              },
            ),
          ),
          typecheck: Type.Optional(
            Type.Object(
              {
                targets: Type.Array(Type.String(), {
                  description:
                    'Default job configuration applied to new projects created in this team.',
                }),
              },
              {
                description:
                  'Default job configuration applied to new projects created in this team.',
              },
            ),
          ),
        },
        { description: 'Default job configuration applied to new projects created in this team.' },
      ),
    ),
    defaultRoles: Type.Optional(
      Type.Object(
        {
          teamPermissions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('AiGatewayBudgetManager'),
                Type.Literal('AiGatewayCredits'),
                Type.Literal('AiGatewaySettings'),
                Type.Literal('AiGatewayTranscriptsManager'),
                Type.Literal('AiGatewayTranscriptsViewer'),
                Type.Literal('AiGatewayUser'),
                Type.Literal('ConnectorManager'),
                Type.Literal('CreateProject'),
                Type.Literal('EnvVariableManager'),
                Type.Literal('EnvironmentManager'),
                Type.Literal('FullProductionDeployment'),
                Type.Literal('IntegrationManager'),
                Type.Literal('OrgAdmin'),
                Type.Literal('OrgViewer'),
                Type.Literal('UsageViewer'),
                Type.Literal('V0Builder'),
                Type.Literal('V0Chatter'),
                Type.Literal('V0Viewer'),
                Type.Literal('WorkflowDecryptor'),
              ]),
            ),
          ),
          teamRoles: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('BILLING'),
                Type.Literal('CONTRIBUTOR'),
                Type.Literal('DEVELOPER'),
                Type.Literal('MEMBER'),
                Type.Literal('OWNER'),
                Type.Literal('SECURITY'),
                Type.Literal('VIEWER'),
                Type.Literal('VIEWER_FOR_PLUS'),
              ]),
            ),
          ),
        },
        { description: 'Default roles for the team.' },
      ),
    ),
    deploymentPolicy: Type.Optional(
      Type.Object(
        {
          deploymentSources: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  environments: Type.Array(
                    Type.Union([
                      Type.Object({
                        target: Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                        type: Type.Literal('system'),
                      }),
                      Type.Object({ environmentId: Type.String(), type: Type.Literal('custom') }),
                    ]),
                  ),
                  sources: Type.Array(
                    Type.Union(
                      [
                        Type.Literal('cli'),
                        Type.Literal('deploy-hook'),
                        Type.Literal('git'),
                        Type.Literal('integration'),
                        Type.Literal('rest-api'),
                        Type.Literal('v0'),
                      ],
                      {
                        description:
                          "Customer-configurable deployment sources. Every deploy classifies to exactly one. JSON schema in `packages/deployment-policy/schemas/body.ts` enumerates exactly these values. - `'git'` — git provider webhook. - `'cli'` — Vercel CLI (legacy classic-token CLI and SIWV CLI both). - `'rest-api'` — direct user/team-token REST upload. Does NOT cover deploy hooks, Marketplace integrations, or first-party app tokens. - `'deploy-hook'` — project deploy-hook URL. The URL is the credential. - `'integration'` — third-party Marketplace actor: Marketplace integration token, user-delegated OAuth from a Marketplace app, or an unrecognized third-party Vercel App. First-party Vercel Apps are never `'integration'`. - `'v0'` — the v0 product surface (entitlement-gated). v0 deploys through the CLI under the hood, but classifies as its own source so a team can allow or deny v0 independently of `'cli'`. First-party Vercel apps (Toolbar, etc.) classify as `'first-party'` — see `ClassifiedSource` in `./checks`. They're not in this union because they aren't customer-configurable; they bypass `checkDeploymentSources` entirely. v0 is intentionally NOT among them: like the CLI, it's a real product surface and is policy-controllable.",
                      },
                    ),
                  ),
                },
                { description: '`enabled: true` with empty `sources` is deny-all.' },
              ),
            ),
          ),
          gitSources: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
                  environments: Type.Array(
                    Type.Union([
                      Type.Object({
                        target: Type.Union([Type.Literal('preview'), Type.Literal('production')]),
                        type: Type.Literal('system'),
                      }),
                      Type.Object({ environmentId: Type.String(), type: Type.Literal('custom') }),
                    ]),
                  ),
                  sources: Type.Array(
                    Type.Union([
                      Type.Object(
                        {
                          org: Type.String(),
                          provider: Type.Union([Type.Literal('bitbucket'), Type.Literal('github')]),
                          repo: Type.Optional(Type.String()),
                        },
                        {
                          description:
                            "Allowlist entry for GitHub and Bitbucket, whose repos are identified by a flat `org`/`repo` (Bitbucket's workspace/owner maps to `org`, its repo slug to `repo`). Omit `repo` to match any repo in the org. Org is matched case-insensitively.",
                        },
                      ),
                      Type.Object(
                        {
                          namespace: Type.String(),
                          project: Type.Optional(Type.String()),
                          provider: Type.Literal('gitlab'),
                        },
                        {
                          description:
                            'Allowlist entry for GitLab, which uses nested groups rather than a flat org/repo. `namespace` is the full group path (e.g. `group` or `group/subgroup`); `project` is the leaf project name. Omit `project` to match any project under the namespace. Namespace is matched case-insensitively.',
                        },
                      ),
                    ]),
                  ),
                },
                { description: '`enabled: true` with empty `sources` is deny-all.' },
              ),
            ),
          ),
        },
        {
          description:
            'Composable deployment-time policy for the team. Used as the default for every project on the team, with optional per-project overrides on `project.deploymentPolicy`.',
        },
      ),
    ),
    deploymentStorageRollout: Type.Optional(
      Type.Object(
        {
          cohort: Type.Union([
            Type.Literal('already_metered'),
            Type.Literal('extreme'),
            Type.Literal('high'),
            Type.Literal('low'),
            Type.Literal('medium'),
            Type.Literal('medium_plus'),
            Type.Literal('metered_opt_in'),
          ]),
          meteredAt: Type.Optional(
            Type.Number({ description: 'When team-wide metering was recorded for this rollout.' }),
          ),
          meterReason: Type.Optional(
            Type.Union([
              Type.Literal('low_scheduled'),
              Type.Literal('medium_scheduled'),
              Type.Literal('retention_opt_out'),
            ]),
          ),
          retentionAppliedAt: Type.Optional(
            Type.Number({
              description: 'When the calendar retention-reduce migration applied 30d retention.',
            }),
          ),
          retentionOptOutAt: Type.Optional(
            Type.Number({
              description: 'When the customer chose "keep my retention" before reduce day.',
            }),
          ),
        },
        {
          description:
            'Pro deployment-storage pricing rollout cohort and milestones. Absent when the team has not been placed in a rollout cohort yet.',
        },
      ),
    ),
    description: Type.Union([
      Type.String({
        description: 'A short description of the Team.',
        examples: ['Our mission is to make cloud computing accessible to everyone.'],
      }),
      Type.Null(),
    ]),
    directorySyncSource: Type.Union(
      [Type.Literal('none'), Type.Literal('organization'), Type.Literal('team')],
      {
        description:
          'Directory Sync source, using existing local connection and organization authority rules.',
      },
    ),
    directorySyncType: Type.Optional(
      Type.String({
        description: 'Provider type of the directory selected by directorySyncSource.',
      }),
    ),
    disableRepositoryDispatchEvents: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'Default for projects in the team. When `true`, projects in this team will not emit GitHub repository-dispatch events on deployment events unless the project explicitly overrides this setting via `project.gitProviderOptions.disableRepositoryDispatchEvents`.',
      }),
    ),
    disjunctiveProductionSecretPolicy: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('default'), Type.Literal('off'), Type.Literal('on')], {
          description:
            'Require production secrets to use a different value than preview or development.',
        }),
        Type.Null(),
      ]),
    ),
    dpAccessRequestsMode: Type.Optional(
      Type.Union([Type.Literal('all'), Type.Literal('email-domain'), Type.Literal('none')], {
        description: 'Controls who can request access to protected deployments.',
      }),
    ),
    emailDomain: Type.Optional(
      Type.Union([
        Type.String({
          description:
            "Hostname that'll be matched with emails on sign-up to automatically join the Team.",
          examples: ['example.com'],
        }),
        Type.Null(),
      ]),
    ),
    enablePreviewFeedback: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('default'),
            Type.Literal('default-force'),
            Type.Literal('off'),
            Type.Literal('off-force'),
            Type.Literal('on'),
            Type.Literal('on-force'),
          ],
          { description: 'Whether toolbar is enabled on preview deployments' },
        ),
        Type.Null(),
      ]),
    ),
    enableProductionFeedback: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('default'),
            Type.Literal('default-force'),
            Type.Literal('off'),
            Type.Literal('off-force'),
            Type.Literal('on'),
            Type.Literal('on-force'),
          ],
          { description: 'Whether toolbar is enabled on production deployments' },
        ),
        Type.Null(),
      ]),
    ),
    hideIpAddresses: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(false), Type.Literal(true)], {
          description:
            'Indicates if IP addresses should be accessible in observability (o11y) tooling',
        }),
        Type.Null(),
      ]),
    ),
    hideIpAddressesInLogDrains: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal(false), Type.Literal(true)], {
          description: 'Indicates if IP addresses should be accessible in log drains',
        }),
        Type.Null(),
      ]),
    ),
    id: Type.String({
      description: "The Team's unique identifier.",
      examples: ['team_nllPyCtREAqxxdyFKbbMDlxd'],
    }),
    integrationTokensInvalidatedAt: Type.Optional(
      Type.Number({
        description:
          'Timestamp (ms) after which integration tokens created at or before this time are considered invalid for this team.',
      }),
    ),
    inviteCode: Type.Optional(
      Type.String({
        description: 'Code that can be used to join this Team. Only visible to Team owners.',
        examples: ['hasihf9e89'],
      }),
    ),
    ipBuckets: Type.Optional(
      Type.Array(
        Type.Object({
          bucket: Type.String(),
          default: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
          supportUntil: Type.Optional(Type.Number()),
        }),
      ),
    ),
    limited: Type.Literal(false, {
      description:
        'Property indicating that this Team data contains full information. Limited Team data has `limited: true`.',
    }),
    membership: Type.Optional(
      Type.Object(
        {
          accessRequestedAt: Type.Optional(Type.Number()),
          confirmed: Type.Literal(true),
          created: Type.Number(),
          createdAt: Type.Number(),
          entitlements: Type.Optional(Type.Array(Type.Object({ entitlement: Type.String() }))),
          isOrgBackingTeamMembership: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)]),
          ),
          joinedFrom: Type.Optional(
            Type.Object({
              commitId: Type.Optional(Type.String()),
              dsyncConnectedAt: Type.Optional(Type.Number()),
              dsyncUserId: Type.Optional(Type.String()),
              gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
              gitUserLogin: Type.Optional(Type.String()),
              idpUserId: Type.Optional(Type.String()),
              origin: Type.Union([
                Type.Literal('account-update'),
                Type.Literal('bitbucket'),
                Type.Literal('dsync'),
                Type.Literal('feedback'),
                Type.Literal('github'),
                Type.Literal('gitlab'),
                Type.Literal('import'),
                Type.Literal('link'),
                Type.Literal('mail'),
                Type.Literal('nsnb-auto-approve'),
                Type.Literal('nsnb-hobby-upgrade'),
                Type.Literal('nsnb-invite'),
                Type.Literal('nsnb-redeploy'),
                Type.Literal('nsnb-redeploy-attribution-card'),
                Type.Literal('nsnb-request-access'),
                Type.Literal('nsnb-viewer-upgrade'),
                Type.Literal('org-admin-sync'),
                Type.Literal('organization-teams'),
                Type.Literal('saml'),
                Type.Literal('teams'),
              ]),
              repoId: Type.Optional(Type.String()),
              repoPath: Type.Optional(Type.String()),
              ssoConnectedAt: Type.Optional(Type.Number()),
              ssoIdFingerprint: Type.Optional(
                Type.String({
                  description: 'How `ssoUserId` and `idpUserId` were made; absent when unknown.',
                }),
              ),
              ssoUserId: Type.Optional(Type.String()),
            }),
          ),
          organizationId: Type.Optional(Type.String()),
          role: Type.Union([
            Type.Literal('BILLING'),
            Type.Literal('CONTRIBUTOR'),
            Type.Literal('DEVELOPER'),
            Type.Literal('MEMBER'),
            Type.Literal('OWNER'),
            Type.Literal('SECURITY'),
            Type.Literal('VIEWER'),
            Type.Literal('VIEWER_FOR_PLUS'),
          ]),
          teamId: Type.Optional(Type.String()),
          teamPermissions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('AiGatewayBudgetManager'),
                Type.Literal('AiGatewayCredits'),
                Type.Literal('AiGatewaySettings'),
                Type.Literal('AiGatewayTranscriptsManager'),
                Type.Literal('AiGatewayTranscriptsViewer'),
                Type.Literal('AiGatewayUser'),
                Type.Literal('ConnectorManager'),
                Type.Literal('CreateProject'),
                Type.Literal('EnvVariableManager'),
                Type.Literal('EnvironmentManager'),
                Type.Literal('FullProductionDeployment'),
                Type.Literal('IntegrationManager'),
                Type.Literal('OrgAdmin'),
                Type.Literal('OrgViewer'),
                Type.Literal('UsageViewer'),
                Type.Literal('V0Builder'),
                Type.Literal('V0Chatter'),
                Type.Literal('V0Viewer'),
                Type.Literal('WorkflowDecryptor'),
              ]),
            ),
          ),
          teamRoles: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('BILLING'),
                Type.Literal('CONTRIBUTOR'),
                Type.Literal('DEVELOPER'),
                Type.Literal('MEMBER'),
                Type.Literal('OWNER'),
                Type.Literal('SECURITY'),
                Type.Literal('VIEWER'),
                Type.Literal('VIEWER_FOR_PLUS'),
              ]),
            ),
          ),
          uid: Type.Optional(Type.String()),
        },
        { description: 'The membership of the authenticated User in relation to the Team.' },
      ),
    ),
    name: Type.Union([
      Type.String({
        description: 'Name associated with the Team account, or `null` if none has been provided.',
        examples: ['My Team'],
      }),
      Type.Null(),
    ]),
    nsnbConfig: Type.Optional(
      Type.Object(
        {
          preference: Type.Union([
            Type.Literal('auto-approval'),
            Type.Literal('block'),
            Type.Literal('manual-approval'),
          ]),
        },
        { description: 'NSNB configuration for the team.' },
      ),
    ),
    orgRootTeamId: Type.Optional(
      Type.String({
        description:
          'Best-effort ID of the organization’s root billing team. When present, compare `orgRootTeamId === id` to identify the root team. It may be omitted even when `parentId` is set if organization resolution fails or the referenced organization is missing. Always omitted for non-organization teams.',
        examples: ['team_nllPyCtREAqxxdyFKbbMDlxd'],
      }),
    ),
    parentId: Type.Optional(
      Type.String({
        description:
          "The organizationId for teams that belong to an organization (set on both the organization's root team and its child teams).",
        examples: ['org_nllPyCtREAqxxdyFKbbMDlxd'],
      }),
    ),
    personalAccessTokensInvalidatedAt: Type.Optional(
      Type.Number({
        description:
          'Timestamp (ms) after which personal access tokens created at or before this time are considered invalid for this team.',
      }),
    ),
    platform: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Whether the team is a platform team.',
        examples: [true],
      }),
    ),
    previewDeploymentSuffix: Type.Optional(
      Type.Union([
        Type.String({
          description: 'The hostname that is current set as preview deployment suffix.',
          examples: ['example.dev'],
        }),
        Type.Null(),
      ]),
    ),
    remoteCaching: Type.Optional(
      Type.Object(
        { enabled: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])) },
        { description: 'Is remote caching enabled for this team' },
      ),
    ),
    requireVerifiedCommits: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'When enabled, all projects in the team require commits to be signed and verified by the git provider before deployments will be created. Projects may override this via `project.gitProviderOptions.requireVerifiedCommits` (gated by `Project:Update`).',
      }),
    ),
    resourceConfig: Type.Optional(
      Type.Object({
        blobStores: Type.Optional(
          Type.Number({ description: 'The maximum number of blob stores an account can create.' }),
        ),
        buildEntitlements: Type.Optional(
          Type.Object({
            enhancedBuilds: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])),
          }),
        ),
        buildMachine: Type.Optional(
          Type.Object(
            {
              default: Type.Optional(
                Type.Union(
                  [
                    Type.Literal('basic'),
                    Type.Literal('elastic'),
                    Type.Literal('enhanced'),
                    Type.Literal('standard'),
                    Type.Literal('turbo'),
                  ],
                  { description: 'Default build machine type for new builds' },
                ),
              ),
            },
            { description: 'Build machine configuration' },
          ),
        ),
        concurrentBuilds: Type.Optional(
          Type.Number({ description: 'The total amount of concurrent builds that can be used.' }),
        ),
        customEnvironmentsPerProject: Type.Optional(
          Type.Number({
            description: 'The maximum number of custom environments allowed per project.',
          }),
        ),
        edgeConfigs: Type.Optional(
          Type.Number({ description: 'The maximum number of edge configs an account can create.' }),
        ),
        edgeConfigSize: Type.Optional(
          Type.Number({
            description:
              'The maximum size in kilobytes of a Global Config. Only specified if a custom limit is set.',
          }),
        ),
        elasticConcurrencyEnabled: Type.Optional(
          Type.Union([Type.Literal(false), Type.Literal(true)], {
            description:
              'Whether every build for this team / user has elastic concurrency enabled automatically.',
          }),
        ),
        kvDatabases: Type.Optional(
          Type.Number({ description: 'The maximum number of kv databases an account can create.' }),
        ),
        postgresDatabases: Type.Optional(
          Type.Number({
            description: 'The maximum number of postgres databases an account can create.',
          }),
        ),
        serverlessFunctionMaxMemorySize: Type.Optional(
          Type.Number({
            description:
              'The maximum memory size (in MB) for a serverless function. Only specified if a custom limit is set.',
          }),
        ),
      }),
    ),
    saml: Type.Optional(
      Type.Object(
        {
          connection: Type.Optional(
            Type.Object(
              {
                connectedAt: Type.Number({
                  description:
                    'Timestamp (in milliseconds) of when the configuration was connected.',
                  examples: [1611796915677],
                }),
                lastReceivedWebhookEvent: Type.Optional(
                  Type.Number({
                    description:
                      'Timestamp (in milliseconds) of when the last webhook event was received from WorkOS.',
                    examples: [1611796915677],
                  }),
                ),
                lastSyncedAt: Type.Optional(
                  Type.Number({
                    description:
                      'Timestamp (in milliseconds) of when the last directory sync was performed.',
                    examples: [1611796915677],
                  }),
                ),
                state: Type.String({
                  description: 'Current state of the connection.',
                  examples: ['active'],
                }),
                syncState: Type.Optional(
                  Type.Union([Type.Literal('ACTIVE'), Type.Literal('SETUP')], {
                    description:
                      "Controls whether directory sync events are processed. - 'SETUP': Directory connected but role mappings not yet configured. Events are acknowledged but not processed. - 'ACTIVE': Fully configured. Events are processed normally. - undefined: Legacy directory (pre-feature), treat as 'ACTIVE' for backwards compatibility.",
                  }),
                ),
                type: Type.String({
                  description: 'The Identity Provider "type", for example Okta.',
                  examples: ['OktaSAML'],
                }),
                status: Type.String(),
              },
              { description: 'Information for the SAML Single Sign-On configuration.' },
            ),
          ),
          defaultRedirectUri: Type.Optional(
            Type.Union(
              [Type.Literal('v0.app'), Type.Literal('v0.dev'), Type.Literal('vercel.com')],
              {
                description:
                  'The default redirect URI to use after successful SAML authentication.',
              },
            ),
          ),
          directory: Type.Optional(
            Type.Object(
              {
                connectedAt: Type.Number({
                  description:
                    'Timestamp (in milliseconds) of when the configuration was connected.',
                  examples: [1611796915677],
                }),
                lastReceivedWebhookEvent: Type.Optional(
                  Type.Number({
                    description:
                      'Timestamp (in milliseconds) of when the last webhook event was received from WorkOS.',
                    examples: [1611796915677],
                  }),
                ),
                lastSyncedAt: Type.Optional(
                  Type.Number({
                    description:
                      'Timestamp (in milliseconds) of when the last directory sync was performed.',
                    examples: [1611796915677],
                  }),
                ),
                state: Type.String({
                  description: 'Current state of the connection.',
                  examples: ['active'],
                }),
                syncState: Type.Optional(
                  Type.Union([Type.Literal('ACTIVE'), Type.Literal('SETUP')], {
                    description:
                      "Controls whether directory sync events are processed. - 'SETUP': Directory connected but role mappings not yet configured. Events are acknowledged but not processed. - 'ACTIVE': Fully configured. Events are processed normally. - undefined: Legacy directory (pre-feature), treat as 'ACTIVE' for backwards compatibility.",
                  }),
                ),
                type: Type.String({
                  description: 'The Identity Provider "type", for example Okta.',
                  examples: ['OktaSAML'],
                }),
              },
              { description: 'Information for the Directory Sync configuration.' },
            ),
          ),
          enforced: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description:
              "When `true`, interactions with the Team **must** be done with an authentication token that has been authenticated with the Team's SAML Single Sign-On provider.",
          }),
          roles: Type.Optional(
            Type.Record(
              Type.String(),
              Type.Union([
                Type.Object(
                  { accessGroupId: Type.String() },
                  {
                    description:
                      'When "Directory Sync" is configured, this object contains a mapping of which Directory Group (by ID) should be assigned to which Vercel Team roles and permissions, or an access group. Bare team roles are deprecated in favor of DirectorySyncRolesMapping.',
                  },
                ),
                Type.Object(
                  {
                    teamPermissions: Type.Optional(
                      Type.Array(
                        Type.Union([
                          Type.Literal('AiGatewayBudgetManager'),
                          Type.Literal('AiGatewayCredits'),
                          Type.Literal('AiGatewaySettings'),
                          Type.Literal('AiGatewayTranscriptsManager'),
                          Type.Literal('AiGatewayTranscriptsViewer'),
                          Type.Literal('AiGatewayUser'),
                          Type.Literal('ConnectorManager'),
                          Type.Literal('CreateProject'),
                          Type.Literal('EnvVariableManager'),
                          Type.Literal('EnvironmentManager'),
                          Type.Literal('FullProductionDeployment'),
                          Type.Literal('IntegrationManager'),
                          Type.Literal('OrgAdmin'),
                          Type.Literal('OrgViewer'),
                          Type.Literal('UsageViewer'),
                          Type.Literal('V0Builder'),
                          Type.Literal('V0Chatter'),
                          Type.Literal('V0Viewer'),
                          Type.Literal('WorkflowDecryptor'),
                        ]),
                      ),
                    ),
                    teamRoles: Type.Array(
                      Type.Union([
                        Type.Literal('BILLING'),
                        Type.Literal('CONTRIBUTOR'),
                        Type.Literal('DEVELOPER'),
                        Type.Literal('MEMBER'),
                        Type.Literal('OWNER'),
                        Type.Literal('SECURITY'),
                        Type.Literal('VIEWER'),
                        Type.Literal('VIEWER_FOR_PLUS'),
                      ]),
                    ),
                  },
                  {
                    description:
                      'When "Directory Sync" is configured, this object contains a mapping of which Directory Group (by ID) should be assigned to which Vercel Team roles and permissions, or an access group. Bare team roles are deprecated in favor of DirectorySyncRolesMapping.',
                  },
                ),
                Type.Union([
                  Type.Literal('BILLING'),
                  Type.Literal('CONTRIBUTOR'),
                  Type.Literal('DEVELOPER'),
                  Type.Literal('MEMBER'),
                  Type.Literal('OWNER'),
                  Type.Literal('SECURITY'),
                  Type.Literal('VIEWER'),
                  Type.Literal('VIEWER_FOR_PLUS'),
                ]),
              ]),
              {
                description:
                  'When "Directory Sync" is configured, this object contains a mapping of which Directory Group (by ID) should be assigned to which Vercel Team roles and permissions, or an access group. Bare team roles are deprecated in favor of DirectorySyncRolesMapping.',
              },
            ),
          ),
        },
        {
          description:
            'When "Single Sign-On (SAML)" is configured, this object contains information regarding the configuration of the Identity Provider (IdP).',
        },
      ),
    ),
    sensitiveEnvironmentVariablePolicy: Type.Optional(
      Type.Union([
        Type.Union([Type.Literal('default'), Type.Literal('off'), Type.Literal('on')], {
          description: 'Sensitive environment variable policy for this team',
        }),
        Type.Null(),
      ]),
    ),
    slug: Type.String({
      description: "The Team's slug, which is unique across the Vercel platform.",
      examples: ['my-team'],
    }),
    stagingPrefix: Type.String({
      description: 'The prefix that is prepended to automatic aliases.',
    }),
    strictConnectors: Type.Optional(
      Type.Object(
        {
          enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
          updatedAt: Type.Number(),
        },
        {
          description:
            'When enabled, creating and managing connectors requires Owner role or the ConnectorManager permission.',
        },
      ),
    ),
    strictDeploymentProtectionSettings: Type.Optional(
      Type.Object(
        {
          enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
          updatedAt: Type.Number(),
        },
        {
          description:
            'When enabled, deployment protection settings require stricter permissions (owner-only).',
        },
      ),
    ),
    strictPasswordProtectionSettings: Type.Optional(
      Type.Object(
        {
          enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
          updatedAt: Type.Number(),
        },
        {
          description:
            'When enabled, adding, changing, or removing project password protection requires Owner role.',
        },
      ),
    ),
    strictShareableLinks: Type.Optional(
      Type.Object(
        {
          enabled: Type.Union([Type.Literal(false), Type.Literal(true)]),
          updatedAt: Type.Number(),
        },
        { description: 'When enabled, creating shareable links requires Owner role.' },
      ),
    ),
    updatedAt: Type.Number({
      description: 'Timestamp (in milliseconds) of when the Team was last updated.',
      examples: [1611796915677],
    }),
  },
  { ref: 'Team', description: 'Data representing a Team.' },
)

export type Team = Static<typeof TeamSchema>

export const TeamLimitedSchema = Type.Object(
  {
    avatar: Type.Union([
      Type.String({
        description: 'The ID of the file used as avatar for this Team.',
        examples: ['6eb07268bcfadd309905ffb1579354084c24655c'],
      }),
      Type.Null(),
    ]),
    createdAt: Type.Number({
      description: 'UNIX timestamp (in milliseconds) when the Team was created.',
      examples: [1630748523395],
    }),
    directorySyncSource: Type.Union(
      [Type.Literal('none'), Type.Literal('organization'), Type.Literal('team')],
      {
        description:
          'Directory Sync source, using existing local connection and organization authority rules.',
      },
    ),
    directorySyncType: Type.Optional(
      Type.String({
        description: 'Provider type of the directory selected by directorySyncSource.',
      }),
    ),
    id: Type.String({
      description: "The Team's unique identifier.",
      examples: ['team_nllPyCtREAqxxdyFKbbMDlxd'],
    }),
    limited: Type.Literal(true, {
      description:
        "Property indicating that this Team data contains only limited information, due to the authentication token missing privileges to read the full Team data or due to team having MFA enforced and the user not having MFA enabled. Re-login with the Team's configured SAML Single Sign-On provider in order to upgrade the authentication token with the necessary privileges.",
    }),
    limitedBy: Type.Array(
      Type.Union([Type.Literal('invalidated'), Type.Literal('mfa'), Type.Literal('scope')]),
    ),
    membership: Type.Optional(
      Type.Object(
        {
          accessRequestedAt: Type.Optional(Type.Number()),
          confirmed: Type.Literal(true),
          created: Type.Number(),
          createdAt: Type.Number(),
          entitlements: Type.Optional(Type.Array(Type.Object({ entitlement: Type.String() }))),
          isOrgBackingTeamMembership: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)]),
          ),
          joinedFrom: Type.Optional(
            Type.Object({
              commitId: Type.Optional(Type.String()),
              dsyncConnectedAt: Type.Optional(Type.Number()),
              dsyncUserId: Type.Optional(Type.String()),
              gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
              gitUserLogin: Type.Optional(Type.String()),
              idpUserId: Type.Optional(Type.String()),
              origin: Type.Union([
                Type.Literal('account-update'),
                Type.Literal('bitbucket'),
                Type.Literal('dsync'),
                Type.Literal('feedback'),
                Type.Literal('github'),
                Type.Literal('gitlab'),
                Type.Literal('import'),
                Type.Literal('link'),
                Type.Literal('mail'),
                Type.Literal('nsnb-auto-approve'),
                Type.Literal('nsnb-hobby-upgrade'),
                Type.Literal('nsnb-invite'),
                Type.Literal('nsnb-redeploy'),
                Type.Literal('nsnb-redeploy-attribution-card'),
                Type.Literal('nsnb-request-access'),
                Type.Literal('nsnb-viewer-upgrade'),
                Type.Literal('org-admin-sync'),
                Type.Literal('organization-teams'),
                Type.Literal('saml'),
                Type.Literal('teams'),
              ]),
              repoId: Type.Optional(Type.String()),
              repoPath: Type.Optional(Type.String()),
              ssoConnectedAt: Type.Optional(Type.Number()),
              ssoIdFingerprint: Type.Optional(
                Type.String({
                  description: 'How `ssoUserId` and `idpUserId` were made; absent when unknown.',
                }),
              ),
              ssoUserId: Type.Optional(Type.String()),
            }),
          ),
          organizationId: Type.Optional(Type.String()),
          role: Type.Union([
            Type.Literal('BILLING'),
            Type.Literal('CONTRIBUTOR'),
            Type.Literal('DEVELOPER'),
            Type.Literal('MEMBER'),
            Type.Literal('OWNER'),
            Type.Literal('SECURITY'),
            Type.Literal('VIEWER'),
            Type.Literal('VIEWER_FOR_PLUS'),
          ]),
          teamId: Type.Optional(Type.String()),
          teamPermissions: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('AiGatewayBudgetManager'),
                Type.Literal('AiGatewayCredits'),
                Type.Literal('AiGatewaySettings'),
                Type.Literal('AiGatewayTranscriptsManager'),
                Type.Literal('AiGatewayTranscriptsViewer'),
                Type.Literal('AiGatewayUser'),
                Type.Literal('ConnectorManager'),
                Type.Literal('CreateProject'),
                Type.Literal('EnvVariableManager'),
                Type.Literal('EnvironmentManager'),
                Type.Literal('FullProductionDeployment'),
                Type.Literal('IntegrationManager'),
                Type.Literal('OrgAdmin'),
                Type.Literal('OrgViewer'),
                Type.Literal('UsageViewer'),
                Type.Literal('V0Builder'),
                Type.Literal('V0Chatter'),
                Type.Literal('V0Viewer'),
                Type.Literal('WorkflowDecryptor'),
              ]),
            ),
          ),
          teamRoles: Type.Optional(
            Type.Array(
              Type.Union([
                Type.Literal('BILLING'),
                Type.Literal('CONTRIBUTOR'),
                Type.Literal('DEVELOPER'),
                Type.Literal('MEMBER'),
                Type.Literal('OWNER'),
                Type.Literal('SECURITY'),
                Type.Literal('VIEWER'),
                Type.Literal('VIEWER_FOR_PLUS'),
              ]),
            ),
          ),
          uid: Type.Optional(Type.String()),
        },
        { description: 'The membership of the authenticated User in relation to the Team.' },
      ),
    ),
    name: Type.Union([
      Type.String({
        description: 'Name associated with the Team account, or `null` if none has been provided.',
        examples: ['My Team'],
      }),
      Type.Null(),
    ]),
    orgRootTeamId: Type.Optional(
      Type.String({
        description:
          'Best-effort ID of the organization’s root billing team. When present, compare `orgRootTeamId === id` to identify the root team. It may be omitted even when `parentId` is set if organization resolution fails or the referenced organization is missing. Always omitted for non-organization teams.',
        examples: ['team_nllPyCtREAqxxdyFKbbMDlxd'],
      }),
    ),
    parentId: Type.Optional(
      Type.String({
        description:
          "The organizationId for teams that belong to an organization (set on both the organization's root team and its child teams).",
        examples: ['org_nllPyCtREAqxxdyFKbbMDlxd'],
      }),
    ),
    saml: Type.Optional(
      Type.Object(
        {
          connection: Type.Optional(
            Type.Object(
              {
                connectedAt: Type.Number({
                  description:
                    'Timestamp (in milliseconds) of when the configuration was connected.',
                  examples: [1611796915677],
                }),
                lastReceivedWebhookEvent: Type.Optional(
                  Type.Number({
                    description:
                      'Timestamp (in milliseconds) of when the last webhook event was received from WorkOS.',
                    examples: [1611796915677],
                  }),
                ),
                lastSyncedAt: Type.Optional(
                  Type.Number({
                    description:
                      'Timestamp (in milliseconds) of when the last directory sync was performed.',
                    examples: [1611796915677],
                  }),
                ),
                state: Type.String({
                  description: 'Current state of the connection.',
                  examples: ['active'],
                }),
                syncState: Type.Optional(
                  Type.Union([Type.Literal('ACTIVE'), Type.Literal('SETUP')], {
                    description:
                      "Controls whether directory sync events are processed. - 'SETUP': Directory connected but role mappings not yet configured. Events are acknowledged but not processed. - 'ACTIVE': Fully configured. Events are processed normally. - undefined: Legacy directory (pre-feature), treat as 'ACTIVE' for backwards compatibility.",
                  }),
                ),
                type: Type.String({
                  description: 'The Identity Provider "type", for example Okta.',
                  examples: ['OktaSAML'],
                }),
                status: Type.String(),
              },
              { description: 'Information for the SAML Single Sign-On configuration.' },
            ),
          ),
          directory: Type.Optional(
            Type.Object(
              {
                connectedAt: Type.Number({
                  description:
                    'Timestamp (in milliseconds) of when the configuration was connected.',
                  examples: [1611796915677],
                }),
                lastReceivedWebhookEvent: Type.Optional(
                  Type.Number({
                    description:
                      'Timestamp (in milliseconds) of when the last webhook event was received from WorkOS.',
                    examples: [1611796915677],
                  }),
                ),
                lastSyncedAt: Type.Optional(
                  Type.Number({
                    description:
                      'Timestamp (in milliseconds) of when the last directory sync was performed.',
                    examples: [1611796915677],
                  }),
                ),
                state: Type.String({
                  description: 'Current state of the connection.',
                  examples: ['active'],
                }),
                syncState: Type.Optional(
                  Type.Union([Type.Literal('ACTIVE'), Type.Literal('SETUP')], {
                    description:
                      "Controls whether directory sync events are processed. - 'SETUP': Directory connected but role mappings not yet configured. Events are acknowledged but not processed. - 'ACTIVE': Fully configured. Events are processed normally. - undefined: Legacy directory (pre-feature), treat as 'ACTIVE' for backwards compatibility.",
                  }),
                ),
                type: Type.String({
                  description: 'The Identity Provider "type", for example Okta.',
                  examples: ['OktaSAML'],
                }),
              },
              { description: 'Information for the Directory Sync configuration.' },
            ),
          ),
          enforced: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description:
              "When `true`, interactions with the Team **must** be done with an authentication token that has been authenticated with the Team's SAML Single Sign-On provider.",
          }),
        },
        {
          description:
            'When "Single Sign-On (SAML)" is configured, this object contains information that allows the client-side to identify whether or not this Team has SAML enforced.',
        },
      ),
    ),
    slug: Type.String({
      description: "The Team's slug, which is unique across the Vercel platform.",
      examples: ['my-team'],
    }),
  },
  {
    ref: 'TeamLimited',
    description:
      'A limited form of data representing a Team, due to the authentication token missing privileges to read the full Team data.',
  },
)

export type TeamLimited = Static<typeof TeamLimitedSchema>

export const AuthTokenSchema = Type.Object(
  {
    activeAt: Type.Number({
      description: 'Timestamp (in milliseconds) of when the token was most recently used.',
      examples: [1632816536002],
    }),
    createdAt: Type.Number({
      description: 'Timestamp (in milliseconds) of when the token was created.',
      examples: [1632816536002],
    }),
    expiresAt: Type.Optional(
      Type.Number({
        description: 'Timestamp (in milliseconds) of when the token expires.',
        examples: [1632816536002],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier of the token.',
      examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
    }),
    kind: Type.Union(
      [
        Type.Literal('access-token'),
        Type.Literal('app'),
        Type.Literal('other'),
        Type.Literal('sign-in-session'),
      ],
      { description: 'The user-facing kind of the token.', examples: ['access-token'] },
    ),
    leakedAt: Type.Optional(
      Type.Number({
        description: 'Timestamp (in milliseconds) of when the token was marked as leaked.',
        examples: [1632816536002],
      }),
    ),
    leakedUrl: Type.Optional(
      Type.String({ description: 'URL where the token was discovered as leaked.' }),
    ),
    name: Type.String({ description: 'The human-readable name of the token.' }),
    origin: Type.Optional(
      Type.String({
        description: 'The origin of how the token was created.',
        examples: ['github'],
      }),
    ),
    prefix: Type.Optional(
      Type.String({
        description: "The token's prefix, for identification purposes.",
        examples: ['vcp_'],
      }),
    ),
    revokedAt: Type.Optional(
      Type.Number({
        description: 'Timestamp (in milliseconds) of when the token was revoked.',
        examples: [1632816536002],
      }),
    ),
    scopes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              createdAt: Type.Number(),
              expiresAt: Type.Optional(Type.Number()),
              origin: Type.Optional(
                Type.Union([
                  Type.Literal('app'),
                  Type.Literal('apple'),
                  Type.Literal('bitbucket'),
                  Type.Literal('chatgpt'),
                  Type.Literal('claude'),
                  Type.Literal('email'),
                  Type.Literal('emu'),
                  Type.Literal('github'),
                  Type.Literal('github-webhook'),
                  Type.Literal('gitlab'),
                  Type.Literal('google'),
                  Type.Literal('invite'),
                  Type.Literal('manual'),
                  Type.Literal('otp'),
                  Type.Literal('passkey'),
                  Type.Literal('saml'),
                  Type.Literal('sms'),
                  Type.Literal('token-exchange-oidc'),
                ]),
              ),
              sudo: Type.Optional(
                Type.Object({
                  expiresAt: Type.Number(),
                  origin: Type.Union(
                    [
                      Type.Literal('email-otp'),
                      Type.Literal('otp'),
                      Type.Literal('recovery-code'),
                      Type.Literal('totp'),
                      Type.Literal('webauthn'),
                    ],
                    { description: 'Possible step-up auth origins' },
                  ),
                  verifiedAt: Type.Optional(Type.Number()),
                }),
              ),
              type: Type.Literal('user'),
            },
            { description: 'The access scopes granted to the token.' },
          ),
          Type.Object(
            {
              createdAt: Type.Number(),
              expiresAt: Type.Optional(Type.Number()),
              origin: Type.Optional(
                Type.Union([
                  Type.Literal('app'),
                  Type.Literal('apple'),
                  Type.Literal('bitbucket'),
                  Type.Literal('chatgpt'),
                  Type.Literal('claude'),
                  Type.Literal('email'),
                  Type.Literal('emu'),
                  Type.Literal('github'),
                  Type.Literal('github-webhook'),
                  Type.Literal('gitlab'),
                  Type.Literal('google'),
                  Type.Literal('invite'),
                  Type.Literal('manual'),
                  Type.Literal('otp'),
                  Type.Literal('passkey'),
                  Type.Literal('saml'),
                  Type.Literal('sms'),
                  Type.Literal('token-exchange-oidc'),
                ]),
              ),
              teamId: Type.String(),
              type: Type.Literal('team'),
            },
            { description: 'The access scopes granted to the token.' },
          ),
        ]),
        { description: 'The access scopes granted to the token.' },
      ),
    ),
    suffix: Type.Optional(
      Type.String({
        description: 'The last few characters of the token, for identification purposes.',
        examples: ['abc123'],
      }),
    ),
    type: Type.String({ description: 'The type of the token.', examples: ['oauth2-token'] }),
  },
  { ref: 'AuthToken', description: 'Authentication token metadata.' },
)

export type AuthToken = Static<typeof AuthTokenSchema>

export const AuthUserSchema = Type.Object(
  {
    accountUpdateContext: Type.Optional(
      Type.Object(
        {
          canOptOut: Type.Union([Type.Literal(false), Type.Literal(true)], {
            description: 'Whether this user can cancel their optional Account Update flow.',
          }),
          managedTeams: Type.Array(
            Type.Object({
              avatar: Type.Union([Type.String(), Type.Null()]),
              name: Type.String(),
              slug: Type.String(),
              teamId: Type.String(),
              workEmail: Type.String(),
            }),
          ),
          organization: Type.Optional(
            Type.Object({ id: Type.String(), name: Type.String(), slug: Type.String() }),
          ),
          orphanSsoTeam: Type.Optional(
            Type.Object(
              {
                avatar: Type.Union([Type.String(), Type.Null()]),
                name: Type.String(),
                slug: Type.String(),
                teamId: Type.String(),
              },
              {
                description:
                  'Orphans only: the team whose Directory Sync invite SSO sign-in redeems for a managed account once Update Account is complete.',
              },
            ),
          ),
          verifiedEmuDomains: Type.Array(Type.String()),
        },
        {
          description:
            "Context for the Update Account screen. Present only when `isAccountUpdateRequired` is true. `managedTeams` is empty for orphan mode (user matches an EMU domain but is not on the team). When the teams the user must complete Update Account for include an organization's backing team, that team is listed as the organization, followed by the organization's Enterprise Managed root and child teams the user is a member of, including through Directory Sync group mappings.",
        },
      ),
    ),
    activeDashboardViews: Type.Optional(
      Type.Array(
        Type.Object(
          {
            favoritesViewPreference: Type.Optional(
              Type.Union([Type.Union([Type.Literal('closed'), Type.Literal('open')]), Type.Null()]),
            ),
            recentsViewPreference: Type.Optional(
              Type.Union([Type.Union([Type.Literal('closed'), Type.Literal('open')]), Type.Null()]),
            ),
            scopeId: Type.String(),
            viewPreference: Type.Optional(
              Type.Union([Type.Union([Type.Literal('cards'), Type.Literal('list')]), Type.Null()]),
            ),
          },
          { description: 'set of dashboard view preferences (cards or list) per scopeId' },
        ),
        { description: 'set of dashboard view preferences (cards or list) per scopeId' },
      ),
    ),
    avatar: Type.Union([
      Type.String({
        description:
          'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
        examples: ['22cb30c85ff45ac4c72de8981500006b28114aa1'],
      }),
      Type.Null(),
    ]),
    billing: Type.Union([
      Type.Object(
        {},
        {
          description: 'An object containing billing infomation associated with the User account.',
        },
      ),
      Type.Null(),
    ]),
    createdAt: Type.Number({
      description: 'UNIX timestamp (in milliseconds) when the User account was created.',
      examples: [1630748523395],
    }),
    dataCache: Type.Optional(
      Type.Object(
        {
          excessBillingEnabled: Type.Optional(
            Type.Union([Type.Literal(false), Type.Literal(true)]),
          ),
        },
        { description: 'data cache settings' },
      ),
    ),
    defaultTeamId: Type.Union([
      Type.String({ description: "The user's default team." }),
      Type.Null(),
    ]),
    dismissedToasts: Type.Optional(
      Type.Array(
        Type.Object(
          {
            dismissals: Type.Array(
              Type.Object({ createdAt: Type.Number(), scopeId: Type.String() }),
            ),
            name: Type.String(),
          },
          { description: 'A record of when, under a certain scopeId, a toast was dismissed' },
        ),
        { description: 'A record of when, under a certain scopeId, a toast was dismissed' },
      ),
    ),
    email: Type.String({
      description: 'Email address associated with the User account.',
      examples: ['me@example.com'],
    }),
    favoriteProjectsAndSpaces: Type.Optional(
      Type.Array(
        Type.Object(
          { projectId: Type.String(), teamId: Type.String() },
          {
            description:
              'A list of projects and spaces across teams that a user has marked as a favorite.',
          },
        ),
        {
          description:
            'A list of projects and spaces across teams that a user has marked as a favorite.',
        },
      ),
    ),
    featureBlocks: Type.Optional(
      Type.Object(
        {
          speedInsightsFree: Type.Optional(
            Type.Object(
              {
                blockedFrom: Type.Optional(Type.Number()),
                blockedUntil: Type.Optional(Type.Number()),
                blockReason: Type.Union([
                  Type.Literal('admin_override'),
                  Type.Literal('hard_blocked'),
                  Type.Literal('limits_exceeded'),
                ]),
                isCurrentlyBlocked: Type.Union([Type.Literal(false), Type.Literal(true)]),
              },
              {
                description:
                  'Client-facing view of the `speedInsightsFree` ingestion block. The dashboard needs `blockReason` to tell usage pauses apart from admin blocks.',
              },
            ),
          ),
          webAnalytics: Type.Optional(
            Type.Object({
              blockedFrom: Type.Optional(Type.Number()),
              blockedUntil: Type.Optional(Type.Number()),
              isCurrentlyBlocked: Type.Union([Type.Literal(false), Type.Literal(true)]),
            }),
          ),
        },
        { description: 'Feature blocks for the user' },
      ),
    ),
    hasTrialAvailable: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description: 'Whether the user has a trial available for a paid plan subscription.',
    }),
    id: Type.String({
      description: "The User's unique identifier.",
      examples: ['AEIIDYVk59zbFF2Sxfyxxmua'],
    }),
    importFlowGitNamespace: Type.Optional(
      Type.Union([Type.Union([Type.String(), Type.Number()]), Type.Null()]),
    ),
    importFlowGitNamespaceId: Type.Optional(
      Type.Union([Type.Union([Type.String(), Type.Number()]), Type.Null()]),
    ),
    importFlowGitProvider: Type.Optional(
      Type.Union([
        Type.Union([
          Type.Literal('bitbucket'),
          Type.Literal('cursor-origin'),
          Type.Literal('github'),
          Type.Literal('github-custom-host'),
          Type.Literal('github-limited'),
          Type.Literal('gitlab'),
          Type.Literal('vercel'),
        ]),
        Type.Null(),
      ]),
    ),
    isAccountUpdateRequired: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'When `true`, the user must complete the EMU Update Account flow before they can use the dashboard.',
      }),
    ),
    isEnterpriseManaged: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Indicates whether the user is managed by an enterprise.',
      }),
    ),
    name: Type.Union([
      Type.String({
        description: 'Name associated with the User account, or `null` if none has been provided.',
        examples: ['John Doe'],
      }),
      Type.Null(),
    ]),
    preferredScopesAndGitNamespaces: Type.Optional(
      Type.Array(
        Type.Object({
          gitNamespaceId: Type.Union([Type.Union([Type.String(), Type.Number()]), Type.Null()]),
          scopeId: Type.String(),
        }),
      ),
    ),
    remoteCaching: Type.Optional(
      Type.Object(
        { enabled: Type.Optional(Type.Union([Type.Literal(false), Type.Literal(true)])) },
        { description: 'remote caching settings' },
      ),
    ),
    resourceConfig: Type.Object(
      {
        awsAccountIds: Type.Optional(
          Type.Array(Type.String(), {
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        awsAccountType: Type.Optional(
          Type.String({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        blobStores: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        buildEntitlements: Type.Optional(
          Type.Object(
            {
              enhancedBuilds: Type.Optional(
                Type.Union([Type.Literal(false), Type.Literal(true)], {
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
            },
            {
              description:
                'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
            },
          ),
        ),
        buildQueue: Type.Optional(
          Type.Object(
            {
              configuration: Type.Optional(
                Type.Union(
                  [Type.Literal('SKIP_NAMESPACE_QUEUE'), Type.Literal('WAIT_FOR_NAMESPACE_QUEUE')],
                  {
                    description:
                      'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                  },
                ),
              ),
            },
            {
              description:
                'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
            },
          ),
        ),
        bulkRedirectsFreeLimitOverride: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        cfZoneName: Type.Optional(
          Type.String({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        concurrentBuilds: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        cronJobsPerProject: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        customEnvironmentsPerProject: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        edgeConfigs: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        edgeConfigSize: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        edgeFunctionExecutionTimeoutMs: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        edgeFunctionMaxSizeBytes: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        elasticConcurrencyEnabled: Type.Optional(
          Type.Union([Type.Literal(false), Type.Literal(true)], {
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        enableMessageboardPrivateBoards: Type.Optional(
          Type.Union([Type.Literal(false), Type.Literal(true)], {
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        flagsExplorerOverridesThreshold: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        flagsExplorerUnlimitedOverrides: Type.Optional(
          Type.Union([Type.Literal(false), Type.Literal(true)], {
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        imageOptimizationType: Type.Optional(
          Type.String({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        integrationStores: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        kvDatabases: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        messageboardAttachmentBytes: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        messageboardBoards: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        messageboardChannelsPerBoard: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        messageboardMessages: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        messageboardStoredAttachmentBytes: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        microfrontendGroupsPerTeam: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        microfrontendProjectsPerGroup: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        nodeType: Type.Optional(
          Type.String({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        postgresDatabases: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        security: Type.Optional(
          Type.Object(
            {
              customRules: Type.Optional(
                Type.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              ipBlocks: Type.Optional(
                Type.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              ipBypass: Type.Optional(
                Type.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              rateLimit: Type.Optional(
                Type.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              securityLists: Type.Optional(
                Type.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              teamLevelConditions: Type.Optional(
                Type.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              teamLevelRules: Type.Optional(
                Type.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              teamLevelRulesets: Type.Optional(
                Type.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
            },
            {
              description:
                'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
            },
          ),
        ),
        serverlessFunctionMaxDuration: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        serverlessFunctionMaxMemorySize: Type.Optional(
          Type.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
      },
      {
        description:
          'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
      },
    ),
    shouldShowEnterpriseManagedWelcome: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'Whether the Enterprise Managed User joined the current team through the Update Account flow and should see its welcome experience.',
      }),
    ),
    softBlock: Type.Union([
      Type.Object(
        {
          blockedAt: Type.Number(),
          blockedDueToOverageType: Type.Optional(
            Type.Union([
              Type.Literal('analyticsUsage'),
              Type.Literal('artifacts'),
              Type.Literal('bandwidth'),
              Type.Literal('blobDataTransfer'),
              Type.Literal('blobTotalAdvancedRequests'),
              Type.Literal('blobTotalAvgSizeInBytes'),
              Type.Literal('blobTotalGetResponseObjectSizeInBytes'),
              Type.Literal('blobTotalSimpleRequests'),
              Type.Literal('connectDataTransfer'),
              Type.Literal('dataCacheRead'),
              Type.Literal('dataCacheWrite'),
              Type.Literal('edgeConfigRead'),
              Type.Literal('edgeConfigWrite'),
              Type.Literal('edgeFunctionExecutionUnits'),
              Type.Literal('edgeMiddlewareInvocations'),
              Type.Literal('edgeRequest'),
              Type.Literal('edgeRequestAdditionalCpuDuration'),
              Type.Literal('elasticConcurrencyBuildSlots'),
              Type.Literal('fastDataTransfer'),
              Type.Literal('fastOriginTransfer'),
              Type.Literal('fluidCpuDuration'),
              Type.Literal('fluidDuration'),
              Type.Literal('functionDuration'),
              Type.Literal('functionInvocation'),
              Type.Literal('imageOptimizationCacheRead'),
              Type.Literal('imageOptimizationCacheWrite'),
              Type.Literal('imageOptimizationTransformation'),
              Type.Literal('logDrainsVolume'),
              Type.Literal('monitoringMetric'),
              Type.Literal('observabilityEvent'),
              Type.Literal('onDemandConcurrencyMinutes'),
              Type.Literal('runtimeCacheRead'),
              Type.Literal('runtimeCacheWrite'),
              Type.Literal('serverlessFunctionExecution'),
              Type.Literal('sourceImages'),
              Type.Literal('wafOwaspExcessBytes'),
              Type.Literal('wafOwaspRequests'),
              Type.Literal('wafRateLimitRequest'),
              Type.Literal('webAnalyticsEvent'),
            ]),
          ),
          reason: Type.Union([
            Type.Literal('BLOCKED_FOR_PLATFORM_ABUSE'),
            Type.Literal('DOMAIN_OWNER_DELETION_REQUEST'),
            Type.Literal('ENTERPRISE_TRIAL_ENDED'),
            Type.Literal('ENTERPRISE_UNPAID_INVOICE'),
            Type.Literal('EXPOSURE_CAP_EXCEEDED'),
            Type.Literal('FAIR_USE_LIMITS_EXCEEDED'),
            Type.Literal('SUBSCRIPTION_CANCELED'),
            Type.Literal('SUBSCRIPTION_EXPIRED'),
            Type.Literal('UNPAID_INVOICE'),
          ]),
          unpauseAt: Type.Optional(
            Type.Number({
              description:
                'Since September 2026. Set only by `billing-usage-alerts` for usage plans with a `blockDurationMs`; its presence marks a pause that expires on its own.',
            }),
          ),
        },
        {
          description:
            'When the User account has been "soft blocked", this property will contain the date when the restriction was enacted, and the identifier for why.',
        },
      ),
      Type.Null(),
    ]),
    stagingPrefix: Type.String({
      description:
        'Prefix that will be used in the URL of "Preview" deployments created by the User account.',
    }),
    username: Type.String({
      description: 'Unique username associated with the User account.',
      examples: ['jdoe'],
    }),
  },
  { ref: 'AuthUser', description: 'Data for the currently authenticated User.' },
)

export type AuthUser = Static<typeof AuthUserSchema>

export const AuthUserLimitedSchema = Type.Object(
  {
    avatar: Type.Union([
      Type.String({
        description:
          'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
        examples: ['22cb30c85ff45ac4c72de8981500006b28114aa1'],
      }),
      Type.Null(),
    ]),
    defaultTeamId: Type.Union([
      Type.String({ description: "The user's default team." }),
      Type.Null(),
    ]),
    email: Type.String({
      description: 'Email address associated with the User account.',
      examples: ['me@example.com'],
    }),
    id: Type.String({
      description: "The User's unique identifier.",
      examples: ['AEIIDYVk59zbFF2Sxfyxxmua'],
    }),
    isEnterpriseManaged: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description: 'Indicates whether the user is managed by an enterprise.',
      }),
    ),
    limited: Type.Literal(true, {
      description:
        'Property indicating that this User data contains only limited information, due to the authentication token missing privileges to read the full User data. Re-login with email, GitHub, GitLab or Bitbucket in order to upgrade the authentication token with the necessary privileges.',
    }),
    name: Type.Union([
      Type.String({
        description: 'Name associated with the User account, or `null` if none has been provided.',
        examples: ['John Doe'],
      }),
      Type.Null(),
    ]),
    shouldShowEnterpriseManagedWelcome: Type.Optional(
      Type.Union([Type.Literal(false), Type.Literal(true)], {
        description:
          'Whether the Enterprise Managed User joined the current team through the Update Account flow and should see its welcome experience.',
      }),
    ),
    username: Type.String({
      description: 'Unique username associated with the User account.',
      examples: ['jdoe'],
    }),
  },
  {
    ref: 'AuthUserLimited',
    description:
      'A limited form of data for the currently authenticated User, due to the authentication token missing privileges to read the full User data.',
  },
)

export type AuthUserLimited = Static<typeof AuthUserLimitedSchema>

export const VcrRepositorySchema = Type.Object(
  {
    createdAt: Type.String({
      description: 'ISO 8601 timestamp of when the repository was created.',
      examples: ['2026-06-30T10:00:00.000Z'],
    }),
    id: Type.String({
      description: 'Unique identifier of the repository.',
      examples: ['repo_a1b2c3d4e5f6'],
    }),
    name: Type.String({ description: 'Name of the repository.', examples: ['my-app'] }),
    projectId: Type.String({
      description: 'Identifier of the project the repository belongs to.',
      examples: ['prj_a1b2c3d4e5f6'],
    }),
    public: Type.Union([Type.Literal(false), Type.Literal(true)], {
      description:
        'Whether the repository is public. Images in public repositories can be pulled by anyone. Defaults to `false` (private).',
      examples: [false],
    }),
    updatedAt: Type.String({
      description: 'ISO 8601 timestamp of when the repository was last updated.',
      examples: ['2026-06-30T10:00:00.000Z'],
    }),
  },
  { ref: 'VcrRepository', description: 'A Vercel Container Registry repository.' },
)

export type VcrRepository = Static<typeof VcrRepositorySchema>

export const VcrRepositoryListSchema = Type.Object(
  {
    nextCursor: Type.Optional(
      Type.String({
        description: 'Cursor to fetch the next page of results, when more are available.',
      }),
    ),
    repositories: Type.Array(VcrRepositorySchema),
  },
  {
    ref: 'VcrRepositoryList',
    description: 'A paginated list of Vercel Container Registry repositories.',
  },
)

export type VcrRepositoryList = Static<typeof VcrRepositoryListSchema>

export const VcrImageListItemSchema = Type.Object(
  {
    arch: Type.Optional(
      Type.String({
        description:
          'CPU architecture the manifest targets. Only present for single-platform manifests.',
        examples: ['amd64'],
      }),
    ),
    createdAt: Type.String({
      description: 'ISO 8601 timestamp of when the image was created.',
      examples: ['2026-06-30T10:00:00.000Z'],
    }),
    id: Type.String({
      description: 'Internal identifier of the image.',
      examples: ['img_a1b2c3d4e5f6'],
    }),
    kind: Type.Union(
      [
        Type.Literal('artifact'),
        Type.Literal('attestation'),
        Type.Literal('index'),
        Type.Literal('manifest'),
      ],
      {
        description:
          'Whether the manifest is a multi-platform image index, a single-platform image manifest or an attestation.',
      },
    ),
    manifestDigest: Type.String({
      description: 'SHA-256 digest of the image manifest.',
      examples: ['sha256:2c4e8f3a1b9d0e5c7a6f4b2d8e1c9a0b3d5f7e9c1a2b4d6f8e0c2a4b6d8f0e2c'],
    }),
    platform: Type.Optional(
      Type.String({
        description:
          'Operating system the manifest targets. Only present for single-platform manifests.',
        examples: ['linux'],
      }),
    ),
    pushedBy: Type.Optional(
      Type.String({ description: 'Identifier of the actor that pushed the image.' }),
    ),
    repositoryId: Type.String({
      description: 'Identifier of the repository the image belongs to.',
      examples: ['repo_a1b2c3d4e5f6'],
    }),
    sizeInBytes: Type.Number({
      description:
        "Total size in bytes of the image's resources (manifest, config and layer blobs) stored by the registry.",
    }),
    status: Type.Union([
      Type.Union(
        [
          Type.Literal('errored'),
          Type.Literal('preparing'),
          Type.Literal('ready'),
          Type.Literal('unoptimized'),
        ],
        { description: 'VHS-readiness status, or `null` for a multi-platform index.' },
      ),
      Type.Null(),
    ]),
    tags: Type.Array(Type.String(), { description: "Tags pointing at this image's manifest." }),
  },
  {
    ref: 'VcrImageListItem',
    description:
      "An image enriched with its tags and VHS-readiness status, as returned when listing a repository's images.",
  },
)

export type VcrImageListItem = Static<typeof VcrImageListItemSchema>

export const VcrImageListSchema = Type.Object(
  {
    images: Type.Array(VcrImageListItemSchema),
    nextCursor: Type.Optional(
      Type.String({
        description: 'Cursor to fetch the next page of results, when more are available.',
      }),
    ),
  },
  { ref: 'VcrImageList', description: 'A paginated list of images for a repository.' },
)

export type VcrImageList = Static<typeof VcrImageListSchema>

export const VcrRepositoryPermissionSchema = Type.Object(
  {
    createdAt: Type.String({
      description: 'ISO 8601 timestamp of when the permission was created.',
      examples: ['2026-06-30T10:00:00.000Z'],
    }),
    repositoryId: Type.String({
      description: 'Identifier of the repository the permission grants access to.',
      examples: ['repo_a1b2c3d4e5f6'],
    }),
    teamId: Type.String({
      description: 'Identifier of the team that is granted access to the repository.',
      examples: ['team_a1b2c3d4e5f6'],
    }),
    teamSlug: Type.String({
      description: 'Slug of the team that is granted access to the repository.',
      examples: ['my-team'],
    }),
  },
  {
    ref: 'VcrRepositoryPermission',
    description: "A team's access grant to a Vercel Container Registry repository.",
  },
)

export type VcrRepositoryPermission = Static<typeof VcrRepositoryPermissionSchema>

export const VcrTagSchema = Type.Object(
  {
    arch: Type.Optional(
      Type.String({
        description:
          'CPU architecture the manifest targets. Only present for single-platform manifests.',
        examples: ['amd64'],
      }),
    ),
    createdAt: Type.String({
      description: 'ISO 8601 timestamp of when the tag was created.',
      examples: ['2026-06-30T10:00:00.000Z'],
    }),
    imageId: Type.String({
      description: 'Internal identifier of the image the tag points at.',
      examples: ['img_a1b2c3d4e5f6'],
    }),
    kind: Type.Union(
      [
        Type.Literal('artifact'),
        Type.Literal('attestation'),
        Type.Literal('index'),
        Type.Literal('manifest'),
      ],
      {
        description:
          'Whether the manifest is a multi-platform image index, a single-platform image manifest or an attestation.',
      },
    ),
    manifestDigest: Type.String({
      description: 'SHA-256 digest of the image manifest the tag points at.',
      examples: ['sha256:2c4e8f3a1b9d0e5c7a6f4b2d8e1c9a0b3d5f7e9c1a2b4d6f8e0c2a4b6d8f0e2c'],
    }),
    platform: Type.Optional(
      Type.String({
        description:
          'Operating system the manifest targets. Only present for single-platform manifests.',
        examples: ['linux'],
      }),
    ),
    pushedBy: Type.Optional(
      Type.String({ description: 'Identifier of the actor that pushed the image.' }),
    ),
    sizeInBytes: Type.Number({
      description:
        "Total size in bytes of the image's resources (manifest, config and layer blobs) stored by the registry.",
    }),
    status: Type.Union([
      Type.Union(
        [
          Type.Literal('errored'),
          Type.Literal('preparing'),
          Type.Literal('ready'),
          Type.Literal('unoptimized'),
        ],
        { description: 'VHS-readiness status, or `null` for a multi-platform index.' },
      ),
      Type.Null(),
    ]),
    tag: Type.String({ description: 'The tag name.', examples: ['latest'] }),
    updatedAt: Type.String({
      description: 'ISO 8601 timestamp of when the tag was last updated.',
      examples: ['2026-06-30T10:00:00.000Z'],
    }),
  },
  {
    ref: 'VcrTag',
    description:
      "A tag pointing at an image in a Vercel Container Registry repository, enriched with the backing image's metadata and VHS-readiness status.",
  },
)

export type VcrTag = Static<typeof VcrTagSchema>

export const VcrImageLayerSchema = Type.Union(
  [
    Type.Object({
      createdBy: Type.Union([Type.String(), Type.Null()]),
      digest: Type.Union([Type.String(), Type.Null()]),
      operation: Type.Union(
        [
          Type.Literal('ADD'),
          Type.Literal('ARG'),
          Type.Literal('CMD'),
          Type.Literal('COPY'),
          Type.Literal('ENTRYPOINT'),
          Type.Literal('ENV'),
          Type.Literal('EXPOSE'),
          Type.Literal('FROM'),
          Type.Literal('HEALTHCHECK'),
          Type.Literal('LABEL'),
          Type.Literal('ONBUILD'),
          Type.Literal('RUN'),
          Type.Literal('SHELL'),
          Type.Literal('STOPSIGNAL'),
          Type.Literal('UNKNOWN'),
          Type.Literal('USER'),
          Type.Literal('VOLUME'),
          Type.Literal('WORKDIR'),
        ],
        { description: 'Docker/OCI build instruction associated with an image layer.' },
      ),
      sizeBytes: Type.Union([Type.Number(), Type.Null()]),
      baseImage: Type.Union([Type.String(), Type.Null()]),
      collapsedDigests: Type.Array(Type.String()),
      collapsedLayerCount: Type.Number(),
      type: Type.Literal('FROM'),
    }),
    Type.Object({
      createdBy: Type.Union([Type.String(), Type.Null()]),
      digest: Type.Union([Type.String(), Type.Null()]),
      operation: Type.Union(
        [
          Type.Literal('ADD'),
          Type.Literal('ARG'),
          Type.Literal('CMD'),
          Type.Literal('COPY'),
          Type.Literal('ENTRYPOINT'),
          Type.Literal('ENV'),
          Type.Literal('EXPOSE'),
          Type.Literal('FROM'),
          Type.Literal('HEALTHCHECK'),
          Type.Literal('LABEL'),
          Type.Literal('ONBUILD'),
          Type.Literal('RUN'),
          Type.Literal('SHELL'),
          Type.Literal('STOPSIGNAL'),
          Type.Literal('UNKNOWN'),
          Type.Literal('USER'),
          Type.Literal('VOLUME'),
          Type.Literal('WORKDIR'),
        ],
        { description: 'Docker/OCI build instruction associated with an image layer.' },
      ),
      sizeBytes: Type.Union([Type.Number(), Type.Null()]),
      command: Type.Union([Type.String(), Type.Null()]),
      type: Type.Literal('RUN'),
    }),
    Type.Object({
      createdBy: Type.Union([Type.String(), Type.Null()]),
      digest: Type.Union([Type.String(), Type.Null()]),
      operation: Type.Union(
        [
          Type.Literal('ADD'),
          Type.Literal('ARG'),
          Type.Literal('CMD'),
          Type.Literal('COPY'),
          Type.Literal('ENTRYPOINT'),
          Type.Literal('ENV'),
          Type.Literal('EXPOSE'),
          Type.Literal('FROM'),
          Type.Literal('HEALTHCHECK'),
          Type.Literal('LABEL'),
          Type.Literal('ONBUILD'),
          Type.Literal('RUN'),
          Type.Literal('SHELL'),
          Type.Literal('STOPSIGNAL'),
          Type.Literal('UNKNOWN'),
          Type.Literal('USER'),
          Type.Literal('VOLUME'),
          Type.Literal('WORKDIR'),
        ],
        { description: 'Docker/OCI build instruction associated with an image layer.' },
      ),
      sizeBytes: Type.Union([Type.Number(), Type.Null()]),
      env: Type.Union([Type.String(), Type.Null()]),
      type: Type.Literal('ENV'),
    }),
    Type.Object({
      createdBy: Type.Union([Type.String(), Type.Null()]),
      digest: Type.Union([Type.String(), Type.Null()]),
      operation: Type.Union(
        [
          Type.Literal('ADD'),
          Type.Literal('ARG'),
          Type.Literal('CMD'),
          Type.Literal('COPY'),
          Type.Literal('ENTRYPOINT'),
          Type.Literal('ENV'),
          Type.Literal('EXPOSE'),
          Type.Literal('FROM'),
          Type.Literal('HEALTHCHECK'),
          Type.Literal('LABEL'),
          Type.Literal('ONBUILD'),
          Type.Literal('RUN'),
          Type.Literal('SHELL'),
          Type.Literal('STOPSIGNAL'),
          Type.Literal('UNKNOWN'),
          Type.Literal('USER'),
          Type.Literal('VOLUME'),
          Type.Literal('WORKDIR'),
        ],
        { description: 'Docker/OCI build instruction associated with an image layer.' },
      ),
      sizeBytes: Type.Union([Type.Number(), Type.Null()]),
      type: Type.Union([
        Type.Literal('ADD'),
        Type.Literal('ARG'),
        Type.Literal('CMD'),
        Type.Literal('COPY'),
        Type.Literal('ENTRYPOINT'),
        Type.Literal('EXPOSE'),
        Type.Literal('HEALTHCHECK'),
        Type.Literal('LABEL'),
        Type.Literal('ONBUILD'),
        Type.Literal('SHELL'),
        Type.Literal('STOPSIGNAL'),
        Type.Literal('UNKNOWN'),
        Type.Literal('USER'),
        Type.Literal('VOLUME'),
        Type.Literal('WORKDIR'),
      ]),
      value: Type.Union([Type.String(), Type.Null()]),
    }),
  ],
  { ref: 'VcrImageLayer' },
)

export type VcrImageLayer = Static<typeof VcrImageLayerSchema>

export const VcrImageDetailSchema = Type.Object(
  {
    arch: Type.Optional(
      Type.String({
        description:
          'CPU architecture the manifest targets. Only present for single-platform manifests.',
        examples: ['amd64'],
      }),
    ),
    createdAt: Type.String({
      description: 'ISO 8601 timestamp of when the image was created.',
      examples: ['2026-06-30T10:00:00.000Z'],
    }),
    id: Type.String({
      description: 'Internal identifier of the image.',
      examples: ['img_a1b2c3d4e5f6'],
    }),
    kind: Type.Union(
      [
        Type.Literal('artifact'),
        Type.Literal('attestation'),
        Type.Literal('index'),
        Type.Literal('manifest'),
      ],
      {
        description:
          'Whether the manifest is a multi-platform image index, a single-platform image manifest or an attestation.',
      },
    ),
    layers: Type.Array(VcrImageLayerSchema),
    manifestDigest: Type.String({
      description: 'SHA-256 digest of the image manifest.',
      examples: ['sha256:2c4e8f3a1b9d0e5c7a6f4b2d8e1c9a0b3d5f7e9c1a2b4d6f8e0c2a4b6d8f0e2c'],
    }),
    platform: Type.Optional(
      Type.String({
        description:
          'Operating system the manifest targets. Only present for single-platform manifests.',
        examples: ['linux'],
      }),
    ),
    pushedBy: Type.Optional(
      Type.String({ description: 'Identifier of the actor that pushed the image.' }),
    ),
    repositoryId: Type.String({
      description: 'Identifier of the repository the image belongs to.',
      examples: ['repo_a1b2c3d4e5f6'],
    }),
    sizeInBytes: Type.Number({
      description:
        "Total size in bytes of the image's resources (manifest, config and layer blobs) stored by the registry.",
    }),
    status: Type.Union([
      Type.Union(
        [
          Type.Literal('errored'),
          Type.Literal('preparing'),
          Type.Literal('ready'),
          Type.Literal('unoptimized'),
        ],
        { description: 'VHS-readiness status, or `null` for a multi-platform index.' },
      ),
      Type.Null(),
    ]),
    tags: Type.Array(Type.String(), { description: "Tags pointing at this image's manifest." }),
  },
  {
    ref: 'VcrImageDetail',
    description: 'A single image with its tags, status and resolved Dockerfile layer history.',
  },
)

export type VcrImageDetail = Static<typeof VcrImageDetailSchema>

export const VcrRepositoryPermissionListSchema = Type.Object(
  {
    nextCursor: Type.Optional(
      Type.String({
        description: 'Cursor to fetch the next page of results, when more are available.',
      }),
    ),
    permissions: Type.Array(VcrRepositoryPermissionSchema),
  },
  {
    ref: 'VcrRepositoryPermissionList',
    description: 'A paginated list of Vercel Container Registry repository permissions.',
  },
)

export type VcrRepositoryPermissionList = Static<typeof VcrRepositoryPermissionListSchema>

export const FileTreeSchema = Type.Cyclic(
  {
    FileTreeSchema: Type.Object(
      {
        children: Type.Optional(
          Type.Array(Type.Ref('FileTreeSchema'), {
            description:
              'The list of children files of the directory (only valid for the `directory` type)',
          }),
        ),
        contentType: Type.Optional(
          Type.String({
            description: 'The content-type of the file (only valid for the `file` type)',
            examples: ['application/json'],
          }),
        ),
        mode: Type.Number({ description: 'The file "mode" indicating file type and permissions.' }),
        name: Type.String({
          description: 'The name of the file tree entry',
          examples: ['my-file.json'],
        }),
        type: Type.Union(
          [
            Type.Literal('directory'),
            Type.Literal('file'),
            Type.Literal('invalid'),
            Type.Literal('lambda'),
            Type.Literal('middleware'),
            Type.Literal('symlink'),
          ],
          { description: 'String indicating the type of file tree entry.', examples: ['file'] },
        ),
        uid: Type.Optional(
          Type.String({
            description: 'The unique identifier of the file (only valid for the `file` type)',
            examples: ['2d4aad419917f15b1146e9e03ddc9bb31747e4d0'],
          }),
        ),
      },
      { description: 'A deployment file tree entry' },
    ),
  },
  'FileTreeSchema',
  { ref: 'FileTree' },
)

export type FileTree = Static<typeof FileTreeSchema>

export const VercelBaseErrorSchema = Type.Object(
  { code: Type.String(), message: Type.String() },
  { ref: 'VercelBaseError' },
)

export type VercelBaseError = Static<typeof VercelBaseErrorSchema>

export const VercelForbiddenErrorSchema = Type.Object(
  { error: Type.Intersect([VercelBaseErrorSchema, Type.Object({ code: Type.String() })]) },
  { ref: 'VercelForbiddenError' },
)

export type VercelForbiddenError = Static<typeof VercelForbiddenErrorSchema>

export const VercelNotFoundErrorSchema = Type.Object(
  {
    error: Type.Intersect([
      VercelBaseErrorSchema,
      Type.Object({ code: Type.String(), message: Type.Optional(Type.String()) }),
    ]),
  },
  { ref: 'VercelNotFoundError' },
)

export type VercelNotFoundError = Static<typeof VercelNotFoundErrorSchema>

export const VercelBadRequestErrorSchema = Type.Object(
  {
    error: Type.Intersect([
      VercelBaseErrorSchema,
      Type.Object({ code: Type.String(), message: Type.Optional(Type.String()) }),
    ]),
  },
  { ref: 'VercelBadRequestError' },
)

export type VercelBadRequestError = Static<typeof VercelBadRequestErrorSchema>

export const RateLimitNoticeSchema = Type.Object(
  {
    remaining: Type.Integer({ minimum: 0 }),
    reset: Type.Integer({ minimum: 0 }),
    resetMs: Type.Integer({ minimum: 0 }),
    total: Type.Integer({ minimum: 0 }),
  },
  { ref: 'RateLimitNotice' },
)

export type RateLimitNotice = Static<typeof RateLimitNoticeSchema>

export const VercelRateLimitErrorSchema = Type.Object(
  {
    error: Type.Intersect([
      VercelBaseErrorSchema,
      Type.Object({ code: Type.String(), limit: Type.Optional(RateLimitNoticeSchema) }),
    ]),
  },
  { ref: 'VercelRateLimitError' },
)

export type VercelRateLimitError = Static<typeof VercelRateLimitErrorSchema>

export const BearerTokenSecurityScheme = {
  type: 'http',
  description: 'Default authentication mechanism',
  scheme: 'bearer',
}
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://api.vercel.com/oauth/authorize',
      tokenUrl: 'https://api.vercel.com/oauth/access_token',
      scopes: {},
    },
  },
}
