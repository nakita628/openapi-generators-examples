import { t } from 'elysia'

export const ACLActionSchema = t.UnionEnum(
  ['create', 'delete', 'read', 'update', 'list', 'count'],
  {
    description:
      'Enum containing the actions that can be performed against a resource. Group operations are included.',
    default: undefined,
  },
)

export const AuthTokenSchema = t.Object(
  {
    activeAt: t.Number({
      examples: [1632816536002],
      description: 'Timestamp (in milliseconds) of when the token was most recently used.',
    }),
    createdAt: t.Number({
      examples: [1632816536002],
      description: 'Timestamp (in milliseconds) of when the token was created.',
    }),
    expiresAt: t.Optional(
      t.Number({
        examples: [1632816536002],
        description: 'Timestamp (in milliseconds) of when the token expires.',
      }),
    ),
    id: t.String({
      examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
      description: 'The unique identifier of the token.',
    }),
    name: t.String({ description: 'The human-readable name of the token.' }),
    origin: t.Optional(
      t.String({ examples: ['github'], description: 'The origin of how the token was created.' }),
    ),
    scopes: t.Optional(
      t.Array(
        t.Union([
          t.Object(
            {
              createdAt: t.Number(),
              expiresAt: t.Optional(t.Number()),
              origin: t.UnionEnum(['saml', 'github', 'gitlab', 'bitbucket', 'email', 'manual'], {
                default: undefined,
              }),
              type: t.Literal('user'),
            },
            { description: 'The access scopes granted to the token.' },
          ),
          t.Object(
            {
              createdAt: t.Number(),
              expiresAt: t.Optional(t.Number()),
              origin: t.UnionEnum(['saml', 'github', 'gitlab', 'bitbucket', 'email', 'manual'], {
                default: undefined,
              }),
              teamId: t.String(),
              type: t.Literal('team'),
            },
            { description: 'The access scopes granted to the token.' },
          ),
        ]),
        { description: 'The access scopes granted to the token.' },
      ),
    ),
    type: t.String({ examples: ['oauth2-token'], description: 'The type of the token.' }),
  },
  { description: 'Authentication token metadata.' },
)

