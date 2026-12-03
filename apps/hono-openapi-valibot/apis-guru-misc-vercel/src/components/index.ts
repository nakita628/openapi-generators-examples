import * as v from 'valibot'

export const ACLActionSchema = v.pipe(
  v.pipe(
    v.picklist(['create', 'delete', 'read', 'update', 'list', 'count']),
    v.description(
      'Enum containing the actions that can be performed against a resource. Group operations are included.',
    ),
  ),
  v.metadata({ ref: 'ACLAction' }),
)

export type ACLAction = v.InferOutput<typeof ACLActionSchema>

export const AuthTokenSchema = v.pipe(
  v.pipe(
    v.object({
      activeAt: v.pipe(
        v.number(),
        v.description('Timestamp (in milliseconds) of when the token was most recently used.'),
        v.metadata({ examples: [1632816536002] }),
      ),
      createdAt: v.pipe(
        v.number(),
        v.description('Timestamp (in milliseconds) of when the token was created.'),
        v.metadata({ examples: [1632816536002] }),
      ),
      expiresAt: v.optional(
        v.pipe(
          v.number(),
          v.description('Timestamp (in milliseconds) of when the token expires.'),
          v.metadata({ examples: [1632816536002] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the token.'),
        v.metadata({
          examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
        }),
      ),
      name: v.pipe(v.string(), v.description('The human-readable name of the token.')),
      origin: v.optional(
        v.pipe(
          v.string(),
          v.description('The origin of how the token was created.'),
          v.metadata({ examples: ['github'] }),
        ),
      ),
      scopes: v.optional(
        v.pipe(
          v.array(
            v.union([
              v.pipe(
                v.object({
                  createdAt: v.number(),
                  expiresAt: v.optional(v.number()),
                  origin: v.picklist(['saml', 'github', 'gitlab', 'bitbucket', 'email', 'manual']),
                  type: v.literal('user'),
                }),
                v.description('The access scopes granted to the token.'),
              ),
              v.pipe(
                v.object({
                  createdAt: v.number(),
                  expiresAt: v.optional(v.number()),
                  origin: v.picklist(['saml', 'github', 'gitlab', 'bitbucket', 'email', 'manual']),
                  teamId: v.string(),
                  type: v.literal('team'),
                }),
                v.description('The access scopes granted to the token.'),
              ),
            ]),
          ),
          v.description('The access scopes granted to the token.'),
        ),
      ),
      type: v.pipe(
        v.string(),
        v.description('The type of the token.'),
        v.metadata({ examples: ['oauth2-token'] }),
      ),
    }),
    v.description('Authentication token metadata.'),
  ),
  v.metadata({ ref: 'AuthToken' }),
)

export type AuthToken = v.InferOutput<typeof AuthTokenSchema>

export const AuthUserSchema = v.pipe(
  v.pipe(
    v.object({
      activeDashboardViews: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({ scopeId: v.string(), viewPreference: v.picklist(['cards', 'list']) }),
              v.description('set of dashboard view preferences (cards or list) per scopeId'),
            ),
          ),
          v.description('set of dashboard view preferences (cards or list) per scopeId'),
        ),
      ),
      avatar: v.pipe(
        v.nullable(v.string()),
        v.description(
          'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
        ),
        v.metadata({ examples: ['22cb30c85ff45ac4c72de8981500006b28114aa1'] }),
      ),
      billing: v.pipe(
        v.nullable(
          v.object({
            addons: v.optional(
              v.nullable(v.array(v.picklist(['custom-deployment-suffix', 'live-support']))),
            ),
            address: v.optional(
              v.nullable(
                v.object({
                  city: v.optional(v.string()),
                  country: v.optional(v.string()),
                  line1: v.string(),
                  line2: v.optional(v.string()),
                  postalCode: v.optional(v.string()),
                  state: v.optional(v.string()),
                }),
              ),
            ),
            cancelation: v.optional(v.nullable(v.number())),
            contract: v.optional(v.nullable(v.object({ end: v.number(), start: v.number() }))),
            controls: v.optional(
              v.nullable(
                v.partial(
                  v.object({
                    analyticsSampleRateInPercent: v.nullable(v.number()),
                    analyticsSpendLimitInDollars: v.nullable(v.number()),
                  }),
                ),
              ),
            ),
            currency: v.optional(v.picklist(['usd', 'eur'])),
            email: v.optional(v.nullable(v.string())),
            invoiceItems: v.optional(
              v.nullable(
                v.partial(
                  v.object({
                    analytics: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    analyticsUsage: v.object({
                      batch: v.number(),
                      disabledAt: v.optional(v.nullable(v.number())),
                      hidden: v.boolean(),
                      name: v.optional(v.string()),
                      price: v.number(),
                      threshold: v.number(),
                    }),
                    artifacts: v.object({
                      batch: v.number(),
                      disabledAt: v.optional(v.nullable(v.number())),
                      hidden: v.boolean(),
                      name: v.optional(v.string()),
                      price: v.number(),
                      threshold: v.number(),
                    }),
                    bandwidth: v.object({
                      batch: v.number(),
                      disabledAt: v.optional(v.nullable(v.number())),
                      hidden: v.boolean(),
                      name: v.optional(v.string()),
                      price: v.number(),
                      threshold: v.number(),
                    }),
                    builds: v.object({
                      batch: v.number(),
                      disabledAt: v.optional(v.nullable(v.number())),
                      hidden: v.boolean(),
                      name: v.optional(v.string()),
                      price: v.number(),
                      threshold: v.number(),
                    }),
                    concurrentBuilds: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    customCerts: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    edgeFunctionExecutionUnits: v.object({
                      batch: v.number(),
                      disabledAt: v.optional(v.nullable(v.number())),
                      hidden: v.boolean(),
                      name: v.optional(v.string()),
                      price: v.number(),
                      threshold: v.number(),
                    }),
                    edgeMiddlewareInvocations: v.object({
                      batch: v.number(),
                      disabledAt: v.optional(v.nullable(v.number())),
                      hidden: v.boolean(),
                      name: v.optional(v.string()),
                      price: v.number(),
                      threshold: v.number(),
                    }),
                    enterprise: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    monitoring: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    monitoringMetric: v.object({
                      batch: v.number(),
                      disabledAt: v.optional(v.nullable(v.number())),
                      hidden: v.boolean(),
                      name: v.optional(v.string()),
                      price: v.number(),
                      threshold: v.number(),
                    }),
                    passwordProtection: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    previewDeploymentSuffix: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    pro: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    saml: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    serverlessFunctionExecution: v.object({
                      batch: v.number(),
                      disabledAt: v.optional(v.nullable(v.number())),
                      hidden: v.boolean(),
                      name: v.optional(v.string()),
                      price: v.number(),
                      threshold: v.number(),
                    }),
                    sourceImages: v.object({
                      batch: v.number(),
                      disabledAt: v.optional(v.nullable(v.number())),
                      hidden: v.boolean(),
                      name: v.optional(v.string()),
                      price: v.number(),
                      threshold: v.number(),
                    }),
                    ssoProtection: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    teamSeats: v.pipe(
                      v.object({
                        createdAt: v.optional(v.number()),
                        disabledAt: v.optional(v.nullable(v.number())),
                        frequency: v.optional(
                          v.object({
                            interval: v.literal('month'),
                            intervalCount: v.union([
                              v.literal(1),
                              v.literal(3),
                              v.literal(2),
                              v.literal(6),
                              v.literal(12),
                            ]),
                          }),
                        ),
                        hidden: v.boolean(),
                        maxQuantity: v.optional(v.number()),
                        name: v.optional(v.string()),
                        price: v.number(),
                        quantity: v.number(),
                      }),
                      v.description(
                        'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
                      ),
                    ),
                    webAnalyticsDataPoint: v.object({
                      batch: v.number(),
                      disabledAt: v.optional(v.nullable(v.number())),
                      hidden: v.boolean(),
                      name: v.optional(v.string()),
                      price: v.number(),
                      threshold: v.number(),
                    }),
                  }),
                ),
              ),
            ),
            invoiceSettings: v.optional(v.partial(v.object({ footer: v.string() }))),
            language: v.optional(v.nullable(v.string())),
            name: v.optional(v.nullable(v.string())),
            overdue: v.optional(v.nullable(v.boolean())),
            period: v.nullable(v.object({ end: v.number(), start: v.number() })),
            plan: v.picklist(['hobby', 'enterprise', 'pro']),
            platform: v.optional(v.picklist(['stripe', 'stripeTestMode'])),
            pricingExperiment: v.optional(v.literal('august-2022')),
            programType: v.optional(v.picklist(['startup', 'agency'])),
            purchaseOrder: v.optional(v.nullable(v.string())),
            status: v.optional(
              v.picklist(['active', 'canceled', 'trialing', 'overdue', 'expired']),
            ),
            subscriptions: v.optional(
              v.nullable(
                v.array(
                  v.object({
                    discount: v.nullable(
                      v.object({
                        coupon: v.object({
                          amountOff: v.nullable(v.number()),
                          duration: v.picklist(['forever', 'repeating', 'once']),
                          durationInMonths: v.nullable(v.number()),
                          id: v.string(),
                          name: v.nullable(v.string()),
                          percentageOff: v.nullable(v.number()),
                        }),
                        id: v.string(),
                      }),
                    ),
                    frequency: v.object({
                      interval: v.picklist(['month', 'day', 'week', 'year']),
                      intervalCount: v.number(),
                    }),
                    id: v.string(),
                    items: v.array(
                      v.object({
                        amount: v.number(),
                        id: v.string(),
                        priceId: v.string(),
                        productId: v.string(),
                        quantity: v.number(),
                      }),
                    ),
                    period: v.object({ end: v.number(), start: v.number() }),
                    trial: v.nullable(v.object({ end: v.number(), start: v.number() })),
                  }),
                ),
              ),
            ),
            tax: v.optional(v.nullable(v.object({ id: v.string(), type: v.string() }))),
            trial: v.optional(v.nullable(v.object({ end: v.number(), start: v.number() }))),
          }),
        ),
        v.description('An object containing billing infomation associated with the User account.'),
      ),
      createdAt: v.pipe(
        v.number(),
        v.description('UNIX timestamp (in milliseconds) when the User account was created.'),
        v.metadata({ examples: [1630748523395] }),
      ),
      dismissedToasts: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.object({
                dismissals: v.array(v.object({ createdAt: v.number(), scopeId: v.string() })),
                name: v.string(),
              }),
              v.description('A record of when, under a certain scopeId, a toast was dismissed'),
            ),
          ),
          v.description('A record of when, under a certain scopeId, a toast was dismissed'),
        ),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email address associated with the User account.'),
        v.metadata({ examples: ['me@example.com'] }),
      ),
      hasTrialAvailable: v.pipe(
        v.boolean(),
        v.description('Whether the user has a trial available for a paid plan subscription.'),
      ),
      id: v.pipe(
        v.string(),
        v.description("The User's unique identifier."),
        v.metadata({ examples: ['AEIIDYVk59zbFF2Sxfyxxmua'] }),
      ),
      importFlowGitNamespace: v.optional(v.nullable(v.union([v.string(), v.number()]))),
      importFlowGitNamespaceId: v.optional(v.nullable(v.union([v.string(), v.number()]))),
      importFlowGitProvider: v.optional(v.picklist(['github', 'gitlab', 'bitbucket'])),
      name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Name associated with the User account, or `null` if none has been provided.',
        ),
        v.metadata({ examples: ['John Doe'] }),
      ),
      preferredScopesAndGitNamespaces: v.optional(
        v.array(
          v.object({
            gitNamespaceId: v.nullable(v.union([v.string(), v.number()])),
            scopeId: v.string(),
          }),
        ),
      ),
      remoteCaching: v.optional(
        v.pipe(
          v.partial(v.object({ enabled: v.boolean() })),
          v.description('remote caching settings'),
        ),
      ),
      resourceConfig: v.pipe(
        v.partial(
          v.object({
            awsAccountIds: v.array(v.string()),
            awsAccountType: v.string(),
            cfZoneName: v.string(),
            concurrentBuilds: v.number(),
            edgeConfigSize: v.pipe(
              v.number(),
              v.description(
                'To overwrite the maximum size of an Edge Config per account. Size is in kilobytes, eg 64 leads to 64kB or 64_000 bytes worth of storage',
              ),
            ),
            edgeConfigs: v.pipe(
              v.number(),
              v.description('To overwrite the number of Edge Configs an account can create.'),
            ),
            nodeType: v.string(),
          }),
        ),
        v.description(
          'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
        ),
      ),
      softBlock: v.pipe(
        v.nullable(
          v.object({
            blockedAt: v.number(),
            reason: v.picklist([
              'FAIR_USE_LIMITS_EXCEEDED',
              'ENTERPRISE_TRIAL_ENDED',
              'BLOCKED_FOR_PLATFORM_ABUSE',
              'UNPAID_INVOICE',
              'SUBSCRIPTION_EXPIRED',
              'SUBSCRIPTION_CANCELED',
            ]),
          }),
        ),
        v.description(
          'When the User account has been "soft blocked", this property will contain the date when the restriction was enacted, and the identifier for why.',
        ),
      ),
      stagingPrefix: v.pipe(
        v.string(),
        v.description(
          'Prefix that will be used in the URL of "Preview" deployments created by the User account.',
        ),
      ),
      username: v.pipe(
        v.string(),
        v.description('Unique username associated with the User account.'),
        v.metadata({ examples: ['jdoe'] }),
      ),
    }),
    v.description('Data for the currently authenticated User.'),
  ),
  v.metadata({ ref: 'AuthUser' }),
)

