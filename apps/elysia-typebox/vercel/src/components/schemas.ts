import { t } from 'elysia'

export const AiGatewayEvaluationFallbackConditionSchema = t.Recursive((Self) =>
  t.Union([
    t.Object(
      { confidenceBelow: t.Number(), question: t.Optional(t.String()) },
      { description: 'Without a question, checks every Choice and Score question.' },
    ),
    t.Object(
      {
        probabilityBetween: t.Array(t.Number(), { minItems: 2, maxItems: 2 }),
        question: t.Optional(t.String()),
      },
      { description: 'Without a question, checks every Boolean question.' },
    ),
    t.Object({ any: t.Array(Self) }),
    t.Object({ all: t.Array(Self) }),
    t.Object({ atLeast: t.Object({ conditions: t.Array(Self), count: t.Number() }) }),
  ]),
)

export const AiGatewayProviderOptionBagSchema = t.Object(
  {},
  { description: 'Arbitrary per-provider AI SDK options, keyed by gateway provider slug.' },
)

export const AiGatewayRouterSelectorOptionBagSchema = t.Object(
  {},
  {
    description:
      "For kind=router: option slices keyed by selector name; each selector owns its slice's shape.",
  },
)

export const AiGatewayVirtualModelConfigSchema = t.Object(
  {
    allowFallbackFromFast: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Allow fallback from fast to standard providers on failure.',
      }),
    ),
    autoRouterDefaultVersion: t.Optional(
      t.Number({
        description:
          "For the team's `auto` router: the Vercel default version the team last saved against.",
      }),
    ),
    baseUrl: t.Optional(
      t.String({
        description: 'For kind=relay: URL the gateway forwards requests to as a transparent proxy.',
      }),
    ),
    byokCredentialIds: t.Optional(
      t.Array(t.String(), { description: 'BYOK credential IDs allowed for this VMC.' }),
    ),
    caching: t.Optional(t.Literal('auto', { description: 'Use caching if available.' })),
    createdAt: t.Number({ description: 'Creation timestamp (epoch ms).' }),
    createdBy: t.Optional(t.String({ description: 'User or app id that created this VMC.' })),
    deleted: t.Union([t.Literal(false), t.Literal(true)], {
      description: 'Whether this VMC is soft-deleted.',
    }),
    description: t.Optional(t.String({ description: 'Optional description for UI.' })),
    disallowPromptTraining: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Only use providers that will not train on your prompts.',
      }),
    ),
    displayName: t.Optional(t.String({ description: 'Human-readable name for UI.' })),
    has: t.Optional(
      t.Array(
        t.UnionEnum(['implicit-caching', 'reasoning', 'structured-output', 'tool-use', 'vision'], {
          description: 'Limit providers to those with these features.',
          default: undefined,
        }),
        { description: 'Limit providers to those with these features.' },
      ),
    ),
    hipaaCompliant: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Only use HIPAA-compliant providers.',
      }),
    ),
    inferenceRegion: t.Optional(
      t.Object(
        {
          geoRegion: t.Optional(t.String({ description: 'Geo zone (e.g. "us", "eu").' })),
          providerRegion: t.Optional(
            t.String({ description: 'Provider-specific region identifier.' }),
          ),
          providers: t.Optional(
            t.Record(
              t.String(),
              t.Union([
                t.Object(
                  {
                    geoRegion: t.Optional(t.String({ description: 'Geo zone (e.g. "us", "eu").' })),
                    providerRegion: t.Optional(
                      t.String({ description: 'Provider-specific region identifier.' }),
                    ),
                    scope: t.Optional(
                      t.UnionEnum(['global', 'specific', 'zone'], {
                        description:
                          'Pin scope: `specific` (one provider region), `zone` (geo zone), or `global`.',
                        default: undefined,
                      }),
                    ),
                  },
                  { description: 'Per-provider region overrides keyed by provider slug.' },
                ),
                t.Null(),
              ]),
              { description: 'Per-provider region overrides keyed by provider slug.' },
            ),
          ),
          scope: t.Optional(
            t.UnionEnum(['global', 'specific', 'zone'], {
              description:
                'Pin scope: `specific` (one provider region), `zone` (geo zone), or `global`.',
              default: undefined,
            }),
          ),
        },
        {
          description:
            'Region pinned on the VMC for system-credential routing (alias/router only).',
        },
      ),
    ),
    instanceId: t.Optional(
      t.String({ description: 'The concrete model-provider instance this VMC resolves to.' }),
    ),
    kind: t.String({ description: 'VMC kind: alias, relay, or router.' }),
    models: t.Optional(
      t.Array(
        t.Union([
          t.String(),
          t.Object(
            {
              effort: t.Optional(
                t.UnionEnum(['high', 'low', 'medium', 'minimal', 'none', 'xhigh'], {
                  default: undefined,
                }),
              ),
              intelligence: t.Optional(
                t.Number({
                  description:
                    'Highest task level the member handles, in [0, 1]. Read by the intelligence selector.',
                }),
              ),
              slug: t.String(),
            },
            {
              description:
                "For kind=router: ordered candidates, bare slugs/references or `{ slug, ...attributes }`. For kind=alias: ordered fallback model slugs, optionally led by one conditional `{ model, when }` entry, used when the primary model's answers match `when`.",
            },
          ),
          t.Object(
            { model: t.String(), when: AiGatewayEvaluationFallbackConditionSchema },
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
    modelSlug: t.Optional(
      t.String({
        description:
          'Canonical model slug this VMC maps to (e.g. "creator/model"). Not used by kind=router.',
      }),
    ),
    observabilityTags: t.Optional(
      t.Array(t.String(), {
        description: 'Observability tags attached to requests through this VMC.',
      }),
    ),
    ownerId: t.String({ description: 'Team (owner) that owns this VMC.' }),
    providerOnly: t.Optional(
      t.Array(t.String(), { description: 'Restrict routing to only these providers.' }),
    ),
    providerOptions: t.Optional(
      t.Record(t.String(), AiGatewayProviderOptionBagSchema, {
        description: 'Arbitrary per-provider AI SDK options, keyed by gateway provider slug.',
      }),
    ),
    providerOrder: t.Optional(
      t.Array(t.String(), {
        description: 'Ordered list of providers to try as fallbacks on failure.',
      }),
    ),
    providerTimeouts: t.Optional(
      t.Object(
        { byok: t.Optional(t.Record(t.String(), t.Number())) },
        {
          description:
            'Per-request provider timeouts in ms, keyed by provider slug for BYOK credentials.',
        },
      ),
    ),
    selector: t.Optional(
      t.UnionEnum(['cost', 'intelligence', 'tps', 'ttft'], {
        description: 'For kind=router: how to order candidates. Absent means declared order.',
        default: undefined,
      }),
    ),
    selectorOptions: t.Optional(
      t.Object(
        {
          cost: t.Optional(AiGatewayRouterSelectorOptionBagSchema),
          intelligence: t.Optional(AiGatewayRouterSelectorOptionBagSchema),
          tps: t.Optional(AiGatewayRouterSelectorOptionBagSchema),
          ttft: t.Optional(AiGatewayRouterSelectorOptionBagSchema),
        },
        {
          description:
            "For kind=router: option slices keyed by selector name; each selector owns its slice's shape.",
        },
      ),
    ),
    serviceTier: t.Optional(
      t.UnionEnum(['fast', 'flex', 'priority'], {
        description: 'Service tier for providers that support it.',
        default: undefined,
      }),
    ),
    sort: t.Optional(
      t.UnionEnum(['cost', 'latency', 'price', 'throughput', 'tps', 'ttft'], {
        description: 'Rank eligible providers by an attribute.',
        default: undefined,
      }),
    ),
    speed: t.Optional(
      t.Literal('fast', { description: 'Only use fastest providers with short timeouts.' }),
    ),
    status: t.String({ description: 'UI lifecycle status: draft, active, or archived.' }),
    updatedAt: t.Number({ description: 'Last update timestamp (epoch ms).' }),
    updatedBy: t.Optional(t.String({ description: 'User or app id that last updated this VMC.' })),
    virtualModelSlug: t.String({
      description: 'Client-facing alias used as the model slug in Gateway calls.',
    }),
    visibility: t.Optional(
      t.String({ description: 'Visibility in listings: public, internal, or stealth.' }),
    ),
    zeroDataRetention: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Only use providers with zero data retention.',
      }),
    ),
  },
  { description: 'Active and archived router configurations owned by the authenticated team.' },
)

export const AiGatewayVirtualModelConfigListSchema = t.Object({
  cursor: t.Union([
    t.String({ description: 'Cursor for the next page, or null when no more pages remain.' }),
    t.Null(),
  ]),
  virtualModelConfigs: t.Array(AiGatewayVirtualModelConfigSchema, {
    description: 'The page of VMCs.',
  }),
})

export const AiGatewayRouterListSchema = t.Object({
  routers: t.Array(AiGatewayVirtualModelConfigSchema, {
    description: 'Active and archived router configurations owned by the authenticated team.',
  }),
})

export const AiGatewayRuleSchema = t.Object(
  {
    action: t.Optional(
      t.Object({ reason: t.Optional(t.String()), rewriteModel: t.Optional(t.String()) }),
    ),
    createdAt: t.Number(),
    createdBy: t.Optional(t.String()),
    deleted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
    description: t.Optional(t.String()),
    enabled: t.Union([t.Literal(false), t.Literal(true)]),
    match: t.Optional(t.Object({ model: t.Optional(t.String()) })),
    ownerId: t.String(),
    ruleId: t.String(),
    type: t.UnionEnum(['deny', 'rewrite'], { default: undefined }),
    updatedAt: t.Number(),
    updatedBy: t.Optional(t.String()),
  },
  {
    description:
      "Public response shape for AI Gateway routing rules. Used so OpenAPI generation can avoid ElectroDB's recursive EntityItem types.",
  },
)

export const AiGatewayRuleListItemSchema = t.Object({
  action: t.Optional(
    t.Object({ reason: t.Optional(t.String()), rewriteModel: t.Optional(t.String()) }),
  ),
  createdAt: t.Number(),
  createdBy: t.Optional(t.String()),
  deleted: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
  description: t.Optional(t.String()),
  enabled: t.Union([t.Literal(false), t.Literal(true)]),
  match: t.Optional(t.Object({ model: t.Optional(t.String()) })),
  ownerId: t.String(),
  ruleId: t.String(),
  shadowedBy: t.Optional(
    t.String({
      description:
        'Rule that takes precedence over this enabled rule for the same model, so this one never applies',
    }),
  ),
  type: t.UnionEnum(['deny', 'rewrite'], { default: undefined }),
  updatedAt: t.Number(),
  updatedBy: t.Optional(t.String()),
})

export const AiGatewayRuleListSchema = t.Object({
  nextCursor: t.Union([t.String(), t.Null()]),
  rules: t.Array(AiGatewayRuleListItemSchema),
})

export const AiGatewayBudgetSchema = t.Object({
  active: t.Union([t.Literal(false), t.Literal(true)]),
  alertThresholds: t.Optional(t.Array(t.Number())),
  archived: t.Union([t.Literal(false), t.Literal(true)]),
  createdAt: t.Number(),
  currentByokSpend: t.Number(),
  currentSpend: t.Number(),
  expiresAt: t.Optional(
    t.Number({
      description:
        "When a member's own budget change lapses and the user default applies again, in ms since the epoch. Absent means the budget is permanent.",
    }),
  ),
  includeByokInQuota: t.Union([t.Literal(false), t.Literal(true)]),
  limitAmount: t.Number(),
  name: t.Optional(t.String()),
  quotaEntityId: t.String(),
  refreshPeriod: t.UnionEnum(['daily', 'monthly', 'none', 'weekly'], { default: undefined }),
  scopeId: t.String({
    description:
      'The native Vercel id of the scoped entity. Team/project ids already carry their prefix, so this equals `quotaEntityId` (`team_…` / `prj_…`); user and app scopes also use the quota entity id (`usr_<userId>` / `app_<appId>`); for the api-key scope it is the api key id (the `api_key_id_` prefix stripped).',
  }),
  scopeType: t.UnionEnum(['api-key', 'app', 'project', 'team', 'user'], { default: undefined }),
  source: t.Optional(
    t.Literal('default', {
      description: "Set when the row is inherited from the team's budget default.",
    }),
  ),
  updatedAt: t.Number(),
})

export const AiGatewayBudgetListSchema = t.Object({
  budgets: t.Array(AiGatewayBudgetSchema),
  defaultCoveredCounts: t.Optional(
    t.Object(
      {
        'api-key': t.Number(),
        app: t.Optional(t.Number({ description: 'Omitted when no app row is default-covered.' })),
        project: t.Number(),
        team: t.Number(),
        user: t.Number(),
      },
      {
        description:
          "Paged requests only: `source: 'default'` rows per scope type across the whole `scopeType`-filtered list, independent of the page and of `includeDefaultCovered`.",
      },
    ),
  ),
  nextCursor: t.Optional(
    t.Union([
      t.String({
        description:
          'Paged requests only (`limit` or `cursor` set): pass as `cursor` to read the next page; null on the last page.',
      }),
      t.Null(),
    ]),
  ),
})

export const AiGatewayBudgetDefaultSchema = t.Object({
  active: t.Union([t.Literal(false), t.Literal(true)]),
  alertThresholds: t.Optional(t.Array(t.Number())),
  appliesTo: t.Optional(
    t.Array(
      t.UnionEnum(['team', 'user'], {
        description: '`api-key` scope only: key spend attributions covered. Absent means both.',
        default: undefined,
      }),
      { description: '`api-key` scope only: key spend attributions covered. Absent means both.' },
    ),
  ),
  createdAt: t.Number(),
  limitAmount: t.Number(),
  refreshPeriod: t.UnionEnum(['daily', 'monthly', 'none', 'weekly'], { default: undefined }),
  scopeType: t.UnionEnum(['api-key', 'app', 'project', 'team', 'user'], { default: undefined }),
  updatedAt: t.Number(),
})

export const AiGatewayBudgetDefaultListSchema = t.Object({
  defaults: t.Array(AiGatewayBudgetDefaultSchema),
})

export const NetworkSchema = t.Object({
  awsAccountId: t.String({ description: 'The ID of the AWS Account in which the network exists.' }),
  awsAvailabilityZoneIds: t.Optional(
    t.Array(t.String(), {
      description: 'The IDs of the AWS Availability Zones in which the network exists.',
    }),
  ),
  awsRegion: t.String({ description: 'The AWS Region in which the network exists.' }),
  cidr: t.String({ description: 'The CIDR range of the Network.' }),
  connectionTesting: t.Optional(
    t.Object(
      { available: t.Union([t.Literal(false), t.Literal(true)]) },
      {
        description:
          'Whether both dedicated connection test sources are provisioned and ready. Feature flag access and management permission are checked on submission.',
      },
    ),
  ),
  createdAt: t.Number({
    description:
      'The date at which the Network was created, represented as a UNIX timestamp since EPOCH.',
  }),
  egressIpAddresses: t.Optional(t.Array(t.String())),
  hostedZones: t.Optional(
    t.Object(
      {
        count: t.Number({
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
  id: t.String({ description: 'The unique identifier of the Network.' }),
  name: t.String({ description: 'The name of the network.' }),
  peeringConnections: t.Optional(
    t.Object(
      {
        count: t.Number({
          description: 'The number of AWS VPC Peering Connections associated with the Network.',
        }),
      },
      { description: 'Metadata about any AWS Route53 Hosted Zones associated with the Network.' },
    ),
  ),
  privateLinks: t.Optional(
    t.Object(
      { count: t.Number() },
      { description: 'The number of PrivateLink endpoints on the Network, when listing networks.' },
    ),
  ),
  projects: t.Optional(
    t.Object(
      { count: t.Number(), ids: t.Array(t.String()) },
      { description: 'Metadata about any projects associated with the Network.' },
    ),
  ),
  region: t.Optional(t.String({ description: 'The Vercel region in which the Network exists.' })),
  status: t.UnionEnum(['create_in_progress', 'delete_in_progress', 'error', 'ready'], {
    description: 'The status of the Network.',
    default: undefined,
  }),
  teamId: t.String({ description: 'The unique identifier of the Team that owns the Network.' }),
  vpcId: t.Optional(t.String({ description: 'The ID of the VPC which hosts the network.' })),
})

export const PrivateLinkEndpointSchema = t.Object(
  {
    awsDnsEntries: t.Optional(
      t.Array(t.String(), {
        example: [
          'vpce-0123456789abcdef0-a1b2c3d4.vpce-svc-0123456789abcdef0.us-east-1.vpce.amazonaws.com',
        ],
        description:
          'The regional DNS names assigned to the endpoint by AWS. Use these to reach the service when private DNS is not enabled.',
      }),
    ),
    awsServiceName: t.String({
      example: 'com.amazonaws.vpce.us-east-1.vpce-svc-0123456789abcdef0',
      description: 'The AWS VPC endpoint service the endpoint connects to.',
    }),
    createdAt: t.Number({
      example: 1610963878358,
      description:
        'Timestamp in milliseconds since the UNIX epoch for when the endpoint was created.',
    }),
    endpointId: t.String({
      example: 'ple_a1b2c3d4e5f6g7h8',
      description: 'The unique identifier of the PrivateLink endpoint.',
    }),
    name: t.String({
      example: 'payments-db',
      description: 'The name of the PrivateLink endpoint, shown in the Vercel dashboard.',
    }),
    privateDnsNames: t.Optional(
      t.Array(t.String(), {
        example: ['payments.internal.example.com'],
        description:
          'The private DNS names of the endpoint service, populated when private DNS is enabled for the endpoint.',
      }),
    ),
    projectId: t.String({
      example: 'prj_a1b2c3d4e5f6g7h8',
      description: 'The identifier of the project the PrivateLink endpoint belongs to.',
    }),
    status: t.UnionEnum(
      [
        'available',
        'creating',
        'deleting',
        'failed',
        'pending-acceptance',
        'provisioning',
        'rejected',
      ],
      {
        example: 'available',
        description:
          'The current state of the endpoint. - `creating`: the endpoint is being created. - `pending-acceptance`: waiting for the endpoint service owner to accept the connection. Only occurs for services that require manual acceptance. - `provisioning`: the connection was accepted and AWS is finishing setup. - `available`: the endpoint is fully provisioned and ready to use. - `rejected`: the endpoint service owner rejected the connection. - `failed`: the endpoint could not be provisioned. - `deleting`: the endpoint is being deleted.',
        default: undefined,
      },
    ),
    statusMessage: t.Optional(
      t.String({
        example:
          'Endpoint did not become available in time. Try deleting and recreating, or visit https://vercel.com/help if the issue persists.',
        description:
          'A human-readable explanation of why the endpoint could not be provisioned. Only set when `status` is `failed`, and absent for every other status including `rejected`, since AWS does not report a rejection reason.',
      }),
    ),
    teamId: t.String({
      example: 'team_a1b2c3d4e5f6g7h8',
      description: 'The identifier of the team that owns the PrivateLink endpoint.',
    }),
    updatedAt: t.Number({
      example: 1610963878358,
      description:
        'Timestamp in milliseconds since the UNIX epoch for when the endpoint was last updated.',
    }),
    vercelRegion: t.String({
      example: 'iad1',
      description: 'The Vercel region the endpoint is provisioned in.',
    }),
    vpcEndpointId: t.Optional(
      t.String({
        example: 'vpce-0123456789abcdef0',
        description:
          'The identifier of the underlying AWS VPC endpoint. Absent until AWS has created the endpoint.',
      }),
    ),
  },
  {
    description:
      'A PrivateLink endpoint, which connects a project to an AWS VPC endpoint service in a single region so that traffic reaches the service over AWS PrivateLink rather than the public internet.',
  },
)

export const ConnectTriggerDestinationSchema = t.Object(
  {
    branch: t.Optional(
      t.String({ description: 'Git branch used to select a preview deployment.' }),
    ),
    customEnvironmentId: t.Optional(
      t.String({
        description:
          'Stable custom-environment ID to route this destination to. Mutually exclusive with `branch`; omitted destinations keep the legacy production behavior.',
      }),
    ),
    path: t.Optional(
      t.String({ description: 'Route path that receives the forwarded trigger request.' }),
    ),
    projectId: t.String({ description: 'Vercel project that receives matching trigger requests.' }),
  },
  {
    description:
      'Destinations that incoming triggers should be forwarded to. Limited to 3 entries. Set the initial destination with `triggerDestination` during creation. Replace the complete set with `PATCH /v1/connect/connectors/{connector}/trigger-destinations`. Computed routing environments are stored internally, not returned here.',
  },
)

export const ConnectTriggerConfigurationSchema = t.Object(
  {
    enabled: t.Union([t.Literal(false), t.Literal(true)], {
      description: 'Whether incoming triggers are enabled for the connector.',
    }),
  },
  { description: 'Incoming trigger configuration. Only present when enabled.' },
)

export const ConnectConnectorSchema = t.Object(
  {
    accentColor: t.Optional(
      t.String({ description: 'Hex accent color (e.g., `#000000`) for branding.' }),
    ),
    appTokens: t.Optional(
      t.Object(
        {
          crossInstallation: t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether one app token can be used across installations.',
          }),
          isStaticCredential: t.Union([t.Literal(false), t.Literal(true)]),
          permissionsUrl: t.Optional(
            t.String({
              description:
                "Link to the page on the service where this connector's app-level permissions are declared and granted, when the service has one and it differs from `clientUrl`.",
            }),
          ),
          requiresReinstallation: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'True when changing app token grants requires reinstalling the app, so tokens cannot be partitioned independently by requester environment.',
            }),
          ),
          scopes: t.Optional(
            t.Array(t.String(), {
              description:
                "Known allowed app-level scopes. For Slack this is the bot scope set configured on the app; for OAuth it is the connector's enabled `clientCredentials.scopes` configuration.",
            }),
          ),
          supportedAuthorizationDetails: t.Optional(
            t.Array(t.String(), {
              description: 'Supported OAuth authorization-detail type names.',
            }),
          ),
          supportsRefinement: t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether callers can narrow app-token grants per request.',
          }),
          supportsResources: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description: 'Whether callers can request resource-specific app tokens.',
            }),
          ),
        },
        { description: 'App-token capabilities and known grants for the connector.' },
      ),
    ),
    backgroundColor: t.Optional(
      t.String({ description: 'Hex background color (e.g., `#000000`) for branding.' }),
    ),
    clientUrl: t.Optional(
      t.Union([
        t.String({
          description:
            'Provider-side URL for viewing or managing the resource represented by the connector. The destination can be an app, account, phone line, or service instance, depending on the connector type.',
        }),
        t.Null(),
      ]),
    ),
    connectionMethod: t.Optional(
      t.String({
        description:
          'The connection method this connector was created from, when the create request named one.',
      }),
    ),
    createdAt: t.Number({ description: 'Creation time in epoch milliseconds.' }),
    createdBy: t.Optional(
      t.Union(
        [
          t.Object(
            { id: t.String(), type: t.Literal('app') },
            {
              description:
                'Principal that originally created the connector — either a Vercel user (interactive dashboard / CLI flow) or a Vercel deployment (OIDC-authenticated project, used by runtime auto-provisioning). See {@link ConnexPrincipal}. Optional: pre-existing rows from before this shape was introduced may carry no attribution at all.',
            },
          ),
          t.Object(
            {
              id: t.String({ description: 'Vercel user ID.' }),
              type: t.Literal('user', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that originally created the connector — either a Vercel user (interactive dashboard / CLI flow) or a Vercel deployment (OIDC-authenticated project, used by runtime auto-provisioning). See {@link ConnexPrincipal}. Optional: pre-existing rows from before this shape was introduced may carry no attribution at all.',
            },
          ),
          t.Object(
            {
              environment: t.Union([
                t.String(),
                t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
              ]),
              id: t.String({ description: 'Vercel project ID.' }),
              type: t.Literal('project', { description: 'Principal kind.' }),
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
    creationMode: t.Optional(
      t.UnionEnum(['managed', 'manual'], {
        description:
          'How the connector row was originally created. New create paths stamp this explicitly; older rows may omit it.',
        default: undefined,
      }),
    ),
    defaultInstallationId: t.Optional(
      t.String({
        description: 'Installation used when a token request does not specify an installation.',
      }),
    ),
    devsite: t.Optional(t.String({ description: 'Developer website for the connected service.' })),
    displayName: t.String({ description: 'Human-readable connector name.' }),
    docsite: t.Optional(
      t.String({ description: 'Developer documentation for the connected service.' }),
    ),
    events: t.Optional(
      t.Array(t.String(), {
        description:
          'Known events this connector subscribes to (e.g. Slack bot events, GitHub webhook events). Names are type-specific and validated by the managed-create flow when forwarded to the third-party service.',
      }),
    ),
    hasMcpEventDeliveries: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Whether Connect has successfully delivered an MCP event for this connector.',
      }),
    ),
    icon: t.Optional(
      t.String({
        description:
          'Connector branding icon. SHA-1 hash that resolves to the uploaded icon through the Vercel avatar service. Consumers render this with `https://vercel.com/api/www/avatar/{icon}`.',
      }),
    ),
    id: t.String({
      description: 'Stable `scl_` connector ID. Use this value directly in `{connector}`.',
    }),
    knownStale: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description:
          'Whether the connector is known to have been edited since the app package it publishes to the provider was last built, so that package no longer matches it. Absent when it was not computed, or when the connector type publishes no such package. Derived on every read rather than marked at edit time, so reverting an edit clears it. Only reported by connector types that publish a package a user has to re-publish by hand — Microsoft Teams today.',
      }),
    ),
    managed: t.Optional(
      t.Object(
        {
          sync: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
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
    mcpEventsUiVisibility: t.Optional(
      t.UnionEnum(['auto', 'hide', 'show'], {
        description:
          'MCP Events dashboard visibility. Defaults to auto: show after the first successful delivery.',
        default: undefined,
      }),
    ),
    name: t.String({ description: 'Connector name within the owning team.' }),
    redirectUri: t.Optional(
      t.String({
        description:
          "Redirect URI registered with the third-party service for this connector, if any. Used by `startAuthorization`/`startInstallation` to replay the exact URI back to the provider's token endpoint. Absent on connectors created before this field was introduced; those callers fall back to the `https://connect.vercel.com/callback` default.",
      }),
    ),
    reinstallAt: t.Optional(
      t.Number({
        description:
          'Time when this connector started requiring reinstallation because an installation-affecting app-token grant changed.',
      }),
    ),
    service: t.String({
      description:
        "Best-effort identifier of the third-party service this connector represents, independent of `type`. Examples: `'slack'`, `'mcp.linear.app'`, and `'auth.example.com'`. Always present in API responses.",
    }),
    serviceIcon: t.Optional(
      t.String({
        description:
          'Provider logo from the known-service registry, matched by `service`. Often an SVG data URL. Absent when the service is not in the registry.',
      }),
    ),
    supportedSubjectTypes: t.Array(t.String(), {
      description: 'Token subject types supported by the connector.',
    }),
    supportsIcon: t.Union([t.Literal(false), t.Literal('maybe'), t.Literal(true)], {
      description: 'Whether the connector icon can propagate to the provider.',
    }),
    supportsInstallation: t.Union([t.Literal(false), t.Literal(true)], {
      description: 'Whether the connector supports an installation flow.',
    }),
    supportsManagedEjection: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Whether this managed connector can disconnect from its manager.',
      }),
    ),
    supportsRevocation: t.Union([t.Literal(false), t.Literal(true)], {
      description: 'Whether Connect can revoke tokens for this connector.',
    }),
    supportsTriggers: t.Union([t.Literal(false), t.Literal(true)], {
      description:
        'Whether this connector type supports trigger webhooks. Derived from the type definition; indicates that `triggers` and `triggerDestinations` may be meaningful for this connector.',
    }),
    target: t.Optional(
      t.String({
        description: "Which of the service's products/surfaces this connector points at.",
      }),
    ),
    triggerDestinations: t.Optional(
      t.Array(ConnectTriggerDestinationSchema, {
        description:
          'Destinations that incoming triggers should be forwarded to. Limited to 3 entries. Set the initial destination with `triggerDestination` during creation. Replace the complete set with `PATCH /v1/connect/connectors/{connector}/trigger-destinations`. Computed routing environments are stored internally, not returned here.',
      }),
    ),
    triggers: t.Optional(ConnectTriggerConfigurationSchema),
    type: t.UnionEnum(
      [
        'api-key',
        'aws-oidc',
        'custom',
        'discord',
        'github',
        'linear',
        'linq',
        'microsoft-entra',
        'microsoft-teams',
        'oauth',
        'photon',
        'salesforce',
        'sendblue',
        'slack',
        'snowflake',
        'snowflake-wif',
        'stripe-api-key',
      ],
      { description: 'Connector implementation type.', default: undefined },
    ),
    typeIcon: t.Optional(
      t.String({ description: 'Icon identifier supplied by the connector type.' }),
    ),
    typeName: t.String({ description: 'Human-readable name of the connector type.' }),
    uid: t.String({
      description: 'Team-scoped UID. URL-encode this value before using it in `{connector}`.',
    }),
    updatedAt: t.Number({ description: 'Last update time in epoch milliseconds.' }),
    updatedBy: t.Optional(
      t.Union(
        [
          t.Object(
            { id: t.String(), type: t.Literal('app') },
            {
              description:
                'Principal that most recently mutated the connector. Same shape as {@link createdBy} but tracks the most recent updater, not the original creator. At create time the two fields point at the same principal; they diverge on the first subsequent update.',
            },
          ),
          t.Object(
            {
              id: t.String({ description: 'Vercel user ID.' }),
              type: t.Literal('user', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that most recently mutated the connector. Same shape as {@link createdBy} but tracks the most recent updater, not the original creator. At create time the two fields point at the same principal; they diverge on the first subsequent update.',
            },
          ),
          t.Object(
            {
              environment: t.Union([
                t.String(),
                t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
              ]),
              id: t.String({ description: 'Vercel project ID.' }),
              type: t.Literal('project', { description: 'Principal kind.' }),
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
    userTokens: t.Optional(
      t.Object(
        {
          crossInstallation: t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether one user token can be used across installations.',
          }),
          isStaticCredential: t.Union([t.Literal(false), t.Literal(true)]),
          manualCredentialInput: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'User authorization is completed by the Connect consent screen submitting a credential instead of an OAuth redirect.',
            }),
          ),
          scopes: t.Optional(
            t.Array(t.String(), {
              description:
                "Known allowed user-level scopes. For Slack this is the user scope set configured on the app; for OAuth it is the connector's enabled `userAuthorization.scopes` configuration.",
            }),
          ),
          supportedAuthorizationDetails: t.Optional(
            t.Array(t.String(), {
              description: 'Supported OAuth authorization-detail type names.',
            }),
          ),
          supportsRefinement: t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether callers can narrow user-token grants per request.',
          }),
          supportsResources: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description: 'Whether callers can request resource-specific user tokens.',
            }),
          ),
        },
        { description: 'User-token capabilities and known grants for the connector.' },
      ),
    ),
    website: t.Optional(t.String({ description: 'Public website for the connected service.' })),
  },
  { description: 'A connector that defines how Vercel accesses an external service.' },
)

export const ConnectPaginationSchema = t.Object(
  {
    next: t.Union([
      t.String({ description: 'Opaque value to pass as `cursor` on the next request.' }),
      t.Null(),
    ]),
  },
  { description: 'Cursor for the next page.' },
)

export const ConnectConnectorListSchema = t.Object(
  {
    connectors: t.Array(ConnectConnectorSchema, { description: 'Connectors in this page.' }),
    pagination: ConnectPaginationSchema,
  },
  { description: 'Page of connectors.' },
)

export const ConnectConnectorCreateResultSchema = t.Object(
  {
    accentColor: t.Optional(
      t.String({ description: 'Hex accent color (e.g., `#000000`) for branding.' }),
    ),
    appTokens: t.Optional(
      t.Object(
        {
          crossInstallation: t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether one app token can be used across installations.',
          }),
          isStaticCredential: t.Union([t.Literal(false), t.Literal(true)]),
          permissionsUrl: t.Optional(
            t.String({
              description:
                "Link to the page on the service where this connector's app-level permissions are declared and granted, when the service has one and it differs from `clientUrl`.",
            }),
          ),
          requiresReinstallation: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'True when changing app token grants requires reinstalling the app, so tokens cannot be partitioned independently by requester environment.',
            }),
          ),
          scopes: t.Optional(
            t.Array(t.String(), {
              description:
                "Known allowed app-level scopes. For Slack this is the bot scope set configured on the app; for OAuth it is the connector's enabled `clientCredentials.scopes` configuration.",
            }),
          ),
          supportedAuthorizationDetails: t.Optional(
            t.Array(t.String(), {
              description: 'Supported OAuth authorization-detail type names.',
            }),
          ),
          supportsRefinement: t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether callers can narrow app-token grants per request.',
          }),
          supportsResources: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description: 'Whether callers can request resource-specific app tokens.',
            }),
          ),
        },
        { description: 'App-token capabilities and known grants for the connector.' },
      ),
    ),
    backgroundColor: t.Optional(
      t.String({ description: 'Hex background color (e.g., `#000000`) for branding.' }),
    ),
    clientUrl: t.Optional(
      t.Union([
        t.String({
          description:
            'Provider-side URL for viewing or managing the resource represented by the connector. The destination can be an app, account, phone line, or service instance, depending on the connector type.',
        }),
        t.Null(),
      ]),
    ),
    connectionMethod: t.Optional(
      t.String({
        description:
          'The connection method this connector was created from, when the create request named one.',
      }),
    ),
    createdAt: t.Number({ description: 'Creation time in epoch milliseconds.' }),
    createdBy: t.Optional(
      t.Union(
        [
          t.Object(
            { id: t.String(), type: t.Literal('app') },
            {
              description:
                'Principal that originally created the connector — either a Vercel user (interactive dashboard / CLI flow) or a Vercel deployment (OIDC-authenticated project, used by runtime auto-provisioning). See {@link ConnexPrincipal}. Optional: pre-existing rows from before this shape was introduced may carry no attribution at all.',
            },
          ),
          t.Object(
            {
              id: t.String({ description: 'Vercel user ID.' }),
              type: t.Literal('user', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that originally created the connector — either a Vercel user (interactive dashboard / CLI flow) or a Vercel deployment (OIDC-authenticated project, used by runtime auto-provisioning). See {@link ConnexPrincipal}. Optional: pre-existing rows from before this shape was introduced may carry no attribution at all.',
            },
          ),
          t.Object(
            {
              environment: t.Union([
                t.String(),
                t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
              ]),
              id: t.String({ description: 'Vercel project ID.' }),
              type: t.Literal('project', { description: 'Principal kind.' }),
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
    creationMode: t.Optional(
      t.UnionEnum(['managed', 'manual'], {
        description:
          'How the connector row was originally created. New create paths stamp this explicitly; older rows may omit it.',
        default: undefined,
      }),
    ),
    defaultInstallationId: t.Optional(
      t.String({
        description: 'Installation used when a token request does not specify an installation.',
      }),
    ),
    devsite: t.Optional(t.String({ description: 'Developer website for the connected service.' })),
    displayName: t.String({ description: 'Human-readable connector name.' }),
    docsite: t.Optional(
      t.String({ description: 'Developer documentation for the connected service.' }),
    ),
    events: t.Optional(
      t.Array(t.String(), {
        description:
          'Known events this connector subscribes to (e.g. Slack bot events, GitHub webhook events). Names are type-specific and validated by the managed-create flow when forwarded to the third-party service.',
      }),
    ),
    hasMcpEventDeliveries: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Whether Connect has successfully delivered an MCP event for this connector.',
      }),
    ),
    icon: t.Optional(
      t.String({
        description:
          'Connector branding icon. SHA-1 hash that resolves to the uploaded icon through the Vercel avatar service. Consumers render this with `https://vercel.com/api/www/avatar/{icon}`.',
      }),
    ),
    id: t.String({
      description: 'Stable `scl_` connector ID. Use this value directly in `{connector}`.',
    }),
    knownStale: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description:
          'Whether the connector is known to have been edited since the app package it publishes to the provider was last built, so that package no longer matches it. Absent when it was not computed, or when the connector type publishes no such package. Derived on every read rather than marked at edit time, so reverting an edit clears it. Only reported by connector types that publish a package a user has to re-publish by hand — Microsoft Teams today.',
      }),
    ),
    managed: t.Optional(
      t.Object(
        {
          sync: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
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
    mcpEventsUiVisibility: t.Optional(
      t.UnionEnum(['auto', 'hide', 'show'], {
        description:
          'MCP Events dashboard visibility. Defaults to auto: show after the first successful delivery.',
        default: undefined,
      }),
    ),
    name: t.String({ description: 'Connector name within the owning team.' }),
    redirectUri: t.Optional(
      t.String({
        description:
          "Redirect URI registered with the third-party service for this connector, if any. Used by `startAuthorization`/`startInstallation` to replay the exact URI back to the provider's token endpoint. Absent on connectors created before this field was introduced; those callers fall back to the `https://connect.vercel.com/callback` default.",
      }),
    ),
    reinstallAt: t.Optional(
      t.Number({
        description:
          'Time when this connector started requiring reinstallation because an installation-affecting app-token grant changed.',
      }),
    ),
    service: t.String({
      description:
        "Best-effort identifier of the third-party service this connector represents, independent of `type`. Examples: `'slack'`, `'mcp.linear.app'`, and `'auth.example.com'`. Always present in API responses.",
    }),
    serviceIcon: t.Optional(
      t.String({
        description:
          'Provider logo from the known-service registry, matched by `service`. Often an SVG data URL. Absent when the service is not in the registry.',
      }),
    ),
    supportedSubjectTypes: t.Array(t.String(), {
      description: 'Token subject types supported by the connector.',
    }),
    supportsIcon: t.Union([t.Literal(false), t.Literal('maybe'), t.Literal(true)], {
      description: 'Whether the connector icon can propagate to the provider.',
    }),
    supportsInstallation: t.Union([t.Literal(false), t.Literal(true)], {
      description: 'Whether the connector supports an installation flow.',
    }),
    supportsManagedEjection: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Whether this managed connector can disconnect from its manager.',
      }),
    ),
    supportsRevocation: t.Union([t.Literal(false), t.Literal(true)], {
      description: 'Whether Connect can revoke tokens for this connector.',
    }),
    supportsTriggers: t.Union([t.Literal(false), t.Literal(true)], {
      description:
        'Whether this connector type supports trigger webhooks. Derived from the type definition; indicates that `triggers` and `triggerDestinations` may be meaningful for this connector.',
    }),
    target: t.Optional(
      t.String({
        description: "Which of the service's products/surfaces this connector points at.",
      }),
    ),
    triggerDestinations: t.Optional(
      t.Array(ConnectTriggerDestinationSchema, {
        description:
          'Destinations that incoming triggers should be forwarded to. Limited to 3 entries. Set the initial destination with `triggerDestination` during creation. Replace the complete set with `PATCH /v1/connect/connectors/{connector}/trigger-destinations`. Computed routing environments are stored internally, not returned here.',
      }),
    ),
    triggers: t.Optional(ConnectTriggerConfigurationSchema),
    type: t.UnionEnum(
      [
        'api-key',
        'aws-oidc',
        'custom',
        'discord',
        'github',
        'linear',
        'linq',
        'microsoft-entra',
        'microsoft-teams',
        'oauth',
        'photon',
        'salesforce',
        'sendblue',
        'slack',
        'snowflake',
        'snowflake-wif',
        'stripe-api-key',
      ],
      { description: 'Connector implementation type.', default: undefined },
    ),
    typeIcon: t.Optional(
      t.String({ description: 'Icon identifier supplied by the connector type.' }),
    ),
    typeName: t.String({ description: 'Human-readable name of the connector type.' }),
    uid: t.String({
      description: 'Team-scoped UID. URL-encode this value before using it in `{connector}`.',
    }),
    updatedAt: t.Number({ description: 'Last update time in epoch milliseconds.' }),
    updatedBy: t.Optional(
      t.Union(
        [
          t.Object(
            { id: t.String(), type: t.Literal('app') },
            {
              description:
                'Principal that most recently mutated the connector. Same shape as {@link createdBy} but tracks the most recent updater, not the original creator. At create time the two fields point at the same principal; they diverge on the first subsequent update.',
            },
          ),
          t.Object(
            {
              id: t.String({ description: 'Vercel user ID.' }),
              type: t.Literal('user', { description: 'Principal kind.' }),
            },
            {
              description:
                'Principal that most recently mutated the connector. Same shape as {@link createdBy} but tracks the most recent updater, not the original creator. At create time the two fields point at the same principal; they diverge on the first subsequent update.',
            },
          ),
          t.Object(
            {
              environment: t.Union([
                t.String(),
                t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
              ]),
              id: t.String({ description: 'Vercel project ID.' }),
              type: t.Literal('project', { description: 'Principal kind.' }),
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
    userTokens: t.Optional(
      t.Object(
        {
          crossInstallation: t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether one user token can be used across installations.',
          }),
          isStaticCredential: t.Union([t.Literal(false), t.Literal(true)]),
          manualCredentialInput: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description:
                'User authorization is completed by the Connect consent screen submitting a credential instead of an OAuth redirect.',
            }),
          ),
          scopes: t.Optional(
            t.Array(t.String(), {
              description:
                "Known allowed user-level scopes. For Slack this is the user scope set configured on the app; for OAuth it is the connector's enabled `userAuthorization.scopes` configuration.",
            }),
          ),
          supportedAuthorizationDetails: t.Optional(
            t.Array(t.String(), {
              description: 'Supported OAuth authorization-detail type names.',
            }),
          ),
          supportsRefinement: t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether callers can narrow user-token grants per request.',
          }),
          supportsResources: t.Optional(
            t.Union([t.Literal(false), t.Literal(true)], {
              description: 'Whether callers can request resource-specific user tokens.',
            }),
          ),
        },
        { description: 'User-token capabilities and known grants for the connector.' },
      ),
    ),
    website: t.Optional(t.String({ description: 'Public website for the connected service.' })),
  },
  { description: 'Connector created by the request.' },
)

export const ConnectConnectorCreateDataSchema = t.Union(
  [
    t.Object(
      {
        serverUrl: t.Optional(
          t.String({ description: 'Authorization server base URL used for discovery.' }),
        ),
        serverConfig: t.Optional(
          t.Object(
            {
              issuer: t.Optional(t.String({ description: 'Authorization server issuer URL.' })),
              authorization_endpoint: t.Optional(
                t.String({ description: 'OAuth authorization endpoint URL.' }),
              ),
              token_endpoint: t.Optional(t.String({ description: 'OAuth token endpoint URL.' })),
              userinfo_endpoint: t.Optional(
                t.String({ description: 'OpenID Connect UserInfo endpoint URL.' }),
              ),
              jwks_uri: t.Optional(
                t.String({ description: 'URL of the authorization server JSON Web Key Set.' }),
              ),
              jwks: t.Optional(
                t.Object(
                  {
                    keys: t.Array(
                      t.Object({
                        kty: t.String({ description: 'JSON Web Key type.' }),
                        kid: t.Optional(t.String({ description: 'JSON Web Key identifier.' })),
                        use: t.Optional(
                          t.UnionEnum(['sig', 'enc'], {
                            description: 'Intended key use: signing or encryption.',
                            default: undefined,
                          }),
                        ),
                        key_ops: t.Optional(
                          t.Array(t.String(), {
                            description: 'Operations permitted for this key.',
                          }),
                        ),
                        alg: t.Optional(
                          t.String({ description: 'Algorithm intended for this key.' }),
                        ),
                      }),
                      { description: 'JSON Web Keys published by the authorization server.' },
                    ),
                  },
                  { description: 'Inline authorization server JSON Web Key Set.' },
                ),
              ),
              revocation_endpoint: t.Optional(
                t.String({ description: 'OAuth token revocation endpoint URL.' }),
              ),
              introspection_endpoint: t.Optional(
                t.String({ description: 'OAuth token introspection endpoint URL.' }),
              ),
              end_session_endpoint: t.Optional(
                t.String({ description: 'OpenID Connect session termination endpoint URL.' }),
              ),
              device_authorization_endpoint: t.Optional(
                t.String({ description: 'OAuth device authorization endpoint URL.' }),
              ),
              registration_endpoint: t.Optional(
                t.String({ description: 'OAuth dynamic client registration endpoint URL.' }),
              ),
              response_types_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'OAuth response types supported by the server.',
                }),
              ),
              token_endpoint_auth_methods_supported: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Token endpoint client authentication methods supported by the server.',
                }),
              ),
              token_endpoint_auth_signing_alg_values_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'Signing algorithms supported for token endpoint authentication.',
                }),
              ),
              scopes_supported: t.Optional(
                t.Array(t.String(), { description: 'OAuth scopes supported by the server.' }),
              ),
              grant_types_supported: t.Optional(
                t.Array(t.String(), { description: 'OAuth grant types supported by the server.' }),
              ),
              authorization_grant_profiles_supported: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Supported authorization grant profiles. urn:ietf:params:oauth:grant-profile:id-jag advertises XAA resource support.',
                }),
              ),
              identity_chaining_requested_token_types_supported: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Token types supported for identity chaining. urn:ietf:params:oauth:token-type:id-jag advertises XAA IdP support.',
                }),
              ),
              response_modes_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'OAuth response modes supported by the server.',
                }),
              ),
              subject_types_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'OpenID Connect subject identifier types supported by the server.',
                }),
              ),
              id_token_signing_alg_values_supported: t.Optional(
                t.Array(t.String(), { description: 'Signing algorithms supported for ID tokens.' }),
              ),
              id_token_encryption_alg_values_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'Key management algorithms supported for encrypted ID tokens.',
                }),
              ),
              id_token_encryption_enc_values_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'Content encryption algorithms supported for encrypted ID tokens.',
                }),
              ),
              claim_types_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'OpenID Connect claim value types supported by the server.',
                }),
              ),
              claims_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'Claims that the authorization server can return.',
                }),
              ),
              code_challenge_methods_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'PKCE code challenge methods supported by the server.',
                }),
              ),
              prompt_values_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'Authorization prompt values supported by the server.',
                }),
              ),
              claims_parameter_supported: t.Optional(
                t.Boolean({
                  description: 'Whether authorization requests can use the claims parameter.',
                }),
              ),
              request_parameter_supported: t.Optional(
                t.Boolean({
                  description: 'Whether authorization requests can use signed request objects.',
                }),
              ),
              request_uri_parameter_supported: t.Optional(
                t.Boolean({ description: 'Whether authorization requests can use request_uri.' }),
              ),
              require_request_uri_registration: t.Optional(
                t.Boolean({
                  description: 'Whether request_uri values must be registered in advance.',
                }),
              ),
              service_documentation: t.Optional(
                t.String({ description: 'Authorization server documentation URL.' }),
              ),
              op_policy_uri: t.Optional(
                t.String({ description: 'Authorization server privacy policy URL.' }),
              ),
              op_tos_uri: t.Optional(
                t.String({ description: 'Authorization server terms of service URL.' }),
              ),
              logo_uri: t.Optional(t.String({ description: 'Authorization server logo URL.' })),
              client_id_metadata_document_supported: t.Optional(
                t.Boolean({
                  description: 'Whether the server supports OAuth client ID metadata documents.',
                }),
              ),
              authorization_details_types_supported: t.Optional(
                t.Array(t.String(), {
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
        clientId: t.String({ description: 'OAuth client ID assigned by the provider.' }),
        clientName: t.Optional(t.String({ description: 'OAuth client name.' })),
        clientSecret: t.Optional(
          t.String({
            description:
              'OAuth client secret. On update, an empty string removes the stored secret. An update that changes the authorization server also removes it unless the same update sends a new one.',
            writeOnly: true,
          }),
        ),
        tokenEndpointAuthMethod: t.Optional(
          t.String({
            description:
              'OAuth token endpoint authentication method. Common values are client_secret_post, client_secret_basic, none, and private_key_jwt. If omitted, Vercel selects a supported method from serverConfig and otherwise uses client_secret_post.',
          }),
        ),
        responseType: t.Optional(
          t.String({
            description:
              'OAuth authorization response type. Defaults to code. Other provider-supported values are accepted. An empty string clears the configured type.',
          }),
        ),
        pkceRequired: t.Optional(
          t.Boolean({ description: 'Whether user authorization must use PKCE.' }),
        ),
        codeChallengeMethod: t.Optional(
          t.String({
            description:
              'PKCE code challenge method. Supported values are S256 and plain. Vercel prefers S256 when the provider supports it. An empty string clears the configured method.',
          }),
        ),
        userAuthorization: t.Optional(
          t.Object(
            {
              enabled: t.Boolean({ description: 'Whether this OAuth grant is enabled.' }),
              scopes: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
            },
            { additionalProperties: false, description: 'User authorization grant settings.' },
          ),
        ),
        refreshTokens: t.Optional(
          t.Object(
            { enabled: t.Boolean({ description: 'Whether this OAuth grant is enabled.' }) },
            { additionalProperties: false, description: 'Refresh token settings.' },
          ),
        ),
        clientCredentials: t.Optional(
          t.Object(
            {
              enabled: t.Boolean({ description: 'Whether this OAuth grant is enabled.' }),
              scopes: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
            },
            { additionalProperties: false, description: 'Client credentials grant settings.' },
          ),
        ),
        forwardedClaims: t.Optional(
          t.Object(
            {
              idToken: t.Optional(
                t.Array(t.String(), {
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
        defaultAudience: t.Optional(
          t.String({
            description:
              'Default audience used when a token request omits one. An empty string clears the default.',
          }),
        ),
        defaultResource: t.Optional(
          t.String({
            description:
              'Default RFC 8707 resource sent on authorization and token requests when a token request omits one. An empty string clears the default.',
          }),
        ),
        defaultTokenExpiresIn: t.Optional(
          t.Number({
            minimum: 60,
            description:
              'Default token lifetime in seconds to use when the token response omits expires_in.',
          }),
        ),
        authorizationUrlParams: t.Optional(
          t.Record(t.String(), t.String(), {
            description: 'Extra query parameters added to authorization URLs.',
          }),
        ),
        jwtBearer: t.Optional(
          t.Object(
            {
              enabled: t.Optional(
                t.Boolean({ description: 'Whether JWT bearer grants are enabled.' }),
              ),
              scopes: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
              sub: t.Optional(t.String({ description: 'Default JWT subject claim.' })),
              iss: t.Optional(t.String({ description: 'Default JWT issuer claim.' })),
              aud: t.Optional(t.String({ description: 'Default JWT audience claim.' })),
              additionalClaims: t.Optional(
                t.Record(t.String(), t.Unknown(), {
                  description: 'Additional claims included in generated JWT assertions.',
                }),
              ),
              ttl: t.Optional(
                t.Number({ exclusiveMinimum: 0, description: 'JWT lifetime in seconds.' }),
              ),
              useClientCredentials: t.Optional(
                t.Boolean({
                  description: 'Whether JWT bearer requests also use client credentials.',
                }),
              ),
            },
            { additionalProperties: false, description: 'JWT bearer grant settings.' },
          ),
        ),
        clientAssertion: t.Optional(
          t.Object(
            {
              type: t.Optional(
                t.String({
                  description:
                    'OAuth client assertion type. Defaults to urn:ietf:params:oauth:client-assertion-type:jwt-bearer. An empty string clears the configured type.',
                }),
              ),
              ttl: t.Optional(
                t.Number({
                  exclusiveMinimum: 0,
                  description: 'Client assertion lifetime in seconds.',
                }),
              ),
              claims: t.Optional(
                t.Record(t.String(), t.Unknown(), {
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
      { additionalProperties: false, title: 'type:oauth' },
    ),
    t.Object(
      {
        subjectType: t.Optional(
          t.UnionEnum(['app', 'user'], {
            description:
              'Which subject the connector issues tokens for. Defaults to \\"app\\" (connector-level keys). \\"user\\" connectors store no connector-level values; each user supplies their own key during authorization.',
            default: undefined,
          }),
        ),
        values: t.Optional(
          t.Array(
            t.Object(
              {
                value: t.String({ description: 'API key value.', writeOnly: true }),
                scope: t.Optional(
                  t.String({ description: 'Optional scope associated with the API key value.' }),
                ),
                expiresAt: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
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
        serviceUrls: t.Optional(
          t.Array(t.String({ format: 'uri' }), {
            minItems: 1,
            maxItems: 8,
            description: 'The HTTPS resources the API key authenticates against.',
          }),
        ),
        instructions: t.Optional(
          t.String({
            maxLength: 4000,
            description:
              'Markdown instructions shown to each user on the authorization screen, explaining how to obtain the key they should paste.',
          }),
        ),
      },
      { additionalProperties: false, title: 'type:api-key' },
    ),
    t.Object(
      {
        appId: t.Integer({
          maximum: 9007199254740991,
          exclusiveMinimum: 0,
          description: 'GitHub App numeric ID.',
        }),
        appSlug: t.String({ description: 'GitHub App slug.' }),
        appName: t.String({ description: 'GitHub App display name.' }),
        clientId: t.String({ description: 'OAuth client ID assigned by GitHub.' }),
        owner: t.Optional(
          t.Object(
            {
              type: t.UnionEnum(['user', 'organization', 'User', 'Organization'], {
                description: 'GitHub App owner type.',
                default: undefined,
              }),
              id: t.Integer({
                maximum: 9007199254740991,
                description: 'GitHub App owner numeric ID.',
              }),
              slug: t.String({ description: 'GitHub App owner login.' }),
              name: t.Optional(t.String({ description: 'GitHub App owner display name.' })),
            },
            { additionalProperties: false, description: 'GitHub App owner.' },
          ),
        ),
        clientSecret: t.Optional(
          t.String({ description: 'GitHub App OAuth client secret.', writeOnly: true }),
        ),
        privateKeyPem: t.Optional(
          t.String({ description: 'GitHub App private key in PEM format.', writeOnly: true }),
        ),
        webhookSecret: t.Optional(
          t.String({ description: 'GitHub App webhook secret.', writeOnly: true }),
        ),
        extras: t.Optional(
          t.Record(t.String(), t.Unknown(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false, title: 'type:github' },
    ),
    t.Object(
      {
        appId: t.Optional(t.String({ description: 'Linear application ID.' })),
        appName: t.Optional(t.String({ description: 'Linear application name.' })),
        clientId: t.String({ description: 'OAuth client ID assigned by Linear.' }),
        clientSecret: t.String({ description: 'Linear OAuth client secret.', writeOnly: true }),
        webhookSecret: t.Optional(
          t.String({ description: 'Linear webhook verification secret.', writeOnly: true }),
        ),
        appScopes: t.Optional(
          t.Array(t.String(), {
            description: 'OAuth scopes requested for Linear application tokens.',
          }),
        ),
        userScopes: t.Optional(
          t.Array(t.String(), { description: 'OAuth scopes requested for Linear user tokens.' }),
        ),
        ownerOrganization: t.Optional(
          t.Object(
            {
              id: t.String({ description: 'Linear organization ID.' }),
              slug: t.String({ description: 'Linear organization slug.' }),
              name: t.String({ description: 'Linear organization name.' }),
              logoUrl: t.Optional(
                t.Union([t.String({ description: 'Linear organization logo URL.' }), t.Null()]),
              ),
            },
            {
              additionalProperties: false,
              description: 'Linear organization that owns the OAuth application.',
            },
          ),
        ),
        application: t.Optional(
          t.Object(
            {
              id: t.String({ description: 'Linear OAuth application ID.' }),
              clientId: t.String({ description: 'Linear OAuth client ID.' }),
              name: t.String({ description: 'Linear OAuth application name.' }),
              description: t.Optional(
                t.Union([
                  t.String({ description: 'Linear OAuth application description.' }),
                  t.Null(),
                ]),
              ),
              developer: t.Optional(
                t.Union([
                  t.String({ description: 'Linear OAuth application developer name.' }),
                  t.Null(),
                ]),
              ),
              developerUrl: t.Optional(
                t.Union([
                  t.String({ description: 'Linear OAuth application developer URL.' }),
                  t.Null(),
                ]),
              ),
              imageUrl: t.Optional(
                t.Union([
                  t.String({ description: 'Linear OAuth application image URL.' }),
                  t.Null(),
                ]),
              ),
              redirectUris: t.Optional(
                t.Array(t.String(), {
                  description: 'Registered redirect URIs for the Linear OAuth application.',
                }),
              ),
              distribution: t.Optional(
                t.Union([
                  t.String({ description: 'Linear OAuth application distribution mode.' }),
                  t.Null(),
                ]),
              ),
              webhookResourceTypes: t.Optional(
                t.Array(t.String(), {
                  description: 'Linear resource types delivered to the webhook.',
                }),
              ),
              webhookUrl: t.Optional(
                t.Union([t.String({ description: 'Linear webhook URL.' }), t.Null()]),
              ),
              webhookEnabled: t.Optional(
                t.Boolean({ description: 'Whether the Linear webhook is enabled.' }),
              ),
              createdAt: t.Optional(
                t.String({ description: 'Linear OAuth application creation timestamp.' }),
              ),
              updatedAt: t.Optional(
                t.String({ description: 'Linear OAuth application update timestamp.' }),
              ),
            },
            { additionalProperties: false, description: 'Linear OAuth application metadata.' },
          ),
        ),
        extras: t.Optional(
          t.Record(t.String(), t.Unknown(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false, title: 'type:linear' },
    ),
    t.Object(
      {
        apiToken: t.String({
          description: 'Linq partner API token for the shared line.',
          writeOnly: true,
        }),
        phoneNumbers: t.Optional(t.Array(t.String({ pattern: '^\\\\+[1-9]\\\\d{1,14}$' }))),
      },
      { additionalProperties: false, title: 'type:linq' },
    ),
    t.Object(
      {
        consumerKey: t.String({ description: 'Salesforce connected app consumer key.' }),
        consumerSecret: t.String({
          description: 'Salesforce connected app consumer secret.',
          writeOnly: true,
        }),
        loginHost: t.String({
          description: 'Salesforce login host, such as login.salesforce.com.',
        }),
      },
      { additionalProperties: false, title: 'type:salesforce' },
    ),
    t.Object(
      {
        apiKeyId: t.String({ description: 'Sendblue API key id (`sb-api-key-id`).' }),
        apiSecretKey: t.String({
          description: 'Sendblue API secret key (`sb-api-secret-key`).',
          writeOnly: true,
        }),
        phoneNumbers: t.Optional(
          t.Array(t.String({ pattern: '^\\\\+[1-9]\\\\d{1,14}$' }), {
            description:
              "E.164 Sendblue lines this connector sends and receives on. Used as the connector's display name, and the only lines its webhooks are registered for; an empty array clears them, which also removes the webhook subscription.",
          }),
        ),
      },
      { additionalProperties: false, title: 'type:sendblue' },
    ),
    t.Object(
      {
        appId: t.String({ description: 'Slack app ID.' }),
        appName: t.String({ description: 'Slack app display name.' }),
        clientId: t.String({ description: 'OAuth client ID assigned by Slack.' }),
        clientSecret: t.String({ description: 'Slack app OAuth client secret.', writeOnly: true }),
        slackTeam: t.Optional(
          t.Object(
            {
              id: t.String({ description: 'Slack workspace ID.' }),
              name: t.Optional(t.String({ description: 'Slack workspace name.' })),
              domain: t.Optional(t.String({ description: 'Slack workspace domain.' })),
            },
            { additionalProperties: false, description: 'Slack workspace metadata.' },
          ),
        ),
        signingSecret: t.Optional(
          t.String({ description: 'Slack request signing secret.', writeOnly: true }),
        ),
        verificationToken: t.Optional(
          t.String({ description: 'Legacy Slack webhook verification token.', writeOnly: true }),
        ),
        botScopes: t.Optional(
          t.Array(t.String(), { description: 'OAuth scopes requested for Slack bot tokens.' }),
        ),
        userScopes: t.Optional(
          t.Array(t.String(), { description: 'OAuth scopes requested for Slack user tokens.' }),
        ),
        slashCommands: t.Optional(
          t.Array(
            t.Object(
              {
                command: t.String({
                  pattern: '^\\\\/',
                  maxLength: 32,
                  description: 'Slash command including its leading slash.',
                }),
                description: t.String({
                  maxLength: 2000,
                  description: 'Description shown for the slash command in Slack.',
                }),
                usageHint: t.Optional(
                  t.String({
                    maxLength: 1000,
                    description: 'Optional usage hint shown for the slash command.',
                  }),
                ),
                shouldEscape: t.Optional(
                  t.Boolean({ description: 'Whether Slack should escape command arguments.' }),
                ),
              },
              { additionalProperties: false },
            ),
            { maxItems: 50, description: 'Slash commands configured for the managed Slack app.' },
          ),
        ),
        shortcuts: t.Optional(
          t.Array(
            t.Object(
              {
                type: t.UnionEnum(['global', 'message'], {
                  description: 'Where Slack exposes the shortcut.',
                  default: undefined,
                }),
                name: t.String({ description: 'Shortcut display name.' }),
                callbackId: t.String({
                  maxLength: 255,
                  description: 'Identifier included in the shortcut callback.',
                }),
                description: t.String({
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
        appHome: t.Optional(
          t.Object(
            {
              homeTabEnabled: t.Optional(
                t.Boolean({
                  description:
                    'Enable the Home tab for views.publish. Defaults to false for new apps.',
                }),
              ),
              messagesTabEnabled: t.Optional(
                t.Boolean({
                  description: 'Enable the Messages tab. Defaults to true for new apps.',
                }),
              ),
              messagesTabReadOnlyEnabled: t.Optional(
                t.Boolean({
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
        richPreviews: t.Optional(
          t.Object(
            {
              isActive: t.Optional(
                t.Boolean({
                  description: 'Enable Work Object previews. Defaults to false for new apps.',
                }),
              ),
              entityTypes: t.Optional(
                t.Array(t.String(), {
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
        codeChannels: t.Optional(
          t.Object(
            {
              enabled: t.Optional(
                t.Boolean({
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
        extras: t.Optional(
          t.Record(t.String(), t.Unknown(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false, title: 'type:slack' },
    ),
    t.Object(
      {
        clientName: t.Optional(t.String({ description: 'Snowflake OAuth client name.' })),
        accountIdentifier: t.String({ description: 'Snowflake account identifier.' }),
        defaultSessionRole: t.Optional(
          t.String({ description: 'Default Snowflake role for created sessions.' }),
        ),
        extras: t.Optional(
          t.Record(t.String(), t.Unknown(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false, title: 'type:snowflake' },
    ),
    t.Object(
      {
        clientName: t.Optional(t.String({ description: 'Snowflake client name.' })),
        accountIdentifier: t.Optional(t.String({ description: 'Snowflake account identifier.' })),
        extras: t.Optional(
          t.Record(t.String(), t.Unknown(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false, title: 'type:snowflake-wif' },
    ),
    t.Object(
      {
        projectId: t.String({ description: 'Photon project ID.' }),
        projectSecret: t.String({ description: 'Photon project secret.', writeOnly: true }),
        webhookSecret: t.Optional(
          t.String({ description: 'Photon webhook verification secret.', writeOnly: true }),
        ),
      },
      { additionalProperties: false, title: 'type:photon' },
    ),
    t.Object({}, { title: 'type:other' }),
  ],
  {
    description:
      'Provider configuration. With type, provide the complete configuration for that type. With service and connectionMethod, provide only credentials and preferences; Connect supplies the type, endpoints, templates, and defaults. Other connector types accept an arbitrary object.',
  },
)

export const ConnectCreateConnectorRequestSchema = t.Union([t.Unknown(), t.Unknown()], {
  description:
    'Create a connector with full provider configuration or with a known service connection method.',
})

export const ConnectReconsentSchema = t.Object(
  {
    scope: t.Literal('user', {
      description:
        'The affected authorization scope. user means each affected user must authorize again.',
    }),
  },
  {
    description:
      "Existing authorizations no longer cover the connector's configured scopes, so they must be re-authorized.",
  },
)

export const ConnectServiceSyncErrorSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(t.String(), {
        description: 'Connector fields that caused the synchronization error.',
      }),
    ),
    message: t.String({ description: 'Human-readable provider synchronization error.' }),
    vendor: t.Optional(
      t.Object({}, { description: 'Provider-specific error details that are safe to expose.' }),
    ),
  },
  { description: 'Provider synchronization errors, when synchronization is required.' },
)

export const ConnectServiceSyncSchema = t.Object(
  {
    errors: t.Optional(
      t.Array(ConnectServiceSyncErrorSchema, {
        description:
          'Provider synchronization errors. Present when serviceSync.status is required.',
      }),
    ),
    status: t.UnionEnum(['done', 'required'], {
      description:
        'done means the external service was updated. required means the Vercel update was saved, but provider-side configuration still needs attention.',
      default: undefined,
    }),
  },
  { description: 'Provider-side configuration synchronization result.' },
)

export const ConnectConnectorUpdateResultSchema = t.Object(
  {
    connector: ConnectConnectorSchema,
    reconsentNeeded: t.Optional(ConnectReconsentSchema),
    reinstallNeeded: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description:
          'When true, prompt a team owner or administrator to reinstall the connector before relying on the change.',
      }),
    ),
    serviceSync: t.Optional(ConnectServiceSyncSchema),
    uninstallNeeded: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description:
          'When true, scopes were removed. The provider keeps scopes it already granted, so remove the app from the provider workspace and install it again before the removal takes effect. Reinstalling alone does not remove scopes.',
      }),
    ),
  },
  { description: 'Updated connector and any required provider follow-up actions.' },
)

export const ConnectConnectorUpdateDataSchema = t.Union(
  [
    t.Object(
      {
        serverUrl: t.Optional(
          t.String({ description: 'Authorization server base URL used for discovery.' }),
        ),
        serverConfig: t.Optional(
          t.Object(
            {
              issuer: t.Optional(t.String({ description: 'Authorization server issuer URL.' })),
              authorization_endpoint: t.Optional(
                t.String({ description: 'OAuth authorization endpoint URL.' }),
              ),
              token_endpoint: t.Optional(t.String({ description: 'OAuth token endpoint URL.' })),
              userinfo_endpoint: t.Optional(
                t.String({ description: 'OpenID Connect UserInfo endpoint URL.' }),
              ),
              jwks_uri: t.Optional(
                t.String({ description: 'URL of the authorization server JSON Web Key Set.' }),
              ),
              jwks: t.Optional(
                t.Object(
                  {
                    keys: t.Array(
                      t.Object({
                        kty: t.String({ description: 'JSON Web Key type.' }),
                        kid: t.Optional(t.String({ description: 'JSON Web Key identifier.' })),
                        use: t.Optional(
                          t.UnionEnum(['sig', 'enc'], {
                            description: 'Intended key use: signing or encryption.',
                            default: undefined,
                          }),
                        ),
                        key_ops: t.Optional(
                          t.Array(t.String(), {
                            description: 'Operations permitted for this key.',
                          }),
                        ),
                        alg: t.Optional(
                          t.String({ description: 'Algorithm intended for this key.' }),
                        ),
                      }),
                      { description: 'JSON Web Keys published by the authorization server.' },
                    ),
                  },
                  { description: 'Inline authorization server JSON Web Key Set.' },
                ),
              ),
              revocation_endpoint: t.Optional(
                t.String({ description: 'OAuth token revocation endpoint URL.' }),
              ),
              introspection_endpoint: t.Optional(
                t.String({ description: 'OAuth token introspection endpoint URL.' }),
              ),
              end_session_endpoint: t.Optional(
                t.String({ description: 'OpenID Connect session termination endpoint URL.' }),
              ),
              device_authorization_endpoint: t.Optional(
                t.String({ description: 'OAuth device authorization endpoint URL.' }),
              ),
              registration_endpoint: t.Optional(
                t.String({ description: 'OAuth dynamic client registration endpoint URL.' }),
              ),
              response_types_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'OAuth response types supported by the server.',
                }),
              ),
              token_endpoint_auth_methods_supported: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Token endpoint client authentication methods supported by the server.',
                }),
              ),
              token_endpoint_auth_signing_alg_values_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'Signing algorithms supported for token endpoint authentication.',
                }),
              ),
              scopes_supported: t.Optional(
                t.Array(t.String(), { description: 'OAuth scopes supported by the server.' }),
              ),
              grant_types_supported: t.Optional(
                t.Array(t.String(), { description: 'OAuth grant types supported by the server.' }),
              ),
              authorization_grant_profiles_supported: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Supported authorization grant profiles. urn:ietf:params:oauth:grant-profile:id-jag advertises XAA resource support.',
                }),
              ),
              identity_chaining_requested_token_types_supported: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Token types supported for identity chaining. urn:ietf:params:oauth:token-type:id-jag advertises XAA IdP support.',
                }),
              ),
              response_modes_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'OAuth response modes supported by the server.',
                }),
              ),
              subject_types_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'OpenID Connect subject identifier types supported by the server.',
                }),
              ),
              id_token_signing_alg_values_supported: t.Optional(
                t.Array(t.String(), { description: 'Signing algorithms supported for ID tokens.' }),
              ),
              id_token_encryption_alg_values_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'Key management algorithms supported for encrypted ID tokens.',
                }),
              ),
              id_token_encryption_enc_values_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'Content encryption algorithms supported for encrypted ID tokens.',
                }),
              ),
              claim_types_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'OpenID Connect claim value types supported by the server.',
                }),
              ),
              claims_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'Claims that the authorization server can return.',
                }),
              ),
              code_challenge_methods_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'PKCE code challenge methods supported by the server.',
                }),
              ),
              prompt_values_supported: t.Optional(
                t.Array(t.String(), {
                  description: 'Authorization prompt values supported by the server.',
                }),
              ),
              claims_parameter_supported: t.Optional(
                t.Boolean({
                  description: 'Whether authorization requests can use the claims parameter.',
                }),
              ),
              request_parameter_supported: t.Optional(
                t.Boolean({
                  description: 'Whether authorization requests can use signed request objects.',
                }),
              ),
              request_uri_parameter_supported: t.Optional(
                t.Boolean({ description: 'Whether authorization requests can use request_uri.' }),
              ),
              require_request_uri_registration: t.Optional(
                t.Boolean({
                  description: 'Whether request_uri values must be registered in advance.',
                }),
              ),
              service_documentation: t.Optional(
                t.String({ description: 'Authorization server documentation URL.' }),
              ),
              op_policy_uri: t.Optional(
                t.String({ description: 'Authorization server privacy policy URL.' }),
              ),
              op_tos_uri: t.Optional(
                t.String({ description: 'Authorization server terms of service URL.' }),
              ),
              logo_uri: t.Optional(t.String({ description: 'Authorization server logo URL.' })),
              client_id_metadata_document_supported: t.Optional(
                t.Boolean({
                  description: 'Whether the server supports OAuth client ID metadata documents.',
                }),
              ),
              authorization_details_types_supported: t.Optional(
                t.Array(t.String(), {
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
        clientId: t.Optional(t.String({ description: 'OAuth client ID.' })),
        clientName: t.Optional(t.String({ description: 'OAuth client name.' })),
        clientSecret: t.Optional(
          t.String({
            description:
              'OAuth client secret. On update, an empty string removes the stored secret. An update that changes the authorization server also removes it unless the same update sends a new one.',
            writeOnly: true,
          }),
        ),
        tokenEndpointAuthMethod: t.Optional(
          t.String({
            description:
              'OAuth token endpoint authentication method. Common values are client_secret_post, client_secret_basic, none, and private_key_jwt. If omitted, Vercel selects a supported method from serverConfig and otherwise uses client_secret_post.',
          }),
        ),
        responseType: t.Optional(
          t.String({
            description:
              'OAuth authorization response type. Defaults to code. Other provider-supported values are accepted. An empty string clears the configured type.',
          }),
        ),
        pkceRequired: t.Optional(
          t.Boolean({ description: 'Whether user authorization must use PKCE.' }),
        ),
        codeChallengeMethod: t.Optional(
          t.String({
            description:
              'PKCE code challenge method. Supported values are S256 and plain. Vercel prefers S256 when the provider supports it. An empty string clears the configured method.',
          }),
        ),
        userAuthorization: t.Optional(
          t.Object(
            {
              enabled: t.Boolean({ description: 'Whether this OAuth grant is enabled.' }),
              scopes: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
            },
            { additionalProperties: false, description: 'User authorization grant settings.' },
          ),
        ),
        refreshTokens: t.Optional(
          t.Object(
            { enabled: t.Boolean({ description: 'Whether this OAuth grant is enabled.' }) },
            { additionalProperties: false, description: 'Refresh token settings.' },
          ),
        ),
        clientCredentials: t.Optional(
          t.Object(
            {
              enabled: t.Boolean({ description: 'Whether this OAuth grant is enabled.' }),
              scopes: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
            },
            { additionalProperties: false, description: 'Client credentials grant settings.' },
          ),
        ),
        forwardedClaims: t.Optional(
          t.Object(
            {
              idToken: t.Optional(
                t.Array(t.String(), {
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
        defaultAudience: t.Optional(
          t.String({
            description:
              'Default audience used when a token request omits one. An empty string clears the default.',
          }),
        ),
        defaultResource: t.Optional(
          t.String({
            description:
              'Default RFC 8707 resource sent on authorization and token requests when a token request omits one. An empty string clears the default.',
          }),
        ),
        defaultTokenExpiresIn: t.Optional(
          t.Number({
            minimum: 60,
            description:
              'Default token lifetime in seconds to use when the token response omits expires_in.',
          }),
        ),
        authorizationUrlParams: t.Optional(
          t.Record(t.String(), t.String(), {
            description: 'Extra query parameters added to authorization URLs.',
          }),
        ),
        jwtBearer: t.Optional(
          t.Object(
            {
              enabled: t.Optional(
                t.Boolean({ description: 'Whether JWT bearer grants are enabled.' }),
              ),
              scopes: t.Optional(
                t.Array(t.String(), {
                  description:
                    'Default scopes to request when token params specify scopes: [\\"*\\"].',
                }),
              ),
              sub: t.Optional(t.String({ description: 'Default JWT subject claim.' })),
              iss: t.Optional(t.String({ description: 'Default JWT issuer claim.' })),
              aud: t.Optional(t.String({ description: 'Default JWT audience claim.' })),
              additionalClaims: t.Optional(
                t.Record(t.String(), t.Unknown(), {
                  description: 'Additional claims included in generated JWT assertions.',
                }),
              ),
              ttl: t.Optional(
                t.Number({ exclusiveMinimum: 0, description: 'JWT lifetime in seconds.' }),
              ),
              useClientCredentials: t.Optional(
                t.Boolean({
                  description: 'Whether JWT bearer requests also use client credentials.',
                }),
              ),
            },
            { additionalProperties: false, description: 'JWT bearer grant settings.' },
          ),
        ),
        clientAssertion: t.Optional(
          t.Object(
            {
              type: t.Optional(
                t.String({
                  description:
                    'OAuth client assertion type. Defaults to urn:ietf:params:oauth:client-assertion-type:jwt-bearer. An empty string clears the configured type.',
                }),
              ),
              ttl: t.Optional(
                t.Number({
                  exclusiveMinimum: 0,
                  description: 'Client assertion lifetime in seconds.',
                }),
              ),
              claims: t.Optional(
                t.Record(t.String(), t.Unknown(), {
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
      { additionalProperties: false, title: 'type:oauth' },
    ),
    t.Object(
      {
        toDelete: t.Optional(
          t.Array(t.String(), { description: 'Stored API key value IDs to delete.' }),
        ),
        toAdd: t.Optional(
          t.Array(
            t.Object(
              {
                value: t.String({ description: 'API key value.', writeOnly: true }),
                scope: t.Optional(
                  t.String({ description: 'Optional scope associated with the API key value.' }),
                ),
                expiresAt: t.Optional(
                  t.Integer({
                    maximum: 9007199254740991,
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
        toUpdate: t.Optional(
          t.Array(
            t.Object(
              {
                id: t.String({ description: 'Stored API key value ID.' }),
                value: t.Optional(
                  t.Union([t.String(), t.String()], {
                    description: 'Replacement API key value. Use null to keep the stored value.',
                    writeOnly: true,
                  }),
                ),
                scope: t.Optional(
                  t.Union([t.String(), t.String()], {
                    description: 'Replacement scope. Use null to remove the scope.',
                  }),
                ),
                expiresAt: t.Optional(
                  t.Union(
                    [t.Integer({ maximum: 9007199254740991, exclusiveMinimum: 0 }), t.String()],
                    {
                      description: 'The timestamp when the API key value expires in milliseconds.',
                    },
                  ),
                ),
              },
              { additionalProperties: false },
            ),
            { description: 'Existing API key values to update.' },
          ),
        ),
        instructions: t.Optional(
          t.Union([t.String({ maxLength: 4000 }), t.String()], {
            description:
              'Markdown instructions shown to each user on the authorization screen, explaining how to obtain the key they should paste.',
          }),
        ),
      },
      { additionalProperties: false, title: 'type:api-key' },
    ),
    t.Object(
      {
        appId: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            exclusiveMinimum: 0,
            description: 'GitHub App numeric ID.',
          }),
        ),
        appSlug: t.Optional(t.String({ description: 'GitHub App slug.' })),
        appName: t.Optional(t.String({ description: 'GitHub App display name.' })),
        clientId: t.Optional(t.String({ description: 'GitHub App OAuth client ID.' })),
        owner: t.Optional(
          t.Object(
            {
              type: t.UnionEnum(['user', 'organization', 'User', 'Organization'], {
                description: 'GitHub App owner type.',
                default: undefined,
              }),
              id: t.Integer({
                maximum: 9007199254740991,
                description: 'GitHub App owner numeric ID.',
              }),
              slug: t.String({ description: 'GitHub App owner login.' }),
              name: t.Optional(t.String({ description: 'GitHub App owner display name.' })),
            },
            { additionalProperties: false, description: 'GitHub App owner.' },
          ),
        ),
        clientSecret: t.Optional(
          t.String({ description: 'GitHub App OAuth client secret.', writeOnly: true }),
        ),
        privateKeyPem: t.Optional(
          t.String({ description: 'GitHub App private key in PEM format.', writeOnly: true }),
        ),
        webhookSecret: t.Optional(
          t.String({ description: 'GitHub App webhook secret.', writeOnly: true }),
        ),
        extras: t.Optional(
          t.Record(t.String(), t.Unknown(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false, title: 'type:github' },
    ),
    t.Object(
      {
        appId: t.Optional(t.String({ description: 'Linear application ID.' })),
        appName: t.Optional(t.String({ description: 'Linear application name.' })),
        clientId: t.Optional(t.String({ description: 'Linear OAuth client ID.' })),
        clientSecret: t.Optional(
          t.String({ description: 'Linear OAuth client secret.', writeOnly: true }),
        ),
        webhookSecret: t.Optional(
          t.String({ description: 'Linear webhook verification secret.', writeOnly: true }),
        ),
        appScopes: t.Optional(
          t.Array(t.String(), {
            description: 'OAuth scopes requested for Linear application tokens.',
          }),
        ),
        userScopes: t.Optional(
          t.Array(t.String(), { description: 'OAuth scopes requested for Linear user tokens.' }),
        ),
        ownerOrganization: t.Optional(
          t.Object(
            {
              id: t.String({ description: 'Linear organization ID.' }),
              slug: t.String({ description: 'Linear organization slug.' }),
              name: t.String({ description: 'Linear organization name.' }),
              logoUrl: t.Optional(
                t.Union([t.String({ description: 'Linear organization logo URL.' }), t.Null()]),
              ),
            },
            {
              additionalProperties: false,
              description: 'Linear organization that owns the OAuth application.',
            },
          ),
        ),
        application: t.Optional(
          t.Object(
            {
              id: t.String({ description: 'Linear OAuth application ID.' }),
              clientId: t.String({ description: 'Linear OAuth client ID.' }),
              name: t.String({ description: 'Linear OAuth application name.' }),
              description: t.Optional(
                t.Union([
                  t.String({ description: 'Linear OAuth application description.' }),
                  t.Null(),
                ]),
              ),
              developer: t.Optional(
                t.Union([
                  t.String({ description: 'Linear OAuth application developer name.' }),
                  t.Null(),
                ]),
              ),
              developerUrl: t.Optional(
                t.Union([
                  t.String({ description: 'Linear OAuth application developer URL.' }),
                  t.Null(),
                ]),
              ),
              imageUrl: t.Optional(
                t.Union([
                  t.String({ description: 'Linear OAuth application image URL.' }),
                  t.Null(),
                ]),
              ),
              redirectUris: t.Optional(
                t.Array(t.String(), {
                  description: 'Registered redirect URIs for the Linear OAuth application.',
                }),
              ),
              distribution: t.Optional(
                t.Union([
                  t.String({ description: 'Linear OAuth application distribution mode.' }),
                  t.Null(),
                ]),
              ),
              webhookResourceTypes: t.Optional(
                t.Array(t.String(), {
                  description: 'Linear resource types delivered to the webhook.',
                }),
              ),
              webhookUrl: t.Optional(
                t.Union([t.String({ description: 'Linear webhook URL.' }), t.Null()]),
              ),
              webhookEnabled: t.Optional(
                t.Boolean({ description: 'Whether the Linear webhook is enabled.' }),
              ),
              createdAt: t.Optional(
                t.String({ description: 'Linear OAuth application creation timestamp.' }),
              ),
              updatedAt: t.Optional(
                t.String({ description: 'Linear OAuth application update timestamp.' }),
              ),
            },
            { additionalProperties: false, description: 'Linear OAuth application metadata.' },
          ),
        ),
        extras: t.Optional(
          t.Record(t.String(), t.Unknown(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false, title: 'type:linear' },
    ),
    t.Object(
      {
        consumerKey: t.Optional(
          t.String({ description: 'Salesforce connected app consumer key.' }),
        ),
        consumerSecret: t.Optional(
          t.String({ description: 'Salesforce connected app consumer secret.', writeOnly: true }),
        ),
        loginHost: t.Optional(
          t.String({ description: 'Salesforce login host, such as login.salesforce.com.' }),
        ),
      },
      { additionalProperties: false, title: 'type:salesforce' },
    ),
    t.Object(
      {
        appId: t.Optional(t.String({ description: 'Slack app ID.' })),
        appName: t.Optional(t.String({ description: 'Slack app display name.' })),
        clientId: t.Optional(t.String({ description: 'Slack app OAuth client ID.' })),
        clientSecret: t.Optional(
          t.String({ description: 'Slack app OAuth client secret.', writeOnly: true }),
        ),
        slackTeam: t.Optional(
          t.Object(
            {
              id: t.String({ description: 'Slack workspace ID.' }),
              name: t.Optional(t.String({ description: 'Slack workspace name.' })),
              domain: t.Optional(t.String({ description: 'Slack workspace domain.' })),
            },
            { additionalProperties: false, description: 'Slack workspace metadata.' },
          ),
        ),
        signingSecret: t.Optional(
          t.String({ description: 'Slack request signing secret.', writeOnly: true }),
        ),
        verificationToken: t.Optional(
          t.String({ description: 'Legacy Slack webhook verification token.', writeOnly: true }),
        ),
        botScopes: t.Optional(
          t.Array(t.String(), { description: 'OAuth scopes requested for Slack bot tokens.' }),
        ),
        userScopes: t.Optional(
          t.Array(t.String(), { description: 'OAuth scopes requested for Slack user tokens.' }),
        ),
        slashCommands: t.Optional(
          t.Array(
            t.Object(
              {
                command: t.String({
                  pattern: '^\\\\/',
                  maxLength: 32,
                  description: 'Slash command including its leading slash.',
                }),
                description: t.String({
                  maxLength: 2000,
                  description: 'Description shown for the slash command in Slack.',
                }),
                usageHint: t.Optional(
                  t.String({
                    maxLength: 1000,
                    description: 'Optional usage hint shown for the slash command.',
                  }),
                ),
                shouldEscape: t.Optional(
                  t.Boolean({ description: 'Whether Slack should escape command arguments.' }),
                ),
              },
              { additionalProperties: false },
            ),
            { maxItems: 50, description: 'Slash commands configured for the managed Slack app.' },
          ),
        ),
        shortcuts: t.Optional(
          t.Array(
            t.Object(
              {
                type: t.UnionEnum(['global', 'message'], {
                  description: 'Where Slack exposes the shortcut.',
                  default: undefined,
                }),
                name: t.String({ description: 'Shortcut display name.' }),
                callbackId: t.String({
                  maxLength: 255,
                  description: 'Identifier included in the shortcut callback.',
                }),
                description: t.String({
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
        appHome: t.Optional(
          t.Object(
            {
              homeTabEnabled: t.Optional(
                t.Boolean({
                  description:
                    'Enable the Home tab for views.publish. Defaults to false for new apps.',
                }),
              ),
              messagesTabEnabled: t.Optional(
                t.Boolean({
                  description: 'Enable the Messages tab. Defaults to true for new apps.',
                }),
              ),
              messagesTabReadOnlyEnabled: t.Optional(
                t.Boolean({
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
        richPreviews: t.Optional(
          t.Object(
            {
              isActive: t.Optional(
                t.Boolean({
                  description: 'Enable Work Object previews. Defaults to false for new apps.',
                }),
              ),
              entityTypes: t.Optional(
                t.Array(t.String(), {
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
        codeChannels: t.Optional(
          t.Object(
            {
              enabled: t.Optional(
                t.Boolean({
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
        extras: t.Optional(
          t.Record(t.String(), t.Unknown(), {
            description: 'Additional provider metadata stored with the connector.',
          }),
        ),
      },
      { additionalProperties: false, title: 'type:slack' },
    ),
    t.Object(
      {
        accountIdentifier: t.Optional(t.String({ description: 'Snowflake account identifier.' })),
        defaultSessionRole: t.Optional(
          t.String({ description: 'Default Snowflake role for created sessions.' }),
        ),
      },
      { additionalProperties: false, title: 'type:snowflake' },
    ),
    t.Object(
      { accountIdentifier: t.Optional(t.String({ description: 'Snowflake account identifier.' })) },
      { additionalProperties: false, title: 'type:snowflake-wif' },
    ),
    t.Object(
      {
        apiToken: t.Optional(
          t.String({ description: 'Linq partner API token for the shared line.', writeOnly: true }),
        ),
        phoneNumbers: t.Optional(t.Array(t.String({ pattern: '^\\\\+[1-9]\\\\d{1,14}$' }))),
      },
      { additionalProperties: false, title: 'type:linq' },
    ),
    t.Object(
      {
        apiKeyId: t.Optional(t.String({ description: 'Sendblue API key id (`sb-api-key-id`).' })),
        apiSecretKey: t.Optional(
          t.String({
            description: 'Sendblue API secret key (`sb-api-secret-key`).',
            writeOnly: true,
          }),
        ),
        phoneNumbers: t.Optional(
          t.Array(t.String({ pattern: '^\\\\+[1-9]\\\\d{1,14}$' }), {
            description:
              "E.164 Sendblue lines this connector sends and receives on. Used as the connector's display name, and the only lines its webhooks are registered for; an empty array clears them, which also removes the webhook subscription.",
          }),
        ),
      },
      { additionalProperties: false, title: 'type:sendblue' },
    ),
    t.Object(
      {
        projectSecret: t.Optional(
          t.String({ description: 'Photon project secret.', writeOnly: true }),
        ),
        webhookSecret: t.Optional(
          t.String({ description: 'Photon webhook verification secret.', writeOnly: true }),
        ),
        repairWebhook: t.Optional(
          t.Boolean({ description: 'Whether Connect should recreate the Photon webhook.' }),
        ),
      },
      { additionalProperties: false, title: 'type:photon' },
    ),
    t.Object({}, { title: 'type:other' }),
  ],
  { description: 'Provider configuration fields for the connector type.' },
)

export const ConnectUpdateConnectorRequestSchema = t.Object(
  {
    triggers: t.Optional(
      t.Boolean({ description: 'Whether the triggers are enabled for this connector.' }),
    ),
    triggerVerificationInput: t.Optional(
      t.Object(
        {},
        {
          description:
            'Plaintext verification inputs, validated by the trigger driver and encrypted into stored triggerData. An empty object makes no changes.',
        },
      ),
    ),
    triggerRegistrationInput: t.Optional(
      t.Object(
        {},
        {
          description:
            'Additional registration inputs, validated by the trigger driver. Requires triggers: true. Shared verification credentials are read from triggerData.',
        },
      ),
    ),
    events: t.Optional(
      t.Array(t.String(), { description: 'Default trigger events for this connector.' }),
    ),
    mcpEventsUiVisibility: t.Optional(
      t.UnionEnum(['auto', 'show', 'hide'], {
        description:
          'MCP Events dashboard visibility. Auto (the default) shows the UI after the first successful delivery. Show and hide persist regardless of future deliveries. This does not enable or disable event delivery.',
        default: undefined,
      }),
    ),
    data: t.Optional(ConnectConnectorUpdateDataSchema),
    icon: t.Optional(
      t.String({
        pattern: '^[0-9a-fA-F]{40}$',
        description:
          "SHA-1 digest of a PNG or JPEG icon that is at least 640 by 640 pixels. This field does not accept a URL or image bytes.\n\nFirst compute the digest and upload the raw image with [POST /v2/files](https://vercel.com/docs/rest-api/deployments/upload-deployment-files). Send `Content-Length` and the same 40-character digest in `x-vercel-digest`. Then set `icon` to that digest.\n\n```js\nimport { createHash } from 'node:crypto';\nimport { readFile } from 'node:fs/promises';\n\nconst VERCEL_TOKEN = process.env.VERCEL_TOKEN;\nconst connectorId = 'scl_...';\nconst bytes = await readFile('icon.png');\nconst digest = createHash('sha1').update(bytes).digest('hex');\n\nawait fetch('https://api.vercel.com/v2/files', {\n  method: 'POST',\n  headers: {\n    Authorization: `Bearer ${VERCEL_TOKEN}`,\n    'Content-Type': 'application/octet-stream',\n    'Content-Length': String(bytes.length),\n    'x-vercel-digest': digest,\n  },\n  body: bytes,\n});\n\nawait fetch(`https://api.vercel.com/v2/connect/connectors/${connectorId}`, {\n  method: 'PATCH',\n  headers: {\n    Authorization: `Bearer ${VERCEL_TOKEN}`,\n    'Content-Type': 'application/json',\n  },\n  body: JSON.stringify({ icon: digest }),\n});\n```\n",
      }),
    ),
    backgroundColor: t.Optional(t.String()),
    accentColor: t.Optional(t.String()),
    uid: t.Optional(
      t.String({
        description:
          'Full team- or organization-scoped UID, such as `slack/my-bot`. It cannot contain whitespace, `%`, `#`, control characters, or Vercel-owned namespaces. Changing it breaks callers that use the old UID. The stable connector ID does not change.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Display name for the connector. It is trimmed and cannot be empty or contain control characters.',
      }),
    ),
  },
  { minProperties: 1, additionalProperties: false, description: 'Connector fields to update.' },
)

export const ConnectTriggerDestinationInputSchema = t.Union(
  [
    t.Object(
      {
        projectId: t.String({
          minLength: 1,
          description: 'Project that receives matching trigger requests.',
        }),
        path: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 2048,
            description:
              'Route path on the linked project that receives forwarded trigger requests.',
          }),
        ),
      },
      { additionalProperties: false, title: 'Default deployment' },
    ),
    t.Object(
      {
        projectId: t.String({
          minLength: 1,
          description: 'Project that receives matching trigger requests.',
        }),
        branch: t.String({
          minLength: 1,
          maxLength: 250,
          description: 'Git branch used to select a preview deployment.',
        }),
        path: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 2048,
            description:
              'Route path on the linked project that receives forwarded trigger requests.',
          }),
        ),
      },
      { additionalProperties: false, title: 'Branch' },
    ),
    t.Object(
      {
        projectId: t.String({
          minLength: 1,
          description: 'Project that receives matching trigger requests.',
        }),
        customEnvironmentId: t.String({
          pattern: '^env_',
          description: 'Stable custom environment ID that belongs to the destination project.',
        }),
        path: t.Optional(
          t.String({
            minLength: 1,
            maxLength: 2048,
            description:
              'Route path on the linked project that receives forwarded trigger requests.',
          }),
        ),
      },
      { additionalProperties: false, title: 'Custom environment' },
    ),
  ],
  {
    description:
      'A destination in the complete replacement set. Each destination targets the default deployment, a branch, or a custom environment.',
  },
)

export const ConnectReplaceTriggerDestinationsRequestSchema = t.Object(
  {
    destinations: t.Array(ConnectTriggerDestinationInputSchema, {
      maxItems: 3,
      description:
        'Complete replacement set of trigger destinations. An empty array removes all destinations. Connector get and list responses expose the saved set as triggerDestinations.',
    }),
  },
  { additionalProperties: false, description: 'Complete replacement set of trigger destinations.' },
)

export const ConnectProjectConnectionSchema = t.Object(
  {
    connectorId: t.String({
      description: 'Stable `scl_` connector ID, even when the request used a UID.',
    }),
    createdAt: t.Number({
      description: 'Time when the project connection was created, in epoch milliseconds.',
    }),
    enabledEnvironments: t.Array(
      t.Union([
        t.String(),
        t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
      ]),
      { description: 'Environments where the connector is enabled for the project.' },
    ),
    project: t.Object(
      {
        customEnvironments: t.Optional(
          t.Array(
            t.Object(
              {
                id: t.String({ description: 'Stable custom environment ID.' }),
                slug: t.String({ description: 'Current human-readable custom environment slug.' }),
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
        id: t.String({
          description: "Same Vercel project ID as the connection's top-level `projectId`.",
        }),
        name: t.String({ description: 'Current Vercel project name.' }),
      },
      { description: 'Vercel project connected to the connector.' },
    ),
    updatedAt: t.Number({
      description: 'Time when the project connection was last updated, in epoch milliseconds.',
    }),
  },
  {
    description:
      'A connection between a connector and a Vercel project, including the environments where the connector is enabled.',
  },
)

export const ConnectConnectorProjectConnectionListSchema = t.Object(
  {
    pagination: ConnectPaginationSchema,
    projects: t.Array(ConnectProjectConnectionSchema, {
      description: 'Project connections in this page.',
    }),
  },
  { description: 'Page of projects connected to a connector.' },
)

export const ConnectUpsertProjectConnectionRequestSchema = t.Object(
  {
    environments: t.Array(
      t.Union(
        [
          t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
          t.String({ pattern: '^env_' }),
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
  { description: 'Environments enabled for a connector project connection.' },
)

export const ConnectProjectConnectorConnectionListSchema = t.Object(
  {
    connectors: t.Array(ConnectProjectConnectionSchema, {
      description: 'Connector connections in this page.',
    }),
    pagination: ConnectPaginationSchema,
  },
  { description: 'Page of connectors connected to a project.' },
)

export const ConnectErrorSchema = t.Object(
  {
    error: t.Object(
      {
        code: t.String({ description: 'Stable machine-readable error code.' }),
        message: t.String({ description: 'Human-readable error message.' }),
      },
      { description: 'Error details.' },
    ),
  },
  {
    additionalProperties: false,
    description: 'Error response returned by a Connect API operation.',
  },
)

export const ConnectEnvironmentSchema = t.Union(
  [
    t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
    t.String({ pattern: '^env_' }),
  ],
  { description: 'A built-in Vercel environment or a stable custom environment ID.' },
)

export const FlagJSONValueSchema = t.Recursive((Self) =>
  t.Union([
    t.Union([
      t.String(),
      t.Number(),
      t.Array(Self),
      t.Record(t.String(), Self),
      t.Union([t.Literal(false), t.Literal(true)]),
    ]),
    t.Null(),
  ]),
)

export const PaginationSchema = t.Object(
  {
    count: t.Number({ example: 20, description: 'Amount of items in the current page.' }),
    next: t.Union([
      t.Number({
        example: 1540095775951,
        description: 'Timestamp that must be used to request the next page.',
      }),
      t.Null(),
    ]),
    prev: t.Union([
      t.Number({
        example: 1540095775951,
        description: 'Timestamp that must be used to request the previous page.',
      }),
      t.Null(),
    ]),
  },
  {
    description:
      'This object contains information related to the pagination of the current request, including the necessary parameters to get the next or previous page of data.',
  },
)

export const TldNameSchema = t.String({ description: 'A valid TLD name' })

export const PropertyKeySchema = t.Union([
  t.String(),
  t.Number(),
  t.Object(
    { _tag: t.Literal('symbol'), key: t.String() },
    {
      additionalProperties: false,
      description: 'an object to be decoded into a globally shared symbol',
    },
  ),
])

export const IssueSchema = t.Object(
  {
    path: t.Array(PropertyKeySchema, {
      description: 'The path to the property where the issue occurred',
    }),
    message: t.String({ description: 'A descriptive message explaining the issue' }),
  },
  {
    additionalProperties: false,
    description: 'Represents an error encountered while parsing a value to match the schema',
  },
)

export const HttpApiDecodeErrorSchema = t.Object(
  { issues: t.Array(IssueSchema), message: t.String() },
  { additionalProperties: false, description: 'The request did not match the expected schema' },
)

export const TooManyRequestsSchema = t.Object(
  {
    status: t.Literal(429),
    code: t.Literal('too_many_requests'),
    message: t.String(),
    retryAfter: t.Object({ value: t.Number(), str: t.String() }, { additionalProperties: false }),
    limit: t.Object(
      { total: t.Number(), remaining: t.Number(), reset: t.Number() },
      { additionalProperties: false },
    ),
  },
  { additionalProperties: false },
)

export const UnauthorizedSchema = t.Object(
  {
    status: t.Literal(401),
    code: t.Literal('unauthorized'),
    message: t.String(),
    reason: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const NotAuthorizedForScopeSchema = t.Object(
  { status: t.Literal(403), code: t.Literal('not_authorized_for_scope'), message: t.String() },
  { additionalProperties: false },
)

export const InternalServerErrorSchema = t.Object(
  { status: t.Literal(500), code: t.Literal('internal_server_error'), message: t.String() },
  { additionalProperties: false },
)

export const TldNotSupportedSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('tld_not_supported'), message: t.String() },
  { additionalProperties: false, description: 'The TLD is not currently supported.' },
)

export const DomainNameSchema = t.String({ description: 'A valid domain name' })

export const NotFoundSchema = t.Object(
  { status: t.Literal(404), code: t.Literal('not_found'), message: t.String() },
  { additionalProperties: false },
)

export const DomainTooShortSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('domain_too_short'), message: t.String() },
  { additionalProperties: false, description: 'The domain name (excluding the TLD) is too short.' },
)

export const BadRequestSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('bad_request'), message: t.String() },
  { additionalProperties: false },
)

export const RegistrantFieldSchema = t.Union(
  [
    t.Object(
      {
        description: t.String(),
        required: t.Boolean(),
        label: t.Optional(t.String()),
        validation: t.Optional(t.String()),
        required_when: t.Optional(
          t.Union([
            t.String(),
            t.Object({ value_in: t.Array(t.String()) }, { additionalProperties: false }),
          ]),
        ),
        type: t.Literal('string'),
        options: t.Optional(
          t.Array(
            t.Object(
              { value: t.String(), label: t.String(), fields: t.Optional(t.Object({})) },
              { additionalProperties: false },
            ),
          ),
        ),
        fields: t.Optional(t.Object({})),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        description: t.String(),
        required: t.Boolean(),
        label: t.Optional(t.String()),
        validation: t.Optional(t.String()),
        required_when: t.Optional(
          t.Union([
            t.String(),
            t.Object({ value_in: t.Array(t.String()) }, { additionalProperties: false }),
          ]),
        ),
        type: t.Literal('enum'),
        options: t.Array(
          t.Object(
            { value: t.String(), label: t.String(), fields: t.Optional(t.Object({})) },
            { additionalProperties: false },
          ),
        ),
        fields: t.Optional(t.Object({})),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        description: t.String(),
        required: t.Boolean(),
        label: t.Optional(t.String()),
        validation: t.Optional(t.String()),
        required_when: t.Optional(
          t.Union([
            t.String(),
            t.Object({ value_in: t.Array(t.String()) }, { additionalProperties: false }),
          ]),
        ),
        type: t.Literal('acknowledgement'),
        value: t.Optional(t.String()),
      },
      { additionalProperties: false },
    ),
    t.Object(
      {
        description: t.String(),
        required: t.Boolean(),
        label: t.Optional(t.String()),
        validation: t.Optional(t.String()),
        required_when: t.Optional(
          t.Union([
            t.String(),
            t.Object({ value_in: t.Array(t.String()) }, { additionalProperties: false }),
          ]),
        ),
        type: t.Literal('notice'),
      },
      { additionalProperties: false },
    ),
  ],
  { description: 'Schema definition for registrant fields.' },
)

export const NonEmptyTrimmedStringSchema = t.String({
  pattern: '^\\S[\\s\\S]*\\S$|^\\S$|^$',
  minLength: 1,
  title: 'nonEmptyString',
  description: 'a non empty string',
})

export const DomainNotRegisteredSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('domain_not_registered'), message: t.String() },
  { additionalProperties: false, description: 'The domain is not registered with Vercel.' },
)

export const DomainNotFoundSchema = t.Object(
  { status: t.Literal(404), code: t.Literal('domain_not_found'), message: t.String() },
  { additionalProperties: false, description: 'The domain was not found in our system.' },
)

export const DomainCannotBeTransferedOutUntilSchema = t.Object(
  {
    status: t.Literal(409),
    code: t.Literal('domain_cannot_be_transfered_out_until'),
    message: t.String(),
  },
  {
    additionalProperties: false,
    description: 'The domain cannot be transfered out until the specified date.',
  },
)

export const ForbiddenSchema = t.Object(
  { status: t.Literal(403), code: t.Literal('forbidden'), message: t.String() },
  { additionalProperties: false },
)

export const EmailAddressSchema = t.String({
  minLength: 1,
  title: 'nonEmptyString',
  description: 'A valid RFC 5322 email address',
})

export const E164PhoneNumberSchema = t.String({
  pattern: '^(?=(?:\\D*\\d){8,15}$)\\+[1-9]\\d{0,2}\\.?\\d+$',
  minLength: 1,
  title: 'nonEmptyString',
  description: 'A valid E.164 phone number',
})

export const CountryCodeSchema = t.String({
  description: 'A valid ISO 3166-1 alpha-2 country code',
})

export const OrderIdSchema = t.String({ description: 'A valid order ID' })

export const LanguageCodeRequiredSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('language_code_required'), message: t.String() },
  { additionalProperties: false, description: 'A language code is required for punycode domains.' },
)

export const EmojiTldNotSupportedSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('emoji_tld_not_supported'), message: t.String() },
  { additionalProperties: false, description: 'The TLD does not support emoji domain names.' },
)

export const DomainNotAvailableSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('domain_not_available'), message: t.String() },
  { additionalProperties: false, description: 'The domain is not available.' },
)

export const ExpectedPriceMismatchSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('expected_price_mismatch'), message: t.String() },
  {
    additionalProperties: false,
    description: 'The expected price passed does not match the actual price.',
  },
)

export const AdditionalContactInfoRequiredSchema = t.Object(
  {
    status: t.Literal(400),
    code: t.Literal('additional_contact_info_required'),
    message: t.String(),
  },
  {
    additionalProperties: false,
    description: 'Additional contact information is required for the TLD.',
  },
)

export const InvalidAdditionalContactInfoSchema = t.Object(
  {
    status: t.Literal(400),
    code: t.Literal('invalid_additional_contact_info'),
    message: t.String(),
  },
  {
    additionalProperties: false,
    description: 'Additional contact information provided for the TLD is invalid.',
  },
)

export const OrderTooExpensiveSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('order_too_expensive'), message: t.String() },
  { additionalProperties: false, description: 'The total price of the order is too high.' },
)

export const DuplicateDomainsSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('duplicate_domains'), message: t.String() },
  { additionalProperties: false, description: 'Duplicate domains were provided.' },
)

export const TooManyDomainsSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('too_many_domains'), message: t.String() },
  { additionalProperties: false, description: 'The number of domains in the order is too high.' },
)

export const DNSSECEnabledSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('dnssec_enabled'), message: t.String() },
  {
    additionalProperties: false,
    description: 'The operation cannot be completed because DNSSEC is enabled for the domain.',
  },
)

export const DomainAlreadyOwnedSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('domain_already_owned'), message: t.String() },
  {
    additionalProperties: false,
    description: 'The domain is already owned by another team or user.',
  },
)

export const DomainNotRenewableSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('domain_not_renewable'), message: t.String() },
  { additionalProperties: false, description: 'The domain is not renewable.' },
)

export const DomainAlreadyRenewingSchema = t.Object(
  { status: t.Literal(400), code: t.Literal('domain_already_renewing'), message: t.String() },
  { additionalProperties: false, description: 'The domain is already renewing.' },
)

export const NameserverSchema = t.String({ description: 'A valid nameserver' })

export const ContactVerifiedSchema = t.Object(
  { verified: t.Literal(true) },
  {
    additionalProperties: false,
    title: 'Verified',
    description: 'The registrant contact has been verified.',
  },
)

export const DateFromStringSchema = t.String({ description: 'a string to be decoded into a Date' })

export const ContactPendingVerificationSchema = t.Object(
  { verified: t.Literal(false), verifyBy: DateFromStringSchema, email: t.String() },
  {
    additionalProperties: false,
    title: 'Pending verification',
    description:
      'The registrant contact has not yet been verified. The contact must be verified by `verifyBy`, and a verification email is sent to `email`.',
  },
)

export const BoughtTooRecentlySchema = t.Object(
  { status: t.Literal(400), code: t.Literal('bought_too_recently'), message: t.String() },
  {
    additionalProperties: false,
    description: 'The domain was bought too recently to determine verification status.',
  },
)

export const DriveSchema = t.Object(
  {
    createdAt: t.Number({
      example: 1750344501629,
      description: 'The time when the drive was created, in milliseconds since the epoch.',
    }),
    currentSandboxName: t.Optional(
      t.String({
        example: 'my-sandbox',
        description: 'Current sandbox name the drive is attached to, if any.',
      }),
    ),
    currentSessionId: t.Optional(
      t.String({
        example: 'sbx_123',
        description: 'Current session ID the drive is attached to, if any.',
      }),
    ),
    id: t.String({ example: 'drive_abc123', description: 'The unique drive ID.' }),
    maxSizeBytes: t.Number({
      example: 1099511627776,
      description: 'The maximum drive size in bytes.',
    }),
    name: t.String({
      example: 'workspace',
      description: 'The unique drive name within the project.',
    }),
    parentDriveId: t.Optional(
      t.String({ description: 'The ID of the source drive when this drive is a fork.' }),
    ),
    projectId: t.String({ example: 'prj_abc123', description: 'The project that owns the drive.' }),
    region: t.String({ example: 'iad1', description: 'The region where the drive is stored.' }),
    rootDriveId: t.Optional(
      t.String({ description: 'The ID of the original drive at the root of this fork.' }),
    ),
    updatedAt: t.Number({
      example: 1750344501629,
      description: 'The last time the drive was updated, in milliseconds since the epoch.',
    }),
    workloadType: t.Optional(
      t.UnionEnum(['sandbox', 'v0'], {
        description: 'The workload type of this drive.',
        default: undefined,
      }),
    ),
  },
  { description: 'This object contains information related to a Vercel Sandbox Drive.' },
)

export const GlobalConfigItemValueSchema = t.Recursive((Self) =>
  t.Union([
    t.Union([
      t.String(),
      t.Number(),
      t.Record(t.String(), Self),
      t.Array(Self),
      t.Union([t.Literal(false), t.Literal(true)]),
    ]),
    t.Null(),
  ]),
)

export const GlobalConfigItemSchema = t.Object(
  {
    createdAt: t.Number(),
    description: t.Optional(t.String()),
    edgeConfigId: t.String(),
    key: t.String(),
    updatedAt: t.Number(),
    value: GlobalConfigItemValueSchema,
  },
  { description: 'The Global Config.' },
)

export const GlobalConfigTokenSchema = t.Object(
  {
    createdAt: t.Number(),
    edgeConfigId: t.String(),
    id: t.String({
      description: 'This is not the token itself, but rather an id to identify the token by',
    }),
    label: t.String(),
    partialToken: t.String({
      description:
        'A partially-masked representation of the token, safe to display in UIs. The format is the first 3 characters of the token followed by a fixed 8-character `*` mask (e.g. `550e8400-e29b-41d4-a716-446655440000` → `550********`). The mask length is intentionally fixed (not proportional to the original token length) to avoid leaking the token length. Prefer this field for display/reference in UIs and logs. The full, plaintext token is only disclosed once at creation time via `POST /v1/edge-config/:edgeConfigId/token`; use `id` to reference a token in subsequent calls (e.g. when deleting).',
    }),
    token: t.Optional(
      t.String({
        description:
          'Deprecated: the full, plaintext token. - Returned once by `POST /v1/edge-config/:edgeConfigId/token` (create). - Still returned by `GET /v1/edge-config/:edgeConfigId/token/:token` (detail) for backwards compatibility, but scheduled for removal. - **Not** returned by `GET /v1/edge-config/:edgeConfigId/tokens` (list); use `partialToken` for display and `id` to reference tokens. Do not rely on this field being present on read operations. Prefer `partialToken` for display and `id` for references.',
      }),
    ),
  },
  { description: 'The Global Config.' },
)

export const GlobalConfigTokenMetadataSchema = t.Object({
  createdAt: t.Number(),
  edgeConfigId: t.String(),
  id: t.String({
    description: 'This is not the token itself, but rather an id to identify the token by',
  }),
  label: t.String(),
  partialToken: t.String({
    description:
      'A partially-masked representation of the token, safe to display in UIs. The format is the first 3 characters of the token followed by a fixed 8-character `*` mask (e.g. `550e8400-e29b-41d4-a716-446655440000` → `550********`). The mask length is intentionally fixed (not proportional to the original token length) to avoid leaking the token length. Prefer this field for display/reference in UIs and logs. The full, plaintext token is only disclosed once at creation time via `POST /v1/edge-config/:edgeConfigId/token`; use `id` to reference a token in subsequent calls (e.g. when deleting).',
  }),
})

export const DeploymentCheckUpdatedPayloadSchema = t.Object(
  {
    checkId: t.String(),
    checkName: t.String(),
    next: t.Optional(t.Object({ targets: t.Array(t.String()) })),
    previous: t.Optional(t.Object({ targets: t.Array(t.String()) })),
    projectId: t.String(),
    projectName: t.String(),
  },
  { description: 'The payload of the event, if requested.' },
)

export const UserEventSchema = t.Object(
  {
    categories: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'account',
            'ai',
            'ai-gateway',
            'billing',
            'connect',
            'deployment',
            'domain',
            'edge',
            'env-variable',
            'feature-flags',
            'firewall',
            'integration',
            'microfrontends',
            'network',
            'observability',
            'other',
            'project',
            'security',
            'storage',
            'team',
            'v0',
            'vercel-app',
            'workflow',
          ],
          {
            example: ['deployment'],
            description:
              'The categories that group this event with related event types. An event can belong to multiple categories (e.g. a firewall event is both Firewall and Security). The first entry is the "primary" category. Use the `/events/types` endpoint to discover the full list of categories.',
            default: undefined,
          },
        ),
        {
          example: ['deployment'],
          description:
            'The categories that group this event with related event types. An event can belong to multiple categories (e.g. a firewall event is both Firewall and Security). The first entry is the "primary" category. Use the `/events/types` endpoint to discover the full list of categories.',
        },
      ),
    ),
    createdAt: t.Number({
      example: 1632859321020,
      description: 'Timestamp (in milliseconds) of when the event was generated.',
    }),
    details: t.Optional(
      t.Array(
        t.Object(
          {
            display: t.Optional(
              t.Literal('inline', {
                description:
                  'Recognition context that should remain visible in a compact feed row.',
              }),
            ),
            label: t.String(),
            value: t.String(),
          },
          { description: 'Labeled event details for progressive disclosure in the activity feed.' },
        ),
        { description: 'Labeled event details for progressive disclosure in the activity feed.' },
      ),
    ),
    entities: t.Array(
      t.Object(
        {
          end: t.Number({
            example: 3,
            description: 'The index of where the entity ends within the `text` (non-inclusive).',
          }),
          start: t.Number({
            example: 0,
            description: 'The index of where the entity begins within the `text` (inclusive).',
          }),
          type: t.UnionEnum(
            [
              'app',
              'author',
              'bitbucket_login',
              'bold',
              'deployment_host',
              'deployment_inspector',
              'dns_record',
              'edge-config',
              'env_var_name',
              'flag',
              'flags-segment',
              'flags-settings',
              'git_link',
              'github_login',
              'gitlab_login',
              'hook_name',
              'integration',
              'link',
              'project_name',
              'scaling_rules',
              'store',
              'system',
              'target',
            ],
            { example: 'author', description: 'The type of entity.', default: undefined },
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
    id: t.String({
      example: 'uev_bfmMjiMnXfnPbT97dGdpJbCN',
      description: 'The unique identifier of the Event.',
    }),
    payload: t.Optional(
      t.Union([
        t.Object({}, { description: 'The payload of the event, if requested.' }),
        t.Object(
          {
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            slackConfigured: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            acceptedTokenCount: t.Optional(t.Number()),
            clientId: t.Optional(t.String()),
            clientName: t.Optional(t.String()),
            clientUid: t.Optional(t.String()),
            environments: t.Optional(t.Array(t.String())),
            eventName: t.Optional(t.String()),
            fields: t.Optional(t.Array(t.String())),
            importedTokenCount: t.Optional(t.Number()),
            installationId: t.Optional(t.String()),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
            requestId: t.Optional(t.String()),
            requestName: t.Optional(t.String()),
            result: t.Optional(t.String()),
            subjectType: t.Optional(t.UnionEnum(['app', 'user'], { default: undefined })),
            subscriptionId: t.Optional(t.String()),
            tokenCount: t.Optional(t.Number()),
            tokensDeleted: t.Optional(t.Number()),
            triggerDestinationCount: t.Optional(t.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(['archived', 'created', 'deleted', 'unarchived', 'updated'], {
              default: undefined,
            }),
            id: t.String(),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
            slug: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(['created', 'deleted', 'transitioned', 'updated'], {
              default: undefined,
            }),
            id: t.String(),
            name: t.String(),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
            slug: t.String(),
            state: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(['created', 'deleted', 'updated'], { default: undefined }),
            id: t.String(),
            name: t.String(),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
            slug: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(['added', 'deleted', 'rotated'], { default: undefined }),
            environment: t.String(),
            label: t.Optional(t.String()),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.Literal('read'),
            environment: t.Array(t.String()),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { policyId: t.String(), projectId: t.String(), projectName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            expiresAt: t.Union([t.String(), t.Null()]),
            grantId: t.Union([t.String(), t.Null()]),
            namedSandboxId: t.String(),
            permission: t.Union([t.String(), t.Null()]),
            projectId: t.String(),
            repositoryId: t.String(),
            sandboxId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            namespace: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            scheduleId: t.String(),
            scheduleName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            namespace: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            scheduleId: t.String(),
            scheduleName: t.String(),
            updatedFields: t.Array(
              t.UnionEnum(['expression', 'jitter', 'payload', 'target', 'timezone'], {
                default: undefined,
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { boardId: t.String(), grantId: t.String(), operationId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { boardId: t.String(), operationId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            boardId: t.String(),
            environment: t.String(),
            name: t.String(),
            operationId: t.String(),
            projectId: t.String(),
            userId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { boardId: t.String(), channelId: t.String(), operationId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            boardId: t.String(),
            channelId: t.String(),
            environment: t.String(),
            name: t.Optional(
              t.String({
                description:
                  'Left out when the board no longer lets the team in, though its log still shows the board.',
              }),
            ),
            operationId: t.String(),
            projectId: t.String(),
            userId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            boardId: t.String(),
            channelId: t.String(),
            fields: t.Array(t.String()),
            operationId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            boardId: t.String(),
            operationId: t.String(),
            visibility: t.UnionEnum(['private', 'team'], { default: undefined }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            boardId: t.String(),
            environments: t.Array(t.String()),
            operationId: t.String(),
            projectId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { boardId: t.String(), operationId: t.String(), projectId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { operationId: t.String(), schemaId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            provider: t.Optional(
              t.UnionEnum(['chatgpt', 'stripe'], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
                default: undefined,
              }),
            ),
            providerAccount: t.Optional(
              t.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: t.Optional(
              t.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: t.Optional(
              t.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            accountRequestId: t.String(),
            teamId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            provider: t.Optional(
              t.UnionEnum(['chatgpt', 'stripe'], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
                default: undefined,
              }),
            ),
            providerAccount: t.Optional(
              t.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: t.Optional(
              t.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: t.Optional(
              t.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            teamId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            provider: t.Optional(
              t.UnionEnum(['chatgpt', 'stripe'], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
                default: undefined,
              }),
            ),
            providerAccount: t.Optional(
              t.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: t.Optional(
              t.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: t.Optional(
              t.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            teamId: t.String(),
            teamSlug: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            provider: t.Optional(
              t.UnionEnum(['chatgpt', 'stripe'], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
                default: undefined,
              }),
            ),
            providerAccount: t.Optional(
              t.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: t.Optional(
              t.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: t.Optional(
              t.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            blockCode: t.String(),
            reason: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            provider: t.Optional(
              t.UnionEnum(['chatgpt', 'stripe'], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
                default: undefined,
              }),
            ),
            providerAccount: t.Optional(
              t.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: t.Optional(
              t.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            projectName: t.String(),
            resourceId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            provider: t.Optional(
              t.UnionEnum(['chatgpt', 'stripe'], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
                default: undefined,
              }),
            ),
            providerAccount: t.Optional(
              t.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: t.Optional(
              t.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: t.Optional(
              t.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            teamId: t.String(),
            actorId: t.String({ description: 'Okta user id.' }),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            provider: t.Optional(
              t.UnionEnum(['chatgpt', 'stripe'], {
                description: 'Present on new events only. Equivalent to "stripe" when absent.',
                default: undefined,
              }),
            ),
            providerAccount: t.Optional(
              t.String({
                description:
                  'Present on new events only. Equivalent to `stripeAccount` when absent.',
              }),
            ),
            stripeAccount: t.Optional(
              t.String({
                description:
                  'Present when `provider` is "stripe". Equivalent to `providerAccount`.',
              }),
            ),
            stripeOrganisation: t.Optional(
              t.String({ description: 'Present when `provider` is "stripe".' }),
            ),
            fromPlan: t.UnionEnum(['hobby', 'pro'], { default: undefined }),
            resourceId: t.String(),
            teamId: t.String(),
            toPlan: t.UnionEnum(['hobby', 'pro'], { default: undefined }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { accessPolicy: t.Object({ id: t.String(), name: t.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            accessPolicy: t.Object({ id: t.String(), name: t.String() }),
            previousName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            accessPolicy: t.Object({ id: t.String(), name: t.String() }),
            member: t.Object({
              id: t.String(),
              kind: t.UnionEnum(['iam-access-group', 'project', 'team', 'user'], {
                default: undefined,
              }),
              name: t.Optional(t.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            apiKey: t.Object({ id: t.String(), name: t.String() }),
            budget: t.Optional(
              t.Union([
                t.Object(
                  {
                    alertThresholds: t.Optional(t.Array(t.Number())),
                    expiresAt: t.Optional(
                      t.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: t.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: t.UnionEnum(['daily', 'monthly', 'none', 'weekly'], {
                      default: undefined,
                    }),
                  },
                  {
                    description:
                      'Spend budget on an AI Gateway API key, scope, or budget default, as surfaced in activity messages. Defined locally (rather than imported from `@api/pubsub-types`) because `@api/pubsub-types` already depends on `@api/events`; importing it here would create a circular dependency. Must stay structurally aligned with `APIKeyBudget` in `@api/pubsub-types/event-payloads/api-keys`.',
                  },
                ),
                t.Null(),
              ]),
            ),
            bypassAll: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  "True when the key was created to bypass all of the team's restrictions (the ZDR-only model restriction and the provider/model allowlist).",
              }),
            ),
            zdrExemption: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description: 'True when the key was created with a ZDR exemption.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { apiKey: t.Object({ id: t.String(), name: t.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            apiKey: t.Object({ id: t.String(), name: t.String() }),
            budget: t.Optional(
              t.Union([
                t.Object(
                  {
                    alertThresholds: t.Optional(t.Array(t.Number())),
                    expiresAt: t.Optional(
                      t.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: t.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: t.UnionEnum(['daily', 'monthly', 'none', 'weekly'], {
                      default: undefined,
                    }),
                  },
                  {
                    description:
                      'Spend budget on an AI Gateway API key, scope, or budget default, as surfaced in activity messages. Defined locally (rather than imported from `@api/pubsub-types`) because `@api/pubsub-types` already depends on `@api/events`; importing it here would create a circular dependency. Must stay structurally aligned with `APIKeyBudget` in `@api/pubsub-types/event-payloads/api-keys`.',
                  },
                ),
                t.Null(),
              ]),
            ),
            change: t.UnionEnum(['disable', 'enable', 'remove', 'set'], { default: undefined }),
            justification: t.Optional(t.String()),
            previousBudget: t.Optional(
              t.Union([
                t.Object(
                  {
                    alertThresholds: t.Optional(t.Array(t.Number())),
                    expiresAt: t.Optional(
                      t.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: t.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: t.UnionEnum(['daily', 'monthly', 'none', 'weekly'], {
                      default: undefined,
                    }),
                  },
                  {
                    description:
                      'Spend budget on an AI Gateway API key, scope, or budget default, as surfaced in activity messages. Defined locally (rather than imported from `@api/pubsub-types`) because `@api/pubsub-types` already depends on `@api/events`; importing it here would create a circular dependency. Must stay structurally aligned with `APIKeyBudget` in `@api/pubsub-types/event-payloads/api-keys`.',
                  },
                ),
                t.Null(),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            change: t.UnionEnum(
              [
                'disable',
                'disable-commitment',
                'enable',
                'enable-commitment',
                'update',
                'update-commitment',
              ],
              { default: undefined },
            ),
            commitment: t.Optional(
              t.Object({
                deferredInvoiceTargetBalance: t.String(),
                maximumMonthlySpend: t.Union([t.String(), t.Null()]),
              }),
            ),
            previous: t.Optional(
              t.Union([
                t.Object({
                  maximumMonthlySpend: t.Union([t.String(), t.Null()]),
                  minimumBalance: t.String(),
                  targetBalance: t.String(),
                }),
                t.Object({
                  deferredInvoiceTargetBalance: t.String(),
                  maximumMonthlySpend: t.Union([t.String(), t.Null()]),
                }),
              ]),
            ),
            settings: t.Optional(
              t.Object({
                maximumMonthlySpend: t.Union([t.String(), t.Null()]),
                minimumBalance: t.String(),
                targetBalance: t.String(),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            budget: t.Optional(
              t.Union([
                t.Object(
                  {
                    alertThresholds: t.Optional(t.Array(t.Number())),
                    expiresAt: t.Optional(
                      t.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: t.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: t.UnionEnum(['daily', 'monthly', 'none', 'weekly'], {
                      default: undefined,
                    }),
                    appliesTo: t.Optional(
                      t.Array(t.UnionEnum(['team', 'user'], { default: undefined })),
                    ),
                  },
                  { description: '`api-key` defaults may cover only some key spend attributions.' },
                ),
                t.Null(),
              ]),
            ),
            change: t.UnionEnum(['disable', 'enable', 'remove', 'set'], { default: undefined }),
            justification: t.Optional(t.String()),
            previousBudget: t.Optional(
              t.Union([
                t.Object(
                  {
                    alertThresholds: t.Optional(t.Array(t.Number())),
                    expiresAt: t.Optional(
                      t.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: t.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: t.UnionEnum(['daily', 'monthly', 'none', 'weekly'], {
                      default: undefined,
                    }),
                    appliesTo: t.Optional(
                      t.Array(t.UnionEnum(['team', 'user'], { default: undefined })),
                    ),
                  },
                  { description: '`api-key` defaults may cover only some key spend attributions.' },
                ),
                t.Null(),
              ]),
            ),
            scopeType: t.UnionEnum(['api-key', 'app', 'project', 'team', 'user'], {
              default: undefined,
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            appId: t.Optional(
              t.String({
                description:
                  'Associates the event with a Vercel App; rendered when `appName` is absent.',
              }),
            ),
            appName: t.Optional(t.String()),
            budget: t.Optional(
              t.Union([
                t.Object(
                  {
                    alertThresholds: t.Optional(t.Array(t.Number())),
                    expiresAt: t.Optional(
                      t.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: t.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: t.UnionEnum(['daily', 'monthly', 'none', 'weekly'], {
                      default: undefined,
                    }),
                  },
                  {
                    description:
                      'Spend budget on an AI Gateway API key, scope, or budget default, as surfaced in activity messages. Defined locally (rather than imported from `@api/pubsub-types`) because `@api/pubsub-types` already depends on `@api/events`; importing it here would create a circular dependency. Must stay structurally aligned with `APIKeyBudget` in `@api/pubsub-types/event-payloads/api-keys`.',
                  },
                ),
                t.Null(),
              ]),
            ),
            change: t.UnionEnum(['disable', 'enable', 'remove', 'set'], { default: undefined }),
            justification: t.Optional(t.String()),
            previousBudget: t.Optional(
              t.Union([
                t.Object(
                  {
                    alertThresholds: t.Optional(t.Array(t.Number())),
                    expiresAt: t.Optional(
                      t.Number({
                        description:
                          "When the budget lapses to the scope's default, in ms since the epoch.",
                      }),
                    ),
                    limitAmount: t.Number({ description: 'Spend cap, in dollars.' }),
                    refreshPeriod: t.UnionEnum(['daily', 'monthly', 'none', 'weekly'], {
                      default: undefined,
                    }),
                  },
                  {
                    description:
                      'Spend budget on an AI Gateway API key, scope, or budget default, as surfaced in activity messages. Defined locally (rather than imported from `@api/pubsub-types`) because `@api/pubsub-types` already depends on `@api/events`; importing it here would create a circular dependency. Must stay structurally aligned with `APIKeyBudget` in `@api/pubsub-types/event-payloads/api-keys`.',
                  },
                ),
                t.Null(),
              ]),
            ),
            projectId: t.Optional(
              t.String({
                description: 'Associates the event with a project for filtering; not rendered.',
              }),
            ),
            projectName: t.Optional(t.String()),
            scopeType: t.UnionEnum(['app', 'project', 'team', 'user'], { default: undefined }),
            userId: t.Optional(
              t.String({
                description: 'Associates the event with a member for filtering; not rendered.',
              }),
            ),
            userName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { enabled: t.Union([t.Literal(false), t.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { credential: t.Object({ id: t.String(), name: t.String(), providerSlug: t.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            changes: t.Optional(
              t.Object({
                active: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                keyReplaced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                previousName: t.Optional(t.String()),
                zeroDataRetention: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              }),
            ),
            credential: t.Object({ id: t.String(), name: t.String(), providerSlug: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            added: t.Array(t.String()),
            changed: t.Array(t.String()),
            credential: t.Object({ id: t.String(), name: t.String(), providerSlug: t.String() }),
            removed: t.Array(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { amount: t.String(), purchaseIntentId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { added: t.Array(t.String()), removed: t.Array(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { privateModel: t.Object({ providerSlug: t.String(), slug: t.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { privateModel: t.Object({ slug: t.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { privateProvider: t.Object({ slug: t.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            moderationPolicyCount: t.Number(),
            piiRedaction: t.Object({
              from: t.Union([t.Literal(false), t.Literal(true)]),
              to: t.Union([t.Literal(false), t.Literal(true)]),
            }),
            policiesAdded: t.Array(t.String()),
            policiesModified: t.Array(t.String()),
            policiesRemoved: t.Array(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { regions: t.Array(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { countries: t.Array(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            mode: t.UnionEnum(['enforce', 'shadow'], { default: undefined }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { endpointOrigin: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            failureMode: t.Optional(t.UnionEnum(['closed', 'open'], { default: undefined })),
            mode: t.Optional(t.UnionEnum(['enforce', 'shadow'], { default: undefined })),
            rolloutPercent: t.Optional(t.Number()),
            timeoutMs: t.Optional(t.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { previousSecretGracePeriodHours: t.Optional(t.Number()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { headerNames: t.Array(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            retention: t.Object({
              ceilingDays: t.Optional(t.Number()),
              ceilingMode: t.UnionEnum(['days', 'until-requested'], { default: undefined }),
              defaultDays: t.Optional(t.Number()),
              defaultMode: t.UnionEnum(['days', 'until-requested'], { default: undefined }),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            rule: t.Object({
              id: t.String(),
              model: t.Optional(t.String()),
              rewriteModel: t.Optional(t.String()),
              type: t.String(),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            changedFields: t.Optional(
              t.Array(
                t.UnionEnum(['description', 'enabled', 'reason', 'rewriteModel'], {
                  default: undefined,
                }),
              ),
            ),
            enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            previousRewriteModel: t.Optional(t.String()),
            rule: t.Object({
              id: t.String(),
              model: t.Optional(t.String()),
              rewriteModel: t.Optional(t.String()),
              type: t.String(),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            virtualModelConfig: t.Object({
              displayName: t.Optional(t.String()),
              id: t.String(),
              modelSlug: t.Optional(t.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            changedFields: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'allowFallbackFromFast',
                    'baseUrl',
                    'byokCredentialIds',
                    'caching',
                    'description',
                    'disallowPromptTraining',
                    'displayName',
                    'has',
                    'hipaaCompliant',
                    'inferenceRegion',
                    'modelSlug',
                    'models',
                    'observabilityTags',
                    'providerOnly',
                    'providerOptions',
                    'providerOrder',
                    'providerTimeouts',
                    'selector',
                    'selectorOptions',
                    'serviceTier',
                    'sort',
                    'speed',
                    'status',
                    'visibility',
                    'zeroDataRetention',
                  ],
                  { default: undefined },
                ),
              ),
            ),
            virtualModelConfig: t.Object({
              displayName: t.Optional(t.String()),
              id: t.String(),
              modelSlug: t.Optional(t.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            accessGroup: t.Object({ id: t.String(), name: t.String() }),
            entitlements: t.Optional(t.Array(t.String())),
            teamPermissions: t.Optional(t.Array(t.String())),
            teamRoles: t.Optional(t.Array(t.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            accessGroup: t.Object({ id: t.String(), name: t.String() }),
            author: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            accessGroup: t.Object({ id: t.String(), name: t.String() }),
            next_role: t.Optional(
              t.Union([
                t.Union([
                  t.Literal('ADMIN'),
                  t.Literal('PROJECT_DEVELOPER'),
                  t.Literal('PROJECT_GUEST'),
                  t.Literal('PROJECT_VIEWER'),
                  t.Null(),
                ]),
                t.Null(),
              ]),
            ),
            previous_role: t.Optional(
              t.UnionEnum(['ADMIN', 'PROJECT_DEVELOPER', 'PROJECT_GUEST', 'PROJECT_VIEWER'], {
                default: undefined,
              }),
            ),
            project: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            accessGroup: t.Object({ id: t.String(), name: t.String() }),
            entitlementsAdded: t.Optional(t.Array(t.String())),
            entitlementsRemoved: t.Optional(t.Array(t.String())),
            name: t.Optional(t.String()),
            previousName: t.Optional(t.String()),
            previousTeamPermissions: t.Optional(t.Array(t.String())),
            previousTeamRoles: t.Optional(t.Array(t.String())),
            teamPermissions: t.Optional(t.Array(t.String())),
            teamRoles: t.Optional(t.Array(t.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            accessGroup: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            directoryType: t.Optional(t.String()),
            user: t.Object({ id: t.String(), username: t.Optional(t.String()) }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { currency: t.Optional(t.String()), price: t.Optional(t.Number()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alias: t.Optional(t.String()),
            aliasId: t.Optional(t.String()),
            aliasUpdatedAt: t.Optional(t.Number()),
            deployment: t.Optional(
              t.Union([
                t.Object({
                  allowListedReadyStateReasonInternal: t.Optional(
                    t.UnionEnum(
                      [
                        'EARLY_IGNORE_STEP',
                        'IGNORE_STEP',
                        'NAMESPACE_PRUNED',
                        'UNAFFECTED_PROJECT',
                        'UNVERIFIED_COMMIT',
                      ],
                      {
                        description:
                          "A narrowed subset of the deployment's `readyStateReasonInternal` — only values in the public allowlist are permitted here. Callers should run their raw reason through `toAllowListedReadyStateReasonInternal` from `@api/events` before assigning. This keeps abuse / moderation / admin reasons out of the public activity log.",
                        default: undefined,
                      },
                    ),
                  ),
                  id: t.String(),
                  meta: t.Record(t.String(), t.String()),
                  name: t.String(),
                  readyState: t.Optional(t.String()),
                  url: t.String(),
                }),
                t.Null(),
              ]),
            ),
            deploymentId: t.Optional(t.Union([t.String(), t.Null()])),
            deploymentUrl: t.Optional(t.String()),
            oldDeploymentId: t.Optional(t.Union([t.String(), t.Null()])),
            redirect: t.Optional(t.String()),
            redirectStatusCode: t.Optional(t.Union([t.Number(), t.Null()])),
            ruleCount: t.Optional(t.Number()),
            system: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            target: t.Optional(t.Union([t.String(), t.Null()])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            aliasCount: t.Number(),
            deployment: t.Optional(
              t.Union([
                t.Object({
                  allowListedReadyStateReasonInternal: t.Optional(
                    t.UnionEnum(
                      [
                        'EARLY_IGNORE_STEP',
                        'IGNORE_STEP',
                        'NAMESPACE_PRUNED',
                        'UNAFFECTED_PROJECT',
                        'UNVERIFIED_COMMIT',
                      ],
                      {
                        description:
                          "A narrowed subset of the deployment's `readyStateReasonInternal` — only values in the public allowlist are permitted here. Callers should run their raw reason through `toAllowListedReadyStateReasonInternal` from `@api/events` before assigning. This keeps abuse / moderation / admin reasons out of the public activity log.",
                        default: undefined,
                      },
                    ),
                  ),
                  id: t.String(),
                  meta: t.Record(t.String(), t.String()),
                  name: t.String(),
                  readyState: t.Optional(t.String()),
                  url: t.String(),
                }),
                t.Null(),
              ]),
            ),
            projectId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alias: t.String(),
            name: t.Optional(t.String()),
            newTeam: t.Optional(t.Object({ name: t.String() })),
            oldTeam: t.Optional(t.Object({ name: t.String() })),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alias: t.String(),
            aliasId: t.String(),
            deploymentId: t.Union([t.String(), t.Null()]),
            name: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alias: t.Optional(t.String()),
            email: t.Optional(t.String()),
            username: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { alias: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { alias: t.Optional(t.String()), email: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alias: t.Optional(t.String()),
            aliasId: t.Optional(t.String()),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(['created', 'removed'], { default: undefined }),
            alias: t.String(),
            projectId: t.Optional(t.String()),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { alias: t.String(), deploymentUrl: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alias: t.Optional(t.String()),
            userId: t.Optional(t.String()),
            username: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alias: t.Optional(t.String()),
            aliasId: t.Optional(t.String()),
            userId: t.Optional(t.String()),
            username: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            appId: t.Optional(t.String()),
            appName: t.String(),
            permissions: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    '*',
                    'manage:speed-insights',
                    'manage:web-analytics',
                    'read-write:access-group',
                    'read-write:ai-gateway-api-key',
                    'read-write:ai-gateway-budgets',
                    'read-write:ai-gateway-byok-credentials',
                    'read-write:ai-gateway-guardrails',
                    'read-write:ai-gateway-private-models',
                    'read-write:ai-gateway-rules',
                    'read-write:ai-gateway-virtual-model-configs',
                    'read-write:alerts',
                    'read-write:automations',
                    'read-write:billing',
                    'read-write:blob',
                    'read-write:connect',
                    'read-write:connect-any-user-token',
                    'read-write:connect-app-token',
                    'read-write:deployment',
                    'read-write:desktop-device',
                    'read-write:domain',
                    'read-write:domain-registrar',
                    'read-write:drains',
                    'read-write:drive',
                    'read-write:edge-cache',
                    'read-write:edge-config',
                    'read-write:firewall',
                    'read-write:integration-configuration',
                    'read-write:integration-resource',
                    'read-write:kms',
                    'read-write:messageboard',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:project-env-vars-non-production',
                    'read-write:project-env-vars-production',
                    'read-write:project-flags-non-production',
                    'read-write:project-flags-production',
                    'read-write:project-members',
                    'read-write:project-protection-bypass',
                    'read-write:project-trusted-sources',
                    'read-write:remote-cache',
                    'read-write:sandbox',
                    'read-write:schedule',
                    'read-write:team-members',
                    'read-write:vcr',
                    'read-write:vercel-ci',
                    'read-write:webhooks',
                    'read:access-group',
                    'read:ai-gateway-budgets',
                    'read:ai-gateway-byok-credentials',
                    'read:ai-gateway-guardrails',
                    'read:ai-gateway-private-models',
                    'read:ai-gateway-rules',
                    'read:ai-gateway-virtual-model-configs',
                    'read:alerts',
                    'read:audit-log',
                    'read:automations',
                    'read:billing',
                    'read:connect',
                    'read:deployment',
                    'read:deployment-check',
                    'read:domain',
                    'read:drive',
                    'read:event',
                    'read:firewall',
                    'read:integration-configuration',
                    'read:integration-resource',
                    'read:kms',
                    'read:messageboard',
                    'read:monitoring',
                    'read:project',
                    'read:project-env-vars-non-production',
                    'read:project-env-vars-production',
                    'read:project-flags',
                    'read:project-members',
                    'read:project-trusted-sources',
                    'read:remote-cache',
                    'read:sandbox',
                    'read:schedule',
                    'read:speed-insights',
                    'read:team',
                    'read:user',
                    'read:vcr',
                    'read:vercel-ci',
                    'read:web-analytics',
                    'read:webhooks',
                    'use:ai-gateway',
                    'use:github',
                    'use:private-npm',
                    'use:project-flags-overrides-non-production',
                    'use:project-flags-overrides-production',
                  ],
                  { default: undefined },
                ),
              ),
            ),
            scopes: t.Array(
              t.UnionEnum(['email', 'offline_access', 'openid', 'profile'], { default: undefined }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { appId: t.Optional(t.String()), appName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            appId: t.Optional(t.String()),
            appName: t.String(),
            nextPermissions: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    '*',
                    'manage:speed-insights',
                    'manage:web-analytics',
                    'read-write:access-group',
                    'read-write:ai-gateway-api-key',
                    'read-write:ai-gateway-budgets',
                    'read-write:ai-gateway-byok-credentials',
                    'read-write:ai-gateway-guardrails',
                    'read-write:ai-gateway-private-models',
                    'read-write:ai-gateway-rules',
                    'read-write:ai-gateway-virtual-model-configs',
                    'read-write:alerts',
                    'read-write:automations',
                    'read-write:billing',
                    'read-write:blob',
                    'read-write:connect',
                    'read-write:connect-any-user-token',
                    'read-write:connect-app-token',
                    'read-write:deployment',
                    'read-write:desktop-device',
                    'read-write:domain',
                    'read-write:domain-registrar',
                    'read-write:drains',
                    'read-write:drive',
                    'read-write:edge-cache',
                    'read-write:edge-config',
                    'read-write:firewall',
                    'read-write:integration-configuration',
                    'read-write:integration-resource',
                    'read-write:kms',
                    'read-write:messageboard',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:project-env-vars-non-production',
                    'read-write:project-env-vars-production',
                    'read-write:project-flags-non-production',
                    'read-write:project-flags-production',
                    'read-write:project-members',
                    'read-write:project-protection-bypass',
                    'read-write:project-trusted-sources',
                    'read-write:remote-cache',
                    'read-write:sandbox',
                    'read-write:schedule',
                    'read-write:team-members',
                    'read-write:vcr',
                    'read-write:vercel-ci',
                    'read-write:webhooks',
                    'read:access-group',
                    'read:ai-gateway-budgets',
                    'read:ai-gateway-byok-credentials',
                    'read:ai-gateway-guardrails',
                    'read:ai-gateway-private-models',
                    'read:ai-gateway-rules',
                    'read:ai-gateway-virtual-model-configs',
                    'read:alerts',
                    'read:audit-log',
                    'read:automations',
                    'read:billing',
                    'read:connect',
                    'read:deployment',
                    'read:deployment-check',
                    'read:domain',
                    'read:drive',
                    'read:event',
                    'read:firewall',
                    'read:integration-configuration',
                    'read:integration-resource',
                    'read:kms',
                    'read:messageboard',
                    'read:monitoring',
                    'read:project',
                    'read:project-env-vars-non-production',
                    'read:project-env-vars-production',
                    'read:project-flags',
                    'read:project-members',
                    'read:project-trusted-sources',
                    'read:remote-cache',
                    'read:sandbox',
                    'read:schedule',
                    'read:speed-insights',
                    'read:team',
                    'read:user',
                    'read:vcr',
                    'read:vercel-ci',
                    'read:web-analytics',
                    'read:webhooks',
                    'use:ai-gateway',
                    'use:github',
                    'use:private-npm',
                    'use:project-flags-overrides-non-production',
                    'use:project-flags-overrides-production',
                  ],
                  { default: undefined },
                ),
              ),
            ),
            nextScopes: t.Array(
              t.UnionEnum(['email', 'offline_access', 'openid', 'profile'], { default: undefined }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            after: t.Optional(
              t.Object({
                permissions: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        'manage:speed-insights',
                        'manage:web-analytics',
                        'read-write:access-group',
                        'read-write:ai-gateway-api-key',
                        'read-write:ai-gateway-budgets',
                        'read-write:ai-gateway-byok-credentials',
                        'read-write:ai-gateway-guardrails',
                        'read-write:ai-gateway-private-models',
                        'read-write:ai-gateway-rules',
                        'read-write:ai-gateway-virtual-model-configs',
                        'read-write:alerts',
                        'read-write:automations',
                        'read-write:billing',
                        'read-write:blob',
                        'read-write:connect',
                        'read-write:connect-any-user-token',
                        'read-write:connect-app-token',
                        'read-write:deployment',
                        'read-write:domain',
                        'read-write:domain-registrar',
                        'read-write:drains',
                        'read-write:drive',
                        'read-write:edge-cache',
                        'read-write:edge-config',
                        'read-write:firewall',
                        'read-write:integration-configuration',
                        'read-write:integration-resource',
                        'read-write:kms',
                        'read-write:messageboard',
                        'read-write:project',
                        'read-write:project-env-vars',
                        'read-write:project-env-vars-non-production',
                        'read-write:project-env-vars-production',
                        'read-write:project-flags-non-production',
                        'read-write:project-flags-production',
                        'read-write:project-members',
                        'read-write:project-protection-bypass',
                        'read-write:project-trusted-sources',
                        'read-write:remote-cache',
                        'read-write:sandbox',
                        'read-write:schedule',
                        'read-write:team-members',
                        'read-write:vcr',
                        'read-write:vercel-ci',
                        'read-write:webhooks',
                        'read:access-group',
                        'read:ai-gateway-budgets',
                        'read:ai-gateway-byok-credentials',
                        'read:ai-gateway-guardrails',
                        'read:ai-gateway-private-models',
                        'read:ai-gateway-rules',
                        'read:ai-gateway-virtual-model-configs',
                        'read:alerts',
                        'read:audit-log',
                        'read:automations',
                        'read:billing',
                        'read:connect',
                        'read:deployment',
                        'read:deployment-check',
                        'read:domain',
                        'read:drive',
                        'read:event',
                        'read:firewall',
                        'read:integration-configuration',
                        'read:integration-resource',
                        'read:kms',
                        'read:messageboard',
                        'read:monitoring',
                        'read:project',
                        'read:project-env-vars-non-production',
                        'read:project-env-vars-production',
                        'read:project-flags',
                        'read:project-members',
                        'read:project-trusted-sources',
                        'read:remote-cache',
                        'read:sandbox',
                        'read:schedule',
                        'read:speed-insights',
                        'read:team',
                        'read:vcr',
                        'read:vercel-ci',
                        'read:web-analytics',
                        'read:webhooks',
                        'use:ai-gateway',
                        'use:private-npm',
                        'use:project-flags-overrides-non-production',
                        'use:project-flags-overrides-production',
                      ],
                      { default: undefined },
                    ),
                  ),
                ),
                resources: t.Optional(
                  t.Object({
                    projectIds: t.Object(
                      {
                        items: t.Object({ type: t.Literal('string') }),
                        required: t.Literal(true),
                        type: t.Literal('list'),
                      },
                      {
                        description: "Specific project IDs or all projects on the team (`['*']`).",
                      },
                    ),
                  }),
                ),
              }),
            ),
            appId: t.Optional(t.String()),
            appName: t.String(),
            before: t.Optional(
              t.Object({
                permissions: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        'manage:speed-insights',
                        'manage:web-analytics',
                        'read-write:access-group',
                        'read-write:ai-gateway-api-key',
                        'read-write:ai-gateway-budgets',
                        'read-write:ai-gateway-byok-credentials',
                        'read-write:ai-gateway-guardrails',
                        'read-write:ai-gateway-private-models',
                        'read-write:ai-gateway-rules',
                        'read-write:ai-gateway-virtual-model-configs',
                        'read-write:alerts',
                        'read-write:automations',
                        'read-write:billing',
                        'read-write:blob',
                        'read-write:connect',
                        'read-write:connect-any-user-token',
                        'read-write:connect-app-token',
                        'read-write:deployment',
                        'read-write:domain',
                        'read-write:domain-registrar',
                        'read-write:drains',
                        'read-write:drive',
                        'read-write:edge-cache',
                        'read-write:edge-config',
                        'read-write:firewall',
                        'read-write:integration-configuration',
                        'read-write:integration-resource',
                        'read-write:kms',
                        'read-write:messageboard',
                        'read-write:project',
                        'read-write:project-env-vars',
                        'read-write:project-env-vars-non-production',
                        'read-write:project-env-vars-production',
                        'read-write:project-flags-non-production',
                        'read-write:project-flags-production',
                        'read-write:project-members',
                        'read-write:project-protection-bypass',
                        'read-write:project-trusted-sources',
                        'read-write:remote-cache',
                        'read-write:sandbox',
                        'read-write:schedule',
                        'read-write:team-members',
                        'read-write:vcr',
                        'read-write:vercel-ci',
                        'read-write:webhooks',
                        'read:access-group',
                        'read:ai-gateway-budgets',
                        'read:ai-gateway-byok-credentials',
                        'read:ai-gateway-guardrails',
                        'read:ai-gateway-private-models',
                        'read:ai-gateway-rules',
                        'read:ai-gateway-virtual-model-configs',
                        'read:alerts',
                        'read:audit-log',
                        'read:automations',
                        'read:billing',
                        'read:connect',
                        'read:deployment',
                        'read:deployment-check',
                        'read:domain',
                        'read:drive',
                        'read:event',
                        'read:firewall',
                        'read:integration-configuration',
                        'read:integration-resource',
                        'read:kms',
                        'read:messageboard',
                        'read:monitoring',
                        'read:project',
                        'read:project-env-vars-non-production',
                        'read:project-env-vars-production',
                        'read:project-flags',
                        'read:project-members',
                        'read:project-trusted-sources',
                        'read:remote-cache',
                        'read:sandbox',
                        'read:schedule',
                        'read:speed-insights',
                        'read:team',
                        'read:vcr',
                        'read:vercel-ci',
                        'read:web-analytics',
                        'read:webhooks',
                        'use:ai-gateway',
                        'use:private-npm',
                        'use:project-flags-overrides-non-production',
                        'use:project-flags-overrides-production',
                      ],
                      { default: undefined },
                    ),
                  ),
                ),
                resources: t.Optional(
                  t.Object({
                    projectIds: t.Object(
                      {
                        items: t.Object({ type: t.Literal('string') }),
                        required: t.Literal(true),
                        type: t.Literal('list'),
                      },
                      {
                        description: "Specific project IDs or all projects on the team (`['*']`).",
                      },
                    ),
                  }),
                ),
              }),
            ),
            installationId: t.Optional(t.String()),
            organizationId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            appId: t.Optional(t.String()),
            appName: t.String(),
            organizationId: t.Optional(t.String()),
            permissions: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'manage:speed-insights',
                    'manage:web-analytics',
                    'read-write:access-group',
                    'read-write:ai-gateway-api-key',
                    'read-write:ai-gateway-budgets',
                    'read-write:ai-gateway-byok-credentials',
                    'read-write:ai-gateway-guardrails',
                    'read-write:ai-gateway-private-models',
                    'read-write:ai-gateway-rules',
                    'read-write:ai-gateway-virtual-model-configs',
                    'read-write:alerts',
                    'read-write:automations',
                    'read-write:billing',
                    'read-write:blob',
                    'read-write:connect',
                    'read-write:connect-any-user-token',
                    'read-write:connect-app-token',
                    'read-write:deployment',
                    'read-write:domain',
                    'read-write:domain-registrar',
                    'read-write:drains',
                    'read-write:drive',
                    'read-write:edge-cache',
                    'read-write:edge-config',
                    'read-write:firewall',
                    'read-write:integration-configuration',
                    'read-write:integration-resource',
                    'read-write:kms',
                    'read-write:messageboard',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:project-env-vars-non-production',
                    'read-write:project-env-vars-production',
                    'read-write:project-flags-non-production',
                    'read-write:project-flags-production',
                    'read-write:project-members',
                    'read-write:project-protection-bypass',
                    'read-write:project-trusted-sources',
                    'read-write:remote-cache',
                    'read-write:sandbox',
                    'read-write:schedule',
                    'read-write:team-members',
                    'read-write:vcr',
                    'read-write:vercel-ci',
                    'read-write:webhooks',
                    'read:access-group',
                    'read:ai-gateway-budgets',
                    'read:ai-gateway-byok-credentials',
                    'read:ai-gateway-guardrails',
                    'read:ai-gateway-private-models',
                    'read:ai-gateway-rules',
                    'read:ai-gateway-virtual-model-configs',
                    'read:alerts',
                    'read:audit-log',
                    'read:automations',
                    'read:billing',
                    'read:connect',
                    'read:deployment',
                    'read:deployment-check',
                    'read:domain',
                    'read:drive',
                    'read:event',
                    'read:firewall',
                    'read:integration-configuration',
                    'read:integration-resource',
                    'read:kms',
                    'read:messageboard',
                    'read:monitoring',
                    'read:project',
                    'read:project-env-vars-non-production',
                    'read:project-env-vars-production',
                    'read:project-flags',
                    'read:project-members',
                    'read:project-trusted-sources',
                    'read:remote-cache',
                    'read:sandbox',
                    'read:schedule',
                    'read:speed-insights',
                    'read:team',
                    'read:vcr',
                    'read:vercel-ci',
                    'read:web-analytics',
                    'read:webhooks',
                    'use:ai-gateway',
                    'use:private-npm',
                    'use:project-flags-overrides-non-production',
                    'use:project-flags-overrides-production',
                  ],
                  { default: undefined },
                ),
              ),
            ),
            resources: t.Optional(
              t.Object({
                projectIds: t.Object(
                  {
                    items: t.Object({ type: t.Literal('string') }),
                    required: t.Literal(true),
                    type: t.Literal('list'),
                  },
                  { description: "Specific project IDs or all projects on the team (`['*']`)." },
                ),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            appId: t.Optional(t.String()),
            appName: t.String(),
            secretLastFourChars: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            app: t.Optional(
              t.Object(
                {
                  id: t.String({ description: "The App's ID." }),
                  name: t.String({
                    description:
                      "The App's name at the moment this even was published (it may have changed since then).",
                  }),
                },
                { description: 'Note that not all historical events have this field.' },
              ),
            ),
            appId: t.Optional(
              t.String({
                description: "The App's ID. Note that not all historical events have this field.",
              }),
            ),
            appName: t.String({
              description:
                "The App's name at the moment this even was published (it may have changed since then).",
            }),
            issuedBefore: t.Optional(
              t.Number({
                description:
                  'UNIX timestamp in seconds. Tokens issued before this timestamp will be revoked. Note that not all historical events have this field.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            appId: t.Optional(t.String()),
            appName: t.String(),
            organizationId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            attackModeActiveUntil: t.Optional(t.Union([t.Number(), t.Null()])),
            attackModeEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            prevAttackModeActiveUntil: t.Optional(t.Union([t.Number(), t.Null()])),
            prevAttackModeEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            projectId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            expiresAt: t.Number({ description: 'UNIX timestamp in milliseconds.' }),
            name: t.Optional(t.String()),
            originSessionId: t.String({ description: 'The session it was started from.' }),
            sessionId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { name: t.Optional(t.String()), sessionId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            autoExposeSystemEnvs: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.Optional(t.String()),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { avatar: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            amount: t.Number(),
            invoiceId: t.String(),
            lineItemCount: t.Number(),
            refundReason: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            amount: t.Number(),
            invoiceId: t.String(),
            newInvoiceId: t.String(),
            settlementMethod: t.UnionEnum(
              [
                'credited-paid',
                'credited-payment-pending',
                'refunded-paid',
                'refunded-payment-pending',
              ],
              { default: undefined },
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { subscriptionId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { paymentMethodId: t.String(), subscriptionId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            brand: t.Optional(t.String()),
            last4: t.Optional(t.String()),
            paymentMethodId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            changedFields: t.Array(
              t.UnionEnum(['address', 'email', 'language', 'name', 'purchaseOrder', 'tax'], {
                default: undefined,
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { subscriptionId: t.Optional(t.String()), planSlug: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            subscriptionId: t.Optional(t.String()),
            action: t.Literal('cancel_plan'),
            data: t.Union([
              t.Object({
                planSlug: t.UnionEnum(['v0_business', 'v0_teams'], { default: undefined }),
                reason: t.Optional(t.Literal('non-payment')),
              }),
              t.Object({ planSlug: t.Literal('hobby') }),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            subscriptionId: t.Optional(t.String()),
            action: t.Literal('resume_plan'),
            data: t.Object({
              planSlug: t.UnionEnum(['v0_business', 'v0_teams'], { default: undefined }),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            subscriptionId: t.Optional(t.String()),
            action: t.Literal('mutate'),
            data: t.Object({}),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { subscriptionId: t.Optional(t.String()), productAliases: t.Array(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            bulkRedirectsLimit: t.Number(),
            prevBulkRedirectsLimit: t.Number(),
            project: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { project: t.Object({ id: t.String(), name: t.String() }), versionId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            cn: t.Optional(t.String()),
            cns: t.Optional(t.Array(t.String())),
            custom: t.Union([t.Literal(false), t.Literal(true)]),
            id: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            cns: t.Array(t.String()),
            custom: t.Union([t.Literal(false), t.Literal(true)]),
            id: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            cn: t.Optional(t.String()),
            cns: t.Optional(t.Array(t.String())),
            id: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            id: t.String(),
            newTeam: t.Optional(t.Object({ name: t.String() })),
            oldTeam: t.Optional(t.Object({ name: t.String() })),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { dst: t.String(), src: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { cn: t.Optional(t.String()), cns: t.Optional(t.Array(t.String())), id: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { cn: t.Optional(t.String()), cns: t.Optional(t.Array(t.String())) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            actorAccountId: t.Union([
              t.Number({ description: 'Stable GitHub user id.' }),
              t.Null(),
            ]),
            actorLogin: t.String({
              description: 'Display name only. Logins are mutable; join on `actorAccountId`.',
            }),
            gitOwnerName: t.String(),
            gitRepositoryName: t.String(),
            headSha: t.String(),
            isAuthor: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'The actor opted in on their own pull request instead of approving it.',
              }),
            ),
            prNumber: t.Number(),
            reviewUrl: t.String(),
            team: t.String({
              description: 'The `:must-assume` team the approval counted for, e.g. "vercel/leads".',
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            gitOwnerName: t.String(),
            gitRepositoryName: t.String(),
            next: t.Object({
              autoAddReviewers: t.Union([t.Literal(false), t.Literal(true)]),
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
            }),
            previous: t.Object({
              autoAddReviewers: t.Union([t.Literal(false), t.Literal(true)]),
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { documentId: t.String(), fingerprint: t.String(), slug: t.String(), title: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            count: t.Number(),
            documents: t.Array(
              t.Object(
                {
                  documentId: t.String(),
                  fingerprint: t.String(),
                  slug: t.String(),
                  title: t.String(),
                },
                { description: 'A single document included in a bulk compliance download.' },
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { configuration: t.Object({ id: t.String(), name: t.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            buildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            configuration: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            project: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            team: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            buildsEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            configuration: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            passive: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            project: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            team: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configuration: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            project: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            team: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configuration: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            newName: t.String(),
            team: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { githubLogin: t.String(), host: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { githubLogin: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { githubLogin: t.String(), host: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            gitlabEmail: t.String(),
            gitlabLogin: t.String(),
            gitlabName: t.Optional(t.String()),
            zeitAccount: t.Optional(t.String()),
            zeitAccountType: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { gitlabLogin: t.String(), gitlabUserId: t.Number() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            bitbucketEmail: t.String(),
            bitbucketLogin: t.String(),
            bitbucketName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { bitbucketAccountId: t.String(), bitbucketLogin: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            prevPurchasedAmount: t.Number(),
            project: t.Object({ id: t.String(), name: t.String() }),
            purchasedAmount: t.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { metricName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { reason: t.Optional(t.String()), suffix: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { status: t.String(), suffix: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { suffix: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            oldPasswordProtection: t.Union([
              t.Object({
                deploymentType: t.UnionEnum(
                  [
                    'all',
                    'all_except_custom_domains',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                  ],
                  { default: undefined },
                ),
              }),
              t.Null(),
            ]),
            passwordChanged: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            passwordProtection: t.Union([
              t.Object({
                deploymentType: t.UnionEnum(
                  [
                    'all',
                    'all_except_custom_domains',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                  ],
                  { default: undefined },
                ),
              }),
              t.Null(),
            ]),
            scope: t.Literal('team'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            oldSsoProtection: t.Union([
              t.Object({
                april2026SecurityIncidentMigrationAppliedFrom: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal('all'),
                      t.Literal('all_except_custom_domains'),
                      t.Literal('preview'),
                      t.Literal('prod_deployment_urls_and_all_previews'),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                cve55182MigrationAppliedFrom: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal('all'),
                      t.Literal('all_except_custom_domains'),
                      t.Literal('preview'),
                      t.Literal('prod_deployment_urls_and_all_previews'),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                deploymentType: t.UnionEnum(
                  [
                    'all',
                    'all_except_custom_domains',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                  ],
                  { default: undefined },
                ),
              }),
              t.Null(),
            ]),
            scope: t.UnionEnum(['organization', 'team'], { default: undefined }),
            ssoProtection: t.Union([
              t.Object({
                april2026SecurityIncidentMigrationAppliedFrom: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal('all'),
                      t.Literal('all_except_custom_domains'),
                      t.Literal('preview'),
                      t.Literal('prod_deployment_urls_and_all_previews'),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                cve55182MigrationAppliedFrom: t.Optional(
                  t.Union([
                    t.Union([
                      t.Literal('all'),
                      t.Literal('all_except_custom_domains'),
                      t.Literal('preview'),
                      t.Literal('prod_deployment_urls_and_all_previews'),
                      t.Null(),
                    ]),
                    t.Null(),
                  ]),
                ),
                deploymentType: t.UnionEnum(
                  [
                    'all',
                    'all_except_custom_domains',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                  ],
                  { default: undefined },
                ),
              }),
              t.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { hookName: t.String(), projectId: t.String(), projectName: t.String(), ref: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            job: t.Object({
              deployHook: t.Object({
                createdAt: t.Number(),
                id: t.String(),
                name: t.String(),
                ref: t.String(),
              }),
              state: t.String(),
            }),
            project: t.Object({ name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            checkId: t.String(),
            checkName: t.String(),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        DeploymentCheckUpdatedPayloadSchema,
        t.Object(
          {
            alias: t.Optional(t.Array(t.String())),
            deployment: t.Optional(
              t.Union([
                t.Object({
                  allowListedReadyStateReasonInternal: t.Optional(
                    t.UnionEnum(
                      [
                        'EARLY_IGNORE_STEP',
                        'IGNORE_STEP',
                        'NAMESPACE_PRUNED',
                        'UNAFFECTED_PROJECT',
                        'UNVERIFIED_COMMIT',
                      ],
                      {
                        description:
                          "A narrowed subset of the deployment's `readyStateReasonInternal` — only values in the public allowlist are permitted here. Callers should run their raw reason through `toAllowListedReadyStateReasonInternal` from `@api/events` before assigning. This keeps abuse / moderation / admin reasons out of the public activity log.",
                        default: undefined,
                      },
                    ),
                  ),
                  id: t.String(),
                  meta: t.Record(t.String(), t.String()),
                  name: t.String(),
                  readyState: t.Optional(t.String()),
                  url: t.String(),
                }),
                t.Null(),
              ]),
            ),
            deploymentId: t.Optional(t.String()),
            forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            gitCredentialSource: t.Optional(t.Literal('external-token')),
            name: t.Optional(t.String()),
            plan: t.Optional(t.String()),
            project: t.Optional(t.String()),
            projectId: t.Optional(t.String()),
            regions: t.Optional(t.Array(t.String())),
            target: t.Optional(t.Union([t.String(), t.Null()])),
            type: t.Optional(t.String()),
            url: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            job: t.Union([
              t.Object({
                authorized: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                authorizedBy: t.Optional(t.String()),
                commitVerification: t.Optional(
                  t.UnionEnum(['unknown', 'unverified', 'verified'], {
                    description:
                      "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    default: undefined,
                  }),
                ),
                connectedProjectCount: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                createdAt: t.Optional(t.Number()),
                customEnvId: t.Optional(t.Union([t.String(), t.Null()])),
                deployHook: t.Optional(
                  t.Object({
                    createdAt: t.Number(),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                  }),
                ),
                deploymentId: t.Optional(t.String()),
                eventful: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                forceNew: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                gitComments: t.Optional(
                  t.Object(
                    {
                      onCommit: t.Union([t.Literal(false), t.Literal(true)]),
                      onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        '#VERCEL_BUILD_MACHINE=TURBO',
                        '#VERCEL_BUILD_PRIO_1',
                        '#VERCEL_BUILD_PRIO_10',
                        '#VERCEL_BUILD_PRIO_2',
                        '#VERCEL_BUILD_PRIO_3',
                        '#VERCEL_BUILD_PRIO_4',
                        '#VERCEL_BUILD_PRIO_5',
                        '#VERCEL_BUILD_PRIO_6',
                        '#VERCEL_BUILD_PRIO_7',
                        '#VERCEL_BUILD_PRIO_8',
                        '#VERCEL_BUILD_PRIO_9',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR',
                        '#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR',
                        '#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR',
                        '#VERCEL_SKIP',
                        '#VERCEL_V0_MESSAGE',
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                        default: undefined,
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                headInfo: t.Object({
                  owner: t.String(),
                  ref: t.String(),
                  repoUuid: t.String(),
                  sha: t.String(),
                  slug: t.String(),
                }),
                isManualGitDeploy: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                jobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                jobProjectIds: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: t.Optional(t.String()),
                name: t.String(),
                nsnbSideEffect: t.Optional(
                  t.Object(
                    {
                      action: t.UnionEnum(
                        ['auto-approved-member', 'auto-approved-pending-invite'],
                        { default: undefined },
                      ),
                      gitUserLogin: t.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                owner: t.String(),
                prId: t.Optional(t.Number()),
                prIdOrZero: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                projectId: t.Optional(t.String()),
                provider: t.Literal('bitbucket'),
                ref: t.String(),
                repoPushedAt: t.Optional(t.Union([t.Number(), t.Null()])),
                repoUuid: t.String(),
                sha: t.String(),
                silent: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                skippedJobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                slug: t.String(),
                target: t.Optional(t.Union([t.String(), t.Null()])),
                type: t.Literal('bitbucket-push'),
                url: t.Optional(t.String()),
                withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                workspaceUuid: t.String(),
              }),
              t.Object(
                {
                  createdAt: t.Optional(t.Number()),
                  customEnvId: t.Optional(t.Union([t.String(), t.Null()])),
                  eventful: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  gitComments: t.Optional(
                    t.Object({
                      onCommit: t.Union([t.Literal(false), t.Literal(true)]),
                      onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
                    }),
                  ),
                  headInfo: t.Object({
                    owner: t.String(),
                    ref: t.String(),
                    repoUuid: t.String(),
                    sha: t.String(),
                    slug: t.String(),
                  }),
                  linkedProjectId: t.Optional(t.String()),
                  name: t.String(),
                  owner: t.String(),
                  prId: t.Number(),
                  projectId: t.Optional(t.String()),
                  provider: t.Literal('bitbucket'),
                  ref: t.String(),
                  repoUuid: t.String(),
                  sha: t.String(),
                  slug: t.String(),
                  type: t.Literal('bitbucket-now-comment'),
                  workspaceUuid: t.String(),
                },
                {
                  description:
                    'Represents the payload for a Bitbucket comment job This interface defines the structure of data needed when creating a job to handle comments on Bitbucket pull requests or commits.',
                },
              ),
              t.Object({
                authorized: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                authorizedBy: t.Optional(t.String()),
                beforeSha: t.Optional(t.String()),
                committerGitUserId: t.Optional(
                  t.Number({
                    description:
                      'Remote account id of the committer details (github id etc, not vercel). Note that the committer name/email are user input verbatim and not verified. Github does appear to resolve the given email to the username so we can trust that. If the username matches that of the sender, which is verified info, then we can use the account id and account type. See api-incoming, where we determine and set this property Note that even with that, the account may still have been spoofed.',
                  }),
                ),
                committerGitUserType: t.Optional(
                  t.String({
                    description:
                      'Remote account type of the committer details (github type etc, not vercel). Note that the committer name/email are user input verbatim and not verified. Github does appear to resolve the given email to the username so we can trust that. If the username matches that of the sender, which is verified info, then we can use the account id and account type. See api-incoming, where we determine and set this property Note that even with that, the account may still have been spoofed.',
                  }),
                ),
                commitVerification: t.Optional(
                  t.UnionEnum(['unknown', 'unverified', 'verified'], {
                    description:
                      "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    default: undefined,
                  }),
                ),
                connectedProjectCount: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                createdAt: t.Optional(t.Number()),
                customEnvId: t.Optional(t.Union([t.String(), t.Null()])),
                customHost: t.Optional(t.String()),
                defaultBranch: t.Optional(t.String()),
                deployHook: t.Optional(
                  t.Object({
                    createdAt: t.Number(),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                  }),
                ),
                deploymentId: t.Optional(t.String()),
                eventful: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                forceNew: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                gitComments: t.Optional(
                  t.Object(
                    {
                      onCommit: t.Union([t.Literal(false), t.Literal(true)]),
                      onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        '#VERCEL_BUILD_MACHINE=TURBO',
                        '#VERCEL_BUILD_PRIO_1',
                        '#VERCEL_BUILD_PRIO_10',
                        '#VERCEL_BUILD_PRIO_2',
                        '#VERCEL_BUILD_PRIO_3',
                        '#VERCEL_BUILD_PRIO_4',
                        '#VERCEL_BUILD_PRIO_5',
                        '#VERCEL_BUILD_PRIO_6',
                        '#VERCEL_BUILD_PRIO_7',
                        '#VERCEL_BUILD_PRIO_8',
                        '#VERCEL_BUILD_PRIO_9',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR',
                        '#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR',
                        '#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR',
                        '#VERCEL_SKIP',
                        '#VERCEL_V0_MESSAGE',
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                        default: undefined,
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                githubDeploymentId: t.Optional(t.String()),
                headInfo: t.Object(
                  {
                    org: t.String(),
                    ref: t.String(),
                    repo: t.String(),
                    repoId: t.Number(),
                    sha: t.String(),
                  },
                  {
                    description: 'Information about the head commit/branch for a GitHub repository',
                  },
                ),
                installationId: t.Number(),
                isManualGitDeploy: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                isPrivate: t.Union([t.Literal(false), t.Literal(true)]),
                jobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                jobProjectIds: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: t.Optional(t.String()),
                nsnbSideEffect: t.Optional(
                  t.Object(
                    {
                      action: t.UnionEnum(
                        ['auto-approved-member', 'auto-approved-pending-invite'],
                        { default: undefined },
                      ),
                      gitUserLogin: t.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                org: t.String(),
                prId: t.Number(),
                prIdOrZero: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                projectId: t.Optional(t.String()),
                provider: t.UnionEnum(['github', 'github-custom-host', 'github-limited'], {
                  default: undefined,
                }),
                repo: t.String(),
                repoId: t.Number(),
                skippedJobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                target: t.Optional(t.Union([t.String(), t.Null()])),
                type: t.Literal('pr'),
                url: t.Optional(t.String()),
                withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              }),
              t.Object({
                authorized: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                authorizedBy: t.Optional(t.String()),
                beforeSha: t.Optional(t.String()),
                commitInfo: t.Optional(
                  t.Object({ earliestSha: t.Optional(t.String()), total: t.Number() }),
                ),
                committerGitUserId: t.Optional(
                  t.Number({
                    description:
                      'Remote account id of the committer details (github id etc, not vercel). Note that the committer name/email are user input verbatim and not verified. Github does appear to resolve the given email to the username so we can trust that. If the username matches that of the sender, which is verified info, then we can use the account id and account type. See api-incoming, where we determine and set this property Note that even with that, the account may still have been spoofed.',
                  }),
                ),
                committerGitUserType: t.Optional(
                  t.String({
                    description:
                      'Remote account type of the committer details (github type etc, not vercel). Note that the committer name/email are user input verbatim and not verified. Github does appear to resolve the given email to the username so we can trust that. If the username matches that of the sender, which is verified info, then we can use the account id and account type. See api-incoming, where we determine and set this property Note that even with that, the account may still have been spoofed.',
                  }),
                ),
                commitVerification: t.Optional(
                  t.UnionEnum(['unknown', 'unverified', 'verified'], {
                    description:
                      "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    default: undefined,
                  }),
                ),
                connectedProjectCount: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                createdAt: t.Optional(t.Number()),
                customEnvId: t.Optional(t.Union([t.String(), t.Null()])),
                customHost: t.Optional(t.String()),
                defaultBranch: t.Optional(t.String()),
                deployHook: t.Optional(
                  t.Object({
                    createdAt: t.Number(),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                  }),
                ),
                deploymentId: t.Optional(t.String()),
                eventful: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                forceNew: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                gitComments: t.Optional(
                  t.Object(
                    {
                      onCommit: t.Union([t.Literal(false), t.Literal(true)]),
                      onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        '#VERCEL_BUILD_MACHINE=TURBO',
                        '#VERCEL_BUILD_PRIO_1',
                        '#VERCEL_BUILD_PRIO_10',
                        '#VERCEL_BUILD_PRIO_2',
                        '#VERCEL_BUILD_PRIO_3',
                        '#VERCEL_BUILD_PRIO_4',
                        '#VERCEL_BUILD_PRIO_5',
                        '#VERCEL_BUILD_PRIO_6',
                        '#VERCEL_BUILD_PRIO_7',
                        '#VERCEL_BUILD_PRIO_8',
                        '#VERCEL_BUILD_PRIO_9',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR',
                        '#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR',
                        '#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR',
                        '#VERCEL_SKIP',
                        '#VERCEL_V0_MESSAGE',
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                        default: undefined,
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                githubDeploymentId: t.Optional(t.String()),
                headInfo: t.Object(
                  {
                    org: t.String(),
                    ref: t.String(),
                    repo: t.String(),
                    repoId: t.Number(),
                    sha: t.String(),
                  },
                  {
                    description: 'Information about the head commit/branch for a GitHub repository',
                  },
                ),
                installationId: t.Number(),
                isManualGitDeploy: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                isPrivate: t.Union([t.Literal(false), t.Literal(true)]),
                jobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                jobProjectIds: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: t.Optional(t.String()),
                nsnbSideEffect: t.Optional(
                  t.Object(
                    {
                      action: t.UnionEnum(
                        ['auto-approved-member', 'auto-approved-pending-invite'],
                        { default: undefined },
                      ),
                      gitUserLogin: t.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                org: t.String(),
                prId: t.Union([t.Number(), t.Null()]),
                prIdOrZero: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                projectId: t.Optional(t.String()),
                provider: t.UnionEnum(['github', 'github-custom-host', 'github-limited'], {
                  default: undefined,
                }),
                repo: t.String(),
                repoId: t.Number(),
                repoPushedAt: t.Union([t.Number(), t.Null()]),
                skippedJobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                target: t.Optional(t.Union([t.String(), t.Null()])),
                type: t.Literal('push'),
                url: t.Optional(t.String()),
                withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              }),
              t.Object({
                beforeSha: t.Optional(t.String()),
                createdAt: t.Optional(t.Number()),
                customEnvId: t.Optional(t.Unknown()),
                customHost: t.Optional(t.String()),
                eventful: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                gitComments: t.Optional(
                  t.Object({
                    onCommit: t.Union([t.Literal(false), t.Literal(true)]),
                    onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
                  }),
                ),
                headInfo: t.Object(
                  {
                    org: t.String(),
                    ref: t.String(),
                    repo: t.String(),
                    repoId: t.Number(),
                    sha: t.String(),
                  },
                  {
                    description: 'Information about the head commit/branch for a GitHub repository',
                  },
                ),
                installationId: t.Number(),
                isPrivate: t.Union([t.Literal(false), t.Literal(true)]),
                linkedProjectId: t.Optional(t.String()),
                org: t.String(),
                prId: t.Number(),
                projectId: t.Unknown(),
                provider: t.UnionEnum(['github', 'github-custom-host', 'github-limited'], {
                  default: undefined,
                }),
                repo: t.String(),
                repoId: t.Number(),
                type: t.Literal('now-comment'),
              }),
              t.Object({
                authorized: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                authorizedBy: t.Optional(t.String()),
                commit: t.Optional(
                  t.Object({
                    authorAvatar: t.Optional(t.Union([t.String(), t.Null()])),
                    authorEmail: t.Optional(t.Union([t.String(), t.Null()])),
                    authorId: t.Optional(t.Union([t.Number(), t.Null()])),
                    authorLogin: t.Optional(t.Union([t.String(), t.Null()])),
                    authorName: t.Optional(t.Union([t.String(), t.Null()])),
                    id: t.String(),
                  }),
                ),
                commitVerification: t.Optional(
                  t.UnionEnum(['unknown', 'unverified', 'verified'], {
                    description:
                      "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    default: undefined,
                  }),
                ),
                connectedProjectCount: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                createdAt: t.Optional(t.Number()),
                customEnvId: t.Optional(t.Union([t.String(), t.Null()])),
                deployHook: t.Optional(
                  t.Object({
                    createdAt: t.Number(),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                  }),
                ),
                deploymentId: t.Optional(t.String()),
                eventful: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                forceNew: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                gitComments: t.Optional(
                  t.Object(
                    {
                      onCommit: t.Union([t.Literal(false), t.Literal(true)]),
                      onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        '#VERCEL_BUILD_MACHINE=TURBO',
                        '#VERCEL_BUILD_PRIO_1',
                        '#VERCEL_BUILD_PRIO_10',
                        '#VERCEL_BUILD_PRIO_2',
                        '#VERCEL_BUILD_PRIO_3',
                        '#VERCEL_BUILD_PRIO_4',
                        '#VERCEL_BUILD_PRIO_5',
                        '#VERCEL_BUILD_PRIO_6',
                        '#VERCEL_BUILD_PRIO_7',
                        '#VERCEL_BUILD_PRIO_8',
                        '#VERCEL_BUILD_PRIO_9',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR',
                        '#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR',
                        '#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR',
                        '#VERCEL_SKIP',
                        '#VERCEL_V0_MESSAGE',
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                        default: undefined,
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                headInfo: t.Object(
                  {
                    project: t.Object({
                      defaultBranch: t.Optional(t.Union([t.String(), t.Null()])),
                      id: t.String(),
                      name: t.Optional(t.Union([t.String(), t.Null()])),
                      namespace: t.Optional(t.Union([t.String(), t.Null()])),
                      path: t.Optional(t.Union([t.String(), t.Null()])),
                      url: t.Optional(t.Union([t.String(), t.Null()])),
                    }),
                    ref: t.String(),
                    sha: t.String(),
                  },
                  { description: 'GitLab' },
                ),
                isManualGitDeploy: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                jobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                jobProjectIds: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: t.Optional(t.String()),
                nsnbSideEffect: t.Optional(
                  t.Object(
                    {
                      action: t.UnionEnum(
                        ['auto-approved-member', 'auto-approved-pending-invite'],
                        { default: undefined },
                      ),
                      gitUserLogin: t.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                prId: t.Optional(t.Number()),
                prIdOrZero: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                project: t.Object({
                  defaultBranch: t.Optional(t.Union([t.String(), t.Null()])),
                  id: t.String(),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  namespace: t.Optional(t.Union([t.String(), t.Null()])),
                  path: t.Optional(t.Union([t.String(), t.Null()])),
                  url: t.Optional(t.Union([t.String(), t.Null()])),
                }),
                projectId: t.Optional(t.String()),
                provider: t.Literal('gitlab'),
                ref: t.String(),
                repoPushedAt: t.Optional(t.Union([t.Number(), t.Null()])),
                sha: t.String(),
                silent: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                skippedJobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                target: t.Optional(t.Union([t.String(), t.Null()])),
                type: t.Literal('gitlab-push'),
                url: t.Optional(t.String()),
                withCache: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              }),
              t.Object({
                createdAt: t.Optional(t.Number()),
                customEnvId: t.Optional(t.Union([t.String(), t.Null()])),
                eventful: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                gitComments: t.Optional(
                  t.Object({
                    onCommit: t.Union([t.Literal(false), t.Literal(true)]),
                    onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
                  }),
                ),
                headInfo: t.Object(
                  {
                    project: t.Object({
                      defaultBranch: t.Optional(t.Union([t.String(), t.Null()])),
                      id: t.String(),
                      name: t.Optional(t.Union([t.String(), t.Null()])),
                      namespace: t.Optional(t.Union([t.String(), t.Null()])),
                      path: t.Optional(t.Union([t.String(), t.Null()])),
                      url: t.Optional(t.Union([t.String(), t.Null()])),
                    }),
                    ref: t.String(),
                    sha: t.String(),
                  },
                  { description: 'GitLab' },
                ),
                linkedProjectId: t.Optional(t.String()),
                prId: t.Number(),
                project: t.Object({
                  defaultBranch: t.Optional(t.Union([t.String(), t.Null()])),
                  id: t.String(),
                  name: t.Optional(t.Union([t.String(), t.Null()])),
                  namespace: t.Optional(t.Union([t.String(), t.Null()])),
                  path: t.Optional(t.Union([t.String(), t.Null()])),
                  url: t.Optional(t.Union([t.String(), t.Null()])),
                }),
                projectId: t.Optional(t.String()),
                provider: t.Literal('gitlab'),
                ref: t.String(),
                sha: t.String(),
                type: t.Literal('gitlab-now-comment'),
              }),
              t.Object({
                authorized: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                authorizedBy: t.Optional(t.String()),
                commitVerification: t.Optional(
                  t.UnionEnum(['unknown', 'unverified', 'verified'], {
                    description:
                      "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    default: undefined,
                  }),
                ),
                connectedProjectCount: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                customEnvId: t.Optional(t.Union([t.String(), t.Null()])),
                deployHook: t.Optional(
                  t.Object({
                    createdAt: t.Number(),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                  }),
                ),
                deploymentId: t.Optional(t.String()),
                gitComments: t.Optional(
                  t.Object(
                    {
                      onCommit: t.Union([t.Literal(false), t.Literal(true)]),
                      onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        '#VERCEL_BUILD_MACHINE=TURBO',
                        '#VERCEL_BUILD_PRIO_1',
                        '#VERCEL_BUILD_PRIO_10',
                        '#VERCEL_BUILD_PRIO_2',
                        '#VERCEL_BUILD_PRIO_3',
                        '#VERCEL_BUILD_PRIO_4',
                        '#VERCEL_BUILD_PRIO_5',
                        '#VERCEL_BUILD_PRIO_6',
                        '#VERCEL_BUILD_PRIO_7',
                        '#VERCEL_BUILD_PRIO_8',
                        '#VERCEL_BUILD_PRIO_9',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR',
                        '#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR',
                        '#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR',
                        '#VERCEL_SKIP',
                        '#VERCEL_V0_MESSAGE',
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                        default: undefined,
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                headInfo: t.Object(
                  {
                    commitMetadata: t.Optional(
                      t.Object({
                        author: t.Object({ date: t.String(), email: t.String(), name: t.String() }),
                        committer: t.Object({
                          date: t.String(),
                          email: t.String(),
                          name: t.String(),
                        }),
                        message: t.String(),
                      }),
                    ),
                    org: t.String(),
                    ref: t.String(),
                    repo: t.String(),
                    sha: t.String(),
                  },
                  { description: 'Vercel' },
                ),
                isManualGitDeploy: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                jobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                jobProjectIds: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: t.Optional(t.String()),
                nsnbSideEffect: t.Optional(
                  t.Object(
                    {
                      action: t.UnionEnum(
                        ['auto-approved-member', 'auto-approved-pending-invite'],
                        { default: undefined },
                      ),
                      gitUserLogin: t.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                org: t.String(),
                prId: t.Optional(t.Union([t.Number(), t.Null()])),
                prIdOrZero: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                projectId: t.Optional(t.String()),
                provider: t.Literal('vercel'),
                ref: t.String(),
                repo: t.String(),
                repoId: t.String(),
                repoPushedAt: t.Optional(t.Union([t.Number(), t.Null()])),
                sha: t.String(),
                skippedJobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                target: t.Optional(t.Union([t.String(), t.Null()])),
                type: t.Literal('vercel-push'),
                url: t.Optional(t.String()),
              }),
              t.Object({
                authorized: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                authorizedBy: t.Optional(t.String()),
                beforeSha: t.Optional(t.String()),
                commitVerification: t.Optional(
                  t.UnionEnum(['unknown', 'unverified', 'verified'], {
                    description:
                      "Since 6 Nov 2025 The verification status of the commit. - 'verified' if the commit is verified - 'unverified' if the commit is not verified - 'unknown' if the commit verification status is unknown or not supported",
                    default: undefined,
                  }),
                ),
                connectedProjectCount: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 Cached count of how many projects are connected to the repo. Saves a few Cosmos queries down the road in the main flow.',
                  }),
                ),
                createdAt: t.Optional(t.Number()),
                customEnvId: t.Optional(t.Union([t.String(), t.Null()])),
                defaultBranch: t.Optional(t.String()),
                deployHook: t.Optional(
                  t.Object({
                    createdAt: t.Number(),
                    id: t.String(),
                    name: t.String(),
                    ref: t.String(),
                  }),
                ),
                deploymentId: t.Optional(t.String()),
                eventful: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                forced: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                forceNew: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                gitComments: t.Optional(
                  t.Object(
                    {
                      onCommit: t.Union([t.Literal(false), t.Literal(true)]),
                      onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
                    },
                    {
                      description:
                        'Since June 2023 Determines if comments should be posted to the git host. Replaces `github.silent` in the vercel.json.',
                    },
                  ),
                ),
                gitHashtagVercel: t.Optional(
                  t.Array(
                    t.UnionEnum(
                      [
                        '#VERCEL_BUILD_MACHINE=TURBO',
                        '#VERCEL_BUILD_PRIO_1',
                        '#VERCEL_BUILD_PRIO_10',
                        '#VERCEL_BUILD_PRIO_2',
                        '#VERCEL_BUILD_PRIO_3',
                        '#VERCEL_BUILD_PRIO_4',
                        '#VERCEL_BUILD_PRIO_5',
                        '#VERCEL_BUILD_PRIO_6',
                        '#VERCEL_BUILD_PRIO_7',
                        '#VERCEL_BUILD_PRIO_8',
                        '#VERCEL_BUILD_PRIO_9',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_GET_REPO_FORCE_ERROR',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_CANCEL',
                        '#VERCEL_SDDJ_AFTER_VERIFY_FORCE_ERROR',
                        '#VERCEL_SDDJ_BEFORE_BUILD_JOB_QUEUED_ERROR',
                        '#VERCEL_SDDJ_FORCE_GIT_FORK_ERROR',
                        '#VERCEL_SKIP',
                        '#VERCEL_V0_MESSAGE',
                      ],
                      {
                        description:
                          'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                        default: undefined,
                      },
                    ),
                    {
                      description:
                        'Since February 2022 All the hashtag-vercel tags found in the commit message triggering the deploy. For example, #VERCEL_DO_SOMETHING',
                    },
                  ),
                ),
                headInfo: t.Object(
                  {
                    owner: t.String({ description: 'Owner (namespace) slug, e.g. `acme`.' }),
                    ownerId: t.String({ description: 'Origin namespace id (`ns_…`).' }),
                    ref: t.String(),
                    repo: t.String({ description: 'Repository name, e.g. `api`.' }),
                    repoId: t.String({ description: 'Origin repository id.' }),
                    sha: t.String(),
                  },
                  { description: 'Cursor Origin' },
                ),
                installationId: t.String({
                  description: 'Origin installation id (`i_…`) used to resolve the credential.',
                }),
                isManualGitDeploy: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Since 28 Feb 2024 If set to true, identifies that the git job was created for a manual git deployment',
                  }),
                ),
                jobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                jobProjectIds: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'Since December 2022 All project ids associated to this job. Think monorepo. This job will be for one of these project.',
                  }),
                ),
                linkedProjectId: t.Optional(t.String()),
                nsnbSideEffect: t.Optional(
                  t.Object(
                    {
                      action: t.UnionEnum(
                        ['auto-approved-member', 'auto-approved-pending-invite'],
                        { default: undefined },
                      ),
                      gitUserLogin: t.String(),
                    },
                    {
                      description:
                        'Since March 2026 Records a successful NSNB auto-add result so later GitHub PR comments can deterministically explain why this SHA was allowed to deploy.',
                    },
                  ),
                ),
                owner: t.String(),
                prId: t.Optional(t.Union([t.Number(), t.Null()])),
                prIdOrZero: t.Optional(
                  t.Number({
                    description:
                      'Since April 2023 If set then it is a cached result of asking the remote for the PR ID the commit that triggered this Job. Or zero if it was not a PR. This prevents a few git round trips by the git updater.',
                  }),
                ),
                projectId: t.Optional(t.String()),
                provider: t.Literal('cursor-origin'),
                ref: t.String(),
                repo: t.String(),
                repoId: t.String(),
                repoPushedAt: t.Optional(t.Union([t.Number(), t.Null()])),
                sha: t.String(),
                skippedJobPairs: t.Optional(
                  t.Array(
                    t.Array(t.String(), {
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
                target: t.Optional(t.Union([t.String(), t.Null()])),
                type: t.Literal('cursor-origin-push'),
                url: t.Optional(t.String()),
              }),
              t.Object({
                createdAt: t.Optional(t.Number()),
                customEnvId: t.Optional(t.Unknown()),
                eventful: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                gitComments: t.Optional(
                  t.Object({
                    onCommit: t.Union([t.Literal(false), t.Literal(true)]),
                    onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
                  }),
                ),
                headInfo: t.Object(
                  {
                    owner: t.String({ description: 'Owner (namespace) slug, e.g. `acme`.' }),
                    ownerId: t.String({ description: 'Origin namespace id (`ns_…`).' }),
                    ref: t.String(),
                    repo: t.String({ description: 'Repository name, e.g. `api`.' }),
                    repoId: t.String({ description: 'Origin repository id.' }),
                    sha: t.String(),
                  },
                  { description: 'Cursor Origin' },
                ),
                installationId: t.String({
                  description: 'Origin installation id (`i_…`) used to resolve the credential.',
                }),
                linkedProjectId: t.Optional(t.String()),
                owner: t.String(),
                prId: t.Number(),
                projectId: t.Unknown(),
                provider: t.Literal('cursor-origin'),
                repo: t.String(),
                repoId: t.String(),
                type: t.Literal('cursor-origin-now-comment'),
              }),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            newTeam: t.Optional(t.Object({ name: t.String() })),
            oldTeam: t.Optional(t.Object({ name: t.String() })),
            url: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            gitCommitterName: t.String(),
            gitUserPlatform: t.String(),
            projectId: t.Optional(t.String()),
            projectName: t.String(),
            reason: t.Optional(t.Literal('ip_allow_list')),
            sha: t.String(),
            source: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deployment: t.Object({
              id: t.String(),
              meta: t.Record(t.String(), t.String()),
              name: t.String(),
              url: t.String(),
            }),
            deploymentId: t.String(),
            projectId: t.Optional(t.String()),
            url: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deploymentId: t.Optional(
              t.String({
                description:
                  "The blocked deployment's id (e.g. `dpl_…`). When present, the message links it to the deployment details (inspector) page. Optional so events emitted before this field was added still render.",
              }),
            ),
            projectId: t.Optional(t.String()),
            projectName: t.String(),
            ruleName: t.UnionEnum(['deploymentSources', 'gitSources'], {
              description: 'Which rule blocked the deploy.',
              default: undefined,
            }),
            ruleProvenance: t.UnionEnum(['default', 'project', 'team'], {
              description: 'Team-level or project-level rule.',
              default: undefined,
            }),
            source: t.String({
              description: "Classified deploy source, e.g. 'cli', 'git', 'integration'.",
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            mode: t.Union([t.Union([t.Literal('none'), t.Null()]), t.Null()]),
            previousMode: t.Union([t.Union([t.Literal('none'), t.Null()]), t.Null()]),
            scope: t.Literal('organization'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            mode: t.UnionEnum(['all', 'email-domain', 'none'], { default: undefined }),
            previousMode: t.UnionEnum(['all', 'email-domain', 'none'], { default: undefined }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deploymentId: t.String(),
            deploymentName: t.Union([t.String(), t.Null()]),
            deploymentUrl: t.Union([t.String(), t.Null()]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurationId: t.String(),
            integrationId: t.String(),
            integrationName: t.String(),
            integrationSlug: t.String(),
            ownerId: t.String(),
            projectIds: t.Optional(t.Array(t.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            domain: t.String(),
            id: t.String(),
            mxPriority: t.Optional(t.Number()),
            name: t.String(),
            type: t.String(),
            value: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(['add', 'delete', 'update'], { default: undefined }),
            domain: t.String(),
            id: t.String(),
            initiator: t.UnionEnum(['system', 'user'], { default: undefined }),
            mxPriority: t.Optional(t.Number()),
            name: t.String(),
            previousValue: t.Optional(t.String()),
            source: t.Optional(t.String()),
            type: t.String(),
            value: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            domain: t.String(),
            id: t.String(),
            name: t.String(),
            type: t.String(),
            value: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { name: t.String(), zone: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { currency: t.Optional(t.String()), name: t.String(), price: t.Number() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { cdnEnabled: t.Union([t.Literal(false), t.Literal(true)]), name: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            name: t.String(),
            newTeam: t.Optional(t.Object({ name: t.String() })),
            oldTeam: t.Optional(t.Object({ name: t.String() })),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { name: t.String(), ownerName: t.String(), teamId: t.String(), userId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { domainId: t.String(), name: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            id: t.String(),
            name: t.String(),
            nameservers: t.Array(t.String()),
            previousServiceType: t.String(),
            serviceType: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            customNameservers: t.Union([t.Array(t.String()), t.Null()]),
            domain: t.String(),
            prevCustomNameservers: t.Union([t.Array(t.String()), t.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { domain: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            domain: t.String(),
            echMode: t.UnionEnum(['auto', 'disabled', 'enabled'], { default: undefined }),
            previousEchMode: t.UnionEnum(['auto', 'disabled', 'enabled'], { default: undefined }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { domain: t.String(), zone: t.Union([t.Literal(false), t.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            domain: t.String(),
            initiator: t.UnionEnum(['system', 'user'], { default: undefined }),
            previousZone: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            source: t.Optional(t.String()),
            zone: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            fromId: t.Union([t.String(), t.Null()]),
            fromName: t.Union([t.String(), t.Null()]),
            name: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            destinationId: t.Union([t.String(), t.Null()]),
            destinationName: t.Union([t.String(), t.Null()]),
            name: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { destinationId: t.String(), destinationName: t.String(), name: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { domain: t.String(), renew: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { currency: t.Optional(t.String()), name: t.String(), price: t.Optional(t.Number()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object({ name: t.String() }, { description: 'The payload of the event, if requested.' }),
        t.Object(
          {
            drainName: t.Union([t.String(), t.Null()]),
            drainUrl: t.Union([t.String(), t.Null()]),
            id: t.Optional(t.String()),
            integrationName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { drainUrl: t.Union([t.String(), t.Null()]), integrationName: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            driveName: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            region: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            driveName: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            region: t.String(),
            snapshotId: t.String(),
            snapshotName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String(), projectName: t.String(), srcImages: t.Array(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            tags: t.Array(t.String()),
            target: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { path: t.String(), projectId: t.String(), projectName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String(), projectName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { edgeConfigDigest: t.String(), edgeConfigId: t.String(), edgeConfigSlug: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            edgeConfigDigest: t.String(),
            edgeConfigId: t.String(),
            edgeConfigSlug: t.String(),
            edgeConfigBackupVersionId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            edgeConfigId: t.String(),
            edgeConfigSchema: t.Optional(t.Object({})),
            edgeConfigSlug: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            edgeConfigDigest: t.Optional(t.String()),
            edgeConfigId: t.String(),
            edgeConfigSlug: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            edgeConfig: t.Object({ id: t.String(), slug: t.String() }),
            fromAccount: t.Object({
              id: t.String(),
              slug: t.Optional(t.String()),
              type: t.UnionEnum(['team', 'user'], { default: undefined }),
              username: t.Optional(t.String()),
            }),
            toAccount: t.Object({
              id: t.String(),
              slug: t.Optional(t.String()),
              type: t.UnionEnum(['team', 'user'], { default: undefined }),
              username: t.Optional(t.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            edgeConfigId: t.String(),
            edgeConfigSlug: t.String(),
            edgeConfigTokenId: t.String(),
            label: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            edgeConfigId: t.String(),
            edgeConfigSlug: t.String(),
            edgeConfigTokenIds: t.Array(t.String(), { description: 'ids of deleted tokens' }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { email: t.String(), name: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            previousRule: t.Object({ email: t.String() }),
            team: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            nextRule: t.Optional(t.Object({ email: t.String() })),
            previousRule: t.Optional(t.Object({ email: t.String() })),
            team: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deletedUid: t.Optional(t.String()),
            deletedUser: t.Optional(t.Object({ email: t.String(), username: t.String() })),
            emailDomain: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            customEnvironmentSlugs: t.Optional(t.Array(t.String())),
            edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
            edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
            gitBranch: t.Optional(t.String()),
            id: t.Optional(t.String()),
            ipAddress: t.Optional(t.String()),
            key: t.Optional(t.String()),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
            source: t.Optional(t.String()),
            target: t.Optional(t.Union([t.String(), t.Array(t.String())])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            customEnvironmentSlugs: t.Optional(t.Array(t.String())),
            edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
            edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
            gitBranch: t.Optional(t.String()),
            id: t.Optional(t.String()),
            ipAddress: t.Optional(t.String()),
            key: t.Optional(t.String()),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
            source: t.Optional(t.String()),
            target: t.Optional(t.Union([t.String(), t.Array(t.String())])),
            updateDiff: t.Optional(
              t.Object({
                changedComment: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                changedGitBranch: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                changedValue: t.Union([t.Literal(false), t.Literal(true)], {
                  description:
                    'Indicates a value was submitted, not whether its plaintext changed.',
                }),
                customEnvironmentSlugsById: t.Optional(t.Record(t.String(), t.String())),
                key: t.Optional(t.String()),
                newCustomEnvironmentIds: t.Optional(t.Array(t.String())),
                newKey: t.Optional(t.String()),
                newTarget: t.Optional(
                  t.Array(
                    t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
                  ),
                ),
                newType: t.Optional(t.String()),
                oldCustomEnvironmentIds: t.Optional(t.Array(t.String())),
                oldTarget: t.Optional(
                  t.Array(
                    t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
                  ),
                ),
                oldType: t.Optional(t.String()),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            customEnvironmentSlugs: t.Optional(t.Array(t.String())),
            edgeConfigId: t.Optional(t.Union([t.String(), t.Null()])),
            edgeConfigTokenId: t.Optional(t.Union([t.String(), t.Null()])),
            gitBranch: t.Optional(t.String()),
            id: t.Optional(t.String()),
            ipAddress: t.Optional(t.String()),
            key: t.Optional(t.String()),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
            source: t.Optional(t.String()),
            target: t.Optional(t.Union([t.String(), t.Array(t.String())])),
            deploymentId: t.String(),
            deploymentUrl: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            changedFields: t.Optional(t.Array(t.String())),
            key: t.String(),
            organizationId: t.String(),
            provider: t.String(),
            repository: t.String(),
            visibility: t.UnionEnum(['config', 'secret'], { default: undefined }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            applyToAllCustomEnvironments: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description: 'whether or not this env varible applies to custom environments',
              }),
            ),
            comment: t.Optional(
              t.String({
                description:
                  'A user provided comment that describes what this Shared Env Var is for.',
              }),
            ),
            created: t.Optional(
              t.Date({
                example: '2021-02-10T13:11:49.180Z',
                description: 'The date when the Shared Env Var was created.',
              }),
            ),
            createdAt: t.Optional(
              t.Number({
                example: 1609492210000,
                description: 'Timestamp for when the Shared Env Var was created.',
              }),
            ),
            createdBy: t.Optional(
              t.Union([
                t.String({
                  example: '2qDDuGFTWXBLDNnqZfWPDp1A',
                  description: 'The unique identifier of the user who created the Shared Env Var.',
                }),
                t.Null(),
              ]),
            ),
            customEnvironmentIds: t.Optional(
              t.Array(t.String(), {
                description: 'The custom environment IDs that this Shared Env Var is scoped to.',
              }),
            ),
            decrypted: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description: 'whether or not this env variable is decrypted',
              }),
            ),
            deletedAt: t.Optional(
              t.Number({
                example: 1609492210000,
                description: 'Timestamp for when the Shared Env Var was (soft) deleted.',
              }),
            ),
            deletedBy: t.Optional(
              t.Union([
                t.String({
                  example: '2qDDuGFTWXBLDNnqZfWPDp1A',
                  description: 'The unique identifier of the user who deleted the Shared Env Var.',
                }),
                t.Null(),
              ]),
            ),
            id: t.Optional(
              t.String({
                example: 'env_XCG7t7AIHuO2SBA8667zNUiM',
                description: 'The unique identifier of the Shared Env Var.',
              }),
            ),
            key: t.Optional(
              t.String({ example: 'my-api-key', description: 'The name of the Shared Env Var.' }),
            ),
            lastEditedByDisplayName: t.Optional(
              t.String({ description: 'The last editor full name or username.' }),
            ),
            lastEditedByPrincipal: t.Optional(
              t.Union([
                t.Object(
                  {
                    avatar: t.Optional(t.String()),
                    id: t.String(),
                    name: t.Optional(t.Union([t.String(), t.Null()])),
                    type: t.Literal('user'),
                    username: t.String(),
                  },
                  {
                    description:
                      'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                  },
                ),
                t.Object(
                  {
                    avatar: t.Optional(t.String()),
                    id: t.String(),
                    name: t.String(),
                    type: t.Literal('app'),
                  },
                  {
                    description:
                      'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                  },
                ),
              ]),
            ),
            ownerId: t.Optional(
              t.Union([
                t.String({
                  example: 'team_LLHUOMOoDlqOp8wPE4kFo9pE',
                  description:
                    'The unique identifier of the owner (team) the Shared Env Var was created for.',
                }),
                t.Null(),
              ]),
            ),
            projectId: t.Optional(
              t.Array(t.String(), {
                example: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE', 'prj_2WjyKQmM8ZnGcJsPWMrasEFg'],
                description:
                  'The unique identifiers of the projects which the Shared Env Var is linked to.',
              }),
            ),
            target: t.Optional(
              t.Array(
                t.UnionEnum(['development', 'preview', 'production'], {
                  example: 'production',
                  description: 'environments this env variable targets',
                  default: undefined,
                }),
                { example: 'production', description: 'environments this env variable targets' },
              ),
            ),
            type: t.Optional(
              t.UnionEnum(['encrypted', 'plain', 'sensitive', 'system'], {
                example: 'encrypted',
                description: 'The type of this cosmos doc instance, if blank, assume secret.',
                default: undefined,
              }),
            ),
            updatedAt: t.Optional(
              t.Number({
                example: 1609492210000,
                description: 'Timestamp for when the Shared Env Var was last updated.',
              }),
            ),
            updatedBy: t.Optional(
              t.Union([
                t.String({
                  example: '2qDDuGFTWXBLDNnqZfWPDp1A',
                  description:
                    'The unique identifier of the user who last updated the Shared Env Var.',
                }),
                t.Null(),
              ]),
            ),
            value: t.Optional(t.String({ description: 'The value of the Shared Env Var.' })),
            ipAddress: t.Optional(t.String()),
            projectNames: t.Optional(t.Array(t.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            envId: t.String(),
            envKey: t.String(),
            organizationId: t.String(),
            provider: t.String(),
            repository: t.String(),
            target: t.Array(
              t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            newEnvVar: t.Optional(
              t.Object({
                applyToAllCustomEnvironments: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'whether or not this env varible applies to custom environments',
                  }),
                ),
                comment: t.Optional(
                  t.String({
                    description:
                      'A user provided comment that describes what this Shared Env Var is for.',
                  }),
                ),
                created: t.Optional(
                  t.Date({
                    example: '2021-02-10T13:11:49.180Z',
                    description: 'The date when the Shared Env Var was created.',
                  }),
                ),
                createdAt: t.Optional(
                  t.Number({
                    example: 1609492210000,
                    description: 'Timestamp for when the Shared Env Var was created.',
                  }),
                ),
                createdBy: t.Optional(
                  t.Union([
                    t.String({
                      example: '2qDDuGFTWXBLDNnqZfWPDp1A',
                      description:
                        'The unique identifier of the user who created the Shared Env Var.',
                    }),
                    t.Null(),
                  ]),
                ),
                customEnvironmentIds: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'The custom environment IDs that this Shared Env Var is scoped to.',
                  }),
                ),
                decrypted: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'whether or not this env variable is decrypted',
                  }),
                ),
                deletedAt: t.Optional(
                  t.Number({
                    example: 1609492210000,
                    description: 'Timestamp for when the Shared Env Var was (soft) deleted.',
                  }),
                ),
                deletedBy: t.Optional(
                  t.Union([
                    t.String({
                      example: '2qDDuGFTWXBLDNnqZfWPDp1A',
                      description:
                        'The unique identifier of the user who deleted the Shared Env Var.',
                    }),
                    t.Null(),
                  ]),
                ),
                id: t.Optional(
                  t.String({
                    example: 'env_XCG7t7AIHuO2SBA8667zNUiM',
                    description: 'The unique identifier of the Shared Env Var.',
                  }),
                ),
                key: t.Optional(
                  t.String({
                    example: 'my-api-key',
                    description: 'The name of the Shared Env Var.',
                  }),
                ),
                lastEditedByDisplayName: t.Optional(
                  t.String({ description: 'The last editor full name or username.' }),
                ),
                lastEditedByPrincipal: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        avatar: t.Optional(t.String()),
                        id: t.String(),
                        name: t.Optional(t.Union([t.String(), t.Null()])),
                        type: t.Literal('user'),
                        username: t.String(),
                      },
                      {
                        description:
                          'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                      },
                    ),
                    t.Object(
                      {
                        avatar: t.Optional(t.String()),
                        id: t.String(),
                        name: t.String(),
                        type: t.Literal('app'),
                      },
                      {
                        description:
                          'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                      },
                    ),
                  ]),
                ),
                ownerId: t.Optional(
                  t.Union([
                    t.String({
                      example: 'team_LLHUOMOoDlqOp8wPE4kFo9pE',
                      description:
                        'The unique identifier of the owner (team) the Shared Env Var was created for.',
                    }),
                    t.Null(),
                  ]),
                ),
                projectId: t.Optional(
                  t.Array(t.String(), {
                    example: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE', 'prj_2WjyKQmM8ZnGcJsPWMrasEFg'],
                    description:
                      'The unique identifiers of the projects which the Shared Env Var is linked to.',
                  }),
                ),
                target: t.Optional(
                  t.Array(
                    t.UnionEnum(['development', 'preview', 'production'], {
                      example: 'production',
                      description: 'environments this env variable targets',
                      default: undefined,
                    }),
                    {
                      example: 'production',
                      description: 'environments this env variable targets',
                    },
                  ),
                ),
                type: t.Optional(
                  t.UnionEnum(['encrypted', 'plain', 'sensitive', 'system'], {
                    example: 'encrypted',
                    description: 'The type of this cosmos doc instance, if blank, assume secret.',
                    default: undefined,
                  }),
                ),
                updatedAt: t.Optional(
                  t.Number({
                    example: 1609492210000,
                    description: 'Timestamp for when the Shared Env Var was last updated.',
                  }),
                ),
                updatedBy: t.Optional(
                  t.Union([
                    t.String({
                      example: '2qDDuGFTWXBLDNnqZfWPDp1A',
                      description:
                        'The unique identifier of the user who last updated the Shared Env Var.',
                    }),
                    t.Null(),
                  ]),
                ),
                value: t.Optional(t.String({ description: 'The value of the Shared Env Var.' })),
              }),
            ),
            oldEnvVar: t.Optional(
              t.Object({
                applyToAllCustomEnvironments: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'whether or not this env varible applies to custom environments',
                  }),
                ),
                comment: t.Optional(
                  t.String({
                    description:
                      'A user provided comment that describes what this Shared Env Var is for.',
                  }),
                ),
                created: t.Optional(
                  t.Date({
                    example: '2021-02-10T13:11:49.180Z',
                    description: 'The date when the Shared Env Var was created.',
                  }),
                ),
                createdAt: t.Optional(
                  t.Number({
                    example: 1609492210000,
                    description: 'Timestamp for when the Shared Env Var was created.',
                  }),
                ),
                createdBy: t.Optional(
                  t.Union([
                    t.String({
                      example: '2qDDuGFTWXBLDNnqZfWPDp1A',
                      description:
                        'The unique identifier of the user who created the Shared Env Var.',
                    }),
                    t.Null(),
                  ]),
                ),
                customEnvironmentIds: t.Optional(
                  t.Array(t.String(), {
                    description:
                      'The custom environment IDs that this Shared Env Var is scoped to.',
                  }),
                ),
                decrypted: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'whether or not this env variable is decrypted',
                  }),
                ),
                deletedAt: t.Optional(
                  t.Number({
                    example: 1609492210000,
                    description: 'Timestamp for when the Shared Env Var was (soft) deleted.',
                  }),
                ),
                deletedBy: t.Optional(
                  t.Union([
                    t.String({
                      example: '2qDDuGFTWXBLDNnqZfWPDp1A',
                      description:
                        'The unique identifier of the user who deleted the Shared Env Var.',
                    }),
                    t.Null(),
                  ]),
                ),
                id: t.Optional(
                  t.String({
                    example: 'env_XCG7t7AIHuO2SBA8667zNUiM',
                    description: 'The unique identifier of the Shared Env Var.',
                  }),
                ),
                key: t.Optional(
                  t.String({
                    example: 'my-api-key',
                    description: 'The name of the Shared Env Var.',
                  }),
                ),
                lastEditedByDisplayName: t.Optional(
                  t.String({ description: 'The last editor full name or username.' }),
                ),
                lastEditedByPrincipal: t.Optional(
                  t.Union([
                    t.Object(
                      {
                        avatar: t.Optional(t.String()),
                        id: t.String(),
                        name: t.Optional(t.Union([t.String(), t.Null()])),
                        type: t.Literal('user'),
                        username: t.String(),
                      },
                      {
                        description:
                          'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                      },
                    ),
                    t.Object(
                      {
                        avatar: t.Optional(t.String()),
                        id: t.String(),
                        name: t.String(),
                        type: t.Literal('app'),
                      },
                      {
                        description:
                          'The principal that last edited this env var, when the editor id resolves to a known user or app. Lets clients render the right avatar instead of assuming every editor is a user.',
                      },
                    ),
                  ]),
                ),
                ownerId: t.Optional(
                  t.Union([
                    t.String({
                      example: 'team_LLHUOMOoDlqOp8wPE4kFo9pE',
                      description:
                        'The unique identifier of the owner (team) the Shared Env Var was created for.',
                    }),
                    t.Null(),
                  ]),
                ),
                projectId: t.Optional(
                  t.Array(t.String(), {
                    example: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE', 'prj_2WjyKQmM8ZnGcJsPWMrasEFg'],
                    description:
                      'The unique identifiers of the projects which the Shared Env Var is linked to.',
                  }),
                ),
                target: t.Optional(
                  t.Array(
                    t.UnionEnum(['development', 'preview', 'production'], {
                      example: 'production',
                      description: 'environments this env variable targets',
                      default: undefined,
                    }),
                    {
                      example: 'production',
                      description: 'environments this env variable targets',
                    },
                  ),
                ),
                type: t.Optional(
                  t.UnionEnum(['encrypted', 'plain', 'sensitive', 'system'], {
                    example: 'encrypted',
                    description: 'The type of this cosmos doc instance, if blank, assume secret.',
                    default: undefined,
                  }),
                ),
                updatedAt: t.Optional(
                  t.Number({
                    example: 1609492210000,
                    description: 'Timestamp for when the Shared Env Var was last updated.',
                  }),
                ),
                updatedBy: t.Optional(
                  t.Union([
                    t.String({
                      example: '2qDDuGFTWXBLDNnqZfWPDp1A',
                      description:
                        'The unique identifier of the user who last updated the Shared Env Var.',
                    }),
                    t.Null(),
                  ]),
                ),
                value: t.Optional(t.String({ description: 'The value of the Shared Env Var.' })),
              }),
            ),
            updateDiff: t.Optional(
              t.Object({
                changedComment: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                changedGitBranch: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                changedValue: t.Union([t.Literal(false), t.Literal(true)], {
                  description:
                    'Indicates a value was submitted, not whether its plaintext changed.',
                }),
                customEnvironmentSlugsById: t.Optional(t.Record(t.String(), t.String())),
                key: t.Optional(t.String()),
                newCustomEnvironmentIds: t.Optional(t.Array(t.String())),
                newKey: t.Optional(t.String()),
                newTarget: t.Optional(
                  t.Array(
                    t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
                  ),
                ),
                newType: t.Optional(t.String()),
                oldCustomEnvironmentIds: t.Optional(t.Array(t.String())),
                oldTarget: t.Optional(
                  t.Array(
                    t.UnionEnum(['development', 'preview', 'production'], { default: undefined }),
                  ),
                ),
                oldType: t.Optional(t.String()),
                id: t.String(),
                newProjects: t.Optional(
                  t.Array(t.Object({ projectId: t.String(), projectName: t.Optional(t.String()) })),
                ),
                oldProjects: t.Optional(
                  t.Array(t.Object({ projectId: t.String(), projectName: t.Optional(t.String()) })),
                ),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            expiresAt: t.Optional(t.Union([t.Number(), t.Null()])),
            projectId: t.String(),
            scope: t.String(),
            source: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String(), scope: t.String(), source: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configVersion: t.Union([t.String(), t.Number()]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { configVersion: t.Union([t.String(), t.Number()]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configChangeCount: t.Optional(t.Number()),
            configChanges: t.Optional(t.Array(t.Object({}))),
            configVersion: t.Union([t.String(), t.Number()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configChangeCount: t.Number(),
            configChanges: t.Array(t.Object({})),
            configVersion: t.Number(),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
            restore: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            ruleGroups: t.Record(
              t.String(),
              t.Object({
                action: t.Optional(
                  t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined }),
                ),
                active: t.Union([t.Literal(false), t.Literal(true)]),
              }),
            ),
            rulesetName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.Optional(t.UnionEnum(['challenge', 'deny', 'log'], { default: undefined })),
            active: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            rulesetName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            consumerProjectId: t.String(),
            consumerProjectName: t.Optional(t.String()),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            newOwnerId: t.String(),
            previousOwnerId: t.String(),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { action: t.UnionEnum(['disable', 'enable'], { default: undefined }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            environment: t.String(),
            expiresIn: t.Number({ description: 'Seconds until the overrides expire.' }),
            flags: t.Array(t.String(), {
              description: 'The keys of the overridden flags, never their values.',
            }),
            projectId: t.String(),
            projectIds: t.Array(t.String(), {
              description: 'The projects that accept the overrides: a whole microfrontends group.',
            }),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { source: t.UnionEnum(['create', 'enable', 'upgrade'], { default: undefined }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { effectiveAt: t.Number() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            actorAccountId: t.Union([
              t.String({ description: 'Stable account id on `provider`.' }),
              t.Null(),
            ]),
            actorLogin: t.Union([
              t.String({
                description: 'Display name only. Logins are mutable; join on `actorAccountId`.',
              }),
              t.Null(),
            ]),
            destinationBranch: t.Union([
              t.String({
                description: 'Branch actually pushed to, or the requested one if blocked.',
              }),
              t.Null(),
            ]),
            destinationRepo: t.String({
              description: '"owner/name", or the raw request value if blocked before it resolved.',
            }),
            failureCode: t.Optional(
              t.String({ description: 'Sanitized code, never a raw error message.' }),
            ),
            failureStage: t.Optional(
              t.UnionEnum(['authorization', 'push', 'unexpected', 'unknown', 'validation'], {
                description: 'Mirrors `PushFailureStage` in `api-git-providers`.',
                default: undefined,
              }),
            ),
            installationId: t.Union([
              t.String({
                description: 'Set only when an App installation token was minted (GitHub only).',
              }),
              t.Null(),
            ]),
            outcome: t.UnionEnum(['failure', 'success'], { default: undefined }),
            provider: t.UnionEnum(['bitbucket', 'cursor-origin', 'github', 'gitlab'], {
              default: undefined,
            }),
            resultCommitSha: t.Union([t.String(), t.Null()]),
            sourceCommitSha: t.Union([t.String(), t.Null()]),
            sourceRepo: t.Union([
              t.String({
                description:
                  'Source repository, "owner/name". Null when the pushed content was generated in-request (push-files-to-repo) rather than copied from a repository.',
              }),
              t.Null(),
            ]),
            usedAppToken: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            fromDeploymentId: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            reason: t.Optional(t.String()),
            toDeploymentId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurationId: t.String(),
            integrationId: t.String(),
            integrationName: t.String(),
            integrationSlug: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurationId: t.String(),
            integrationId: t.String(),
            integrationName: t.Optional(t.String()),
            integrationSlug: t.String(),
            newOwner: t.Union([t.Object({ id: t.String(), username: t.String() }), t.Null()]),
            userId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurationId: t.String(),
            confirmedScopes: t.Array(t.String()),
            integrationId: t.String(),
            integrationName: t.String(),
            integrationSlug: t.String(),
            ownerId: t.String(),
            projectIds: t.Optional(t.Array(t.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            integration: t.Object({
              configurationId: t.String(),
              id: t.String(),
              name: t.String(),
              slug: t.String(),
            }),
            destinationTeamId: t.String(),
            destinationTeamName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            integration: t.Object({
              configurationId: t.String(),
              id: t.String(),
              name: t.String(),
              slug: t.String(),
            }),
            originTeamId: t.String(),
            originTeamName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurations: t.Array(
              t.Object({
                configurationId: t.String(),
                integrationId: t.String(),
                integrationName: t.Optional(t.String()),
                integrationSlug: t.String(),
              }),
            ),
            ownerId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            billingPlanId: t.String(),
            billingPlanName: t.Optional(t.String()),
            configurationId: t.String(),
            integrationId: t.String(),
            integrationName: t.String(),
            integrationSlug: t.String(),
            ownerId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurationId: t.String(),
            integrationId: t.String(),
            integrationName: t.String(),
            integrationSlug: t.String(),
            ownerId: t.String(),
            projectIds: t.Optional(t.Union([t.Array(t.String()), t.Literal('all')])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { integrationId: t.String(), integrationName: t.String(), integrationSlug: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurationId: t.String(),
            databaseName: t.String(),
            errorCode: t.Union([t.String(), t.Null()]),
            failedQueryIndex: t.Union([t.Number(), t.Null()]),
            integrationId: t.String(),
            integrationProductSlug: t.String(),
            integrationSlug: t.String(),
            queries: t.Array(
              t.Object({
                command: t.Union([t.String(), t.Null()]),
                primaryKey: t.Optional(
                  t.Array(t.Object({ column: t.String(), value: t.Union([t.String(), t.Null()]) })),
                ),
                rowCount: t.Optional(t.Number()),
                tables: t.Optional(t.Array(t.String())),
              }),
            ),
            queryCount: t.Number(),
            queryType: t.UnionEnum(['data-edit', 'data-view', 'schema', 'user'], {
              default: undefined,
            }),
            readonly: t.Union([t.Literal(false), t.Literal(true)]),
            resourceId: t.String(),
            rolledBack: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurationId: t.String(),
            errorCode: t.Optional(t.String()),
            integrationId: t.String(),
            integrationProductSlug: t.String(),
            integrationSlug: t.String(),
            resourceId: t.String(),
            commands: t.Array(t.Object({ command: t.String(), errorCode: t.Optional(t.String()) })),
            errorIndex: t.Optional(t.Number()),
            readonly: t.Union([t.Literal(false), t.Literal(true)]),
            requestKind: t.Literal('raw_commands'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurationId: t.String(),
            errorCode: t.Optional(t.String()),
            integrationId: t.String(),
            integrationProductSlug: t.String(),
            integrationSlug: t.String(),
            resourceId: t.String(),
            pattern: t.Optional(t.String()),
            requestKind: t.Literal('list_keys'),
            type: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurationId: t.String(),
            errorCode: t.Optional(t.String()),
            integrationId: t.String(),
            integrationProductSlug: t.String(),
            integrationSlug: t.String(),
            resourceId: t.String(),
            keys: t.Array(t.String()),
            requestKind: t.Literal('get_keys_metadata'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configurationId: t.String(),
            errorCode: t.Optional(t.String()),
            integrationId: t.String(),
            integrationProductSlug: t.String(),
            integrationSlug: t.String(),
            resourceId: t.String(),
            key: t.String(),
            requestKind: t.Literal('get_key_data'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            integrationId: t.String(),
            integrationName: t.String(),
            integrationSlug: t.String(),
            previousSecretExpiresAt: t.Union([t.Number(), t.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            accessTokenRotation: t.Union([t.Literal(false), t.Literal(true)]),
            integrationId: t.String(),
            integrationName: t.String(),
            integrationSlug: t.String(),
            permanentTokensExpireAt: t.Optional(t.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            algorithm: t.String(),
            issuerId: t.String(),
            issuerName: t.String(),
            managedBy: t.Optional(t.String()),
            origin: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { issuerId: t.String(), issuerName: t.String(), managedBy: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { issuerId: t.String(), issuerName: t.String(), keyId: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            clientId: t.Optional(t.String()),
            environments: t.Optional(t.Array(t.String())),
            issuerId: t.String(),
            issuerName: t.String(),
            kind: t.String(),
            projectId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { issuerId: t.String(), issuerName: t.String(), kind: t.String(), policyKey: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { integrationName: t.Optional(t.String()), logDrainUrl: t.Union([t.String(), t.Null()]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { integrationName: t.Optional(t.String()), logDrainUrl: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            login: t.String(),
            provider: t.UnionEnum(
              [
                'apple',
                'bitbucket',
                'chatgpt',
                'claude',
                'github',
                'github-custom-host',
                'github-limited',
                'gitlab',
                'google',
                'saml',
              ],
              { default: undefined },
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            provider: t.UnionEnum(
              [
                'apple',
                'bitbucket',
                'chatgpt',
                'claude',
                'github',
                'github-custom-host',
                'github-limited',
                'gitlab',
                'google',
                'saml',
              ],
              { default: undefined },
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            env: t.Optional(t.String()),
            factors: t.Optional(
              t.Union([
                t.Array(
                  t.Object({
                    legacy: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                    origin: t.UnionEnum(
                      [
                        'apple',
                        'bitbucket',
                        'chatgpt',
                        'claude',
                        'email',
                        'emu-recovery',
                        'github',
                        'gitlab',
                        'google',
                        'invite',
                        'magic-link',
                        'otp',
                        'otp-link',
                        'saml',
                        'webauthn',
                      ],
                      { default: undefined },
                    ),
                    ssoType: t.Optional(t.String()),
                    teamId: t.Optional(t.String()),
                    username: t.Optional(t.String()),
                  }),
                  { minItems: 1, maxItems: 1 },
                ),
                t.Array(
                  t.Union([
                    t.Object({
                      legacy: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                      origin: t.UnionEnum(
                        [
                          'apple',
                          'bitbucket',
                          'chatgpt',
                          'claude',
                          'email',
                          'emu-recovery',
                          'github',
                          'gitlab',
                          'google',
                          'invite',
                          'magic-link',
                          'otp',
                          'otp-link',
                          'saml',
                          'webauthn',
                        ],
                        { default: undefined },
                      ),
                      ssoType: t.Optional(t.String()),
                      teamId: t.Optional(t.String()),
                      username: t.Optional(t.String()),
                    }),
                    t.Object({
                      origin: t.UnionEnum(['recovery-code', 'totp', 'webauthn'], {
                        default: undefined,
                      }),
                    }),
                  ]),
                  { minItems: 2, maxItems: 2 },
                ),
              ]),
            ),
            geolocation: t.Optional(
              t.Union([
                t.Object({
                  city: t.Optional(t.Object({ names: t.Object({ en: t.String() }) })),
                  country: t.Object({ names: t.Object({ en: t.String() }) }),
                  most_specific_subdivision: t.Optional(
                    t.Object({ names: t.Object({ en: t.String() }) }),
                  ),
                  regionName: t.Optional(t.String()),
                }),
                t.Null(),
              ]),
            ),
            loginSessionId: t.Optional(
              t.String({
                description:
                  'Browser login correlation ID. This is not an authentication credential.',
              }),
            ),
            os: t.Optional(t.String()),
            ssoType: t.Optional(t.String()),
            userAgent: t.Optional(t.String()),
            username: t.Optional(t.String()),
            viaApple: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaBitbucket: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaGithub: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaGitlab: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaGoogle: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaOTP: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaPasskey: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaSamlSso: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String(), projectName: t.String(), toDeploymentId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { invoiceCollection: t.Union([t.Literal(false), t.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            periods: t.Array(
              t.Object({
                endDate: t.String(),
                percent: t.String(),
                periodNumber: t.Number(),
                startDate: t.String(),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            allowedIntegrationCount: t.Optional(t.Number()),
            allowedIntegrationIds: t.Optional(t.Array(t.String())),
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            resourceOnlyIntegrationCount: t.Optional(t.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { id: t.String(), name: t.String(), slug: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enablePolyrepoBranchRouting: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            fallbackEnvironment: t.Optional(t.String()),
            id: t.String(),
            name: t.Optional(t.String()),
            prev: t.Object({
              enablePolyrepoBranchRouting: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              fallbackEnvironment: t.String(),
              name: t.String(),
              slug: t.String(),
            }),
            slug: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            group: t.Object({ id: t.String(), name: t.String(), slug: t.String() }),
            project: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            group: t.Object({ id: t.String(), name: t.String(), slug: t.String() }),
            prev: t.Object({
              project: t.Object({
                microfrontends: t.Optional(
                  t.Union([
                    t.Object({
                      defaultRoute: t.Optional(
                        t.String({
                          description:
                            'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                        }),
                      ),
                      enabled: t.Literal(true, {
                        description: 'Whether microfrontends are enabled for this project.',
                      }),
                      freeProjectForLegacyLimits: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          description:
                            'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                        }),
                      ),
                      groupIds: t.Array(t.String(), {
                        minItems: 1,
                        description:
                          'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                      }),
                      isDefaultApp: t.Literal(true),
                      updatedAt: t.Number({
                        description:
                          'Timestamp when the microfrontends settings were last updated.',
                      }),
                    }),
                    t.Object({
                      defaultRoute: t.Optional(
                        t.String({
                          description:
                            'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                        }),
                      ),
                      doNotInheritDefaultAppManagedRules: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          description:
                            "Whether requests routed to this microfrontend skip the default app's managed rulesets (OWASP Core Ruleset, Bot Protection, AI Bots), so only this project's own managed rulesets apply to its routes. The default app's custom firewall rules apply either way.",
                        }),
                      ),
                      doNotRouteWithMicrofrontendsRouting: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          description:
                            'Whether to add microfrontends routing to aliases. This means domains in this project will route as a microfrontend.',
                        }),
                      ),
                      enabled: t.Literal(true, {
                        description: 'Whether microfrontends are enabled for this project.',
                      }),
                      freeProjectForLegacyLimits: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          description:
                            'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                        }),
                      ),
                      groupIds: t.Array(t.String(), {
                        minItems: 1,
                        description:
                          'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                      }),
                      isDefaultApp: t.Optional(t.Literal(false)),
                      routeObservabilityToThisProject: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)], {
                          description:
                            'Whether observability data should be routed to this microfrontend project or a root project.',
                        }),
                      ),
                      updatedAt: t.Number({
                        description:
                          'Timestamp when the microfrontends settings were last updated.',
                      }),
                    }),
                    t.Object({
                      enabled: t.Literal(false),
                      freeProjectForLegacyLimits: t.Optional(
                        t.Union([t.Literal(false), t.Literal(true)]),
                      ),
                      groupIds: t.Array(t.Unknown(), { minItems: 0, maxItems: 0 }),
                      updatedAt: t.Number(),
                    }),
                  ]),
                ),
              }),
            }),
            project: t.Object({
              id: t.String(),
              microfrontends: t.Optional(
                t.Union([
                  t.Object({
                    defaultRoute: t.Optional(
                      t.String({
                        description:
                          'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                      }),
                    ),
                    enabled: t.Literal(true, {
                      description: 'Whether microfrontends are enabled for this project.',
                    }),
                    freeProjectForLegacyLimits: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        description:
                          'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                      }),
                    ),
                    groupIds: t.Array(t.String(), {
                      minItems: 1,
                      description:
                        'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                    }),
                    isDefaultApp: t.Literal(true),
                    updatedAt: t.Number({
                      description: 'Timestamp when the microfrontends settings were last updated.',
                    }),
                  }),
                  t.Object({
                    defaultRoute: t.Optional(
                      t.String({
                        description:
                          'A path that is used to take screenshots and as the default path in preview links when a domain for this microfrontend is shown in the UI. Includes the leading slash, e.g. `/docs`',
                      }),
                    ),
                    doNotInheritDefaultAppManagedRules: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        description:
                          "Whether requests routed to this microfrontend skip the default app's managed rulesets (OWASP Core Ruleset, Bot Protection, AI Bots), so only this project's own managed rulesets apply to its routes. The default app's custom firewall rules apply either way.",
                      }),
                    ),
                    doNotRouteWithMicrofrontendsRouting: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        description:
                          'Whether to add microfrontends routing to aliases. This means domains in this project will route as a microfrontend.',
                      }),
                    ),
                    enabled: t.Literal(true, {
                      description: 'Whether microfrontends are enabled for this project.',
                    }),
                    freeProjectForLegacyLimits: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        description:
                          'Whether the project was part of the legacy limits for hobby and pro-trial before billing was added. This field is only set when the team is upgraded to a paid plan and we are backfilling the subscription status. We cap the subscription to 2 projects and set this field for the 3rd project. When this field is set, the project is not charged for and we do not call any billing APIs for this project.',
                      }),
                    ),
                    groupIds: t.Array(t.String(), {
                      minItems: 1,
                      description:
                        'The group IDs of microfrontends that this project belongs to. Each microfrontend project must belong to a microfrontends group that is the set of microfrontends that are used together.',
                    }),
                    isDefaultApp: t.Optional(t.Literal(false)),
                    routeObservabilityToThisProject: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)], {
                        description:
                          'Whether observability data should be routed to this microfrontend project or a root project.',
                      }),
                    ),
                    updatedAt: t.Number({
                      description: 'Timestamp when the microfrontends settings were last updated.',
                    }),
                  }),
                  t.Object({
                    enabled: t.Literal(false),
                    freeProjectForLegacyLimits: t.Optional(
                      t.Union([t.Literal(false), t.Literal(true)]),
                    ),
                    groupIds: t.Array(t.Unknown(), { minItems: 0, maxItems: 0 }),
                    updatedAt: t.Number(),
                  }),
                ]),
              ),
              name: t.String(),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { alertId: t.String(), alertName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            reason: t.String(),
            actorId: t.String({ description: 'Okta user id.' }),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.Optional(t.String()), projectName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { organizationId: t.String(), userId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { organizationId: t.String(), organizationSlug: t.String(), targetUser: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { organizationId: t.String(), organizationSlug: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { avatar: t.Union([t.String(), t.Null()]), organizationId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            name: t.String(),
            organizationId: t.String(),
            rootTeamId: t.String(),
            slug: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { domain: t.String(), organizationId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { directoryId: t.String(), organizationId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            directoryGroupId: t.String(),
            directoryId: t.String(),
            groupName: t.String(),
            next: t.Object({
              organizationPermissions: t.Array(t.Literal('OrgAdmin')),
              teamRoles: t.Array(
                t.UnionEnum(
                  [
                    'BILLING',
                    'CONTRIBUTOR',
                    'DEVELOPER',
                    'MEMBER',
                    'OWNER',
                    'SECURITY',
                    'VIEWER',
                    'VIEWER_FOR_PLUS',
                  ],
                  { default: undefined },
                ),
              ),
              teams: t.Record(
                t.String(),
                t.Object({
                  teamRoles: t.Array(
                    t.UnionEnum(
                      [
                        'BILLING',
                        'CONTRIBUTOR',
                        'DEVELOPER',
                        'MEMBER',
                        'OWNER',
                        'SECURITY',
                        'VIEWER',
                        'VIEWER_FOR_PLUS',
                      ],
                      { default: undefined },
                    ),
                  ),
                }),
              ),
            }),
            organizationId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { directoryGroupId: t.String(), directoryId: t.String(), organizationId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            copiedDomains: t.Array(t.String()),
            enabledOrganizationEmu: t.Union([t.Literal(false), t.Literal(true)]),
            enabledTeamIds: t.Array(t.String()),
            organizationId: t.String(),
            teamId: t.String(),
            teamSlug: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            enforcedTeamIds: t.Array(t.String()),
            organizationId: t.String(),
            previousEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            trigger: t.UnionEnum(
              [
                'directory_sync_updated',
                'domain_deleted',
                'domain_verified',
                'organization_deleted',
                'saml_updated',
                'team_attached',
                'team_participation_updated',
                'team_removed',
                'toggle',
              ],
              { default: undefined },
            ),
            unenforcedTeamIds: t.Array(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            organizationId: t.String(),
            teamId: t.String(),
            teamSlug: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { name: t.String(), organizationId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { organizationId: t.String(), slug: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            billingPlan: t.UnionEnum(['enterprise', 'platform'], { default: undefined }),
            organizationId: t.String(),
            teamId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              dsyncMode: t.UnionEnum(['organization', 'team'], { default: undefined }),
            }),
            organizationId: t.String(),
            previous: t.Object({
              dsyncMode: t.UnionEnum(['organization', 'team'], { default: undefined }),
            }),
            teamId: t.String(),
            teamName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            connectionType: t.String(),
            enforced: t.Union([t.Literal(false), t.Literal(true)]),
            organizationId: t.String(),
            organizationSlug: t.String(),
            sourceTeamId: t.String(),
            sourceTeamName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { connectionType: t.String(), organizationId: t.String(), organizationSlug: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enforced: t.Union([t.Literal(false), t.Literal(true)]),
            organizationId: t.String(),
            organizationSlug: t.String(),
            previousEnforced: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            organizationId: t.String(),
            organizationSlug: t.String(),
            previousEnabled: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            mode: t.UnionEnum(['organization', 'team'], { default: undefined }),
            organizationId: t.String(),
            previousMode: t.UnionEnum(['organization', 'team'], { default: undefined }),
            teamId: t.String(),
            teamName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            blockReason: t.Optional(t.String()),
            cause: t.String(),
            ownerId: t.String(),
            siftRoute: t.Optional(t.Object({ name: t.String() })),
            source: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            cause: t.String(),
            ownerId: t.String(),
            reason: t.Optional(t.Union([t.String(), t.Null()])),
            source: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            blockReason: t.Optional(t.String()),
            cause: t.String(),
            ownerId: t.String(),
            source: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { cause: t.String(), ownerId: t.String(), source: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              allowUnsafeScriptSrcKeywords: t.Union([t.Literal(false), t.Literal(true)]),
              computedConnectSrc: t.Optional(t.String()),
              computedConnectSrcPreview: t.Optional(t.String()),
              computedScriptSrc: t.Optional(t.String()),
              computedScriptSrcPreview: t.Optional(t.String()),
              connectSrcNotificationsEnabled: t.Optional(
                t.Union([t.Literal(false), t.Literal(true)]),
              ),
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              enforcementScope: t.Optional(t.UnionEnum(['all', 'preview'], { default: undefined })),
              enforcePercentage: t.Number(),
              mode: t.String(),
              newResourceBlockingPolicy: t.UnionEnum(['allow', 'block'], { default: undefined }),
              omitScriptNonce: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            }),
            previous: t.Union([
              t.Object({
                allowUnsafeScriptSrcKeywords: t.Union([t.Literal(false), t.Literal(true)]),
                computedConnectSrc: t.Optional(t.String()),
                computedConnectSrcPreview: t.Optional(t.String()),
                computedScriptSrc: t.Optional(t.String()),
                computedScriptSrcPreview: t.Optional(t.String()),
                connectSrcNotificationsEnabled: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)]),
                ),
                enabled: t.Union([t.Literal(false), t.Literal(true)]),
                enforcementScope: t.Optional(
                  t.UnionEnum(['all', 'preview'], { default: undefined }),
                ),
                enforcePercentage: t.Number(),
                mode: t.String(),
                newResourceBlockingPolicy: t.UnionEnum(['allow', 'block'], { default: undefined }),
                omitScriptNonce: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
              }),
              t.Null(),
            ]),
            projectId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            headerName: t.String(),
            justification: t.String(),
            previousStatus: t.String(),
            projectId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            headerName: t.String(),
            justification: t.Union([t.String(), t.Null()]),
            previousStatus: t.String(),
            projectId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            connectSrcCount: t.Number(),
            connectSrcNormalizationRulesCleared: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)]),
            ),
            connectSrcOriginCount: t.Number(),
            connectSrcUserNormalizationRuleCount: t.Optional(t.Number()),
            deletedCount: t.Number(),
            headerCount: t.Number(),
            projectId: t.String(),
            projectName: t.String(),
            scriptCount: t.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            approvalScope: t.Optional(t.UnionEnum(['all', 'preview'], { default: undefined })),
            justification: t.String(),
            kind: t.Optional(t.UnionEnum(['connectSrc', 'script'], { default: undefined })),
            previousStatus: t.String(),
            projectId: t.String(),
            url: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String(), resourceUrl: t.String(), type: t.Literal('script') },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { headerName: t.String(), projectId: t.String(), type: t.Literal('header') },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String(), resourceUrl: t.String(), type: t.Literal('connectSrc') },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            headerName: t.Optional(t.String()),
            justification: t.Union([t.String(), t.Null()]),
            kind: t.Optional(t.UnionEnum(['connectSrc', 'script'], { default: undefined })),
            previousStatus: t.String(),
            projectId: t.String(),
            url: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            justification: t.String(),
            pattern: t.String(),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { newName: t.String(), oldName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            connectorId: t.String(),
            connectorService: t.String(),
            connectorType: t.String(),
            emailVerified: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            environment: t.String(),
            externalIssuer: t.String(),
            externalSubject: t.String(),
            host: t.String(),
            installationId: t.Optional(t.String()),
            projectId: t.String(),
            sessionId: t.String(),
            tenantId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              passport: t.Optional(
                t.Union([
                  t.Object({
                    connectorId: t.String(),
                    deploymentType: t.UnionEnum(
                      [
                        'all',
                        'all_except_custom_domains',
                        'preview',
                        'prod_deployment_urls_and_all_previews',
                      ],
                      { default: undefined },
                    ),
                  }),
                  t.Null(),
                ]),
              ),
            }),
            previous: t.Object({
              passport: t.Optional(
                t.Union([
                  t.Object({
                    connectorId: t.String(),
                    deploymentType: t.UnionEnum(
                      [
                        'all',
                        'all_except_custom_domains',
                        'preview',
                        'prod_deployment_urls_and_all_previews',
                      ],
                      { default: undefined },
                    ),
                  }),
                  t.Null(),
                ]),
              ),
            }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              passport: t.Optional(
                t.Union([
                  t.Object({
                    connectorId: t.String(),
                    deploymentType: t.UnionEnum(
                      [
                        'all',
                        'all_except_custom_domains',
                        'preview',
                        'prod_deployment_urls_and_all_previews',
                      ],
                      { default: undefined },
                    ),
                  }),
                  t.Null(),
                ]),
              ),
            }),
            previous: t.Object({
              passport: t.Optional(
                t.Union([
                  t.Object({
                    connectorId: t.String(),
                    deploymentType: t.UnionEnum(
                      [
                        'all',
                        'all_except_custom_domains',
                        'preview',
                        'prod_deployment_urls_and_all_previews',
                      ],
                      { default: undefined },
                    ),
                  }),
                  t.Null(),
                ]),
              ),
            }),
            scope: t.Optional(t.Literal('organization')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { perimeter: t.Object({ id: t.String(), name: t.String(), version: t.Number() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            perimeter: t.Object({ id: t.String(), name: t.String(), version: t.Number() }),
            sourceVersion: t.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Array(
              t.Object({
                enableBuilds: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Explicit opt-in; missing values are false.',
                  }),
                ),
                enableFunctions: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Explicit opt-in; missing values are false. Authorization does not enable a workload.',
                  }),
                ),
                envId: t.Union([
                  t.String(),
                  t.UnionEnum(['preview', 'production'], { default: undefined }),
                ]),
                perimeterId: t.String(),
              }),
            ),
            previous: t.Array(
              t.Object({
                enableBuilds: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Explicit opt-in; missing values are false.',
                  }),
                ),
                enableFunctions: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description:
                      'Explicit opt-in; missing values are false. Authorization does not enable a workload.',
                  }),
                ),
                envId: t.Union([
                  t.String(),
                  t.UnionEnum(['preview', 'production'], { default: undefined }),
                ]),
                perimeterId: t.String(),
              }),
            ),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            automated: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'Whether the plan change was system-initiated rather than human-initiated.',
              }),
            ),
            isDowngrade: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            isReactivate: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            isTrialUpgrade: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            plan: t.String(),
            prevPlan: t.Optional(t.String()),
            priorPlan: t.Optional(t.String()),
            reason: t.Optional(
              t.String({
                description:
                  'Why the plan changed. For downgrades, this is a {@link DowngradeReason} from `@api/pubsub-types` (e.g. `user_downgrade`, `trial_expired`).',
              }),
            ),
            removedMemberCount: t.Optional(t.Number()),
            removedUsers: t.Optional(
              t.Record(
                t.String(),
                t.Object({
                  confirmed: t.Union([t.Literal(false), t.Literal(true)]),
                  confirmedAt: t.Optional(t.Number()),
                  joinedFrom: t.Optional(
                    t.Object({
                      commitId: t.Optional(t.String()),
                      dsyncConnectedAt: t.Optional(t.Number()),
                      dsyncUserId: t.Optional(t.String()),
                      gitUserId: t.Optional(t.Union([t.String(), t.Number()])),
                      gitUserLogin: t.Optional(t.String()),
                      idpUserId: t.Optional(t.String()),
                      origin: t.UnionEnum(
                        [
                          'account-update',
                          'bitbucket',
                          'dsync',
                          'feedback',
                          'github',
                          'gitlab',
                          'import',
                          'link',
                          'mail',
                          'nsnb-auto-approve',
                          'nsnb-hobby-upgrade',
                          'nsnb-invite',
                          'nsnb-redeploy',
                          'nsnb-redeploy-attribution-card',
                          'nsnb-request-access',
                          'nsnb-viewer-upgrade',
                          'org-admin-sync',
                          'organization-teams',
                          'saml',
                          'teams',
                        ],
                        { default: undefined },
                      ),
                      repoId: t.Optional(t.String()),
                      repoPath: t.Optional(t.String()),
                      ssoConnectedAt: t.Optional(t.Number()),
                      ssoIdFingerprint: t.Optional(
                        t.String({
                          description:
                            'How `ssoUserId` and `idpUserId` were made; absent when unknown.',
                        }),
                      ),
                      ssoUserId: t.Optional(t.String()),
                    }),
                  ),
                  role: t.UnionEnum(
                    [
                      'BILLING',
                      'CONTRIBUTOR',
                      'DEVELOPER',
                      'MEMBER',
                      'OWNER',
                      'SECURITY',
                      'VIEWER',
                      'VIEWER_FOR_PLUS',
                    ],
                    { default: undefined },
                  ),
                }),
              ),
            ),
            timestamp: t.Optional(t.Number()),
            userAgent: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            automated: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'Whether the plan change was system-initiated rather than human-initiated.',
              }),
            ),
            isDowngrade: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            isReactivate: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            isTrialUpgrade: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            plan: t.String(),
            prevPlan: t.Optional(t.String()),
            priorPlan: t.Optional(t.String()),
            reason: t.Optional(
              t.String({
                description:
                  'Why the plan changed. For downgrades, this is a {@link DowngradeReason} from `@api/pubsub-types` (e.g. `user_downgrade`, `trial_expired`).',
              }),
            ),
            removedMemberCount: t.Optional(t.Number()),
            removedUsers: t.Optional(
              t.Record(
                t.String(),
                t.Object({
                  confirmed: t.Union([t.Literal(false), t.Literal(true)]),
                  confirmedAt: t.Optional(t.Number()),
                  joinedFrom: t.Optional(
                    t.Object({
                      commitId: t.Optional(t.String()),
                      dsyncConnectedAt: t.Optional(t.Number()),
                      dsyncUserId: t.Optional(t.String()),
                      gitUserId: t.Optional(t.Union([t.String(), t.Number()])),
                      gitUserLogin: t.Optional(t.String()),
                      idpUserId: t.Optional(t.String()),
                      origin: t.UnionEnum(
                        [
                          'account-update',
                          'bitbucket',
                          'dsync',
                          'feedback',
                          'github',
                          'gitlab',
                          'import',
                          'link',
                          'mail',
                          'nsnb-auto-approve',
                          'nsnb-hobby-upgrade',
                          'nsnb-invite',
                          'nsnb-redeploy',
                          'nsnb-redeploy-attribution-card',
                          'nsnb-request-access',
                          'nsnb-viewer-upgrade',
                          'org-admin-sync',
                          'organization-teams',
                          'saml',
                          'teams',
                        ],
                        { default: undefined },
                      ),
                      repoId: t.Optional(t.String()),
                      repoPath: t.Optional(t.String()),
                      ssoConnectedAt: t.Optional(t.Number()),
                      ssoIdFingerprint: t.Optional(
                        t.String({
                          description:
                            'How `ssoUserId` and `idpUserId` were made; absent when unknown.',
                        }),
                      ),
                      ssoUserId: t.Optional(t.String()),
                    }),
                  ),
                  role: t.UnionEnum(
                    [
                      'BILLING',
                      'CONTRIBUTOR',
                      'DEVELOPER',
                      'MEMBER',
                      'OWNER',
                      'SECURITY',
                      'VIEWER',
                      'VIEWER_FOR_PLUS',
                    ],
                    { default: undefined },
                  ),
                }),
              ),
            ),
            timestamp: t.Optional(t.Number()),
            userAgent: t.Optional(t.String()),
            actorId: t.String({ description: 'Okta user id.' }),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            currency: t.Optional(t.String()),
            enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            price: t.Optional(t.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            previewDeploymentSuffix: t.Optional(t.Union([t.String(), t.Null()])),
            previousPreviewDeploymentSuffix: t.Optional(t.Union([t.String(), t.Null()])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            previousTeamSuffix: t.Union([t.String(), t.Null()]),
            projectCount: t.Number(),
            reason: t.String(),
            actorId: t.String({ description: 'Okta user id.' }),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            endpoint: t.Object({
              awsServiceName: t.String(),
              configurationId: t.String(),
              id: t.String(),
              name: t.String(),
              privateDnsNames: t.Optional(t.Array(t.String())),
              vercelRegion: t.String(),
            }),
            networkName: t.Optional(t.String()),
            scope: t.Literal('network'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            endpoint: t.Object({
              awsServiceName: t.String(),
              id: t.String(),
              name: t.String(),
              privateDnsNames: t.Optional(t.Array(t.String())),
              projectId: t.String(),
              vercelRegion: t.String(),
            }),
            projectName: t.Optional(t.String()),
            scope: t.Optional(t.Literal('project')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            privateLinkEndpoint: t.Object({ id: t.String(), name: t.String() }),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
            scope: t.Optional(t.Literal('project')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            current: t.Object({
              awsServiceName: t.String(),
              configurationId: t.String(),
              id: t.String(),
              name: t.String(),
              privateDnsNames: t.Optional(t.Array(t.String())),
              vercelRegion: t.String(),
            }),
            networkName: t.Optional(t.String()),
            prev: t.Object({
              awsServiceName: t.String(),
              configurationId: t.String(),
              id: t.String(),
              name: t.String(),
              privateDnsNames: t.Optional(t.Array(t.String())),
              vercelRegion: t.String(),
            }),
            scope: t.Literal('network'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            current: t.Object({
              awsServiceName: t.String(),
              id: t.String(),
              name: t.String(),
              privateDnsNames: t.Optional(t.Array(t.String())),
              projectId: t.String(),
              vercelRegion: t.String(),
            }),
            prev: t.Object({
              awsServiceName: t.String(),
              id: t.String(),
              name: t.String(),
              privateDnsNames: t.Optional(t.Array(t.String())),
              projectId: t.String(),
              vercelRegion: t.String(),
            }),
            projectName: t.Optional(t.String()),
            scope: t.Optional(t.Literal('project')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            previousEndpoint: t.Object({
              environmentIds: t.Optional(t.Array(t.String())),
              name: t.String(),
              privateDnsNames: t.Optional(t.Array(t.String())),
            }),
            privateLinkEndpoint: t.Object({
              id: t.String(),
              environmentIds: t.Optional(t.Array(t.String())),
              name: t.String(),
              privateDnsNames: t.Optional(t.Array(t.String())),
            }),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
            scope: t.Optional(t.Literal('project')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { branch: t.String(), projectId: t.Optional(t.String()), projectName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            directoryListing: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            prevProjectAnalytics: t.Union([
              t.Object({
                canceledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                disabledAt: t.Number(),
                enabledAt: t.Number(),
                id: t.String(),
                paidAt: t.Optional(t.Number()),
                sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
                spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
              }),
              t.Null(),
            ]),
            projectAnalytics: t.Union([
              t.Object({
                canceledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                disabledAt: t.Number(),
                enabledAt: t.Number(),
                id: t.String(),
                paidAt: t.Optional(t.Number()),
                sampleRatePercent: t.Optional(t.Union([t.Number(), t.Null()])),
                spendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
              }),
              t.Null(),
            ]),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            prevProjectAnalytics: t.Optional(t.Union([t.Object({}), t.Null()])),
            projectAnalytics: t.Optional(t.Object({})),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(['disabled', 'enabled', 'regenerated', 'updated'], {
              default: undefined,
            }),
            isEnvVar: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            note: t.Optional(t.String()),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            avatar: t.Optional(t.Union([t.String(), t.Null()])),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            avatarDarkMode: t.Optional(t.Union([t.String(), t.Null()])),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enableAffectedProjectsDeployments: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enableExternalRewriteCaching: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({}),
            previous: t.Object({}),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            productionDeploymentsFastLane: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            sourceFilesOutsideRootDirectory: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deploymentId: t.Optional(
              t.String({
                description: 'Deployment whose outcome caused a system-initiated elastic resize.',
              }),
            ),
            isSystemInitiated: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            nextBuildMachineSelection: t.String(),
            nextBuildMachineType: t.String(),
            previousBuildMachineSelection: t.String(),
            previousBuildMachineType: t.Optional(t.String()),
            projectId: t.Optional(t.String()),
            projectName: t.String(),
            reason: t.Optional(
              t.String({
                description:
                  'For system-initiated (elastic) changes, why the build machine was upgraded/downgraded. Stored as the raw reason code (see `ElasticChangeReason` in `@api/build-machines-types`) and rendered as a human-readable clause in the activity/audit log.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            widget: t.Union([
              t.Union([
                t.Literal('alert'),
                t.Literal('analytics-online'),
                t.Literal('analytics-page-views'),
                t.Literal('analytics-visitors'),
                t.Literal('firewall-allowed'),
                t.Literal('firewall-denied'),
                t.Literal('observability-alert'),
                t.Literal('observability-edge-requests'),
                t.Literal('observability-error-rate'),
                t.Literal('observability-function-invocations'),
                t.Literal('online'),
                t.Literal('res'),
                t.Literal('shortcut'),
                t.Literal('speed-insights-cls'),
                t.Literal('speed-insights-lcp'),
                t.Literal('speed-insights-res'),
                t.Null(),
              ]),
              t.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            certId: t.Optional(t.String()),
            origin: t.Optional(t.String()),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
            target: t.Optional(t.Array(t.String())),
            updated: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            project: t.Object({
              id: t.String(),
              name: t.Optional(t.String()),
              newConnectConfigurations: t.Union([
                t.Array(
                  t.Object({
                    aws: t.Optional(
                      t.Object({
                        securityGroupId: t.Optional(t.String()),
                        subnetIds: t.Array(t.String()),
                      }),
                    ),
                    buildsEnabled: t.Union([t.Literal(false), t.Literal(true)]),
                    connectConfigurationId: t.String(),
                    createdAt: t.Number(),
                    dc: t.Optional(t.String()),
                    envId: t.Union([
                      t.String(),
                      t.UnionEnum(['preview', 'production'], { default: undefined }),
                    ]),
                    passive: t.Union([t.Literal(false), t.Literal(true)]),
                    updatedAt: t.Number(),
                  }),
                ),
                t.Null(),
              ]),
              oldConnectConfigurations: t.Union([
                t.Array(
                  t.Object({
                    aws: t.Optional(
                      t.Object({
                        securityGroupId: t.Optional(t.String()),
                        subnetIds: t.Array(t.String()),
                      }),
                    ),
                    buildsEnabled: t.Union([t.Literal(false), t.Literal(true)]),
                    connectConfigurationId: t.String(),
                    createdAt: t.Number(),
                    dc: t.Optional(t.String()),
                    envId: t.Union([
                      t.String(),
                      t.UnionEnum(['preview', 'production'], { default: undefined }),
                    ]),
                    passive: t.Union([t.Literal(false), t.Literal(true)]),
                    updatedAt: t.Number(),
                  }),
                ),
                t.Null(),
              ]),
            }),
            team: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String(), projectName: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(['disabled', 'enabled'], { default: undefined }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { name: t.String(), ownerId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            buildQueueConfiguration: t.Optional(
              t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                default: undefined,
              }),
            ),
            elasticConcurrencyEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            oldBuildQueueConfiguration: t.Optional(
              t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                default: undefined,
              }),
            ),
            oldElasticConcurrencyEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            autoAssignCustomDomains: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            previewDeploymentsEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            customEnvironmentId: t.String(),
            customEnvironmentSlug: t.String(),
            next: t.Object({
              branchMatcher: t.Optional(
                t.Object({
                  pattern: t.String({ description: 'The pattern to match against branch names' }),
                  type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                    description: 'The type of matching to perform',
                    default: undefined,
                  }),
                }),
              ),
            }),
            previous: t.Object({
              branchMatcher: t.Optional(
                t.Object({
                  pattern: t.String({ description: 'The pattern to match against branch names' }),
                  type: t.UnionEnum(['endsWith', 'equals', 'startsWith'], {
                    description: 'The type of matching to perform',
                    default: undefined,
                  }),
                }),
              ),
            }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            customEnvironmentId: t.String(),
            customEnvironmentSlug: t.String(),
            enableSchedulesByDefault: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            customEnvironmentId: t.String(),
            customEnvironmentSlug: t.String(),
            enableSchedulesByDefault: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            customEnvironmentId: t.String(),
            customEnvironmentSlug: t.String(),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enableFunctionsBeta: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({ functionDefaultTimeout: t.Number() }),
            previous: t.Object({ functionDefaultTimeout: t.Union([t.Number(), t.Null()]) }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({ functionDefaultMemoryType: t.String() }),
            previous: t.Object({ functionDefaultMemoryType: t.Union([t.String(), t.Null()]) }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({ functionDefaultRegions: t.Array(t.String()) }),
            previous: t.Object({
              functionDefaultRegions: t.Union([t.Array(t.String()), t.Null()]),
            }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              functionZeroConfigFailover: t.Union([t.Literal(false), t.Literal(true)]),
            }),
            previous: t.Object({
              functionZeroConfigFailover: t.Union([
                t.Union([t.Literal(false), t.Literal(true), t.Null()]),
                t.Null(),
              ]),
            }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            previewDeploymentSuffix: t.Union([t.String(), t.Null()]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { newProjectName: t.String(), projectId: t.String(), projectName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              gitProvider: t.UnionEnum(
                [
                  'bitbucket',
                  'cursor-origin',
                  'github',
                  'github-custom-host',
                  'github-limited',
                  'gitlab',
                  'v0',
                  'vercel',
                ],
                { default: undefined },
              ),
              gitRepoId: t.String(),
              gitRepositoryName: t.String(),
            }),
            previous: t.Optional(
              t.Object({
                gitProvider: t.UnionEnum(
                  [
                    'bitbucket',
                    'cursor-origin',
                    'github',
                    'github-custom-host',
                    'github-limited',
                    'gitlab',
                    'v0',
                    'vercel',
                  ],
                  { default: undefined },
                ),
                gitRepoId: t.String(),
                gitRepositoryName: t.String(),
              }),
            ),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            gitProvider: t.UnionEnum(
              [
                'bitbucket',
                'cursor-origin',
                'github',
                'github-custom-host',
                'github-limited',
                'gitlab',
                'v0',
                'vercel',
              ],
              { default: undefined },
            ),
            gitRepoId: t.String(),
            gitRepositoryName: t.String(),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            onPullRequest: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            onCommit: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            disableRepositoryDispatchEvents: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            createDeployments: t.UnionEnum(['disabled', 'enabled'], { default: undefined }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            requireVerifiedCommits: t.Union([
              t.Union([t.Literal(false), t.Literal(true), t.Null()]),
              t.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { requireVerifiedCommits: t.Union([t.Literal(false), t.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { disableRepositoryDispatchEvents: t.Union([t.Literal(false), t.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            gitCommitStatus: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            gitLFS: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            consolidatedGitCommitStatus: t.Union([
              t.Object({
                enabled: t.Union([t.Literal(false), t.Literal(true)]),
                propagateFailures: t.Union([t.Literal(false), t.Literal(true)]),
              }),
              t.Null(),
            ]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({ commandForIgnoringBuildStep: t.Optional(t.String()) }),
            previous: t.Object({ commandForIgnoringBuildStep: t.Optional(t.String()) }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configuredBy: t.Optional(t.String()),
            domain: t.String(),
            gitBranch: t.Union([t.String(), t.Null()]),
            projectId: t.String(),
            projectName: t.String(),
            redirect: t.Union([t.String(), t.Null()]),
            redirectStatusCode: t.Union([t.Number(), t.Null()]),
            target: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            domain: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            redirect: t.Optional(t.Union([t.String(), t.Null()])),
            redirectStatusCode: t.Optional(t.Union([t.Number(), t.Null()])),
            target: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            domain: t.String(),
            newProjectId: t.String(),
            newProjectName: t.String(),
            oldProjectId: t.String(),
            oldProjectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            domain: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            redirect: t.Optional(t.Union([t.String(), t.Null()])),
            redirectStatusCode: t.Optional(t.Union([t.Number(), t.Null()])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            directoryType: t.Optional(t.String()),
            projects: t.Array(
              t.Object({
                membershipCreatedAt: t.Number(),
                projectId: t.String(),
                role: t.UnionEnum(
                  ['ADMIN', 'PROJECT_DEVELOPER', 'PROJECT_GUEST', 'PROJECT_VIEWER'],
                  { default: undefined },
                ),
              }),
            ),
            teamMembership: t.Optional(
              t.Object({ uid: t.String(), username: t.Optional(t.String()) }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configuredBy: t.Optional(t.Union([t.String(), t.Null()])),
            domain: t.String(),
            prevConfiguredBy: t.Optional(t.Union([t.String(), t.Null()])),
            projectId: t.String(),
            projectName: t.String(),
            target: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            project: t.Object({ id: t.Optional(t.String()), name: t.String() }),
            projectMembership: t.Union([
              t.Object({
                createdAt: t.Number(),
                role: t.UnionEnum(
                  ['ADMIN', 'PROJECT_DEVELOPER', 'PROJECT_GUEST', 'PROJECT_VIEWER'],
                  { default: undefined },
                ),
                uid: t.String(),
                username: t.Optional(t.String()),
              }),
              t.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            project: t.Object({
              id: t.Optional(t.String()),
              invitedUserId: t.Optional(t.String()),
              invitedUserName: t.String(),
              name: t.String(),
              role: t.UnionEnum(['ADMIN', 'PROJECT_DEVELOPER', 'PROJECT_GUEST', 'PROJECT_VIEWER'], {
                default: undefined,
              }),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            project: t.Object({ id: t.Optional(t.String()), name: t.String() }),
            removedMembership: t.Object({
              createdAt: t.Number(),
              role: t.UnionEnum(['ADMIN', 'PROJECT_DEVELOPER', 'PROJECT_GUEST', 'PROJECT_VIEWER'], {
                default: undefined,
              }),
              uid: t.String(),
              username: t.Optional(t.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            project: t.Object({ id: t.String(), name: t.String() }),
            projectMembership: t.Object({
              createdAt: t.Optional(t.Number()),
              role: t.Optional(
                t.UnionEnum(['ADMIN', 'PROJECT_DEVELOPER', 'PROJECT_GUEST', 'PROJECT_VIEWER'], {
                  default: undefined,
                }),
              ),
              uid: t.Optional(t.String()),
              previousRole: t.Optional(
                t.UnionEnum(['ADMIN', 'PROJECT_DEVELOPER', 'PROJECT_GUEST', 'PROJECT_VIEWER'], {
                  default: undefined,
                }),
              ),
              username: t.Optional(t.String()),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            newProjectId: t.Optional(t.String()),
            newProjectName: t.String(),
            originAccountName: t.String(),
            previousProjectId: t.Optional(t.String()),
            previousProjectName: t.String(),
            transferId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            destinationAccountName: t.Union([t.String(), t.Null()]),
            previousProjectId: t.Optional(t.String()),
            projectName: t.String(),
            transferId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            destinationAccountId: t.String(),
            destinationAccountName: t.String(),
            originAccountName: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            transferId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            destinationAccountName: t.String(),
            newProjectId: t.Optional(t.String()),
            newProjectName: t.String(),
            previousProjectId: t.Optional(t.String()),
            previousProjectName: t.String(),
            transferId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String(), projectName: t.String(), source: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            oldOptionsAllowlist: t.Optional(
              t.Union([t.Object({ paths: t.Array(t.Object({ value: t.String() })) }), t.Null()]),
            ),
            optionsAllowlist: t.Optional(
              t.Union([t.Object({ paths: t.Array(t.Object({ value: t.String() })) }), t.Null()]),
            ),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            removeVercelRequestHeaders: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            oldPasswordProtection: t.Union([
              t.Union([
                t.Object({
                  deploymentType: t.UnionEnum(
                    [
                      'all',
                      'all_except_custom_domains',
                      'preview',
                      'prod_deployment_urls_and_all_previews',
                    ],
                    { default: undefined },
                  ),
                }),
                t.UnionEnum(
                  [
                    'all',
                    'all_except_custom_domains',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                  ],
                  { default: undefined },
                ),
              ]),
              t.Null(),
            ]),
            passwordChanged: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            passwordProtection: t.Union([
              t.Union([
                t.Object({
                  deploymentType: t.UnionEnum(
                    [
                      'all',
                      'all_except_custom_domains',
                      'preview',
                      'prod_deployment_urls_and_all_previews',
                    ],
                    { default: undefined },
                  ),
                }),
                t.UnionEnum(
                  [
                    'all',
                    'all_except_custom_domains',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                  ],
                  { default: undefined },
                ),
              ]),
              t.Null(),
            ]),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { expiresAt: t.Number(), projectId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            budgetId: t.Optional(
              t.String({
                description:
                  'The budget that paused the project, for `BUDGET_REACHED`. Absent on older events.',
              }),
            ),
            budgetScope: t.Optional(
              t.UnionEnum(['organization', 'product', 'project', 'team'], { default: undefined }),
            ),
            projectId: t.String(),
            projectName: t.Optional(
              t.String({
                description:
                  'Display name for Activity links. Optional for events stored before it was published.',
              }),
            ),
            reasonCode: t.Optional(
              t.UnionEnum(['BACKOFFICE', 'BUDGET_REACHED', 'PUBLIC_API'], { default: undefined }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            consent: t.UnionEnum(['granted', 'refused'], { default: undefined }),
            projectId: t.Optional(t.String()),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deploymentId: t.String(),
            projectAccountId: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            rollbackDescription: t.Optional(
              t.Object(
                {
                  createdAt: t.Number({
                    description: 'Timestamp of when the rollback was requested.',
                  }),
                  description: t.String({
                    description:
                      'User-supplied explanation of why they rolled back the project. Limited to 250 characters.',
                  }),
                  principal: t.Optional(
                    t.Union([
                      t.Object(
                        { project: t.Object({ id: t.String() }), type: t.Literal('project') },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      t.Object(
                        {
                          app: t.Object({
                            clientId: t.Optional(
                              t.String({
                                description:
                                  'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                              }),
                            ),
                            id: t.String({
                              description:
                                'The internal ID of the Vercel App backing this principal.',
                            }),
                          }),
                          type: t.Literal('app'),
                        },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      t.Object(
                        {
                          integration: t.Object({
                            configurationId: t.String(),
                            integrationId: t.String(),
                          }),
                          type: t.Literal('integration'),
                        },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      t.Object(
                        { type: t.Literal('system') },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                      t.Object(
                        {
                          type: t.Literal('user'),
                          via: t.Union([
                            t.Union([
                              t.Object(
                                {
                                  app: t.Object({
                                    clientId: t.Optional(
                                      t.String({
                                        description:
                                          'The protocol-facing OAuth client ID. This may differ from {@link id} when Client ID Metadata Documents (CIMD) are used.',
                                      }),
                                    ),
                                    id: t.String({
                                      description:
                                        'The internal ID of the Vercel App backing this principal.',
                                    }),
                                  }),
                                  type: t.Literal('app'),
                                },
                                {
                                  description:
                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                },
                              ),
                              t.Object(
                                {
                                  integration: t.Object({
                                    configurationId: t.String(),
                                    integrationId: t.String(),
                                  }),
                                  type: t.Literal('integration'),
                                },
                                {
                                  description:
                                    'Set when a Vercel App or Integration acts on behalf of a {@link User}. Captures user-consented OAuth delegation that the ACL layer may inspect to evaluate scope restrictions. This is NOT for impersonation or token-exchange provenance — those live on `auth.token`, not on the principal.',
                                },
                              ),
                            ]),
                            t.Null(),
                          ]),
                          user: t.Object({ id: t.String() }),
                        },
                        {
                          description:
                            'The principal who rolled back the project. Absent on historical rollbacks where the principal was a user (in this case, see `userId`).',
                        },
                      ),
                    ]),
                  ),
                  userId: t.Optional(
                    t.String({
                      description:
                        'The ID of the user who rolled back the project, when the principal was a user.',
                    }),
                  ),
                  username: t.Optional(
                    t.String({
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
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            targetDeploymentId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            targetDeploymentId: t.Optional(t.String()),
            newTargetPercentage: t.Optional(t.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Union([
              t.Object({
                deploymentSources: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
                gitSources: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
              }),
              t.Null(),
            ]),
            previous: t.Union([
              t.Object({
                deploymentSources: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
                gitSources: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
              }),
              t.Null(),
            ]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            failoverRegions: t.Optional(t.Array(t.String())),
            projectId: t.String(),
            projectName: t.String(),
            region: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({ issuerMode: t.UnionEnum(['global', 'team'], { default: undefined }) }),
            previous: t.Object({
              issuerMode: t.Optional(t.UnionEnum(['global', 'team'], { default: undefined })),
            }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            customerSupportCodeVisibility: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            gitForkProtection: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            protectedSourcemaps: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            inheritDeploymentProtection: t.Union([t.Literal(false), t.Literal(true)]),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            publicSource: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              expiration: t.Optional(t.String()),
              expirationCanceled: t.Optional(t.String()),
              expirationErrored: t.Optional(t.String()),
              expirationProduction: t.Optional(t.String()),
            }),
            previous: t.Object({
              expiration: t.Optional(t.String()),
              expirationCanceled: t.Optional(t.String()),
              expirationErrored: t.Optional(t.String()),
              expirationProduction: t.Optional(t.String()),
            }),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({ skewProtectionBoundaryAt: t.Number() }),
            previous: t.Object({ skewProtectionBoundaryAt: t.Optional(t.Number()) }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({ skewProtectionMaxAge: t.Number() }),
            previous: t.Object({ skewProtectionMaxAge: t.Optional(t.Number()) }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({ skewProtectionAllowedDomains: t.Array(t.String()) }),
            previous: t.Object({ skewProtectionAllowedDomains: t.Optional(t.Array(t.String())) }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            oldSsoProtection: t.Union([
              t.Union([
                t.Object({
                  april2026SecurityIncidentMigrationAppliedFrom: t.Optional(
                    t.Union([
                      t.Union([
                        t.Literal('all'),
                        t.Literal('all_except_custom_domains'),
                        t.Literal('preview'),
                        t.Literal('prod_deployment_urls_and_all_previews'),
                        t.Null(),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  cve55182MigrationAppliedFrom: t.Optional(
                    t.Union([
                      t.Union([
                        t.Literal('all'),
                        t.Literal('all_except_custom_domains'),
                        t.Literal('preview'),
                        t.Literal('prod_deployment_urls_and_all_previews'),
                        t.Null(),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  deploymentType: t.UnionEnum(
                    [
                      'all',
                      'all_except_custom_domains',
                      'preview',
                      'prod_deployment_urls_and_all_previews',
                    ],
                    { default: undefined },
                  ),
                }),
                t.UnionEnum(
                  [
                    'all',
                    'all_except_custom_domains',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                  ],
                  { default: undefined },
                ),
              ]),
              t.Null(),
            ]),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
            ssoProtection: t.Union([
              t.Union([
                t.Object({
                  april2026SecurityIncidentMigrationAppliedFrom: t.Optional(
                    t.Union([
                      t.Union([
                        t.Literal('all'),
                        t.Literal('all_except_custom_domains'),
                        t.Literal('preview'),
                        t.Literal('prod_deployment_urls_and_all_previews'),
                        t.Null(),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  cve55182MigrationAppliedFrom: t.Optional(
                    t.Union([
                      t.Union([
                        t.Literal('all'),
                        t.Literal('all_except_custom_domains'),
                        t.Literal('preview'),
                        t.Literal('prod_deployment_urls_and_all_previews'),
                        t.Null(),
                      ]),
                      t.Null(),
                    ]),
                  ),
                  deploymentType: t.UnionEnum(
                    [
                      'all',
                      'all_except_custom_domains',
                      'preview',
                      'prod_deployment_urls_and_all_previews',
                    ],
                    { default: undefined },
                  ),
                }),
                t.UnionEnum(
                  [
                    'all',
                    'all_except_custom_domains',
                    'preview',
                    'prod_deployment_urls_and_all_previews',
                  ],
                  { default: undefined },
                ),
              ]),
              t.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              project: t.Object({
                id: t.Optional(t.String()),
                staticIps: t.Object({
                  buildRegion: t.Optional(t.String()),
                  builds: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  enabled: t.Union([t.Literal(false), t.Literal(true)]),
                  regions: t.Optional(t.Array(t.String())),
                }),
              }),
            }),
            previous: t.Object({
              project: t.Object({
                id: t.Optional(t.String()),
                staticIps: t.Object({
                  buildRegion: t.Optional(t.String()),
                  builds: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  enabled: t.Union([t.Literal(false), t.Literal(true)]),
                  regions: t.Optional(t.Array(t.String())),
                }),
              }),
            }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deliveryMode: t.UnionEnum(['directed', 'link'], { default: undefined }),
            destinationAccountId: t.Optional(t.String()),
            destinationAccountName: t.Optional(t.String()),
            originAccountId: t.String(),
            originAccountName: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            requestedByUserId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deliveryMode: t.UnionEnum(['directed', 'link'], { default: undefined }),
            destinationAccountId: t.Optional(t.String()),
            destinationAccountName: t.Optional(t.String()),
            originAccountId: t.String(),
            originAccountName: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            requestedByUserId: t.Optional(t.String()),
            expiresAt: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deliveryMode: t.UnionEnum(['directed', 'link'], { default: undefined }),
            destinationAccountId: t.Optional(t.String()),
            destinationAccountName: t.Optional(t.String()),
            originAccountId: t.String(),
            originAccountName: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            requestedByUserId: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            addedAddresses: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
            oldTrustedIps: t.Optional(
              t.Union([
                t.Union([
                  t.Literal('all'),
                  t.Literal('all_except_custom_domains'),
                  t.Literal('preview'),
                  t.Literal('prod_deployment_urls_and_all_previews'),
                  t.Literal('production'),
                  t.Null(),
                ]),
                t.Null(),
              ]),
            ),
            projectId: t.String(),
            projectName: t.String(),
            removedAddresses: t.Optional(t.Union([t.Array(t.String()), t.Null()])),
            trustedIps: t.Optional(
              t.Union([
                t.Union([
                  t.Literal('all'),
                  t.Literal('all_except_custom_domains'),
                  t.Literal('preview'),
                  t.Literal('prod_deployment_urls_and_all_previews'),
                  t.Literal('production'),
                  t.Null(),
                ]),
                t.Null(),
              ]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            addedProjects: t.Array(t.Object({ id: t.String(), name: t.String() })),
            addedProviders: t.Array(t.String()),
            enableVercelCiSameRepository: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            projectId: t.String(),
            projectName: t.String(),
            removedProjects: t.Array(t.Object({ id: t.String(), name: t.String() })),
            removedProviders: t.Array(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.Optional(
              t.String({
                description:
                  'Display name for Activity links. Optional for events stored before it was published.',
              }),
            ),
            reasonCode: t.Optional(
              t.UnionEnum(['BACKOFFICE', 'PUBLIC_API'], { default: undefined }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            prevProjectWebAnalytics: t.Optional(
              t.Union([
                t.Object({
                  canceledAt: t.Optional(t.Number()),
                  disabledAt: t.Optional(t.Number()),
                  enabledAt: t.Optional(t.Number()),
                  hasData: t.Optional(t.Literal(true)),
                  id: t.String(),
                }),
                t.Null(),
              ]),
            ),
            projectId: t.String(),
            projectName: t.String(),
            projectWebAnalytics: t.Optional(
              t.Object({
                canceledAt: t.Optional(t.Number()),
                disabledAt: t.Optional(t.Number()),
                enabledAt: t.Optional(t.Number()),
                hasData: t.Optional(t.Literal(true)),
                id: t.String(),
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { gitProvider: t.String(), gitProviderGroupDescriptor: t.String(), gitScope: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { connectionId: t.String(), connectionType: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            connectionId: t.String(),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
            certificateFingerprints: t.Array(t.String()),
            attributeMappingChanged: t.Optional(t.Literal(true)),
            attributeMappingOnly: t.Optional(
              t.Literal(true, {
                description: 'Only the attribute mapping changed; the IdP and its URLs are kept.',
              }),
            ),
            created: t.Union([t.Literal(false), t.Literal(true)]),
            previousCertificateFingerprints: t.Optional(t.Array(t.String())),
            rebind: t.Optional(
              t.Literal(true, {
                description:
                  'The IdP or the user id rule changed, so members re-bind by email once.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            attributeMappingChanged: t.Optional(t.Literal(true)),
            attributeMappingOnly: t.Optional(
              t.Literal(true, {
                description: 'Only the attribute mapping changed; the IdP and its URLs are kept.',
              }),
            ),
            certificateFingerprints: t.Array(t.String()),
            connectionId: t.String(),
            created: t.Union([t.Literal(false), t.Literal(true)]),
            previousCertificateFingerprints: t.Optional(t.Array(t.String())),
            rebind: t.Optional(
              t.Literal(true, {
                description:
                  'The IdP or the user id rule changed, so members re-bind by email once.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            connectionId: t.Optional(t.String()),
            actorName: t.Optional(t.String()),
            actorType: t.Optional(t.Literal('admin')),
            certificateFingerprints: t.Optional(t.Array(t.String())),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { certificateFingerprints: t.Array(t.String()), connectionId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            connectionId: t.Optional(t.String()),
            to: t.Optional(t.UnionEnum(['previous', 'vercel'], { default: undefined })),
            certificateFingerprints: t.Optional(t.Array(t.String())),
            actorName: t.Optional(t.String()),
            actorType: t.Optional(t.Literal('admin')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            connectionId: t.Optional(t.String()),
            actorName: t.Optional(t.String()),
            actorType: t.Optional(t.Literal('admin')),
            keyId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            connectionId: t.Optional(t.String()),
            actorName: t.Optional(t.String()),
            actorType: t.Optional(t.Literal('admin')),
            keyId: t.String(),
            signingEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            signingKeyId: t.Union([t.String(), t.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String(), sandboxId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alias: t.String(),
            projectId: t.Optional(t.String()),
            sandboxId: t.Optional(t.String()),
            sandboxName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            expiryNotificationLeadTime: t.Number(),
            projectId: t.String(),
            projectName: t.String(),
            sandboxName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            processes: t.UnionEnum(['preserve', 'stop'], { default: undefined }),
            projectId: t.String(),
            sandboxName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            snapshotId: t.String(),
            targetRegions: t.Array(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { email: t.String(), name: t.String(), projectId: t.String(), sandboxId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { instances: t.Number(), url: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { email: t.String(), verified: t.Union([t.Literal(false), t.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            email: t.String(),
            verified: t.Union([t.Literal(false), t.Literal(true)]),
            actorId: t.String({ description: 'Okta user id.' }),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object({ email: t.String() }, { description: 'The payload of the event, if requested.' }),
        t.Object(
          { name: t.Union([t.String(), t.Object({ name: t.String() })]), uid: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { newName: t.String(), oldName: t.String(), uid: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            firstEnabledAt: t.Optional(t.Number()),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
            updatedAt: t.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object({ bio: t.String() }, { description: 'The payload of the event, if requested.' }),
        t.Object(
          {
            max: t.Number(),
            min: t.Number(),
            scalingRules: t.Record(t.String(), t.Object({ max: t.Number(), min: t.Number() })),
            url: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            env: t.Optional(t.String()),
            factors: t.Optional(
              t.Array(
                t.Object({
                  legacy: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
                  origin: t.UnionEnum(
                    [
                      'apple',
                      'bitbucket',
                      'chatgpt',
                      'claude',
                      'email',
                      'github',
                      'gitlab',
                      'google',
                      'otp',
                      'saml',
                    ],
                    { default: undefined },
                  ),
                  ssoType: t.Optional(t.String()),
                  teamId: t.Optional(t.String()),
                  username: t.Optional(t.String()),
                }),
                { minItems: 1, maxItems: 1 },
              ),
            ),
            geolocation: t.Optional(
              t.Union([
                t.Object({
                  city: t.Optional(t.Object({ names: t.Object({ en: t.String() }) })),
                  country: t.Object({ names: t.Object({ en: t.String() }) }),
                  most_specific_subdivision: t.Optional(
                    t.Object({ names: t.Object({ en: t.String() }) }),
                  ),
                  regionName: t.Optional(t.String()),
                }),
                t.Null(),
              ]),
            ),
            os: t.Optional(t.String()),
            ssoType: t.Optional(t.String()),
            userAgent: t.Optional(t.String()),
            username: t.Optional(t.String()),
            viaApple: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaBitbucket: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaGithub: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaGitlab: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaGoogle: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaOTP: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaPasskey: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            viaSamlSso: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            bitbucketEmail: t.String(),
            bitbucketLogin: t.String(),
            bitbucketName: t.String(),
            email: t.String(),
            zeitAccount: t.String(),
            zeitAccountType: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            email: t.String(),
            githubLogin: t.String(),
            zeitAccount: t.String(),
            zeitAccountType: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            email: t.String(),
            gitlabEmail: t.String(),
            gitlabLogin: t.String(),
            gitlabName: t.String(),
            zeitAccount: t.String(),
            zeitAccountType: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            analyticsId: t.Optional(t.String()),
            previous: t.Object({
              sampleRatePercent: t.Union([t.Number(), t.Null()]),
              spendLimitInDollars: t.Union([t.Number(), t.Null()]),
            }),
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
            sampleRatePercent: t.Union([t.Number(), t.Null()]),
            spendLimitInDollars: t.Union([t.Number(), t.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            budget: t.Object({
              budgetItem: t.Object(
                {
                  createdAt: t.Number({ description: 'Date time when budget is created' }),
                  fixedBudget: t.Number({ description: 'Budget amount (USD / dollars)' }),
                  id: t.String({ description: 'Sort key that needs to be unique per teamId' }),
                  isActive: t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Is the budget currently active for a customer',
                  }),
                  notifiedAt: t.Array(t.Number()),
                  pauseProjects: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      description: 'Should all projects be paused if budget is exceeded',
                    }),
                  ),
                  previousSpend: t.Array(t.Number()),
                  scope: t.Optional(
                    t.UnionEnum(['organization', 'product', 'project', 'team'], {
                      description:
                        'Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).',
                      default: undefined,
                    }),
                  ),
                  scopeId: t.Optional(
                    t.String({
                      description:
                        'What the budget caps: team id for `team`, organization id for `organization`, project id for `project`, product id for `product`.',
                    }),
                  ),
                  teamId: t.String({ description: 'Partition key' }),
                  type: t.Literal('fixed'),
                  updatedAt: t.Optional(
                    t.Number({ description: 'Date time when budget is updated last' }),
                  ),
                  webhookId: t.Optional(
                    t.String({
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
            projectId: t.Optional(
              t.String({
                description: 'Stored for project budgets. Same value as `budget.scopeId`.',
              }),
            ),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            budget: t.Object(
              {
                createdAt: t.Number({ description: 'Date time when budget is created' }),
                fixedBudget: t.Number({ description: 'Budget amount (USD / dollars)' }),
                id: t.String({ description: 'Sort key that needs to be unique per teamId' }),
                isActive: t.Union([t.Literal(false), t.Literal(true)], {
                  description: 'Is the budget currently active for a customer',
                }),
                notifiedAt: t.Array(t.Number()),
                pauseProjects: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Should all projects be paused if budget is exceeded',
                  }),
                ),
                previousSpend: t.Array(t.Number()),
                scope: t.Optional(
                  t.UnionEnum(['organization', 'product', 'project', 'team'], {
                    description:
                      'Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).',
                    default: undefined,
                  }),
                ),
                scopeId: t.Optional(
                  t.String({
                    description:
                      'What the budget caps: team id for `team`, organization id for `organization`, project id for `project`, product id for `product`.',
                  }),
                ),
                teamId: t.String({ description: 'Partition key' }),
                type: t.Literal('fixed'),
                updatedAt: t.Optional(
                  t.Number({ description: 'Date time when budget is updated last' }),
                ),
                webhookId: t.Optional(
                  t.String({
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
            projectId: t.Optional(
              t.String({
                description: 'Stored for project budgets. Same value as `budget.scopeId`.',
              }),
            ),
            projectName: t.Optional(t.String()),
            scopeName: t.Optional(
              t.String({
                description:
                  "Stored when activity clients can't resolve the name, as for products.",
              }),
            ),
            webhookUrl: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            budget: t.Object(
              {
                createdAt: t.Number({ description: 'Date time when budget is created' }),
                fixedBudget: t.Number({ description: 'Budget amount (USD / dollars)' }),
                id: t.String({ description: 'Sort key that needs to be unique per teamId' }),
                isActive: t.Union([t.Literal(false), t.Literal(true)], {
                  description: 'Is the budget currently active for a customer',
                }),
                notifiedAt: t.Array(t.Number()),
                pauseProjects: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Should all projects be paused if budget is exceeded',
                  }),
                ),
                previousSpend: t.Array(t.Number()),
                scope: t.Optional(
                  t.UnionEnum(['organization', 'product', 'project', 'team'], {
                    description:
                      'Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).',
                    default: undefined,
                  }),
                ),
                scopeId: t.Optional(
                  t.String({
                    description:
                      'What the budget caps: team id for `team`, organization id for `organization`, project id for `project`, product id for `product`.',
                  }),
                ),
                teamId: t.String({ description: 'Partition key' }),
                type: t.Literal('fixed'),
                updatedAt: t.Optional(
                  t.Number({ description: 'Date time when budget is updated last' }),
                ),
                webhookId: t.Optional(
                  t.String({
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
            projectId: t.Optional(
              t.String({
                description: 'Stored for project budgets. Same value as `budget.scopeId`.',
              }),
            ),
            projectName: t.Optional(t.String()),
            scopeName: t.Optional(
              t.String({
                description:
                  "Stored when activity clients can't resolve the name, as for products.",
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            budget: t.Object(
              {
                createdAt: t.Number({ description: 'Date time when budget is created' }),
                fixedBudget: t.Number({ description: 'Budget amount (USD / dollars)' }),
                id: t.String({ description: 'Sort key that needs to be unique per teamId' }),
                isActive: t.Union([t.Literal(false), t.Literal(true)], {
                  description: 'Is the budget currently active for a customer',
                }),
                notifiedAt: t.Array(t.Number()),
                pauseProjects: t.Optional(
                  t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Should all projects be paused if budget is exceeded',
                  }),
                ),
                previousSpend: t.Array(t.Number()),
                scope: t.Optional(
                  t.UnionEnum(['organization', 'product', 'project', 'team'], {
                    description:
                      'Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).',
                    default: undefined,
                  }),
                ),
                scopeId: t.Optional(
                  t.String({
                    description:
                      'What the budget caps: team id for `team`, organization id for `organization`, project id for `project`, product id for `product`.',
                  }),
                ),
                teamId: t.String({ description: 'Partition key' }),
                type: t.Literal('fixed'),
                updatedAt: t.Optional(
                  t.Number({ description: 'Date time when budget is updated last' }),
                ),
                webhookId: t.Optional(
                  t.String({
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
            prevBudget: t.Optional(
              t.Object(
                {
                  createdAt: t.Number({ description: 'Date time when budget is created' }),
                  fixedBudget: t.Number({ description: 'Budget amount (USD / dollars)' }),
                  id: t.String({ description: 'Sort key that needs to be unique per teamId' }),
                  isActive: t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Is the budget currently active for a customer',
                  }),
                  notifiedAt: t.Array(t.Number()),
                  pauseProjects: t.Optional(
                    t.Union([t.Literal(false), t.Literal(true)], {
                      description: 'Should all projects be paused if budget is exceeded',
                    }),
                  ),
                  previousSpend: t.Array(t.Number()),
                  scope: t.Optional(
                    t.UnionEnum(['organization', 'product', 'project', 'team'], {
                      description:
                        'Which budget this is. Matches Copper SDK `BudgetScope`. Omitted on events published before team/org/project scopes existed (treat as team).',
                      default: undefined,
                    }),
                  ),
                  scopeId: t.Optional(
                    t.String({
                      description:
                        'What the budget caps: team id for `team`, organization id for `organization`, project id for `project`, product id for `product`.',
                    }),
                  ),
                  teamId: t.String({ description: 'Partition key' }),
                  type: t.Literal('fixed'),
                  updatedAt: t.Optional(
                    t.Number({ description: 'Date time when budget is updated last' }),
                  ),
                  webhookId: t.Optional(
                    t.String({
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
            prevWebhookUrl: t.Optional(t.String()),
            projectId: t.Optional(
              t.String({
                description: 'Stored for project budgets. Same value as `budget.scopeId`.',
              }),
            ),
            projectName: t.Optional(
              t.String({ description: 'Injected at read time from `payload.projectId`.' }),
            ),
            scopeName: t.Optional(
              t.String({
                description:
                  "Stored when activity clients can't resolve the name, as for products.",
              }),
            ),
            webhookUrl: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.Optional(t.String()),
            projectName: t.Optional(t.String()),
            webhookUrl: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { storeType: t.UnionEnum(['postgres', 'redis'], { default: undefined }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            store: t.Object({
              id: t.String(),
              name: t.Optional(t.String()),
              type: t.UnionEnum(['blob', 'edge-config', 'integration', 'postgres', 'redis'], {
                default: undefined,
              }),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            store: t.Object({
              id: t.String(),
              name: t.Optional(t.String()),
              type: t.UnionEnum(['blob', 'edge-config', 'integration', 'postgres', 'redis'], {
                default: undefined,
              }),
            }),
            destinationTeamId: t.String(),
            destinationTeamName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            store: t.Object({
              id: t.String(),
              name: t.Optional(t.String()),
              type: t.UnionEnum(['blob', 'edge-config', 'integration', 'postgres', 'redis'], {
                default: undefined,
              }),
            }),
            originTeamId: t.String(),
            originTeamName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            access: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
            computeUnitsMax: t.Optional(t.Number()),
            computeUnitsMin: t.Optional(t.Number()),
            id: t.String(),
            name: t.Optional(t.String()),
            suspendTimeoutSeconds: t.Optional(t.Number()),
            type: t.UnionEnum(['blob', 'edge-config', 'integration', 'postgres', 'redis'], {
              default: undefined,
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            ownerId: t.Optional(t.String()),
            store: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            access: t.Optional(t.UnionEnum(['private', 'public'], { default: undefined })),
            computeUnitsMax: t.Optional(t.Number()),
            computeUnitsMin: t.Optional(t.Number()),
            id: t.String(),
            name: t.Optional(t.String()),
            suspendTimeoutSeconds: t.Optional(t.Number()),
            type: t.UnionEnum(['blob', 'edge-config', 'integration', 'postgres', 'redis'], {
              default: undefined,
            }),
            locked: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            actorId: t.Optional(t.String()),
            actorType: t.Optional(t.UnionEnum(['admin', 'user'], { default: undefined })),
            caseNumber: t.Optional(t.String()),
            client: t.Optional(t.String()),
            reason: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object({ slug: t.String() }, { description: 'The payload of the event, if requested.' }),
        t.Object(
          { billingConsent: t.Literal('security-review-usage-billing-v1'), source: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(['enable', 'update'], { default: undefined }),
            codeReviewEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            codeReviewSelection: t.Optional(
              t.Object({
                initial: t.Union([t.Literal(false), t.Literal(true)]),
                submitted: t.Union([t.Literal(false), t.Literal(true)]),
              }),
            ),
            cumulativeBalance: t.String(),
            endpoint: t.Literal('/v1/vade/usage-billing'),
            ledgerId: t.String(),
            next: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              maximumOverdraft: t.Union([t.String(), t.Null()]),
            }),
            previous: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              maximumOverdraft: t.Union([t.String(), t.Null()]),
            }),
            removedTopupIds: t.Array(t.String()),
            source: t.String(),
            topupCleanupCompleted: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.Optional(
              t.UnionEnum(['disable', 'enable', 'update'], { default: undefined }),
            ),
            codeReviewSelection: t.Optional(
              t.Object({
                initial: t.Union([t.Literal(false), t.Literal(true)]),
                submitted: t.Union([t.Literal(false), t.Literal(true)]),
              }),
            ),
            endpoint: t.Optional(
              t.UnionEnum(['/v1/vade/code-review/configure', '/v1/vade/configure'], {
                default: undefined,
              }),
            ),
            next: t.Object(
              {
                enabled: t.Union([t.Literal(false), t.Literal(true)], {
                  description: 'Whether automatic code reviews are enabled',
                }),
                includeDrafts: t.Union([t.Literal(false), t.Literal(true)], {
                  description: 'Whether to include draft pull requests in automatic reviews',
                }),
                scope: t.UnionEnum(['all', 'private', 'public', 'selected_repos'], {
                  description: 'Which repository visibilities get automatic reviews',
                  default: undefined,
                }),
                selectedRepos: t.Optional(
                  t.Union([
                    t.Array(t.String(), {
                      description:
                        'GitHub repos to scope automatic reviews to. Format: "owner/repo" (lowercase). Only used when scope=\'selected_repos\'.',
                    }),
                    t.Null(),
                  ]),
                ),
              },
              { description: 'Automatic code review settings' },
            ),
            previous: t.Optional(
              t.Object(
                {
                  enabled: t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Whether automatic code reviews are enabled',
                  }),
                  includeDrafts: t.Union([t.Literal(false), t.Literal(true)], {
                    description: 'Whether to include draft pull requests in automatic reviews',
                  }),
                  scope: t.UnionEnum(['all', 'private', 'public', 'selected_repos'], {
                    description: 'Which repository visibilities get automatic reviews',
                    default: undefined,
                  }),
                  selectedRepos: t.Optional(
                    t.Union([
                      t.Array(t.String(), {
                        description:
                          'GitHub repos to scope automatic reviews to. Format: "owner/repo" (lowercase). Only used when scope=\'selected_repos\'.',
                      }),
                      t.Null(),
                    ]),
                  ),
                },
                { description: 'Automatic code review settings' },
              ),
            ),
            source: t.Optional(
              t.String({
                description:
                  'Caller-reported surface, not proof of a browser interaction or consent.',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object(
              {
                enabled: t.Union([t.Literal(false), t.Literal(true)]),
                projectIds: t.Optional(t.Array(t.String())),
                projectScope: t.UnionEnum(['all', 'none', 'selected'], { default: undefined }),
                repositoryScope: t.Optional(
                  t.UnionEnum(['all', 'none', 'selected'], { default: undefined }),
                ),
              },
              {
                description: 'Mirrors the `security-review` setting value in `@api/api-settings`.',
              },
            ),
            previous: t.Object(
              {
                enabled: t.Union([t.Literal(false), t.Literal(true)]),
                projectIds: t.Optional(t.Array(t.String())),
                projectScope: t.UnionEnum(['all', 'none', 'selected'], { default: undefined }),
                repositoryScope: t.Optional(
                  t.UnionEnum(['all', 'none', 'selected'], { default: undefined }),
                ),
              },
              {
                description: 'Mirrors the `security-review` setting value in `@api/api-settings`.',
              },
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              repositoryScope: t.Optional(
                t.UnionEnum(['all', 'none', 'selected'], { default: undefined }),
              ),
              attachScreenshots: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            }),
            previous: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              repositoryScope: t.Optional(
                t.UnionEnum(['all', 'none', 'selected'], { default: undefined }),
              ),
              attachScreenshots: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            amount: t.String(),
            currency: t.String(),
            expiresAt: t.String(),
            trialCreditsIssuedAt: t.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            eventId: t.String(),
            occurredAt: t.Number(),
            sessionId: t.String(),
            sessionKind: t.String({
              description: 'Currently emitted session kinds: chat, investigation.',
            }),
            surface: t.String({
              description:
                'Currently emitted surfaces: dashboard, internal, slack, automation, github.',
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            eventId: t.String(),
            occurredAt: t.Number(),
            sessionId: t.String(),
            sessionKind: t.String({
              description: 'Currently emitted session kinds: chat, investigation.',
            }),
            surface: t.String({
              description:
                'Currently emitted surfaces: dashboard, internal, slack, automation, github.',
            }),
            elevatedScopeCount: t.Number(),
            elevatedScopes: t.Array(t.String(), {
              description: 'Requested Vercel scopes that are not included in the baseline token.',
            }),
            githubScopeCount: t.Number(),
            githubScopes: t.Array(t.String(), {
              description:
                'External GitHub scopes requested by the plan; these are not Vercel token scopes.',
            }),
            mergedScopeCount: t.Number(),
            mergedScopes: t.Array(t.String(), {
              description: 'Baseline plus elevated Vercel scopes used when minting scoped tokens.',
            }),
            planId: t.String(),
            requestedScopeCount: t.Number(),
            requestedScopes: t.Array(t.String(), {
              description: 'Scopes requested by the model-authored plan.',
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            eventId: t.String(),
            occurredAt: t.Number(),
            sessionId: t.String(),
            sessionKind: t.String({
              description: 'Currently emitted session kinds: chat, investigation.',
            }),
            surface: t.String({
              description:
                'Currently emitted surfaces: dashboard, internal, slack, automation, github.',
            }),
            branchRef: t.Union([t.String(), t.Null()]),
            commitSha: t.Optional(t.Union([t.String(), t.Null()])),
            deploymentId: t.Union([
              t.String({
                description: "Null for a repository's findings and those of an undeployed commit.",
              }),
              t.Null(),
            ]),
            environment: t.Union([
              t.String({ description: "Null for a repository's findings." }),
              t.Null(),
            ]),
            findingId: t.String(),
            findingNumber: t.Number(),
            pullRequestNumber: t.Optional(t.Union([t.Number(), t.Null()])),
            repository: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The GitHub repository, such as `acme/app`, commit, and pull request the event's review read: the one that found the finding, or for a resolution, the one that fixed it. Null for uploaded files; absent from events recorded before they were sent.",
                }),
                t.Null(),
              ]),
            ),
            severity: t.String(),
            targetId: t.String(),
            targetKind: t.UnionEnum(['project', 'repository'], {
              description: "A repository's findings are in code no project runs.",
              default: undefined,
            }),
            targetName: t.String(),
            vulnerabilityClass: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            eventId: t.String(),
            occurredAt: t.Number(),
            sessionId: t.String(),
            sessionKind: t.String({
              description: 'Currently emitted session kinds: chat, investigation.',
            }),
            surface: t.String({
              description:
                'Currently emitted surfaces: dashboard, internal, slack, automation, github.',
            }),
            branchRef: t.Union([t.String(), t.Null()]),
            commitSha: t.Optional(t.Union([t.String(), t.Null()])),
            deploymentId: t.Union([
              t.String({
                description: "Null for a repository's findings and those of an undeployed commit.",
              }),
              t.Null(),
            ]),
            environment: t.Union([
              t.String({ description: "Null for a repository's findings." }),
              t.Null(),
            ]),
            findingId: t.String(),
            findingNumber: t.Number(),
            pullRequestNumber: t.Optional(t.Union([t.Number(), t.Null()])),
            repository: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The GitHub repository, such as `acme/app`, commit, and pull request the event's review read: the one that found the finding, or for a resolution, the one that fixed it. Null for uploaded files; absent from events recorded before they were sent.",
                }),
                t.Null(),
              ]),
            ),
            severity: t.String(),
            targetId: t.String(),
            targetKind: t.UnionEnum(['project', 'repository'], {
              description: "A repository's findings are in code no project runs.",
              default: undefined,
            }),
            targetName: t.String(),
            vulnerabilityClass: t.String(),
            closeReason: t.UnionEnum(['accepted-risk', 'false-positive', 'resolved'], {
              default: undefined,
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            eventId: t.String(),
            occurredAt: t.Number(),
            sessionId: t.String(),
            sessionKind: t.String({
              description: 'Currently emitted session kinds: chat, investigation.',
            }),
            surface: t.String({
              description:
                'Currently emitted surfaces: dashboard, internal, slack, automation, github.',
            }),
            branchRef: t.Union([t.String(), t.Null()]),
            commitSha: t.Optional(t.Union([t.String(), t.Null()])),
            deploymentId: t.Union([
              t.String({
                description: "Null for a repository's findings and those of an undeployed commit.",
              }),
              t.Null(),
            ]),
            environment: t.Union([
              t.String({ description: "Null for a repository's findings." }),
              t.Null(),
            ]),
            findingId: t.String(),
            findingNumber: t.Number(),
            pullRequestNumber: t.Optional(t.Union([t.Number(), t.Null()])),
            repository: t.Optional(
              t.Union([
                t.String({
                  description:
                    "The GitHub repository, such as `acme/app`, commit, and pull request the event's review read: the one that found the finding, or for a resolution, the one that fixed it. Null for uploaded files; absent from events recorded before they were sent.",
                }),
                t.Null(),
              ]),
            ),
            severity: t.String(),
            targetId: t.String(),
            targetKind: t.UnionEnum(['project', 'repository'], {
              description: "A repository's findings are in code no project runs.",
              default: undefined,
            }),
            targetName: t.String(),
            vulnerabilityClass: t.String(),
            dismissalReason: t.UnionEnum(['accepted-risk', 'false-positive'], {
              default: undefined,
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            eventId: t.String(),
            occurredAt: t.Number(),
            projectId: t.Union([t.String(), t.Null()]),
            projectName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Union([
              t.Union([
                t.Literal('auto-approval'),
                t.Literal('block'),
                t.Literal('manual-approval'),
                t.Null(),
              ]),
              t.Null(),
            ]),
            previous: t.Union([
              t.Union([
                t.Literal('auto-approval'),
                t.Literal('block'),
                t.Literal('manual-approval'),
                t.Null(),
              ]),
              t.Null(),
            ]),
            teamSlug: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            disabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            actorName: t.Optional(t.String()),
            actorType: t.Optional(t.Literal('admin')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            isSystemInitiated: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            next: t.Optional(
              t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
                default: undefined,
              }),
            ),
            previous: t.Optional(
              t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
                default: undefined,
              }),
            ),
            reason: t.Optional(
              t.UnionEnum(
                [
                  'basic-floor',
                  'build-timeout-failure',
                  'enospc-failure',
                  'enterprise-floor',
                  'high-peak-disk',
                  'high-peak-memory',
                  'long-build-duration',
                  'oom-failure',
                  'plan-change',
                  'project-transfer',
                  'short-build-duration',
                  'sustained-high-cpu',
                ],
                { default: undefined },
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enrolled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            actorName: t.Optional(t.String()),
            actorType: t.Optional(t.Literal('admin')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            by: t.String(),
            byUid: t.Optional(t.String()),
            reasons: t.Optional(t.Array(t.Object({ description: t.String(), slug: t.String() }))),
            removedMemberCount: t.Optional(t.Number()),
            removedUsers: t.Optional(
              t.Record(
                t.String(),
                t.Object({
                  confirmed: t.Union([t.Literal(false), t.Literal(true)]),
                  confirmedAt: t.Optional(t.Number()),
                  role: t.UnionEnum(
                    [
                      'BILLING',
                      'CONTRIBUTOR',
                      'DEVELOPER',
                      'MEMBER',
                      'OWNER',
                      'SECURITY',
                      'VIEWER',
                      'VIEWER_FOR_PLUS',
                    ],
                    { default: undefined },
                  ),
                }),
              ),
            ),
            slug: t.String(),
            teamId: t.String(),
            timestamp: t.Optional(t.Number()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            scope: t.Optional(t.Literal('organization')),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Union([
              t.Object({
                deploymentSources: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
                gitSources: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
              }),
              t.Null(),
            ]),
            previous: t.Union([
              t.Object({
                deploymentSources: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
                gitSources: t.Optional(t.Union([t.Array(t.Unknown()), t.Null()])),
              }),
              t.Null(),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(['reset', 'updated'], { default: undefined }),
            targetId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { domain: t.Optional(t.String()), enabled: t.Union([t.Literal(false), t.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.Union([t.Union([t.Literal(false), t.Literal(true), t.Null()]), t.Null()]),
            environment: t.UnionEnum(['preview', 'production'], { default: undefined }),
            projectId: t.String(),
            projectName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.UnionEnum(
              ['default', 'default-force', 'off', 'off-force', 'on', 'on-force'],
              { default: undefined },
            ),
            environment: t.UnionEnum(['preview', 'production'], { default: undefined }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { emailDomain: t.Optional(t.Union([t.String(), t.Null()])) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { deletedCount: t.Number(), inviteIds: t.Array(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            directoryType: t.Optional(t.String()),
            entitlements: t.Optional(t.Array(t.String())),
            invitationRole: t.Optional(t.String()),
            invitedEmail: t.Optional(t.String()),
            invitedUid: t.Optional(t.String()),
            invitedUser: t.Optional(t.Object({ email: t.String(), username: t.String() })),
            origin: t.Optional(t.String()),
            ssoType: t.Optional(t.String()),
            teamSlug: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            bitbucketUsername: t.Optional(t.Union([t.String(), t.Null()])),
            githubUsername: t.Optional(t.Union([t.String(), t.Null()])),
            gitlabUsername: t.Optional(t.Union([t.String(), t.Null()])),
            gitUsername: t.Optional(t.String()),
            teamId: t.Optional(t.String()),
            teamName: t.String(),
            updatedUid: t.Optional(t.String()),
            username: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            bitbucketUsername: t.Optional(t.Union([t.String(), t.Null()])),
            githubUsername: t.Optional(t.Union([t.String(), t.Null()])),
            gitlabUsername: t.Optional(t.Union([t.String(), t.Null()])),
            gitUsername: t.Optional(t.Union([t.String(), t.Null()])),
            teamName: t.String(),
            username: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            automated: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'Whether the removal was system-initiated rather than human-initiated.',
              }),
            ),
            bitbucketUsername: t.Optional(t.Union([t.String(), t.Null()])),
            deletedUid: t.Optional(t.String()),
            deletedUser: t.Optional(t.Object({ email: t.String(), username: t.String() })),
            directoryType: t.Optional(t.String()),
            githubUsername: t.Optional(t.Union([t.String(), t.Null()])),
            gitlabUsername: t.Optional(t.Union([t.String(), t.Null()])),
            newPlan: t.Optional(
              t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
            ),
            previousPlan: t.Optional(
              t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
            ),
            reason: t.Optional(
              t.String({
                description:
                  'Why the member was removed. When removed due to a plan downgrade, this is a {@link DowngradeReason} from `@api/pubsub-types` (e.g. `trial_expired`, `user_downgrade`).',
              }),
            ),
            role: t.Optional(
              t.UnionEnum(
                [
                  'BILLING',
                  'CONTRIBUTOR',
                  'DEVELOPER',
                  'MEMBER',
                  'OWNER',
                  'SECURITY',
                  'VIEWER',
                  'VIEWER_FOR_PLUS',
                ],
                { default: undefined },
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { entitlement: t.String(), user: t.Object({ id: t.String(), username: t.String() }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            entitlement: t.String(),
            previousCanceledAt: t.Optional(t.String()),
            user: t.Object({ id: t.String(), username: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            entitlements: t.Optional(t.Array(t.String())),
            invitedBy: t.Optional(
              t.Object({
                email: t.String(),
                name: t.Optional(t.String()),
                userId: t.Optional(t.String()),
              }),
            ),
            origin: t.Optional(t.String()),
            role: t.Optional(t.String()),
            teamPermissions: t.Optional(t.Array(t.String())),
            teamRoles: t.Optional(t.Array(t.String())),
            teamSlug: t.Optional(t.String()),
            uid: t.Optional(t.String()),
            updatedUid: t.Optional(t.String()),
            updatedUser: t.Optional(t.Object({ email: t.String(), username: t.String() })),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            bitbucketUsername: t.Optional(t.String()),
            githubUsername: t.Optional(t.String()),
            gitlabUsername: t.Optional(t.String()),
            gitUsername: t.Optional(t.String()),
            requestedTeamName: t.String(),
            requestedTeamSlug: t.Optional(t.String()),
            requestedUserName: t.Optional(t.String()),
            source: t.Optional(
              t.UnionEnum(
                [
                  'account-update',
                  'bitbucket',
                  'dsync',
                  'feedback',
                  'github',
                  'gitlab',
                  'import',
                  'link',
                  'mail',
                  'nsnb-auto-approve',
                  'nsnb-hobby-upgrade',
                  'nsnb-invite',
                  'nsnb-redeploy',
                  'nsnb-redeploy-attribution-card',
                  'nsnb-request-access',
                  'nsnb-viewer-upgrade',
                  'org-admin-sync',
                  'organization-teams',
                  'saml',
                  'teams',
                ],
                { default: undefined },
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            directoryType: t.Optional(t.String()),
            origin: t.Optional(t.String()),
            previousRole: t.String(),
            previousTeamPermissions: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'AiGatewayBudgetManager',
                    'AiGatewayCredits',
                    'AiGatewaySettings',
                    'AiGatewayTranscriptsManager',
                    'AiGatewayTranscriptsViewer',
                    'AiGatewayUser',
                    'ConnectorManager',
                    'CreateProject',
                    'EnvVariableManager',
                    'EnvironmentManager',
                    'FullProductionDeployment',
                    'IntegrationManager',
                    'OrgAdmin',
                    'OrgViewer',
                    'UsageViewer',
                    'V0Builder',
                    'V0Chatter',
                    'V0Viewer',
                    'WorkflowDecryptor',
                  ],
                  { default: undefined },
                ),
              ),
            ),
            previousTeamRoles: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'BILLING',
                    'CONTRIBUTOR',
                    'DEVELOPER',
                    'MEMBER',
                    'OWNER',
                    'SECURITY',
                    'VIEWER',
                    'VIEWER_FOR_PLUS',
                  ],
                  { default: undefined },
                ),
              ),
            ),
            role: t.Optional(t.String()),
            ssoType: t.Optional(t.String()),
            teamPermissions: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'AiGatewayBudgetManager',
                    'AiGatewayCredits',
                    'AiGatewaySettings',
                    'AiGatewayTranscriptsManager',
                    'AiGatewayTranscriptsViewer',
                    'AiGatewayUser',
                    'ConnectorManager',
                    'CreateProject',
                    'EnvVariableManager',
                    'EnvironmentManager',
                    'FullProductionDeployment',
                    'IntegrationManager',
                    'OrgAdmin',
                    'OrgViewer',
                    'UsageViewer',
                    'V0Builder',
                    'V0Chatter',
                    'V0Viewer',
                    'WorkflowDecryptor',
                  ],
                  { default: undefined },
                ),
              ),
            ),
            teamRoles: t.Optional(
              t.Array(
                t.UnionEnum(
                  [
                    'BILLING',
                    'CONTRIBUTOR',
                    'DEVELOPER',
                    'MEMBER',
                    'OWNER',
                    'SECURITY',
                    'VIEWER',
                    'VIEWER_FOR_PLUS',
                  ],
                  { default: undefined },
                ),
              ),
            ),
            teamSlug: t.Optional(t.String()),
            updatedUid: t.Optional(t.String()),
            updatedUser: t.Optional(t.Object({ email: t.String(), username: t.String() })),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            authorized: t.Union([t.Literal(false), t.Literal(true)]),
            email: t.Optional(t.String()),
            reason: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { enforced: t.Union([t.Literal(false), t.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            expiresAt: t.String(),
            maxUses: t.Number(),
            name: t.Optional(t.String()),
            publicId: t.String(),
            role: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { name: t.Optional(t.String()), publicId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { nextConcurrentBuilds: t.Number(), previousConcurrentBuilds: t.Number() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
            trial: t.Optional(
              t.Union([t.Object({ end: t.Number(), start: t.Number() }), t.Null()]),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            convertedFromTrial: t.Union([t.Literal(false), t.Literal(true)]),
            invoiceId: t.String(),
            plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { inviteCode: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { name: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            name: t.Optional(t.String()),
            actorId: t.String({ description: 'Okta user id.' }),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            decision: t.UnionEnum(['keep_on', 'turn_off'], { default: undefined }),
            version: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { acceptanceId: t.String(), termsVersion: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { consent: t.UnionEnum(['granted', 'refused'], { default: undefined }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            remoteCaching: t.Optional(
              t.Object(
                { enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) },
                { description: 'Represents configuration for remote caching' },
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { deletedCount: t.Number() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { enabled: t.UnionEnum(['default', 'off', 'on'], { default: undefined }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            scope: t.UnionEnum(['dashboard', 'log-drains'], { default: undefined }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.Object({ accessGroupId: t.String() }),
                  t.Object({
                    teamPermissions: t.Optional(
                      t.Array(
                        t.UnionEnum(
                          [
                            'AiGatewayBudgetManager',
                            'AiGatewayCredits',
                            'AiGatewaySettings',
                            'AiGatewayTranscriptsManager',
                            'AiGatewayTranscriptsViewer',
                            'AiGatewayUser',
                            'ConnectorManager',
                            'CreateProject',
                            'EnvVariableManager',
                            'EnvironmentManager',
                            'FullProductionDeployment',
                            'IntegrationManager',
                            'OrgAdmin',
                            'OrgViewer',
                            'UsageViewer',
                            'V0Builder',
                            'V0Chatter',
                            'V0Viewer',
                            'WorkflowDecryptor',
                          ],
                          { default: undefined },
                        ),
                      ),
                    ),
                    teamRoles: t.Array(
                      t.UnionEnum(
                        [
                          'BILLING',
                          'CONTRIBUTOR',
                          'DEVELOPER',
                          'MEMBER',
                          'OWNER',
                          'SECURITY',
                          'VIEWER',
                          'VIEWER_FOR_PLUS',
                        ],
                        { default: undefined },
                      ),
                    ),
                  }),
                  t.UnionEnum(
                    [
                      'BILLING',
                      'CONTRIBUTOR',
                      'DEVELOPER',
                      'MEMBER',
                      'OWNER',
                      'SECURITY',
                      'VIEWER',
                      'VIEWER_FOR_PLUS',
                    ],
                    { default: undefined },
                  ),
                ]),
              ),
            ),
            previous: t.Optional(
              t.Record(
                t.String(),
                t.Union([
                  t.Object({ accessGroupId: t.String() }),
                  t.Object({
                    teamPermissions: t.Optional(
                      t.Array(
                        t.UnionEnum(
                          [
                            'AiGatewayBudgetManager',
                            'AiGatewayCredits',
                            'AiGatewaySettings',
                            'AiGatewayTranscriptsManager',
                            'AiGatewayTranscriptsViewer',
                            'AiGatewayUser',
                            'ConnectorManager',
                            'CreateProject',
                            'EnvVariableManager',
                            'EnvironmentManager',
                            'FullProductionDeployment',
                            'IntegrationManager',
                            'OrgAdmin',
                            'OrgViewer',
                            'UsageViewer',
                            'V0Builder',
                            'V0Chatter',
                            'V0Viewer',
                            'WorkflowDecryptor',
                          ],
                          { default: undefined },
                        ),
                      ),
                    ),
                    teamRoles: t.Array(
                      t.UnionEnum(
                        [
                          'BILLING',
                          'CONTRIBUTOR',
                          'DEVELOPER',
                          'MEMBER',
                          'OWNER',
                          'SECURITY',
                          'VIEWER',
                          'VIEWER_FOR_PLUS',
                        ],
                        { default: undefined },
                      ),
                    ),
                  }),
                  t.UnionEnum(
                    [
                      'BILLING',
                      'CONTRIBUTOR',
                      'DEVELOPER',
                      'MEMBER',
                      'OWNER',
                      'SECURITY',
                      'VIEWER',
                      'VIEWER_FOR_PLUS',
                    ],
                    { default: undefined },
                  ),
                ]),
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { domain: t.String(), ips: t.Array(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { tokenTypes: t.Array(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            exportId: t.String(),
            filters: t.Optional(
              t.Object({
                alertGroupId: t.Optional(t.String()),
                projectIds: t.Optional(t.Array(t.String())),
                types: t.Optional(t.Array(t.String())),
              }),
            ),
            format: t.String(),
            from: t.Number(),
            to: t.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { fileId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { slug: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            slug: t.Optional(t.String()),
            actorId: t.String({ description: 'Okta user id.' }),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            sampling: t.Optional(
              t.Array(
                t.Object({
                  env: t.Optional(t.UnionEnum(['preview', 'production'], { default: undefined })),
                  rate: t.Number(),
                  requestPath: t.Optional(t.String()),
                  type: t.Literal('head_sampling'),
                }),
              ),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { reason: t.Literal('limits-exceeded') },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { organizationId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { organizationId: t.String(), teamIds: t.Array(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { teamName: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            actorId: t.Optional(t.String()),
            actorName: t.Optional(
              t.String({ description: 'Human-readable admin who performed the removal.' }),
            ),
            actorType: t.Optional(t.UnionEnum(['admin', 'user'], { default: undefined })),
            reason: t.Optional(t.String()),
            recoveryCodes: t.Number(),
            totp: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { deletedAt: t.Optional(t.Union([t.Number(), t.Null()])), username: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deletedAt: t.Optional(t.Union([t.Number(), t.Null()])),
            username: t.String(),
            actorId: t.String({ description: 'Okta user id.' }),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { username: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { teamName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { teamId: t.String(), teamName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { actorId: t.String(), actorType: t.Literal('admin'), reason: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { actorId: t.String(), actorType: t.Literal('admin') },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            actorId: t.String(),
            actorType: t.Literal('admin'),
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            actorId: t.String(),
            actorType: t.Literal('admin'),
            autoBlockPrevented: t.Union([t.Literal(false), t.Literal(true)]),
            preventUntil: t.Optional(t.Number()),
            reason: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            scope: t.UnionEnum(['default', 'organization', 'team'], { default: undefined }),
            scopeId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            flowId: t.Optional(t.String()),
            loginSessionId: t.Optional(t.String()),
            method: t.UnionEnum(['email-otp', 'recovery-code', 'totp', 'webauthn'], {
              default: undefined,
            }),
            reason: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            allowedMethods: t.Array(
              t.UnionEnum(['recovery-code', 'totp', 'webauthn'], { default: undefined }),
            ),
            firstFactor: t.String(),
            flowId: t.String(),
            loginSessionId: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            action: t.UnionEnum(
              [
                'add-passkey',
                'add-totp',
                'admin-remove',
                'disable',
                'enable',
                'regenerate-recovery-codes',
                'remove-passkey',
              ],
              { default: undefined },
            ),
            reason: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            method: t.Optional(
              t.UnionEnum(['passkey', 'self_serve_recovery', 'totp', 'user_disabled'], {
                default: undefined,
              }),
            ),
            next: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              totpVerified: t.Union([t.Literal(false), t.Literal(true)]),
            }),
            previous: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              totpVerified: t.Union([t.Literal(false), t.Literal(true)]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            context: t.Optional(
              t.UnionEnum(['login', 'sudo'], {
                description: 'Absent on events predating the field; those were all logins.',
                default: undefined,
              }),
            ),
            remaining: t.Number(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { mfaEnabled: t.Union([t.Literal(false), t.Literal(true)]) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            mfa: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              totpVerified: t.Union([t.Literal(false), t.Literal(true)]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            totpVerified: t.Union([t.Literal(false), t.Literal(true)]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              totpVerified: t.Union([t.Literal(false), t.Literal(true)]),
            }),
            previous: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              totpVerified: t.Union([t.Literal(false), t.Literal(true)]),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            decision: t.Object({
              authoritative: t.Union([t.Literal(false), t.Literal(true)]),
              basis: t.UnionEnum(['gmail', 'none', 'workspace-mx'], { default: undefined }),
              emailDomain: t.String(),
              emailVerified: t.Union([t.Literal(false), t.Literal(true)]),
              hostedDomainMatch: t.Union([t.Literal(false), t.Literal(true)]),
              mxOutcome: t.UnionEnum(['google', 'lookup-error', 'non-google', 'not-checked'], {
                default: undefined,
              }),
            }),
            outcome: t.UnionEnum(['account-matched', 'linking-required'], { default: undefined }),
            provider: t.Literal('google'),
            providerSubjectId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { email: t.String(), prevEmail: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            email: t.String(),
            prevEmail: t.String(),
            actorId: t.String({ description: 'Okta user id.' }),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            username: t.String(),
            actorId: t.String({ description: 'Okta user id.' }),
            actorName: t.Optional(t.String()),
            actorType: t.Literal('admin'),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { projectId: t.String(), projectName: t.String(), repositoryName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            digest: t.String(),
            projectId: t.String(),
            projectName: t.String(),
            reference: t.String(),
            repositoryName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            reference: t.String(),
            repositoryName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            repositoryName: t.String(),
            sharedWithTeamId: t.String(),
            sharedWithTeamSlug: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            repositoryName: t.String(),
            sharedWithTeamId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            public: t.Union([t.Literal(false), t.Literal(true)]),
            repositoryName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            projectId: t.String(),
            projectName: t.String(),
            removedTeamIds: t.Array(t.String()),
            repositoryName: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { ruleName: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            nextProjectCount: t.Union([t.Number(), t.Null()]),
            previousProjectCount: t.Union([t.Number(), t.Null()]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { customAlertTitle: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alertType: t.String(),
            groupId: t.String(),
            projectId: t.String(),
            severity: t.Optional(t.String()),
            detectionCount: t.Number(),
            detections: t.Array(
              t.Object({ alertId: t.String(), startedAt: t.Number(), title: t.String() }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alertType: t.String(),
            groupId: t.String(),
            projectId: t.String(),
            severity: t.Optional(t.String()),
            destinations: t.Object({
              email: t.Optional(t.Literal(true)),
              inApp: t.Optional(t.Literal(true)),
              push: t.Optional(t.Literal(true)),
              slack: t.Optional(
                t.Array(
                  t.Object({
                    channelId: t.String(),
                    configurationId: t.Optional(t.String()),
                    slackWorkspaceId: t.String(),
                  }),
                ),
              ),
              unavailable: t.Optional(
                t.Array(t.UnionEnum(['slack', 'webhooks'], { default: undefined })),
              ),
              webhooks: t.Optional(
                t.Array(t.Object({ integration: t.Optional(t.String()), webhookId: t.String() })),
              ),
            }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alertType: t.String(),
            groupId: t.String(),
            projectId: t.String(),
            severity: t.Optional(t.String()),
            destinations: t.Object({
              email: t.Optional(t.Literal(true)),
              inApp: t.Optional(t.Literal(true)),
              push: t.Optional(t.Literal(true)),
              slack: t.Optional(
                t.Array(
                  t.Object({
                    channelId: t.String(),
                    configurationId: t.Optional(t.String()),
                    slackWorkspaceId: t.String(),
                  }),
                ),
              ),
              unavailable: t.Optional(
                t.Array(t.UnionEnum(['slack', 'webhooks'], { default: undefined })),
              ),
              webhooks: t.Optional(
                t.Array(t.Object({ integration: t.Optional(t.String()), webhookId: t.String() })),
              ),
            }),
            title: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            alertType: t.String(),
            groupId: t.String(),
            projectId: t.String(),
            severity: t.Optional(t.String()),
            alertId: t.String(),
            resolvedAt: t.Optional(t.Number()),
            startedAt: t.Number(),
            title: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            enabled: t.Union([t.Literal(false), t.Literal(true)]),
            organizationId: t.Optional(t.String()),
            repository: t.Optional(t.String()),
            repositoryId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            ciEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            organizationId: t.String(),
            repository: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            commitSha: t.String(),
            invocationId: t.String(),
            organizationId: t.String(),
            pullRequestNumber: t.Number(),
            repository: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            analysisId: t.String(),
            commitSha: t.String(),
            organizationId: t.String(),
            repository: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            protectedProjectCount: t.Number(),
            protectionEnabled: t.Union([t.Literal(false), t.Literal(true)]),
            vulnerabilities: t.Array(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configuration: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            peering: t.Object({
              accountId: t.String(),
              id: t.String(),
              region: t.String(),
              vpcId: t.String(),
            }),
            team: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configuration: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            peering: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            team: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            configuration: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            newName: t.Optional(t.String()),
            peering: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
            team: t.Object({ id: t.String(), name: t.String() }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            cadence: t.UnionEnum(['monthly', 'weekly'], { default: undefined }),
            projectIds: t.Array(t.String()),
            team: t.Object({ id: t.String(), name: t.Optional(t.String()) }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { tier: t.UnionEnum(['plus', 'pro'], { default: undefined }) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { id: t.String(), url: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { chatId: t.String(), chatTitle: t.Optional(t.String()) },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            chatId: t.String(),
            events: t.Array(
              t.Object({
                cacheCreationInputTokens: t.Number(),
                cacheReadInputTokens: t.Number(),
                eventId: t.String(),
                inputTokens: t.Number(),
                modelId: t.String(),
                outputTokens: t.Number(),
                timestamp: t.String(),
                totalTokens: t.Number(),
              }),
            ),
            inputTokens: t.Number(),
            messageId: t.String(),
            model: t.String(),
            outputTokens: t.Number(),
            timestamp: t.Number(),
            useCase: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { chatId: t.String(), chatTitle: t.Optional(t.String()), messageId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Union([
              t.Object({
                access: t.UnionEnum(['default', 'none', 'unlimited'], { default: undefined }),
              }),
              t.Object({ access: t.Literal('limited'), limit: t.String() }),
            ]),
            previous: t.Union([
              t.Object({
                access: t.UnionEnum(['default', 'none', 'unlimited'], { default: undefined }),
              }),
              t.Object({ access: t.Literal('limited'), limit: t.String() }),
            ]),
            userId: t.String(),
            userName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Union([
              t.Object({
                access: t.UnionEnum(['default', 'none', 'unlimited'], { default: undefined }),
              }),
              t.Object({ access: t.Literal('limited'), limit: t.String() }),
            ]),
            previous: t.Union([
              t.Object({
                access: t.UnionEnum(['default', 'none', 'unlimited'], { default: undefined }),
              }),
              t.Object({ access: t.Literal('limited'), limit: t.String() }),
            ]),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            deploymentId: t.String(),
            projectId: t.String(),
            projectName: t.Optional(t.String()),
            runId: t.String(),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            next: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              issuerUrls: t.Array(t.String()),
            }),
            previous: t.Object({
              enabled: t.Union([t.Literal(false), t.Literal(true)]),
              issuerUrls: t.Array(t.String()),
            }),
            scope: t.UnionEnum(['organization', 'team'], { default: undefined }),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            app: t.Optional(
              t.Object(
                {
                  clientAuthenticationUsed: t.Object({
                    method: t.UnionEnum(
                      [
                        'client_secret_basic',
                        'client_secret_jwt',
                        'client_secret_post',
                        'none',
                        'oidc_token',
                        'private_key_jwt',
                      ],
                      { default: undefined },
                    ),
                    secretId: t.Optional(t.String()),
                  }),
                  clientId: t.String(),
                  name: t.String({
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
            appName: t.String({
              description:
                "the app's name at the time the event was published (it could have changed since then)",
            }),
            atTTL: t.Number({ description: 'access_token TTL' }),
            authMethod: t.UnionEnum(
              [
                'app',
                'apple',
                'bitbucket',
                'chatgpt',
                'claude',
                'email',
                'emu',
                'github',
                'github-webhook',
                'gitlab',
                'google',
                'invite',
                'manual',
                'otp',
                'passkey',
                'saml',
                'sms',
                'token-exchange-oidc',
              ],
              { default: undefined },
            ),
            geolocation: t.Optional(
              t.Union([
                t.Object(
                  {
                    city: t.Optional(t.Object({ names: t.Object({ en: t.String() }) })),
                    country: t.Object({ names: t.Object({ en: t.String() }) }),
                    most_specific_subdivision: t.Optional(
                      t.Object({ names: t.Object({ en: t.String() }) }),
                    ),
                    regionName: t.Optional(t.String()),
                  },
                  {
                    description:
                      'optional since entries prior to 2026-04-23 do not contain this field',
                  },
                ),
                t.Null(),
              ]),
            ),
            grantType: t.UnionEnum(
              [
                'authorization_code',
                'urn:ietf:params:oauth:grant-type:device_code',
                'urn:ietf:params:oauth:grant-type:token-exchange',
              ],
              { default: undefined },
            ),
            includesRefreshToken: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description: 'optional since entries prior to 2025-10-13 do not contain this field',
              }),
            ),
            ip: t.Optional(
              t.Union([
                t.String({
                  description:
                    'optional since entries prior to 2026-04-23 do not contain this field',
                }),
                t.Null(),
              ]),
            ),
            issuerUrl: t.Optional(
              t.String({
                description:
                  'OIDC issuer (`iss`) of the token that authenticated the request. Present for OIDC-authenticated flows: the token-exchange grant, or `client_credentials` with the `oidc_token` client-authentication method.',
              }),
            ),
            oidcSubject: t.Optional(
              t.String({
                description:
                  '`sub` claim of the OIDC token. Present for OIDC-authenticated flows (see {@link issuerUrl}).',
              }),
            ),
            policyId: t.Optional(
              t.String({
                description:
                  'ID of the OIDC-exchange policy that authorized a token-exchange grant. Absent for the `client_credentials` + `oidc_token` flow, which matches an app `oidcProviders` entry rather than a policy.',
              }),
            ),
            publicId: t.Optional(
              t.String({
                description: 'optional since entries prior to 2025-10-13 do not contain this field',
              }),
            ),
            refreshTokenPrefix: t.Optional(
              t.Literal('vcr_', {
                description:
                  'optional; only present when a refresh token was issued (offline_access).',
              }),
            ),
            refreshTokenPublicId: t.Optional(
              t.String({
                description:
                  'optional; only present when a refresh token was issued (offline_access).',
              }),
            ),
            refreshTokenSuffix: t.Optional(
              t.String({
                description:
                  'optional; only present when a refresh token was issued (offline_access).',
              }),
            ),
            rtTTL: t.Optional(t.Number({ description: 'refresh_token TTL' })),
            scope: t.String(),
            sessionId: t.Optional(
              t.String({
                description: 'optional since entries prior to 2025-10-13 do not contain this field',
              }),
            ),
            tokenPrefix: t.Optional(
              t.Literal('vca_', {
                description: 'optional since entries prior to 2026-04-23 do not contain this field',
              }),
            ),
            tokenSuffix: t.Optional(
              t.String({
                description: 'optional since entries prior to 2026-04-23 do not contain this field',
              }),
            ),
            userAgent: t.Optional(
              t.String({
                description: 'optional since entries prior to 2026-04-23 do not contain this field',
              }),
            ),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          { domain: t.String(), projectId: t.String() },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            policy: t.Object(
              {
                claims: t.Array(
                  t.Object(
                    {
                      name: t.String(),
                      values: t.Array(
                        t.Object({
                          value: t.String(),
                          wildcards: t.Union([t.Literal(false), t.Literal(true)]),
                        }),
                      ),
                    },
                    { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                  ),
                  { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                ),
                clientId: t.String(),
                createdAt: t.Number({ description: 'Creation time (epoch ms).' }),
                issuerUrl: t.String(),
                name: t.Union([
                  t.String({ description: 'Human-readable policy name, or `null` when unnamed.' }),
                  t.Null(),
                ]),
                permissions: t.Array(t.String(), {
                  description:
                    "Permission boundary (`['*']` = the app's full declared permissions).",
                }),
                policyId: t.String(),
                resources: t.Union([
                  t.Object(
                    { projectIds: t.Array(t.String()) },
                    { description: 'Resource boundary, or `null` when the policy has none.' },
                  ),
                  t.Null(),
                ]),
                teamId: t.String(),
                updatedAt: t.Number({ description: 'Last-update time (epoch ms).' }),
              },
              {
                description:
                  "A full point-in-time snapshot of an OIDC exchange policy, captured on every lifecycle event so the audit trail records exactly what the policy looked like. Mirrors the management endpoints' public response shape.",
              },
            ),
            appName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            after: t.Object(
              {
                claims: t.Array(
                  t.Object(
                    {
                      name: t.String(),
                      values: t.Array(
                        t.Object({
                          value: t.String(),
                          wildcards: t.Union([t.Literal(false), t.Literal(true)]),
                        }),
                      ),
                    },
                    { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                  ),
                  { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                ),
                clientId: t.String(),
                createdAt: t.Number({ description: 'Creation time (epoch ms).' }),
                issuerUrl: t.String(),
                name: t.Union([
                  t.String({ description: 'Human-readable policy name, or `null` when unnamed.' }),
                  t.Null(),
                ]),
                permissions: t.Array(t.String(), {
                  description:
                    "Permission boundary (`['*']` = the app's full declared permissions).",
                }),
                policyId: t.String(),
                resources: t.Union([
                  t.Object(
                    { projectIds: t.Array(t.String()) },
                    { description: 'Resource boundary, or `null` when the policy has none.' },
                  ),
                  t.Null(),
                ]),
                teamId: t.String(),
                updatedAt: t.Number({ description: 'Last-update time (epoch ms).' }),
              },
              {
                description:
                  "A full point-in-time snapshot of an OIDC exchange policy, captured on every lifecycle event so the audit trail records exactly what the policy looked like. Mirrors the management endpoints' public response shape.",
              },
            ),
            before: t.Object(
              {
                claims: t.Array(
                  t.Object(
                    {
                      name: t.String(),
                      values: t.Array(
                        t.Object({
                          value: t.String(),
                          wildcards: t.Union([t.Literal(false), t.Literal(true)]),
                        }),
                      ),
                    },
                    { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                  ),
                  { description: 'Claim matchers an OIDC token must satisfy to use the policy.' },
                ),
                clientId: t.String(),
                createdAt: t.Number({ description: 'Creation time (epoch ms).' }),
                issuerUrl: t.String(),
                name: t.Union([
                  t.String({ description: 'Human-readable policy name, or `null` when unnamed.' }),
                  t.Null(),
                ]),
                permissions: t.Array(t.String(), {
                  description:
                    "Permission boundary (`['*']` = the app's full declared permissions).",
                }),
                policyId: t.String(),
                resources: t.Union([
                  t.Object(
                    { projectIds: t.Array(t.String()) },
                    { description: 'Resource boundary, or `null` when the policy has none.' },
                  ),
                  t.Null(),
                ]),
                teamId: t.String(),
                updatedAt: t.Number({ description: 'Last-update time (epoch ms).' }),
              },
              {
                description:
                  "A full point-in-time snapshot of an OIDC exchange policy, captured on every lifecycle event so the audit trail records exactly what the policy looked like. Mirrors the management endpoints' public response shape.",
              },
            ),
            appName: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            createdByParentTeamId: t.Optional(t.String()),
            expiresAt: t.Optional(
              t.Number({
                description: 'Unix epoch milliseconds. Absent when the token never expires.',
              }),
            ),
            geolocation: t.Optional(
              t.Union([
                t.Object({
                  city: t.Optional(t.Object({ names: t.Object({ en: t.String() }) })),
                  country: t.Object({ names: t.Object({ en: t.String() }) }),
                  most_specific_subdivision: t.Optional(
                    t.Object({ names: t.Object({ en: t.String() }) }),
                  ),
                  regionName: t.Optional(t.String()),
                }),
                t.Null(),
              ]),
            ),
            hasAuthorizationDetails: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description: 'Whether the token was issued with RFC 9396 authorization details.',
              }),
            ),
            ip: t.Optional(t.Union([t.String(), t.Null()])),
            organizationScope: t.Optional(
              t.Union([t.Literal(false), t.Literal(true)], {
                description:
                  'Present when the token is also scoped to the Organization backing team, granting OrgAdmin access to child teams after the Organization enforces SSO.',
              }),
            ),
            origin: t.UnionEnum(
              [
                'app',
                'apple',
                'bitbucket',
                'chatgpt',
                'claude',
                'email',
                'emu',
                'github',
                'github-webhook',
                'gitlab',
                'google',
                'invite',
                'manual',
                'otp',
                'passkey',
                'saml',
                'sms',
                'token-exchange-oidc',
              ],
              {
                description:
                  "How the token was issued. Always `'manual'` for explicit PAT creation.",
                default: undefined,
              },
            ),
            projectId: t.Optional(
              t.String({ description: "Present when `scope` is `'project'`." }),
            ),
            projectName: t.Optional(
              t.String({ description: "Present when `scope` is `'project'`." }),
            ),
            projectScope: t.Optional(
              t.UnionEnum(['account', 'project-only'], {
                description: "Present when `scope` is `'project'`.",
                default: undefined,
              }),
            ),
            reqId: t.Optional(t.String()),
            reqUrl: t.Optional(t.String()),
            scope: t.UnionEnum(['project', 'team', 'user'], {
              description:
                "Scope of the token: - `'user'`: full-account token (not tied to any team). - `'team'`: scoped to a single team. - `'project'`: scoped to a single project within a team.",
              default: undefined,
            }),
            source: t.Optional(t.Literal('v0')),
            teamId: t.Optional(
              t.String({ description: "Present when `scope` is `'team'` or `'project'`." }),
            ),
            teamSlug: t.Optional(
              t.String({ description: "Present when `scope` is `'team'` or `'project'`." }),
            ),
            tokenId: t.String({ description: "The token's public ID." }),
            tokenName: t.String({ description: 'User-supplied name of the token.' }),
            tokenPrefix: t.Optional(
              t.Literal('vcp_', {
                description:
                  'The token prefix used when showing a safe checksum-style fingerprint.',
              }),
            ),
            tokenSuffix: t.Optional(t.String({ description: 'The token checksum suffix.' })),
            userAgent: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            actorTokenId: t.String({ description: "The token's public ID." }),
            createdByParentTeamId: t.Optional(t.String()),
            expired: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            geolocation: t.Optional(
              t.Union([
                t.Object({
                  city: t.Optional(t.Object({ names: t.Object({ en: t.String() }) })),
                  country: t.Object({ names: t.Object({ en: t.String() }) }),
                  most_specific_subdivision: t.Optional(
                    t.Object({ names: t.Object({ en: t.String() }) }),
                  ),
                  regionName: t.Optional(t.String()),
                }),
                t.Null(),
              ]),
            ),
            ip: t.Optional(t.Union([t.String(), t.Null()])),
            leaked: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            logoutSource: t.Optional(t.UnionEnum(['v0', 'vercel'], { default: undefined })),
            origin: t.Optional(
              t.UnionEnum(
                [
                  'app',
                  'apple',
                  'bitbucket',
                  'chatgpt',
                  'claude',
                  'email',
                  'emu',
                  'github',
                  'github-webhook',
                  'gitlab',
                  'google',
                  'invite',
                  'manual',
                  'otp',
                  'passkey',
                  'saml',
                  'sms',
                  'token-exchange-oidc',
                ],
                { default: undefined },
              ),
            ),
            reason: t.Optional(t.Literal('logout')),
            reqId: t.Optional(t.String()),
            reqUrl: t.Optional(t.String()),
            revoked: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
            scope: t.Optional(t.UnionEnum(['project', 'team', 'user'], { default: undefined })),
            source: t.Optional(t.Literal('v0')),
            teamId: t.Optional(t.String()),
            tokenId: t.String(),
            tokenName: t.String(),
            tokenType: t.String(),
            userAgent: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
        t.Object(
          {
            actorTokenId: t.String({ description: "The token's public ID." }),
            deletedCount: t.Number(),
            geolocation: t.Optional(
              t.Union([
                t.Object({
                  city: t.Optional(t.Object({ names: t.Object({ en: t.String() }) })),
                  country: t.Object({ names: t.Object({ en: t.String() }) }),
                  most_specific_subdivision: t.Optional(
                    t.Object({ names: t.Object({ en: t.String() }) }),
                  ),
                  regionName: t.Optional(t.String()),
                }),
                t.Null(),
              ]),
            ),
            ip: t.Optional(t.Union([t.String(), t.Null()])),
            reqId: t.Optional(t.String()),
            reqUrl: t.Optional(t.String()),
            userAgent: t.Optional(t.String()),
          },
          { description: 'The payload of the event, if requested.' },
        ),
      ]),
    ),
    principal: t.Optional(
      t.Union([
        t.Object(
          {
            avatar: t.String(),
            email: t.String(),
            slug: t.Optional(t.String()),
            type: t.Optional(t.Literal('user')),
            uid: t.String(),
            username: t.String(),
          },
          { description: 'Metadata for {@link principalId}.' },
        ),
        t.Object(
          {
            clientId: t.String({
              description: 'The OAuth 2.0 client ID, which may be a CIMD URL.',
            }),
            id: t.Optional(
              t.String({
                description: 'The backing Vercel App ID. When absent, defaults to `clientId`.',
              }),
            ),
            name: t.String(),
            type: t.Literal('app'),
          },
          { description: 'Metadata for {@link principalId}.' },
        ),
        t.Object(
          {
            avatar: t.Optional(t.String()),
            id: t.String({ description: 'The OAuth2 integration ID.' }),
            name: t.String(),
            slug: t.Optional(t.String()),
            type: t.Literal('integration'),
          },
          { description: 'Metadata for {@link principalId}.' },
        ),
        t.Object(
          {
            email: t.Optional(t.String()),
            id: t.String(),
            name: t.String(),
            type: t.Literal('external'),
          },
          { description: 'Metadata for {@link principalId}.' },
        ),
        t.Object(
          { type: t.Literal('system') },
          { description: 'Metadata for {@link principalId}.' },
        ),
      ]),
    ),
    principalId: t.String({
      description:
        'The ID of the principal who generated the event. The principal is typically a user, but it could also be an app, an integration, etc. The principal may have delegated its authority to an acting party, and so {@link viaIds} should be checked as well.',
    }),
    requestId: t.Optional(t.String()),
    sessionId: t.Optional(
      t.String({
        description:
          "The ID of the session that the principal's token belongs to, when it belongs to one.",
      }),
    ),
    summary: t.Optional(
      t.String({
        description: 'Compact activity-feed text, when the event has additional details.',
      }),
    ),
    text: t.String({
      example: 'You logged in via GitHub',
      description: 'The human-readable text of the Event.',
    }),
    tokenId: t.Optional(
      t.String({
        description:
          'The public ID of the token that the principal authenticated with, when the request behind this event carried one.',
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'access-group-created',
          'access-group-deleted',
          'access-group-project-updated',
          'access-group-updated',
          'access-group-user-added',
          'access-group-user-removed',
          'admin-agentic-provisioning-account-unlinked',
          'admin-observability-disabled',
          'admin-plan-updated',
          'admin-preview-deployment-suffix-clear',
          'admin-project-transfer-request-canceled',
          'admin-saml-idp-material-deleted',
          'admin-saml-idp-material-set',
          'admin-saml-sp-signing-key-created',
          'admin-saml-sp-signing-key-updated',
          'admin-secondary-email-added',
          'admin-secondary-email-removed',
          'admin-team-name-update',
          'admin-team-slug-update',
          'admin-user-delete',
          'admin-user-primary-email-updated',
          'admin-username-updated',
          'agentic-provisioning-account-blocked',
          'agentic-provisioning-account-linked',
          'agentic-provisioning-account-relinked',
          'agentic-provisioning-account-unlinked',
          'agentic-provisioning-credentials-rotated',
          'agentic-provisioning-plan-changed',
          'agentic-provisioning-team-created',
          'ai-agent-usage-billing',
          'ai-agent-usage-billing-consent',
          'ai-alert-investigation',
          'ai-code-review',
          'ai-gateway-access-policy-created',
          'ai-gateway-access-policy-deleted',
          'ai-gateway-access-policy-member-added',
          'ai-gateway-access-policy-member-removed',
          'ai-gateway-access-policy-updated',
          'ai-gateway-api-key-created',
          'ai-gateway-api-key-deleted',
          'ai-gateway-api-key-quota-updated',
          'ai-gateway-auto-reload-updated',
          'ai-gateway-budget-default-updated',
          'ai-gateway-byok-credential-created',
          'ai-gateway-byok-credential-deleted',
          'ai-gateway-byok-credential-updated',
          'ai-gateway-byok-model-mappings-updated',
          'ai-gateway-credits-purchased',
          'ai-gateway-guardrails-updated',
          'ai-gateway-headquarters-updated',
          'ai-gateway-hipaa-compliance-toggled',
          'ai-gateway-inference-hooks-endpoint-updated',
          'ai-gateway-inference-hooks-headers-cleared',
          'ai-gateway-inference-hooks-headers-updated',
          'ai-gateway-inference-hooks-previous-signing-secret-retired',
          'ai-gateway-inference-hooks-removed',
          'ai-gateway-inference-hooks-settings-updated',
          'ai-gateway-inference-hooks-signing-secret-created',
          'ai-gateway-inference-hooks-signing-secret-rotated',
          'ai-gateway-inference-hooks-toggled',
          'ai-gateway-inference-regions-updated',
          'ai-gateway-member-budget-changes',
          'ai-gateway-model-allowlist-models-updated',
          'ai-gateway-model-allowlist-toggled',
          'ai-gateway-model-catalog-alert-settings-updated',
          'ai-gateway-private-model-created',
          'ai-gateway-private-model-deleted',
          'ai-gateway-private-model-updated',
          'ai-gateway-private-provider-created',
          'ai-gateway-private-provider-deleted',
          'ai-gateway-private-provider-updated',
          'ai-gateway-prompt-training-opt-out-toggled',
          'ai-gateway-provider-allowlist-providers-updated',
          'ai-gateway-provider-allowlist-toggled',
          'ai-gateway-rule-created',
          'ai-gateway-rule-deleted',
          'ai-gateway-rule-updated',
          'ai-gateway-scope-budget-updated',
          'ai-gateway-system-credential-fallback-opt-out-toggled',
          'ai-gateway-transcripts-default-disabled',
          'ai-gateway-transcripts-default-enabled',
          'ai-gateway-transcripts-disabled',
          'ai-gateway-transcripts-enabled',
          'ai-gateway-transcripts-retention-updated',
          'ai-gateway-virtual-model-config-archived',
          'ai-gateway-virtual-model-config-created',
          'ai-gateway-virtual-model-config-deleted',
          'ai-gateway-virtual-model-config-restored',
          'ai-gateway-virtual-model-config-updated',
          'ai-gateway-zero-data-retention-toggled',
          'ai-omniagent',
          'ai-security-review',
          'ai-verification',
          'alert-group-detected',
          'alert-group-investigation-completed',
          'alert-group-published',
          'alert-investigation-project-allowlist-updated',
          'alert-resolved',
          'alert-rule-created',
          'alert-rule-deleted',
          'alert-rule-updated',
          'alias',
          'alias-chown',
          'alias-delete',
          'alias-invite-created',
          'alias-invite-joined',
          'alias-invite-revoked',
          'alias-protection-bypass-created',
          'alias-protection-bypass-exception',
          'alias-protection-bypass-regenerated',
          'alias-protection-bypass-revoked',
          'alias-system',
          'alias-user-scoped-access-denied',
          'alias-user-scoped-access-granted',
          'alias-user-scoped-access-requested',
          'alias-user-scoped-access-revoked',
          'aliases-assigned',
          'attack-mode-disabled',
          'attack-mode-enabled',
          'audit-log-export-downloaded',
          'audit-log-export-requested',
          'authorization-session-created',
          'authorization-session-revoked',
          'authorize-git-deployment',
          'auto-expose-system-envs',
          'avatar',
          'billing-settings-updated',
          'bulk-redirects-settings-updated',
          'bulk-redirects-version-promoted',
          'bulk-redirects-version-restored',
          'cert',
          'cert-autorenew',
          'cert-chown',
          'cert-clone',
          'cert-delete',
          'cert-renew',
          'cert-replace',
          'cert-system-create',
          'code-owners-assume-owners',
          'code-owners-config-updated',
          'compliance-document-downloaded',
          'compliance-document-previewed',
          'compliance-documents-bulk-downloaded',
          'concurrent-builds-update',
          'connect-approve-connector-request',
          'connect-attach-project',
          'connect-bitbucket',
          'connect-bitbucket-app',
          'connect-branding-updated',
          'connect-cancel-mcp-event-subscription',
          'connect-configuration-created',
          'connect-configuration-deleted',
          'connect-configuration-link-updated',
          'connect-configuration-linked',
          'connect-configuration-unlinked',
          'connect-configuration-updated',
          'connect-create-connector',
          'connect-create-mcp-event-subscription',
          'connect-delete-connector',
          'connect-delete-connector-request',
          'connect-delete-installation',
          'connect-detach-project',
          'connect-github',
          'connect-github-custom-host',
          'connect-github-limited',
          'connect-gitlab',
          'connect-gitlab-app',
          'connect-import-tokens',
          'connect-provision-connector-request',
          'connect-reject-connector-request',
          'connect-revoke-all-tokens',
          'connect-submit-connector-request',
          'connect-update-connector',
          'connect-update-connector-request',
          'connect-update-trigger-destinations',
          'connect-upsert-installation',
          'connect-withdraw-connector-request',
          'custom-alert-created',
          'custom-alert-deleted',
          'custom-alert-updated',
          'custom-environments-settings-updated',
          'custom-metric-metadata-deleted',
          'custom-metric-metadata-updated',
          'custom-suffix-clear',
          'custom-suffix-disable',
          'custom-suffix-enable',
          'custom-suffix-pending',
          'custom-suffix-ready',
          'default-password-protection',
          'default-sso-protection',
          'deploy-hook-created',
          'deploy-hook-deduped',
          'deploy-hook-deleted',
          'deploy-hook-processed',
          'deployment',
          'deployment-check-created',
          'deployment-check-deleted',
          'deployment-check-updated',
          'deployment-chown',
          'deployment-creation-blocked',
          'deployment-delete',
          'deployment-policy-blocked',
          'deployment-protection-access-requests',
          'deployment-undeleted',
          'disabled-integration-installation-removed',
          'disconnect-bitbucket-app',
          'disconnect-github',
          'disconnect-github-custom-host',
          'disconnect-github-limited',
          'disconnect-gitlab-app',
          'dns-add',
          'dns-delete',
          'dns-record-internal',
          'dns-update',
          'dns-zonefile-import',
          'domain',
          'domain-buy',
          'domain-cdn',
          'domain-chown',
          'domain-custom-ns-change',
          'domain-delegated',
          'domain-delete',
          'domain-ech-change',
          'domain-move-in',
          'domain-move-out',
          'domain-move-out-request-sent',
          'domain-renew-change',
          'domain-service-type-updated',
          'domain-transfer-in',
          'domain-transfer-in-canceled',
          'domain-transfer-in-completed',
          'domain-zone-change',
          'domain-zone-change-internal',
          'drain-created',
          'drain-deleted',
          'drain-disabled',
          'drain-enabled',
          'drain-updated',
          'drive-created',
          'drive-deleted',
          'drive-snapshot-created',
          'drive-snapshot-deleted',
          'edge-cache-dangerously-delete-by-src-images',
          'edge-cache-dangerously-delete-by-tags',
          'edge-cache-dangerously-delete-immutable-static',
          'edge-cache-invalidate-by-src-images',
          'edge-cache-invalidate-by-tags',
          'edge-cache-purge-all',
          'edge-cache-rollback-purge',
          'edge-config-backup-restored',
          'edge-config-created',
          'edge-config-deleted',
          'edge-config-items-updated',
          'edge-config-schema-deleted',
          'edge-config-schema-updated',
          'edge-config-token-created',
          'edge-config-token-deleted',
          'edge-config-transfer-in',
          'edge-config-transfer-out',
          'edge-config-updated',
          'email',
          'email-notification-rule-removed',
          'email-notification-rule-updated',
          'emu-member-removed-unverified-domain',
          'enforce-disjunctive-production-secrets',
          'enforce-sensitive-environment-variables',
          'env-variable-add',
          'env-variable-delete',
          'env-variable-edit',
          'env-variable-masked',
          'env-variable-read',
          'env-variable-read:cli:dev',
          'env-variable-read:cli:env:add',
          'env-variable-read:cli:env:ls',
          'env-variable-read:cli:env:pull',
          'env-variable-read:cli:env:rm',
          'env-variable-read:cli:pull',
          'env-variable-read:unknown-source',
          'env-variable-read:v0:env:pull',
          'env-variable-rotated',
          'experiment-created',
          'experiment-deleted',
          'experiment-transitioned',
          'experiment-updated',
          'firewall-bypass-created',
          'firewall-bypass-deleted',
          'firewall-conditional-bypass-created',
          'firewall-conditional-bypass-deleted',
          'firewall-conditional-bypass-updated',
          'firewall-config-modified',
          'firewall-config-promoted',
          'firewall-config-removed',
          'firewall-managed-rulegroup-updated',
          'firewall-managed-ruleset-updated',
          'flag',
          'flag-archived',
          'flag-created',
          'flag-deleted',
          'flag-unarchived',
          'flag-updated',
          'flags-connection-created',
          'flags-connection-deleted',
          'flags-explorer-subscription',
          'flags-layer-created',
          'flags-layer-deleted',
          'flags-layer-updated',
          'flags-overrides-signed',
          'flags-sdk-key',
          'flags-sdk-key-added',
          'flags-sdk-key-deleted',
          'flags-sdk-key-read',
          'flags-segment',
          'flags-settings',
          'flags-transferred',
          'flat-rate-cdn-auto-upgrade-consent',
          'flat-rate-cdn-migration-opt-out',
          'git-integration-repo-push',
          'git_account_integration_link_added',
          'global-config-backup-restored',
          'global-config-created',
          'global-config-deleted',
          'global-config-items-updated',
          'global-config-schema-deleted',
          'global-config-schema-updated',
          'global-config-token-created',
          'global-config-token-deleted',
          'global-config-transfer-in',
          'global-config-transfer-out',
          'global-config-updated',
          'instant-rollback-created',
          'integration-access-token-settings-updated',
          'integration-configuration-credential-revoked',
          'integration-configuration-credential-rotated',
          'integration-configuration-owner-changed',
          'integration-configuration-scope-change-confirmed',
          'integration-configuration-transfer-in-success',
          'integration-configuration-transfer-out-success',
          'integration-configurations-disabled',
          'integration-installation-billing-plan-updated',
          'integration-installation-completed',
          'integration-installation-permission-updated',
          'integration-installation-removed',
          'integration-previous-secret-revoked',
          'integration-resource-redis-command-executed',
          'integration-resource-sql-query-executed',
          'integration-scope-changed',
          'integration-secret-rotated',
          'invoice-modified',
          'invoice-refunded',
          'kms-issuer-created',
          'kms-issuer-deleted',
          'kms-issuer-key-activated',
          'kms-issuer-key-created',
          'kms-issuer-key-revoked',
          'kms-issuer-key-rotated',
          'kms-issuer-policy-created',
          'kms-issuer-policy-deleted',
          'kms-issuer-policy-updated',
          'kms-issuer-updated',
          'log-drain-created',
          'log-drain-deleted',
          'log-drain-disabled',
          'log-drain-enabled',
          'login',
          'login-connection-linked',
          'login-connection-unlinked',
          'manual-deployment-promotion-created',
          'marketplace-auto-card-collection-updated',
          'marketplace-billing-collection-updated',
          'marketplace-flex-commit-opt-in',
          'marketplace-integration-allowlist-updated',
          'messageboard-channel-created',
          'messageboard-channel-updated',
          'messageboard-created',
          'messageboard-grant-created',
          'messageboard-grant-revoked',
          'messageboard-grant-updated',
          'messageboard-private-channel-created',
          'messageboard-private-channel-updated',
          'messageboard-private-created',
          'messageboard-private-grant-created',
          'messageboard-private-grant-revoked',
          'messageboard-private-grant-updated',
          'messageboard-private-project-granted',
          'messageboard-private-project-revoked',
          'messageboard-project-channel-created',
          'messageboard-project-created',
          'messageboard-project-granted',
          'messageboard-project-private-channel-created',
          'messageboard-project-revoked',
          'messageboard-schema-registered',
          'messageboard-visibility-updated',
          'microfrontend-group-added',
          'microfrontend-group-deleted',
          'microfrontend-group-updated',
          'microfrontend-project-added-to-group',
          'microfrontend-project-removed-from-group',
          'microfrontend-project-updated',
          'monitoring-alert-updated',
          'monitoring-disabled',
          'monitoring-enabled',
          'oauth-app-connection-created',
          'oauth-app-connection-removed',
          'oauth-app-connection-updated',
          'oauth-app-created',
          'oauth-app-deleted',
          'oauth-app-secret-deleted',
          'oauth-app-secret-generated',
          'oauth-app-token-created',
          'oauth-app-updated',
          'observability-disabled',
          'observability-enabled',
          'observability-plus-project-disabled',
          'observability-plus-project-enabled',
          'oidc-policy-created',
          'oidc-policy-deleted',
          'oidc-policy-updated',
          'oidc-policy-used-to-obtain-app-token',
          'organization-admin-grant',
          'organization-admin-invite-revoked',
          'organization-admin-removed',
          'organization-avatar-update',
          'organization-create',
          'organization-delete',
          'organization-domain-verification-created',
          'organization-domain-verification-deleted',
          'organization-domain-verification-verified',
          'organization-dsync-delete',
          'organization-dsync-group-delete',
          'organization-dsync-group-upsert',
          'organization-dsync-sync-start',
          'organization-emu-domains-merged',
          'organization-emu-team-updated',
          'organization-emu-updated',
          'organization-name-update',
          'organization-slug-update',
          'organization-sso-adopted',
          'organization-sso-deleted',
          'organization-sso-enforced',
          'organization-sso-new-teams-update',
          'organization-team-add',
          'organization-team-create',
          'organization-team-delete',
          'organization-team-dsync-update',
          'organization-team-sso-update',
          'organization-update-account-flow-dismissed',
          'organization-update-account-flow-triggered',
          'owner-blocked',
          'owner-soft-blocked',
          'owner-soft-unblocked',
          'owner-unblocked',
          'page-integrity-config-updated',
          'page-integrity-header-approved',
          'page-integrity-header-rejected',
          'page-integrity-inventory-cleared',
          'page-integrity-resource-approved',
          'page-integrity-resource-deleted',
          'page-integrity-resource-rejected',
          'page-integrity-script-approval-rule-created',
          'page-integrity-script-approval-rule-deleted',
          'passkey-created',
          'passkey-deleted',
          'passkey-updated',
          'passport-access-granted',
          'password-protection-disabled',
          'password-protection-enabled',
          'payment-method-added',
          'payment-method-default-updated',
          'payment-method-removed',
          'perimeter-created',
          'perimeter-deleted',
          'perimeter-renamed',
          'perimeter-rolled-back',
          'perimeter-updated',
          'plan',
          'preview-deployment-suffix-disabled',
          'preview-deployment-suffix-enabled',
          'preview-deployment-suffix-update',
          'privatelink-endpoint-created',
          'privatelink-endpoint-deleted',
          'privatelink-endpoint-updated',
          'production-branch-updated',
          'project-add-alias',
          'project-add-redirect',
          'project-affected-projects-deployments-updated',
          'project-alias-configured-change',
          'project-analytics-disabled',
          'project-analytics-enabled',
          'project-auto-assign-custom-production-domains-updated',
          'project-automation-bypass',
          'project-avatar-dark-mode-update',
          'project-avatar-update',
          'project-build-command-updated',
          'project-build-logs-and-source-protection-updated',
          'project-build-machine-updated',
          'project-card-widget-preference-updated',
          'project-client-cert-delete',
          'project-client-cert-upload',
          'project-connect-configurations',
          'project-consolidated-git-commit-status-updated',
          'project-created',
          'project-cron-jobs-toggled',
          'project-custom-environment-created',
          'project-custom-environment-deleted',
          'project-custom-environment-schedules-default-updated',
          'project-custom-environment-updated',
          'project-customer-success-code-visibility-updated',
          'project-delete',
          'project-deployment-policy-updated',
          'project-deployment-retention-updated',
          'project-directory-listing',
          'project-domain-deleted',
          'project-domain-moved',
          'project-domain-unverified',
          'project-domain-updated',
          'project-domain-verified',
          'project-elastic-concurrency-updated',
          'project-expiration-locked',
          'project-expiration-reached',
          'project-expiration-removed',
          'project-expiration-scheduled',
          'project-expiration-unlocked',
          'project-external-rewrite-caching-updated',
          'project-framework-updated',
          'project-function-cpu-memory',
          'project-function-failover',
          'project-function-max-duration',
          'project-function-regions',
          'project-functions-beta-updated',
          'project-functions-fluid-disabled',
          'project-functions-fluid-enabled',
          'project-git-commit-comments-toggled',
          'project-git-commit-status-toggled',
          'project-git-create-deployments-toggled',
          'project-git-credential-attestation-created',
          'project-git-credential-attestation-deleted',
          'project-git-credential-bound-created',
          'project-git-credential-bound-deleted',
          'project-git-credential-bound-updated',
          'project-git-credential-grant-attestation-revoked',
          'project-git-credential-grant-attested',
          'project-git-credential-grant-created',
          'project-git-credential-grant-deleted',
          'project-git-credential-grant-updated',
          'project-git-credential-token-minted',
          'project-git-fork-protection-updated',
          'project-git-lfs-toggled',
          'project-git-pr-comments-toggled',
          'project-git-repository-connected',
          'project-git-repository-disconnected',
          'project-git-repository-dispatch-events-toggled',
          'project-git-require-verified-commits-toggled',
          'project-ignored-build-step-updated',
          'project-install-command-updated',
          'project-member-added',
          'project-member-invited',
          'project-member-removed',
          'project-member-removed-batch',
          'project-member-updated',
          'project-move-in-success',
          'project-move-out-failed',
          'project-move-out-started',
          'project-move-out-success',
          'project-name',
          'project-node-version-updated',
          'project-oidc-issuer-mode-updated',
          'project-oidc-token-created',
          'project-options-allowlist',
          'project-output-directory-updated',
          'project-passport-updated',
          'project-password-protection',
          'project-paused',
          'project-perimeters-updated',
          'project-preview-deployment-suffix',
          'project-preview-environment-branch-tracking-updated',
          'project-prioritize-production-builds-updated',
          'project-program-enrollment-changed',
          'project-protected-sourcemaps-updated',
          'project-remove-vercel-request-headers-updated',
          'project-rollback-description-updated',
          'project-rolling-release-aborted',
          'project-rolling-release-approved',
          'project-rolling-release-completed',
          'project-rolling-release-configured',
          'project-rolling-release-continued',
          'project-rolling-release-disabled',
          'project-rolling-release-enabled',
          'project-rolling-release-paused',
          'project-rolling-release-started',
          'project-rolling-release-timer',
          'project-root-directory-updated',
          'project-routes-version-promoted',
          'project-routes-version-restored',
          'project-sandbox-config-updated',
          'project-sandbox-url-protection-updated',
          'project-skew-protection-allowed-domains-updated',
          'project-skew-protection-max-age-updated',
          'project-skew-protection-threshold-updated',
          'project-source-files-outside-root-directory-updated',
          'project-speed-insights-disabled',
          'project-speed-insights-enabled',
          'project-speed-insights-free-data-started',
          'project-sso-protection',
          'project-static-ips-updated',
          'project-transfer-request-accepted',
          'project-transfer-request-canceled',
          'project-transfer-request-created',
          'project-transfer-request-rejected',
          'project-transfer-request-rejected-by-destination',
          'project-trusted-ips',
          'project-trusted-sources',
          'project-unpaused',
          'project-web-analytics-disabled',
          'project-web-analytics-enabled',
          'protected-git-scope-added',
          'protected-git-scope-removed',
          'repository-ci-env-variable-create',
          'repository-ci-env-variable-delete',
          'repository-ci-env-variable-update',
          'runtime-cache-purge-all',
          'saml-connection-created',
          'saml-connection-deleted',
          'saml-idp-material-deleted',
          'saml-idp-material-set',
          'saml-idp-material-system-deleted',
          'saml-idp-material-system-set',
          'saml-login-provider-changed',
          'sandbox-ai-gateway-credentials-configured',
          'sandbox-alias-assigned',
          'sandbox-alias-delete',
          'sandbox-drive-created',
          'sandbox-drive-deleted',
          'sandbox-drive-snapshot-created',
          'sandbox-drive-snapshot-deleted',
          'sandbox-expiry-notification-lead-time-updated',
          'sandbox-npm-credentials-configured',
          'sandbox-processes-updated',
          'sandbox-signed-commit-identity-configured',
          'sandbox-snapshot-regions-updated',
          'scale',
          'scale-auto',
          'schedule-created',
          'schedule-deleted',
          'schedule-disabled',
          'schedule-enabled',
          'schedule-invoked',
          'schedule-updated',
          'secondary-email-added',
          'secondary-email-removed',
          'secondary-email-verified',
          'secret-add',
          'secret-delete',
          'secret-rename',
          'security-list-created',
          'security-list-deleted',
          'security-list-updated',
          'security-plus-updated',
          'set-bio',
          'set-name',
          'set-profiles',
          'set-scale',
          'shared-env-variable-create',
          'shared-env-variable-delete',
          'shared-env-variable-read',
          'shared-env-variable-repo-link',
          'shared-env-variable-repo-unlink',
          'shared-env-variable-update',
          'show-ip-addresses',
          'signup',
          'signup-via-bitbucket',
          'signup-via-github',
          'signup-via-gitlab',
          'speed-insights-settings-updated',
          'spend-created',
          'spend-deleted',
          'spend-updated',
          'sso-login',
          'startup-terms-accepted',
          'storage-accept-tos',
          'storage-access-token-set',
          'storage-accessed-data-browser',
          'storage-connect-project',
          'storage-create',
          'storage-delete',
          'storage-disconnect-project',
          'storage-disconnect-projects',
          'storage-inactive-store-deleted',
          'storage-reset-credentials',
          'storage-resource-repl-command',
          'storage-set-locked',
          'storage-transfer-in-success',
          'storage-transfer-out-success',
          'storage-transfer-request-created',
          'storage-update',
          'storage-update-project-connection',
          'storage-upgrade-project-connection-to-oidc',
          'storage-view-secret',
          'strict-connectors',
          'strict-deployment-protection-settings',
          'strict-password-protection-settings',
          'strict-shareable-links',
          'subscription-created',
          'subscription-product-added',
          'subscription-product-removed',
          'subscription-updated',
          'support-session-created',
          'team',
          'team-agent-billing-migration-decision-changed',
          'team-avatar-update',
          'team-collaboration-settings-updated',
          'team-data-cache-user-disabled-updated',
          'team-default-build-machine-updated',
          'team-default-passport-updated',
          'team-delete',
          'team-deployment-policy-updated',
          'team-deployment-storage-high-retention-opt-in',
          'team-deployment-storage-retention-opt-out',
          'team-domain-verification-created',
          'team-domain-verification-deleted',
          'team-domain-verification-verified',
          'team-email-domain-update',
          'team-emu-updated',
          'team-ended-trial',
          'team-firewall-config-modified',
          'team-firewall-config-promoted',
          'team-git-repository-dispatch-events-toggled',
          'team-git-require-verified-commits-toggled',
          'team-invite-bulk-delete',
          'team-invite-code-reset',
          'team-invite-link-created',
          'team-invite-link-deleted',
          'team-ip-blocking-rules-created',
          'team-ip-blocking-rules-removed',
          'team-member-add',
          'team-member-confirm-request',
          'team-member-decline-request',
          'team-member-delete',
          'team-member-entitlement-added',
          'team-member-entitlement-canceled',
          'team-member-entitlement-reactivated',
          'team-member-entitlement-removed',
          'team-member-join',
          'team-member-leave',
          'team-member-request-access',
          'team-member-role-update',
          'team-member-sso-authorization-attempt',
          'team-mfa-enforcement-updated',
          'team-name-update',
          'team-paid-invoice',
          'team-program-enrollment-changed',
          'team-remote-caching-purge',
          'team-remote-caching-update',
          'team-runtime-cache-updated',
          'team-saml-enforced',
          'team-saml-roles',
          'team-slug-update',
          'team-tokens-invalidated',
          'tracing-configured',
          'tracing-disabled',
          'tracing-paused',
          'tracing-resumed',
          'unlink-login-connection',
          'update-account-flow-dismissed',
          'update-account-flow-triggered',
          'user-auto-block-configured',
          'user-blocked',
          'user-delete',
          'user-delete-requested',
          'user-emu-account-archived',
          'user-emu-account-deleted',
          'user-emu-account-recovered',
          'user-emu-account-update-opted-in',
          'user-emu-account-update-opted-out',
          'user-emu-recovery-email-sent',
          'user-emu-recovery-initiated',
          'user-emu-toggled',
          'user-landing-page-updated',
          'user-mfa-challenge-failed',
          'user-mfa-challenge-initiated',
          'user-mfa-challenge-verified',
          'user-mfa-change-failed',
          'user-mfa-configuration-updated',
          'user-mfa-recovery-code-used',
          'user-mfa-recovery-codes-regenerated',
          'user-mfa-removed',
          'user-mfa-setup-skipped',
          'user-mfa-totp-verification-started',
          'user-mfa-totp-verified',
          'user-phone-removed',
          'user-phone-updated',
          'user-primary-email-updated',
          'user-provider-email-claim-evaluated',
          'user-sudo-mode-removed',
          'user-token-created',
          'user-token-deleted',
          'user-tokens-deleted',
          'user-unblocked',
          'username',
          'v0-chat-ai-usage',
          'v0-chat-created',
          'v0-chat-message-sent',
          'v0-migration-payment-confirmed',
          'v0-migration-subscription-completed',
          'v0-shared-pool-credit-limit-default-updated',
          'v0-shared-pool-credit-limit-updated',
          'vcr-image-deleted',
          'vcr-image-pushed',
          'vcr-repository-created',
          'vcr-repository-deleted',
          'vcr-repository-permission-added',
          'vcr-repository-permission-removed',
          'vcr-repository-permissions-cleared',
          'vcr-repository-visibility-changed',
          'vercel-agent-elevated-permissions-approved',
          'vercel-agent-elevated-permissions-requested',
          'vercel-agent-security-finding-closed',
          'vercel-agent-security-finding-created',
          'vercel-agent-security-finding-dismissed',
          'vercel-agent-security-finding-reopened',
          'vercel-agent-security-finding-resolved',
          'vercel-agent-security-review-policy-deleted',
          'vercel-agent-security-review-policy-updated',
          'vercel-agent-session-created',
          'vercel-agent-team-trial-credits-applied',
          'vercel-app-installation-request-dismissed',
          'vercel-app-installation-requested',
          'vercel-app-installation-updated',
          'vercel-app-installed',
          'vercel-app-tokens-revoked',
          'vercel-app-uninstalled',
          'vercel-ci-repository-github-runners-updated',
          'vercel-ci-repository-settings-updated',
          'vercel-ci-run-approved',
          'vercel-ci-task-analysis-created',
          'vercel-toolbar',
          'vpc-peering-connection-accepted',
          'vpc-peering-connection-deleted',
          'vpc-peering-connection-rejected',
          'vpc-peering-connection-updated',
          'vulnerability-banner-dismissed',
          'web-analytics-summary-subscription-updated',
          'web-analytics-tier-updated',
          'webhook-created',
          'webhook-deleted',
          'webhook-updated',
          'workflow-deployment-key-accessed',
          'xaa-updated',
        ],
        { example: 'login', description: 'The type of the event.', default: undefined },
      ),
    ),
    user: t.Optional(
      t.Object(
        {
          avatar: t.String(),
          email: t.String(),
          slug: t.Optional(t.String()),
          uid: t.String(),
          username: t.String(),
        },
        { description: 'Metadata for {@link userId}.' },
      ),
    ),
    userId: t.Optional(
      t.String({
        example: 'zTuNVUXEAvvnNN3IaqinkyMw',
        description:
          'When the principal who generated the event is a user, this is their ID; otherwise, it is empty.',
      }),
    ),
    via: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            {
              avatar: t.String(),
              email: t.String(),
              slug: t.Optional(t.String()),
              type: t.Optional(t.Literal('user')),
              uid: t.String(),
              username: t.String(),
            },
            { description: 'Metadata for {@link viaIds}.' },
          ),
          t.Object(
            {
              clientId: t.String({
                description: 'The OAuth 2.0 client ID, which may be a CIMD URL.',
              }),
              id: t.Optional(
                t.String({
                  description: 'The backing Vercel App ID. When absent, defaults to `clientId`.',
                }),
              ),
              name: t.String(),
              type: t.Literal('app'),
            },
            { description: 'Metadata for {@link viaIds}.' },
          ),
          t.Object(
            {
              avatar: t.Optional(t.String()),
              id: t.String({ description: 'The OAuth2 integration ID.' }),
              name: t.String(),
              slug: t.Optional(t.String()),
              type: t.Literal('integration'),
            },
            { description: 'Metadata for {@link viaIds}.' },
          ),
          t.Object(
            {
              email: t.Optional(t.String()),
              id: t.String(),
              name: t.String(),
              type: t.Literal('external'),
            },
            { description: 'Metadata for {@link viaIds}.' },
          ),
          t.Object({ type: t.Literal('system') }, { description: 'Metadata for {@link viaIds}.' }),
        ]),
        { description: 'Metadata for {@link viaIds}.' },
      ),
    ),
    viaIds: t.Optional(
      t.Array(t.String(), {
        description:
          'If the principal delegated its authority (for example, a user delegating to an app), then this array contains the ID of the current actor. For example, if `principalId` is "user123" and `viaIds` is `["app456"]`, we can say the event was triggered by - "app456 on behalf of user123", or - "user123 via app4556". Both are equivalent. Arbitrarily long chains of delegation can be represented. For example, if `principalId` is "user123" and `viaIds` is `["service1", "service2"]`, we can say the event was triggered by "user123 via service1 via service2".',
      }),
    ),
  },
  { description: 'Array of events generated by the User.' },
)

export const ListEventTypeSchema = t.Object(
  {
    categories: t.Array(
      t.UnionEnum(
        [
          'account',
          'ai',
          'ai-gateway',
          'billing',
          'connect',
          'deployment',
          'domain',
          'edge',
          'env-variable',
          'feature-flags',
          'firewall',
          'integration',
          'microfrontends',
          'network',
          'observability',
          'other',
          'project',
          'security',
          'storage',
          'team',
          'v0',
          'vercel-app',
          'workflow',
        ],
        {
          example: ['deployment'],
          description: 'Categories that group this event type with related event types.',
          default: undefined,
        },
      ),
      {
        example: ['deployment'],
        description: 'Categories that group this event type with related event types.',
      },
    ),
    deprecated: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Present only when this event type is deprecated.',
      }),
    ),
    description: t.String({
      description: 'Description of the event, visible to users in the Activity dashboard and docs.',
    }),
    name: t.UnionEnum(
      [
        'access-group-created',
        'access-group-deleted',
        'access-group-project-updated',
        'access-group-updated',
        'access-group-user-added',
        'access-group-user-removed',
        'admin-agentic-provisioning-account-unlinked',
        'admin-observability-disabled',
        'admin-plan-updated',
        'admin-preview-deployment-suffix-clear',
        'admin-project-transfer-request-canceled',
        'admin-saml-idp-material-deleted',
        'admin-saml-idp-material-set',
        'admin-saml-sp-signing-key-created',
        'admin-saml-sp-signing-key-updated',
        'admin-secondary-email-added',
        'admin-secondary-email-removed',
        'admin-team-name-update',
        'admin-team-slug-update',
        'admin-user-delete',
        'admin-user-primary-email-updated',
        'admin-username-updated',
        'agentic-provisioning-account-blocked',
        'agentic-provisioning-account-linked',
        'agentic-provisioning-account-relinked',
        'agentic-provisioning-account-unlinked',
        'agentic-provisioning-credentials-rotated',
        'agentic-provisioning-plan-changed',
        'agentic-provisioning-team-created',
        'ai-agent-usage-billing',
        'ai-agent-usage-billing-consent',
        'ai-alert-investigation',
        'ai-code-review',
        'ai-gateway-access-policy-created',
        'ai-gateway-access-policy-deleted',
        'ai-gateway-access-policy-member-added',
        'ai-gateway-access-policy-member-removed',
        'ai-gateway-access-policy-updated',
        'ai-gateway-api-key-created',
        'ai-gateway-api-key-deleted',
        'ai-gateway-api-key-quota-updated',
        'ai-gateway-auto-reload-updated',
        'ai-gateway-budget-default-updated',
        'ai-gateway-byok-credential-created',
        'ai-gateway-byok-credential-deleted',
        'ai-gateway-byok-credential-updated',
        'ai-gateway-byok-model-mappings-updated',
        'ai-gateway-credits-purchased',
        'ai-gateway-guardrails-updated',
        'ai-gateway-headquarters-updated',
        'ai-gateway-hipaa-compliance-toggled',
        'ai-gateway-inference-hooks-endpoint-updated',
        'ai-gateway-inference-hooks-headers-cleared',
        'ai-gateway-inference-hooks-headers-updated',
        'ai-gateway-inference-hooks-previous-signing-secret-retired',
        'ai-gateway-inference-hooks-removed',
        'ai-gateway-inference-hooks-settings-updated',
        'ai-gateway-inference-hooks-signing-secret-created',
        'ai-gateway-inference-hooks-signing-secret-rotated',
        'ai-gateway-inference-hooks-toggled',
        'ai-gateway-inference-regions-updated',
        'ai-gateway-member-budget-changes',
        'ai-gateway-model-allowlist-models-updated',
        'ai-gateway-model-allowlist-toggled',
        'ai-gateway-model-catalog-alert-settings-updated',
        'ai-gateway-private-model-created',
        'ai-gateway-private-model-deleted',
        'ai-gateway-private-model-updated',
        'ai-gateway-private-provider-created',
        'ai-gateway-private-provider-deleted',
        'ai-gateway-private-provider-updated',
        'ai-gateway-prompt-training-opt-out-toggled',
        'ai-gateway-provider-allowlist-providers-updated',
        'ai-gateway-provider-allowlist-toggled',
        'ai-gateway-rule-created',
        'ai-gateway-rule-deleted',
        'ai-gateway-rule-updated',
        'ai-gateway-scope-budget-updated',
        'ai-gateway-system-credential-fallback-opt-out-toggled',
        'ai-gateway-transcripts-default-disabled',
        'ai-gateway-transcripts-default-enabled',
        'ai-gateway-transcripts-disabled',
        'ai-gateway-transcripts-enabled',
        'ai-gateway-transcripts-retention-updated',
        'ai-gateway-virtual-model-config-archived',
        'ai-gateway-virtual-model-config-created',
        'ai-gateway-virtual-model-config-deleted',
        'ai-gateway-virtual-model-config-restored',
        'ai-gateway-virtual-model-config-updated',
        'ai-gateway-zero-data-retention-toggled',
        'ai-omniagent',
        'ai-security-review',
        'ai-verification',
        'alert-group-detected',
        'alert-group-investigation-completed',
        'alert-group-published',
        'alert-investigation-project-allowlist-updated',
        'alert-resolved',
        'alert-rule-created',
        'alert-rule-deleted',
        'alert-rule-updated',
        'alias',
        'alias-chown',
        'alias-delete',
        'alias-invite-created',
        'alias-invite-joined',
        'alias-invite-revoked',
        'alias-protection-bypass-created',
        'alias-protection-bypass-exception',
        'alias-protection-bypass-regenerated',
        'alias-protection-bypass-revoked',
        'alias-system',
        'alias-user-scoped-access-denied',
        'alias-user-scoped-access-granted',
        'alias-user-scoped-access-requested',
        'alias-user-scoped-access-revoked',
        'aliases-assigned',
        'attack-mode-disabled',
        'attack-mode-enabled',
        'audit-log-export-downloaded',
        'audit-log-export-requested',
        'authorization-session-created',
        'authorization-session-revoked',
        'authorize-git-deployment',
        'auto-expose-system-envs',
        'avatar',
        'billing-settings-updated',
        'bulk-redirects-settings-updated',
        'bulk-redirects-version-promoted',
        'bulk-redirects-version-restored',
        'cert',
        'cert-autorenew',
        'cert-chown',
        'cert-clone',
        'cert-delete',
        'cert-renew',
        'cert-replace',
        'cert-system-create',
        'code-owners-assume-owners',
        'code-owners-config-updated',
        'compliance-document-downloaded',
        'compliance-document-previewed',
        'compliance-documents-bulk-downloaded',
        'concurrent-builds-update',
        'connect-approve-connector-request',
        'connect-attach-project',
        'connect-bitbucket',
        'connect-bitbucket-app',
        'connect-branding-updated',
        'connect-cancel-mcp-event-subscription',
        'connect-configuration-created',
        'connect-configuration-deleted',
        'connect-configuration-link-updated',
        'connect-configuration-linked',
        'connect-configuration-unlinked',
        'connect-configuration-updated',
        'connect-create-connector',
        'connect-create-mcp-event-subscription',
        'connect-delete-connector',
        'connect-delete-connector-request',
        'connect-delete-installation',
        'connect-detach-project',
        'connect-github',
        'connect-github-custom-host',
        'connect-github-limited',
        'connect-gitlab',
        'connect-gitlab-app',
        'connect-import-tokens',
        'connect-provision-connector-request',
        'connect-reject-connector-request',
        'connect-revoke-all-tokens',
        'connect-submit-connector-request',
        'connect-update-connector',
        'connect-update-connector-request',
        'connect-update-trigger-destinations',
        'connect-upsert-installation',
        'connect-withdraw-connector-request',
        'custom-alert-created',
        'custom-alert-deleted',
        'custom-alert-updated',
        'custom-environments-settings-updated',
        'custom-metric-metadata-deleted',
        'custom-metric-metadata-updated',
        'custom-suffix-clear',
        'custom-suffix-disable',
        'custom-suffix-enable',
        'custom-suffix-pending',
        'custom-suffix-ready',
        'default-password-protection',
        'default-sso-protection',
        'deploy-hook-created',
        'deploy-hook-deduped',
        'deploy-hook-deleted',
        'deploy-hook-processed',
        'deployment',
        'deployment-check-created',
        'deployment-check-deleted',
        'deployment-check-updated',
        'deployment-chown',
        'deployment-creation-blocked',
        'deployment-delete',
        'deployment-policy-blocked',
        'deployment-protection-access-requests',
        'deployment-undeleted',
        'disabled-integration-installation-removed',
        'disconnect-bitbucket-app',
        'disconnect-github',
        'disconnect-github-custom-host',
        'disconnect-github-limited',
        'disconnect-gitlab-app',
        'dns-add',
        'dns-delete',
        'dns-record-internal',
        'dns-update',
        'dns-zonefile-import',
        'domain',
        'domain-buy',
        'domain-cdn',
        'domain-chown',
        'domain-custom-ns-change',
        'domain-delegated',
        'domain-delete',
        'domain-ech-change',
        'domain-move-in',
        'domain-move-out',
        'domain-move-out-request-sent',
        'domain-renew-change',
        'domain-service-type-updated',
        'domain-transfer-in',
        'domain-transfer-in-canceled',
        'domain-transfer-in-completed',
        'domain-zone-change',
        'domain-zone-change-internal',
        'drain-created',
        'drain-deleted',
        'drain-disabled',
        'drain-enabled',
        'drain-updated',
        'drive-created',
        'drive-deleted',
        'drive-snapshot-created',
        'drive-snapshot-deleted',
        'edge-cache-dangerously-delete-by-src-images',
        'edge-cache-dangerously-delete-by-tags',
        'edge-cache-dangerously-delete-immutable-static',
        'edge-cache-invalidate-by-src-images',
        'edge-cache-invalidate-by-tags',
        'edge-cache-purge-all',
        'edge-cache-rollback-purge',
        'edge-config-backup-restored',
        'edge-config-created',
        'edge-config-deleted',
        'edge-config-items-updated',
        'edge-config-schema-deleted',
        'edge-config-schema-updated',
        'edge-config-token-created',
        'edge-config-token-deleted',
        'edge-config-transfer-in',
        'edge-config-transfer-out',
        'edge-config-updated',
        'email',
        'email-notification-rule-removed',
        'email-notification-rule-updated',
        'emu-member-removed-unverified-domain',
        'enforce-disjunctive-production-secrets',
        'enforce-sensitive-environment-variables',
        'env-variable-add',
        'env-variable-delete',
        'env-variable-edit',
        'env-variable-masked',
        'env-variable-read',
        'env-variable-read:cli:dev',
        'env-variable-read:cli:env:add',
        'env-variable-read:cli:env:ls',
        'env-variable-read:cli:env:pull',
        'env-variable-read:cli:env:rm',
        'env-variable-read:cli:pull',
        'env-variable-read:unknown-source',
        'env-variable-read:v0:env:pull',
        'env-variable-rotated',
        'experiment-created',
        'experiment-deleted',
        'experiment-transitioned',
        'experiment-updated',
        'firewall-bypass-created',
        'firewall-bypass-deleted',
        'firewall-conditional-bypass-created',
        'firewall-conditional-bypass-deleted',
        'firewall-conditional-bypass-updated',
        'firewall-config-modified',
        'firewall-config-promoted',
        'firewall-config-removed',
        'firewall-managed-rulegroup-updated',
        'firewall-managed-ruleset-updated',
        'flag',
        'flag-archived',
        'flag-created',
        'flag-deleted',
        'flag-unarchived',
        'flag-updated',
        'flags-connection-created',
        'flags-connection-deleted',
        'flags-explorer-subscription',
        'flags-layer-created',
        'flags-layer-deleted',
        'flags-layer-updated',
        'flags-overrides-signed',
        'flags-sdk-key',
        'flags-sdk-key-added',
        'flags-sdk-key-deleted',
        'flags-sdk-key-read',
        'flags-segment',
        'flags-settings',
        'flags-transferred',
        'flat-rate-cdn-auto-upgrade-consent',
        'flat-rate-cdn-migration-opt-out',
        'git-integration-repo-push',
        'git_account_integration_link_added',
        'global-config-backup-restored',
        'global-config-created',
        'global-config-deleted',
        'global-config-items-updated',
        'global-config-schema-deleted',
        'global-config-schema-updated',
        'global-config-token-created',
        'global-config-token-deleted',
        'global-config-transfer-in',
        'global-config-transfer-out',
        'global-config-updated',
        'instant-rollback-created',
        'integration-access-token-settings-updated',
        'integration-configuration-credential-revoked',
        'integration-configuration-credential-rotated',
        'integration-configuration-owner-changed',
        'integration-configuration-scope-change-confirmed',
        'integration-configuration-transfer-in-success',
        'integration-configuration-transfer-out-success',
        'integration-configurations-disabled',
        'integration-installation-billing-plan-updated',
        'integration-installation-completed',
        'integration-installation-permission-updated',
        'integration-installation-removed',
        'integration-previous-secret-revoked',
        'integration-resource-redis-command-executed',
        'integration-resource-sql-query-executed',
        'integration-scope-changed',
        'integration-secret-rotated',
        'invoice-modified',
        'invoice-refunded',
        'kms-issuer-created',
        'kms-issuer-deleted',
        'kms-issuer-key-activated',
        'kms-issuer-key-created',
        'kms-issuer-key-revoked',
        'kms-issuer-key-rotated',
        'kms-issuer-policy-created',
        'kms-issuer-policy-deleted',
        'kms-issuer-policy-updated',
        'kms-issuer-updated',
        'log-drain-created',
        'log-drain-deleted',
        'log-drain-disabled',
        'log-drain-enabled',
        'login',
        'login-connection-linked',
        'login-connection-unlinked',
        'manual-deployment-promotion-created',
        'marketplace-auto-card-collection-updated',
        'marketplace-billing-collection-updated',
        'marketplace-flex-commit-opt-in',
        'marketplace-integration-allowlist-updated',
        'messageboard-channel-created',
        'messageboard-channel-updated',
        'messageboard-created',
        'messageboard-grant-created',
        'messageboard-grant-revoked',
        'messageboard-grant-updated',
        'messageboard-private-channel-created',
        'messageboard-private-channel-updated',
        'messageboard-private-created',
        'messageboard-private-grant-created',
        'messageboard-private-grant-revoked',
        'messageboard-private-grant-updated',
        'messageboard-private-project-granted',
        'messageboard-private-project-revoked',
        'messageboard-project-channel-created',
        'messageboard-project-created',
        'messageboard-project-granted',
        'messageboard-project-private-channel-created',
        'messageboard-project-revoked',
        'messageboard-schema-registered',
        'messageboard-visibility-updated',
        'microfrontend-group-added',
        'microfrontend-group-deleted',
        'microfrontend-group-updated',
        'microfrontend-project-added-to-group',
        'microfrontend-project-removed-from-group',
        'microfrontend-project-updated',
        'monitoring-alert-updated',
        'monitoring-disabled',
        'monitoring-enabled',
        'oauth-app-connection-created',
        'oauth-app-connection-removed',
        'oauth-app-connection-updated',
        'oauth-app-created',
        'oauth-app-deleted',
        'oauth-app-secret-deleted',
        'oauth-app-secret-generated',
        'oauth-app-token-created',
        'oauth-app-updated',
        'observability-disabled',
        'observability-enabled',
        'observability-plus-project-disabled',
        'observability-plus-project-enabled',
        'oidc-policy-created',
        'oidc-policy-deleted',
        'oidc-policy-updated',
        'oidc-policy-used-to-obtain-app-token',
        'organization-admin-grant',
        'organization-admin-invite-revoked',
        'organization-admin-removed',
        'organization-avatar-update',
        'organization-create',
        'organization-delete',
        'organization-domain-verification-created',
        'organization-domain-verification-deleted',
        'organization-domain-verification-verified',
        'organization-dsync-delete',
        'organization-dsync-group-delete',
        'organization-dsync-group-upsert',
        'organization-dsync-sync-start',
        'organization-emu-domains-merged',
        'organization-emu-team-updated',
        'organization-emu-updated',
        'organization-name-update',
        'organization-slug-update',
        'organization-sso-adopted',
        'organization-sso-deleted',
        'organization-sso-enforced',
        'organization-sso-new-teams-update',
        'organization-team-add',
        'organization-team-create',
        'organization-team-delete',
        'organization-team-dsync-update',
        'organization-team-sso-update',
        'organization-update-account-flow-dismissed',
        'organization-update-account-flow-triggered',
        'owner-blocked',
        'owner-soft-blocked',
        'owner-soft-unblocked',
        'owner-unblocked',
        'page-integrity-config-updated',
        'page-integrity-header-approved',
        'page-integrity-header-rejected',
        'page-integrity-inventory-cleared',
        'page-integrity-resource-approved',
        'page-integrity-resource-deleted',
        'page-integrity-resource-rejected',
        'page-integrity-script-approval-rule-created',
        'page-integrity-script-approval-rule-deleted',
        'passkey-created',
        'passkey-deleted',
        'passkey-updated',
        'passport-access-granted',
        'password-protection-disabled',
        'password-protection-enabled',
        'payment-method-added',
        'payment-method-default-updated',
        'payment-method-removed',
        'perimeter-created',
        'perimeter-deleted',
        'perimeter-renamed',
        'perimeter-rolled-back',
        'perimeter-updated',
        'plan',
        'preview-deployment-suffix-disabled',
        'preview-deployment-suffix-enabled',
        'preview-deployment-suffix-update',
        'privatelink-endpoint-created',
        'privatelink-endpoint-deleted',
        'privatelink-endpoint-updated',
        'production-branch-updated',
        'project-add-alias',
        'project-add-redirect',
        'project-affected-projects-deployments-updated',
        'project-alias-configured-change',
        'project-analytics-disabled',
        'project-analytics-enabled',
        'project-auto-assign-custom-production-domains-updated',
        'project-automation-bypass',
        'project-avatar-dark-mode-update',
        'project-avatar-update',
        'project-build-command-updated',
        'project-build-logs-and-source-protection-updated',
        'project-build-machine-updated',
        'project-card-widget-preference-updated',
        'project-client-cert-delete',
        'project-client-cert-upload',
        'project-connect-configurations',
        'project-consolidated-git-commit-status-updated',
        'project-created',
        'project-cron-jobs-toggled',
        'project-custom-environment-created',
        'project-custom-environment-deleted',
        'project-custom-environment-schedules-default-updated',
        'project-custom-environment-updated',
        'project-customer-success-code-visibility-updated',
        'project-delete',
        'project-deployment-policy-updated',
        'project-deployment-retention-updated',
        'project-directory-listing',
        'project-domain-deleted',
        'project-domain-moved',
        'project-domain-unverified',
        'project-domain-updated',
        'project-domain-verified',
        'project-elastic-concurrency-updated',
        'project-expiration-locked',
        'project-expiration-reached',
        'project-expiration-removed',
        'project-expiration-scheduled',
        'project-expiration-unlocked',
        'project-external-rewrite-caching-updated',
        'project-framework-updated',
        'project-function-cpu-memory',
        'project-function-failover',
        'project-function-max-duration',
        'project-function-regions',
        'project-functions-beta-updated',
        'project-functions-fluid-disabled',
        'project-functions-fluid-enabled',
        'project-git-commit-comments-toggled',
        'project-git-commit-status-toggled',
        'project-git-create-deployments-toggled',
        'project-git-credential-attestation-created',
        'project-git-credential-attestation-deleted',
        'project-git-credential-bound-created',
        'project-git-credential-bound-deleted',
        'project-git-credential-bound-updated',
        'project-git-credential-grant-attestation-revoked',
        'project-git-credential-grant-attested',
        'project-git-credential-grant-created',
        'project-git-credential-grant-deleted',
        'project-git-credential-grant-updated',
        'project-git-credential-token-minted',
        'project-git-fork-protection-updated',
        'project-git-lfs-toggled',
        'project-git-pr-comments-toggled',
        'project-git-repository-connected',
        'project-git-repository-disconnected',
        'project-git-repository-dispatch-events-toggled',
        'project-git-require-verified-commits-toggled',
        'project-ignored-build-step-updated',
        'project-install-command-updated',
        'project-member-added',
        'project-member-invited',
        'project-member-removed',
        'project-member-removed-batch',
        'project-member-updated',
        'project-move-in-success',
        'project-move-out-failed',
        'project-move-out-started',
        'project-move-out-success',
        'project-name',
        'project-node-version-updated',
        'project-oidc-issuer-mode-updated',
        'project-oidc-token-created',
        'project-options-allowlist',
        'project-output-directory-updated',
        'project-passport-updated',
        'project-password-protection',
        'project-paused',
        'project-perimeters-updated',
        'project-preview-deployment-suffix',
        'project-preview-environment-branch-tracking-updated',
        'project-prioritize-production-builds-updated',
        'project-program-enrollment-changed',
        'project-protected-sourcemaps-updated',
        'project-remove-vercel-request-headers-updated',
        'project-rollback-description-updated',
        'project-rolling-release-aborted',
        'project-rolling-release-approved',
        'project-rolling-release-completed',
        'project-rolling-release-configured',
        'project-rolling-release-continued',
        'project-rolling-release-disabled',
        'project-rolling-release-enabled',
        'project-rolling-release-paused',
        'project-rolling-release-started',
        'project-rolling-release-timer',
        'project-root-directory-updated',
        'project-routes-version-promoted',
        'project-routes-version-restored',
        'project-sandbox-config-updated',
        'project-sandbox-url-protection-updated',
        'project-skew-protection-allowed-domains-updated',
        'project-skew-protection-max-age-updated',
        'project-skew-protection-threshold-updated',
        'project-source-files-outside-root-directory-updated',
        'project-speed-insights-disabled',
        'project-speed-insights-enabled',
        'project-speed-insights-free-data-started',
        'project-sso-protection',
        'project-static-ips-updated',
        'project-transfer-request-accepted',
        'project-transfer-request-canceled',
        'project-transfer-request-created',
        'project-transfer-request-rejected',
        'project-transfer-request-rejected-by-destination',
        'project-trusted-ips',
        'project-trusted-sources',
        'project-unpaused',
        'project-web-analytics-disabled',
        'project-web-analytics-enabled',
        'protected-git-scope-added',
        'protected-git-scope-removed',
        'repository-ci-env-variable-create',
        'repository-ci-env-variable-delete',
        'repository-ci-env-variable-update',
        'runtime-cache-purge-all',
        'saml-connection-created',
        'saml-connection-deleted',
        'saml-idp-material-deleted',
        'saml-idp-material-set',
        'saml-idp-material-system-deleted',
        'saml-idp-material-system-set',
        'saml-login-provider-changed',
        'sandbox-ai-gateway-credentials-configured',
        'sandbox-alias-assigned',
        'sandbox-alias-delete',
        'sandbox-drive-created',
        'sandbox-drive-deleted',
        'sandbox-drive-snapshot-created',
        'sandbox-drive-snapshot-deleted',
        'sandbox-expiry-notification-lead-time-updated',
        'sandbox-npm-credentials-configured',
        'sandbox-processes-updated',
        'sandbox-signed-commit-identity-configured',
        'sandbox-snapshot-regions-updated',
        'scale',
        'scale-auto',
        'schedule-created',
        'schedule-deleted',
        'schedule-disabled',
        'schedule-enabled',
        'schedule-invoked',
        'schedule-updated',
        'secondary-email-added',
        'secondary-email-removed',
        'secondary-email-verified',
        'secret-add',
        'secret-delete',
        'secret-rename',
        'security-list-created',
        'security-list-deleted',
        'security-list-updated',
        'security-plus-updated',
        'set-bio',
        'set-name',
        'set-profiles',
        'set-scale',
        'shared-env-variable-create',
        'shared-env-variable-delete',
        'shared-env-variable-read',
        'shared-env-variable-repo-link',
        'shared-env-variable-repo-unlink',
        'shared-env-variable-update',
        'show-ip-addresses',
        'signup',
        'signup-via-bitbucket',
        'signup-via-github',
        'signup-via-gitlab',
        'speed-insights-settings-updated',
        'spend-created',
        'spend-deleted',
        'spend-updated',
        'sso-login',
        'startup-terms-accepted',
        'storage-accept-tos',
        'storage-access-token-set',
        'storage-accessed-data-browser',
        'storage-connect-project',
        'storage-create',
        'storage-delete',
        'storage-disconnect-project',
        'storage-disconnect-projects',
        'storage-inactive-store-deleted',
        'storage-reset-credentials',
        'storage-resource-repl-command',
        'storage-set-locked',
        'storage-transfer-in-success',
        'storage-transfer-out-success',
        'storage-transfer-request-created',
        'storage-update',
        'storage-update-project-connection',
        'storage-upgrade-project-connection-to-oidc',
        'storage-view-secret',
        'strict-connectors',
        'strict-deployment-protection-settings',
        'strict-password-protection-settings',
        'strict-shareable-links',
        'subscription-created',
        'subscription-product-added',
        'subscription-product-removed',
        'subscription-updated',
        'support-session-created',
        'team',
        'team-agent-billing-migration-decision-changed',
        'team-avatar-update',
        'team-collaboration-settings-updated',
        'team-data-cache-user-disabled-updated',
        'team-default-build-machine-updated',
        'team-default-passport-updated',
        'team-delete',
        'team-deployment-policy-updated',
        'team-deployment-storage-high-retention-opt-in',
        'team-deployment-storage-retention-opt-out',
        'team-domain-verification-created',
        'team-domain-verification-deleted',
        'team-domain-verification-verified',
        'team-email-domain-update',
        'team-emu-updated',
        'team-ended-trial',
        'team-firewall-config-modified',
        'team-firewall-config-promoted',
        'team-git-repository-dispatch-events-toggled',
        'team-git-require-verified-commits-toggled',
        'team-invite-bulk-delete',
        'team-invite-code-reset',
        'team-invite-link-created',
        'team-invite-link-deleted',
        'team-ip-blocking-rules-created',
        'team-ip-blocking-rules-removed',
        'team-member-add',
        'team-member-confirm-request',
        'team-member-decline-request',
        'team-member-delete',
        'team-member-entitlement-added',
        'team-member-entitlement-canceled',
        'team-member-entitlement-reactivated',
        'team-member-entitlement-removed',
        'team-member-join',
        'team-member-leave',
        'team-member-request-access',
        'team-member-role-update',
        'team-member-sso-authorization-attempt',
        'team-mfa-enforcement-updated',
        'team-name-update',
        'team-paid-invoice',
        'team-program-enrollment-changed',
        'team-remote-caching-purge',
        'team-remote-caching-update',
        'team-runtime-cache-updated',
        'team-saml-enforced',
        'team-saml-roles',
        'team-slug-update',
        'team-tokens-invalidated',
        'tracing-configured',
        'tracing-disabled',
        'tracing-paused',
        'tracing-resumed',
        'unlink-login-connection',
        'update-account-flow-dismissed',
        'update-account-flow-triggered',
        'user-auto-block-configured',
        'user-blocked',
        'user-delete',
        'user-delete-requested',
        'user-emu-account-archived',
        'user-emu-account-deleted',
        'user-emu-account-recovered',
        'user-emu-account-update-opted-in',
        'user-emu-account-update-opted-out',
        'user-emu-recovery-email-sent',
        'user-emu-recovery-initiated',
        'user-emu-toggled',
        'user-landing-page-updated',
        'user-mfa-challenge-failed',
        'user-mfa-challenge-initiated',
        'user-mfa-challenge-verified',
        'user-mfa-change-failed',
        'user-mfa-configuration-updated',
        'user-mfa-recovery-code-used',
        'user-mfa-recovery-codes-regenerated',
        'user-mfa-removed',
        'user-mfa-setup-skipped',
        'user-mfa-totp-verification-started',
        'user-mfa-totp-verified',
        'user-phone-removed',
        'user-phone-updated',
        'user-primary-email-updated',
        'user-provider-email-claim-evaluated',
        'user-sudo-mode-removed',
        'user-token-created',
        'user-token-deleted',
        'user-tokens-deleted',
        'user-unblocked',
        'username',
        'v0-chat-ai-usage',
        'v0-chat-created',
        'v0-chat-message-sent',
        'v0-migration-payment-confirmed',
        'v0-migration-subscription-completed',
        'v0-shared-pool-credit-limit-default-updated',
        'v0-shared-pool-credit-limit-updated',
        'vcr-image-deleted',
        'vcr-image-pushed',
        'vcr-repository-created',
        'vcr-repository-deleted',
        'vcr-repository-permission-added',
        'vcr-repository-permission-removed',
        'vcr-repository-permissions-cleared',
        'vcr-repository-visibility-changed',
        'vercel-agent-elevated-permissions-approved',
        'vercel-agent-elevated-permissions-requested',
        'vercel-agent-security-finding-closed',
        'vercel-agent-security-finding-created',
        'vercel-agent-security-finding-dismissed',
        'vercel-agent-security-finding-reopened',
        'vercel-agent-security-finding-resolved',
        'vercel-agent-security-review-policy-deleted',
        'vercel-agent-security-review-policy-updated',
        'vercel-agent-session-created',
        'vercel-agent-team-trial-credits-applied',
        'vercel-app-installation-request-dismissed',
        'vercel-app-installation-requested',
        'vercel-app-installation-updated',
        'vercel-app-installed',
        'vercel-app-tokens-revoked',
        'vercel-app-uninstalled',
        'vercel-ci-repository-github-runners-updated',
        'vercel-ci-repository-settings-updated',
        'vercel-ci-run-approved',
        'vercel-ci-task-analysis-created',
        'vercel-toolbar',
        'vpc-peering-connection-accepted',
        'vpc-peering-connection-deleted',
        'vpc-peering-connection-rejected',
        'vpc-peering-connection-updated',
        'vulnerability-banner-dismissed',
        'web-analytics-summary-subscription-updated',
        'web-analytics-tier-updated',
        'webhook-created',
        'webhook-deleted',
        'webhook-updated',
        'workflow-deployment-key-accessed',
        'xaa-updated',
      ],
      {
        example: 'deployment-created',
        description: 'The name of the event type.',
        default: undefined,
      },
    ),
    replacedBy: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'access-group-created',
            'access-group-deleted',
            'access-group-project-updated',
            'access-group-updated',
            'access-group-user-added',
            'access-group-user-removed',
            'admin-agentic-provisioning-account-unlinked',
            'admin-observability-disabled',
            'admin-plan-updated',
            'admin-preview-deployment-suffix-clear',
            'admin-project-transfer-request-canceled',
            'admin-saml-idp-material-deleted',
            'admin-saml-idp-material-set',
            'admin-saml-sp-signing-key-created',
            'admin-saml-sp-signing-key-updated',
            'admin-secondary-email-added',
            'admin-secondary-email-removed',
            'admin-team-name-update',
            'admin-team-slug-update',
            'admin-user-delete',
            'admin-user-primary-email-updated',
            'admin-username-updated',
            'agentic-provisioning-account-blocked',
            'agentic-provisioning-account-linked',
            'agentic-provisioning-account-relinked',
            'agentic-provisioning-account-unlinked',
            'agentic-provisioning-credentials-rotated',
            'agentic-provisioning-plan-changed',
            'agentic-provisioning-team-created',
            'ai-agent-usage-billing',
            'ai-agent-usage-billing-consent',
            'ai-alert-investigation',
            'ai-code-review',
            'ai-gateway-access-policy-created',
            'ai-gateway-access-policy-deleted',
            'ai-gateway-access-policy-member-added',
            'ai-gateway-access-policy-member-removed',
            'ai-gateway-access-policy-updated',
            'ai-gateway-api-key-created',
            'ai-gateway-api-key-deleted',
            'ai-gateway-api-key-quota-updated',
            'ai-gateway-auto-reload-updated',
            'ai-gateway-budget-default-updated',
            'ai-gateway-byok-credential-created',
            'ai-gateway-byok-credential-deleted',
            'ai-gateway-byok-credential-updated',
            'ai-gateway-byok-model-mappings-updated',
            'ai-gateway-credits-purchased',
            'ai-gateway-guardrails-updated',
            'ai-gateway-headquarters-updated',
            'ai-gateway-hipaa-compliance-toggled',
            'ai-gateway-inference-hooks-endpoint-updated',
            'ai-gateway-inference-hooks-headers-cleared',
            'ai-gateway-inference-hooks-headers-updated',
            'ai-gateway-inference-hooks-previous-signing-secret-retired',
            'ai-gateway-inference-hooks-removed',
            'ai-gateway-inference-hooks-settings-updated',
            'ai-gateway-inference-hooks-signing-secret-created',
            'ai-gateway-inference-hooks-signing-secret-rotated',
            'ai-gateway-inference-hooks-toggled',
            'ai-gateway-inference-regions-updated',
            'ai-gateway-member-budget-changes',
            'ai-gateway-model-allowlist-models-updated',
            'ai-gateway-model-allowlist-toggled',
            'ai-gateway-model-catalog-alert-settings-updated',
            'ai-gateway-private-model-created',
            'ai-gateway-private-model-deleted',
            'ai-gateway-private-model-updated',
            'ai-gateway-private-provider-created',
            'ai-gateway-private-provider-deleted',
            'ai-gateway-private-provider-updated',
            'ai-gateway-prompt-training-opt-out-toggled',
            'ai-gateway-provider-allowlist-providers-updated',
            'ai-gateway-provider-allowlist-toggled',
            'ai-gateway-rule-created',
            'ai-gateway-rule-deleted',
            'ai-gateway-rule-updated',
            'ai-gateway-scope-budget-updated',
            'ai-gateway-system-credential-fallback-opt-out-toggled',
            'ai-gateway-transcripts-default-disabled',
            'ai-gateway-transcripts-default-enabled',
            'ai-gateway-transcripts-disabled',
            'ai-gateway-transcripts-enabled',
            'ai-gateway-transcripts-retention-updated',
            'ai-gateway-virtual-model-config-archived',
            'ai-gateway-virtual-model-config-created',
            'ai-gateway-virtual-model-config-deleted',
            'ai-gateway-virtual-model-config-restored',
            'ai-gateway-virtual-model-config-updated',
            'ai-gateway-zero-data-retention-toggled',
            'ai-omniagent',
            'ai-security-review',
            'ai-verification',
            'alert-group-detected',
            'alert-group-investigation-completed',
            'alert-group-published',
            'alert-investigation-project-allowlist-updated',
            'alert-resolved',
            'alert-rule-created',
            'alert-rule-deleted',
            'alert-rule-updated',
            'alias',
            'alias-chown',
            'alias-delete',
            'alias-invite-created',
            'alias-invite-joined',
            'alias-invite-revoked',
            'alias-protection-bypass-created',
            'alias-protection-bypass-exception',
            'alias-protection-bypass-regenerated',
            'alias-protection-bypass-revoked',
            'alias-system',
            'alias-user-scoped-access-denied',
            'alias-user-scoped-access-granted',
            'alias-user-scoped-access-requested',
            'alias-user-scoped-access-revoked',
            'aliases-assigned',
            'attack-mode-disabled',
            'attack-mode-enabled',
            'audit-log-export-downloaded',
            'audit-log-export-requested',
            'authorization-session-created',
            'authorization-session-revoked',
            'authorize-git-deployment',
            'auto-expose-system-envs',
            'avatar',
            'billing-settings-updated',
            'bulk-redirects-settings-updated',
            'bulk-redirects-version-promoted',
            'bulk-redirects-version-restored',
            'cert',
            'cert-autorenew',
            'cert-chown',
            'cert-clone',
            'cert-delete',
            'cert-renew',
            'cert-replace',
            'cert-system-create',
            'code-owners-assume-owners',
            'code-owners-config-updated',
            'compliance-document-downloaded',
            'compliance-document-previewed',
            'compliance-documents-bulk-downloaded',
            'concurrent-builds-update',
            'connect-approve-connector-request',
            'connect-attach-project',
            'connect-bitbucket',
            'connect-bitbucket-app',
            'connect-branding-updated',
            'connect-cancel-mcp-event-subscription',
            'connect-configuration-created',
            'connect-configuration-deleted',
            'connect-configuration-link-updated',
            'connect-configuration-linked',
            'connect-configuration-unlinked',
            'connect-configuration-updated',
            'connect-create-connector',
            'connect-create-mcp-event-subscription',
            'connect-delete-connector',
            'connect-delete-connector-request',
            'connect-delete-installation',
            'connect-detach-project',
            'connect-github',
            'connect-github-custom-host',
            'connect-github-limited',
            'connect-gitlab',
            'connect-gitlab-app',
            'connect-import-tokens',
            'connect-provision-connector-request',
            'connect-reject-connector-request',
            'connect-revoke-all-tokens',
            'connect-submit-connector-request',
            'connect-update-connector',
            'connect-update-connector-request',
            'connect-update-trigger-destinations',
            'connect-upsert-installation',
            'connect-withdraw-connector-request',
            'custom-alert-created',
            'custom-alert-deleted',
            'custom-alert-updated',
            'custom-environments-settings-updated',
            'custom-metric-metadata-deleted',
            'custom-metric-metadata-updated',
            'custom-suffix-clear',
            'custom-suffix-disable',
            'custom-suffix-enable',
            'custom-suffix-pending',
            'custom-suffix-ready',
            'default-password-protection',
            'default-sso-protection',
            'deploy-hook-created',
            'deploy-hook-deduped',
            'deploy-hook-deleted',
            'deploy-hook-processed',
            'deployment',
            'deployment-check-created',
            'deployment-check-deleted',
            'deployment-check-updated',
            'deployment-chown',
            'deployment-creation-blocked',
            'deployment-delete',
            'deployment-policy-blocked',
            'deployment-protection-access-requests',
            'deployment-undeleted',
            'disabled-integration-installation-removed',
            'disconnect-bitbucket-app',
            'disconnect-github',
            'disconnect-github-custom-host',
            'disconnect-github-limited',
            'disconnect-gitlab-app',
            'dns-add',
            'dns-delete',
            'dns-record-internal',
            'dns-update',
            'dns-zonefile-import',
            'domain',
            'domain-buy',
            'domain-cdn',
            'domain-chown',
            'domain-custom-ns-change',
            'domain-delegated',
            'domain-delete',
            'domain-ech-change',
            'domain-move-in',
            'domain-move-out',
            'domain-move-out-request-sent',
            'domain-renew-change',
            'domain-service-type-updated',
            'domain-transfer-in',
            'domain-transfer-in-canceled',
            'domain-transfer-in-completed',
            'domain-zone-change',
            'domain-zone-change-internal',
            'drain-created',
            'drain-deleted',
            'drain-disabled',
            'drain-enabled',
            'drain-updated',
            'drive-created',
            'drive-deleted',
            'drive-snapshot-created',
            'drive-snapshot-deleted',
            'edge-cache-dangerously-delete-by-src-images',
            'edge-cache-dangerously-delete-by-tags',
            'edge-cache-dangerously-delete-immutable-static',
            'edge-cache-invalidate-by-src-images',
            'edge-cache-invalidate-by-tags',
            'edge-cache-purge-all',
            'edge-cache-rollback-purge',
            'edge-config-backup-restored',
            'edge-config-created',
            'edge-config-deleted',
            'edge-config-items-updated',
            'edge-config-schema-deleted',
            'edge-config-schema-updated',
            'edge-config-token-created',
            'edge-config-token-deleted',
            'edge-config-transfer-in',
            'edge-config-transfer-out',
            'edge-config-updated',
            'email',
            'email-notification-rule-removed',
            'email-notification-rule-updated',
            'emu-member-removed-unverified-domain',
            'enforce-disjunctive-production-secrets',
            'enforce-sensitive-environment-variables',
            'env-variable-add',
            'env-variable-delete',
            'env-variable-edit',
            'env-variable-masked',
            'env-variable-read',
            'env-variable-read:cli:dev',
            'env-variable-read:cli:env:add',
            'env-variable-read:cli:env:ls',
            'env-variable-read:cli:env:pull',
            'env-variable-read:cli:env:rm',
            'env-variable-read:cli:pull',
            'env-variable-read:unknown-source',
            'env-variable-read:v0:env:pull',
            'env-variable-rotated',
            'experiment-created',
            'experiment-deleted',
            'experiment-transitioned',
            'experiment-updated',
            'firewall-bypass-created',
            'firewall-bypass-deleted',
            'firewall-conditional-bypass-created',
            'firewall-conditional-bypass-deleted',
            'firewall-conditional-bypass-updated',
            'firewall-config-modified',
            'firewall-config-promoted',
            'firewall-config-removed',
            'firewall-managed-rulegroup-updated',
            'firewall-managed-ruleset-updated',
            'flag',
            'flag-archived',
            'flag-created',
            'flag-deleted',
            'flag-unarchived',
            'flag-updated',
            'flags-connection-created',
            'flags-connection-deleted',
            'flags-explorer-subscription',
            'flags-layer-created',
            'flags-layer-deleted',
            'flags-layer-updated',
            'flags-overrides-signed',
            'flags-sdk-key',
            'flags-sdk-key-added',
            'flags-sdk-key-deleted',
            'flags-sdk-key-read',
            'flags-segment',
            'flags-settings',
            'flags-transferred',
            'flat-rate-cdn-auto-upgrade-consent',
            'flat-rate-cdn-migration-opt-out',
            'git-integration-repo-push',
            'git_account_integration_link_added',
            'global-config-backup-restored',
            'global-config-created',
            'global-config-deleted',
            'global-config-items-updated',
            'global-config-schema-deleted',
            'global-config-schema-updated',
            'global-config-token-created',
            'global-config-token-deleted',
            'global-config-transfer-in',
            'global-config-transfer-out',
            'global-config-updated',
            'instant-rollback-created',
            'integration-access-token-settings-updated',
            'integration-configuration-credential-revoked',
            'integration-configuration-credential-rotated',
            'integration-configuration-owner-changed',
            'integration-configuration-scope-change-confirmed',
            'integration-configuration-transfer-in-success',
            'integration-configuration-transfer-out-success',
            'integration-configurations-disabled',
            'integration-installation-billing-plan-updated',
            'integration-installation-completed',
            'integration-installation-permission-updated',
            'integration-installation-removed',
            'integration-previous-secret-revoked',
            'integration-resource-redis-command-executed',
            'integration-resource-sql-query-executed',
            'integration-scope-changed',
            'integration-secret-rotated',
            'invoice-modified',
            'invoice-refunded',
            'kms-issuer-created',
            'kms-issuer-deleted',
            'kms-issuer-key-activated',
            'kms-issuer-key-created',
            'kms-issuer-key-revoked',
            'kms-issuer-key-rotated',
            'kms-issuer-policy-created',
            'kms-issuer-policy-deleted',
            'kms-issuer-policy-updated',
            'kms-issuer-updated',
            'log-drain-created',
            'log-drain-deleted',
            'log-drain-disabled',
            'log-drain-enabled',
            'login',
            'login-connection-linked',
            'login-connection-unlinked',
            'manual-deployment-promotion-created',
            'marketplace-auto-card-collection-updated',
            'marketplace-billing-collection-updated',
            'marketplace-flex-commit-opt-in',
            'marketplace-integration-allowlist-updated',
            'messageboard-channel-created',
            'messageboard-channel-updated',
            'messageboard-created',
            'messageboard-grant-created',
            'messageboard-grant-revoked',
            'messageboard-grant-updated',
            'messageboard-private-channel-created',
            'messageboard-private-channel-updated',
            'messageboard-private-created',
            'messageboard-private-grant-created',
            'messageboard-private-grant-revoked',
            'messageboard-private-grant-updated',
            'messageboard-private-project-granted',
            'messageboard-private-project-revoked',
            'messageboard-project-channel-created',
            'messageboard-project-created',
            'messageboard-project-granted',
            'messageboard-project-private-channel-created',
            'messageboard-project-revoked',
            'messageboard-schema-registered',
            'messageboard-visibility-updated',
            'microfrontend-group-added',
            'microfrontend-group-deleted',
            'microfrontend-group-updated',
            'microfrontend-project-added-to-group',
            'microfrontend-project-removed-from-group',
            'microfrontend-project-updated',
            'monitoring-alert-updated',
            'monitoring-disabled',
            'monitoring-enabled',
            'oauth-app-connection-created',
            'oauth-app-connection-removed',
            'oauth-app-connection-updated',
            'oauth-app-created',
            'oauth-app-deleted',
            'oauth-app-secret-deleted',
            'oauth-app-secret-generated',
            'oauth-app-token-created',
            'oauth-app-updated',
            'observability-disabled',
            'observability-enabled',
            'observability-plus-project-disabled',
            'observability-plus-project-enabled',
            'oidc-policy-created',
            'oidc-policy-deleted',
            'oidc-policy-updated',
            'oidc-policy-used-to-obtain-app-token',
            'organization-admin-grant',
            'organization-admin-invite-revoked',
            'organization-admin-removed',
            'organization-avatar-update',
            'organization-create',
            'organization-delete',
            'organization-domain-verification-created',
            'organization-domain-verification-deleted',
            'organization-domain-verification-verified',
            'organization-dsync-delete',
            'organization-dsync-group-delete',
            'organization-dsync-group-upsert',
            'organization-dsync-sync-start',
            'organization-emu-domains-merged',
            'organization-emu-team-updated',
            'organization-emu-updated',
            'organization-name-update',
            'organization-slug-update',
            'organization-sso-adopted',
            'organization-sso-deleted',
            'organization-sso-enforced',
            'organization-sso-new-teams-update',
            'organization-team-add',
            'organization-team-create',
            'organization-team-delete',
            'organization-team-dsync-update',
            'organization-team-sso-update',
            'organization-update-account-flow-dismissed',
            'organization-update-account-flow-triggered',
            'owner-blocked',
            'owner-soft-blocked',
            'owner-soft-unblocked',
            'owner-unblocked',
            'page-integrity-config-updated',
            'page-integrity-header-approved',
            'page-integrity-header-rejected',
            'page-integrity-inventory-cleared',
            'page-integrity-resource-approved',
            'page-integrity-resource-deleted',
            'page-integrity-resource-rejected',
            'page-integrity-script-approval-rule-created',
            'page-integrity-script-approval-rule-deleted',
            'passkey-created',
            'passkey-deleted',
            'passkey-updated',
            'passport-access-granted',
            'password-protection-disabled',
            'password-protection-enabled',
            'payment-method-added',
            'payment-method-default-updated',
            'payment-method-removed',
            'perimeter-created',
            'perimeter-deleted',
            'perimeter-renamed',
            'perimeter-rolled-back',
            'perimeter-updated',
            'plan',
            'preview-deployment-suffix-disabled',
            'preview-deployment-suffix-enabled',
            'preview-deployment-suffix-update',
            'privatelink-endpoint-created',
            'privatelink-endpoint-deleted',
            'privatelink-endpoint-updated',
            'production-branch-updated',
            'project-add-alias',
            'project-add-redirect',
            'project-affected-projects-deployments-updated',
            'project-alias-configured-change',
            'project-analytics-disabled',
            'project-analytics-enabled',
            'project-auto-assign-custom-production-domains-updated',
            'project-automation-bypass',
            'project-avatar-dark-mode-update',
            'project-avatar-update',
            'project-build-command-updated',
            'project-build-logs-and-source-protection-updated',
            'project-build-machine-updated',
            'project-card-widget-preference-updated',
            'project-client-cert-delete',
            'project-client-cert-upload',
            'project-connect-configurations',
            'project-consolidated-git-commit-status-updated',
            'project-created',
            'project-cron-jobs-toggled',
            'project-custom-environment-created',
            'project-custom-environment-deleted',
            'project-custom-environment-schedules-default-updated',
            'project-custom-environment-updated',
            'project-customer-success-code-visibility-updated',
            'project-delete',
            'project-deployment-policy-updated',
            'project-deployment-retention-updated',
            'project-directory-listing',
            'project-domain-deleted',
            'project-domain-moved',
            'project-domain-unverified',
            'project-domain-updated',
            'project-domain-verified',
            'project-elastic-concurrency-updated',
            'project-expiration-locked',
            'project-expiration-reached',
            'project-expiration-removed',
            'project-expiration-scheduled',
            'project-expiration-unlocked',
            'project-external-rewrite-caching-updated',
            'project-framework-updated',
            'project-function-cpu-memory',
            'project-function-failover',
            'project-function-max-duration',
            'project-function-regions',
            'project-functions-beta-updated',
            'project-functions-fluid-disabled',
            'project-functions-fluid-enabled',
            'project-git-commit-comments-toggled',
            'project-git-commit-status-toggled',
            'project-git-create-deployments-toggled',
            'project-git-credential-attestation-created',
            'project-git-credential-attestation-deleted',
            'project-git-credential-bound-created',
            'project-git-credential-bound-deleted',
            'project-git-credential-bound-updated',
            'project-git-credential-grant-attestation-revoked',
            'project-git-credential-grant-attested',
            'project-git-credential-grant-created',
            'project-git-credential-grant-deleted',
            'project-git-credential-grant-updated',
            'project-git-credential-token-minted',
            'project-git-fork-protection-updated',
            'project-git-lfs-toggled',
            'project-git-pr-comments-toggled',
            'project-git-repository-connected',
            'project-git-repository-disconnected',
            'project-git-repository-dispatch-events-toggled',
            'project-git-require-verified-commits-toggled',
            'project-ignored-build-step-updated',
            'project-install-command-updated',
            'project-member-added',
            'project-member-invited',
            'project-member-removed',
            'project-member-removed-batch',
            'project-member-updated',
            'project-move-in-success',
            'project-move-out-failed',
            'project-move-out-started',
            'project-move-out-success',
            'project-name',
            'project-node-version-updated',
            'project-oidc-issuer-mode-updated',
            'project-oidc-token-created',
            'project-options-allowlist',
            'project-output-directory-updated',
            'project-passport-updated',
            'project-password-protection',
            'project-paused',
            'project-perimeters-updated',
            'project-preview-deployment-suffix',
            'project-preview-environment-branch-tracking-updated',
            'project-prioritize-production-builds-updated',
            'project-program-enrollment-changed',
            'project-protected-sourcemaps-updated',
            'project-remove-vercel-request-headers-updated',
            'project-rollback-description-updated',
            'project-rolling-release-aborted',
            'project-rolling-release-approved',
            'project-rolling-release-completed',
            'project-rolling-release-configured',
            'project-rolling-release-continued',
            'project-rolling-release-disabled',
            'project-rolling-release-enabled',
            'project-rolling-release-paused',
            'project-rolling-release-started',
            'project-rolling-release-timer',
            'project-root-directory-updated',
            'project-routes-version-promoted',
            'project-routes-version-restored',
            'project-sandbox-config-updated',
            'project-sandbox-url-protection-updated',
            'project-skew-protection-allowed-domains-updated',
            'project-skew-protection-max-age-updated',
            'project-skew-protection-threshold-updated',
            'project-source-files-outside-root-directory-updated',
            'project-speed-insights-disabled',
            'project-speed-insights-enabled',
            'project-speed-insights-free-data-started',
            'project-sso-protection',
            'project-static-ips-updated',
            'project-transfer-request-accepted',
            'project-transfer-request-canceled',
            'project-transfer-request-created',
            'project-transfer-request-rejected',
            'project-transfer-request-rejected-by-destination',
            'project-trusted-ips',
            'project-trusted-sources',
            'project-unpaused',
            'project-web-analytics-disabled',
            'project-web-analytics-enabled',
            'protected-git-scope-added',
            'protected-git-scope-removed',
            'repository-ci-env-variable-create',
            'repository-ci-env-variable-delete',
            'repository-ci-env-variable-update',
            'runtime-cache-purge-all',
            'saml-connection-created',
            'saml-connection-deleted',
            'saml-idp-material-deleted',
            'saml-idp-material-set',
            'saml-idp-material-system-deleted',
            'saml-idp-material-system-set',
            'saml-login-provider-changed',
            'sandbox-ai-gateway-credentials-configured',
            'sandbox-alias-assigned',
            'sandbox-alias-delete',
            'sandbox-drive-created',
            'sandbox-drive-deleted',
            'sandbox-drive-snapshot-created',
            'sandbox-drive-snapshot-deleted',
            'sandbox-expiry-notification-lead-time-updated',
            'sandbox-npm-credentials-configured',
            'sandbox-processes-updated',
            'sandbox-signed-commit-identity-configured',
            'sandbox-snapshot-regions-updated',
            'scale',
            'scale-auto',
            'schedule-created',
            'schedule-deleted',
            'schedule-disabled',
            'schedule-enabled',
            'schedule-invoked',
            'schedule-updated',
            'secondary-email-added',
            'secondary-email-removed',
            'secondary-email-verified',
            'secret-add',
            'secret-delete',
            'secret-rename',
            'security-list-created',
            'security-list-deleted',
            'security-list-updated',
            'security-plus-updated',
            'set-bio',
            'set-name',
            'set-profiles',
            'set-scale',
            'shared-env-variable-create',
            'shared-env-variable-delete',
            'shared-env-variable-read',
            'shared-env-variable-repo-link',
            'shared-env-variable-repo-unlink',
            'shared-env-variable-update',
            'show-ip-addresses',
            'signup',
            'signup-via-bitbucket',
            'signup-via-github',
            'signup-via-gitlab',
            'speed-insights-settings-updated',
            'spend-created',
            'spend-deleted',
            'spend-updated',
            'sso-login',
            'startup-terms-accepted',
            'storage-accept-tos',
            'storage-access-token-set',
            'storage-accessed-data-browser',
            'storage-connect-project',
            'storage-create',
            'storage-delete',
            'storage-disconnect-project',
            'storage-disconnect-projects',
            'storage-inactive-store-deleted',
            'storage-reset-credentials',
            'storage-resource-repl-command',
            'storage-set-locked',
            'storage-transfer-in-success',
            'storage-transfer-out-success',
            'storage-transfer-request-created',
            'storage-update',
            'storage-update-project-connection',
            'storage-upgrade-project-connection-to-oidc',
            'storage-view-secret',
            'strict-connectors',
            'strict-deployment-protection-settings',
            'strict-password-protection-settings',
            'strict-shareable-links',
            'subscription-created',
            'subscription-product-added',
            'subscription-product-removed',
            'subscription-updated',
            'support-session-created',
            'team',
            'team-agent-billing-migration-decision-changed',
            'team-avatar-update',
            'team-collaboration-settings-updated',
            'team-data-cache-user-disabled-updated',
            'team-default-build-machine-updated',
            'team-default-passport-updated',
            'team-delete',
            'team-deployment-policy-updated',
            'team-deployment-storage-high-retention-opt-in',
            'team-deployment-storage-retention-opt-out',
            'team-domain-verification-created',
            'team-domain-verification-deleted',
            'team-domain-verification-verified',
            'team-email-domain-update',
            'team-emu-updated',
            'team-ended-trial',
            'team-firewall-config-modified',
            'team-firewall-config-promoted',
            'team-git-repository-dispatch-events-toggled',
            'team-git-require-verified-commits-toggled',
            'team-invite-bulk-delete',
            'team-invite-code-reset',
            'team-invite-link-created',
            'team-invite-link-deleted',
            'team-ip-blocking-rules-created',
            'team-ip-blocking-rules-removed',
            'team-member-add',
            'team-member-confirm-request',
            'team-member-decline-request',
            'team-member-delete',
            'team-member-entitlement-added',
            'team-member-entitlement-canceled',
            'team-member-entitlement-reactivated',
            'team-member-entitlement-removed',
            'team-member-join',
            'team-member-leave',
            'team-member-request-access',
            'team-member-role-update',
            'team-member-sso-authorization-attempt',
            'team-mfa-enforcement-updated',
            'team-name-update',
            'team-paid-invoice',
            'team-program-enrollment-changed',
            'team-remote-caching-purge',
            'team-remote-caching-update',
            'team-runtime-cache-updated',
            'team-saml-enforced',
            'team-saml-roles',
            'team-slug-update',
            'team-tokens-invalidated',
            'tracing-configured',
            'tracing-disabled',
            'tracing-paused',
            'tracing-resumed',
            'unlink-login-connection',
            'update-account-flow-dismissed',
            'update-account-flow-triggered',
            'user-auto-block-configured',
            'user-blocked',
            'user-delete',
            'user-delete-requested',
            'user-emu-account-archived',
            'user-emu-account-deleted',
            'user-emu-account-recovered',
            'user-emu-account-update-opted-in',
            'user-emu-account-update-opted-out',
            'user-emu-recovery-email-sent',
            'user-emu-recovery-initiated',
            'user-emu-toggled',
            'user-landing-page-updated',
            'user-mfa-challenge-failed',
            'user-mfa-challenge-initiated',
            'user-mfa-challenge-verified',
            'user-mfa-change-failed',
            'user-mfa-configuration-updated',
            'user-mfa-recovery-code-used',
            'user-mfa-recovery-codes-regenerated',
            'user-mfa-removed',
            'user-mfa-setup-skipped',
            'user-mfa-totp-verification-started',
            'user-mfa-totp-verified',
            'user-phone-removed',
            'user-phone-updated',
            'user-primary-email-updated',
            'user-provider-email-claim-evaluated',
            'user-sudo-mode-removed',
            'user-token-created',
            'user-token-deleted',
            'user-tokens-deleted',
            'user-unblocked',
            'username',
            'v0-chat-ai-usage',
            'v0-chat-created',
            'v0-chat-message-sent',
            'v0-migration-payment-confirmed',
            'v0-migration-subscription-completed',
            'v0-shared-pool-credit-limit-default-updated',
            'v0-shared-pool-credit-limit-updated',
            'vcr-image-deleted',
            'vcr-image-pushed',
            'vcr-repository-created',
            'vcr-repository-deleted',
            'vcr-repository-permission-added',
            'vcr-repository-permission-removed',
            'vcr-repository-permissions-cleared',
            'vcr-repository-visibility-changed',
            'vercel-agent-elevated-permissions-approved',
            'vercel-agent-elevated-permissions-requested',
            'vercel-agent-security-finding-closed',
            'vercel-agent-security-finding-created',
            'vercel-agent-security-finding-dismissed',
            'vercel-agent-security-finding-reopened',
            'vercel-agent-security-finding-resolved',
            'vercel-agent-security-review-policy-deleted',
            'vercel-agent-security-review-policy-updated',
            'vercel-agent-session-created',
            'vercel-agent-team-trial-credits-applied',
            'vercel-app-installation-request-dismissed',
            'vercel-app-installation-requested',
            'vercel-app-installation-updated',
            'vercel-app-installed',
            'vercel-app-tokens-revoked',
            'vercel-app-uninstalled',
            'vercel-ci-repository-github-runners-updated',
            'vercel-ci-repository-settings-updated',
            'vercel-ci-run-approved',
            'vercel-ci-task-analysis-created',
            'vercel-toolbar',
            'vpc-peering-connection-accepted',
            'vpc-peering-connection-deleted',
            'vpc-peering-connection-rejected',
            'vpc-peering-connection-updated',
            'vulnerability-banner-dismissed',
            'web-analytics-summary-subscription-updated',
            'web-analytics-tier-updated',
            'webhook-created',
            'webhook-deleted',
            'webhook-updated',
            'workflow-deployment-key-accessed',
            'xaa-updated',
          ],
          {
            description: 'Event type names that supersede this deprecated event type.',
            default: undefined,
          },
        ),
        { description: 'Event type names that supersede this deprecated event type.' },
      ),
    ),
  },
  { description: 'A user-facing event type.' },
)

export const ListEventTypesResponseSchema = t.Object(
  {
    categories: t.Array(
      t.Object({
        label: t.String(),
        name: t.UnionEnum(
          [
            'account',
            'ai',
            'ai-gateway',
            'billing',
            'connect',
            'deployment',
            'domain',
            'edge',
            'env-variable',
            'feature-flags',
            'firewall',
            'integration',
            'microfrontends',
            'network',
            'observability',
            'other',
            'project',
            'security',
            'storage',
            'team',
            'v0',
            'vercel-app',
            'workflow',
          ],
          { default: undefined },
        ),
      }),
    ),
    types: t.Array(ListEventTypeSchema),
  },
  { description: 'Response returned by the List Event Types endpoint.' },
)

export const FlagSchema = t.Object({
  createdAt: t.Number(),
  createdBy: t.String(),
  description: t.Optional(t.String()),
  environments: t.Record(
    t.String(),
    t.Object({
      active: t.Union([t.Literal(false), t.Literal(true)]),
      fallthrough: t.Union([
        t.Object({ type: t.Literal('variant'), variantId: t.String() }),
        t.Object({
          base: t.Object({ attribute: t.String(), kind: t.String(), type: t.Literal('entity') }),
          defaultVariantId: t.String(),
          type: t.Literal('split'),
          weights: t.Record(t.String(), t.Number()),
        }),
        t.Object({
          base: t.Object({ attribute: t.String(), kind: t.String(), type: t.Literal('entity') }),
          defaultVariantId: t.String(),
          finalPromille: t.Optional(t.Number()),
          rollFromVariantId: t.String(),
          rollToVariantId: t.String(),
          slots: t.Array(t.Object({ durationMs: t.Number(), promille: t.Number() })),
          startTimestamp: t.Number(),
          type: t.Literal('rollout'),
        }),
      ]),
      pausedOutcome: t.Object({ type: t.Literal('variant'), variantId: t.String() }),
      reuse: t.Optional(
        t.Object({ active: t.Union([t.Literal(false), t.Literal(true)]), environment: t.String() }),
      ),
      revision: t.Optional(t.Number()),
      rules: t.Array(
        t.Object({
          conditions: t.Array(
            t.Object({
              cmp: t.UnionEnum(
                [
                  '!contains',
                  '!endsWith',
                  '!eq',
                  '!ex',
                  '!oneOf',
                  '!regex',
                  '!startsWith',
                  'after',
                  'before',
                  'contains',
                  'containsAllOf',
                  'containsAnyOf',
                  'containsNoneOf',
                  'endsWith',
                  'eq',
                  'ex',
                  'gt',
                  'gte',
                  'lt',
                  'lte',
                  'oneOf',
                  'regex',
                  'startsWith',
                ],
                { default: undefined },
              ),
              cmpOptions: t.Optional(
                t.Object({ ignoreCase: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) }),
              ),
              lhs: t.Union([
                t.Object({ type: t.Literal('segment') }),
                t.Object({ attribute: t.String(), kind: t.String(), type: t.Literal('entity') }),
              ]),
              rhs: t.Optional(
                t.Union([
                  t.String(),
                  t.Number(),
                  t.Object({
                    items: t.Array(
                      t.Union([
                        t.Object({
                          label: t.Optional(t.String()),
                          note: t.Optional(t.String()),
                          value: t.Number(),
                        }),
                        t.Object({
                          label: t.Optional(t.String()),
                          note: t.Optional(t.String()),
                          value: t.String(),
                        }),
                      ]),
                    ),
                    type: t.UnionEnum(['list', 'list/inline'], { default: undefined }),
                  }),
                  t.Object({ flags: t.String(), pattern: t.String(), type: t.Literal('regex') }),
                  t.Union([t.Literal(false), t.Literal(true)]),
                ]),
              ),
            }),
          ),
          id: t.String(),
          outcome: t.Union([
            t.Object({ type: t.Literal('variant'), variantId: t.String() }),
            t.Object({
              base: t.Object({
                attribute: t.String(),
                kind: t.String(),
                type: t.Literal('entity'),
              }),
              defaultVariantId: t.String(),
              type: t.Literal('split'),
              weights: t.Record(t.String(), t.Number()),
            }),
            t.Object({
              base: t.Object({
                attribute: t.String(),
                kind: t.String(),
                type: t.Literal('entity'),
              }),
              defaultVariantId: t.String(),
              finalPromille: t.Optional(t.Number()),
              rollFromVariantId: t.String(),
              rollToVariantId: t.String(),
              slots: t.Array(t.Object({ durationMs: t.Number(), promille: t.Number() })),
              startTimestamp: t.Number(),
              type: t.Literal('rollout'),
            }),
          ]),
        }),
      ),
      targets: t.Optional(
        t.Record(
          t.String(),
          t.Record(
            t.String(),
            t.Record(
              t.String(),
              t.Array(t.Object({ note: t.Optional(t.String()), value: t.String() })),
            ),
          ),
        ),
      ),
    }),
  ),
  id: t.String(),
  kind: t.UnionEnum(['boolean', 'json', 'number', 'string'], { default: undefined }),
  maintainerIds: t.Optional(t.Array(t.String())),
  ownerId: t.String(),
  permanent: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
  projectId: t.String(),
  revision: t.Number(),
  seed: t.Number(),
  seenInProduction: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
  slug: t.String(),
  state: t.UnionEnum(['active', 'archived'], { default: undefined }),
  tags: t.Optional(t.Array(t.String())),
  typeName: t.Literal('flag'),
  updatedAt: t.Number(),
  updatedBy: t.Optional(t.String()),
  variants: t.Array(
    t.Object({
      description: t.Optional(t.String()),
      id: t.String(),
      label: t.Optional(t.String()),
      value: t.Union([
        t.Union([
          t.String(),
          t.Number(),
          t.Object({}),
          t.Array(t.Unknown()),
          t.Union([t.Literal(false), t.Literal(true)]),
        ]),
        t.Null(),
      ]),
    }),
  ),
  metadata: t.Optional(
    t.Object({ creator: t.Optional(t.Object({ id: t.String(), name: t.String() })) }),
  ),
})

export const MarketplaceFlagSchema = t.Object({
  category: t.Optional(t.UnionEnum(['experiment', 'flag'], { default: undefined })),
  createdAt: t.Optional(t.Number()),
  description: t.Optional(t.String()),
  externalId: t.String(),
  id: t.String(),
  integrationConfigurationId: t.String(),
  name: t.Optional(t.String()),
  origin: t.String(),
  ownerId: t.String(),
  projectId: t.String(),
  resourceId: t.String(),
  slug: t.String(),
  state: t.UnionEnum(['active', 'archived'], { default: undefined }),
  typeName: t.Literal('marketplaceFlag'),
  updatedAt: t.Optional(t.Number()),
})

export const SegmentSchema = t.Object({
  createdAt: t.Number(),
  createdBy: t.Optional(t.String()),
  data: t.Object({
    exclude: t.Optional(
      t.Record(
        t.String(),
        t.Record(
          t.String(),
          t.Array(t.Object({ note: t.Optional(t.String()), value: t.String() })),
        ),
      ),
    ),
    include: t.Optional(
      t.Record(
        t.String(),
        t.Record(
          t.String(),
          t.Array(t.Object({ note: t.Optional(t.String()), value: t.String() })),
        ),
      ),
    ),
    rules: t.Optional(
      t.Array(
        t.Object({
          conditions: t.Array(
            t.Object({
              cmp: t.UnionEnum(
                [
                  '!contains',
                  '!endsWith',
                  '!eq',
                  '!ex',
                  '!oneOf',
                  '!regex',
                  '!startsWith',
                  'after',
                  'before',
                  'contains',
                  'containsAllOf',
                  'containsAnyOf',
                  'containsNoneOf',
                  'endsWith',
                  'eq',
                  'ex',
                  'gt',
                  'gte',
                  'lt',
                  'lte',
                  'oneOf',
                  'regex',
                  'startsWith',
                ],
                { default: undefined },
              ),
              cmpOptions: t.Optional(
                t.Object({ ignoreCase: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) }),
              ),
              lhs: t.Union([
                t.Object({ type: t.Literal('segment') }),
                t.Object({ attribute: t.String(), kind: t.String(), type: t.Literal('entity') }),
              ]),
              rhs: t.Optional(
                t.Union([
                  t.String(),
                  t.Number(),
                  t.Object({
                    items: t.Array(
                      t.Union([
                        t.Object({
                          label: t.Optional(t.String()),
                          note: t.Optional(t.String()),
                          value: t.Number(),
                        }),
                        t.Object({
                          label: t.Optional(t.String()),
                          note: t.Optional(t.String()),
                          value: t.String(),
                        }),
                      ]),
                    ),
                    type: t.UnionEnum(['list', 'list/inline'], { default: undefined }),
                  }),
                  t.Object({ flags: t.String(), pattern: t.String(), type: t.Literal('regex') }),
                  t.Union([t.Literal(false), t.Literal(true)]),
                ]),
              ),
            }),
          ),
          id: t.String(),
          outcome: t.Union([
            t.Object({ type: t.Literal('all') }),
            t.Object({
              base: t.Object({
                attribute: t.String(),
                kind: t.String(),
                type: t.Literal('entity'),
              }),
              passPromille: t.Number(),
              type: t.Literal('split'),
            }),
          ]),
        }),
      ),
    ),
  }),
  description: t.Optional(t.String()),
  hint: t.String(),
  id: t.String(),
  label: t.String(),
  projectId: t.String(),
  slug: t.String(),
  typeName: t.Literal('segment'),
  updatedAt: t.Number(),
  usedByFlags: t.Optional(t.Array(t.String())),
  usedBySegments: t.Optional(t.Array(t.String())),
  metadata: t.Optional(
    t.Object({ creator: t.Optional(t.Object({ id: t.String(), name: t.String() })) }),
  ),
})

export const FlagsSdkKeyWithSecretsSchema = t.Object(
  {
    createdAt: t.Number(),
    createdBy: t.String(),
    deletedAt: t.Optional(t.Number()),
    environment: t.String(),
    hashKey: t.String(),
    label: t.Optional(t.String()),
    partialKeyValue: t.String({
      description:
        'Partially-masked representation of the SDK key value, safe to display in UIs. The value is the `vf_<type>_` prefix followed by the first 3 characters of the secret portion and a fixed 8-character `*` mask (e.g. `vf_server_abc********`).',
    }),
    projectId: t.String(),
    type: t.UnionEnum(['client', 'mobile', 'server'], { default: undefined }),
    updatedAt: t.Number(),
    keyValue: t.String({ description: 'Cleartext value of the SDK key.' }),
    tokenValue: t.Optional(
      t.String({
        description:
          'Cleartext value of the Global Config token, when the project has a Global Config connection.',
      }),
    ),
  },
  {
    description:
      'Representation of a Flags SDK key returned by CREATE. Includes cleartext secrets (`keyValue`, `tokenValue`, `connectionString`) which are only ever disclosed once, on creation.',
  },
)

export const APIKeyQuotaSchema = t.Object(
  {
    quotaEntityId: t.String({ description: 'The unique identifier for the quota.' }),
    limitAmount: t.Number({ description: 'The quota limit amount.' }),
    currentSpend: t.Number({ description: 'The current amount spent against the quota.' }),
    currentByokSpend: t.Number({ description: 'The current BYOK spend (tracked separately).' }),
    includeByokInQuota: t.Boolean({
      description: 'Whether BYOK (Bring Your Own Key) spend counts against the quota.',
    }),
    refreshPeriod: t.Union([t.String(), t.String(), t.String(), t.String()], {
      description: 'How often the quota refreshes.',
    }),
    active: t.Boolean({ description: 'Whether the quota is currently active.' }),
    archived: t.Boolean({ description: 'Whether the quota has been archived.' }),
    alertThresholds: t.Optional(
      t.Array(t.Number(), {
        description:
          'Spend percentages (a subset of [50, 75, 100]) at which to send a spend alert. Empty or undefined disables alerts.',
      }),
    ),
    createdAt: t.Number({
      description: 'Timestamp (in milliseconds) of when the quota was created.',
    }),
    updatedAt: t.Number({
      description: 'Timestamp (in milliseconds) of when the quota was last updated.',
    }),
  },
  { description: 'AI Gateway quota associated with an API key.' },
)

export const APIKeySchema = t.Object(
  {
    id: t.String({
      example: '5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391',
      description: 'The unique identifier of the API key.',
    }),
    name: t.String({
      example: 'API Key for AI Gateway',
      description: 'The human-readable name of the API key.',
    }),
    partialKey: t.String({
      example: 't7V',
      description:
        'The last few characters of the API key string, for helping identify the API key.',
    }),
    teamId: t.String({
      example: 'team_123a6c5209bc3778245d011443644c8d27dc2c50',
      description: 'The ID of the team that the API key grants access to.',
    }),
    purpose: t.String({
      example: 'ai-gateway',
      description: "The API key's purpose, i.e. what resources it can be used with.",
    }),
    projectId: t.Union([
      t.String({
        example: 'prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB',
        description:
          'The ID of the project that this API key grants access to.\n\nWhen this is unset, the API key grants access to all projects in the team.',
      }),
      t.Null(),
    ]),
    expiresAt: t.Union([
      t.Number({
        example: 1632816536002,
        description: 'Timestamp (in milliseconds) of when the API key expires.',
      }),
      t.Null(),
    ]),
    activeAt: t.Number({
      example: 1632816536002,
      description: 'Timestamp (in milliseconds) of when the API key was most recently used.',
    }),
    createdAt: t.Number({
      example: 1632816536002,
      description: 'Timestamp (in milliseconds) of when the API key was created.',
    }),
    createdBy: t.String({
      example: 'ZspSRT4ljIEEmMHgoDwKWDei',
      description: 'The ID of the user who created the API key.',
    }),
    leakedAt: t.Union([
      t.Number({
        example: 1632816536002,
        description: 'Timestamp (in milliseconds) of when the API key was marked as leaked.',
      }),
      t.Null(),
    ]),
    leakedUrl: t.Union([
      t.String({ description: 'URL where the API key was discovered as leaked.' }),
      t.Null(),
    ]),
    createdByAppId: t.Union([
      t.String({ description: 'The ID of the app that created the API key, if any' }),
      t.Null(),
    ]),
    quota: t.Optional(APIKeyQuotaSchema),
    metadata: t.Optional(
      t.Object(
        {},
        {
          description:
            "Generic metadata attached to the API key.\n\nThe accepted shape depends on the key's `purpose` and is validated when the key is created. For `ai-gateway` keys this carries `environment` and `spendAttribution`.",
        },
      ),
    ),
  },
  { description: 'Represents an API key.' },
)

export const ACLActionSchema = t.UnionEnum(['create', 'delete', 'list', 'read', 'update'], {
  description:
    'Requested and authorized operations when `checkPermissions` is used. Legacy `includePermissions` responses contain a broader, non-authoritative permission summary.',
  default: undefined,
})

export const OrganizationSchema = t.Object({
  avatar: t.Union([t.String(), t.Null()]),
  createdAt: t.String(),
  name: t.Optional(
    t.String({
      description:
        "The organization's display name. Optional: organizations created before the name attribute existed have no stored value. New orgs always get one (provided or slug-derived) via the service layer.",
    }),
  ),
  organizationId: t.String(),
  requiresAuthentication: t.Optional(
    t.Union([t.Literal(false), t.Literal(true)], {
      description:
        'Whether the user must sign in again, for example with SSO, to access the organization. Present when listing organizations.',
    }),
  ),
  slug: t.String(),
  teamCount: t.Number(),
  teamId: t.String(),
  updatedAt: t.String(),
  userRole: t.Optional(
    t.String({
      description:
        "The authenticated user's role in the organization. Present on read endpoints when the user holds an organization role.",
    }),
  ),
})

export const OrganizationTeamListItemSchema = t.Object(
  {
    avatar: t.Union([
      t.String({ description: "The ID of the file used as the Team's avatar, or `null` if none." }),
      t.Null(),
    ]),
    billingPlan: t.Optional(
      t.UnionEnum(['enterprise', 'platform'], {
        description:
          "Billing profile of the organization link: how this team settles within the organization. This is not the team's billing.plan or planIteration. Links with `enterprise` billing participate in organization-level billing and usage rollups. This field is optional for legacy links that have no stored profile.",
        default: undefined,
      }),
    ),
    createdAt: t.String({
      description: 'ISO timestamp of when the team was linked to the organization.',
    }),
    dsyncMode: t.UnionEnum(['organization', 'team'], {
      description: "Whether the organization's Directory Sync manages the team's memberships.",
      default: undefined,
    }),
    memberCount: t.Optional(
      t.Number({
        description:
          'Present only when the request sets `includeMemberCount=true`. Number of members on the Team, including pending memberships and organization Directory Sync grants. Excludes suppressed memberships and email invitations that do not have a membership record.',
      }),
    ),
    name: t.Union([
      t.String({ description: "The Team's display name, or `null` if none has been set." }),
      t.Null(),
    ]),
    organizationId: t.String({ description: 'The ID of the organization the team belongs to.' }),
    slug: t.String({ description: "The Team's slug, unique across Vercel." }),
    ssoMode: t.UnionEnum(['organization', 'team'], { default: undefined }),
    teamId: t.String({ description: "The Team's unique identifier." }),
    updatedAt: t.String({ description: 'ISO timestamp of when the link was last updated.' }),
  },
  {
    description:
      "An org-team link enriched with the linked team's display fields, as returned by the list-teams endpoint. We project to an explicit flat interface instead of spreading the ElectroDB `OrganizationTeamItem` because its recursive generics break the OpenAPI generator (which would silently drop the route).",
  },
)

export const OrganizationTeamSchema = t.Object({
  billingPlan: t.Optional(
    t.UnionEnum(['enterprise', 'platform'], {
      description:
        "The child team's billing profile within the organization. Optional: links created before this attribute existed have no stored value.",
      default: undefined,
    }),
  ),
  createdAt: t.String(),
  dsyncMode: t.UnionEnum(['organization', 'team'], {
    description: "Whether the organization's Directory Sync manages the team's memberships.",
    default: undefined,
  }),
  organizationId: t.String(),
  ssoMode: t.UnionEnum(['organization', 'team'], { default: undefined }),
  teamId: t.String(),
  updatedAt: t.String(),
})

export const OrganizationDirectorySyncGroupSchema = t.Object(
  {
    assignments: t.Union([
      t.Object(
        {
          organizationPermissions: t.Array(t.Literal('OrgAdmin'), {
            description: 'Organization-level permissions assigned to the directory group.',
          }),
          teamRoles: t.Array(
            t.UnionEnum(
              [
                'BILLING',
                'CONTRIBUTOR',
                'DEVELOPER',
                'MEMBER',
                'OWNER',
                'SECURITY',
                'VIEWER',
                'VIEWER_FOR_PLUS',
              ],
              {
                description: 'Roles for linked child teams without an explicit team assignment.',
                default: undefined,
              },
            ),
            { description: 'Roles for linked child teams without an explicit team assignment.' },
          ),
          teams: t.Record(
            t.String(),
            t.Object(
              {
                teamRoles: t.Array(
                  t.UnionEnum(
                    [
                      'BILLING',
                      'CONTRIBUTOR',
                      'DEVELOPER',
                      'MEMBER',
                      'OWNER',
                      'SECURITY',
                      'VIEWER',
                      'VIEWER_FOR_PLUS',
                    ],
                    { default: undefined },
                  ),
                ),
              },
              { description: 'Replaces the default team roles for each specified child team.' },
            ),
            { description: 'Replaces the default team roles for each specified child team.' },
          ),
        },
        { description: '`null` when the group has no Directory Sync group configuration.' },
      ),
      t.Null(),
    ]),
    createdAt: t.Union([
      t.String({ description: '`null` when the group has no Directory Sync group configuration.' }),
      t.Null(),
    ]),
    directoryGroupId: t.String(),
    directoryId: t.String(),
    name: t.String({ description: "The group's name in the Identity Provider directory." }),
    organizationId: t.String(),
    updatedAt: t.Union([
      t.String({ description: '`null` when the group has no Directory Sync group configuration.' }),
      t.Null(),
    ]),
  },
  {
    description:
      "A group from the organization's Identity Provider directory, joined with its Directory Sync group configuration when one exists.",
  },
)

export const NamedSandboxSchema = t.Object(
  {
    architecture: t.Optional(
      t.UnionEnum(['amd64', 'arm64'], {
        description: 'CPU architecture of the sandbox. This value does not change.',
        default: undefined,
      }),
    ),
    createdAt: t.Number({
      example: 1750344501629,
      description: 'The time when the named sandbox was created, in milliseconds since the epoch.',
    }),
    currentSessionId: t.String({ description: 'Current session ID the sandbox is pointing to.' }),
    currentSnapshotId: t.Optional(
      t.String({ description: 'Current snapshot ID that the named sandbox is pointing to.' }),
    ),
    cwd: t.Optional(
      t.String({
        example: '/vercel/sandbox',
        description: 'The working directory of the sandbox.',
      }),
    ),
    expiresAt: t.Optional(
      t.Number({
        example: 1750344801629,
        description:
          'The time at which the currently running sandbox will time out, in milliseconds since the epoch. Only present while a session is running.',
      }),
    ),
    expiryNotificationLeadTime: t.Number({
      example: 60000,
      description:
        'How long before a session expires, in milliseconds, the `sandbox.session.expiring` webhook is sent. It affects only that webhook. When a deadline is closer than the lead time, the webhook is sent right away: at the start of a session whose timeout is shorter, and after each extension that leaves the deadline within the lead time.',
    }),
    failoverRegions: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'arn1',
            'bom1',
            'cdg1',
            'cle1',
            'cpt1',
            'dub1',
            'fra1',
            'gru1',
            'hkg1',
            'hnd1',
            'iad1',
            'icn1',
            'kix1',
            'lhr1',
            'pdx1',
            'sfo1',
            'sin1',
            'syd1',
            'yul1',
          ],
          {
            example: ['sfo1', 'cle1'],
            description: 'The regions the sandbox fails over to. Empty when it does not fail over.',
            default: undefined,
          },
        ),
        {
          example: ['sfo1', 'cle1'],
          description: 'The regions the sandbox fails over to. Empty when it does not fail over.',
        },
      ),
    ),
    image: t.Optional(
      t.String({
        example:
          'my-team/my-project/my-repo@sha256:2c4e8f9a1b3d5e7f091a2b3c4d5e6f708192a3b4c5d6e7f8091a2b3c4d5e6f708',
        description:
          'Owner-qualified, digest-pinned reference of the container image the sandbox was created from ("{team}/{project}/{repository}@{manifestDigest}").',
      }),
    ),
    keepLastSnapshots: t.Optional(
      t.Object(
        {
          count: t.Number({ example: 5, description: 'Number of most recent snapshots to keep.' }),
          deleteEvicted: t.Union([t.Literal(false), t.Literal(true)], {
            example: true,
            description: 'Whether to immediately delete evicted snapshots.',
          }),
          expiration: t.Optional(
            t.Number({
              example: 604800000,
              description: 'Expiration time in milliseconds for kept snapshots.',
            }),
          ),
        },
        { description: 'Keep-last snapshot configuration.' },
      ),
    ),
    memory: t.Optional(t.Number({ example: 1024, description: 'Memory allocated in MB.' })),
    mounts: t.Optional(
      t.Record(
        t.String(),
        t.Object(
          {
            drive: t.String(),
            mode: t.Optional(
              t.UnionEnum(['read-only', 'read-write', 'snapshot'], { default: undefined }),
            ),
            snapshot: t.Optional(t.String()),
          },
          { description: 'Key-value pairs of mount path and drive.' },
        ),
        { description: 'Key-value pairs of mount path and drive.' },
      ),
    ),
    name: t.String({ example: 'my-sandbox', description: 'The unique identifier of the sandbox.' }),
    networkId: t.Optional(
      t.String({
        description: 'The Connect network id for the target Secure Compute private network.',
      }),
    ),
    networkPolicy: t.Optional(
      t.Object(
        {
          allowedCIDRs: t.Optional(t.Array(t.String())),
          allowedDomains: t.Optional(t.Array(t.String())),
          deniedCIDRs: t.Optional(t.Array(t.String())),
          mode: t.UnionEnum(['allow-all', 'custom', 'default-allow', 'default-deny', 'deny-all'], {
            default: undefined,
          }),
          s3Key: t.Optional(t.String()),
        },
        { description: 'Network policy configuration.' },
      ),
    ),
    persistent: t.Union([t.Literal(false), t.Literal(true)], {
      example: true,
      description:
        'Whether the sandbox persists its state across restarts via automatic snapshots.',
    }),
    region: t.Optional(
      t.String({
        example: 'iad1',
        description:
          'The region the sandbox is pinned to: the region stored on the sandbox, otherwise the platform default. Where a running session actually landed is reported by `session.region`.',
      }),
    ),
    runtime: t.Optional(t.String({ example: 'node22', description: 'Runtime identifier.' })),
    snapshotExpiration: t.Optional(
      t.Number({
        example: 604800000,
        description: 'Default snapshot expiration time in milliseconds. 0 means no expiration.',
      }),
    ),
    status: t.UnionEnum(['running', 'stopped', 'stopping'], {
      example: 'running',
      description: 'The status of the current sandbox.',
      default: undefined,
    }),
    statusUpdatedAt: t.Number({
      example: 1750344501629,
      description:
        'The time when the sandbox status was last updated, in milliseconds since the epoch.',
    }),
    tags: t.Optional(
      t.Record(t.String(), t.String(), {
        example: { team: 'hive', user: 'bob' },
        description: 'Key-value tags attached to the named sandbox.',
      }),
    ),
    timeout: t.Optional(t.Number({ example: 300000, description: 'Timeout in milliseconds.' })),
    totalActiveCpuDurationMs: t.Optional(
      t.Number({
        example: 5000,
        description: 'Cumulative active CPU duration in milliseconds across all sandbox runs.',
      }),
    ),
    totalDurationMs: t.Optional(
      t.Number({
        example: 60000,
        description: 'Cumulative wall-clock duration in milliseconds across all sandbox runs.',
      }),
    ),
    totalEgressBytes: t.Optional(
      t.Number({ example: 4096, description: 'Cumulative egress bytes across all sandbox runs.' }),
    ),
    totalIngressBytes: t.Optional(
      t.Number({ example: 2048, description: 'Cumulative ingress bytes across all sandbox runs.' }),
    ),
    updatedAt: t.Number({
      example: 1750344501629,
      description:
        'The time when the named sandbox was last updated, in milliseconds since the epoch.',
    }),
    vcpus: t.Optional(t.Number({ example: 2, description: 'Number of virtual CPUs allocated.' })),
    workloadType: t.Optional(
      t.UnionEnum(['sandbox', 'v0'], {
        description: 'The workload type of this sandbox.',
        default: undefined,
      }),
    ),
  },
  { description: 'This object contains information related to a Vercel NamedSandbox.' },
)

export const SandboxPublicRouteSchema = t.Object(
  {
    port: t.Number({ description: 'The user port number that the route is mapped to.' }),
    subdomain: t.String({ description: 'The subdomain assigned to this route.' }),
    system: t.Optional(
      t.Literal(true, {
        description: 'Whether the route is reserved by the system (e.g. for internal use).',
      }),
    ),
    url: t.String({ description: 'A public URL to access the corresponding port in the Sandbox.' }),
  },
  { description: 'This object represents a public route in a Vercel Sandbox.' },
)

export const SandboxForwardRuleSchema = t.Object(
  {
    domain: t.String({
      description: 'The domain (or wildcard pattern) that this forwarding rule applies to.',
    }),
    forwardURL: t.String({ description: 'The URL to forward matching requests to.' }),
    matchDimensions: t.Optional(
      t.Array(t.String(), {
        example: ['path', 'method'],
        description: 'Request dimensions used to match this rule. Matcher values are omitted.',
      }),
    ),
  },
  { description: 'Rules that forward outgoing requests matching specific domains.' },
)

export const SandboxInjectionRuleSchema = t.Object(
  {
    domain: t.String({
      example: 'api.vercel.com',
      description:
        'The domain (or pattern) that this injection rule applies to. Supports wildcards like *.vercel.com.',
    }),
    headerNames: t.Optional(
      t.Array(t.String(), {
        example: ['Authorization', 'X-API-Key'],
        description:
          'The names of HTTP headers that have value that will be injected for requests to this domain.',
      }),
    ),
    matchDimensions: t.Optional(
      t.Array(t.String(), {
        example: ['path', 'method'],
        description: 'Request dimensions used to match this rule. Matcher values are omitted.',
      }),
    ),
  },
  { description: 'HTTP header injection rules for outgoing requests matching specific domains.' },
)

export const SandboxResponseRuleSchema = t.Object(
  {
    domain: t.String({
      description: 'The domain (or wildcard pattern) that this response rule applies to.',
    }),
    matchDimensions: t.Optional(
      t.Array(t.String(), {
        example: ['path', 'method'],
        description: 'Request dimensions used to match this rule. Matcher values are omitted.',
      }),
    ),
    statusCode: t.Number({ description: 'The HTTP status code returned for matching requests.' }),
  },
  { description: 'Rules that return custom responses for requests matching specific domains.' },
)

export const SandboxNetworkPolicySchema = t.Object(
  {
    allowedCIDRs: t.Optional(
      t.Array(t.String(), {
        example: ['10.0.0.0/8'],
        description:
          'List of IP address ranges (in CIDR notation) the sandbox is allowed to connect to.',
      }),
    ),
    allowedDomains: t.Optional(
      t.Array(t.String(), {
        example: ['api.vercel.com', '*.example.com'],
        description:
          'List of domain names the sandbox is allowed to connect to. Supports wildcard patterns (e.g., "*.vercel.com" matches all subdomains).',
      }),
    ),
    deniedCIDRs: t.Optional(
      t.Array(t.String(), {
        example: ['10.0.0.0/8'],
        description:
          'List of IP address ranges (in CIDR notation) the sandbox is blocked from connecting to. These rules take precedence over all allowed rules.',
      }),
    ),
    forwardRules: t.Optional(
      t.Array(SandboxForwardRuleSchema, {
        description: 'Rules that forward outgoing requests matching specific domains.',
      }),
    ),
    injectionRules: t.Optional(
      t.Array(SandboxInjectionRuleSchema, {
        description: 'HTTP header injection rules for outgoing requests matching specific domains.',
      }),
    ),
    mode: t.UnionEnum(['allow-all', 'custom', 'deny-all'], {
      example: 'custom',
      description:
        "The network policy mode. - 'allow-all': All traffic is allowed. - 'deny-all': All traffic is blocked. - 'custom': Traffic is controlled by explicit allow/deny rules.",
      default: undefined,
    }),
    responseRules: t.Optional(
      t.Array(SandboxResponseRuleSchema, {
        description: 'Rules that return custom responses for requests matching specific domains.',
      }),
    ),
  },
  { description: 'The network policy applied to this sandbox, if any.' },
)

export const SessionSchema = t.Object(
  {
    abortedAt: t.Optional(
      t.Number({
        example: 1750344501629,
        description: 'The time when the sandbox was aborted, in milliseconds since the epoch.',
      }),
    ),
    activeCpuDurationMs: t.Optional(
      t.Number({
        example: 42,
        description:
          'The amount of CPU time the sandbox consumed, if available, in milliseconds. This value is only available once the sandbox is stopped, and only if it stopped successfully.',
      }),
    ),
    architecture: t.Optional(
      t.UnionEnum(['amd64', 'arm64'], {
        description: 'CPU architecture of the sandbox.',
        default: undefined,
      }),
    ),
    createdAt: t.Number({
      example: 1750344501629,
      description: 'The time when the sandbox was created, in milliseconds since the epoch.',
    }),
    cwd: t.String({
      example: '/vercel/sandbox',
      description: 'The working directory of the sandbox.',
    }),
    duration: t.Optional(
      t.Number({ example: 3600000, description: 'The duration of the sandbox in milliseconds.' }),
    ),
    id: t.String({
      example: 'sbx_123a6c5209bc3778245d011443644c8d27dc2c50',
      description: 'The unique identifier of the sandbox.',
    }),
    memory: t.Number({ example: 2048, description: 'Memory allocated to this sandbox in MB.' }),
    networkPolicy: t.Optional(SandboxNetworkPolicySchema),
    networkTransfer: t.Optional(
      t.Object(
        { egress: t.Number(), ingress: t.Number() },
        {
          example: { in: 12543852, out: 15368 },
          description:
            'The quantity of data transfered to and from the sandbox, in bytes. This value is only available once the sandbox is stopped, and only if it stopped successfully.',
        },
      ),
    ),
    projectId: t.String({
      example: 'prj_123a6c5209bc3778245d011443644c8d27dc2c50',
      description: 'The unique identifier of the project associated with this session.',
    }),
    region: t.String({ example: 'iad1', description: 'The region where the sandbox is hosted.' }),
    requestedAt: t.Number({
      example: 1750344501629,
      description: 'The time when the sandbox was requested, in milliseconds since the epoch.',
    }),
    requestedStopAt: t.Optional(
      t.Number({
        example: 1750344501629,
        description:
          'The time when the sandbox was requested to stop, in milliseconds since the epoch.',
      }),
    ),
    runtime: t.String({ example: 'node22', description: 'The runtime of the sandbox.' }),
    snapshottedAt: t.Optional(
      t.Number({
        example: 1750344501629,
        description: 'The time when a snapshot was requested, in milliseconds since the epoch.',
      }),
    ),
    sourceSandboxName: t.String({
      example: 'my-sandbox',
      description: 'The name of the source sandbox.',
    }),
    sourceSnapshotId: t.Optional(
      t.String({
        example: 'snap_123a6c5209bc3778245d011443644c8d27dc2c50',
        description: 'The unique identifier of the snapshot associated with this sandbox, if any.',
      }),
    ),
    startedAt: t.Optional(
      t.Number({
        example: 1750344501629,
        description: 'The time when the sandbox was started, in milliseconds since the epoch.',
      }),
    ),
    status: t.UnionEnum(
      ['aborted', 'failed', 'pending', 'running', 'snapshotting', 'stopped', 'stopping'],
      { example: 'running', description: 'The status of the sandbox.', default: undefined },
    ),
    stoppedAt: t.Optional(
      t.Number({
        example: 1750344501629,
        description: 'The time when the sandbox was stopped, in milliseconds since the epoch.',
      }),
    ),
    stopReason: t.Optional(
      t.UnionEnum(['error', 'exited', 'requested', 'snapshot', 'timeout'], {
        example: 'requested',
        description:
          'Why the sandbox stopped: `requested` for a stop requested through the API, `snapshot` for a stop to take a snapshot, `timeout` when the sandbox reached its timeout, `exited` when its main process exited on its own, and `error` when it failed or was stopped by the platform.',
        default: undefined,
      }),
    ),
    timeout: t.Number({
      example: 3600000,
      description: 'The maximum amount of time the sandbox will run for in milliseconds.',
    }),
    updatedAt: t.Number({
      example: 1750344501629,
      description: 'The last time the sandbox was updated, in milliseconds since the epoch.',
    }),
    vcpus: t.Number({ example: 2, description: 'Number of vCPUs allocated to this sandbox.' }),
    workloadType: t.Optional(
      t.UnionEnum(['sandbox', 'v0'], {
        description: 'The workload type of this sandbox.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'This object contains information related to a Vercel Sandbox Session. v2 endpoints return "session" instead of "sandbox" as the response wrapper key.',
  },
)

export const SnapshotSchema = t.Object(
  {
    architecture: t.Optional(
      t.UnionEnum(['amd64', 'arm64'], {
        description: 'CPU architecture required to restore the snapshot.',
        default: undefined,
      }),
    ),
    createdAt: t.Number({
      example: 1750344501629,
      description: 'The time when the snapshot was created, in milliseconds since the epoch.',
    }),
    creationMethod: t.Optional(
      t.UnionEnum(['automatic', 'manual'], {
        example: 'manual',
        description: 'The method used to create the snapshot.',
        default: undefined,
      }),
    ),
    expiresAt: t.Optional(
      t.Number({
        example: 1750344501629,
        description:
          'The time when the snapshot will expire, in milliseconds since the epoch. If not set, the snapshot does not have any expiration.',
      }),
    ),
    id: t.String({
      example: 'snap_123a6c5209bc3778245d011443644c8d27dc2c50',
      description: 'The unique identifier of the snapshot.',
    }),
    lastUsedAt: t.Number({
      example: 1750344501629,
      description:
        'The last time the snapshot was used (e.g. to resume or create a sandbox), in milliseconds since the epoch. Falls back to `createdAt` for older snapshots that predate this field.',
    }),
    parentId: t.Optional(
      t.String({
        example: 'snap_parent123',
        description:
          'The unique identifier of the parent snapshot, if this snapshot was created from another snapshot.',
      }),
    ),
    region: t.Optional(
      t.String({ example: 'iad1', description: 'The region where the snapshot is stored.' }),
    ),
    regions: t.Optional(
      t.Array(t.String(), {
        example: ['iad1', 'sfo1'],
        description: 'The regions where the snapshot is available.',
      }),
    ),
    sizeBytes: t.Number({ example: 104857600, description: 'The size of the snapshot in bytes.' }),
    sourceSessionId: t.String({
      example: 'sbx_123a6c5209bc3778245d011443644c8d27dc2c50',
      description: 'The unique identifier of the session from which the snapshot was created.',
    }),
    status: t.UnionEnum(['created', 'deleted', 'failed'], {
      example: 'created',
      description: 'The status of the snapshot.',
      default: undefined,
    }),
    updatedAt: t.Number({
      example: 1750344501629,
      description: 'The last time the snapshot was updated, in milliseconds since the epoch.',
    }),
    workloadType: t.Optional(
      t.UnionEnum(['sandbox', 'v0'], {
        description: 'The workload type of this snapshot.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'This object contains information related to a Snapshot of a Vercel Sandbox session (v2 API).',
  },
)

export const SessionCommandSchema = t.Object(
  {
    args: t.Array(t.String(), {
      example: ['run', 'build'],
      description: 'The arguments of the command.',
    }),
    cwd: t.String({
      example: '/vercel/sandbox',
      description: 'The current working directory of the command.',
    }),
    durationMs: t.Optional(
      t.Number({
        example: 1234,
        description: 'Duration of the command execution in milliseconds.',
      }),
    ),
    exitCode: t.Union([
      t.Number({
        example: 0,
        description:
          'The exit code of the command, or `null` if no exit code has been recorded. The exit code is recorded only when a request waits for the command to finish (`wait=true` when running or getting the command). Polling without `wait=true` returns `null` until such a request records it, even if the command has already finished.',
      }),
      t.Null(),
    ]),
    id: t.String({
      example: 'cmd_123a6c5209bc3778245d011443644c8d27dc2c50',
      description: 'The ID of the command.',
    }),
    name: t.String({ example: 'npm', description: 'The name of the command.' }),
    sessionId: t.String({
      example: 'sbx_123a6c5209bc3778245d011443644c8d27dc2c50',
      description: 'The ID of the session associated with the command.',
    }),
    startedAt: t.Number({
      example: 1673123456789,
      description: 'When the command was started, in milliseconds since the epoch.',
    }),
  },
  { description: 'This object represents a command run in a Vercel Sandbox session (v2 API).' },
)

export const InvitedTeamMemberSchema = t.Object(
  {
    email: t.String({ example: 'john@user.co', description: 'The email of the invited user.' }),
    role: t.UnionEnum(
      [
        'BILLING',
        'CONTRIBUTOR',
        'DEVELOPER',
        'MEMBER',
        'OWNER',
        'SECURITY',
        'VIEWER',
        'VIEWER_FOR_PLUS',
      ],
      { example: 'MEMBER', description: 'The role used for the invitation', default: undefined },
    ),
    teamPermissions: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'AiGatewayBudgetManager',
            'AiGatewayCredits',
            'AiGatewaySettings',
            'AiGatewayTranscriptsManager',
            'AiGatewayTranscriptsViewer',
            'AiGatewayUser',
            'ConnectorManager',
            'CreateProject',
            'EnvVariableManager',
            'EnvironmentManager',
            'FullProductionDeployment',
            'IntegrationManager',
            'OrgAdmin',
            'OrgViewer',
            'UsageViewer',
            'V0Builder',
            'V0Chatter',
            'V0Viewer',
            'WorkflowDecryptor',
          ],
          {
            example: ['CreateProject'],
            description: 'The team permissions of the user',
            default: undefined,
          },
        ),
        { example: ['CreateProject'], description: 'The team permissions of the user' },
      ),
    ),
    teamRoles: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'BILLING',
            'CONTRIBUTOR',
            'DEVELOPER',
            'MEMBER',
            'OWNER',
            'SECURITY',
            'VIEWER',
            'VIEWER_FOR_PLUS',
          ],
          { example: ['MEMBER'], description: 'The team roles of the user', default: undefined },
        ),
        { example: ['MEMBER'], description: 'The team roles of the user' },
      ),
    ),
    uid: t.String({
      example: 'kr1PsOIzqEL5Xg6M4VZcZosf',
      description: 'The ID of the invited user',
    }),
    username: t.String({ example: 'john-doe', description: 'The username of the invited user' }),
  },
  { description: 'The member was successfully added to the team.' },
)

export const TeamSchema = t.Object(
  {
    apiKeysInvalidatedAt: t.Optional(
      t.Number({
        description:
          'Timestamp (ms) after which API keys created at or before this time are considered invalid for this team.',
      }),
    ),
    appTokensInvalidatedAt: t.Optional(
      t.Number({
        description:
          'Timestamp (ms) after which Vercel App tokens created at or before this time are considered invalid for this team.',
      }),
    ),
    avatar: t.Union([
      t.String({
        example: '6eb07268bcfadd309905ffb1579354084c24655c',
        description: 'The ID of the file used as avatar for this Team.',
      }),
      t.Null(),
    ]),
    billing: t.Union([
      t.Object(
        { plan: t.UnionEnum(['enterprise', 'hobby', 'pro'], { default: undefined }) },
        { description: "The team's billing plan." },
      ),
      t.Null(),
    ]),
    connect: t.Optional(
      t.Object({ enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) }),
    ),
    createdAt: t.Number({
      example: 1630748523395,
      description: 'UNIX timestamp (in milliseconds) when the Team was created.',
    }),
    creatorId: t.String({
      example: 'R6efeCJQ2HKXywuasPDc0fOWB',
      description: 'The ID of the user who created the Team.',
    }),
    defaultContinuousUsageKind: t.Optional(
      t.UnionEnum(['metered', 'unmetered'], {
        description:
          'Default continuous-usage billing kind for projects under this team. Absent means projects stay unmetered.',
        default: undefined,
      }),
    ),
    defaultDeploymentProtection: t.Object(
      {
        passwordProtection: t.Optional(
          t.Union([t.Object({ deploymentType: t.String() }), t.Null()]),
        ),
        ssoProtection: t.Optional(t.Union([t.Object({ deploymentType: t.String() }), t.Null()])),
      },
      {
        description:
          'Deployment protection defaults for new projects in this team. When no Vercel Authentication default is saved, `ssoProtection` shows Standard Protection. An explicitly saved `null` remains disabled. Organization policy may override the team default during project creation.',
      },
    ),
    defaultExpirationSettings: t.Optional(
      t.Object(
        {
          deploymentsToKeep: t.Optional(
            t.Number({
              description:
                'Minimum number of production deployments to keep for this project, even if they are over the production expiration limit.',
            }),
          ),
          expirationDays: t.Optional(
            t.Number({
              description:
                'Number of days to keep non-production deployments (mostly preview deployments) before soft deletion.',
            }),
          ),
          expirationDaysCanceled: t.Optional(
            t.Number({
              description: 'Number of days to keep canceled deployments before soft deletion.',
            }),
          ),
          expirationDaysErrored: t.Optional(
            t.Number({
              description: 'Number of days to keep errored deployments before soft deletion.',
            }),
          ),
          expirationDaysProduction: t.Optional(
            t.Number({
              description: 'Number of days to keep production deployments before soft deletion.',
            }),
          ),
        },
        { description: 'Default deployment expiration settings for this team' },
      ),
    ),
    defaultPassport: t.Optional(
      t.Union([
        t.Object(
          {
            connectorId: t.String({
              description: 'Default Passport configuration for new projects in this team.',
            }),
            deploymentType: t.UnionEnum(
              [
                'all',
                'all_except_custom_domains',
                'preview',
                'prod_deployment_urls_and_all_previews',
              ],
              {
                description: 'Default Passport configuration for new projects in this team.',
                default: undefined,
              },
            ),
          },
          { description: 'Default Passport configuration for new projects in this team.' },
        ),
        t.Null(),
      ]),
    ),
    defaultProjectJobs: t.Optional(
      t.Object(
        {
          'flag-definitions-present': t.Optional(
            t.Object(
              {
                targets: t.Array(t.String(), {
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
          'health-check': t.Optional(
            t.Object(
              {
                targets: t.Array(t.String(), {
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
          lint: t.Optional(
            t.Object(
              {
                targets: t.Array(t.String(), {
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
          'mfe-config-present': t.Optional(
            t.Object(
              {
                targets: t.Array(t.String(), {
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
          typecheck: t.Optional(
            t.Object(
              {
                targets: t.Array(t.String(), {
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
    defaultRoles: t.Optional(
      t.Object(
        {
          teamPermissions: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'AiGatewayBudgetManager',
                  'AiGatewayCredits',
                  'AiGatewaySettings',
                  'AiGatewayTranscriptsManager',
                  'AiGatewayTranscriptsViewer',
                  'AiGatewayUser',
                  'ConnectorManager',
                  'CreateProject',
                  'EnvVariableManager',
                  'EnvironmentManager',
                  'FullProductionDeployment',
                  'IntegrationManager',
                  'OrgAdmin',
                  'OrgViewer',
                  'UsageViewer',
                  'V0Builder',
                  'V0Chatter',
                  'V0Viewer',
                  'WorkflowDecryptor',
                ],
                { default: undefined },
              ),
            ),
          ),
          teamRoles: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'BILLING',
                  'CONTRIBUTOR',
                  'DEVELOPER',
                  'MEMBER',
                  'OWNER',
                  'SECURITY',
                  'VIEWER',
                  'VIEWER_FOR_PLUS',
                ],
                { default: undefined },
              ),
            ),
          ),
        },
        { description: 'Default roles for the team.' },
      ),
    ),
    deploymentPolicy: t.Optional(
      t.Object(
        {
          deploymentSources: t.Optional(
            t.Array(
              t.Object(
                {
                  enabled: t.Union([t.Literal(false), t.Literal(true)]),
                  environments: t.Array(
                    t.Union([
                      t.Object({
                        target: t.UnionEnum(['preview', 'production'], { default: undefined }),
                        type: t.Literal('system'),
                      }),
                      t.Object({ environmentId: t.String(), type: t.Literal('custom') }),
                    ]),
                  ),
                  sources: t.Array(
                    t.UnionEnum(['cli', 'deploy-hook', 'git', 'integration', 'rest-api', 'v0'], {
                      description:
                        "Customer-configurable deployment sources. Every deploy classifies to exactly one. JSON schema in `packages/deployment-policy/schemas/body.ts` enumerates exactly these values. - `'git'` — git provider webhook. - `'cli'` — Vercel CLI (legacy classic-token CLI and SIWV CLI both). - `'rest-api'` — direct user/team-token REST upload. Does NOT cover deploy hooks, Marketplace integrations, or first-party app tokens. - `'deploy-hook'` — project deploy-hook URL. The URL is the credential. - `'integration'` — third-party Marketplace actor: Marketplace integration token, user-delegated OAuth from a Marketplace app, or an unrecognized third-party Vercel App. First-party Vercel Apps are never `'integration'`. - `'v0'` — the v0 product surface (entitlement-gated). v0 deploys through the CLI under the hood, but classifies as its own source so a team can allow or deny v0 independently of `'cli'`. First-party Vercel apps (Toolbar, etc.) classify as `'first-party'` — see `ClassifiedSource` in `./checks`. They're not in this union because they aren't customer-configurable; they bypass `checkDeploymentSources` entirely. v0 is intentionally NOT among them: like the CLI, it's a real product surface and is policy-controllable.",
                      default: undefined,
                    }),
                  ),
                },
                { description: '`enabled: true` with empty `sources` is deny-all.' },
              ),
            ),
          ),
          gitSources: t.Optional(
            t.Array(
              t.Object(
                {
                  enabled: t.Union([t.Literal(false), t.Literal(true)]),
                  environments: t.Array(
                    t.Union([
                      t.Object({
                        target: t.UnionEnum(['preview', 'production'], { default: undefined }),
                        type: t.Literal('system'),
                      }),
                      t.Object({ environmentId: t.String(), type: t.Literal('custom') }),
                    ]),
                  ),
                  sources: t.Array(
                    t.Union([
                      t.Object(
                        {
                          org: t.String(),
                          provider: t.UnionEnum(['bitbucket', 'github'], { default: undefined }),
                          repo: t.Optional(t.String()),
                        },
                        {
                          description:
                            "Allowlist entry for GitHub and Bitbucket, whose repos are identified by a flat `org`/`repo` (Bitbucket's workspace/owner maps to `org`, its repo slug to `repo`). Omit `repo` to match any repo in the org. Org is matched case-insensitively.",
                        },
                      ),
                      t.Object(
                        {
                          namespace: t.String(),
                          project: t.Optional(t.String()),
                          provider: t.Literal('gitlab'),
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
    deploymentStorageRollout: t.Optional(
      t.Object(
        {
          cohort: t.UnionEnum(
            [
              'already_metered',
              'extreme',
              'high',
              'low',
              'medium',
              'medium_plus',
              'metered_opt_in',
            ],
            { default: undefined },
          ),
          meteredAt: t.Optional(
            t.Number({ description: 'When team-wide metering was recorded for this rollout.' }),
          ),
          meterReason: t.Optional(
            t.UnionEnum(['low_scheduled', 'medium_scheduled', 'retention_opt_out'], {
              default: undefined,
            }),
          ),
          retentionAppliedAt: t.Optional(
            t.Number({
              description: 'When the calendar retention-reduce migration applied 30d retention.',
            }),
          ),
          retentionOptOutAt: t.Optional(
            t.Number({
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
    description: t.Union([
      t.String({
        example: 'Our mission is to make cloud computing accessible to everyone.',
        description: 'A short description of the Team.',
      }),
      t.Null(),
    ]),
    directorySyncSource: t.UnionEnum(['none', 'organization', 'team'], {
      description:
        'Directory Sync source, using existing local connection and organization authority rules.',
      default: undefined,
    }),
    directorySyncType: t.Optional(
      t.String({ description: 'Provider type of the directory selected by directorySyncSource.' }),
    ),
    disableRepositoryDispatchEvents: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description:
          'Default for projects in the team. When `true`, projects in this team will not emit GitHub repository-dispatch events on deployment events unless the project explicitly overrides this setting via `project.gitProviderOptions.disableRepositoryDispatchEvents`.',
      }),
    ),
    disjunctiveProductionSecretPolicy: t.Optional(
      t.Union([
        t.Union([t.Literal('default'), t.Literal('off'), t.Literal('on'), t.Null()], {
          description:
            'Require production secrets to use a different value than preview or development.',
        }),
        t.Null(),
      ]),
    ),
    dpAccessRequestsMode: t.Optional(
      t.UnionEnum(['all', 'email-domain', 'none'], {
        description: 'Controls who can request access to protected deployments.',
        default: undefined,
      }),
    ),
    emailDomain: t.Optional(
      t.Union([
        t.String({
          example: 'example.com',
          description:
            "Hostname that'll be matched with emails on sign-up to automatically join the Team.",
        }),
        t.Null(),
      ]),
    ),
    enablePreviewFeedback: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('default'),
            t.Literal('default-force'),
            t.Literal('off'),
            t.Literal('off-force'),
            t.Literal('on'),
            t.Literal('on-force'),
            t.Null(),
          ],
          { description: 'Whether toolbar is enabled on preview deployments' },
        ),
        t.Null(),
      ]),
    ),
    enableProductionFeedback: t.Optional(
      t.Union([
        t.Union(
          [
            t.Literal('default'),
            t.Literal('default-force'),
            t.Literal('off'),
            t.Literal('off-force'),
            t.Literal('on'),
            t.Literal('on-force'),
            t.Null(),
          ],
          { description: 'Whether toolbar is enabled on production deployments' },
        ),
        t.Null(),
      ]),
    ),
    hideIpAddresses: t.Optional(
      t.Union([
        t.Union([t.Literal(false), t.Literal(true), t.Null()], {
          description:
            'Indicates if IP addresses should be accessible in observability (o11y) tooling',
        }),
        t.Null(),
      ]),
    ),
    hideIpAddressesInLogDrains: t.Optional(
      t.Union([
        t.Union([t.Literal(false), t.Literal(true), t.Null()], {
          description: 'Indicates if IP addresses should be accessible in log drains',
        }),
        t.Null(),
      ]),
    ),
    id: t.String({
      example: 'team_nllPyCtREAqxxdyFKbbMDlxd',
      description: "The Team's unique identifier.",
    }),
    integrationTokensInvalidatedAt: t.Optional(
      t.Number({
        description:
          'Timestamp (ms) after which integration tokens created at or before this time are considered invalid for this team.',
      }),
    ),
    inviteCode: t.Optional(
      t.String({
        example: 'hasihf9e89',
        description: 'Code that can be used to join this Team. Only visible to Team owners.',
      }),
    ),
    ipBuckets: t.Optional(
      t.Array(
        t.Object({
          bucket: t.String(),
          default: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          supportUntil: t.Optional(t.Number()),
        }),
      ),
    ),
    limited: t.Literal(false, {
      description:
        'Property indicating that this Team data contains full information. Limited Team data has `limited: true`.',
    }),
    membership: t.Optional(
      t.Object(
        {
          accessRequestedAt: t.Optional(t.Number()),
          confirmed: t.Literal(true),
          created: t.Number(),
          createdAt: t.Number(),
          entitlements: t.Optional(t.Array(t.Object({ entitlement: t.String() }))),
          isOrgBackingTeamMembership: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          joinedFrom: t.Optional(
            t.Object({
              commitId: t.Optional(t.String()),
              dsyncConnectedAt: t.Optional(t.Number()),
              dsyncUserId: t.Optional(t.String()),
              gitUserId: t.Optional(t.Union([t.String(), t.Number()])),
              gitUserLogin: t.Optional(t.String()),
              idpUserId: t.Optional(t.String()),
              origin: t.UnionEnum(
                [
                  'account-update',
                  'bitbucket',
                  'dsync',
                  'feedback',
                  'github',
                  'gitlab',
                  'import',
                  'link',
                  'mail',
                  'nsnb-auto-approve',
                  'nsnb-hobby-upgrade',
                  'nsnb-invite',
                  'nsnb-redeploy',
                  'nsnb-redeploy-attribution-card',
                  'nsnb-request-access',
                  'nsnb-viewer-upgrade',
                  'org-admin-sync',
                  'organization-teams',
                  'saml',
                  'teams',
                ],
                { default: undefined },
              ),
              repoId: t.Optional(t.String()),
              repoPath: t.Optional(t.String()),
              ssoConnectedAt: t.Optional(t.Number()),
              ssoIdFingerprint: t.Optional(
                t.String({
                  description: 'How `ssoUserId` and `idpUserId` were made; absent when unknown.',
                }),
              ),
              ssoUserId: t.Optional(t.String()),
            }),
          ),
          organizationId: t.Optional(t.String()),
          role: t.UnionEnum(
            [
              'BILLING',
              'CONTRIBUTOR',
              'DEVELOPER',
              'MEMBER',
              'OWNER',
              'SECURITY',
              'VIEWER',
              'VIEWER_FOR_PLUS',
            ],
            { default: undefined },
          ),
          teamId: t.Optional(t.String()),
          teamPermissions: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'AiGatewayBudgetManager',
                  'AiGatewayCredits',
                  'AiGatewaySettings',
                  'AiGatewayTranscriptsManager',
                  'AiGatewayTranscriptsViewer',
                  'AiGatewayUser',
                  'ConnectorManager',
                  'CreateProject',
                  'EnvVariableManager',
                  'EnvironmentManager',
                  'FullProductionDeployment',
                  'IntegrationManager',
                  'OrgAdmin',
                  'OrgViewer',
                  'UsageViewer',
                  'V0Builder',
                  'V0Chatter',
                  'V0Viewer',
                  'WorkflowDecryptor',
                ],
                { default: undefined },
              ),
            ),
          ),
          teamRoles: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'BILLING',
                  'CONTRIBUTOR',
                  'DEVELOPER',
                  'MEMBER',
                  'OWNER',
                  'SECURITY',
                  'VIEWER',
                  'VIEWER_FOR_PLUS',
                ],
                { default: undefined },
              ),
            ),
          ),
          uid: t.Optional(t.String()),
        },
        { description: 'The membership of the authenticated User in relation to the Team.' },
      ),
    ),
    name: t.Union([
      t.String({
        example: 'My Team',
        description: 'Name associated with the Team account, or `null` if none has been provided.',
      }),
      t.Null(),
    ]),
    nsnbConfig: t.Optional(
      t.Object(
        {
          preference: t.UnionEnum(['auto-approval', 'block', 'manual-approval'], {
            default: undefined,
          }),
        },
        { description: 'NSNB configuration for the team.' },
      ),
    ),
    orgRootTeamId: t.Optional(
      t.String({
        example: 'team_nllPyCtREAqxxdyFKbbMDlxd',
        description:
          'Best-effort ID of the organization’s root billing team. When present, compare `orgRootTeamId === id` to identify the root team. It may be omitted even when `parentId` is set if organization resolution fails or the referenced organization is missing. Always omitted for non-organization teams.',
      }),
    ),
    parentId: t.Optional(
      t.String({
        example: 'org_nllPyCtREAqxxdyFKbbMDlxd',
        description:
          "The organizationId for teams that belong to an organization (set on both the organization's root team and its child teams).",
      }),
    ),
    personalAccessTokensInvalidatedAt: t.Optional(
      t.Number({
        description:
          'Timestamp (ms) after which personal access tokens created at or before this time are considered invalid for this team.',
      }),
    ),
    platform: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        example: true,
        description: 'Whether the team is a platform team.',
      }),
    ),
    previewDeploymentSuffix: t.Optional(
      t.Union([
        t.String({
          example: 'example.dev',
          description: 'The hostname that is current set as preview deployment suffix.',
        }),
        t.Null(),
      ]),
    ),
    remoteCaching: t.Optional(
      t.Object(
        { enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) },
        { description: 'Is remote caching enabled for this team' },
      ),
    ),
    requireVerifiedCommits: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description:
          'When enabled, all projects in the team require commits to be signed and verified by the git provider before deployments will be created. Projects may override this via `project.gitProviderOptions.requireVerifiedCommits` (gated by `Project:Update`).',
      }),
    ),
    resourceConfig: t.Optional(
      t.Object({
        blobStores: t.Optional(
          t.Number({ description: 'The maximum number of blob stores an account can create.' }),
        ),
        buildEntitlements: t.Optional(
          t.Object({ enhancedBuilds: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) }),
        ),
        buildMachine: t.Optional(
          t.Object(
            {
              default: t.Optional(
                t.UnionEnum(['basic', 'elastic', 'enhanced', 'standard', 'turbo'], {
                  description: 'Default build machine type for new builds',
                  default: undefined,
                }),
              ),
            },
            { description: 'Build machine configuration' },
          ),
        ),
        concurrentBuilds: t.Optional(
          t.Number({ description: 'The total amount of concurrent builds that can be used.' }),
        ),
        customEnvironmentsPerProject: t.Optional(
          t.Number({
            description: 'The maximum number of custom environments allowed per project.',
          }),
        ),
        edgeConfigs: t.Optional(
          t.Number({ description: 'The maximum number of edge configs an account can create.' }),
        ),
        edgeConfigSize: t.Optional(
          t.Number({
            description:
              'The maximum size in kilobytes of a Global Config. Only specified if a custom limit is set.',
          }),
        ),
        elasticConcurrencyEnabled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'Whether every build for this team / user has elastic concurrency enabled automatically.',
          }),
        ),
        kvDatabases: t.Optional(
          t.Number({ description: 'The maximum number of kv databases an account can create.' }),
        ),
        postgresDatabases: t.Optional(
          t.Number({
            description: 'The maximum number of postgres databases an account can create.',
          }),
        ),
        serverlessFunctionMaxMemorySize: t.Optional(
          t.Number({
            description:
              'The maximum memory size (in MB) for a serverless function. Only specified if a custom limit is set.',
          }),
        ),
      }),
    ),
    saml: t.Optional(
      t.Object(
        {
          connection: t.Optional(
            t.Object(
              {
                connectedAt: t.Number({
                  example: 1611796915677,
                  description:
                    'Timestamp (in milliseconds) of when the configuration was connected.',
                }),
                lastReceivedWebhookEvent: t.Optional(
                  t.Number({
                    example: 1611796915677,
                    description:
                      'Timestamp (in milliseconds) of when the last webhook event was received from WorkOS.',
                  }),
                ),
                lastSyncedAt: t.Optional(
                  t.Number({
                    example: 1611796915677,
                    description:
                      'Timestamp (in milliseconds) of when the last directory sync was performed.',
                  }),
                ),
                state: t.String({
                  example: 'active',
                  description: 'Current state of the connection.',
                }),
                syncState: t.Optional(
                  t.UnionEnum(['ACTIVE', 'SETUP'], {
                    description:
                      "Controls whether directory sync events are processed. - 'SETUP': Directory connected but role mappings not yet configured. Events are acknowledged but not processed. - 'ACTIVE': Fully configured. Events are processed normally. - undefined: Legacy directory (pre-feature), treat as 'ACTIVE' for backwards compatibility.",
                    default: undefined,
                  }),
                ),
                type: t.String({
                  example: 'OktaSAML',
                  description: 'The Identity Provider "type", for example Okta.',
                }),
                status: t.String(),
              },
              { description: 'Information for the SAML Single Sign-On configuration.' },
            ),
          ),
          defaultRedirectUri: t.Optional(
            t.UnionEnum(['v0.app', 'v0.dev', 'vercel.com'], {
              description: 'The default redirect URI to use after successful SAML authentication.',
              default: undefined,
            }),
          ),
          directory: t.Optional(
            t.Object(
              {
                connectedAt: t.Number({
                  example: 1611796915677,
                  description:
                    'Timestamp (in milliseconds) of when the configuration was connected.',
                }),
                lastReceivedWebhookEvent: t.Optional(
                  t.Number({
                    example: 1611796915677,
                    description:
                      'Timestamp (in milliseconds) of when the last webhook event was received from WorkOS.',
                  }),
                ),
                lastSyncedAt: t.Optional(
                  t.Number({
                    example: 1611796915677,
                    description:
                      'Timestamp (in milliseconds) of when the last directory sync was performed.',
                  }),
                ),
                state: t.String({
                  example: 'active',
                  description: 'Current state of the connection.',
                }),
                syncState: t.Optional(
                  t.UnionEnum(['ACTIVE', 'SETUP'], {
                    description:
                      "Controls whether directory sync events are processed. - 'SETUP': Directory connected but role mappings not yet configured. Events are acknowledged but not processed. - 'ACTIVE': Fully configured. Events are processed normally. - undefined: Legacy directory (pre-feature), treat as 'ACTIVE' for backwards compatibility.",
                    default: undefined,
                  }),
                ),
                type: t.String({
                  example: 'OktaSAML',
                  description: 'The Identity Provider "type", for example Okta.',
                }),
              },
              { description: 'Information for the Directory Sync configuration.' },
            ),
          ),
          enforced: t.Union([t.Literal(false), t.Literal(true)], {
            description:
              "When `true`, interactions with the Team **must** be done with an authentication token that has been authenticated with the Team's SAML Single Sign-On provider.",
          }),
          roles: t.Optional(
            t.Record(
              t.String(),
              t.Union([
                t.Object(
                  { accessGroupId: t.String() },
                  {
                    description:
                      'When "Directory Sync" is configured, this object contains a mapping of which Directory Group (by ID) should be assigned to which Vercel Team roles and permissions, or an access group. Bare team roles are deprecated in favor of DirectorySyncRolesMapping.',
                  },
                ),
                t.Object(
                  {
                    teamPermissions: t.Optional(
                      t.Array(
                        t.UnionEnum(
                          [
                            'AiGatewayBudgetManager',
                            'AiGatewayCredits',
                            'AiGatewaySettings',
                            'AiGatewayTranscriptsManager',
                            'AiGatewayTranscriptsViewer',
                            'AiGatewayUser',
                            'ConnectorManager',
                            'CreateProject',
                            'EnvVariableManager',
                            'EnvironmentManager',
                            'FullProductionDeployment',
                            'IntegrationManager',
                            'OrgAdmin',
                            'OrgViewer',
                            'UsageViewer',
                            'V0Builder',
                            'V0Chatter',
                            'V0Viewer',
                            'WorkflowDecryptor',
                          ],
                          { default: undefined },
                        ),
                      ),
                    ),
                    teamRoles: t.Array(
                      t.UnionEnum(
                        [
                          'BILLING',
                          'CONTRIBUTOR',
                          'DEVELOPER',
                          'MEMBER',
                          'OWNER',
                          'SECURITY',
                          'VIEWER',
                          'VIEWER_FOR_PLUS',
                        ],
                        { default: undefined },
                      ),
                    ),
                  },
                  {
                    description:
                      'When "Directory Sync" is configured, this object contains a mapping of which Directory Group (by ID) should be assigned to which Vercel Team roles and permissions, or an access group. Bare team roles are deprecated in favor of DirectorySyncRolesMapping.',
                  },
                ),
                t.UnionEnum(
                  [
                    'BILLING',
                    'CONTRIBUTOR',
                    'DEVELOPER',
                    'MEMBER',
                    'OWNER',
                    'SECURITY',
                    'VIEWER',
                    'VIEWER_FOR_PLUS',
                  ],
                  { default: undefined },
                ),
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
    sensitiveEnvironmentVariablePolicy: t.Optional(
      t.Union([
        t.Union([t.Literal('default'), t.Literal('off'), t.Literal('on'), t.Null()], {
          description: 'Sensitive environment variable policy for this team',
        }),
        t.Null(),
      ]),
    ),
    slug: t.String({
      example: 'my-team',
      description: "The Team's slug, which is unique across the Vercel platform.",
    }),
    stagingPrefix: t.String({ description: 'The prefix that is prepended to automatic aliases.' }),
    strictConnectors: t.Optional(
      t.Object(
        { enabled: t.Union([t.Literal(false), t.Literal(true)]), updatedAt: t.Number() },
        {
          description:
            'When enabled, creating and managing connectors requires Owner role or the ConnectorManager permission.',
        },
      ),
    ),
    strictDeploymentProtectionSettings: t.Optional(
      t.Object(
        { enabled: t.Union([t.Literal(false), t.Literal(true)]), updatedAt: t.Number() },
        {
          description:
            'When enabled, deployment protection settings require stricter permissions (owner-only).',
        },
      ),
    ),
    strictPasswordProtectionSettings: t.Optional(
      t.Object(
        { enabled: t.Union([t.Literal(false), t.Literal(true)]), updatedAt: t.Number() },
        {
          description:
            'When enabled, adding, changing, or removing project password protection requires Owner role.',
        },
      ),
    ),
    strictShareableLinks: t.Optional(
      t.Object(
        { enabled: t.Union([t.Literal(false), t.Literal(true)]), updatedAt: t.Number() },
        { description: 'When enabled, creating shareable links requires Owner role.' },
      ),
    ),
    updatedAt: t.Number({
      example: 1611796915677,
      description: 'Timestamp (in milliseconds) of when the Team was last updated.',
    }),
  },
  { description: 'Data representing a Team.' },
)

export const TeamLimitedSchema = t.Object(
  {
    avatar: t.Union([
      t.String({
        example: '6eb07268bcfadd309905ffb1579354084c24655c',
        description: 'The ID of the file used as avatar for this Team.',
      }),
      t.Null(),
    ]),
    createdAt: t.Number({
      example: 1630748523395,
      description: 'UNIX timestamp (in milliseconds) when the Team was created.',
    }),
    directorySyncSource: t.UnionEnum(['none', 'organization', 'team'], {
      description:
        'Directory Sync source, using existing local connection and organization authority rules.',
      default: undefined,
    }),
    directorySyncType: t.Optional(
      t.String({ description: 'Provider type of the directory selected by directorySyncSource.' }),
    ),
    id: t.String({
      example: 'team_nllPyCtREAqxxdyFKbbMDlxd',
      description: "The Team's unique identifier.",
    }),
    limited: t.Literal(true, {
      description:
        "Property indicating that this Team data contains only limited information, due to the authentication token missing privileges to read the full Team data or due to team having MFA enforced and the user not having MFA enabled. Re-login with the Team's configured SAML Single Sign-On provider in order to upgrade the authentication token with the necessary privileges.",
    }),
    limitedBy: t.Array(t.UnionEnum(['invalidated', 'mfa', 'scope'], { default: undefined })),
    membership: t.Optional(
      t.Object(
        {
          accessRequestedAt: t.Optional(t.Number()),
          confirmed: t.Literal(true),
          created: t.Number(),
          createdAt: t.Number(),
          entitlements: t.Optional(t.Array(t.Object({ entitlement: t.String() }))),
          isOrgBackingTeamMembership: t.Optional(t.Union([t.Literal(false), t.Literal(true)])),
          joinedFrom: t.Optional(
            t.Object({
              commitId: t.Optional(t.String()),
              dsyncConnectedAt: t.Optional(t.Number()),
              dsyncUserId: t.Optional(t.String()),
              gitUserId: t.Optional(t.Union([t.String(), t.Number()])),
              gitUserLogin: t.Optional(t.String()),
              idpUserId: t.Optional(t.String()),
              origin: t.UnionEnum(
                [
                  'account-update',
                  'bitbucket',
                  'dsync',
                  'feedback',
                  'github',
                  'gitlab',
                  'import',
                  'link',
                  'mail',
                  'nsnb-auto-approve',
                  'nsnb-hobby-upgrade',
                  'nsnb-invite',
                  'nsnb-redeploy',
                  'nsnb-redeploy-attribution-card',
                  'nsnb-request-access',
                  'nsnb-viewer-upgrade',
                  'org-admin-sync',
                  'organization-teams',
                  'saml',
                  'teams',
                ],
                { default: undefined },
              ),
              repoId: t.Optional(t.String()),
              repoPath: t.Optional(t.String()),
              ssoConnectedAt: t.Optional(t.Number()),
              ssoIdFingerprint: t.Optional(
                t.String({
                  description: 'How `ssoUserId` and `idpUserId` were made; absent when unknown.',
                }),
              ),
              ssoUserId: t.Optional(t.String()),
            }),
          ),
          organizationId: t.Optional(t.String()),
          role: t.UnionEnum(
            [
              'BILLING',
              'CONTRIBUTOR',
              'DEVELOPER',
              'MEMBER',
              'OWNER',
              'SECURITY',
              'VIEWER',
              'VIEWER_FOR_PLUS',
            ],
            { default: undefined },
          ),
          teamId: t.Optional(t.String()),
          teamPermissions: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'AiGatewayBudgetManager',
                  'AiGatewayCredits',
                  'AiGatewaySettings',
                  'AiGatewayTranscriptsManager',
                  'AiGatewayTranscriptsViewer',
                  'AiGatewayUser',
                  'ConnectorManager',
                  'CreateProject',
                  'EnvVariableManager',
                  'EnvironmentManager',
                  'FullProductionDeployment',
                  'IntegrationManager',
                  'OrgAdmin',
                  'OrgViewer',
                  'UsageViewer',
                  'V0Builder',
                  'V0Chatter',
                  'V0Viewer',
                  'WorkflowDecryptor',
                ],
                { default: undefined },
              ),
            ),
          ),
          teamRoles: t.Optional(
            t.Array(
              t.UnionEnum(
                [
                  'BILLING',
                  'CONTRIBUTOR',
                  'DEVELOPER',
                  'MEMBER',
                  'OWNER',
                  'SECURITY',
                  'VIEWER',
                  'VIEWER_FOR_PLUS',
                ],
                { default: undefined },
              ),
            ),
          ),
          uid: t.Optional(t.String()),
        },
        { description: 'The membership of the authenticated User in relation to the Team.' },
      ),
    ),
    name: t.Union([
      t.String({
        example: 'My Team',
        description: 'Name associated with the Team account, or `null` if none has been provided.',
      }),
      t.Null(),
    ]),
    orgRootTeamId: t.Optional(
      t.String({
        example: 'team_nllPyCtREAqxxdyFKbbMDlxd',
        description:
          'Best-effort ID of the organization’s root billing team. When present, compare `orgRootTeamId === id` to identify the root team. It may be omitted even when `parentId` is set if organization resolution fails or the referenced organization is missing. Always omitted for non-organization teams.',
      }),
    ),
    parentId: t.Optional(
      t.String({
        example: 'org_nllPyCtREAqxxdyFKbbMDlxd',
        description:
          "The organizationId for teams that belong to an organization (set on both the organization's root team and its child teams).",
      }),
    ),
    saml: t.Optional(
      t.Object(
        {
          connection: t.Optional(
            t.Object(
              {
                connectedAt: t.Number({
                  example: 1611796915677,
                  description:
                    'Timestamp (in milliseconds) of when the configuration was connected.',
                }),
                lastReceivedWebhookEvent: t.Optional(
                  t.Number({
                    example: 1611796915677,
                    description:
                      'Timestamp (in milliseconds) of when the last webhook event was received from WorkOS.',
                  }),
                ),
                lastSyncedAt: t.Optional(
                  t.Number({
                    example: 1611796915677,
                    description:
                      'Timestamp (in milliseconds) of when the last directory sync was performed.',
                  }),
                ),
                state: t.String({
                  example: 'active',
                  description: 'Current state of the connection.',
                }),
                syncState: t.Optional(
                  t.UnionEnum(['ACTIVE', 'SETUP'], {
                    description:
                      "Controls whether directory sync events are processed. - 'SETUP': Directory connected but role mappings not yet configured. Events are acknowledged but not processed. - 'ACTIVE': Fully configured. Events are processed normally. - undefined: Legacy directory (pre-feature), treat as 'ACTIVE' for backwards compatibility.",
                    default: undefined,
                  }),
                ),
                type: t.String({
                  example: 'OktaSAML',
                  description: 'The Identity Provider "type", for example Okta.',
                }),
                status: t.String(),
              },
              { description: 'Information for the SAML Single Sign-On configuration.' },
            ),
          ),
          directory: t.Optional(
            t.Object(
              {
                connectedAt: t.Number({
                  example: 1611796915677,
                  description:
                    'Timestamp (in milliseconds) of when the configuration was connected.',
                }),
                lastReceivedWebhookEvent: t.Optional(
                  t.Number({
                    example: 1611796915677,
                    description:
                      'Timestamp (in milliseconds) of when the last webhook event was received from WorkOS.',
                  }),
                ),
                lastSyncedAt: t.Optional(
                  t.Number({
                    example: 1611796915677,
                    description:
                      'Timestamp (in milliseconds) of when the last directory sync was performed.',
                  }),
                ),
                state: t.String({
                  example: 'active',
                  description: 'Current state of the connection.',
                }),
                syncState: t.Optional(
                  t.UnionEnum(['ACTIVE', 'SETUP'], {
                    description:
                      "Controls whether directory sync events are processed. - 'SETUP': Directory connected but role mappings not yet configured. Events are acknowledged but not processed. - 'ACTIVE': Fully configured. Events are processed normally. - undefined: Legacy directory (pre-feature), treat as 'ACTIVE' for backwards compatibility.",
                    default: undefined,
                  }),
                ),
                type: t.String({
                  example: 'OktaSAML',
                  description: 'The Identity Provider "type", for example Okta.',
                }),
              },
              { description: 'Information for the Directory Sync configuration.' },
            ),
          ),
          enforced: t.Union([t.Literal(false), t.Literal(true)], {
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
    slug: t.String({
      example: 'my-team',
      description: "The Team's slug, which is unique across the Vercel platform.",
    }),
  },
  {
    description:
      'A limited form of data representing a Team, due to the authentication token missing privileges to read the full Team data.',
  },
)

export const AuthTokenSchema = t.Object(
  {
    activeAt: t.Number({
      example: 1632816536002,
      description: 'Timestamp (in milliseconds) of when the token was most recently used.',
    }),
    createdAt: t.Number({
      example: 1632816536002,
      description: 'Timestamp (in milliseconds) of when the token was created.',
    }),
    expiresAt: t.Optional(
      t.Number({
        example: 1632816536002,
        description: 'Timestamp (in milliseconds) of when the token expires.',
      }),
    ),
    id: t.String({
      example: '5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391',
      description: 'The unique identifier of the token.',
    }),
    kind: t.UnionEnum(['access-token', 'app', 'other', 'sign-in-session'], {
      example: 'access-token',
      description: 'The user-facing kind of the token.',
      default: undefined,
    }),
    leakedAt: t.Optional(
      t.Number({
        example: 1632816536002,
        description: 'Timestamp (in milliseconds) of when the token was marked as leaked.',
      }),
    ),
    leakedUrl: t.Optional(
      t.String({ description: 'URL where the token was discovered as leaked.' }),
    ),
    name: t.String({ description: 'The human-readable name of the token.' }),
    origin: t.Optional(
      t.String({ example: 'github', description: 'The origin of how the token was created.' }),
    ),
    prefix: t.Optional(
      t.String({
        example: 'vcp_',
        description: "The token's prefix, for identification purposes.",
      }),
    ),
    revokedAt: t.Optional(
      t.Number({
        example: 1632816536002,
        description: 'Timestamp (in milliseconds) of when the token was revoked.',
      }),
    ),
    scopes: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            {
              createdAt: t.Number(),
              expiresAt: t.Optional(t.Number()),
              origin: t.Optional(
                t.UnionEnum(
                  [
                    'app',
                    'apple',
                    'bitbucket',
                    'chatgpt',
                    'claude',
                    'email',
                    'emu',
                    'github',
                    'github-webhook',
                    'gitlab',
                    'google',
                    'invite',
                    'manual',
                    'otp',
                    'passkey',
                    'saml',
                    'sms',
                    'token-exchange-oidc',
                  ],
                  { default: undefined },
                ),
              ),
              sudo: t.Optional(
                t.Object({
                  expiresAt: t.Number(),
                  origin: t.UnionEnum(['email-otp', 'otp', 'recovery-code', 'totp', 'webauthn'], {
                    description: 'Possible step-up auth origins',
                    default: undefined,
                  }),
                  verifiedAt: t.Optional(t.Number()),
                }),
              ),
              type: t.Literal('user'),
            },
            { description: 'The access scopes granted to the token.' },
          ),
          t.Object(
            {
              createdAt: t.Number(),
              expiresAt: t.Optional(t.Number()),
              origin: t.Optional(
                t.UnionEnum(
                  [
                    'app',
                    'apple',
                    'bitbucket',
                    'chatgpt',
                    'claude',
                    'email',
                    'emu',
                    'github',
                    'github-webhook',
                    'gitlab',
                    'google',
                    'invite',
                    'manual',
                    'otp',
                    'passkey',
                    'saml',
                    'sms',
                    'token-exchange-oidc',
                  ],
                  { default: undefined },
                ),
              ),
              teamId: t.String(),
              type: t.Literal('team'),
            },
            { description: 'The access scopes granted to the token.' },
          ),
        ]),
        { description: 'The access scopes granted to the token.' },
      ),
    ),
    suffix: t.Optional(
      t.String({
        example: 'abc123',
        description: 'The last few characters of the token, for identification purposes.',
      }),
    ),
    type: t.String({ example: 'oauth2-token', description: 'The type of the token.' }),
  },
  { description: 'Authentication token metadata.' },
)

export const AuthUserSchema = t.Object(
  {
    accountUpdateContext: t.Optional(
      t.Object(
        {
          canOptOut: t.Union([t.Literal(false), t.Literal(true)], {
            description: 'Whether this user can cancel their optional Account Update flow.',
          }),
          managedTeams: t.Array(
            t.Object({
              avatar: t.Union([t.String(), t.Null()]),
              name: t.String(),
              slug: t.String(),
              teamId: t.String(),
              workEmail: t.String(),
            }),
          ),
          organization: t.Optional(
            t.Object({ id: t.String(), name: t.String(), slug: t.String() }),
          ),
          orphanSsoTeam: t.Optional(
            t.Object(
              {
                avatar: t.Union([t.String(), t.Null()]),
                name: t.String(),
                slug: t.String(),
                teamId: t.String(),
              },
              {
                description:
                  'Orphans only: the team whose Directory Sync invite SSO sign-in redeems for a managed account once Update Account is complete.',
              },
            ),
          ),
          verifiedEmuDomains: t.Array(t.String()),
        },
        {
          description:
            "Context for the Update Account screen. Present only when `isAccountUpdateRequired` is true. `managedTeams` is empty for orphan mode (user matches an EMU domain but is not on the team). When the teams the user must complete Update Account for include an organization's backing team, that team is listed as the organization, followed by the organization's Enterprise Managed root and child teams the user is a member of, including through Directory Sync group mappings.",
        },
      ),
    ),
    activeDashboardViews: t.Optional(
      t.Array(
        t.Object(
          {
            favoritesViewPreference: t.Optional(
              t.Union([t.Union([t.Literal('closed'), t.Literal('open'), t.Null()]), t.Null()]),
            ),
            recentsViewPreference: t.Optional(
              t.Union([t.Union([t.Literal('closed'), t.Literal('open'), t.Null()]), t.Null()]),
            ),
            scopeId: t.String(),
            viewPreference: t.Optional(
              t.Union([t.Union([t.Literal('cards'), t.Literal('list'), t.Null()]), t.Null()]),
            ),
          },
          { description: 'set of dashboard view preferences (cards or list) per scopeId' },
        ),
        { description: 'set of dashboard view preferences (cards or list) per scopeId' },
      ),
    ),
    avatar: t.Union([
      t.String({
        example: '22cb30c85ff45ac4c72de8981500006b28114aa1',
        description:
          'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
      }),
      t.Null(),
    ]),
    billing: t.Union([
      t.Object(
        {},
        {
          description: 'An object containing billing infomation associated with the User account.',
        },
      ),
      t.Null(),
    ]),
    createdAt: t.Number({
      example: 1630748523395,
      description: 'UNIX timestamp (in milliseconds) when the User account was created.',
    }),
    dataCache: t.Optional(
      t.Object(
        { excessBillingEnabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) },
        { description: 'data cache settings' },
      ),
    ),
    defaultTeamId: t.Union([t.String({ description: "The user's default team." }), t.Null()]),
    dismissedToasts: t.Optional(
      t.Array(
        t.Object(
          {
            dismissals: t.Array(t.Object({ createdAt: t.Number(), scopeId: t.String() })),
            name: t.String(),
          },
          { description: 'A record of when, under a certain scopeId, a toast was dismissed' },
        ),
        { description: 'A record of when, under a certain scopeId, a toast was dismissed' },
      ),
    ),
    email: t.String({
      example: 'me@example.com',
      description: 'Email address associated with the User account.',
    }),
    favoriteProjectsAndSpaces: t.Optional(
      t.Array(
        t.Object(
          { projectId: t.String(), teamId: t.String() },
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
    featureBlocks: t.Optional(
      t.Object(
        {
          speedInsightsFree: t.Optional(
            t.Object(
              {
                blockedFrom: t.Optional(t.Number()),
                blockedUntil: t.Optional(t.Number()),
                blockReason: t.UnionEnum(['admin_override', 'hard_blocked', 'limits_exceeded'], {
                  default: undefined,
                }),
                isCurrentlyBlocked: t.Union([t.Literal(false), t.Literal(true)]),
              },
              {
                description:
                  'Client-facing view of the `speedInsightsFree` ingestion block. The dashboard needs `blockReason` to tell usage pauses apart from admin blocks.',
              },
            ),
          ),
          webAnalytics: t.Optional(
            t.Object({
              blockedFrom: t.Optional(t.Number()),
              blockedUntil: t.Optional(t.Number()),
              isCurrentlyBlocked: t.Union([t.Literal(false), t.Literal(true)]),
            }),
          ),
        },
        { description: 'Feature blocks for the user' },
      ),
    ),
    hasTrialAvailable: t.Union([t.Literal(false), t.Literal(true)], {
      description: 'Whether the user has a trial available for a paid plan subscription.',
    }),
    id: t.String({
      example: 'AEIIDYVk59zbFF2Sxfyxxmua',
      description: "The User's unique identifier.",
    }),
    importFlowGitNamespace: t.Optional(t.Union([t.Union([t.String(), t.Number()]), t.Null()])),
    importFlowGitNamespaceId: t.Optional(t.Union([t.Union([t.String(), t.Number()]), t.Null()])),
    importFlowGitProvider: t.Optional(
      t.Union([
        t.Union([
          t.Literal('bitbucket'),
          t.Literal('cursor-origin'),
          t.Literal('github'),
          t.Literal('github-custom-host'),
          t.Literal('github-limited'),
          t.Literal('gitlab'),
          t.Literal('vercel'),
          t.Null(),
        ]),
        t.Null(),
      ]),
    ),
    isAccountUpdateRequired: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description:
          'When `true`, the user must complete the EMU Update Account flow before they can use the dashboard.',
      }),
    ),
    isEnterpriseManaged: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Indicates whether the user is managed by an enterprise.',
      }),
    ),
    name: t.Union([
      t.String({
        example: 'John Doe',
        description: 'Name associated with the User account, or `null` if none has been provided.',
      }),
      t.Null(),
    ]),
    preferredScopesAndGitNamespaces: t.Optional(
      t.Array(
        t.Object({
          gitNamespaceId: t.Union([t.Union([t.String(), t.Number()]), t.Null()]),
          scopeId: t.String(),
        }),
      ),
    ),
    remoteCaching: t.Optional(
      t.Object(
        { enabled: t.Optional(t.Union([t.Literal(false), t.Literal(true)])) },
        { description: 'remote caching settings' },
      ),
    ),
    resourceConfig: t.Object(
      {
        awsAccountIds: t.Optional(
          t.Array(t.String(), {
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        awsAccountType: t.Optional(
          t.String({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        blobStores: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        buildEntitlements: t.Optional(
          t.Object(
            {
              enhancedBuilds: t.Optional(
                t.Union([t.Literal(false), t.Literal(true)], {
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
        buildQueue: t.Optional(
          t.Object(
            {
              configuration: t.Optional(
                t.UnionEnum(['SKIP_NAMESPACE_QUEUE', 'WAIT_FOR_NAMESPACE_QUEUE'], {
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                  default: undefined,
                }),
              ),
            },
            {
              description:
                'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
            },
          ),
        ),
        bulkRedirectsFreeLimitOverride: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        cfZoneName: t.Optional(
          t.String({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        concurrentBuilds: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        cronJobsPerProject: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        customEnvironmentsPerProject: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        edgeConfigs: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        edgeConfigSize: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        edgeFunctionExecutionTimeoutMs: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        edgeFunctionMaxSizeBytes: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        elasticConcurrencyEnabled: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        enableMessageboardPrivateBoards: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        flagsExplorerOverridesThreshold: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        flagsExplorerUnlimitedOverrides: t.Optional(
          t.Union([t.Literal(false), t.Literal(true)], {
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        imageOptimizationType: t.Optional(
          t.String({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        integrationStores: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        kvDatabases: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        messageboardAttachmentBytes: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        messageboardBoards: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        messageboardChannelsPerBoard: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        messageboardMessages: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        messageboardStoredAttachmentBytes: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        microfrontendGroupsPerTeam: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        microfrontendProjectsPerGroup: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        nodeType: t.Optional(
          t.String({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        postgresDatabases: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        security: t.Optional(
          t.Object(
            {
              customRules: t.Optional(
                t.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              ipBlocks: t.Optional(
                t.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              ipBypass: t.Optional(
                t.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              rateLimit: t.Optional(
                t.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              securityLists: t.Optional(
                t.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              teamLevelConditions: t.Optional(
                t.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              teamLevelRules: t.Optional(
                t.Number({
                  description:
                    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
                }),
              ),
              teamLevelRulesets: t.Optional(
                t.Number({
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
        serverlessFunctionMaxDuration: t.Optional(
          t.Number({
            description:
              'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
          }),
        ),
        serverlessFunctionMaxMemorySize: t.Optional(
          t.Number({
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
    shouldShowEnterpriseManagedWelcome: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description:
          'Whether the Enterprise Managed User joined the current team through the Update Account flow and should see its welcome experience.',
      }),
    ),
    softBlock: t.Union([
      t.Object(
        {
          blockedAt: t.Number(),
          blockedDueToOverageType: t.Optional(
            t.UnionEnum(
              [
                'analyticsUsage',
                'artifacts',
                'bandwidth',
                'blobDataTransfer',
                'blobTotalAdvancedRequests',
                'blobTotalAvgSizeInBytes',
                'blobTotalGetResponseObjectSizeInBytes',
                'blobTotalSimpleRequests',
                'connectDataTransfer',
                'dataCacheRead',
                'dataCacheWrite',
                'edgeConfigRead',
                'edgeConfigWrite',
                'edgeFunctionExecutionUnits',
                'edgeMiddlewareInvocations',
                'edgeRequest',
                'edgeRequestAdditionalCpuDuration',
                'elasticConcurrencyBuildSlots',
                'fastDataTransfer',
                'fastOriginTransfer',
                'fluidCpuDuration',
                'fluidDuration',
                'functionDuration',
                'functionInvocation',
                'imageOptimizationCacheRead',
                'imageOptimizationCacheWrite',
                'imageOptimizationTransformation',
                'logDrainsVolume',
                'monitoringMetric',
                'observabilityEvent',
                'onDemandConcurrencyMinutes',
                'runtimeCacheRead',
                'runtimeCacheWrite',
                'serverlessFunctionExecution',
                'sourceImages',
                'wafOwaspExcessBytes',
                'wafOwaspRequests',
                'wafRateLimitRequest',
                'webAnalyticsEvent',
              ],
              { default: undefined },
            ),
          ),
          reason: t.UnionEnum(
            [
              'BLOCKED_FOR_PLATFORM_ABUSE',
              'DOMAIN_OWNER_DELETION_REQUEST',
              'ENTERPRISE_TRIAL_ENDED',
              'ENTERPRISE_UNPAID_INVOICE',
              'EXPOSURE_CAP_EXCEEDED',
              'FAIR_USE_LIMITS_EXCEEDED',
              'SUBSCRIPTION_CANCELED',
              'SUBSCRIPTION_EXPIRED',
              'UNPAID_INVOICE',
            ],
            { default: undefined },
          ),
          unpauseAt: t.Optional(
            t.Number({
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
      t.Null(),
    ]),
    stagingPrefix: t.String({
      description:
        'Prefix that will be used in the URL of "Preview" deployments created by the User account.',
    }),
    username: t.String({
      example: 'jdoe',
      description: 'Unique username associated with the User account.',
    }),
  },
  { description: 'Data for the currently authenticated User.' },
)

export const AuthUserLimitedSchema = t.Object(
  {
    avatar: t.Union([
      t.String({
        example: '22cb30c85ff45ac4c72de8981500006b28114aa1',
        description:
          'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
      }),
      t.Null(),
    ]),
    defaultTeamId: t.Union([t.String({ description: "The user's default team." }), t.Null()]),
    email: t.String({
      example: 'me@example.com',
      description: 'Email address associated with the User account.',
    }),
    id: t.String({
      example: 'AEIIDYVk59zbFF2Sxfyxxmua',
      description: "The User's unique identifier.",
    }),
    isEnterpriseManaged: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description: 'Indicates whether the user is managed by an enterprise.',
      }),
    ),
    limited: t.Literal(true, {
      description:
        'Property indicating that this User data contains only limited information, due to the authentication token missing privileges to read the full User data. Re-login with email, GitHub, GitLab or Bitbucket in order to upgrade the authentication token with the necessary privileges.',
    }),
    name: t.Union([
      t.String({
        example: 'John Doe',
        description: 'Name associated with the User account, or `null` if none has been provided.',
      }),
      t.Null(),
    ]),
    shouldShowEnterpriseManagedWelcome: t.Optional(
      t.Union([t.Literal(false), t.Literal(true)], {
        description:
          'Whether the Enterprise Managed User joined the current team through the Update Account flow and should see its welcome experience.',
      }),
    ),
    username: t.String({
      example: 'jdoe',
      description: 'Unique username associated with the User account.',
    }),
  },
  {
    description:
      'A limited form of data for the currently authenticated User, due to the authentication token missing privileges to read the full User data.',
  },
)

export const VcrRepositorySchema = t.Object(
  {
    createdAt: t.String({
      example: '2026-06-30T10:00:00.000Z',
      description: 'ISO 8601 timestamp of when the repository was created.',
    }),
    id: t.String({
      example: 'repo_a1b2c3d4e5f6',
      description: 'Unique identifier of the repository.',
    }),
    name: t.String({ example: 'my-app', description: 'Name of the repository.' }),
    projectId: t.String({
      example: 'prj_a1b2c3d4e5f6',
      description: 'Identifier of the project the repository belongs to.',
    }),
    public: t.Union([t.Literal(false), t.Literal(true)], {
      example: false,
      description:
        'Whether the repository is public. Images in public repositories can be pulled by anyone. Defaults to `false` (private).',
    }),
    updatedAt: t.String({
      example: '2026-06-30T10:00:00.000Z',
      description: 'ISO 8601 timestamp of when the repository was last updated.',
    }),
  },
  { description: 'A Vercel Container Registry repository.' },
)

export const VcrRepositoryListSchema = t.Object(
  {
    nextCursor: t.Optional(
      t.String({
        description: 'Cursor to fetch the next page of results, when more are available.',
      }),
    ),
    repositories: t.Array(VcrRepositorySchema),
  },
  { description: 'A paginated list of Vercel Container Registry repositories.' },
)

export const VcrImageListItemSchema = t.Object(
  {
    arch: t.Optional(
      t.String({
        example: 'amd64',
        description:
          'CPU architecture the manifest targets. Only present for single-platform manifests.',
      }),
    ),
    createdAt: t.String({
      example: '2026-06-30T10:00:00.000Z',
      description: 'ISO 8601 timestamp of when the image was created.',
    }),
    id: t.String({ example: 'img_a1b2c3d4e5f6', description: 'Internal identifier of the image.' }),
    kind: t.UnionEnum(['artifact', 'attestation', 'index', 'manifest'], {
      description:
        'Whether the manifest is a multi-platform image index, a single-platform image manifest or an attestation.',
      default: undefined,
    }),
    manifestDigest: t.String({
      example: 'sha256:2c4e8f3a1b9d0e5c7a6f4b2d8e1c9a0b3d5f7e9c1a2b4d6f8e0c2a4b6d8f0e2c',
      description: 'SHA-256 digest of the image manifest.',
    }),
    platform: t.Optional(
      t.String({
        example: 'linux',
        description:
          'Operating system the manifest targets. Only present for single-platform manifests.',
      }),
    ),
    pushedBy: t.Optional(
      t.String({ description: 'Identifier of the actor that pushed the image.' }),
    ),
    repositoryId: t.String({
      example: 'repo_a1b2c3d4e5f6',
      description: 'Identifier of the repository the image belongs to.',
    }),
    sizeInBytes: t.Number({
      description:
        "Total size in bytes of the image's resources (manifest, config and layer blobs) stored by the registry.",
    }),
    status: t.Union([
      t.Union(
        [
          t.Literal('errored'),
          t.Literal('preparing'),
          t.Literal('ready'),
          t.Literal('unoptimized'),
          t.Null(),
        ],
        { description: 'VHS-readiness status, or `null` for a multi-platform index.' },
      ),
      t.Null(),
    ]),
    tags: t.Array(t.String(), { description: "Tags pointing at this image's manifest." }),
  },
  {
    description:
      "An image enriched with its tags and VHS-readiness status, as returned when listing a repository's images.",
  },
)

export const VcrImageListSchema = t.Object(
  {
    images: t.Array(VcrImageListItemSchema),
    nextCursor: t.Optional(
      t.String({
        description: 'Cursor to fetch the next page of results, when more are available.',
      }),
    ),
  },
  { description: 'A paginated list of images for a repository.' },
)

export const VcrRepositoryPermissionSchema = t.Object(
  {
    createdAt: t.String({
      example: '2026-06-30T10:00:00.000Z',
      description: 'ISO 8601 timestamp of when the permission was created.',
    }),
    repositoryId: t.String({
      example: 'repo_a1b2c3d4e5f6',
      description: 'Identifier of the repository the permission grants access to.',
    }),
    teamId: t.String({
      example: 'team_a1b2c3d4e5f6',
      description: 'Identifier of the team that is granted access to the repository.',
    }),
    teamSlug: t.String({
      example: 'my-team',
      description: 'Slug of the team that is granted access to the repository.',
    }),
  },
  { description: "A team's access grant to a Vercel Container Registry repository." },
)

export const VcrTagSchema = t.Object(
  {
    arch: t.Optional(
      t.String({
        example: 'amd64',
        description:
          'CPU architecture the manifest targets. Only present for single-platform manifests.',
      }),
    ),
    createdAt: t.String({
      example: '2026-06-30T10:00:00.000Z',
      description: 'ISO 8601 timestamp of when the tag was created.',
    }),
    imageId: t.String({
      example: 'img_a1b2c3d4e5f6',
      description: 'Internal identifier of the image the tag points at.',
    }),
    kind: t.UnionEnum(['artifact', 'attestation', 'index', 'manifest'], {
      description:
        'Whether the manifest is a multi-platform image index, a single-platform image manifest or an attestation.',
      default: undefined,
    }),
    manifestDigest: t.String({
      example: 'sha256:2c4e8f3a1b9d0e5c7a6f4b2d8e1c9a0b3d5f7e9c1a2b4d6f8e0c2a4b6d8f0e2c',
      description: 'SHA-256 digest of the image manifest the tag points at.',
    }),
    platform: t.Optional(
      t.String({
        example: 'linux',
        description:
          'Operating system the manifest targets. Only present for single-platform manifests.',
      }),
    ),
    pushedBy: t.Optional(
      t.String({ description: 'Identifier of the actor that pushed the image.' }),
    ),
    sizeInBytes: t.Number({
      description:
        "Total size in bytes of the image's resources (manifest, config and layer blobs) stored by the registry.",
    }),
    status: t.Union([
      t.Union(
        [
          t.Literal('errored'),
          t.Literal('preparing'),
          t.Literal('ready'),
          t.Literal('unoptimized'),
          t.Null(),
        ],
        { description: 'VHS-readiness status, or `null` for a multi-platform index.' },
      ),
      t.Null(),
    ]),
    tag: t.String({ example: 'latest', description: 'The tag name.' }),
    updatedAt: t.String({
      example: '2026-06-30T10:00:00.000Z',
      description: 'ISO 8601 timestamp of when the tag was last updated.',
    }),
  },
  {
    description:
      "A tag pointing at an image in a Vercel Container Registry repository, enriched with the backing image's metadata and VHS-readiness status.",
  },
)

export const VcrImageLayerSchema = t.Union([
  t.Object({
    createdBy: t.Union([t.String(), t.Null()]),
    digest: t.Union([t.String(), t.Null()]),
    operation: t.UnionEnum(
      [
        'ADD',
        'ARG',
        'CMD',
        'COPY',
        'ENTRYPOINT',
        'ENV',
        'EXPOSE',
        'FROM',
        'HEALTHCHECK',
        'LABEL',
        'ONBUILD',
        'RUN',
        'SHELL',
        'STOPSIGNAL',
        'UNKNOWN',
        'USER',
        'VOLUME',
        'WORKDIR',
      ],
      {
        description: 'Docker/OCI build instruction associated with an image layer.',
        default: undefined,
      },
    ),
    sizeBytes: t.Union([t.Number(), t.Null()]),
    baseImage: t.Union([t.String(), t.Null()]),
    collapsedDigests: t.Array(t.String()),
    collapsedLayerCount: t.Number(),
    type: t.Literal('FROM'),
  }),
  t.Object({
    createdBy: t.Union([t.String(), t.Null()]),
    digest: t.Union([t.String(), t.Null()]),
    operation: t.UnionEnum(
      [
        'ADD',
        'ARG',
        'CMD',
        'COPY',
        'ENTRYPOINT',
        'ENV',
        'EXPOSE',
        'FROM',
        'HEALTHCHECK',
        'LABEL',
        'ONBUILD',
        'RUN',
        'SHELL',
        'STOPSIGNAL',
        'UNKNOWN',
        'USER',
        'VOLUME',
        'WORKDIR',
      ],
      {
        description: 'Docker/OCI build instruction associated with an image layer.',
        default: undefined,
      },
    ),
    sizeBytes: t.Union([t.Number(), t.Null()]),
    command: t.Union([t.String(), t.Null()]),
    type: t.Literal('RUN'),
  }),
  t.Object({
    createdBy: t.Union([t.String(), t.Null()]),
    digest: t.Union([t.String(), t.Null()]),
    operation: t.UnionEnum(
      [
        'ADD',
        'ARG',
        'CMD',
        'COPY',
        'ENTRYPOINT',
        'ENV',
        'EXPOSE',
        'FROM',
        'HEALTHCHECK',
        'LABEL',
        'ONBUILD',
        'RUN',
        'SHELL',
        'STOPSIGNAL',
        'UNKNOWN',
        'USER',
        'VOLUME',
        'WORKDIR',
      ],
      {
        description: 'Docker/OCI build instruction associated with an image layer.',
        default: undefined,
      },
    ),
    sizeBytes: t.Union([t.Number(), t.Null()]),
    env: t.Union([t.String(), t.Null()]),
    type: t.Literal('ENV'),
  }),
  t.Object({
    createdBy: t.Union([t.String(), t.Null()]),
    digest: t.Union([t.String(), t.Null()]),
    operation: t.UnionEnum(
      [
        'ADD',
        'ARG',
        'CMD',
        'COPY',
        'ENTRYPOINT',
        'ENV',
        'EXPOSE',
        'FROM',
        'HEALTHCHECK',
        'LABEL',
        'ONBUILD',
        'RUN',
        'SHELL',
        'STOPSIGNAL',
        'UNKNOWN',
        'USER',
        'VOLUME',
        'WORKDIR',
      ],
      {
        description: 'Docker/OCI build instruction associated with an image layer.',
        default: undefined,
      },
    ),
    sizeBytes: t.Union([t.Number(), t.Null()]),
    type: t.UnionEnum(
      [
        'ADD',
        'ARG',
        'CMD',
        'COPY',
        'ENTRYPOINT',
        'EXPOSE',
        'HEALTHCHECK',
        'LABEL',
        'ONBUILD',
        'SHELL',
        'STOPSIGNAL',
        'UNKNOWN',
        'USER',
        'VOLUME',
        'WORKDIR',
      ],
      { default: undefined },
    ),
    value: t.Union([t.String(), t.Null()]),
  }),
])

export const VcrImageDetailSchema = t.Object(
  {
    arch: t.Optional(
      t.String({
        example: 'amd64',
        description:
          'CPU architecture the manifest targets. Only present for single-platform manifests.',
      }),
    ),
    createdAt: t.String({
      example: '2026-06-30T10:00:00.000Z',
      description: 'ISO 8601 timestamp of when the image was created.',
    }),
    id: t.String({ example: 'img_a1b2c3d4e5f6', description: 'Internal identifier of the image.' }),
    kind: t.UnionEnum(['artifact', 'attestation', 'index', 'manifest'], {
      description:
        'Whether the manifest is a multi-platform image index, a single-platform image manifest or an attestation.',
      default: undefined,
    }),
    layers: t.Array(VcrImageLayerSchema),
    manifestDigest: t.String({
      example: 'sha256:2c4e8f3a1b9d0e5c7a6f4b2d8e1c9a0b3d5f7e9c1a2b4d6f8e0c2a4b6d8f0e2c',
      description: 'SHA-256 digest of the image manifest.',
    }),
    platform: t.Optional(
      t.String({
        example: 'linux',
        description:
          'Operating system the manifest targets. Only present for single-platform manifests.',
      }),
    ),
    pushedBy: t.Optional(
      t.String({ description: 'Identifier of the actor that pushed the image.' }),
    ),
    repositoryId: t.String({
      example: 'repo_a1b2c3d4e5f6',
      description: 'Identifier of the repository the image belongs to.',
    }),
    sizeInBytes: t.Number({
      description:
        "Total size in bytes of the image's resources (manifest, config and layer blobs) stored by the registry.",
    }),
    status: t.Union([
      t.Union(
        [
          t.Literal('errored'),
          t.Literal('preparing'),
          t.Literal('ready'),
          t.Literal('unoptimized'),
          t.Null(),
        ],
        { description: 'VHS-readiness status, or `null` for a multi-platform index.' },
      ),
      t.Null(),
    ]),
    tags: t.Array(t.String(), { description: "Tags pointing at this image's manifest." }),
  },
  { description: 'A single image with its tags, status and resolved Dockerfile layer history.' },
)

export const VcrRepositoryPermissionListSchema = t.Object(
  {
    nextCursor: t.Optional(
      t.String({
        description: 'Cursor to fetch the next page of results, when more are available.',
      }),
    ),
    permissions: t.Array(VcrRepositoryPermissionSchema),
  },
  { description: 'A paginated list of Vercel Container Registry repository permissions.' },
)

export const FileTreeSchema = t.Recursive((Self) =>
  t.Object(
    {
      children: t.Optional(
        t.Array(Self, {
          description:
            'The list of children files of the directory (only valid for the `directory` type)',
        }),
      ),
      contentType: t.Optional(
        t.String({
          example: 'application/json',
          description: 'The content-type of the file (only valid for the `file` type)',
        }),
      ),
      mode: t.Number({ description: 'The file "mode" indicating file type and permissions.' }),
      name: t.String({ example: 'my-file.json', description: 'The name of the file tree entry' }),
      type: t.UnionEnum(['directory', 'file', 'invalid', 'lambda', 'middleware', 'symlink'], {
        example: 'file',
        description: 'String indicating the type of file tree entry.',
        default: undefined,
      }),
      uid: t.Optional(
        t.String({
          example: '2d4aad419917f15b1146e9e03ddc9bb31747e4d0',
          description: 'The unique identifier of the file (only valid for the `file` type)',
        }),
      ),
    },
    { description: 'A deployment file tree entry' },
  ),
)

export const VercelBaseErrorSchema = t.Object({ code: t.String(), message: t.String() })

export const VercelForbiddenErrorSchema = t.Object({
  error: t.Intersect([VercelBaseErrorSchema, t.Object({ code: t.String() })]),
})

export const VercelNotFoundErrorSchema = t.Object({
  error: t.Intersect([
    VercelBaseErrorSchema,
    t.Object({ code: t.String(), message: t.Optional(t.String()) }),
  ]),
})

export const VercelBadRequestErrorSchema = t.Object({
  error: t.Intersect([
    VercelBaseErrorSchema,
    t.Object({ code: t.String(), message: t.Optional(t.String()) }),
  ]),
})

export const RateLimitNoticeSchema = t.Object({
  remaining: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  reset: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  resetMs: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
  total: t.Integer({ minimum: 0, maximum: 9007199254740991 }),
})

export const VercelRateLimitErrorSchema = t.Object({
  error: t.Intersect([
    VercelBaseErrorSchema,
    t.Object({ code: t.String(), limit: t.Optional(RateLimitNoticeSchema) }),
  ]),
})