export const AuthUserSchema = t.Object(
  {
    activeDashboardViews: t.Optional(
      t.Array(
        t.Object(
          {
            scopeId: t.String(),
            viewPreference: t.UnionEnum(['cards', 'list'], { default: undefined }),
          },
          { description: 'set of dashboard view preferences (cards or list) per scopeId' },
        ),
        { description: 'set of dashboard view preferences (cards or list) per scopeId' },
      ),
    ),
    avatar: t.Union([
      t.String({
        examples: ['22cb30c85ff45ac4c72de8981500006b28114aa1'],
        description:
          'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
      }),
      t.Null(),
    ]),
    billing: t.Union([
      t.Object(
        {
          addons: t.Optional(
            t.Union([
              t.Array(
                t.UnionEnum(['custom-deployment-suffix', 'live-support'], { default: undefined }),
              ),
              t.Null(),
            ]),
          ),
          address: t.Optional(
            t.Union([
              t.Object({
                city: t.Optional(t.String()),
                country: t.Optional(t.String()),
                line1: t.String(),
                line2: t.Optional(t.String()),
                postalCode: t.Optional(t.String()),
                state: t.Optional(t.String()),
              }),
              t.Null(),
            ]),
          ),
          cancelation: t.Optional(t.Union([t.Number(), t.Null()])),
          contract: t.Optional(
            t.Union([t.Object({ end: t.Number(), start: t.Number() }), t.Null()]),
          ),
          controls: t.Optional(
            t.Union([
              t.Object({
                analyticsSampleRateInPercent: t.Optional(t.Union([t.Number(), t.Null()])),
                analyticsSpendLimitInDollars: t.Optional(t.Union([t.Number(), t.Null()])),
              }),
              t.Null(),
            ]),
          ),
          currency: t.Optional(t.UnionEnum(['usd', 'eur'], { default: undefined })),
          email: t.Optional(t.Union([t.String(), t.Null()])),
          invoiceItems: t.Optional(
            t.Union([
              t.Object({
                analytics: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                analyticsUsage: t.Optional(
                  t.Object({
                    batch: t.Number(),
                    disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                    hidden: t.Boolean(),
                    name: t.Optional(t.String()),
                    price: t.Number(),
                    threshold: t.Number(),
                  }),
                ),
                artifacts: t.Optional(
                  t.Object({
                    batch: t.Number(),
                    disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                    hidden: t.Boolean(),
                    name: t.Optional(t.String()),
                    price: t.Number(),
                    threshold: t.Number(),
                  }),
                ),
                bandwidth: t.Optional(
                  t.Object({
                    batch: t.Number(),
                    disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                    hidden: t.Boolean(),
                    name: t.Optional(t.String()),
                    price: t.Number(),
                    threshold: t.Number(),
                  }),
                ),
                builds: t.Optional(
                  t.Object({
                    batch: t.Number(),
                    disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                    hidden: t.Boolean(),
                    name: t.Optional(t.String()),
                    price: t.Number(),
                    threshold: t.Number(),
                  }),
                ),
                concurrentBuilds: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                customCerts: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                edgeFunctionExecutionUnits: t.Optional(
                  t.Object({
                    batch: t.Number(),
                    disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                    hidden: t.Boolean(),
                    name: t.Optional(t.String()),
                    price: t.Number(),
                    threshold: t.Number(),
                  }),
                ),
                edgeMiddlewareInvocations: t.Optional(
                  t.Object({
                    batch: t.Number(),
                    disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                    hidden: t.Boolean(),
                    name: t.Optional(t.String()),
                    price: t.Number(),
                    threshold: t.Number(),
                  }),
                ),
                enterprise: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                monitoring: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                monitoringMetric: t.Optional(
                  t.Object({
                    batch: t.Number(),
                    disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                    hidden: t.Boolean(),
                    name: t.Optional(t.String()),
                    price: t.Number(),
                    threshold: t.Number(),
                  }),
                ),
                passwordProtection: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                previewDeploymentSuffix: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                pro: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                saml: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                serverlessFunctionExecution: t.Optional(
                  t.Object({
                    batch: t.Number(),
                    disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                    hidden: t.Boolean(),
                    name: t.Optional(t.String()),
                    price: t.Number(),
                    threshold: t.Number(),
                  }),
                ),
                sourceImages: t.Optional(
                  t.Object({
                    batch: t.Number(),
                    disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                    hidden: t.Boolean(),
                    name: t.Optional(t.String()),
                    price: t.Number(),
                    threshold: t.Number(),
                  }),
                ),
                ssoProtection: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                teamSeats: t.Optional(
                  t.Object(
                    {
                      createdAt: t.Optional(t.Number()),
                      disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                      frequency: t.Optional(
                        t.Object({
                          interval: t.Literal('month'),
                          intervalCount: t.UnionEnum([1, 3, 2, 6, 12], { default: undefined }),
                        }),
                      ),
                      hidden: t.Boolean(),
                      maxQuantity: t.Optional(t.Number()),
                      name: t.Optional(t.String()),
                      price: t.Number(),
                      quantity: t.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                webAnalyticsDataPoint: t.Optional(
                  t.Object({
                    batch: t.Number(),
                    disabledAt: t.Optional(t.Union([t.Number(), t.Null()])),
                    hidden: t.Boolean(),
                    name: t.Optional(t.String()),
                    price: t.Number(),
                    threshold: t.Number(),
                  }),
                ),
              }),
              t.Null(),
            ]),
          ),
          invoiceSettings: t.Optional(t.Object({ footer: t.Optional(t.String()) })),
          language: t.Optional(t.Union([t.String(), t.Null()])),
          name: t.Optional(t.Union([t.String(), t.Null()])),
          overdue: t.Optional(t.Union([t.Boolean(), t.Null()])),
          period: t.Union([t.Object({ end: t.Number(), start: t.Number() }), t.Null()]),
          plan: t.UnionEnum(['hobby', 'enterprise', 'pro'], { default: undefined }),
          platform: t.Optional(t.UnionEnum(['stripe', 'stripeTestMode'], { default: undefined })),
          pricingExperiment: t.Optional(t.Literal('august-2022')),
          programType: t.Optional(t.UnionEnum(['startup', 'agency'], { default: undefined })),
          purchaseOrder: t.Optional(t.Union([t.String(), t.Null()])),
          status: t.Optional(
            t.UnionEnum(['active', 'canceled', 'trialing', 'overdue', 'expired'], {
              default: undefined,
            }),
          ),
          subscriptions: t.Optional(
            t.Union([
              t.Array(
                t.Object({
                  discount: t.Union([
                    t.Object({
                      coupon: t.Object({
                        amountOff: t.Union([t.Number(), t.Null()]),
                        duration: t.UnionEnum(['forever', 'repeating', 'once'], {
                          default: undefined,
                        }),
                        durationInMonths: t.Union([t.Number(), t.Null()]),
                        id: t.String(),
                        name: t.Union([t.String(), t.Null()]),
                        percentageOff: t.Union([t.Number(), t.Null()]),
                      }),
                      id: t.String(),
                    }),
                    t.Null(),
                  ]),
                  frequency: t.Object({
                    interval: t.UnionEnum(['month', 'day', 'week', 'year'], { default: undefined }),
                    intervalCount: t.Number(),
                  }),
                  id: t.String(),
                  items: t.Array(
                    t.Object({
                      amount: t.Number(),
                      id: t.String(),
                      priceId: t.String(),
                      productId: t.String(),
                      quantity: t.Number(),
                    }),
                  ),
                  period: t.Object({ end: t.Number(), start: t.Number() }),
                  trial: t.Union([t.Object({ end: t.Number(), start: t.Number() }), t.Null()]),
                }),
              ),
              t.Null(),
            ]),
          ),
          tax: t.Optional(t.Union([t.Object({ id: t.String(), type: t.String() }), t.Null()])),
          trial: t.Optional(t.Union([t.Object({ end: t.Number(), start: t.Number() }), t.Null()])),
        },
        {
          description: 'An object containing billing infomation associated with the User account.',
        },
      ),
      t.Null(),
    ]),
    createdAt: t.Number({
      examples: [1630748523395],
      description: 'UNIX timestamp (in milliseconds) when the User account was created.',
    }),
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
      examples: ['me@example.com'],
      description: 'Email address associated with the User account.',
    }),
    hasTrialAvailable: t.Boolean({
      description: 'Whether the user has a trial available for a paid plan subscription.',
    }),
    id: t.String({
      examples: ['AEIIDYVk59zbFF2Sxfyxxmua'],
      description: "The User's unique identifier.",
    }),
    importFlowGitNamespace: t.Optional(t.Union([t.String(), t.Number()])),
    importFlowGitNamespaceId: t.Optional(t.Union([t.String(), t.Number()])),
    importFlowGitProvider: t.Optional(
      t.UnionEnum(['github', 'gitlab', 'bitbucket'], { default: undefined }),
    ),
    name: t.Union([
      t.String({
        examples: ['John Doe'],
        description: 'Name associated with the User account, or `null` if none has been provided.',
      }),
      t.Null(),
    ]),
    preferredScopesAndGitNamespaces: t.Optional(
      t.Array(t.Object({ gitNamespaceId: t.Union([t.String(), t.Number()]), scopeId: t.String() })),
    ),
    remoteCaching: t.Optional(
      t.Object({ enabled: t.Optional(t.Boolean()) }, { description: 'remote caching settings' }),
    ),
    resourceConfig: t.Object(
      {
        awsAccountIds: t.Optional(t.Array(t.String())),
        awsAccountType: t.Optional(t.String()),
        cfZoneName: t.Optional(t.String()),
        concurrentBuilds: t.Optional(t.Number()),
        edgeConfigSize: t.Optional(
          t.Number({
            description:
              'To overwrite the maximum size of an Edge Config per account. Size is in kilobytes, eg 64 leads to 64kB or 64_000 bytes worth of storage',
          }),
        ),
        edgeConfigs: t.Optional(
          t.Number({
            description: 'To overwrite the number of Edge Configs an account can create.',
          }),
        ),
        nodeType: t.Optional(t.String()),
      },
      {
        description:
          'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
      },
    ),
    softBlock: t.Union([
      t.Object(
        {
          blockedAt: t.Number(),
          reason: t.UnionEnum(
            [
              'FAIR_USE_LIMITS_EXCEEDED',
              'ENTERPRISE_TRIAL_ENDED',
              'BLOCKED_FOR_PLATFORM_ABUSE',
              'UNPAID_INVOICE',
              'SUBSCRIPTION_EXPIRED',
              'SUBSCRIPTION_CANCELED',
            ],
            { default: undefined },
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
      examples: ['jdoe'],
      description: 'Unique username associated with the User account.',
    }),
  },
  { description: 'Data for the currently authenticated User.' },
)

export const AuthUserLimitedSchema = t.Object(
  {
    avatar: t.Union([
      t.String({
        examples: ['22cb30c85ff45ac4c72de8981500006b28114aa1'],
        description:
          'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
      }),
      t.Null(),
    ]),
    email: t.String({
      examples: ['me@example.com'],
      description: 'Email address associated with the User account.',
    }),
    id: t.String({
      examples: ['AEIIDYVk59zbFF2Sxfyxxmua'],
      description: "The User's unique identifier.",
    }),
    limited: t.Boolean({
      description:
        'Property indicating that this User data contains only limited information, due to the authentication token missing privileges to read the full User data. Re-login with email, GitHub, GitLab or Bitbucket in order to upgrade the authentication token with the necessary privileges.',
    }),
    name: t.Union([
      t.String({
        examples: ['John Doe'],
        description: 'Name associated with the User account, or `null` if none has been provided.',
      }),
      t.Null(),
    ]),
    username: t.String({
      examples: ['jdoe'],
      description: 'Unique username associated with the User account.',
    }),
  },
  {
    description:
      'A limited form of data for the currently authenticated User, due to the authentication token missing privileges to read the full User data.',
  },
)

export const EdgeConfigItemValueSchema = t.Recursive((Self) =>
  t.Union([t.String(), t.Number(), t.Boolean(), t.Object({}), t.Array(Self)]),
)

export const EdgeConfigItemSchema = t.Object(
  {
    createdAt: t.Number(),
    edgeConfigId: t.String(),
    key: t.String(),
    updatedAt: t.Number(),
    value: EdgeConfigItemValueSchema,
  },
  { description: 'The EdgeConfig.' },
)

export const EdgeConfigTokenSchema = t.Object(
  {
    createdAt: t.Number(),
    edgeConfigId: t.String(),
    id: t.String({
      description: 'This is not the token itself, but rather an id to identify the token by',
    }),
    label: t.String(),
    token: t.String(),
  },
  { description: 'The EdgeConfig.' },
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
          examples: ['application/json'],
          description: 'The content-type of the file (only valid for the `file` type)',
        }),
      ),
      mode: t.Number({ description: 'The file "mode" indicating file type and permissions.' }),
      name: t.String({
        examples: ['my-file.json'],
        description: 'The name of the file tree entry',
      }),
      symlink: t.Optional(
        t.String({ description: 'Not currently used. See `file-list-to-tree.ts`.' }),
      ),
      type: t.UnionEnum(['directory', 'file', 'symlink', 'lambda', 'middleware', 'invalid'], {
        examples: ['file'],
        description: 'String indicating the type of file tree entry.',
        default: undefined,
      }),
      uid: t.Optional(
        t.String({
          examples: ['2d4aad419917f15b1146e9e03ddc9bb31747e4d0'],
          description: 'The unique identifier of the file (only valid for the `file` type)',
        }),
      ),
    },
    { description: 'A deployment file tree entry' },
  ),
)