export type AuthUser = v.InferOutput<typeof AuthUserSchema>

export const AuthUserLimitedSchema = v.pipe(
  v.pipe(
    v.object({
      avatar: v.pipe(
        v.nullable(v.string()),
        v.description(
          'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
        ),
        v.metadata({ examples: ['22cb30c85ff45ac4c72de8981500006b28114aa1'] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('Email address associated with the User account.'),
        v.metadata({ examples: ['me@example.com'] }),
      ),
      id: v.pipe(
        v.string(),
        v.description("The User's unique identifier."),
        v.metadata({ examples: ['AEIIDYVk59zbFF2Sxfyxxmua'] }),
      ),
      limited: v.pipe(
        v.boolean(),
        v.description(
          'Property indicating that this User data contains only limited information, due to the authentication token missing privileges to read the full User data. Re-login with email, GitHub, GitLab or Bitbucket in order to upgrade the authentication token with the necessary privileges.',
        ),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Name associated with the User account, or `null` if none has been provided.',
        ),
        v.metadata({ examples: ['John Doe'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('Unique username associated with the User account.'),
        v.metadata({ examples: ['jdoe'] }),
      ),
    }),
    v.description(
      'A limited form of data for the currently authenticated User, due to the authentication token missing privileges to read the full User data.',
    ),
  ),
  v.metadata({ ref: 'AuthUserLimited' }),
)

export type AuthUserLimited = v.InferOutput<typeof AuthUserLimitedSchema>

type EdgeConfigItemValueType =
  | string
  | number
  | boolean
  | { [key: string]: unknown }
  | EdgeConfigItemValueType[]

export const EdgeConfigItemValueSchema: v.GenericSchema<EdgeConfigItemValueType> = v.pipe(
  v.nullable(
    v.union([
      v.string(),
      v.number(),
      v.boolean(),
      v.object({}),
      v.array(v.lazy(() => EdgeConfigItemValueSchema)),
    ]),
  ),
  v.metadata({ ref: 'EdgeConfigItemValue' }),
)

export type EdgeConfigItemValue = v.InferOutput<typeof EdgeConfigItemValueSchema>

export const EdgeConfigItemSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.number(),
      edgeConfigId: v.string(),
      key: v.string(),
      updatedAt: v.number(),
      value: EdgeConfigItemValueSchema,
    }),
    v.description('The EdgeConfig.'),
  ),
  v.metadata({ ref: 'EdgeConfigItem' }),
)

