import { Type, type Static } from 'typebox'

export const ACLActionSchema = Type.Union(
  [
    Type.Literal('create'),
    Type.Literal('delete'),
    Type.Literal('read'),
    Type.Literal('update'),
    Type.Literal('list'),
    Type.Literal('count'),
  ],
  {
    ref: 'ACLAction',
    description:
      'Enum containing the actions that can be performed against a resource. Group operations are included.',
  },
)

export type ACLAction = Static<typeof ACLActionSchema>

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
    name: Type.String({ description: 'The human-readable name of the token.' }),
    origin: Type.Optional(
      Type.String({
        description: 'The origin of how the token was created.',
        examples: ['github'],
      }),
    ),
    scopes: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Object(
            {
              createdAt: Type.Number(),
              expiresAt: Type.Optional(Type.Number()),
              origin: Type.Union([
                Type.Literal('saml'),
                Type.Literal('github'),
                Type.Literal('gitlab'),
                Type.Literal('bitbucket'),
                Type.Literal('email'),
                Type.Literal('manual'),
              ]),
              type: Type.Literal('user'),
            },
            { description: 'The access scopes granted to the token.' },
          ),
          Type.Object(
            {
              createdAt: Type.Number(),
              expiresAt: Type.Optional(Type.Number()),
              origin: Type.Union([
                Type.Literal('saml'),
                Type.Literal('github'),
                Type.Literal('gitlab'),
                Type.Literal('bitbucket'),
                Type.Literal('email'),
                Type.Literal('manual'),
              ]),
              teamId: Type.String(),
              type: Type.Literal('team'),
            },
            { description: 'The access scopes granted to the token.' },
          ),
        ]),
        { description: 'The access scopes granted to the token.' },
      ),
    ),
    type: Type.String({ description: 'The type of the token.', examples: ['oauth2-token'] }),
  },
  { ref: 'AuthToken', description: 'Authentication token metadata.' },
)

export type AuthToken = Static<typeof AuthTokenSchema>