export const PaginationSchema = t.Object(
  {
    count: t.Number({ examples: [20], description: 'Amount of items in the current page.' }),
    next: t.Union([
      t.Number({
        examples: [1540095775951],
        description: 'Timestamp that must be used to request the next page.',
      }),
      t.Null(),
    ]),
    prev: t.Union([
      t.Number({
        examples: [1540095775951],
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

export const TeamSchema = t.Object({}, { description: 'Data representing a Team.' })

export const TeamLimitedSchema = t.Object(
  {
    avatar: t.Union([
      t.String({
        examples: ['6eb07268bcfadd309905ffb1579354084c24655c'],
        description: 'The ID of the file used as avatar for this Team.',
      }),
      t.Null(),
    ]),
    created: t.String({ description: 'Will remain undocumented. Remove in v3 API.' }),
    createdAt: t.Number({
      examples: [1630748523395],
      description: 'UNIX timestamp (in milliseconds) when the Team was created.',
    }),
    id: t.String({
      examples: ['team_nllPyCtREAqxxdyFKbbMDlxd'],
      description: "The Team's unique identifier.",
    }),
    limited: t.Boolean({
      description:
        "Property indicating that this Team data contains only limited information, due to the authentication token missing privileges to read the full Team data. Re-login with the Team's configured SAML Single Sign-On provider in order to upgrade the authentication token with the necessary privileges.",
    }),
    membership: t.Union([
      t.Object(
        {
          accessRequestedAt: t.Optional(t.Number()),
          confirmed: t.Boolean(),
          confirmedAt: t.Number(),
          created: t.Number(),
          createdAt: t.Number(),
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
                  'import',
                  'saml',
                  'mail',
                  'link',
                  'teams',
                  'github',
                  'gitlab',
                  'bitbucket',
                  'dsync',
                  'feedback',
                ],
                { default: undefined },
              ),
              repoId: t.Optional(t.String()),
              repoPath: t.Optional(t.String()),
              ssoConnectedAt: t.Optional(t.Number()),
              ssoUserId: t.Optional(t.String()),
            }),
          ),
          role: t.UnionEnum(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING'], {
            default: undefined,
          }),
          teamId: t.Optional(t.String()),
          uid: t.String(),
        },
        { description: 'The membership of the authenticated User in relation to the Team.' },
      ),
      t.Object(
        {
          accessRequestedAt: t.Number(),
          confirmed: t.Boolean(),
          confirmedAt: t.Optional(t.Number()),
          created: t.Number(),
          createdAt: t.Number(),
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
                  'import',
                  'saml',
                  'mail',
                  'link',
                  'teams',
                  'github',
                  'gitlab',
                  'bitbucket',
                  'dsync',
                  'feedback',
                ],
                { default: undefined },
              ),
              repoId: t.Optional(t.String()),
              repoPath: t.Optional(t.String()),
              ssoConnectedAt: t.Optional(t.Number()),
              ssoUserId: t.Optional(t.String()),
            }),
          ),
          role: t.UnionEnum(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING'], {
            default: undefined,
          }),
          teamId: t.Optional(t.String()),
          uid: t.String(),
        },
        { description: 'The membership of the authenticated User in relation to the Team.' },
      ),
    ]),
    name: t.Union([
      t.String({
        examples: ['My Team'],
        description: 'Name associated with the Team account, or `null` if none has been provided.',
      }),
      t.Null(),
    ]),
    saml: t.Optional(
      t.Object(
        {
          connection: t.Optional(
            t.Object(
              {
                createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
                creator: t.String(),
                domain: t.String(),
                id: t.String(),
                name: t.String(),
                recordType: t.UnionEnum(
                  ['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'],
                  { default: undefined },
                ),
                ttl: t.Optional(t.Number()),
                type: t.UnionEnum(['record', 'record-sys'], { default: undefined }),
                value: t.String(),
              },
              { description: 'From T, pick a set of properties whose keys are in the union K' },
            ),
          ),
          directory: t.Optional(
            t.Object(
              {
                createdAt: t.Optional(t.Union([t.Number(), t.Null()])),
                creator: t.String(),
                domain: t.String(),
                id: t.String(),
                name: t.String(),
                recordType: t.UnionEnum(
                  ['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'],
                  { default: undefined },
                ),
                ttl: t.Optional(t.Number()),
                type: t.UnionEnum(['record', 'record-sys'], { default: undefined }),
                value: t.String(),
              },
              { description: 'From T, pick a set of properties whose keys are in the union K' },
            ),
          ),
          enforced: t.Boolean({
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
      examples: ['my-team'],
      description: "The Team's slug, which is unique across the Vercel platform.",
    }),
  },
  {
    description:
      'A limited form of data representing a Team, due to the authentication token missing privileges to read the full Team data.',
  },
)

export const UserEventSchema = t.Object(
  {
    createdAt: t.Number({
      examples: [1632859321020],
      description: 'Timestamp (in milliseconds) of when the event was generated.',
    }),
    entities: t.Array(
      t.Object(
        {
          end: t.Number({
            examples: [3],
            description: 'The index of where the entity ends within the `text` (non-inclusive).',
          }),
          start: t.Number({
            examples: [0],
            description: 'The index of where the entity begins within the `text` (inclusive).',
          }),
          type: t.UnionEnum(
            [
              'target',
              'author',
              'bitbucket_login',
              'bold',
              'deployment_host',
              'dns_record',
              'git_link',
              'github_login',
              'gitlab_login',
              'hook_name',
              'integration',
              'edge-config',
              'link',
              'project_name',
              'scaling_rules',
              'env_var_name',
              'system',
            ],
            { examples: ['author'], description: 'The type of entity.', default: undefined },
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
      examples: ['uev_bfmMjiMnXfnPbT97dGdpJbCN'],
      description: 'The unique identifier of the Event.',
    }),
    text: t.String({
      examples: ['You logged in via GitHub'],
      description: 'The human-readable text of the Event.',
    }),
    user: t.Optional(
      t.Object(
        {
          avatar: t.String(),
          email: t.String(),
          slug: t.Optional(t.String()),
          uid: t.String(),
          username: t.String(),
        },
        { description: 'Metadata for the User who generated the event.' },
      ),
    ),
    userId: t.String({
      examples: ['zTuNVUXEAvvnNN3IaqinkyMw'],
      description: 'The unique identifier of the User who generated the event.',
    }),
  },
  { description: 'Array of events generated by the User.' },
)