export type EdgeConfigItem = v.InferOutput<typeof EdgeConfigItemSchema>

export const EdgeConfigTokenSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.number(),
      edgeConfigId: v.string(),
      id: v.pipe(
        v.string(),
        v.description('This is not the token itself, but rather an id to identify the token by'),
      ),
      label: v.string(),
      token: v.string(),
    }),
    v.description('The EdgeConfig.'),
  ),
  v.metadata({ ref: 'EdgeConfigToken' }),
)

export type EdgeConfigToken = v.InferOutput<typeof EdgeConfigTokenSchema>

type FileTreeType = {
  children?: FileTreeType[] | undefined
  contentType?: string | undefined
  mode: number
  name: string
  symlink?: string | undefined
  type: 'directory' | 'file' | 'symlink' | 'lambda' | 'middleware' | 'invalid'
  uid?: string | undefined
}

export const FileTreeSchema: v.GenericSchema<FileTreeType> = v.pipe(
  v.pipe(
    v.object({
      children: v.optional(
        v.pipe(
          v.array(v.lazy(() => FileTreeSchema)),
          v.description(
            'The list of children files of the directory (only valid for the `directory` type)',
          ),
        ),
      ),
      contentType: v.optional(
        v.pipe(
          v.string(),
          v.description('The content-type of the file (only valid for the `file` type)'),
          v.metadata({ examples: ['application/json'] }),
        ),
      ),
      mode: v.pipe(
        v.number(),
        v.description('The file "mode" indicating file type and permissions.'),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the file tree entry'),
        v.metadata({ examples: ['my-file.json'] }),
      ),
      symlink: v.optional(
        v.pipe(v.string(), v.description('Not currently used. See `file-list-to-tree.ts`.')),
      ),
      type: v.pipe(
        v.picklist(['directory', 'file', 'symlink', 'lambda', 'middleware', 'invalid']),
        v.description('String indicating the type of file tree entry.'),
        v.metadata({ examples: ['file'] }),
      ),
      uid: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier of the file (only valid for the `file` type)'),
          v.metadata({ examples: ['2d4aad419917f15b1146e9e03ddc9bb31747e4d0'] }),
        ),
      ),
    }),
    v.description('A deployment file tree entry'),
  ),
  v.metadata({ ref: 'FileTree' }),
)