export const AuthUserSchema = Type.Object(
  {
    activeDashboardViews: Type.Optional(
      Type.Array(
        Type.Object(
          {
            scopeId: Type.String(),
            viewPreference: Type.Union([Type.Literal('cards'), Type.Literal('list')]),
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
        {
          addons: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Union([
                  Type.Literal('custom-deployment-suffix'),
                  Type.Literal('live-support'),
                ]),
              ),
              Type.Null(),
            ]),
          ),
          address: Type.Optional(
            Type.Union([
              Type.Object({
                city: Type.Optional(Type.String()),
                country: Type.Optional(Type.String()),
                line1: Type.String(),
                line2: Type.Optional(Type.String()),
                postalCode: Type.Optional(Type.String()),
                state: Type.Optional(Type.String()),
              }),
              Type.Null(),
            ]),
          ),
          cancelation: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
          contract: Type.Optional(
            Type.Union([Type.Object({ end: Type.Number(), start: Type.Number() }), Type.Null()]),
          ),
          controls: Type.Optional(
            Type.Union([
              Type.Object({
                analyticsSampleRateInPercent: Type.Optional(
                  Type.Union([Type.Number(), Type.Null()]),
                ),
                analyticsSpendLimitInDollars: Type.Optional(
                  Type.Union([Type.Number(), Type.Null()]),
                ),
              }),
              Type.Null(),
            ]),
          ),
          currency: Type.Optional(Type.Union([Type.Literal('usd'), Type.Literal('eur')])),
          email: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          invoiceItems: Type.Optional(
            Type.Union([
              Type.Object({
                analytics: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                analyticsUsage: Type.Optional(
                  Type.Object({
                    batch: Type.Number(),
                    disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    hidden: Type.Boolean(),
                    name: Type.Optional(Type.String()),
                    price: Type.Number(),
                    threshold: Type.Number(),
                  }),
                ),
                artifacts: Type.Optional(
                  Type.Object({
                    batch: Type.Number(),
                    disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    hidden: Type.Boolean(),
                    name: Type.Optional(Type.String()),
                    price: Type.Number(),
                    threshold: Type.Number(),
                  }),
                ),
                bandwidth: Type.Optional(
                  Type.Object({
                    batch: Type.Number(),
                    disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    hidden: Type.Boolean(),
                    name: Type.Optional(Type.String()),
                    price: Type.Number(),
                    threshold: Type.Number(),
                  }),
                ),
                builds: Type.Optional(
                  Type.Object({
                    batch: Type.Number(),
                    disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    hidden: Type.Boolean(),
                    name: Type.Optional(Type.String()),
                    price: Type.Number(),
                    threshold: Type.Number(),
                  }),
                ),
                concurrentBuilds: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                customCerts: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                edgeFunctionExecutionUnits: Type.Optional(
                  Type.Object({
                    batch: Type.Number(),
                    disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    hidden: Type.Boolean(),
                    name: Type.Optional(Type.String()),
                    price: Type.Number(),
                    threshold: Type.Number(),
                  }),
                ),
                edgeMiddlewareInvocations: Type.Optional(
                  Type.Object({
                    batch: Type.Number(),
                    disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    hidden: Type.Boolean(),
                    name: Type.Optional(Type.String()),
                    price: Type.Number(),
                    threshold: Type.Number(),
                  }),
                ),
                enterprise: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                monitoring: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                monitoringMetric: Type.Optional(
                  Type.Object({
                    batch: Type.Number(),
                    disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    hidden: Type.Boolean(),
                    name: Type.Optional(Type.String()),
                    price: Type.Number(),
                    threshold: Type.Number(),
                  }),
                ),
                passwordProtection: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                previewDeploymentSuffix: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                pro: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                saml: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                serverlessFunctionExecution: Type.Optional(
                  Type.Object({
                    batch: Type.Number(),
                    disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    hidden: Type.Boolean(),
                    name: Type.Optional(Type.String()),
                    price: Type.Number(),
                    threshold: Type.Number(),
                  }),
                ),
                sourceImages: Type.Optional(
                  Type.Object({
                    batch: Type.Number(),
                    disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    hidden: Type.Boolean(),
                    name: Type.Optional(Type.String()),
                    price: Type.Number(),
                    threshold: Type.Number(),
                  }),
                ),
                ssoProtection: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                teamSeats: Type.Optional(
                  Type.Object(
                    {
                      createdAt: Type.Optional(Type.Number()),
                      disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                      frequency: Type.Optional(
                        Type.Object({
                          interval: Type.Literal('month'),
                          intervalCount: Type.Union([
                            Type.Literal(1),
                            Type.Literal(3),
                            Type.Literal(2),
                            Type.Literal(6),
                            Type.Literal(12),
                          ]),
                        }),
                      ),
                      hidden: Type.Boolean(),
                      maxQuantity: Type.Optional(Type.Number()),
                      name: Type.Optional(Type.String()),
                      price: Type.Number(),
                      quantity: Type.Number(),
                    },
                    {
                      description:
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                    },
                  ),
                ),
                webAnalyticsDataPoint: Type.Optional(
                  Type.Object({
                    batch: Type.Number(),
                    disabledAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                    hidden: Type.Boolean(),
                    name: Type.Optional(Type.String()),
                    price: Type.Number(),
                    threshold: Type.Number(),
                  }),
                ),
              }),
              Type.Null(),
            ]),
          ),
          invoiceSettings: Type.Optional(Type.Object({ footer: Type.Optional(Type.String()) })),
          language: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          name: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          overdue: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
          period: Type.Union([
            Type.Object({ end: Type.Number(), start: Type.Number() }),
            Type.Null(),
          ]),
          plan: Type.Union([
            Type.Literal('hobby'),
            Type.Literal('enterprise'),
            Type.Literal('pro'),
          ]),
          platform: Type.Optional(
            Type.Union([Type.Literal('stripe'), Type.Literal('stripeTestMode')]),
          ),
          pricingExperiment: Type.Optional(Type.Literal('august-2022')),
          programType: Type.Optional(Type.Union([Type.Literal('startup'), Type.Literal('agency')])),
          purchaseOrder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          status: Type.Optional(
            Type.Union([
              Type.Literal('active'),
              Type.Literal('canceled'),
              Type.Literal('trialing'),
              Type.Literal('overdue'),
              Type.Literal('expired'),
            ]),
          ),
          subscriptions: Type.Optional(
            Type.Union([
              Type.Array(
                Type.Object({
                  discount: Type.Union([
                    Type.Object({
                      coupon: Type.Object({
                        amountOff: Type.Union([Type.Number(), Type.Null()]),
                        duration: Type.Union([
                          Type.Literal('forever'),
                          Type.Literal('repeating'),
                          Type.Literal('once'),
                        ]),
                        durationInMonths: Type.Union([Type.Number(), Type.Null()]),
                        id: Type.String(),
                        name: Type.Union([Type.String(), Type.Null()]),
                        percentageOff: Type.Union([Type.Number(), Type.Null()]),
                      }),
                      id: Type.String(),
                    }),
                    Type.Null(),
                  ]),
                  frequency: Type.Object({
                    interval: Type.Union([
                      Type.Literal('month'),
                      Type.Literal('day'),
                      Type.Literal('week'),
                      Type.Literal('year'),
                    ]),
                    intervalCount: Type.Number(),
                  }),
                  id: Type.String(),
                  items: Type.Array(
                    Type.Object({
                      amount: Type.Number(),
                      id: Type.String(),
                      priceId: Type.String(),
                      productId: Type.String(),
                      quantity: Type.Number(),
                    }),
                  ),
                  period: Type.Object({ end: Type.Number(), start: Type.Number() }),
                  trial: Type.Union([
                    Type.Object({ end: Type.Number(), start: Type.Number() }),
                    Type.Null(),
                  ]),
                }),
              ),
              Type.Null(),
            ]),
          ),
          tax: Type.Optional(
            Type.Union([Type.Object({ id: Type.String(), type: Type.String() }), Type.Null()]),
          ),
          trial: Type.Optional(
            Type.Union([Type.Object({ end: Type.Number(), start: Type.Number() }), Type.Null()]),
          ),
        },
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
    hasTrialAvailable: Type.Boolean({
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
      Type.Union([Type.Literal('github'), Type.Literal('gitlab'), Type.Literal('bitbucket')]),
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
        { enabled: Type.Optional(Type.Boolean()) },
        { description: 'remote caching settings' },
      ),
    ),
    resourceConfig: Type.Object(
      {
        awsAccountIds: Type.Optional(Type.Array(Type.String())),
        awsAccountType: Type.Optional(Type.String()),
        cfZoneName: Type.Optional(Type.String()),
        concurrentBuilds: Type.Optional(Type.Number()),
        edgeConfigSize: Type.Optional(
          Type.Number({
            description:
              'To overwrite the maximum size of an Edge Config per account. Size is in kilobytes, eg 64 leads to 64kB or 64_000 bytes worth of storage',
          }),
        ),
        edgeConfigs: Type.Optional(
          Type.Number({
            description: 'To overwrite the number of Edge Configs an account can create.',
          }),
        ),
        nodeType: Type.Optional(Type.String()),
      },
      {
        description:
          'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
      },
    ),
    softBlock: Type.Union([
      Type.Object(
        {
          blockedAt: Type.Number(),
          reason: Type.Union([
            Type.Literal('FAIR_USE_LIMITS_EXCEEDED'),
            Type.Literal('ENTERPRISE_TRIAL_ENDED'),
            Type.Literal('BLOCKED_FOR_PLATFORM_ABUSE'),
            Type.Literal('UNPAID_INVOICE'),
            Type.Literal('SUBSCRIPTION_EXPIRED'),
            Type.Literal('SUBSCRIPTION_CANCELED'),
          ]),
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
    email: Type.String({
      description: 'Email address associated with the User account.',
      examples: ['me@example.com'],
    }),
    id: Type.String({
      description: "The User's unique identifier.",
      examples: ['AEIIDYVk59zbFF2Sxfyxxmua'],
    }),
    limited: Type.Boolean({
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

export const EdgeConfigItemValueSchema = Type.Cyclic(
  {
    EdgeConfigItemValueSchema: Type.Union([
      Type.Union([
        Type.String(),
        Type.Number(),
        Type.Boolean(),
        Type.Object({}),
        Type.Array(Type.Ref('EdgeConfigItemValueSchema')),
      ]),
      Type.Null(),
    ]),
  },
  'EdgeConfigItemValueSchema',
  { ref: 'EdgeConfigItemValue' },
)

export type EdgeConfigItemValue = Static<typeof EdgeConfigItemValueSchema>

export const EdgeConfigItemSchema = Type.Object(
  {
    createdAt: Type.Number(),
    edgeConfigId: Type.String(),
    key: Type.String(),
    updatedAt: Type.Number(),
    value: EdgeConfigItemValueSchema,
  },
  { ref: 'EdgeConfigItem', description: 'The EdgeConfig.' },
)

export type EdgeConfigItem = Static<typeof EdgeConfigItemSchema>

export const EdgeConfigTokenSchema = Type.Object(
  {
    createdAt: Type.Number(),
    edgeConfigId: Type.String(),
    id: Type.String({
      description: 'This is not the token itself, but rather an id to identify the token by',
    }),
    label: Type.String(),
    token: Type.String(),
  },
  { ref: 'EdgeConfigToken', description: 'The EdgeConfig.' },
)

export type EdgeConfigToken = Static<typeof EdgeConfigTokenSchema>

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
        symlink: Type.Optional(
          Type.String({ description: 'Not currently used. See `file-list-to-tree.ts`.' }),
        ),
        type: Type.Union(
          [
            Type.Literal('directory'),
            Type.Literal('file'),
            Type.Literal('symlink'),
            Type.Literal('lambda'),
            Type.Literal('middleware'),
            Type.Literal('invalid'),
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

export const TeamSchema = Type.Object({}, { ref: 'Team', description: 'Data representing a Team.' })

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
    created: Type.String({ description: 'Will remain undocumented. Remove in v3 API.' }),
    createdAt: Type.Number({
      description: 'UNIX timestamp (in milliseconds) when the Team was created.',
      examples: [1630748523395],
    }),
    id: Type.String({
      description: "The Team's unique identifier.",
      examples: ['team_nllPyCtREAqxxdyFKbbMDlxd'],
    }),
    limited: Type.Boolean({
      description:
        "Property indicating that this Team data contains only limited information, due to the authentication token missing privileges to read the full Team data. Re-login with the Team's configured SAML Single Sign-On provider in order to upgrade the authentication token with the necessary privileges.",
    }),
    membership: Type.Union([
      Type.Object(
        {
          accessRequestedAt: Type.Optional(Type.Number()),
          confirmed: Type.Boolean(),
          confirmedAt: Type.Number(),
          created: Type.Number(),
          createdAt: Type.Number(),
          joinedFrom: Type.Optional(
            Type.Object({
              commitId: Type.Optional(Type.String()),
              dsyncConnectedAt: Type.Optional(Type.Number()),
              dsyncUserId: Type.Optional(Type.String()),
              gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
              gitUserLogin: Type.Optional(Type.String()),
              idpUserId: Type.Optional(Type.String()),
              origin: Type.Union([
                Type.Literal('import'),
                Type.Literal('saml'),
                Type.Literal('mail'),
                Type.Literal('link'),
                Type.Literal('teams'),
                Type.Literal('github'),
                Type.Literal('gitlab'),
                Type.Literal('bitbucket'),
                Type.Literal('dsync'),
                Type.Literal('feedback'),
              ]),
              repoId: Type.Optional(Type.String()),
              repoPath: Type.Optional(Type.String()),
              ssoConnectedAt: Type.Optional(Type.Number()),
              ssoUserId: Type.Optional(Type.String()),
            }),
          ),
          role: Type.Union([
            Type.Literal('MEMBER'),
            Type.Literal('OWNER'),
            Type.Literal('VIEWER'),
            Type.Literal('DEVELOPER'),
            Type.Literal('BILLING'),
          ]),
          teamId: Type.Optional(Type.String()),
          uid: Type.String(),
        },
        { description: 'The membership of the authenticated User in relation to the Team.' },
      ),
      Type.Object(
        {
          accessRequestedAt: Type.Number(),
          confirmed: Type.Boolean(),
          confirmedAt: Type.Optional(Type.Number()),
          created: Type.Number(),
          createdAt: Type.Number(),
          joinedFrom: Type.Optional(
            Type.Object({
              commitId: Type.Optional(Type.String()),
              dsyncConnectedAt: Type.Optional(Type.Number()),
              dsyncUserId: Type.Optional(Type.String()),
              gitUserId: Type.Optional(Type.Union([Type.String(), Type.Number()])),
              gitUserLogin: Type.Optional(Type.String()),
              idpUserId: Type.Optional(Type.String()),
              origin: Type.Union([
                Type.Literal('import'),
                Type.Literal('saml'),
                Type.Literal('mail'),
                Type.Literal('link'),
                Type.Literal('teams'),
                Type.Literal('github'),
                Type.Literal('gitlab'),
                Type.Literal('bitbucket'),
                Type.Literal('dsync'),
                Type.Literal('feedback'),
              ]),
              repoId: Type.Optional(Type.String()),
              repoPath: Type.Optional(Type.String()),
              ssoConnectedAt: Type.Optional(Type.Number()),
              ssoUserId: Type.Optional(Type.String()),
            }),
          ),
          role: Type.Union([
            Type.Literal('MEMBER'),
            Type.Literal('OWNER'),
            Type.Literal('VIEWER'),
            Type.Literal('DEVELOPER'),
            Type.Literal('BILLING'),
          ]),
          teamId: Type.Optional(Type.String()),
          uid: Type.String(),
        },
        { description: 'The membership of the authenticated User in relation to the Team.' },
      ),
    ]),
    name: Type.Union([
      Type.String({
        description: 'Name associated with the Team account, or `null` if none has been provided.',
        examples: ['My Team'],
      }),
      Type.Null(),
    ]),
    saml: Type.Optional(
      Type.Object(
        {
          connection: Type.Optional(
            Type.Object(
              {
                createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                creator: Type.String(),
                domain: Type.String(),
                id: Type.String(),
                name: Type.String(),
                recordType: Type.Union([
                  Type.Literal('A'),
                  Type.Literal('AAAA'),
                  Type.Literal('ALIAS'),
                  Type.Literal('CAA'),
                  Type.Literal('CNAME'),
                  Type.Literal('MX'),
                  Type.Literal('SRV'),
                  Type.Literal('TXT'),
                  Type.Literal('NS'),
                ]),
                ttl: Type.Optional(Type.Number()),
                type: Type.Union([Type.Literal('record'), Type.Literal('record-sys')]),
                value: Type.String(),
              },
              { description: 'From T, pick a set of properties whose keys are in the union K' },
            ),
          ),
          directory: Type.Optional(
            Type.Object(
              {
                createdAt: Type.Optional(Type.Union([Type.Number(), Type.Null()])),
                creator: Type.String(),
                domain: Type.String(),
                id: Type.String(),
                name: Type.String(),
                recordType: Type.Union([
                  Type.Literal('A'),
                  Type.Literal('AAAA'),
                  Type.Literal('ALIAS'),
                  Type.Literal('CAA'),
                  Type.Literal('CNAME'),
                  Type.Literal('MX'),
                  Type.Literal('SRV'),
                  Type.Literal('TXT'),
                  Type.Literal('NS'),
                ]),
                ttl: Type.Optional(Type.Number()),
                type: Type.Union([Type.Literal('record'), Type.Literal('record-sys')]),
                value: Type.String(),
              },
              { description: 'From T, pick a set of properties whose keys are in the union K' },
            ),
          ),
          enforced: Type.Boolean({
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

export const UserEventSchema = Type.Object(
  {
    createdAt: Type.Number({
      description: 'Timestamp (in milliseconds) of when the event was generated.',
      examples: [1632859321020],
    }),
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
              Type.Literal('target'),
              Type.Literal('author'),
              Type.Literal('bitbucket_login'),
              Type.Literal('bold'),
              Type.Literal('deployment_host'),
              Type.Literal('dns_record'),
              Type.Literal('git_link'),
              Type.Literal('github_login'),
              Type.Literal('gitlab_login'),
              Type.Literal('hook_name'),
              Type.Literal('integration'),
              Type.Literal('edge-config'),
              Type.Literal('link'),
              Type.Literal('project_name'),
              Type.Literal('scaling_rules'),
              Type.Literal('env_var_name'),
              Type.Literal('system'),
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
    text: Type.String({
      description: 'The human-readable text of the Event.',
      examples: ['You logged in via GitHub'],
    }),
    user: Type.Optional(
      Type.Object(
        {
          avatar: Type.String(),
          email: Type.String(),
          slug: Type.Optional(Type.String()),
          uid: Type.String(),
          username: Type.String(),
        },
        { description: 'Metadata for the User who generated the event.' },
      ),
    ),
    userId: Type.String({
      description: 'The unique identifier of the User who generated the event.',
      examples: ['zTuNVUXEAvvnNN3IaqinkyMw'],
    }),
  },
  { ref: 'UserEvent', description: 'Array of events generated by the User.' },
)

export type UserEvent = Static<typeof UserEventSchema>

export const BearerTokenSecurityScheme = {
  description: 'Default authentication mechanism',
  scheme: 'bearer',
  type: 'http',
}
export const Oauth2SecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://api.vercel.com/oauth/authorize',
      scopes: {},
      tokenUrl: 'https://api.vercel.com/oauth/access_token',
    },
  },
  type: 'oauth2',
}