export type FileTree = v.InferOutput<typeof FileTreeSchema>

export const PaginationSchema = v.pipe(
  v.pipe(
    v.object({
      count: v.pipe(
        v.number(),
        v.description('Amount of items in the current page.'),
        v.metadata({ examples: [20] }),
      ),
      next: v.pipe(
        v.nullable(v.number()),
        v.description('Timestamp that must be used to request the next page.'),
        v.metadata({ examples: [1540095775951] }),
      ),
      prev: v.pipe(
        v.nullable(v.number()),
        v.description('Timestamp that must be used to request the previous page.'),
        v.metadata({ examples: [1540095775951] }),
      ),
    }),
    v.description(
      'This object contains information related to the pagination of the current request, including the necessary parameters to get the next or previous page of data.',
    ),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const TeamSchema = v.pipe(
  v.pipe(v.object({}), v.description('Data representing a Team.')),
  v.metadata({ ref: 'Team' }),
)

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamLimitedSchema = v.pipe(
  v.pipe(
    v.object({
      avatar: v.pipe(
        v.nullable(v.string()),
        v.description('The ID of the file used as avatar for this Team.'),
        v.metadata({ examples: ['6eb07268bcfadd309905ffb1579354084c24655c'] }),
      ),
      created: v.pipe(v.string(), v.description('Will remain undocumented. Remove in v3 API.')),
      createdAt: v.pipe(
        v.number(),
        v.description('UNIX timestamp (in milliseconds) when the Team was created.'),
        v.metadata({ examples: [1630748523395] }),
      ),
      id: v.pipe(
        v.string(),
        v.description("The Team's unique identifier."),
        v.metadata({ examples: ['team_nllPyCtREAqxxdyFKbbMDlxd'] }),
      ),
      limited: v.pipe(
        v.boolean(),
        v.description(
          "Property indicating that this Team data contains only limited information, due to the authentication token missing privileges to read the full Team data. Re-login with the Team's configured SAML Single Sign-On provider in order to upgrade the authentication token with the necessary privileges.",
        ),
      ),
      membership: v.union([
        v.pipe(
          v.object({
            accessRequestedAt: v.optional(v.number()),
            confirmed: v.boolean(),
            confirmedAt: v.number(),
            created: v.number(),
            createdAt: v.number(),
            joinedFrom: v.optional(
              v.object({
                commitId: v.optional(v.string()),
                dsyncConnectedAt: v.optional(v.number()),
                dsyncUserId: v.optional(v.string()),
                gitUserId: v.optional(v.union([v.string(), v.number()])),
                gitUserLogin: v.optional(v.string()),
                idpUserId: v.optional(v.string()),
                origin: v.picklist([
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
                ]),
                repoId: v.optional(v.string()),
                repoPath: v.optional(v.string()),
                ssoConnectedAt: v.optional(v.number()),
                ssoUserId: v.optional(v.string()),
              }),
            ),
            role: v.picklist(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
            teamId: v.optional(v.string()),
            uid: v.string(),
          }),
          v.description('The membership of the authenticated User in relation to the Team.'),
        ),
        v.pipe(
          v.object({
            accessRequestedAt: v.number(),
            confirmed: v.boolean(),
            confirmedAt: v.optional(v.number()),
            created: v.number(),
            createdAt: v.number(),
            joinedFrom: v.optional(
              v.object({
                commitId: v.optional(v.string()),
                dsyncConnectedAt: v.optional(v.number()),
                dsyncUserId: v.optional(v.string()),
                gitUserId: v.optional(v.union([v.string(), v.number()])),
                gitUserLogin: v.optional(v.string()),
                idpUserId: v.optional(v.string()),
                origin: v.picklist([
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
                ]),
                repoId: v.optional(v.string()),
                repoPath: v.optional(v.string()),
                ssoConnectedAt: v.optional(v.number()),
                ssoUserId: v.optional(v.string()),
              }),
            ),
            role: v.picklist(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
            teamId: v.optional(v.string()),
            uid: v.string(),
          }),
          v.description('The membership of the authenticated User in relation to the Team.'),
        ),
      ]),
      name: v.pipe(
        v.nullable(v.string()),
        v.description(
          'Name associated with the Team account, or `null` if none has been provided.',
        ),
        v.metadata({ examples: ['My Team'] }),
      ),
      saml: v.optional(
        v.pipe(
          v.object({
            connection: v.optional(
              v.pipe(
                v.object({
                  createdAt: v.optional(v.nullable(v.number())),
                  creator: v.string(),
                  domain: v.string(),
                  id: v.string(),
                  name: v.string(),
                  recordType: v.picklist([
                    'A',
                    'AAAA',
                    'ALIAS',
                    'CAA',
                    'CNAME',
                    'MX',
                    'SRV',
                    'TXT',
                    'NS',
                  ]),
                  ttl: v.optional(v.number()),
                  type: v.picklist(['record', 'record-sys']),
                  value: v.string(),
                }),
                v.description('From T, pick a set of properties whose keys are in the union K'),
              ),
            ),
            directory: v.optional(
              v.pipe(
                v.object({
                  createdAt: v.optional(v.nullable(v.number())),
                  creator: v.string(),
                  domain: v.string(),
                  id: v.string(),
                  name: v.string(),
                  recordType: v.picklist([
                    'A',
                    'AAAA',
                    'ALIAS',
                    'CAA',
                    'CNAME',
                    'MX',
                    'SRV',
                    'TXT',
                    'NS',
                  ]),
                  ttl: v.optional(v.number()),
                  type: v.picklist(['record', 'record-sys']),
                  value: v.string(),
                }),
                v.description('From T, pick a set of properties whose keys are in the union K'),
              ),
            ),
            enforced: v.pipe(
              v.boolean(),
              v.description(
                "When `true`, interactions with the Team **must** be done with an authentication token that has been authenticated with the Team's SAML Single Sign-On provider.",
              ),
            ),
          }),
          v.description(
            'When "Single Sign-On (SAML)" is configured, this object contains information that allows the client-side to identify whether or not this Team has SAML enforced.',
          ),
        ),
      ),
      slug: v.pipe(
        v.string(),
        v.description("The Team's slug, which is unique across the Vercel platform."),
        v.metadata({ examples: ['my-team'] }),
      ),
    }),
    v.description(
      'A limited form of data representing a Team, due to the authentication token missing privileges to read the full Team data.',
    ),
  ),
  v.metadata({ ref: 'TeamLimited' }),
)

export type TeamLimited = v.InferOutput<typeof TeamLimitedSchema>

export const UserEventSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.number(),
        v.description('Timestamp (in milliseconds) of when the event was generated.'),
        v.metadata({ examples: [1632859321020] }),
      ),
      entities: v.pipe(
        v.array(
          v.pipe(
            v.object({
              end: v.pipe(
                v.number(),
                v.description(
                  'The index of where the entity ends within the `text` (non-inclusive).',
                ),
                v.metadata({ examples: [3] }),
              ),
              start: v.pipe(
                v.number(),
                v.description(
                  'The index of where the entity begins within the `text` (inclusive).',
                ),
                v.metadata({ examples: [0] }),
              ),
              type: v.pipe(
                v.picklist([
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
                ]),
                v.description('The type of entity.'),
                v.metadata({ examples: ['author'] }),
              ),
            }),
            v.description(
              'A list of "entities" within the event `text`. Useful for enhancing the displayed text with additional styling and links.',
            ),
          ),
        ),
        v.description(
          'A list of "entities" within the event `text`. Useful for enhancing the displayed text with additional styling and links.',
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the Event.'),
        v.metadata({ examples: ['uev_bfmMjiMnXfnPbT97dGdpJbCN'] }),
      ),
      text: v.pipe(
        v.string(),
        v.description('The human-readable text of the Event.'),
        v.metadata({ examples: ['You logged in via GitHub'] }),
      ),
      user: v.optional(
        v.pipe(
          v.object({
            avatar: v.string(),
            email: v.string(),
            slug: v.optional(v.string()),
            uid: v.string(),
            username: v.string(),
          }),
          v.description('Metadata for the User who generated the event.'),
        ),
      ),
      userId: v.pipe(
        v.string(),
        v.description('The unique identifier of the User who generated the event.'),
        v.metadata({ examples: ['zTuNVUXEAvvnNN3IaqinkyMw'] }),
      ),
    }),
    v.description('Array of events generated by the User.'),
  ),
  v.metadata({ ref: 'UserEvent' }),
)

export type UserEvent = v.InferOutput<typeof UserEventSchema>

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
