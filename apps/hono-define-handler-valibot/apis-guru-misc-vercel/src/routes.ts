import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ACLActionSchema = v.pipe(
  v.picklist(['create', 'delete', 'read', 'update', 'list', 'count']),
  v.description(
    'Enum containing the actions that can be performed against a resource. Group operations are included.',
  ),
)

export type ACLAction = v.InferOutput<typeof ACLActionSchema>

export const AuthTokenSchema = v.pipe(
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
)

export type AuthToken = v.InferOutput<typeof AuthTokenSchema>

export const AuthUserSchema = v.pipe(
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
          status: v.optional(v.picklist(['active', 'canceled', 'trialing', 'overdue', 'expired'])),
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
      v.description('Name associated with the User account, or `null` if none has been provided.'),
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
)

export type AuthUser = v.InferOutput<typeof AuthUserSchema>

export const AuthUserLimitedSchema = v.pipe(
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
      v.description('Name associated with the User account, or `null` if none has been provided.'),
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
)

export type AuthUserLimited = v.InferOutput<typeof AuthUserLimitedSchema>

type EdgeConfigItemValueType =
  | string
  | number
  | boolean
  | { [key: string]: unknown }
  | EdgeConfigItemValueType[]

export const EdgeConfigItemValueSchema: v.GenericSchema<EdgeConfigItemValueType> = v.nullable(
  v.union([
    v.string(),
    v.number(),
    v.boolean(),
    v.object({}),
    v.array(v.lazy(() => EdgeConfigItemValueSchema)),
  ]),
)

export type EdgeConfigItemValue = v.InferOutput<typeof EdgeConfigItemValueSchema>

export const EdgeConfigItemSchema = v.pipe(
  v.object({
    createdAt: v.number(),
    edgeConfigId: v.string(),
    key: v.string(),
    updatedAt: v.number(),
    value: EdgeConfigItemValueSchema,
  }),
  v.description('The EdgeConfig.'),
)

export type EdgeConfigItem = v.InferOutput<typeof EdgeConfigItemSchema>

export const EdgeConfigTokenSchema = v.pipe(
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
)

export type FileTree = v.InferOutput<typeof FileTreeSchema>

export const PaginationSchema = v.pipe(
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
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const TeamSchema = v.pipe(v.object({}), v.description('Data representing a Team.'))

export type Team = v.InferOutput<typeof TeamSchema>

export const TeamLimitedSchema = v.pipe(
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
      v.description('Name associated with the Team account, or `null` if none has been provided.'),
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
)

export type TeamLimited = v.InferOutput<typeof TeamLimitedSchema>

export const UserEventSchema = v.pipe(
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
              v.description('The index of where the entity begins within the `text` (inclusive).'),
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

export const getEdgeConfigHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.pipe(
    v.object({
      createdAt: v.optional(v.nullable(v.number())),
      creator: v.optional(v.string()),
      domain: v.optional(v.string()),
      id: v.optional(v.string()),
      itemCount: v.number(),
      name: v.optional(v.string()),
      recordType: v.optional(
        v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
      ),
      sizeInBytes: v.number(),
      ttl: v.optional(v.number()),
      type: v.optional(v.picklist(['record', 'record-sys'])),
      value: v.optional(v.string()),
    }),
    v.description('List of all edge configs.'),
  ),
})

export const postEdgeConfigHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.object({
    items: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.union([
            v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
            v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
          ]),
        ),
        v.check((input) => Object.keys(input).every((key) => new RegExp('^[\\\\w-]+$').test(key))),
      ),
    ),
    slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)),
  }),
  response: v.pipe(
    v.object({
      blocking: v.optional(v.boolean()),
      completedAt: v.optional(v.number()),
      conclusion: v.optional(
        v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
      ),
      createdAt: v.optional(v.number()),
      deploymentId: v.optional(v.string()),
      detailsUrl: v.optional(v.string()),
      externalId: v.optional(v.string()),
      id: v.optional(v.string()),
      integrationId: v.optional(v.string()),
      itemCount: v.number(),
      name: v.optional(v.string()),
      output: v.optional(
        v.partial(
          v.object({
            metrics: v.object({
              CLS: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              FCP: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              LCP: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              TBT: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              virtualExperienceScore: v.optional(
                v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
              ),
            }),
          }),
        ),
      ),
      path: v.optional(v.string()),
      rerequestable: v.optional(v.boolean()),
      sizeInBytes: v.number(),
      startedAt: v.optional(v.number()),
      status: v.optional(v.picklist(['registered', 'running', 'completed'])),
      updatedAt: v.optional(v.number()),
    }),
    v.description('An Edge Config'),
  ),
})

export const getEdgeConfigEdgeConfigIdHandler = defineHandler({
  param: v.object({ edgeConfigId: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.pipe(
    v.object({
      createdAt: v.optional(v.nullable(v.number())),
      creator: v.optional(v.string()),
      domain: v.optional(v.string()),
      id: v.optional(v.string()),
      itemCount: v.number(),
      name: v.optional(v.string()),
      recordType: v.optional(
        v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
      ),
      sizeInBytes: v.number(),
      ttl: v.optional(v.number()),
      type: v.optional(v.picklist(['record', 'record-sys'])),
      value: v.optional(v.string()),
    }),
    v.description('The EdgeConfig.'),
  ),
})

export const putEdgeConfigEdgeConfigIdHandler = defineHandler({
  param: v.object({ edgeConfigId: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.object({ slug: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(32)) }),
  response: v.pipe(
    v.object({
      blocking: v.optional(v.boolean()),
      completedAt: v.optional(v.number()),
      conclusion: v.optional(
        v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
      ),
      createdAt: v.optional(v.number()),
      deploymentId: v.optional(v.string()),
      detailsUrl: v.optional(v.string()),
      externalId: v.optional(v.string()),
      id: v.optional(v.string()),
      integrationId: v.optional(v.string()),
      itemCount: v.number(),
      name: v.optional(v.string()),
      output: v.optional(
        v.partial(
          v.object({
            metrics: v.object({
              CLS: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              FCP: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              LCP: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              TBT: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              virtualExperienceScore: v.optional(
                v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
              ),
            }),
          }),
        ),
      ),
      path: v.optional(v.string()),
      rerequestable: v.optional(v.boolean()),
      sizeInBytes: v.number(),
      startedAt: v.optional(v.number()),
      status: v.optional(v.picklist(['registered', 'running', 'completed'])),
      updatedAt: v.optional(v.number()),
    }),
    v.description('An Edge Config'),
  ),
})

export const deleteEdgeConfigEdgeConfigIdHandler = defineHandler({
  param: v.object({ edgeConfigId: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
})

export const getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyHandler = defineHandler({
  param: v.object({ edgeConfigId: v.string(), edgeConfigItemKey: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: EdgeConfigItemSchema,
})

export const getEdgeConfigEdgeConfigIdItemsHandler = defineHandler({
  param: v.object({ edgeConfigId: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: EdgeConfigItemSchema,
})

export const patchEdgeConfigEdgeConfigIdItemsHandler = defineHandler({
  param: v.object({ edgeConfigId: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.strictObject({
    items: v.array(
      v.union([
        v.object({
          key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
          operation: v.union([v.literal('create'), v.literal('update'), v.literal('upsert')]),
          value: v.union([
            v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})]),
            v.array(v.union([v.string(), v.number(), v.boolean(), v.null(), v.object({})])),
          ]),
        }),
        v.object({
          key: v.pipe(v.string(), v.regex(/^[\\w-]+$/), v.maxCodePoints(256)),
          operation: v.literal('delete'),
        }),
      ]),
    ),
  }),
  response: v.object({ status: v.string() }),
})

export const postEdgeConfigEdgeConfigIdTokenHandler = defineHandler({
  param: v.object({ edgeConfigId: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.strictObject({ label: v.pipe(v.string(), v.maxCodePoints(52)) }),
  response: v.object({ id: v.string(), token: v.string() }),
})

export const getEdgeConfigEdgeConfigIdTokenTokenHandler = defineHandler({
  param: v.object({ edgeConfigId: v.string(), token: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: EdgeConfigTokenSchema,
})

export const getEdgeConfigEdgeConfigIdTokensHandler = defineHandler({
  param: v.object({ edgeConfigId: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: EdgeConfigTokenSchema,
})

export const deleteEdgeConfigEdgeConfigIdTokensHandler = defineHandler({
  param: v.object({ edgeConfigId: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.strictObject({ tokens: v.array(v.string()) }),
})

export const postRegistrationHandler = defineHandler({
  json: v.object({
    email: v.pipe(
      v.string(),
      v.description('The user email.'),
      v.metadata({ examples: ['user@mail.com'] }),
    ),
    tokenName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The desired name for the token. It will be displayed on the user account details.',
        ),
        v.metadata({ examples: ['Your Client App Name'] }),
      ),
    ),
  }),
  response: v.object({
    securityCode: v.pipe(
      v.string(),
      v.description(
        'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
      ),
      v.metadata({ examples: ['Practical Saola'] }),
    ),
    token: v.pipe(
      v.string(),
      v.description('The token used to verify the user accepted the login request'),
      v.metadata({ examples: ['T1dmvPu36nmyYisXAs7IRzcR'] }),
    ),
  }),
})

export const getRegistrationVerifyHandler = defineHandler({
  query: v.object({
    email: v.optional(v.pipe(v.string(), v.description('Email to verify the login.'))),
    token: v.pipe(v.string(), v.description('The token returned when the login was requested.')),
    tokenName: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The desired name for the token. It will be displayed on the user account details.',
        ),
        v.metadata({ examples: ['Your Client App Name'] }),
      ),
    ),
    ssoUserId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
        ),
      ),
    ),
  }),
  response: v.object({
    email: v.pipe(
      v.string(),
      v.description('Email address of the authenticated user.'),
      v.metadata({ examples: ['amy@example.com'] }),
    ),
    teamId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
        ),
        v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
      ),
    ),
    token: v.pipe(
      v.string(),
      v.description('The user authentication token that can be used to perform API requests.'),
      v.metadata({ examples: ['1ioXyz9Ue4xdCYGROet1dlKd'] }),
    ),
  }),
})

export const getV1DeploymentsDeploymentIdChecksHandler = defineHandler({
  param: v.object({
    deploymentId: v.pipe(
      v.string(),
      v.description('The deployment to get all checks for'),
      v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    checks: v.array(
      v.object({
        completedAt: v.optional(v.number()),
        conclusion: v.optional(
          v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
        ),
        createdAt: v.number(),
        detailsUrl: v.optional(v.string()),
        id: v.string(),
        integrationId: v.string(),
        name: v.string(),
        output: v.optional(
          v.partial(
            v.object({
              metrics: v.object({
                CLS: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                FCP: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                LCP: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                TBT: v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
                virtualExperienceScore: v.optional(
                  v.object({
                    previousValue: v.optional(v.number()),
                    source: v.literal('web-vitals'),
                    value: v.nullable(v.number()),
                  }),
                ),
              }),
            }),
          ),
        ),
        path: v.optional(v.string()),
        rerequestable: v.boolean(),
        startedAt: v.optional(v.number()),
        status: v.picklist(['registered', 'running', 'completed']),
        updatedAt: v.number(),
      }),
    ),
  }),
})

export const postV1DeploymentsDeploymentIdChecksHandler = defineHandler({
  param: v.object({
    deploymentId: v.pipe(
      v.string(),
      v.description('The deployment to create the check for.'),
      v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.object({
    blocking: v.pipe(
      v.boolean(),
      v.description('Whether the check should block a deployment from succeeding'),
      v.metadata({ examples: [true] }),
    ),
    detailsUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('URL to display for further details'),
        v.metadata({ examples: ['http://example.com'] }),
      ),
    ),
    externalId: v.optional(
      v.pipe(
        v.string(),
        v.description('An identifier that can be used as an external reference'),
        v.metadata({ examples: ['1234abc'] }),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(100)),
      v.description('The name of the check being created'),
      v.metadata({ examples: ['Performance Check'] }),
    ),
    path: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Path of the page that is being checked'),
        v.metadata({ examples: ['/'] }),
      ),
    ),
    rerequestable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether a user should be able to request for the check to be rerun if it fails',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      blocking: v.boolean(),
      completedAt: v.optional(v.number()),
      conclusion: v.optional(
        v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
      ),
      createdAt: v.number(),
      deploymentId: v.string(),
      detailsUrl: v.optional(v.string()),
      externalId: v.optional(v.string()),
      id: v.string(),
      integrationId: v.string(),
      name: v.string(),
      output: v.optional(
        v.partial(
          v.object({
            metrics: v.object({
              CLS: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              FCP: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              LCP: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              TBT: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              virtualExperienceScore: v.optional(
                v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
              ),
            }),
          }),
        ),
      ),
      path: v.optional(v.string()),
      rerequestable: v.optional(v.boolean()),
      startedAt: v.optional(v.number()),
      status: v.picklist(['registered', 'running', 'completed']),
      updatedAt: v.number(),
    }),
    v.description('From T, pick a set of properties whose keys are in the union K'),
  ),
})

export const getV1DeploymentsDeploymentIdChecksCheckIdHandler = defineHandler({
  param: v.object({
    deploymentId: v.pipe(
      v.string(),
      v.description('The deployment to get the check for.'),
      v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
    ),
    checkId: v.pipe(
      v.string(),
      v.description('The check to fetch'),
      v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.pipe(
    v.object({
      createdAt: v.optional(v.nullable(v.number())),
      creator: v.string(),
      domain: v.string(),
      id: v.string(),
      name: v.string(),
      recordType: v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
      ttl: v.optional(v.number()),
      type: v.picklist(['record', 'record-sys']),
      value: v.string(),
    }),
    v.description('From T, pick a set of properties whose keys are in the union K'),
  ),
})

export const patchV1DeploymentsDeploymentIdChecksCheckIdHandler = defineHandler({
  param: v.object({
    deploymentId: v.pipe(
      v.string(),
      v.description('The deployment to update the check for.'),
      v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
    ),
    checkId: v.pipe(
      v.string(),
      v.description('The check being updated'),
      v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.partial(
    v.object({
      conclusion: v.pipe(
        v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped']),
        v.description('The result of the check being run'),
      ),
      detailsUrl: v.pipe(
        v.string(),
        v.description('A URL a user may visit to see more information about the check'),
        v.metadata({ examples: ['https://example.com/check/run/1234abc'] }),
      ),
      externalId: v.pipe(
        v.string(),
        v.description('An identifier that can be used as an external reference'),
        v.metadata({ examples: ['1234abc'] }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(100)),
        v.description('The name of the check being created'),
        v.metadata({ examples: ['Performance Check'] }),
      ),
      output: v.pipe(
        v.partial(
          v.object({
            metrics: v.pipe(
              v.strictObject({
                CLS: v.object({
                  previousValue: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('Previous Cumulative Layout Shift value to display a delta'),
                      v.metadata({ examples: [2] }),
                    ),
                  ),
                  source: v.literal('web-vitals'),
                  value: v.pipe(
                    v.nullable(v.number()),
                    v.description('Cumulative Layout Shift value'),
                    v.metadata({ examples: [4] }),
                  ),
                }),
                FCP: v.object({
                  previousValue: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('Previous First Contentful Paint value to display a delta'),
                      v.metadata({ examples: [900] }),
                    ),
                  ),
                  source: v.literal('web-vitals'),
                  value: v.pipe(
                    v.nullable(v.number()),
                    v.description('First Contentful Paint value'),
                    v.metadata({ examples: [1200] }),
                  ),
                }),
                LCP: v.object({
                  previousValue: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('Previous Largest Contentful Paint value to display a delta'),
                      v.metadata({ examples: [1000] }),
                    ),
                  ),
                  source: v.literal('web-vitals'),
                  value: v.pipe(
                    v.nullable(v.number()),
                    v.description('Largest Contentful Paint value'),
                    v.metadata({ examples: [1200] }),
                  ),
                }),
                TBT: v.object({
                  previousValue: v.optional(
                    v.pipe(
                      v.number(),
                      v.description('Previous Total Blocking Time value to display a delta'),
                      v.metadata({ examples: [3500] }),
                    ),
                  ),
                  source: v.literal('web-vitals'),
                  value: v.pipe(
                    v.nullable(v.number()),
                    v.description('Total Blocking Time value'),
                    v.metadata({ examples: [3000] }),
                  ),
                }),
                virtualExperienceScore: v.optional(
                  v.object({
                    previousValue: v.optional(
                      v.pipe(
                        v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100)),
                        v.description(
                          'A previous Virtual Experience Score value to display a delta, between 0 and 100',
                        ),
                        v.metadata({ examples: [35] }),
                      ),
                    ),
                    source: v.literal('web-vitals'),
                    value: v.pipe(
                      v.nullable(v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(100))),
                      v.description(
                        'The calculated Virtual Experience Score value, between 0 and 100',
                      ),
                      v.metadata({ examples: [30] }),
                    ),
                  }),
                ),
              }),
              v.description('Metrics about the page'),
            ),
          }),
        ),
        v.description('The results of the check Run'),
      ),
      path: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(255)),
        v.description('Path of the page that is being checked'),
        v.metadata({ examples: ['/'] }),
      ),
      status: v.pipe(
        v.picklist(['running', 'completed']),
        v.description('The current status of the check'),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      blocking: v.boolean(),
      completedAt: v.optional(v.number()),
      conclusion: v.optional(
        v.picklist(['canceled', 'failed', 'neutral', 'succeeded', 'skipped', 'stale']),
      ),
      createdAt: v.number(),
      deploymentId: v.string(),
      detailsUrl: v.optional(v.string()),
      externalId: v.optional(v.string()),
      id: v.string(),
      integrationId: v.string(),
      name: v.string(),
      output: v.optional(
        v.partial(
          v.object({
            metrics: v.object({
              CLS: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              FCP: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              LCP: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              TBT: v.object({
                previousValue: v.optional(v.number()),
                source: v.literal('web-vitals'),
                value: v.nullable(v.number()),
              }),
              virtualExperienceScore: v.optional(
                v.object({
                  previousValue: v.optional(v.number()),
                  source: v.literal('web-vitals'),
                  value: v.nullable(v.number()),
                }),
              ),
            }),
          }),
        ),
      ),
      path: v.optional(v.string()),
      rerequestable: v.optional(v.boolean()),
      startedAt: v.optional(v.number()),
      status: v.picklist(['registered', 'running', 'completed']),
      updatedAt: v.number(),
    }),
    v.description('From T, pick a set of properties whose keys are in the union K'),
  ),
})

export const postV1DeploymentsDeploymentIdChecksCheckIdRerequestHandler = defineHandler({
  param: v.object({
    deploymentId: v.pipe(
      v.string(),
      v.description('The deployment to rerun the check for.'),
      v.metadata({ examples: ['dpl_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
    ),
    checkId: v.pipe(
      v.string(),
      v.description('The check to rerun'),
      v.metadata({ examples: ['check_2qn7PZrx89yxY34vEZPD31Y9XVj6'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({}),
})

export const patchV1DomainsRecordsRecordIdHandler = defineHandler({
  param: v.object({
    recordId: v.pipe(
      v.string(),
      v.description('The id of the DNS record'),
      v.metadata({ examples: ['rec_2qn7pzrx89yxy34vezpd31y9'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.partial(
    v.strictObject({
      mxPriority: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer())),
        v.description('The MX priority value of the DNS record'),
      ),
      name: v.pipe(
        v.nullable(v.string()),
        v.description('The name of the DNS record'),
        v.metadata({ examples: ['example-1'] }),
      ),
      srv: v.nullable(
        v.strictObject({
          port: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
          priority: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
          target: v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(255))),
            v.description(''),
            v.metadata({ examples: ['example2.com.'] }),
          ),
          weight: v.pipe(v.nullable(v.pipe(v.number(), v.integer())), v.description('')),
        }),
      ),
      ttl: v.pipe(
        v.nullable(v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(2147483647))),
        v.description('The Time to live (TTL) value of the DNS record'),
        v.metadata({ examples: ['60'] }),
      ),
      type: v.pipe(
        v.nullable(v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS'])),
        v.description('The type of the DNS record'),
        v.metadata({ examples: ['A'] }),
      ),
      value: v.pipe(
        v.nullable(v.string()),
        v.description('The value of the DNS record'),
        v.metadata({ examples: ['google.com'] }),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      createdAt: v.optional(v.nullable(v.number())),
      creator: v.string(),
      domain: v.string(),
      id: v.string(),
      name: v.string(),
      recordType: v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
      ttl: v.optional(v.number()),
      type: v.picklist(['record', 'record-sys']),
      value: v.string(),
    }),
    v.description('From T, pick a set of properties whose keys are in the union K'),
  ),
})

export const getV1IntegrationsConfigurationIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.description('ID of the configuration to check'),
      v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.union([
    v.pipe(
      v.object({
        completedAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'A timestamp that tells you when the configuration was installed successfully',
            ),
            v.metadata({ examples: [1558531915505] }),
          ),
        ),
        createdAt: v.pipe(
          v.number(),
          v.description('A timestamp that tells you when the configuration was created'),
          v.metadata({ examples: [1558531915505] }),
        ),
        deletedAt: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('A timestamp that tells you when the configuration was updated.'),
            v.metadata({ examples: [1558531915505] }),
          ),
        ),
        disabledAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
            ),
            v.metadata({ examples: [1558531915505] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the configuration'),
          v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
        ),
        integrationId: v.pipe(
          v.string(),
          v.description('The unique identifier of the app the configuration was created for'),
          v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
        ),
        oauthConfiguration: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description('The user or team ID that owns the configuration'),
          v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
            ),
            v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
          ),
        ),
        removedLogDrainsAt: v.optional(v.number()),
        removedProjectEnvsAt: v.optional(v.number()),
        removedTokensAt: v.optional(v.number()),
        removedWebhooksAt: v.optional(v.number()),
        scopes: v.pipe(
          v.array(v.string()),
          v.description('The resources that are allowed to be accessed by the configuration.'),
          v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
        ),
        scopesQueue: v.optional(
          v.array(
            v.object({
              confirmedAt: v.optional(v.number()),
              note: v.string(),
              requestedAt: v.number(),
              scopes: v.object({
                added: v.array(
                  v.picklist([
                    'read:integration-configuration',
                    'read-write:integration-configuration',
                    'read:deployment',
                    'read-write:deployment',
                    'read-write:deployment-check',
                    'read:project',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:global-project-env-vars',
                    'read:team',
                    'read:user',
                    'read-write:log-drain',
                    'read:domain',
                    'read-write:domain',
                    'read-write:edge-config',
                    'read-write:otel-endpoint',
                    'read:monitoring',
                  ]),
                ),
                upgraded: v.array(
                  v.picklist([
                    'read:integration-configuration',
                    'read-write:integration-configuration',
                    'read:deployment',
                    'read-write:deployment',
                    'read-write:deployment-check',
                    'read:project',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:global-project-env-vars',
                    'read:team',
                    'read:user',
                    'read-write:log-drain',
                    'read:domain',
                    'read-write:domain',
                    'read-write:edge-config',
                    'read-write:otel-endpoint',
                    'read:monitoring',
                  ]),
                ),
              }),
            }),
          ),
        ),
        slug: v.pipe(
          v.string(),
          v.description('The slug of the integration the configuration is created for.'),
          v.metadata({ examples: ['slack'] }),
        ),
        source: v.optional(
          v.pipe(
            v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
            v.description(
              'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
            ),
            v.metadata({ examples: ['marketplace'] }),
          ),
        ),
        teamId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'When the configuration was created for a team, this will show the ID of the team.',
            ),
            v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
          ),
        ),
        type: v.literal('integration-configuration'),
        updatedAt: v.pipe(
          v.number(),
          v.description('A timestamp that tells you when the configuration was updated.'),
          v.metadata({ examples: [1558531915505] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user that created the configuration.'),
          v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
        ),
      }),
      v.description('Make all properties in T optional'),
    ),
    v.object({
      canConfigureOpenTelemetry: v.optional(v.boolean()),
      completedAt: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'A timestamp that tells you when the configuration was installed successfully',
          ),
          v.metadata({ examples: [1558531915505] }),
        ),
      ),
      createdAt: v.pipe(
        v.number(),
        v.description('A timestamp that tells you when the configuration was created'),
        v.metadata({ examples: [1558531915505] }),
      ),
      disabledAt: v.optional(
        v.pipe(
          v.number(),
          v.description(
            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
          ),
          v.metadata({ examples: [1558531915505] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the configuration'),
        v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
      ),
      integrationId: v.pipe(
        v.string(),
        v.description('The unique identifier of the app the configuration was created for'),
        v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
      ),
      oauthConfiguration: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
          ),
          v.metadata({ examples: [false] }),
        ),
      ),
      ownerId: v.pipe(
        v.string(),
        v.description('The user or team ID that owns the configuration'),
        v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
      ),
      projectSelection: v.pipe(
        v.picklist(['selected', 'all']),
        v.description(
          'A string representing the permission for projects. Possible values are `all` or `selected`.',
        ),
        v.metadata({ examples: ['all'] }),
      ),
      projects: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
          ),
          v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
        ),
      ),
      scopes: v.pipe(
        v.array(v.string()),
        v.description('The resources that are allowed to be accessed by the configuration.'),
        v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
      ),
      slug: v.pipe(
        v.string(),
        v.description('The slug of the integration the configuration is created for.'),
        v.metadata({ examples: ['slack'] }),
      ),
      source: v.optional(
        v.pipe(
          v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
          v.description(
            'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
          ),
          v.metadata({ examples: ['marketplace'] }),
        ),
      ),
      teamId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description(
            'When the configuration was created for a team, this will show the ID of the team.',
          ),
          v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
        ),
      ),
      updatedAt: v.pipe(
        v.number(),
        v.description('A timestamp that tells you when the configuration was updated.'),
        v.metadata({ examples: [1558531915505] }),
      ),
      userId: v.pipe(
        v.string(),
        v.description('The ID of the user that created the configuration.'),
        v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
      ),
    }),
  ]),
})

export const deleteV1IntegrationsConfigurationIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
})

export const getV1IntegrationsConfigurationsHandler = defineHandler({
  query: v.object({ view: v.picklist(['account', 'project']), teamId: v.optional(v.string()) }),
  response: v.union([
    v.array(
      v.pipe(
        v.object({
          completedAt: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'A timestamp that tells you when the configuration was installed successfully',
              ),
              v.metadata({ examples: [1558531915505] }),
            ),
          ),
          createdAt: v.pipe(
            v.number(),
            v.description('A timestamp that tells you when the configuration was created'),
            v.metadata({ examples: [1558531915505] }),
          ),
          deletedAt: v.optional(
            v.pipe(
              v.nullable(v.number()),
              v.description('A timestamp that tells you when the configuration was updated.'),
              v.metadata({ examples: [1558531915505] }),
            ),
          ),
          disabledAt: v.optional(
            v.pipe(
              v.number(),
              v.description(
                "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
              ),
              v.metadata({ examples: [1558531915505] }),
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the configuration'),
            v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
          ),
          integrationId: v.pipe(
            v.string(),
            v.description('The unique identifier of the app the configuration was created for'),
            v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
          ),
          oauthConfiguration: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
              ),
              v.metadata({ examples: [false] }),
            ),
          ),
          ownerId: v.pipe(
            v.string(),
            v.description('The user or team ID that owns the configuration'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
          ),
          projects: v.optional(
            v.pipe(
              v.array(v.string()),
              v.description(
                'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
              ),
              v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
            ),
          ),
          removedLogDrainsAt: v.optional(v.number()),
          removedProjectEnvsAt: v.optional(v.number()),
          removedTokensAt: v.optional(v.number()),
          removedWebhooksAt: v.optional(v.number()),
          scopes: v.pipe(
            v.array(v.string()),
            v.description('The resources that are allowed to be accessed by the configuration.'),
            v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
          ),
          scopesQueue: v.optional(
            v.array(
              v.object({
                confirmedAt: v.optional(v.number()),
                note: v.string(),
                requestedAt: v.number(),
                scopes: v.object({
                  added: v.array(
                    v.picklist([
                      'read:integration-configuration',
                      'read-write:integration-configuration',
                      'read:deployment',
                      'read-write:deployment',
                      'read-write:deployment-check',
                      'read:project',
                      'read-write:project',
                      'read-write:project-env-vars',
                      'read-write:global-project-env-vars',
                      'read:team',
                      'read:user',
                      'read-write:log-drain',
                      'read:domain',
                      'read-write:domain',
                      'read-write:edge-config',
                      'read-write:otel-endpoint',
                      'read:monitoring',
                    ]),
                  ),
                  upgraded: v.array(
                    v.picklist([
                      'read:integration-configuration',
                      'read-write:integration-configuration',
                      'read:deployment',
                      'read-write:deployment',
                      'read-write:deployment-check',
                      'read:project',
                      'read-write:project',
                      'read-write:project-env-vars',
                      'read-write:global-project-env-vars',
                      'read:team',
                      'read:user',
                      'read-write:log-drain',
                      'read:domain',
                      'read-write:domain',
                      'read-write:edge-config',
                      'read-write:otel-endpoint',
                      'read:monitoring',
                    ]),
                  ),
                }),
              }),
            ),
          ),
          slug: v.pipe(
            v.string(),
            v.description('The slug of the integration the configuration is created for.'),
            v.metadata({ examples: ['slack'] }),
          ),
          source: v.optional(
            v.pipe(
              v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
              v.description(
                'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
              ),
              v.metadata({ examples: ['marketplace'] }),
            ),
          ),
          teamId: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'When the configuration was created for a team, this will show the ID of the team.',
              ),
              v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
            ),
          ),
          type: v.literal('integration-configuration'),
          updatedAt: v.pipe(
            v.number(),
            v.description('A timestamp that tells you when the configuration was updated.'),
            v.metadata({ examples: [1558531915505] }),
          ),
          userId: v.pipe(
            v.string(),
            v.description('The ID of the user that created the configuration.'),
            v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
          ),
        }),
        v.description('Make all properties in T optional'),
      ),
    ),
    v.array(
      v.object({
        completedAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'A timestamp that tells you when the configuration was installed successfully',
            ),
            v.metadata({ examples: [1558531915505] }),
          ),
        ),
        createdAt: v.pipe(
          v.number(),
          v.description('A timestamp that tells you when the configuration was created'),
          v.metadata({ examples: [1558531915505] }),
        ),
        deletedAt: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description('A timestamp that tells you when the configuration was updated.'),
            v.metadata({ examples: [1558531915505] }),
          ),
        ),
        disabledAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
            ),
            v.metadata({ examples: [1558531915505] }),
          ),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the configuration'),
          v.metadata({ examples: ['icfg_3bwCLgxL8qt5kjRLcv2Dit7F'] }),
        ),
        integration: v.object({
          assignedBetaLabelAt: v.optional(v.number()),
          category: v.string(),
          flags: v.optional(v.array(v.string())),
          icon: v.string(),
          isLegacy: v.boolean(),
          name: v.string(),
        }),
        integrationId: v.pipe(
          v.string(),
          v.description('The unique identifier of the app the configuration was created for'),
          v.metadata({ examples: ['oac_xzpVzcUOgcB1nrVlirtKhbWV'] }),
        ),
        oauthConfiguration: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
            ),
            v.metadata({ examples: [false] }),
          ),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description('The user or team ID that owns the configuration'),
          v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
        ),
        projects: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
            ),
            v.metadata({ examples: [['prj_xQxbutw1HpL6HLYPAzt5h75m8NjO']] }),
          ),
        ),
        removedLogDrainsAt: v.optional(v.number()),
        removedProjectEnvsAt: v.optional(v.number()),
        removedTokensAt: v.optional(v.number()),
        removedWebhooksAt: v.optional(v.number()),
        scopes: v.pipe(
          v.array(v.string()),
          v.description('The resources that are allowed to be accessed by the configuration.'),
          v.metadata({ examples: [['read:project', 'read-write:log-drain']] }),
        ),
        scopesQueue: v.optional(
          v.array(
            v.object({
              confirmedAt: v.optional(v.number()),
              note: v.string(),
              requestedAt: v.number(),
              scopes: v.object({
                added: v.array(
                  v.picklist([
                    'read:integration-configuration',
                    'read-write:integration-configuration',
                    'read:deployment',
                    'read-write:deployment',
                    'read-write:deployment-check',
                    'read:project',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:global-project-env-vars',
                    'read:team',
                    'read:user',
                    'read-write:log-drain',
                    'read:domain',
                    'read-write:domain',
                    'read-write:edge-config',
                    'read-write:otel-endpoint',
                    'read:monitoring',
                  ]),
                ),
                upgraded: v.array(
                  v.picklist([
                    'read:integration-configuration',
                    'read-write:integration-configuration',
                    'read:deployment',
                    'read-write:deployment',
                    'read-write:deployment-check',
                    'read:project',
                    'read-write:project',
                    'read-write:project-env-vars',
                    'read-write:global-project-env-vars',
                    'read:team',
                    'read:user',
                    'read-write:log-drain',
                    'read:domain',
                    'read-write:domain',
                    'read-write:edge-config',
                    'read-write:otel-endpoint',
                    'read:monitoring',
                  ]),
                ),
              }),
            }),
          ),
        ),
        slug: v.pipe(
          v.string(),
          v.description('The slug of the integration the configuration is created for.'),
          v.metadata({ examples: ['slack'] }),
        ),
        source: v.optional(
          v.pipe(
            v.picklist(['marketplace', 'deploy-button', 'oauth', 'external']),
            v.description(
              'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
            ),
            v.metadata({ examples: ['marketplace'] }),
          ),
        ),
        teamId: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description(
              'When the configuration was created for a team, this will show the ID of the team.',
            ),
            v.metadata({ examples: ['team_nLlpyC6RE1qxydlFKbrxDlud'] }),
          ),
        ),
        type: v.literal('integration-configuration'),
        updatedAt: v.pipe(
          v.number(),
          v.description('A timestamp that tells you when the configuration was updated.'),
          v.metadata({ examples: [1558531915505] }),
        ),
        userId: v.pipe(
          v.string(),
          v.description('The ID of the user that created the configuration.'),
          v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
        ),
      }),
    ),
  ]),
})

export const getV1IntegrationsGitNamespacesHandler = defineHandler({
  query: v.partial(
    v.object({ provider: v.picklist(['github', 'gitlab', 'bitbucket']), teamId: v.string() }),
  ),
  response: v.array(
    v.object({
      id: v.union([v.string(), v.number()]),
      name: v.optional(v.string()),
      ownerType: v.string(),
      provider: v.string(),
      slug: v.string(),
    }),
  ),
})

export const deleteV1IntegrationsLogDrainsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('ID of the log drain to be deleted')) }),
  query: v.partial(v.object({ teamId: v.string() })),
})

export const getV1IntegrationsSearchRepoHandler = defineHandler({
  query: v.partial(
    v.object({
      query: v.string(),
      namespaceId: v.nullable(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.string(),
        ]),
      ),
      provider: v.picklist(['github', 'gitlab', 'bitbucket']),
      installationId: v.string(),
      teamId: v.string(),
    }),
  ),
  response: v.object({
    gitAccount: v.object({
      namespaceId: v.nullable(v.union([v.string(), v.number()])),
      provider: v.picklist(['github', 'gitlab', 'bitbucket']),
    }),
    repos: v.array(
      v.object({
        defaultBranch: v.string(),
        id: v.union([v.string(), v.number()]),
        name: v.string(),
        namespace: v.string(),
        ownerType: v.picklist(['team', 'user']),
        private: v.boolean(),
        slug: v.string(),
        updatedAt: v.number(),
        url: v.string(),
      }),
    ),
  }),
})

export const getV1LogDrainsHandler = defineHandler({
  query: v.partial(
    v.object({ projectId: v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/)), teamId: v.string() }),
  ),
  response: v.array(
    v.object({
      branch: v.optional(
        v.pipe(
          v.string(),
          v.description('The branch to filter logs by'),
          v.metadata({ examples: ['main'] }),
        ),
      ),
      configurationId: v.optional(
        v.pipe(v.string(), v.description('The ID of the related integration configuration')),
      ),
      createdAt: v.pipe(
        v.number(),
        v.description(
          'A number containing the date when the log-drain was created in in milliseconds',
        ),
        v.metadata({ examples: [1567024758130] }),
      ),
      deliveryFormat: v.pipe(
        v.picklist(['json', 'ndjson', 'syslog']),
        v.description('The log-drain defined delivery format'),
        v.metadata({ examples: [['lambda', 'build']] }),
      ),
      environment: v.optional(
        v.pipe(
          v.picklist(['preview', 'production']),
          v.description('The environment to filter logs by'),
          v.metadata({ examples: ['production'] }),
        ),
      ),
      headers: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Construct a type with a set of properties K of type T'),
          v.metadata({ examples: [{ foo: 'bar' }] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The log-drain id'),
        v.metadata({ examples: ['ld_GflD6EYyo7F4ViYS'] }),
      ),
      ownerId: v.pipe(
        v.string(),
        v.description('The unique ID of the team the deployment belongs to'),
        v.metadata({ examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'] }),
      ),
      projectIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The ID of the projects the deployment is associated with'),
          v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
        ),
      ),
      sources: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
              v.description('The log-drain defined sources'),
              v.metadata({ examples: [['lambda', 'build']] }),
            ),
          ),
          v.description('The log-drain defined sources'),
          v.metadata({ examples: [['lambda', 'build']] }),
        ),
      ),
      type: v.pipe(
        v.picklist(['json', 'ndjson', 'syslog']),
        v.description('The log-drain defined delivery format'),
        v.metadata({ examples: [['lambda', 'build']] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('A string with the URL of the log-drain'),
        v.metadata({ examples: ['https://my-log-drain.com'] }),
      ),
    }),
  ),
})

export const postV1LogDrainsHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.strictObject({
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description('The branch regexp of log drain'),
        v.metadata({ examples: ['feature/*'] }),
      ),
    ),
    deliveryFormat: v.pipe(
      v.picklist(['json', 'ndjson']),
      v.description('The delivery log format'),
      v.metadata({ examples: ['json'] }),
    ),
    environment: v.optional(
      v.pipe(
        v.picklist(['preview', 'production']),
        v.description('The environment of log drain'),
        v.metadata({ examples: ['production'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Headers to be sent together with the request'),
      ),
    ),
    projectIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
        v.minLength(1),
        v.maxLength(50),
      ),
    ),
    sources: v.pipe(
      v.array(v.picklist(['static', 'lambda', 'build', 'edge', 'external'])),
      v.minLength(1),
      v.check((input) => new Set(input).size === input.length),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.regex(/^(http|https)?:\/\//)),
      v.description('The log drain url'),
    ),
  }),
  response: v.object({
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description('The branch to filter logs by'),
        v.metadata({ examples: ['main'] }),
      ),
    ),
    configurationId: v.optional(
      v.pipe(v.string(), v.description('The ID of the related integration configuration')),
    ),
    createdAt: v.pipe(
      v.number(),
      v.description(
        'A number containing the date when the log-drain was created in in milliseconds',
      ),
      v.metadata({ examples: [1567024758130] }),
    ),
    deliveryFormat: v.pipe(
      v.picklist(['json', 'ndjson', 'syslog']),
      v.description('The log-drain defined delivery format'),
      v.metadata({ examples: [['lambda', 'build']] }),
    ),
    environment: v.optional(
      v.pipe(
        v.picklist(['preview', 'production']),
        v.description('The environment to filter logs by'),
        v.metadata({ examples: ['production'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('The key/value pairs that will be sent as headers to the log-drain'),
        v.metadata({ examples: [{ foo: 'bar' }] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The log-drain id'),
      v.metadata({ examples: ['ld_GflD6EYyo7F4ViYS'] }),
    ),
    ownerId: v.pipe(
      v.string(),
      v.description('The unique ID of the team the deployment belongs to'),
      v.metadata({ examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'] }),
    ),
    projectIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The ID of the projects the deployment is associated with'),
        v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
      ),
    ),
    secret: v.optional(
      v.pipe(v.string(), v.description('The secret to validate the log-drain payload')),
    ),
    sources: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
            v.description('The log-drain defined sources'),
            v.metadata({ examples: [['lambda', 'build']] }),
          ),
        ),
        v.description('The log-drain defined sources'),
        v.metadata({ examples: [['lambda', 'build']] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['json', 'ndjson', 'syslog']),
      v.description('The log-drain defined delivery format'),
      v.metadata({ examples: [['lambda', 'build']] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('A string with the URL of the log-drain'),
      v.metadata({ examples: ['https://my-log-drain.com'] }),
    ),
  }),
})

export const getV1LogDrainsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description('The branch to filter logs by'),
        v.metadata({ examples: ['main'] }),
      ),
    ),
    configurationId: v.optional(
      v.pipe(v.string(), v.description('The ID of the related integration configuration')),
    ),
    createdAt: v.pipe(
      v.number(),
      v.description(
        'A number containing the date when the log-drain was created in in milliseconds',
      ),
      v.metadata({ examples: [1567024758130] }),
    ),
    deliveryFormat: v.pipe(
      v.picklist(['json', 'ndjson', 'syslog']),
      v.description('The log-drain defined delivery format'),
      v.metadata({ examples: [['lambda', 'build']] }),
    ),
    environment: v.optional(
      v.pipe(
        v.picklist(['preview', 'production']),
        v.description('The environment to filter logs by'),
        v.metadata({ examples: ['production'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Construct a type with a set of properties K of type T'),
        v.metadata({ examples: [{ foo: 'bar' }] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The log-drain id'),
      v.metadata({ examples: ['ld_GflD6EYyo7F4ViYS'] }),
    ),
    ownerId: v.pipe(
      v.string(),
      v.description('The unique ID of the team the deployment belongs to'),
      v.metadata({ examples: ['team_ZspSRT4ljIEEmMHgoDwKWDei'] }),
    ),
    projectIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The ID of the projects the deployment is associated with'),
        v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
      ),
    ),
    sources: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
            v.description('The log-drain defined sources'),
            v.metadata({ examples: [['lambda', 'build']] }),
          ),
        ),
        v.description('The log-drain defined sources'),
        v.metadata({ examples: [['lambda', 'build']] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['json', 'ndjson', 'syslog']),
      v.description('The log-drain defined delivery format'),
      v.metadata({ examples: [['lambda', 'build']] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('A string with the URL of the log-drain'),
      v.metadata({ examples: ['https://my-log-drain.com'] }),
    ),
  }),
})

export const deleteV1LogDrainsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
})

export const getV1ProjectsIdOrNameEnvIdHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
      v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique ID for the environment variable to get the decrypted value.'),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    configurationId: v.optional(v.nullable(v.string())),
    createdAt: v.optional(v.number()),
    createdBy: v.optional(v.nullable(v.string())),
    decrypted: v.optional(v.pipe(v.boolean(), v.description('Whether `value` is decrypted.'))),
    edgeConfigId: v.optional(v.nullable(v.string())),
    edgeConfigTokenId: v.optional(v.nullable(v.string())),
    gitBranch: v.optional(v.string()),
    id: v.optional(v.string()),
    key: v.string(),
    target: v.optional(
      v.union([
        v.array(v.picklist(['production', 'preview', 'development', 'preview', 'development'])),
        v.picklist(['production', 'preview', 'development', 'preview', 'development']),
      ]),
    ),
    type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
    updatedAt: v.optional(v.number()),
    updatedBy: v.optional(v.nullable(v.string())),
    value: v.string(),
  }),
})

export const postV1TeamsHandler = defineHandler({
  json: v.strictObject({
    name: v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description(
          'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
        ),
        v.metadata({ examples: ['A Random Team'] }),
      ),
    ),
    slug: v.pipe(
      v.pipe(v.string(), v.maxCodePoints(48)),
      v.description('The desired slug for the Team'),
      v.metadata({ examples: ['a-random-team'] }),
    ),
  }),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Id of the created team'),
        v.metadata({ examples: ['team_nLlpyC6RE1qxqglFKbrMxlud'] }),
      ),
    }),
    v.description('The team was created successfuly'),
  ),
})

export const deleteV1TeamsTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: v.partial(
    v.strictObject({
      reasons: v.pipe(
        v.array(
          v.pipe(
            v.strictObject({
              description: v.pipe(
                v.string(),
                v.description('Description of the reason why the team is being deleted.'),
              ),
              slug: v.pipe(
                v.string(),
                v.description('Idenitifier slug of the reason why the team is being deleted.'),
              ),
            }),
            v.description('An object describing the reason why the team is being deleted.'),
          ),
        ),
        v.description(
          'Optional array of objects that describe the reason why the team is being deleted.',
        ),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('The ID of the deleted Team'),
        v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
      ),
    }),
    v.description('The Team was successfuly deleted'),
  ),
})

export const deleteV1TeamsTeamIdInvitesInviteIdHandler = defineHandler({
  param: v.object({
    inviteId: v.pipe(
      v.string(),
      v.description('The Team invite code ID.'),
      v.metadata({ examples: ['2wn2hudbr4chb1ecywo9dvzo7g9sscs6mzcz8htdde0txyom4l'] }),
    ),
    teamId: v.string(),
  }),
  response: v.object({ id: v.pipe(v.string(), v.description('ID of the team.')) }),
})

export const postV1TeamsTeamIdMembersHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: v.partial(
    v.object({
      email: v.pipe(
        v.pipe(v.string(), v.email()),
        v.description('The email address of the user to invite'),
        v.metadata({ examples: ['john@example.com'] }),
      ),
      role: v.any(),
      uid: v.pipe(
        v.string(),
        v.description('The id of the user to invite'),
        v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('The email of the invited user'),
        v.metadata({ examples: ['john@user.co'] }),
      ),
      role: v.pipe(
        v.string(),
        v.description('The role used for the invitation'),
        v.metadata({ examples: ['MEMBER'] }),
      ),
      uid: v.pipe(
        v.string(),
        v.description('The ID of the invited user'),
        v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
      ),
      username: v.pipe(
        v.string(),
        v.description('The username of the invited user'),
        v.metadata({ examples: ['john-doe'] }),
      ),
    }),
    v.description('The member was successfully added to the team'),
  ),
})

export const postV1TeamsTeamIdMembersTeamsJoinHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: v.partial(
    v.object({
      inviteCode: v.pipe(
        v.string(),
        v.description('The invite code to join the team.'),
        v.metadata({ examples: ['fisdh38aejkeivn34nslfore9vjtn4ls'] }),
      ),
      teamId: v.pipe(
        v.string(),
        v.description('The team ID.'),
        v.metadata({ examples: ['team_3oNwMKqLHqEBh02CTPsrbNbe'] }),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      from: v.pipe(
        v.string(),
        v.description('The origin of how the user joined.'),
        v.metadata({ examples: ['email'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the team the user joined.'),
        v.metadata({ examples: ['My Team'] }),
      ),
      slug: v.pipe(
        v.string(),
        v.description('The slug of the team the user joined.'),
        v.metadata({ examples: ['my-team'] }),
      ),
      teamId: v.pipe(
        v.string(),
        v.description('The ID of the team the user joined.'),
        v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
      ),
    }),
    v.description('Successfully joined a team.'),
  ),
})

export const deleteV1TeamsTeamIdMembersUidHandler = defineHandler({
  param: v.object({
    uid: v.pipe(
      v.string(),
      v.description('The user ID of the member.'),
      v.metadata({ examples: ['ndlgr43fadlPyCtREAqxxdyFK'] }),
    ),
    teamId: v.string(),
  }),
  response: v.object({ id: v.pipe(v.string(), v.description('ID of the team.')) }),
})

export const patchV1TeamsTeamIdMembersUidHandler = defineHandler({
  param: v.object({
    uid: v.pipe(
      v.string(),
      v.description('The ID of the member.'),
      v.metadata({ examples: ['ndfasllgPyCtREAqxxdyFKb'] }),
    ),
    teamId: v.string(),
  }),
  json: v.partial(
    v.object({
      confirmed: v.pipe(
        v.literal(true),
        v.description('Accept a user who requested access to the team.'),
        v.metadata({ examples: [true] }),
      ),
      joinedFrom: v.partial(v.strictObject({ ssoUserId: v.null() })),
      role: v.pipe(
        v.string(),
        v.description('The role in the team of the member.'),
        v.metadata({ examples: [['MEMBER', 'VIEWER']] }),
      ),
    }),
  ),
  response: v.object({ id: v.pipe(v.string(), v.description('ID of the team.')) }),
})

export const postV1TeamsTeamIdRequestHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: v.strictObject({
    joinedFrom: v.strictObject({
      commitId: v.optional(
        v.pipe(
          v.string(),
          v.description('The commit sha if the origin is a git provider.'),
          v.metadata({ examples: ['f498d25d8bd654b578716203be73084b31130cd7'] }),
        ),
      ),
      gitUserId: v.optional(
        v.pipe(
          v.union([v.string(), v.number()]),
          v.description('The ID of the Git account of the user who requests access.'),
          v.metadata({ examples: [103053343] }),
        ),
      ),
      gitUserLogin: v.optional(
        v.pipe(
          v.string(),
          v.description('The login name for the Git account of the user who requests access.'),
          v.metadata({ examples: ['jane-doe'] }),
        ),
      ),
      origin: v.pipe(
        v.picklist(['import', 'teams', 'github', 'gitlab', 'bitbucket', 'feedback']),
        v.description('The origin of the request.'),
        v.metadata({ examples: ['github'] }),
      ),
      repoId: v.optional(
        v.pipe(
          v.string(),
          v.description('The ID of the repository for the given Git provider.'),
          v.metadata({ examples: ['67753070'] }),
        ),
      ),
      repoPath: v.optional(
        v.pipe(
          v.string(),
          v.description('The path to the repository for the given Git provider.'),
          v.metadata({ examples: ['jane-doe/example'] }),
        ),
      ),
    }),
  }),
  response: v.object({
    accessRequestedAt: v.optional(v.number()),
    bitbucket: v.nullable(v.partial(v.object({ login: v.string() }))),
    confirmed: v.optional(v.boolean()),
    github: v.nullable(v.partial(v.object({ login: v.string() }))),
    gitlab: v.nullable(v.partial(v.object({ login: v.string() }))),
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
          'teams',
          'github',
          'gitlab',
          'bitbucket',
          'feedback',
          'mail',
          'link',
          'saml',
          'dsync',
        ]),
        repoId: v.optional(v.string()),
        repoPath: v.optional(v.string()),
        ssoConnectedAt: v.optional(v.number()),
        ssoUserId: v.optional(v.string()),
      }),
    ),
    teamName: v.string(),
    teamSlug: v.string(),
  }),
})

export const getV1TeamsTeamIdRequestUserIdHandler = defineHandler({
  param: v.object({ userId: v.string(), teamId: v.string() }),
  response: v.object({
    accessRequestedAt: v.pipe(
      v.number(),
      v.description('Timestamp in milliseconds when the user requested access to the team.'),
      v.metadata({ examples: [1588720733602] }),
    ),
    bitbucket: v.pipe(
      v.nullable(v.partial(v.object({ login: v.string() }))),
      v.description('Map of the connected Bitbucket account.'),
    ),
    confirmed: v.pipe(
      v.boolean(),
      v.description(
        "Current status of the membership. Will be `true` if confirmed, if pending it'll be `false`.",
      ),
      v.metadata({ examples: [false] }),
    ),
    github: v.pipe(
      v.nullable(v.partial(v.object({ login: v.string() }))),
      v.description('Map of the connected GitHub account.'),
    ),
    gitlab: v.pipe(
      v.nullable(v.partial(v.object({ login: v.string() }))),
      v.description('Map of the connected GitLab account.'),
    ),
    joinedFrom: v.pipe(
      v.object({
        commitId: v.optional(v.string()),
        dsyncConnectedAt: v.optional(v.number()),
        dsyncUserId: v.optional(v.string()),
        gitUserId: v.optional(v.union([v.string(), v.number()])),
        gitUserLogin: v.optional(v.string()),
        idpUserId: v.optional(v.string()),
        origin: v.picklist([
          'import',
          'mail',
          'link',
          'teams',
          'github',
          'gitlab',
          'bitbucket',
          'saml',
          'dsync',
          'feedback',
        ]),
        repoId: v.optional(v.string()),
        repoPath: v.optional(v.string()),
        ssoConnectedAt: v.optional(v.number()),
        ssoUserId: v.optional(v.string()),
      }),
      v.description('A map that describes the origin from where the user joined.'),
    ),
    teamName: v.pipe(
      v.string(),
      v.description('The name of the team.'),
      v.metadata({ examples: ['My Team'] }),
    ),
    teamSlug: v.pipe(
      v.string(),
      v.description('The slug of the team.'),
      v.metadata({ examples: ['my-team'] }),
    ),
  }),
})

export const deleteV1UserHandler = defineHandler({
  json: v.partial(
    v.strictObject({
      reasons: v.pipe(
        v.array(
          v.pipe(
            v.strictObject({
              description: v.pipe(
                v.string(),
                v.description('Description of the reason why the User account is being deleted.'),
              ),
              slug: v.pipe(
                v.string(),
                v.description(
                  'Idenitifier slug of the reason why the User account is being deleted.',
                ),
              ),
            }),
            v.description('An object describing the reason why the User account is being deleted.'),
          ),
        ),
        v.description(
          'Optional array of objects that describe the reason why the User account is being deleted.',
        ),
      ),
    }),
  ),
  response: v.object({
    email: v.pipe(
      v.string(),
      v.description('Email address of the User who has initiated deletion.'),
    ),
    id: v.pipe(
      v.string(),
      v.description('Unique identifier of the User who has initiated deletion.'),
    ),
    message: v.pipe(
      v.string(),
      v.description('User deletion progress status.'),
      v.metadata({ examples: ['Verification email sent'] }),
    ),
  }),
})

export const getV1WebhooksHandler = defineHandler({
  query: v.partial(
    v.object({ projectId: v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/)), teamId: v.string() }),
  ),
  response: v.union([
    v.array(
      v.object({
        createdAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the webhook was created in in milliseconds',
          ),
          v.metadata({ examples: [1567024758130] }),
        ),
        events: v.pipe(
          v.array(
            v.pipe(
              v.picklist([
                'domain.created',
                'deployment.created',
                'deployment.error',
                'deployment.canceled',
                'deployment.succeeded',
                'deployment.ready',
                'deployment.check-rerequested',
                'integration-configuration.permission-upgraded',
                'integration-configuration.removed',
                'integration-configuration.scope-change-confirmed',
                'project.created',
                'project.removed',
                'deployment-checks-completed',
                'deployment-ready',
                'deployment-prepared',
                'deployment-error',
                'deployment-check-rerequested',
                'deployment-canceled',
                'project-created',
                'project-removed',
                'domain-created',
                'deployment',
                'integration-configuration-permission-updated',
                'integration-configuration-removed',
                'integration-configuration-scope-change-confirmed',
              ]),
              v.description('The webhooks events'),
              v.metadata({ examples: ['deployment.created'] }),
            ),
          ),
          v.description('The webhooks events'),
          v.metadata({ examples: ['deployment.created'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The webhook id'),
          v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description('The unique ID of the team the webhook belongs to'),
          v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The ID of the projects the webhook is associated with'),
            v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
          ),
        ),
        projectsMetadata: v.nullable(
          v.array(
            v.object({
              framework: v.optional(
                v.nullable(
                  v.picklist([
                    'blitzjs',
                    'nextjs',
                    'gatsby',
                    'remix',
                    'astro',
                    'hexo',
                    'eleventy',
                    'docusaurus-2',
                    'docusaurus',
                    'preact',
                    'solidstart',
                    'dojo',
                    'ember',
                    'vue',
                    'scully',
                    'ionic-angular',
                    'angular',
                    'polymer',
                    'svelte',
                    'sveltekit',
                    'sveltekit-1',
                    'ionic-react',
                    'create-react-app',
                    'gridsome',
                    'umijs',
                    'sapper',
                    'saber',
                    'stencil',
                    'nuxtjs',
                    'redwoodjs',
                    'hugo',
                    'jekyll',
                    'brunch',
                    'middleman',
                    'zola',
                    'hydrogen',
                    'vite',
                    'vitepress',
                    'vuepress',
                    'parcel',
                    'sanity',
                  ]),
                ),
              ),
              id: v.string(),
              latestDeployment: v.optional(v.string()),
              name: v.string(),
            }),
          ),
        ),
        updatedAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the webhook was updated in in milliseconds',
          ),
          v.metadata({ examples: [1567024758130] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('A string with the URL of the webhook'),
          v.metadata({ examples: ['https://my-webhook.com'] }),
        ),
      }),
    ),
    v.array(
      v.object({
        createdAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the webhook was created in in milliseconds',
          ),
          v.metadata({ examples: [1567024758130] }),
        ),
        events: v.pipe(
          v.array(
            v.pipe(
              v.picklist([
                'domain.created',
                'deployment.created',
                'deployment.error',
                'deployment.canceled',
                'deployment.succeeded',
                'deployment.ready',
                'deployment.check-rerequested',
                'integration-configuration.permission-upgraded',
                'integration-configuration.removed',
                'integration-configuration.scope-change-confirmed',
                'project.created',
                'project.removed',
                'deployment-checks-completed',
                'deployment-ready',
                'deployment-prepared',
                'deployment-error',
                'deployment-check-rerequested',
                'deployment-canceled',
                'project-created',
                'project-removed',
                'domain-created',
                'deployment',
                'integration-configuration-permission-updated',
                'integration-configuration-removed',
                'integration-configuration-scope-change-confirmed',
              ]),
              v.description('The webhooks events'),
              v.metadata({ examples: ['deployment.created'] }),
            ),
          ),
          v.description('The webhooks events'),
          v.metadata({ examples: ['deployment.created'] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The webhook id'),
          v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description('The unique ID of the team the webhook belongs to'),
          v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
        ),
        projectIds: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('The ID of the projects the webhook is associated with'),
            v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
          ),
        ),
        updatedAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the webhook was updated in in milliseconds',
          ),
          v.metadata({ examples: [1567024758130] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('A string with the URL of the webhook'),
          v.metadata({ examples: ['https://my-webhook.com'] }),
        ),
      }),
    ),
  ]),
})

export const postV1WebhooksHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.strictObject({
    events: v.pipe(
      v.array(
        v.picklist([
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DomainCreate',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCreate',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentErro',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCancele',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentSucceede',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentRead',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.DeploymentCheckRerequeste',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationPermissionUpgrade',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationRemove',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.IntegrationConfigurationScopeChangeConfirme',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectCreate',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.ProjectRemove',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentChecksComplete',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentRead',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentPrepare',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentErro',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCheckRerequeste',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymentCancele',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectCreate',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyProjectRemove',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDomainCreate',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyDeploymen',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationPermissionUpdate',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationRemove',
          'mport("/vercel/path0/utils/webhooks/webhooks/types").WebhookName.LegacyIntegrationConfigurationScopeChangeConfirme',
        ]),
      ),
      v.minLength(1),
    ),
    projectIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
        v.minLength(1),
        v.maxLength(50),
      ),
    ),
    url: v.pipe(v.string(), v.url(), v.regex(/^https?:\/\//)),
  }),
  response: v.object({
    createdAt: v.pipe(
      v.number(),
      v.description('A number containing the date when the webhook was created in in milliseconds'),
      v.metadata({ examples: [1567024758130] }),
    ),
    events: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
            'domain.created',
            'deployment.created',
            'deployment.error',
            'deployment.canceled',
            'deployment.succeeded',
            'deployment.ready',
            'deployment.check-rerequested',
            'integration-configuration.permission-upgraded',
            'integration-configuration.removed',
            'integration-configuration.scope-change-confirmed',
            'project.created',
            'project.removed',
            'deployment-checks-completed',
            'deployment-ready',
            'deployment-prepared',
            'deployment-error',
            'deployment-check-rerequested',
            'deployment-canceled',
            'project-created',
            'project-removed',
            'domain-created',
            'deployment',
            'integration-configuration-permission-updated',
            'integration-configuration-removed',
            'integration-configuration-scope-change-confirmed',
          ]),
          v.description('The webhooks events'),
          v.metadata({ examples: ['deployment.created'] }),
        ),
      ),
      v.description('The webhooks events'),
      v.metadata({ examples: ['deployment.created'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The webhook id'),
      v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
    ),
    ownerId: v.pipe(
      v.string(),
      v.description('The unique ID of the team the webhook belongs to'),
      v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
    ),
    projectIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The ID of the projects the webhook is associated with'),
        v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
      ),
    ),
    secret: v.pipe(v.string(), v.description('The webhook secret used to sign the payload')),
    updatedAt: v.pipe(
      v.number(),
      v.description('A number containing the date when the webhook was updated in in milliseconds'),
      v.metadata({ examples: [1567024758130] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('A string with the URL of the webhook'),
      v.metadata({ examples: ['https://my-webhook.com'] }),
    ),
  }),
})

export const getV1WebhooksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    createdAt: v.pipe(
      v.number(),
      v.description('A number containing the date when the webhook was created in in milliseconds'),
      v.metadata({ examples: [1567024758130] }),
    ),
    events: v.pipe(
      v.array(
        v.pipe(
          v.picklist([
            'domain.created',
            'deployment.created',
            'deployment.error',
            'deployment.canceled',
            'deployment.succeeded',
            'deployment.ready',
            'deployment.check-rerequested',
            'integration-configuration.permission-upgraded',
            'integration-configuration.removed',
            'integration-configuration.scope-change-confirmed',
            'project.created',
            'project.removed',
            'deployment-checks-completed',
            'deployment-ready',
            'deployment-prepared',
            'deployment-error',
            'deployment-check-rerequested',
            'deployment-canceled',
            'project-created',
            'project-removed',
            'domain-created',
            'deployment',
            'integration-configuration-permission-updated',
            'integration-configuration-removed',
            'integration-configuration-scope-change-confirmed',
          ]),
          v.description('The webhooks events'),
          v.metadata({ examples: ['deployment.created'] }),
        ),
      ),
      v.description('The webhooks events'),
      v.metadata({ examples: ['deployment.created'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The webhook id'),
      v.metadata({ examples: ['account_hook_GflD6EYyo7F4ViYS'] }),
    ),
    ownerId: v.pipe(
      v.string(),
      v.description('The unique ID of the team the webhook belongs to'),
      v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
    ),
    projectIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The ID of the projects the webhook is associated with'),
        v.metadata({ examples: [['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB']] }),
      ),
    ),
    updatedAt: v.pipe(
      v.number(),
      v.description('A number containing the date when the webhook was updated in in milliseconds'),
      v.metadata({ examples: [1567024758130] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('A string with the URL of the webhook'),
      v.metadata({ examples: ['https://my-webhook.com'] }),
    ),
  }),
})

export const deleteV1WebhooksIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
})

export const postV10ProjectsIdOrNameEnvHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
      v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.union([
    v.object({
      gitBranch: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
          v.description('The git branch of the environment variable'),
          v.metadata({ examples: ['feature-1'] }),
        ),
      ),
      key: v.pipe(
        v.string(),
        v.description('The name of the environment variable'),
        v.metadata({ examples: ['API_URL'] }),
      ),
      target: v.pipe(
        v.array(
          v.picklist([
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
          ]),
        ),
        v.description('The target environment of the environment variable'),
        v.metadata({ examples: [['production', 'preview']] }),
      ),
      type: v.pipe(
        v.picklist(['system', 'secret', 'encrypted', 'plain', 'sensitive']),
        v.description('The type of environment variable'),
        v.metadata({ examples: ['plain'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the environment variable'),
        v.metadata({ examples: ['https://api.vercel.com'] }),
      ),
    }),
    v.array(
      v.object({
        gitBranch: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
            v.description('The git branch of the environment variable'),
            v.metadata({ examples: ['feature-1'] }),
          ),
        ),
        key: v.pipe(
          v.string(),
          v.description('The name of the environment variable'),
          v.metadata({ examples: ['API_URL'] }),
        ),
        target: v.pipe(
          v.array(
            v.picklist([
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ]),
          ),
          v.description('The target environment of the environment variable'),
          v.metadata({ examples: [['production', 'preview']] }),
        ),
        type: v.pipe(
          v.picklist(['system', 'secret', 'encrypted', 'plain', 'sensitive']),
          v.description('The type of environment variable'),
          v.metadata({ examples: ['plain'] }),
        ),
        value: v.pipe(
          v.string(),
          v.description('The value of the environment variable'),
          v.metadata({ examples: ['https://api.vercel.com'] }),
        ),
      }),
    ),
  ]),
  response: v.union([
    v.union([
      v.array(
        v.object({
          configurationId: v.optional(v.nullable(v.string())),
          createdAt: v.optional(v.number()),
          createdBy: v.optional(v.nullable(v.string())),
          decrypted: v.optional(
            v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          ),
          edgeConfigId: v.optional(v.nullable(v.string())),
          edgeConfigTokenId: v.optional(v.nullable(v.string())),
          gitBranch: v.optional(v.string()),
          id: v.optional(v.string()),
          key: v.string(),
          target: v.optional(
            v.union([
              v.array(
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ]),
          ),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.optional(v.number()),
          updatedBy: v.optional(v.nullable(v.string())),
          value: v.string(),
        }),
      ),
      v.partial(
        v.object({
          configurationId: v.nullable(v.string()),
          createdAt: v.number(),
          createdBy: v.nullable(v.string()),
          decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          edgeConfigId: v.nullable(v.string()),
          edgeConfigTokenId: v.nullable(v.string()),
          gitBranch: v.string(),
          id: v.string(),
          key: v.string(),
          system: v.boolean(),
          target: v.union([
            v.array(
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ),
            v.picklist([
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ]),
          ]),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.number(),
          updatedBy: v.nullable(v.string()),
          value: v.string(),
        }),
      ),
    ]),
    v.object({
      created: v.union([
        v.partial(
          v.object({
            configurationId: v.nullable(v.string()),
            createdAt: v.number(),
            createdBy: v.nullable(v.string()),
            decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
            edgeConfigId: v.nullable(v.string()),
            edgeConfigTokenId: v.nullable(v.string()),
            gitBranch: v.string(),
            id: v.string(),
            key: v.string(),
            system: v.boolean(),
            target: v.union([
              v.array(
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ),
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ]),
            type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: v.number(),
            updatedBy: v.nullable(v.string()),
            value: v.string(),
          }),
        ),
        v.array(
          v.partial(
            v.object({
              configurationId: v.nullable(v.string()),
              createdAt: v.number(),
              createdBy: v.nullable(v.string()),
              decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
              edgeConfigId: v.nullable(v.string()),
              edgeConfigTokenId: v.nullable(v.string()),
              gitBranch: v.string(),
              id: v.string(),
              key: v.string(),
              system: v.boolean(),
              target: v.union([
                v.array(
                  v.picklist([
                    'production',
                    'preview',
                    'development',
                    'preview',
                    'development',
                    'preview',
                    'development',
                  ]),
                ),
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ]),
              type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
              updatedAt: v.number(),
              updatedBy: v.nullable(v.string()),
              value: v.string(),
            }),
          ),
        ),
      ]),
      failed: v.array(
        v.object({
          error: v.object({
            action: v.optional(v.string()),
            code: v.string(),
            envVarId: v.optional(v.string()),
            envVarKey: v.optional(v.string()),
            gitBranch: v.optional(v.string()),
            key: v.optional(v.string()),
            link: v.optional(v.string()),
            message: v.string(),
            project: v.optional(v.string()),
            target: v.optional(
              v.union([
                v.array(
                  v.picklist([
                    'production',
                    'preview',
                    'development',
                    'preview',
                    'development',
                    'preview',
                    'development',
                  ]),
                ),
                v.picklist([
                  'production',
                  'preview',
                  'development',
                  'preview',
                  'development',
                  'preview',
                  'development',
                ]),
              ]),
            ),
            value: v.optional(
              v.union([
                v.string(),
                v.array(
                  v.picklist([
                    'production',
                    'preview',
                    'development',
                    'preview',
                    'development',
                    'preview',
                    'development',
                  ]),
                ),
              ]),
            ),
          }),
        }),
      ),
    }),
  ]),
})

export const getV11DeploymentsDeploymentIdBuildsHandler = defineHandler({
  param: v.object({
    deploymentId: v.pipe(v.string(), v.description('The deployment unique identifier')),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    builds: v.array(
      v.pipe(
        v.object({
          config: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  distDir: v.string(),
                  forceBuildIn: v.string(),
                  reuseWorkPathFrom: v.string(),
                  zeroConfig: v.boolean(),
                }),
              ),
              v.description("An object that contains the Build's configuration"),
              v.metadata({ examples: [{ zeroConfig: true }] }),
            ),
          ),
          copiedFrom: v.optional(v.string()),
          createdAt: v.optional(
            v.pipe(
              v.number(),
              v.description('The time at which the Build was created'),
              v.metadata({ examples: [1567071524208] }),
            ),
          ),
          createdIn: v.optional(
            v.pipe(
              v.string(),
              v.description('The region where the Build was first created'),
              v.metadata({ examples: ['sfo1'] }),
            ),
          ),
          deployedAt: v.optional(
            v.pipe(
              v.number(),
              v.description('The time at which the Build was deployed'),
              v.metadata({ examples: [1567071598563] }),
            ),
          ),
          deploymentId: v.pipe(
            v.string(),
            v.description('The unique identifier of the deployment'),
            v.metadata({ examples: ['dpl_BRGyoU2Jzzwx7myBnqv3xjRDD2GnHTwUWyFybnrUvjDD'] }),
          ),
          entrypoint: v.pipe(
            v.string(),
            v.description('The entrypoint of the deployment'),
            v.metadata({ examples: ['api/index.js'] }),
          ),
          fingerprint: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description(
                'If the Build uses the `@vercel/static` Runtime, it contains a hashed string of all outputs',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
          id: v.pipe(
            v.string(),
            v.description('The unique identifier of the Build'),
            v.metadata({ examples: ['bld_q5fj68jh7eewfe8'] }),
          ),
          output: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  digest: v.pipe(v.string(), v.description('The SHA1 of the file')),
                  edge: v.optional(
                    v.pipe(
                      v.nullable(
                        v.object({
                          regions: v.pipe(
                            v.nullable(v.array(v.string())),
                            v.description(
                              'The regions where the edge function will be invoked. Only exists if the edge function as a regional edge function, see: https://vercel.com/docs/concepts/edge-network/regions#setting-edge-function-regions',
                            ),
                          ),
                        }),
                      ),
                      v.description('Exists if the output is an edge function.'),
                    ),
                  ),
                  lambda: v.optional(
                    v.pipe(
                      v.nullable(
                        v.object({
                          deployedTo: v.array(v.string()),
                          functionName: v.string(),
                          layers: v.optional(v.array(v.string())),
                          memorySize: v.optional(v.number()),
                          timeout: v.optional(v.number()),
                        }),
                      ),
                      v.description(
                        'If the output is a Serverless Function, an object containing the name, location and memory size of the function',
                      ),
                    ),
                  ),
                  mode: v.pipe(v.number(), v.description('The POSIX file permissions')),
                  path: v.pipe(
                    v.string(),
                    v.description('The absolute path of the file or Serverless Function'),
                  ),
                  size: v.optional(
                    v.pipe(v.number(), v.description('The size of the file in bytes')),
                  ),
                  type: v.optional(
                    v.pipe(
                      v.picklist(['lambda', 'file', 'edge']),
                      v.description('The type of the output'),
                    ),
                  ),
                }),
                v.description(
                  'A list of outputs for the Build that can be either Serverless Functions or static files',
                ),
              ),
            ),
            v.description(
              'A list of outputs for the Build that can be either Serverless Functions or static files',
            ),
          ),
          readyState: v.pipe(
            v.picklist([
              'BUILDING',
              'ERROR',
              'INITIALIZING',
              'QUEUED',
              'READY',
              'CANCELED',
              'UPLOADING',
              'DEPLOYING',
              'ARCHIVED',
            ]),
            v.description(
              'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
            ),
            v.metadata({ examples: ['READY'] }),
          ),
          readyStateAt: v.optional(
            v.pipe(
              v.number(),
              v.description('The time at which the Build state was last modified'),
              v.metadata({ examples: [1567024758130] }),
            ),
          ),
          scheduledAt: v.optional(
            v.pipe(
              v.nullable(v.number()),
              v.description('The time at which the Build was scheduled to be built'),
              v.metadata({ examples: [1567024756543] }),
            ),
          ),
          use: v.optional(
            v.pipe(
              v.string(),
              v.description('The Runtime the Build used to generate the output'),
              v.metadata({ examples: ['@vercel/node'] }),
            ),
          ),
        }),
        v.description('An object representing a Build on Vercel'),
      ),
    ),
  }),
})

export const patchV12DeploymentsIdCancelHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the deployment.'),
      v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    alias: v.pipe(
      v.array(v.string()),
      v.description(
        'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
      ),
      v.metadata({ examples: [[]] }),
    ),
    aliasAssigned: v.pipe(
      v.boolean(),
      v.description(
        'A boolean that will be true when the aliases from the alias property were assigned successfully',
      ),
      v.metadata({ examples: [true] }),
    ),
    aliasAssignedAt: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
    aliasError: v.optional(
      v.pipe(
        v.nullable(v.object({ code: v.string(), message: v.string() })),
        v.description(
          'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    aliasFinal: v.optional(v.nullable(v.string())),
    aliasWarning: v.optional(
      v.nullable(
        v.object({
          action: v.optional(v.string()),
          code: v.string(),
          link: v.optional(v.string()),
          message: v.string(),
        }),
      ),
    ),
    automaticAliases: v.optional(v.array(v.string())),
    bootedAt: v.number(),
    build: v.object({
      env: v.pipe(
        v.array(v.string()),
        v.description(
          'The keys of the environment variables that were assigned during the build phase.',
        ),
        v.metadata({ examples: [['MY_ENV_VAR']] }),
      ),
    }),
    buildErrorAt: v.optional(v.number()),
    buildingAt: v.number(),
    builds: v.optional(
      v.array(
        v.object({
          config: v.optional(
            v.pipe(
              v.record(
                v.string(),
                v.pipe(
                  v.string(),
                  v.description("An object containing the deployment's metadata"),
                  v.metadata({ examples: [{ foo: 'bar' }] }),
                ),
              ),
              v.description("An object containing the deployment's metadata"),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
          ),
          src: v.optional(v.string()),
          use: v.string(),
        }),
      ),
    ),
    canceledAt: v.optional(v.number()),
    checksConclusion: v.optional(v.picklist(['succeeded', 'failed', 'skipped', 'canceled'])),
    checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
    createdAt: v.pipe(
      v.number(),
      v.description('A number containing the date when the deployment was created in milliseconds'),
      v.metadata({ examples: [1540257589405] }),
    ),
    createdIn: v.pipe(
      v.string(),
      v.description('The region where the deployment was first created'),
      v.metadata({ examples: ['sfo1'] }),
    ),
    creator: v.pipe(
      v.object({
        uid: v.pipe(
          v.string(),
          v.description('The ID of the user that created the deployment'),
          v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
        ),
        username: v.optional(
          v.pipe(
            v.string(),
            v.description('The username of the user that created the deployment'),
            v.metadata({ examples: ['john-doe'] }),
          ),
        ),
      }),
      v.description('Information about the deployment creator'),
    ),
    env: v.pipe(
      v.array(v.string()),
      v.description('The keys of the environment variables that were assigned during runtime'),
      v.metadata({ examples: [['MY_SECRET']] }),
    ),
    errorCode: v.optional(v.string()),
    errorLink: v.optional(v.string()),
    errorMessage: v.optional(v.nullable(v.string())),
    errorStep: v.optional(v.string()),
    functions: v.optional(
      v.pipe(
        v.nullable(
          v.record(
            v.string(),
            v.pipe(
              v.partial(
                v.object({
                  excludeFiles: v.string(),
                  includeFiles: v.string(),
                  maxDuration: v.number(),
                  memory: v.number(),
                  runtime: v.string(),
                }),
              ),
              v.description('An object used to configure your Serverless Functions'),
              v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
            ),
          ),
        ),
        v.description('An object used to configure your Serverless Functions'),
        v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
      ),
    ),
    gitRepo: v.optional(
      v.nullable(
        v.union([
          v.object({
            defaultBranch: v.string(),
            name: v.string(),
            namespace: v.string(),
            ownerType: v.picklist(['user', 'team']),
            path: v.string(),
            private: v.boolean(),
            projectId: v.number(),
            type: v.literal('gitlab'),
            url: v.string(),
          }),
          v.object({
            defaultBranch: v.string(),
            name: v.string(),
            org: v.string(),
            ownerType: v.picklist(['user', 'team']),
            path: v.string(),
            private: v.boolean(),
            repo: v.string(),
            repoId: v.number(),
            repoOwnerId: v.string(),
            type: v.literal('github'),
          }),
          v.object({
            defaultBranch: v.string(),
            name: v.string(),
            owner: v.string(),
            ownerType: v.picklist(['user', 'team']),
            path: v.string(),
            private: v.boolean(),
            repoUuid: v.string(),
            slug: v.string(),
            type: v.literal('bitbucket'),
            workspaceUuid: v.string(),
          }),
        ]),
      ),
    ),
    gitSource: v.optional(
      v.union([
        v.object({
          prId: v.optional(v.nullable(v.number())),
          ref: v.optional(v.nullable(v.string())),
          repoId: v.union([v.string(), v.number()]),
          sha: v.optional(v.string()),
          type: v.literal('github'),
        }),
        v.object({
          org: v.string(),
          prId: v.optional(v.nullable(v.number())),
          ref: v.optional(v.nullable(v.string())),
          repo: v.string(),
          sha: v.optional(v.string()),
          type: v.literal('github'),
        }),
        v.object({
          prId: v.optional(v.nullable(v.number())),
          projectId: v.union([v.string(), v.number()]),
          ref: v.optional(v.nullable(v.string())),
          sha: v.optional(v.string()),
          type: v.literal('gitlab'),
        }),
        v.object({
          prId: v.optional(v.nullable(v.number())),
          ref: v.optional(v.nullable(v.string())),
          repoUuid: v.string(),
          sha: v.optional(v.string()),
          type: v.literal('bitbucket'),
          workspaceUuid: v.optional(v.string()),
        }),
        v.object({
          owner: v.string(),
          prId: v.optional(v.nullable(v.number())),
          ref: v.optional(v.nullable(v.string())),
          sha: v.optional(v.string()),
          slug: v.string(),
          type: v.literal('bitbucket'),
        }),
        v.object({
          gitUrl: v.string(),
          ref: v.string(),
          sha: v.string(),
          type: v.literal('custom'),
        }),
        v.object({
          org: v.optional(v.string()),
          ref: v.string(),
          repo: v.optional(v.string()),
          repoId: v.number(),
          sha: v.string(),
          type: v.literal('github'),
        }),
        v.object({
          projectId: v.number(),
          ref: v.string(),
          sha: v.string(),
          type: v.literal('gitlab'),
        }),
        v.object({
          owner: v.optional(v.string()),
          ref: v.string(),
          repoUuid: v.string(),
          sha: v.string(),
          slug: v.optional(v.string()),
          type: v.literal('bitbucket'),
          workspaceUuid: v.string(),
        }),
      ]),
    ),
    id: v.pipe(
      v.string(),
      v.description('A string holding the unique ID of the deployment'),
      v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
    ),
    inspectorUrl: v.pipe(
      v.nullable(v.string()),
      v.description('Vercel URL to inspect the deployment.'),
      v.metadata({ examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'] }),
    ),
    isInConcurrentBuildsQueue: v.pipe(
      v.boolean(),
      v.description(
        'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
      ),
      v.metadata({ examples: [false] }),
    ),
    lambdas: v.optional(
      v.array(
        v.object({
          createdAt: v.optional(v.number()),
          entrypoint: v.optional(v.nullable(v.string())),
          id: v.string(),
          output: v.array(v.object({ functionName: v.string(), path: v.string() })),
          readyState: v.optional(v.picklist(['INITIALIZING', 'BUILDING', 'READY', 'ERROR'])),
          readyStateAt: v.optional(v.number()),
        }),
      ),
    ),
    meta: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.string(),
          v.description("An object containing the deployment's metadata"),
          v.metadata({ examples: [{ foo: 'bar' }] }),
        ),
      ),
      v.description("An object containing the deployment's metadata"),
      v.metadata({ examples: [{ foo: 'bar' }] }),
    ),
    monorepoManager: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('An monorepo manager that was used for the deployment'),
        v.metadata({ examples: ['turbo'] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the project associated with the deployment at the time that the deployment was created',
      ),
      v.metadata({ examples: ['my-project'] }),
    ),
    ownerId: v.pipe(
      v.string(),
      v.description('The unique ID of the user or team the deployment belongs to'),
      v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
    ),
    plan: v.pipe(
      v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
      v.description('The pricing plan the deployment was made under'),
      v.metadata({ examples: ['pro'] }),
    ),
    previewCommentsEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether or not preview comments are enabled for the deployment'),
        v.metadata({ examples: [false] }),
      ),
    ),
    projectId: v.pipe(
      v.string(),
      v.description('The ID of the project the deployment is associated with'),
      v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
    ),
    public: v.pipe(
      v.boolean(),
      v.description(
        'A boolean representing if the deployment is public or not. By default this is `false`',
      ),
      v.metadata({ examples: [false] }),
    ),
    readyState: v.pipe(
      v.picklist(['INITIALIZING', 'BUILDING', 'READY', 'ERROR', 'QUEUED', 'CANCELED']),
      v.description(
        'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
      ),
      v.metadata({ examples: ['READY'] }),
    ),
    regions: v.pipe(
      v.array(v.string()),
      v.description('The regions the deployment exists in'),
      v.metadata({ examples: [['sfo1']] }),
    ),
    routes: v.pipe(
      v.nullable(
        v.array(
          v.union([
            v.pipe(
              v.object({
                caseSensitive: v.optional(v.boolean()),
                check: v.optional(v.boolean()),
                continue: v.optional(v.boolean()),
                dest: v.optional(v.string()),
                has: v.optional(
                  v.array(
                    v.union([
                      v.object({ type: v.literal('host'), value: v.string() }),
                      v.object({
                        key: v.string(),
                        type: v.picklist(['header', 'cookie', 'query']),
                        value: v.optional(v.string()),
                      }),
                    ]),
                  ),
                ),
                headers: v.optional(v.record(v.string(), v.string())),
                important: v.optional(v.boolean()),
                locale: v.optional(
                  v.partial(
                    v.object({
                      cookie: v.string(),
                      redirect: v.pipe(
                        v.record(v.string(), v.string()),
                        v.description('Construct a type with a set of properties K of type T'),
                      ),
                    }),
                  ),
                ),
                methods: v.optional(v.array(v.string())),
                middleware: v.optional(
                  v.pipe(
                    v.number(),
                    v.description(
                      'A middleware index in the `middleware` key under the build result',
                    ),
                  ),
                ),
                middlewarePath: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                    ),
                  ),
                ),
                middlewareRawSrc: v.optional(
                  v.pipe(v.array(v.string()), v.description('The original middleware matchers.')),
                ),
                missing: v.optional(
                  v.array(
                    v.union([
                      v.object({ type: v.literal('host'), value: v.string() }),
                      v.object({
                        key: v.string(),
                        type: v.picklist(['header', 'cookie', 'query']),
                        value: v.optional(v.string()),
                      }),
                    ]),
                  ),
                ),
                override: v.optional(v.boolean()),
                src: v.string(),
                status: v.optional(v.number()),
              }),
              v.description(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
              v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
            ),
            v.pipe(
              v.object({
                dest: v.optional(v.string()),
                handle: v.picklist(['filesystem', 'hit', 'miss', 'rewrite', 'error', 'resource']),
                src: v.optional(v.string()),
                status: v.optional(v.number()),
              }),
              v.description(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
              v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
            ),
            v.pipe(
              v.object({ continue: v.boolean(), middleware: v.literal(0), src: v.string() }),
              v.description(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
              v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
            ),
          ]),
        ),
      ),
      v.description(
        'A list of routes objects used to rewrite paths to point towards other internal or external paths',
      ),
      v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
    ),
    source: v.optional(
      v.pipe(
        v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
        v.description('Where was the deployment created from'),
        v.metadata({ examples: ['cli'] }),
      ),
    ),
    target: v.optional(
      v.pipe(
        v.nullable(v.picklist(['staging', 'production'])),
        v.description(
          'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    team: v.optional(
      v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The ID of the team owner'),
            v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the team owner'),
            v.metadata({ examples: ['FSociety'] }),
          ),
          slug: v.pipe(
            v.string(),
            v.description('The slug of the team owner'),
            v.metadata({ examples: ['fsociety'] }),
          ),
        }),
        v.description('The team that owns the deployment if any'),
      ),
    ),
    type: v.literal('LAMBDAS'),
    url: v.pipe(
      v.string(),
      v.description('A string with the unique URL of the deployment'),
      v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
    ),
    userAliases: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'An array of domains that were provided by the user when creating the Deployment.',
        ),
        v.metadata({ examples: [['sub1.example.com', 'sub2.example.com']] }),
      ),
    ),
    version: v.pipe(
      v.literal(2),
      v.description('The platform version that was used to create the deployment.'),
      v.metadata({ examples: [2] }),
    ),
  }),
})

export const postV13DeploymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      forceNew: v.pipe(
        v.picklist(['0', '1']),
        v.description('Forces a new deployment even if there is a previous similar deployment'),
      ),
      skipAutoDetectionConfirmation: v.pipe(
        v.picklist(['0', '1']),
        v.description(
          'Allows to skip framework detection so the API would not fail to ask for confirmation',
        ),
      ),
      teamId: v.string(),
    }),
  ),
  json: v.strictObject({
    $schema: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Ignored. Can be set to get completions, validations and documentation in some editors.',
        ),
        v.metadata({ examples: [['https://openapi.vercel.sh/vercel.json']] }),
      ),
    ),
    alias: v.optional(
      v.pipe(
        v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(253))), v.maxLength(50)),
        v.description(
          'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
        ),
        v.metadata({ examples: [['example.vercel.app']] }),
      ),
    ),
    build: v.optional(
      v.pipe(
        v.partial(
          v.strictObject({
            env: v.pipe(
              v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(65536))),
              v.description(
                "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
              ),
              v.metadata({ examples: [{ A_SECRET: '@a-secret' }], deprecated: true }),
            ),
          }),
        ),
        v.description(
          'An object containing another object with information to be passed to the Build Process',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
    buildCommand: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The build command for this project. When `null` is used this value will be automatically detected',
        ),
      ),
    ),
    builds: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.strictObject({
              config: v.optional(
                v.pipe(
                  v.object({}),
                  v.description(
                    'Optionally, an object including arbitrary metadata to be passed to the Builder',
                  ),
                ),
              ),
              src: v.optional(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(4096)),
                  v.description(
                    'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
                  ),
                ),
              ),
              use: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(256)),
                v.description(
                  'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
                ),
              ),
            }),
          ),
          v.minLength(0),
          v.maxLength(128),
        ),
        v.description('A list of build descriptions whose src references valid source files.'),
        v.metadata({ deprecated: true }),
      ),
    ),
    cleanUrls: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
        ),
      ),
    ),
    crons: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              path: v.pipe(v.string(), v.regex(/^\/.*/), v.maxCodePoints(512)),
              schedule: v.pipe(v.string(), v.maxCodePoints(256)),
            }),
          ),
          v.maxLength(20),
        ),
        v.description('An array of cron jobs that should be created for production Deployments.'),
      ),
    ),
    deploymentId: v.optional(
      v.pipe(v.string(), v.description('An deployment id for an existing deployment to redeploy')),
    ),
    devCommand: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The dev command for this project. When `null` is used this value will be automatically detected',
        ),
      ),
    ),
    env: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(65536))),
        v.description(
          "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
        ),
        v.metadata({ examples: [{ A_SECRET: '@a-secret' }], deprecated: true }),
      ),
    ),
    files: v.optional(
      v.pipe(
        v.array(
          v.union([
            v.pipe(
              v.strictObject({
                data: v.pipe(
                  v.string(),
                  v.description(
                    'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
                  ),
                ),
                encoding: v.optional(
                  v.pipe(
                    v.picklist(['base64', 'utf-8']),
                    v.description(
                      'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
                    ),
                  ),
                ),
                file: v.pipe(
                  v.string(),
                  v.description('The file name including the whole path'),
                  v.metadata({ examples: ['folder/file.js'] }),
                ),
              }),
              v.description('Used in the case you want to inline a file inside the request'),
            ),
            v.pipe(
              v.strictObject({
                file: v.pipe(
                  v.string(),
                  v.description('The file path relative to the project root'),
                  v.metadata({ examples: ['folder/file.js'] }),
                ),
                sha: v.optional(
                  v.pipe(
                    v.string(),
                    v.description(
                      'The file contents hashed with SHA1, used to check the integrity',
                    ),
                  ),
                ),
                size: v.optional(
                  v.pipe(v.pipe(v.number(), v.integer()), v.description('The file size in bytes')),
                ),
              }),
              v.description(
                'Used in the case you want to reference a file that was already uploaded',
              ),
            ),
          ]),
        ),
        v.description('A list of objects with the files to be deployed'),
      ),
    ),
    framework: v.optional(
      v.pipe(
        v.nullable(
          v.picklist([
            'blitzjs',
            'nextjs',
            'gatsby',
            'remix',
            'astro',
            'hexo',
            'eleventy',
            'docusaurus-2',
            'docusaurus',
            'preact',
            'solidstart',
            'dojo',
            'ember',
            'vue',
            'scully',
            'ionic-angular',
            'angular',
            'polymer',
            'svelte',
            'sveltekit',
            'sveltekit-1',
            'ionic-react',
            'create-react-app',
            'gridsome',
            'umijs',
            'sapper',
            'saber',
            'stencil',
            'nuxtjs',
            'redwoodjs',
            'hugo',
            'jekyll',
            'brunch',
            'middleman',
            'zola',
            'hydrogen',
            'vite',
            'vitepress',
            'vuepress',
            'parcel',
            'sanity',
          ]),
        ),
        v.description(
          'The framework that is being used for this project. When `null` is used no framework is selected',
        ),
      ),
    ),
    functions: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.partial(
            v.strictObject({
              excludeFiles: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(256)),
                v.description(
                  'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                ),
              ),
              includeFiles: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(256)),
                v.description(
                  'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
                ),
              ),
              maxDuration: v.pipe(
                v.pipe(v.number(), v.minValue(1), v.maxValue(900)),
                v.description(
                  'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
                ),
              ),
              memory: v.pipe(
                v.pipe(v.number(), v.minValue(128), v.maxValue(3008)),
                v.description(
                  'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
                ),
              ),
              runtime: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(256)),
                v.description('The npm package name of a Runtime, including its version'),
              ),
            }),
          ),
        ),
        v.description(
          'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
        ),
        v.metadata({ examples: [{ 'src/pages/**': { maxDuration: 6, memory: 1024 } }] }),
      ),
    ),
    git: v.optional(
      v.partial(
        v.object({
          deploymentEnabled: v.pipe(
            v.union([v.boolean(), v.record(v.string(), v.boolean())]),
            v.description(
              'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
            ),
            v.metadata({ examples: [{ main: false }] }),
          ),
        }),
      ),
    ),
    gitMetadata: v.optional(
      v.pipe(
        v.strictObject({
          commitAuthorName: v.optional(
            v.pipe(
              v.string(),
              v.description('The name of the author of the commit'),
              v.metadata({ examples: ['kyliau'] }),
            ),
          ),
          commitMessage: v.optional(
            v.pipe(
              v.string(),
              v.description('The commit message'),
              v.metadata({
                examples: ['add method to measure Interaction to Next Paint (INP) (#36490)'],
              }),
            ),
          ),
          commitRef: v.optional(
            v.pipe(
              v.string(),
              v.description('The branch on which the commit was made'),
              v.metadata({ examples: ['main'] }),
            ),
          ),
          commitSha: v.optional(
            v.pipe(
              v.string(),
              v.description('The hash of the commit'),
              v.metadata({ examples: ['dc36199b2234c6586ebe05ec94078a895c707e29'] }),
            ),
          ),
          dirty: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Whether or not there have been modifications to the working tree since the latest commit',
              ),
              v.metadata({ examples: [true] }),
            ),
          ),
          remoteUrl: v.pipe(
            v.string(),
            v.description("The git repository's remote origin url"),
            v.metadata({ examples: ['https://github.com/vercel/next.js'] }),
          ),
        }),
        v.description('Populates initial git metadata for different git providers.'),
      ),
    ),
    gitSource: v.optional(
      v.pipe(
        v.union([
          v.object({
            ref: v.string(),
            repoId: v.union([v.number(), v.string()]),
            sha: v.optional(v.string()),
            type: v.literal('github'),
          }),
          v.object({
            org: v.string(),
            ref: v.string(),
            repo: v.string(),
            sha: v.optional(v.string()),
            type: v.literal('github'),
          }),
          v.object({
            projectId: v.union([v.number(), v.string()]),
            ref: v.string(),
            sha: v.optional(v.string()),
            type: v.literal('gitlab'),
          }),
          v.object({
            ref: v.string(),
            repoUuid: v.string(),
            sha: v.optional(v.string()),
            type: v.literal('bitbucket'),
            workspaceUuid: v.optional(v.string()),
          }),
          v.object({
            owner: v.string(),
            ref: v.string(),
            sha: v.optional(v.string()),
            slug: v.string(),
            type: v.literal('bitbucket'),
          }),
        ]),
        v.description(
          'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
        ),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.strictObject({
              has: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.union([
                        v.strictObject({
                          type: v.pipe(
                            v.literal('host'),
                            v.description('The type of request element to check'),
                          ),
                          value: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'A regular expression used to match the value. Named groups can be used in the destination',
                            ),
                          ),
                        }),
                        v.strictObject({
                          key: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'The name of the element contained in the particular type',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist(['header', 'cookie', 'query']),
                            v.description('The type of request element to check'),
                          ),
                          value: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                              v.description(
                                'A regular expression used to match the value. Named groups can be used in the destination',
                              ),
                            ),
                          ),
                        }),
                      ]),
                    ),
                    v.maxLength(16),
                  ),
                  v.description('An array of requirements that are needed to match'),
                ),
              ),
              headers: v.pipe(
                v.pipe(
                  v.array(
                    v.strictObject({
                      key: v.pipe(v.string(), v.maxCodePoints(4096)),
                      value: v.pipe(v.string(), v.maxCodePoints(4096)),
                    }),
                  ),
                  v.maxLength(1024),
                ),
                v.description('An array of key/value pairs representing each response header.'),
              ),
              missing: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.union([
                        v.strictObject({
                          type: v.pipe(
                            v.literal('host'),
                            v.description('The type of request element to check'),
                          ),
                          value: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'A regular expression used to match the value. Named groups can be used in the destination',
                            ),
                          ),
                        }),
                        v.strictObject({
                          key: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'The name of the element contained in the particular type',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist(['header', 'cookie', 'query']),
                            v.description('The type of request element to check'),
                          ),
                          value: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                              v.description(
                                'A regular expression used to match the value. Named groups can be used in the destination',
                              ),
                            ),
                          ),
                        }),
                      ]),
                    ),
                    v.maxLength(16),
                  ),
                  v.description('An array of requirements that are needed to match'),
                ),
              ),
              source: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(4096)),
                v.description(
                  'A pattern that matches each incoming pathname (excluding querystring)',
                ),
              ),
            }),
          ),
          v.maxLength(1024),
        ),
        v.description('A list of header definitions.'),
      ),
    ),
    ignoreCommand: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
    installCommand: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The install command for this project. When `null` is used this value will be automatically detected',
        ),
      ),
    ),
    meta: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(65536))),
        v.description(
          "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
        ),
        v.metadata({ examples: [{ foo: 'bar' }] }),
      ),
    ),
    monorepoManager: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('A string with the project name used in the deployment URL'),
      v.metadata({ examples: ['my-instant-deployment'] }),
    ),
    outputDirectory: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The output directory of the project. When `null` is used this value will be automatically detected',
        ),
      ),
    ),
    project: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
        ),
        v.metadata({ examples: ['my-deployment-project'] }),
      ),
    ),
    projectSettings: v.optional(
      v.pipe(
        v.partial(
          v.strictObject({
            buildCommand: v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
              v.description(
                'The build command for this project. When `null` is used this value will be automatically detected',
              ),
            ),
            commandForIgnoringBuildStep: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
            devCommand: v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
              v.description(
                'The dev command for this project. When `null` is used this value will be automatically detected',
              ),
            ),
            framework: v.pipe(
              v.nullable(
                v.picklist([
                  'blitzjs',
                  'nextjs',
                  'gatsby',
                  'remix',
                  'astro',
                  'hexo',
                  'eleventy',
                  'docusaurus-2',
                  'docusaurus',
                  'preact',
                  'solidstart',
                  'dojo',
                  'ember',
                  'vue',
                  'scully',
                  'ionic-angular',
                  'angular',
                  'polymer',
                  'svelte',
                  'sveltekit',
                  'sveltekit-1',
                  'ionic-react',
                  'create-react-app',
                  'gridsome',
                  'umijs',
                  'sapper',
                  'saber',
                  'stencil',
                  'nuxtjs',
                  'redwoodjs',
                  'hugo',
                  'jekyll',
                  'brunch',
                  'middleman',
                  'zola',
                  'hydrogen',
                  'vite',
                  'vitepress',
                  'vuepress',
                  'parcel',
                  'sanity',
                ]),
              ),
              v.description(
                'The framework that is being used for this project. When `null` is used no framework is selected',
              ),
            ),
            installCommand: v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
              v.description(
                'The install command for this project. When `null` is used this value will be automatically detected',
              ),
            ),
            outputDirectory: v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
              v.description(
                'The output directory of the project. When `null` is used this value will be automatically detected',
              ),
            ),
            rootDirectory: v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
              v.description(
                'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
              ),
            ),
            serverlessFunctionRegion: v.pipe(
              v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
              v.description('The region to deploy Serverless Functions in this project'),
            ),
            skipGitConnectDuringLink: v.pipe(
              v.boolean(),
              v.description(
                'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
              ),
              v.metadata({ deprecated: true }),
            ),
            sourceFilesOutsideRootDirectory: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if there are source files outside of the root directory, typically used for monorepos',
              ),
            ),
          }),
        ),
        v.description(
          'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
        ),
      ),
    ),
    public: v.optional(
      v.pipe(
        v.boolean(),
        v.description("Whether a deployment's source and logs are available publicly"),
      ),
    ),
    redirects: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.strictObject({
              destination: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(4096)),
                v.description(
                  'A location destination defined as an absolute pathname or external URL.',
                ),
              ),
              has: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.union([
                        v.strictObject({
                          type: v.pipe(
                            v.literal('host'),
                            v.description('The type of request element to check'),
                          ),
                          value: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'A regular expression used to match the value. Named groups can be used in the destination',
                            ),
                          ),
                        }),
                        v.strictObject({
                          key: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'The name of the element contained in the particular type',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist(['header', 'cookie', 'query']),
                            v.description('The type of request element to check'),
                          ),
                          value: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                              v.description(
                                'A regular expression used to match the value. Named groups can be used in the destination',
                              ),
                            ),
                          ),
                        }),
                      ]),
                    ),
                    v.maxLength(16),
                  ),
                  v.description('An array of requirements that are needed to match'),
                ),
              ),
              missing: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.union([
                        v.strictObject({
                          type: v.pipe(
                            v.literal('host'),
                            v.description('The type of request element to check'),
                          ),
                          value: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'A regular expression used to match the value. Named groups can be used in the destination',
                            ),
                          ),
                        }),
                        v.strictObject({
                          key: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'The name of the element contained in the particular type',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist(['header', 'cookie', 'query']),
                            v.description('The type of request element to check'),
                          ),
                          value: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                              v.description(
                                'A regular expression used to match the value. Named groups can be used in the destination',
                              ),
                            ),
                          ),
                        }),
                      ]),
                    ),
                    v.maxLength(16),
                  ),
                  v.description('An array of requirements that are needed to match'),
                ),
              ),
              permanent: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description(
                    'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
                  ),
                ),
              ),
              source: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(4096)),
                v.description(
                  'A pattern that matches each incoming pathname (excluding querystring).',
                ),
              ),
            }),
          ),
          v.maxLength(1024),
        ),
        v.description('A list of redirect definitions.'),
      ),
    ),
    regions: v.optional(
      v.pipe(
        v.pipe(
          v.array(v.pipe(v.string(), v.maxCodePoints(256))),
          v.minLength(1),
          v.maxLength(1000),
        ),
        v.description(
          "An array of the regions the deployment's Serverless Functions should be deployed to",
        ),
        v.metadata({ examples: [['sfo', 'bru']] }),
      ),
    ),
    rewrites: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.strictObject({
              destination: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(4096)),
                v.description('An absolute pathname to an existing resource or an external URL.'),
              ),
              has: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.union([
                        v.strictObject({
                          type: v.pipe(
                            v.literal('host'),
                            v.description('The type of request element to check'),
                          ),
                          value: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'A regular expression used to match the value. Named groups can be used in the destination',
                            ),
                          ),
                        }),
                        v.strictObject({
                          key: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'The name of the element contained in the particular type',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist(['header', 'cookie', 'query']),
                            v.description('The type of request element to check'),
                          ),
                          value: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                              v.description(
                                'A regular expression used to match the value. Named groups can be used in the destination',
                              ),
                            ),
                          ),
                        }),
                      ]),
                    ),
                    v.maxLength(16),
                  ),
                  v.description('An array of requirements that are needed to match'),
                ),
              ),
              missing: v.optional(
                v.pipe(
                  v.pipe(
                    v.array(
                      v.union([
                        v.strictObject({
                          type: v.pipe(
                            v.literal('host'),
                            v.description('The type of request element to check'),
                          ),
                          value: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'A regular expression used to match the value. Named groups can be used in the destination',
                            ),
                          ),
                        }),
                        v.strictObject({
                          key: v.pipe(
                            v.pipe(v.string(), v.maxCodePoints(4096)),
                            v.description(
                              'The name of the element contained in the particular type',
                            ),
                          ),
                          type: v.pipe(
                            v.picklist(['header', 'cookie', 'query']),
                            v.description('The type of request element to check'),
                          ),
                          value: v.optional(
                            v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                              v.description(
                                'A regular expression used to match the value. Named groups can be used in the destination',
                              ),
                            ),
                          ),
                        }),
                      ]),
                    ),
                    v.maxLength(16),
                  ),
                  v.description('An array of requirements that are needed to match'),
                ),
              ),
              source: v.pipe(
                v.pipe(v.string(), v.maxCodePoints(4096)),
                v.description(
                  'A pattern that matches each incoming pathname (excluding querystring).',
                ),
              ),
            }),
          ),
          v.maxLength(1024),
        ),
        v.description('A list of rewrite definitions.'),
      ),
    ),
    routes: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.union([
              v.strictObject({
                caseSensitive: v.optional(v.boolean()),
                check: v.optional(v.boolean()),
                continue: v.optional(v.boolean()),
                dest: v.optional(v.pipe(v.string(), v.maxCodePoints(4096))),
                has: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.union([
                          v.strictObject({
                            type: v.pipe(
                              v.literal('host'),
                              v.description('The type of request element to check'),
                            ),
                            value: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                              v.description(
                                'A regular expression used to match the value. Named groups can be used in the destination',
                              ),
                            ),
                          }),
                          v.strictObject({
                            key: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                              v.description(
                                'The name of the element contained in the particular type',
                              ),
                            ),
                            type: v.pipe(
                              v.picklist(['header', 'cookie', 'query']),
                              v.description('The type of request element to check'),
                            ),
                            value: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            ),
                          }),
                        ]),
                      ),
                      v.maxLength(16),
                    ),
                    v.description('An array of requirements that are needed to match'),
                  ),
                ),
                headers: v.optional(
                  v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(4096))),
                ),
                important: v.optional(v.boolean()),
                locale: v.optional(
                  v.pipe(
                    v.partial(
                      v.strictObject({
                        cookie: v.pipe(v.string(), v.maxCodePoints(4096)),
                        default: v.pipe(v.string(), v.maxCodePoints(4096)),
                        path: v.pipe(v.string(), v.maxCodePoints(4096)),
                        redirect: v.record(v.string(), v.pipe(v.string(), v.maxCodePoints(4096))),
                        value: v.pipe(v.string(), v.maxCodePoints(4096)),
                      }),
                    ),
                    v.check((input) => Object.keys(input).length >= 1),
                  ),
                ),
                methods: v.optional(
                  v.pipe(v.array(v.pipe(v.string(), v.maxCodePoints(32))), v.maxLength(10)),
                ),
                middleware: v.optional(v.number()),
                middlewarePath: v.optional(v.string()),
                middlewareRawSrc: v.optional(v.array(v.string())),
                missing: v.optional(
                  v.pipe(
                    v.pipe(
                      v.array(
                        v.union([
                          v.strictObject({
                            type: v.pipe(
                              v.literal('host'),
                              v.description('The type of request element to check'),
                            ),
                            value: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                              v.description(
                                'A regular expression used to match the value. Named groups can be used in the destination',
                              ),
                            ),
                          }),
                          v.strictObject({
                            key: v.pipe(
                              v.pipe(v.string(), v.maxCodePoints(4096)),
                              v.description(
                                'The name of the element contained in the particular type',
                              ),
                            ),
                            type: v.pipe(
                              v.picklist(['header', 'cookie', 'query']),
                              v.description('The type of request element to check'),
                            ),
                            value: v.optional(
                              v.pipe(
                                v.pipe(v.string(), v.maxCodePoints(4096)),
                                v.description(
                                  'A regular expression used to match the value. Named groups can be used in the destination',
                                ),
                              ),
                            ),
                          }),
                        ]),
                      ),
                      v.maxLength(16),
                    ),
                    v.description('An array of requirements that are needed to match'),
                  ),
                ),
                override: v.optional(v.boolean()),
                src: v.pipe(v.string(), v.maxCodePoints(4096)),
                status: v.optional(
                  v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(999)),
                ),
                user: v.optional(v.boolean()),
              }),
              v.strictObject({
                handle: v.picklist(['error', 'filesystem', 'hit', 'miss', 'resource', 'rewrite']),
              }),
            ]),
          ),
          v.maxLength(1024),
        ),
        v.description(
          'A list of routes objects used to rewrite paths to point towards other internal or external paths',
        ),
        v.metadata({
          examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]],
          deprecated: true,
        }),
      ),
    ),
    target: v.optional(
      v.pipe(
        v.picklist(['staging', 'production']),
        v.description(
          'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
        ),
      ),
    ),
    trailingSlash: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
        ),
      ),
    ),
    withLatestCommit: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
        ),
      ),
    ),
  }),
  response: v.pipe(
    v.object({
      alias: v.pipe(
        v.array(v.string()),
        v.description(
          'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
        ),
        v.metadata({ examples: [[]] }),
      ),
      aliasAssigned: v.pipe(
        v.boolean(),
        v.description(
          'A boolean that will be true when the aliases from the alias property were assigned successfully',
        ),
        v.metadata({ examples: [true] }),
      ),
      aliasAssignedAt: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
      aliasError: v.optional(
        v.pipe(
          v.nullable(v.object({ code: v.string(), message: v.string() })),
          v.description(
            'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      aliasFinal: v.optional(v.nullable(v.string())),
      aliasWarning: v.optional(
        v.nullable(
          v.object({
            action: v.optional(v.string()),
            code: v.string(),
            link: v.optional(v.string()),
            message: v.string(),
          }),
        ),
      ),
      automaticAliases: v.optional(v.array(v.string())),
      bootedAt: v.number(),
      build: v.object({
        env: v.pipe(
          v.array(v.string()),
          v.description(
            'The keys of the environment variables that were assigned during the build phase.',
          ),
          v.metadata({ examples: [['MY_ENV_VAR']] }),
        ),
      }),
      buildErrorAt: v.optional(v.number()),
      buildingAt: v.number(),
      builds: v.optional(v.array(v.object({}))),
      canceledAt: v.optional(v.number()),
      checksConclusion: v.optional(v.picklist(['succeeded', 'failed', 'skipped', 'canceled'])),
      checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
      createdAt: v.pipe(
        v.number(),
        v.description(
          'A number containing the date when the deployment was created in milliseconds',
        ),
        v.metadata({ examples: [1540257589405] }),
      ),
      createdIn: v.pipe(
        v.string(),
        v.description('The region where the deployment was first created'),
        v.metadata({ examples: ['sfo1'] }),
      ),
      creator: v.pipe(
        v.object({
          uid: v.pipe(
            v.string(),
            v.description('The ID of the user that created the deployment'),
            v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
          ),
          username: v.optional(
            v.pipe(
              v.string(),
              v.description('The username of the user that created the deployment'),
              v.metadata({ examples: ['john-doe'] }),
            ),
          ),
        }),
        v.description('Information about the deployment creator'),
      ),
      env: v.pipe(
        v.array(v.string()),
        v.description('The keys of the environment variables that were assigned during runtime'),
        v.metadata({ examples: [['MY_SECRET']] }),
      ),
      errorCode: v.optional(v.string()),
      errorLink: v.optional(v.string()),
      errorMessage: v.optional(v.nullable(v.string())),
      errorStep: v.optional(v.string()),
      functions: v.optional(
        v.pipe(
          v.nullable(
            v.record(
              v.string(),
              v.pipe(
                v.partial(
                  v.object({
                    excludeFiles: v.string(),
                    includeFiles: v.string(),
                    maxDuration: v.number(),
                    memory: v.number(),
                    runtime: v.string(),
                  }),
                ),
                v.description('An object used to configure your Serverless Functions'),
                v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
              ),
            ),
          ),
          v.description('An object used to configure your Serverless Functions'),
          v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
        ),
      ),
      gitRepo: v.optional(
        v.nullable(
          v.union([
            v.object({
              defaultBranch: v.string(),
              name: v.string(),
              namespace: v.string(),
              ownerType: v.picklist(['team', 'user']),
              path: v.string(),
              private: v.boolean(),
              projectId: v.number(),
              type: v.literal('gitlab'),
              url: v.string(),
            }),
            v.object({
              defaultBranch: v.string(),
              name: v.string(),
              org: v.string(),
              ownerType: v.picklist(['team', 'user']),
              path: v.string(),
              private: v.boolean(),
              repo: v.string(),
              repoId: v.number(),
              repoOwnerId: v.string(),
              type: v.literal('github'),
            }),
            v.object({
              defaultBranch: v.string(),
              name: v.string(),
              owner: v.string(),
              ownerType: v.picklist(['team', 'user']),
              path: v.string(),
              private: v.boolean(),
              repoUuid: v.string(),
              slug: v.string(),
              type: v.literal('bitbucket'),
              workspaceUuid: v.string(),
            }),
          ]),
        ),
      ),
      gitSource: v.optional(
        v.union([
          v.object({
            prId: v.optional(v.nullable(v.number())),
            ref: v.optional(v.nullable(v.string())),
            repoId: v.union([v.string(), v.number()]),
            sha: v.optional(v.string()),
            type: v.literal('github'),
          }),
          v.object({
            org: v.string(),
            prId: v.optional(v.nullable(v.number())),
            ref: v.optional(v.nullable(v.string())),
            repo: v.string(),
            sha: v.optional(v.string()),
            type: v.literal('github'),
          }),
          v.object({
            prId: v.optional(v.nullable(v.number())),
            projectId: v.union([v.string(), v.number()]),
            ref: v.optional(v.nullable(v.string())),
            sha: v.optional(v.string()),
            type: v.literal('gitlab'),
          }),
          v.object({
            prId: v.optional(v.nullable(v.number())),
            ref: v.optional(v.nullable(v.string())),
            repoUuid: v.string(),
            sha: v.optional(v.string()),
            type: v.literal('bitbucket'),
            workspaceUuid: v.optional(v.string()),
          }),
          v.object({
            owner: v.string(),
            prId: v.optional(v.nullable(v.number())),
            ref: v.optional(v.nullable(v.string())),
            sha: v.optional(v.string()),
            slug: v.string(),
            type: v.literal('bitbucket'),
          }),
          v.object({
            gitUrl: v.string(),
            ref: v.string(),
            sha: v.string(),
            type: v.literal('custom'),
          }),
          v.object({
            org: v.optional(v.string()),
            ref: v.string(),
            repo: v.optional(v.string()),
            repoId: v.number(),
            sha: v.string(),
            type: v.literal('github'),
          }),
          v.object({
            projectId: v.number(),
            ref: v.string(),
            sha: v.string(),
            type: v.literal('gitlab'),
          }),
          v.object({
            owner: v.optional(v.string()),
            ref: v.string(),
            repoUuid: v.string(),
            sha: v.string(),
            slug: v.optional(v.string()),
            type: v.literal('bitbucket'),
            workspaceUuid: v.string(),
          }),
        ]),
      ),
      id: v.pipe(
        v.string(),
        v.description('A string holding the unique ID of the deployment'),
        v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
      ),
      inspectorUrl: v.pipe(
        v.nullable(v.string()),
        v.description('Vercel URL to inspect the deployment.'),
        v.metadata({ examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'] }),
      ),
      isInConcurrentBuildsQueue: v.pipe(
        v.boolean(),
        v.description(
          'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
        ),
        v.metadata({ examples: [false] }),
      ),
      lambdas: v.optional(
        v.array(
          v.object({
            createdAt: v.optional(v.number()),
            entrypoint: v.optional(v.nullable(v.string())),
            id: v.string(),
            output: v.array(v.object({ functionName: v.string(), path: v.string() })),
            readyState: v.optional(v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'])),
            readyStateAt: v.optional(v.number()),
          }),
        ),
      ),
      meta: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description("An object containing the deployment's metadata"),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        v.description("An object containing the deployment's metadata"),
        v.metadata({ examples: [{ foo: 'bar' }] }),
      ),
      monorepoManager: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('An monorepo manager that was used for the deployment'),
          v.metadata({ examples: ['turbo'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The name of the project associated with the deployment at the time that the deployment was created',
        ),
        v.metadata({ examples: ['my-project'] }),
      ),
      ownerId: v.pipe(
        v.string(),
        v.description('The unique ID of the user or team the deployment belongs to'),
        v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
      ),
      plan: v.pipe(
        v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
        v.description('The pricing plan the deployment was made under'),
        v.metadata({ examples: ['pro'] }),
      ),
      previewCommentsEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether or not preview comments are enabled for the deployment'),
          v.metadata({ examples: [false] }),
        ),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('The ID of the project the deployment is associated with'),
        v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      ),
      public: v.pipe(
        v.boolean(),
        v.description(
          'A boolean representing if the deployment is public or not. By default this is `false`',
        ),
        v.metadata({ examples: [false] }),
      ),
      readyState: v.pipe(
        v.picklist(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED']),
        v.description(
          'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
        ),
        v.metadata({ examples: ['READY'] }),
      ),
      regions: v.pipe(
        v.array(v.string()),
        v.description('The regions the deployment exists in'),
        v.metadata({ examples: [['sfo1']] }),
      ),
      routes: v.pipe(
        v.nullable(
          v.array(
            v.union([
              v.pipe(
                v.object({
                  caseSensitive: v.optional(v.boolean()),
                  check: v.optional(v.boolean()),
                  continue: v.optional(v.boolean()),
                  dest: v.optional(v.string()),
                  has: v.optional(
                    v.array(
                      v.union([
                        v.object({ type: v.literal('host'), value: v.string() }),
                        v.object({
                          key: v.string(),
                          type: v.picklist(['header', 'cookie', 'query']),
                          value: v.optional(v.string()),
                        }),
                      ]),
                    ),
                  ),
                  headers: v.optional(v.record(v.string(), v.string())),
                  important: v.optional(v.boolean()),
                  locale: v.optional(
                    v.partial(
                      v.object({
                        cookie: v.string(),
                        redirect: v.pipe(
                          v.record(v.string(), v.string()),
                          v.description('Construct a type with a set of properties K of type T'),
                        ),
                      }),
                    ),
                  ),
                  methods: v.optional(v.array(v.string())),
                  middleware: v.optional(
                    v.pipe(
                      v.number(),
                      v.description(
                        'A middleware index in the `middleware` key under the build result',
                      ),
                    ),
                  ),
                  middlewarePath: v.optional(
                    v.pipe(
                      v.string(),
                      v.description(
                        'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                      ),
                    ),
                  ),
                  middlewareRawSrc: v.optional(
                    v.pipe(v.array(v.string()), v.description('The original middleware matchers.')),
                  ),
                  missing: v.optional(
                    v.array(
                      v.union([
                        v.object({ type: v.literal('host'), value: v.string() }),
                        v.object({
                          key: v.string(),
                          type: v.picklist(['header', 'cookie', 'query']),
                          value: v.optional(v.string()),
                        }),
                      ]),
                    ),
                  ),
                  override: v.optional(v.boolean()),
                  src: v.string(),
                  status: v.optional(v.number()),
                }),
                v.description(
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                ),
                v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
              ),
              v.pipe(
                v.object({
                  dest: v.optional(v.string()),
                  handle: v.picklist(['filesystem', 'hit', 'miss', 'rewrite', 'error', 'resource']),
                  src: v.optional(v.string()),
                  status: v.optional(v.number()),
                }),
                v.description(
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                ),
                v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
              ),
              v.pipe(
                v.object({ continue: v.boolean(), middleware: v.literal(0), src: v.string() }),
                v.description(
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                ),
                v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
              ),
            ]),
          ),
        ),
        v.description(
          'A list of routes objects used to rewrite paths to point towards other internal or external paths',
        ),
        v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
      ),
      source: v.optional(
        v.pipe(
          v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
          v.description('Where was the deployment created from'),
          v.metadata({ examples: ['cli'] }),
        ),
      ),
      target: v.optional(
        v.pipe(
          v.nullable(v.picklist(['production', 'staging'])),
          v.description(
            'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      team: v.optional(
        v.pipe(
          v.object({
            id: v.pipe(
              v.string(),
              v.description('The ID of the team owner'),
              v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
            ),
            name: v.pipe(
              v.string(),
              v.description('The name of the team owner'),
              v.metadata({ examples: ['FSociety'] }),
            ),
            slug: v.pipe(
              v.string(),
              v.description('The slug of the team owner'),
              v.metadata({ examples: ['fsociety'] }),
            ),
          }),
          v.description('The team that owns the deployment if any'),
        ),
      ),
      type: v.literal('LAMBDAS'),
      url: v.pipe(
        v.string(),
        v.description('A string with the unique URL of the deployment'),
        v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
      ),
      userAliases: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'An array of domains that were provided by the user when creating the Deployment.',
          ),
          v.metadata({ examples: [['sub1.example.com', 'sub2.example.com']] }),
        ),
      ),
      version: v.pipe(
        v.literal(2),
        v.description('The platform version that was used to create the deployment.'),
        v.metadata({ examples: [2] }),
      ),
    }),
    v.description('The successfully created deployment'),
  ),
})

export const getV13DeploymentsIdOrUrlHandler = defineHandler({
  param: v.object({
    idOrUrl: v.pipe(
      v.string(),
      v.description('The unique identifier or hostname of the deployment.'),
      v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
    ),
  }),
  query: v.partial(
    v.object({
      withGitRepoInfo: v.pipe(
        v.string(),
        v.description('Whether to add in gitRepo information.'),
        v.metadata({ examples: ['true'] }),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.union([
    v.pipe(
      v.object({
        alias: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
          ),
          v.metadata({ examples: [[]] }),
        ),
        aliasAssigned: v.pipe(
          v.boolean(),
          v.description(
            'A boolean that will be true when the aliases from the alias property were assigned successfully',
          ),
          v.metadata({ examples: [true] }),
        ),
        aliasAssignedAt: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
        aliasError: v.optional(
          v.pipe(
            v.nullable(v.object({ code: v.string(), message: v.string() })),
            v.description(
              'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        aliasFinal: v.optional(v.nullable(v.string())),
        aliasWarning: v.optional(
          v.nullable(
            v.object({
              action: v.optional(v.string()),
              code: v.string(),
              link: v.optional(v.string()),
              message: v.string(),
            }),
          ),
        ),
        automaticAliases: v.optional(v.array(v.string())),
        bootedAt: v.number(),
        build: v.object({
          env: v.pipe(
            v.array(v.string()),
            v.description(
              'The keys of the environment variables that were assigned during the build phase.',
            ),
            v.metadata({ examples: [['MY_ENV_VAR']] }),
          ),
        }),
        buildErrorAt: v.optional(v.number()),
        buildingAt: v.number(),
        builds: v.optional(v.array(v.object({}))),
        canceledAt: v.optional(v.number()),
        checksConclusion: v.optional(v.picklist(['succeeded', 'failed', 'skipped', 'canceled'])),
        checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
        createdAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the deployment was created in milliseconds',
          ),
          v.metadata({ examples: [1540257589405] }),
        ),
        createdIn: v.pipe(
          v.string(),
          v.description('The region where the deployment was first created'),
          v.metadata({ examples: ['sfo1'] }),
        ),
        creator: v.pipe(
          v.object({
            uid: v.pipe(
              v.string(),
              v.description('The ID of the user that created the deployment'),
              v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
            ),
            username: v.optional(
              v.pipe(
                v.string(),
                v.description('The username of the user that created the deployment'),
                v.metadata({ examples: ['john-doe'] }),
              ),
            ),
          }),
          v.description('Information about the deployment creator'),
        ),
        env: v.pipe(
          v.array(v.string()),
          v.description('The keys of the environment variables that were assigned during runtime'),
          v.metadata({ examples: [['MY_SECRET']] }),
        ),
        errorCode: v.optional(v.string()),
        errorLink: v.optional(v.string()),
        errorMessage: v.optional(v.nullable(v.string())),
        errorStep: v.optional(v.string()),
        functions: v.optional(
          v.pipe(
            v.nullable(
              v.record(
                v.string(),
                v.pipe(
                  v.partial(
                    v.object({
                      excludeFiles: v.string(),
                      includeFiles: v.string(),
                      maxDuration: v.number(),
                      memory: v.number(),
                      runtime: v.string(),
                    }),
                  ),
                  v.description('An object used to configure your Serverless Functions'),
                  v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
                ),
              ),
            ),
            v.description('An object used to configure your Serverless Functions'),
            v.metadata({ examples: [{ 'api/test.js': { memory: 3008 } }] }),
          ),
        ),
        gitRepo: v.optional(
          v.nullable(
            v.union([
              v.object({
                defaultBranch: v.string(),
                name: v.string(),
                namespace: v.string(),
                ownerType: v.picklist(['team', 'user']),
                path: v.string(),
                private: v.boolean(),
                projectId: v.number(),
                type: v.literal('gitlab'),
                url: v.string(),
              }),
              v.object({
                defaultBranch: v.string(),
                name: v.string(),
                org: v.string(),
                ownerType: v.picklist(['team', 'user']),
                path: v.string(),
                private: v.boolean(),
                repo: v.string(),
                repoId: v.number(),
                repoOwnerId: v.string(),
                type: v.literal('github'),
              }),
              v.object({
                defaultBranch: v.string(),
                name: v.string(),
                owner: v.string(),
                ownerType: v.picklist(['team', 'user']),
                path: v.string(),
                private: v.boolean(),
                repoUuid: v.string(),
                slug: v.string(),
                type: v.literal('bitbucket'),
                workspaceUuid: v.string(),
              }),
            ]),
          ),
        ),
        gitSource: v.optional(
          v.union([
            v.object({
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              repoId: v.union([v.string(), v.number()]),
              sha: v.optional(v.string()),
              type: v.literal('github'),
            }),
            v.object({
              org: v.string(),
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              repo: v.string(),
              sha: v.optional(v.string()),
              type: v.literal('github'),
            }),
            v.object({
              prId: v.optional(v.nullable(v.number())),
              projectId: v.union([v.string(), v.number()]),
              ref: v.optional(v.nullable(v.string())),
              sha: v.optional(v.string()),
              type: v.literal('gitlab'),
            }),
            v.object({
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              repoUuid: v.string(),
              sha: v.optional(v.string()),
              type: v.literal('bitbucket'),
              workspaceUuid: v.optional(v.string()),
            }),
            v.object({
              owner: v.string(),
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              sha: v.optional(v.string()),
              slug: v.string(),
              type: v.literal('bitbucket'),
            }),
            v.object({
              gitUrl: v.string(),
              ref: v.string(),
              sha: v.string(),
              type: v.literal('custom'),
            }),
            v.object({
              org: v.optional(v.string()),
              ref: v.string(),
              repo: v.optional(v.string()),
              repoId: v.number(),
              sha: v.string(),
              type: v.literal('github'),
            }),
            v.object({
              projectId: v.number(),
              ref: v.string(),
              sha: v.string(),
              type: v.literal('gitlab'),
            }),
            v.object({
              owner: v.optional(v.string()),
              ref: v.string(),
              repoUuid: v.string(),
              sha: v.string(),
              slug: v.optional(v.string()),
              type: v.literal('bitbucket'),
              workspaceUuid: v.string(),
            }),
          ]),
        ),
        id: v.pipe(
          v.string(),
          v.description('A string holding the unique ID of the deployment'),
          v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
        ),
        inspectorUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Vercel URL to inspect the deployment.'),
          v.metadata({ examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'] }),
        ),
        isInConcurrentBuildsQueue: v.pipe(
          v.boolean(),
          v.description(
            'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
          ),
          v.metadata({ examples: [false] }),
        ),
        lambdas: v.optional(
          v.array(
            v.object({
              createdAt: v.optional(v.number()),
              entrypoint: v.optional(v.nullable(v.string())),
              id: v.string(),
              output: v.array(v.object({ functionName: v.string(), path: v.string() })),
              readyState: v.optional(v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'])),
              readyStateAt: v.optional(v.number()),
            }),
          ),
        ),
        meta: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description("An object containing the deployment's metadata"),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
          ),
          v.description("An object containing the deployment's metadata"),
          v.metadata({ examples: [{ foo: 'bar' }] }),
        ),
        monorepoManager: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('An monorepo manager that was used for the deployment'),
            v.metadata({ examples: ['turbo'] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the project associated with the deployment at the time that the deployment was created',
          ),
          v.metadata({ examples: ['my-project'] }),
        ),
        ownerId: v.pipe(
          v.string(),
          v.description('The unique ID of the user or team the deployment belongs to'),
          v.metadata({ examples: ['ZspSRT4ljIEEmMHgoDwKWDei'] }),
        ),
        plan: v.pipe(
          v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
          v.description('The pricing plan the deployment was made under'),
          v.metadata({ examples: ['pro'] }),
        ),
        previewCommentsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not preview comments are enabled for the deployment'),
            v.metadata({ examples: [false] }),
          ),
        ),
        projectId: v.pipe(
          v.string(),
          v.description('The ID of the project the deployment is associated with'),
          v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        public: v.pipe(
          v.boolean(),
          v.description(
            'A boolean representing if the deployment is public or not. By default this is `false`',
          ),
          v.metadata({ examples: [false] }),
        ),
        readyState: v.pipe(
          v.picklist(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED']),
          v.description(
            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
          ),
          v.metadata({ examples: ['READY'] }),
        ),
        regions: v.pipe(
          v.array(v.string()),
          v.description('The regions the deployment exists in'),
          v.metadata({ examples: [['sfo1']] }),
        ),
        routes: v.pipe(
          v.nullable(
            v.array(
              v.union([
                v.pipe(
                  v.object({
                    caseSensitive: v.optional(v.boolean()),
                    check: v.optional(v.boolean()),
                    continue: v.optional(v.boolean()),
                    dest: v.optional(v.string()),
                    has: v.optional(
                      v.array(
                        v.union([
                          v.object({ type: v.literal('host'), value: v.string() }),
                          v.object({
                            key: v.string(),
                            type: v.picklist(['header', 'cookie', 'query']),
                            value: v.optional(v.string()),
                          }),
                        ]),
                      ),
                    ),
                    headers: v.optional(v.record(v.string(), v.string())),
                    important: v.optional(v.boolean()),
                    locale: v.optional(
                      v.partial(
                        v.object({
                          cookie: v.string(),
                          redirect: v.pipe(
                            v.record(v.string(), v.string()),
                            v.description('Construct a type with a set of properties K of type T'),
                          ),
                        }),
                      ),
                    ),
                    methods: v.optional(v.array(v.string())),
                    middleware: v.optional(
                      v.pipe(
                        v.number(),
                        v.description(
                          'A middleware index in the `middleware` key under the build result',
                        ),
                      ),
                    ),
                    middlewarePath: v.optional(
                      v.pipe(
                        v.string(),
                        v.description(
                          'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                        ),
                      ),
                    ),
                    middlewareRawSrc: v.optional(
                      v.pipe(
                        v.array(v.string()),
                        v.description('The original middleware matchers.'),
                      ),
                    ),
                    missing: v.optional(
                      v.array(
                        v.union([
                          v.object({ type: v.literal('host'), value: v.string() }),
                          v.object({
                            key: v.string(),
                            type: v.picklist(['header', 'cookie', 'query']),
                            value: v.optional(v.string()),
                          }),
                        ]),
                      ),
                    ),
                    override: v.optional(v.boolean()),
                    src: v.string(),
                    status: v.optional(v.number()),
                  }),
                  v.description(
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  ),
                  v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
                ),
                v.pipe(
                  v.object({
                    dest: v.optional(v.string()),
                    handle: v.picklist([
                      'filesystem',
                      'hit',
                      'miss',
                      'rewrite',
                      'error',
                      'resource',
                    ]),
                    src: v.optional(v.string()),
                    status: v.optional(v.number()),
                  }),
                  v.description(
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  ),
                  v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
                ),
                v.pipe(
                  v.object({ continue: v.boolean(), middleware: v.literal(0), src: v.string() }),
                  v.description(
                    'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                  ),
                  v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
                ),
              ]),
            ),
          ),
          v.description(
            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
          ),
          v.metadata({ examples: [[{ dest: 'https://docs.example.com', src: '/docs' }]] }),
        ),
        source: v.optional(
          v.pipe(
            v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
            v.description('Where was the deployment created from'),
            v.metadata({ examples: ['cli'] }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.nullable(v.picklist(['production', 'staging'])),
            v.description(
              'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        team: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the team owner'),
                v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the team owner'),
                v.metadata({ examples: ['FSociety'] }),
              ),
              slug: v.pipe(
                v.string(),
                v.description('The slug of the team owner'),
                v.metadata({ examples: ['fsociety'] }),
              ),
            }),
            v.description('The team that owns the deployment if any'),
          ),
        ),
        type: v.literal('LAMBDAS'),
        url: v.pipe(
          v.string(),
          v.description('A string with the unique URL of the deployment'),
          v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
        ),
        userAliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of domains that were provided by the user when creating the Deployment.',
            ),
            v.metadata({ examples: [['sub1.example.com', 'sub2.example.com']] }),
          ),
        ),
        version: v.pipe(
          v.literal(2),
          v.description('The platform version that was used to create the deployment.'),
          v.metadata({ examples: [2] }),
        ),
      }),
      v.description('The deployment including both public and private information'),
    ),
    v.pipe(
      v.object({
        alias: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
          ),
          v.metadata({ examples: [[]] }),
        ),
        aliasAssigned: v.pipe(
          v.boolean(),
          v.description(
            'A boolean that will be true when the aliases from the alias property were assigned successfully',
          ),
          v.metadata({ examples: [true] }),
        ),
        aliasError: v.optional(
          v.pipe(
            v.nullable(v.object({ code: v.string(), message: v.string() })),
            v.description(
              'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        aliasFinal: v.optional(v.nullable(v.string())),
        aliasWarning: v.optional(
          v.nullable(
            v.object({
              action: v.optional(v.string()),
              code: v.string(),
              link: v.optional(v.string()),
              message: v.string(),
            }),
          ),
        ),
        automaticAliases: v.optional(v.array(v.string())),
        bootedAt: v.number(),
        buildErrorAt: v.optional(v.number()),
        buildingAt: v.number(),
        canceledAt: v.optional(v.number()),
        checksConclusion: v.optional(v.picklist(['succeeded', 'failed', 'skipped', 'canceled'])),
        checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
        createdAt: v.pipe(
          v.number(),
          v.description(
            'A number containing the date when the deployment was created in milliseconds',
          ),
          v.metadata({ examples: [1540257589405] }),
        ),
        creator: v.pipe(
          v.object({
            uid: v.pipe(
              v.string(),
              v.description('The ID of the user that created the deployment'),
              v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
            ),
            username: v.optional(
              v.pipe(
                v.string(),
                v.description('The username of the user that created the deployment'),
                v.metadata({ examples: ['john-doe'] }),
              ),
            ),
          }),
          v.description('Information about the deployment creator'),
        ),
        errorCode: v.optional(v.string()),
        errorLink: v.optional(v.string()),
        errorMessage: v.optional(v.nullable(v.string())),
        errorStep: v.optional(v.string()),
        gitSource: v.optional(
          v.union([
            v.object({
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              repoId: v.union([v.string(), v.number()]),
              sha: v.optional(v.string()),
              type: v.literal('github'),
            }),
            v.object({
              org: v.string(),
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              repo: v.string(),
              sha: v.optional(v.string()),
              type: v.literal('github'),
            }),
            v.object({
              prId: v.optional(v.nullable(v.number())),
              projectId: v.union([v.string(), v.number()]),
              ref: v.optional(v.nullable(v.string())),
              sha: v.optional(v.string()),
              type: v.literal('gitlab'),
            }),
            v.object({
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              repoUuid: v.string(),
              sha: v.optional(v.string()),
              type: v.literal('bitbucket'),
              workspaceUuid: v.optional(v.string()),
            }),
            v.object({
              owner: v.string(),
              prId: v.optional(v.nullable(v.number())),
              ref: v.optional(v.nullable(v.string())),
              sha: v.optional(v.string()),
              slug: v.string(),
              type: v.literal('bitbucket'),
            }),
            v.object({
              gitUrl: v.string(),
              ref: v.string(),
              sha: v.string(),
              type: v.literal('custom'),
            }),
            v.object({
              org: v.optional(v.string()),
              ref: v.string(),
              repo: v.optional(v.string()),
              repoId: v.number(),
              sha: v.string(),
              type: v.literal('github'),
            }),
            v.object({
              projectId: v.number(),
              ref: v.string(),
              sha: v.string(),
              type: v.literal('gitlab'),
            }),
            v.object({
              owner: v.optional(v.string()),
              ref: v.string(),
              repoUuid: v.string(),
              sha: v.string(),
              slug: v.optional(v.string()),
              type: v.literal('bitbucket'),
              workspaceUuid: v.string(),
            }),
          ]),
        ),
        id: v.pipe(
          v.string(),
          v.description('A string holding the unique ID of the deployment'),
          v.metadata({ examples: ['dpl_89qyp1cskzkLrVicDaZoDbjyHuDJ'] }),
        ),
        lambdas: v.optional(
          v.array(
            v.object({
              createdAt: v.optional(v.number()),
              entrypoint: v.optional(v.nullable(v.string())),
              id: v.string(),
              output: v.array(v.object({ functionName: v.string(), path: v.string() })),
              readyState: v.optional(v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'READY'])),
              readyStateAt: v.optional(v.number()),
            }),
          ),
        ),
        meta: v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.string(),
              v.description("An object containing the deployment's metadata"),
              v.metadata({ examples: [{ foo: 'bar' }] }),
            ),
          ),
          v.description("An object containing the deployment's metadata"),
          v.metadata({ examples: [{ foo: 'bar' }] }),
        ),
        name: v.pipe(
          v.string(),
          v.description(
            'The name of the project associated with the deployment at the time that the deployment was created',
          ),
          v.metadata({ examples: ['my-project'] }),
        ),
        previewCommentsEnabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether or not preview comments are enabled for the deployment'),
            v.metadata({ examples: [false] }),
          ),
        ),
        public: v.pipe(
          v.boolean(),
          v.description(
            'A boolean representing if the deployment is public or not. By default this is `false`',
          ),
          v.metadata({ examples: [false] }),
        ),
        readyState: v.pipe(
          v.picklist(['QUEUED', 'BUILDING', 'ERROR', 'INITIALIZING', 'READY', 'CANCELED']),
          v.description(
            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
          ),
          v.metadata({ examples: ['READY'] }),
        ),
        regions: v.pipe(
          v.array(v.string()),
          v.description('The regions the deployment exists in'),
          v.metadata({ examples: [['sfo1']] }),
        ),
        source: v.optional(
          v.pipe(
            v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
            v.description('Where was the deployment created from'),
            v.metadata({ examples: ['cli'] }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.nullable(v.picklist(['production', 'staging'])),
            v.description(
              'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        team: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The ID of the team owner'),
                v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the team owner'),
                v.metadata({ examples: ['FSociety'] }),
              ),
              slug: v.pipe(
                v.string(),
                v.description('The slug of the team owner'),
                v.metadata({ examples: ['fsociety'] }),
              ),
            }),
            v.description('The team that owns the deployment if any'),
          ),
        ),
        type: v.literal('LAMBDAS'),
        url: v.pipe(
          v.string(),
          v.description('A string with the unique URL of the deployment'),
          v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
        ),
        userAliases: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'An array of domains that were provided by the user when creating the Deployment.',
            ),
            v.metadata({ examples: [['sub1.example.com', 'sub2.example.com']] }),
          ),
        ),
        version: v.pipe(
          v.literal(2),
          v.description('The platform version that was used to create the deployment.'),
          v.metadata({ examples: [2] }),
        ),
      }),
      v.description('The deployment including only public information'),
    ),
  ]),
})

export const deleteV13DeploymentsIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the deployment to be deleted'),
      v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
    ),
  }),
  query: v.partial(
    v.object({
      url: v.pipe(
        v.string(),
        v.description('A Deployment or Alias URL. In case it is passed, the ID will be ignored'),
        v.metadata({ examples: ['https://files-orcin-xi.vercel.app/'] }),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.object({
    state: v.pipe(
      v.literal('DELETED'),
      v.description('A constant with the final state of the deployment.'),
    ),
    uid: v.pipe(
      v.string(),
      v.description('The removed deployment ID.'),
      v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
    ),
  }),
})

export const deleteV2AliasesAliasIdHandler = defineHandler({
  param: v.object({
    aliasId: v.pipe(
      v.union([v.string()]),
      v.description('The ID or alias that will be removed'),
      v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({ status: v.literal('SUCCESS') }),
})

export const getV2DeploymentsIdOrUrlEventsHandler = defineHandler({
  param: v.object({
    idOrUrl: v.pipe(
      v.string(),
      v.description('The unique identifier or hostname of the deployment.'),
      v.metadata({ examples: ['dpl_5WJWYSyB7BpgTj3EuwF37WMRBXBtPQ2iTMJHJBJyRfd'] }),
    ),
  }),
  query: v.object({
    direction: v.pipe(
      v.optional(v.picklist(['backward', 'forward']), 'forward'),
      v.description('Order of the returned events based on the timestamp.'),
      v.metadata({ examples: ['backward'] }),
    ),
    follow: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        v.description('When enabled, this endpoint will return live events as they happen.'),
        v.metadata({ examples: [1] }),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          'Maximum number of events to return. Provide `-1` to return all available logs.',
        ),
        v.metadata({ examples: [100] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Deployment build ID.'),
        v.metadata({ examples: ['bld_cotnkcr76'] }),
      ),
    ),
    since: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Timestamp for when build logs should be pulled from.'),
        v.metadata({ examples: [1540095775941] }),
      ),
    ),
    until: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Timestamp for when the build logs should be pulled up until.'),
        v.metadata({ examples: [1540106318643] }),
      ),
    ),
    statusCode: v.optional(
      v.pipe(
        v.union([
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
          v.string(),
        ]),
        v.description('HTTP status code range to filter events by.'),
        v.metadata({ examples: ['5xx'] }),
      ),
    ),
    delimiter: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    builds: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', enum: [0, 1] }),
          v.transform((input) => Number(input)),
          v.union([v.literal(0), v.literal(1)]),
        ),
        v.metadata({ examples: [1] }),
      ),
    ),
    teamId: v.optional(v.string()),
  }),
  response: v.union([
    v.array(
      v.union([
        v.object({
          created: v.number(),
          payload: v.object({
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            serial: v.string(),
            text: v.optional(v.string()),
          }),
          type: v.literal('command'),
        }),
        v.object({
          created: v.number(),
          payload: v.object({
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            info: v.object({
              entrypoint: v.optional(v.string()),
              name: v.string(),
              path: v.optional(v.string()),
              step: v.optional(v.string()),
              type: v.string(),
            }),
            serial: v.string(),
          }),
          type: v.literal('deployment-state'),
        }),
        v.object({
          created: v.number(),
          payload: v.object({
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            info: v.object({
              entrypoint: v.optional(v.string()),
              name: v.string(),
              path: v.optional(v.string()),
              step: v.optional(v.string()),
              type: v.string(),
            }),
            serial: v.string(),
          }),
          type: v.literal('delimiter'),
        }),
        v.object({
          created: v.number(),
          payload: v.object({
            created: v.number(),
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            serial: v.string(),
            text: v.optional(v.string()),
          }),
          type: v.literal('exit'),
        }),
        v.object({
          created: v.number(),
          payload: v.object({
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            info: v.object({
              entrypoint: v.optional(v.string()),
              name: v.string(),
              path: v.optional(v.string()),
              step: v.optional(v.string()),
              type: v.string(),
            }),
            requestId: v.optional(v.string()),
            serial: v.string(),
            text: v.optional(v.string()),
          }),
          type: v.literal('middleware'),
        }),
        v.object({
          created: v.number(),
          payload: v.object({
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            info: v.object({
              entrypoint: v.optional(v.string()),
              name: v.string(),
              path: v.optional(v.string()),
              step: v.optional(v.string()),
              type: v.string(),
            }),
            requestId: v.optional(v.string()),
            serial: v.string(),
            statusCode: v.optional(v.number()),
            text: v.optional(v.string()),
          }),
          type: v.picklist([
            'delimiter',
            'command',
            'stdout',
            'stderr',
            'exit',
            'deployment-state',
            'middleware',
            'middleware-invocation',
            'edge-function-invocation',
            'fatal',
          ]),
        }),
      ]),
    ),
    v.union([
      v.object({
        created: v.number(),
        payload: v.object({
          date: v.number(),
          deploymentId: v.string(),
          id: v.string(),
          serial: v.string(),
          text: v.optional(v.string()),
        }),
        type: v.literal('command'),
      }),
      v.object({
        created: v.number(),
        payload: v.object({
          date: v.number(),
          deploymentId: v.string(),
          id: v.string(),
          info: v.object({
            entrypoint: v.optional(v.string()),
            name: v.string(),
            path: v.optional(v.string()),
            step: v.optional(v.string()),
            type: v.string(),
          }),
          serial: v.string(),
        }),
        type: v.literal('deployment-state'),
      }),
      v.object({
        created: v.number(),
        payload: v.object({
          date: v.number(),
          deploymentId: v.string(),
          id: v.string(),
          info: v.object({
            entrypoint: v.optional(v.string()),
            name: v.string(),
            path: v.optional(v.string()),
            step: v.optional(v.string()),
            type: v.string(),
          }),
          serial: v.string(),
        }),
        type: v.literal('delimiter'),
      }),
      v.object({
        created: v.number(),
        payload: v.object({
          created: v.number(),
          date: v.number(),
          deploymentId: v.string(),
          id: v.string(),
          serial: v.string(),
          text: v.optional(v.string()),
        }),
        type: v.literal('exit'),
      }),
      v.object({
        created: v.number(),
        payload: v.object({
          date: v.number(),
          deploymentId: v.string(),
          id: v.string(),
          info: v.object({
            entrypoint: v.optional(v.string()),
            name: v.string(),
            path: v.optional(v.string()),
            step: v.optional(v.string()),
            type: v.string(),
          }),
          requestId: v.optional(v.string()),
          serial: v.string(),
          text: v.optional(v.string()),
        }),
        type: v.literal('middleware'),
      }),
      v.object({
        created: v.number(),
        payload: v.object({
          date: v.number(),
          deploymentId: v.string(),
          id: v.string(),
          info: v.object({
            entrypoint: v.optional(v.string()),
            name: v.string(),
            path: v.optional(v.string()),
            step: v.optional(v.string()),
            type: v.string(),
          }),
          requestId: v.optional(v.string()),
          serial: v.string(),
          statusCode: v.optional(v.number()),
          text: v.optional(v.string()),
        }),
        type: v.picklist([
          'delimiter',
          'command',
          'stdout',
          'stderr',
          'exit',
          'deployment-state',
          'middleware',
          'middleware-invocation',
          'edge-function-invocation',
          'fatal',
        ]),
      }),
      v.union([
        v.object({}),
        v.object({
          created: v.number(),
          payload: v.object({
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            serial: v.string(),
            text: v.optional(v.string()),
          }),
          type: v.literal('command'),
        }),
        v.object({
          created: v.number(),
          payload: v.object({
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            info: v.object({
              entrypoint: v.optional(v.string()),
              name: v.string(),
              path: v.optional(v.string()),
              step: v.optional(v.string()),
              type: v.string(),
            }),
            serial: v.string(),
          }),
          type: v.literal('deployment-state'),
        }),
        v.object({
          created: v.number(),
          payload: v.object({
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            info: v.object({
              entrypoint: v.optional(v.string()),
              name: v.string(),
              path: v.optional(v.string()),
              step: v.optional(v.string()),
              type: v.string(),
            }),
            serial: v.string(),
          }),
          type: v.literal('delimiter'),
        }),
        v.object({
          created: v.number(),
          payload: v.object({
            created: v.number(),
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            serial: v.string(),
            text: v.optional(v.string()),
          }),
          type: v.literal('exit'),
        }),
        v.object({
          created: v.number(),
          payload: v.object({
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            info: v.object({
              entrypoint: v.optional(v.string()),
              name: v.string(),
              path: v.optional(v.string()),
              step: v.optional(v.string()),
              type: v.string(),
            }),
            requestId: v.optional(v.string()),
            serial: v.string(),
            text: v.optional(v.string()),
          }),
          type: v.literal('middleware'),
        }),
        v.object({
          created: v.number(),
          payload: v.object({
            date: v.number(),
            deploymentId: v.string(),
            id: v.string(),
            info: v.object({
              entrypoint: v.optional(v.string()),
              name: v.string(),
              path: v.optional(v.string()),
              step: v.optional(v.string()),
              type: v.string(),
            }),
            requestId: v.optional(v.string()),
            serial: v.string(),
            statusCode: v.optional(v.number()),
            text: v.optional(v.string()),
          }),
          type: v.picklist([
            'delimiter',
            'command',
            'stdout',
            'stderr',
            'exit',
            'deployment-state',
            'middleware',
            'middleware-invocation',
            'edge-function-invocation',
            'fatal',
          ]),
        }),
      ]),
    ]),
  ]),
})

export const getV2DeploymentsIdAliasesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.string(),
      v.description('The ID of the deployment the aliases should be listed for'),
      v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    aliases: v.pipe(
      v.array(
        v.pipe(
          v.object({
            alias: v.pipe(
              v.string(),
              v.description(
                'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
              ),
              v.metadata({ examples: ['my-alias.vercel.app'] }),
            ),
            created: v.pipe(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
              v.description('The date when the alias was created'),
              v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
            ),
            protectionBypass: v.optional(
              v.pipe(
                v.record(v.string(), v.string()),
                v.description('Construct a type with a set of properties K of type T'),
              ),
            ),
            redirect: v.optional(
              v.pipe(
                v.nullable(v.string()),
                v.description(
                  'Target destination domain for redirect when the alias is a redirect',
                ),
              ),
            ),
            uid: v.pipe(
              v.string(),
              v.description('The unique identifier of the alias'),
              v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
            ),
          }),
          v.description('A list of the aliases assigned to the deployment'),
        ),
      ),
      v.description('A list of the aliases assigned to the deployment'),
    ),
  }),
})

export const postV2DeploymentsIdAliasesHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.union([v.string()]),
      v.description('The ID of the deployment the aliases should be listed for'),
      v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.partial(
    v.object({
      alias: v.pipe(
        v.string(),
        v.description('The alias we want to assign to the deployment defined in the URL'),
        v.metadata({ examples: ['my-alias.vercel.app'] }),
      ),
      redirect: v.pipe(
        v.nullable(v.string()),
        v.description(
          'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  response: v.object({
    alias: v.pipe(
      v.string(),
      v.description('The assigned alias name'),
      v.metadata({ examples: ['my-alias.vercel.app'] }),
    ),
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the alias was created'),
      v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
    ),
    oldDeploymentId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description(
          'The unique identifier of the previously aliased deployment, only received when the alias was used before',
        ),
        v.metadata({ examples: ['dpl_FjvFJncQHQcZMznrUm9EoB8sFuPa'] }),
      ),
    ),
    uid: v.pipe(
      v.string(),
      v.description('The unique identifier of the alias'),
      v.metadata({ examples: ['2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
    ),
  }),
})

export const postV2DomainsDomainRecordsHandler = defineHandler({
  param: v.object({
    domain: v.pipe(
      v.string(),
      v.description('The domain used to create the DNS record.'),
      v.metadata({ examples: ['example.com'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.union([
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('A subdomain name or an empty string for the root domain.'),
        v.metadata({ examples: ['subdomain'] }),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
          v.description(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      type: v.pipe(v.literal('A'), v.description('Must be of type `A`.')),
      value: v.pipe(
        v.pipe(v.string(), v.ipv4()),
        v.description('The record value must be a valid IPv4 address.'),
        v.metadata({ examples: ['192.0.2.42'] }),
      ),
    }),
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('A subdomain name or an empty string for the root domain.'),
        v.metadata({ examples: ['subdomain'] }),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
          v.description(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      type: v.pipe(v.literal('AAAA'), v.description('Must be of type `AAAA`.')),
      value: v.pipe(
        v.pipe(v.string(), v.ipv6()),
        v.description('An AAAA record pointing to an IPv6 address.'),
        v.metadata({ examples: ['2001:DB8::42'] }),
      ),
    }),
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('A subdomain name or an empty string for the root domain.'),
        v.metadata({ examples: ['subdomain'] }),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
          v.description(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      type: v.pipe(v.literal('ALIAS'), v.description('Must be of type `ALIAS`.')),
      value: v.pipe(
        v.string(),
        v.description(
          'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
        ),
        v.metadata({ examples: ['cname.vercel-dns.com'] }),
      ),
    }),
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('A subdomain name or an empty string for the root domain.'),
        v.metadata({ examples: ['subdomain'] }),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
          v.description(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      type: v.pipe(v.literal('CAA'), v.description('Must be of type `CAA`.')),
      value: v.pipe(
        v.string(),
        v.description(
          'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
        ),
        v.metadata({ examples: ['0 issue \\"letsencrypt.org\\"'] }),
      ),
    }),
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('A subdomain name or an empty string for the root domain.'),
        v.metadata({ examples: ['subdomain'] }),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
          v.description(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      type: v.pipe(v.literal('CNAME'), v.description('Must be of type `CNAME`.')),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('A CNAME record mapping to another domain name.'),
          v.metadata({ examples: ['cname.vercel-dns.com'] }),
        ),
      ),
    }),
    v.strictObject({
      mxPriority: v.pipe(
        v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
        v.metadata({ examples: [10] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('A subdomain name or an empty string for the root domain.'),
        v.metadata({ examples: ['subdomain'] }),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
          v.description(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      type: v.pipe(v.literal('MX'), v.description('Must be of type `MX`.')),
      value: v.pipe(
        v.string(),
        v.description(
          'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
        ),
        v.metadata({ examples: ['10 mail.example.com.'] }),
      ),
    }),
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('A subdomain name or an empty string for the root domain.'),
      ),
      srv: v.strictObject({
        port: v.union([
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
            v.metadata({ examples: [5000] }),
          ),
          v.null(),
        ]),
        priority: v.union([
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
            v.metadata({ examples: [10] }),
          ),
          v.null(),
        ]),
        target: v.optional(v.pipe(v.string(), v.metadata({ examples: ['host.example.com'] }))),
        weight: v.union([
          v.pipe(
            v.pipe(v.number(), v.minValue(0), v.maxValue(65535)),
            v.metadata({ examples: [10] }),
          ),
          v.null(),
        ]),
      }),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
          v.description(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      type: v.pipe(v.literal('SRV'), v.description('Must be of type `SRV`.')),
    }),
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('A subdomain name or an empty string for the root domain.'),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
          v.description(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      type: v.pipe(v.literal('TXT'), v.description('Must be of type `TXT`.')),
      value: v.pipe(
        v.string(),
        v.description('A TXT record containing arbitrary text.'),
        v.metadata({ examples: ['hello'] }),
      ),
    }),
    v.strictObject({
      name: v.pipe(
        v.string(),
        v.description('A subdomain name.'),
        v.metadata({ examples: ['subdomain'] }),
      ),
      ttl: v.optional(
        v.pipe(
          v.pipe(v.number(), v.minValue(60), v.maxValue(2147483647)),
          v.description(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          v.metadata({ examples: [60] }),
        ),
      ),
      type: v.pipe(v.literal('NS'), v.description('Must be of type `NS`.')),
      value: v.optional(
        v.pipe(
          v.string(),
          v.description('An NS domain value.'),
          v.metadata({ examples: ['ns1.example.com'] }),
        ),
      ),
    }),
  ]),
  response: v.union([
    v.object({ uid: v.string(), updated: v.number() }),
    v.object({
      uid: v.pipe(
        v.string(),
        v.description('The id of the newly created DNS record'),
        v.metadata({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] }),
      ),
    }),
  ]),
})

export const deleteV2DomainsDomainRecordsRecordIdHandler = defineHandler({
  param: v.object({
    domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })),
    recordId: v.pipe(v.string(), v.metadata({ examples: ['rec_V0fra8eEgQwEpFhYG2vTzC3K'] })),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({}),
})

export const postV2FilesHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  header: v.partial(
    v.object({
      'content-length': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('The file size in bytes'),
      ),
      'x-vercel-digest': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40)),
        v.description('The file SHA1 used to check the integrity'),
      ),
      'x-now-digest': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(40)),
        v.description('The file SHA1 used to check the integrity'),
        v.metadata({ deprecated: true }),
      ),
      'x-now-size': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('The file size as an alternative to `Content-Length`'),
        v.metadata({ deprecated: true }),
      ),
    }),
  ),
  response: v.union([
    v.object({
      urls: v.pipe(
        v.array(v.string()),
        v.description('Array of URLs where the file was updated'),
        v.metadata({ examples: [['example-upload.aws.com']] }),
      ),
    }),
    v.object({}),
  ]),
})

export const getV2IntegrationsLogDrainsHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.array(
    v.object({
      branch: v.optional(
        v.pipe(
          v.string(),
          v.description('The branch regexp of log drain'),
          v.metadata({ examples: ['feature/*'] }),
        ),
      ),
      clientId: v.optional(
        v.pipe(
          v.string(),
          v.description('The oauth2 client application id that created this log drain'),
          v.metadata({ examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'] }),
        ),
      ),
      configurationId: v.optional(
        v.pipe(
          v.string(),
          v.description('The client configuration this log drain was created with'),
          v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
        ),
      ),
      createdAt: v.pipe(
        v.number(),
        v.description('A timestamp that tells you when the log drain was created'),
        v.metadata({ examples: [1558531915505] }),
      ),
      createdFrom: v.optional(
        v.pipe(
          v.picklist(['self-served', 'integration']),
          v.description('Whether the log drain was created by an integration or by a user'),
          v.metadata({ examples: ['integration'] }),
        ),
      ),
      deliveryFormat: v.optional(
        v.pipe(
          v.picklist(['json', 'ndjson', 'syslog']),
          v.description('The delivery log format'),
          v.metadata({ examples: ['json'] }),
        ),
      ),
      environment: v.optional(
        v.pipe(
          v.picklist(['production', 'preview']),
          v.description('The environment of log drain'),
          v.metadata({ examples: ['production'] }),
        ),
      ),
      headers: v.optional(
        v.pipe(
          v.record(v.string(), v.string()),
          v.description('Construct a type with a set of properties K of type T'),
          v.metadata({ examples: ['{"Authorization": "Bearer 123"}'] }),
        ),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the log drain. Always prefixed with `ld_`'),
        v.metadata({ examples: ['ld_nBuA7zCID8g4QZ8g'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the log drain'),
        v.metadata({ examples: ['My first log drain'] }),
      ),
      ownerId: v.pipe(
        v.string(),
        v.description('The identifier of the team or user whose events will trigger the log drain'),
        v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
      ),
      projectId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
        ),
      ),
      projectIds: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description('The identifier of the projects this log drain is associated with'),
          v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
        ),
      ),
      sources: v.optional(
        v.pipe(
          v.array(
            v.pipe(
              v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
              v.description(
                'The sources from which logs are currently being delivered to this log drain.',
              ),
              v.metadata({ examples: [['build', 'edge']] }),
            ),
          ),
          v.description(
            'The sources from which logs are currently being delivered to this log drain.',
          ),
          v.metadata({ examples: [['build', 'edge']] }),
        ),
      ),
      type: v.pipe(
        v.picklist(['json', 'ndjson', 'syslog']),
        v.description('The type of log format'),
        v.metadata({ examples: ['json'] }),
      ),
      url: v.pipe(
        v.string(),
        v.description('The URL to call when logs are generated'),
        v.metadata({ examples: ['https://example.com/log-drain'] }),
      ),
    }),
  ),
})

export const postV2IntegrationsLogDrainsHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.object({
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description('The branch regexp of log drain'),
        v.metadata({ examples: ['feature/*'] }),
      ),
    ),
    deliveryFormat: v.optional(
      v.pipe(
        v.picklist(['json', 'ndjson', 'syslog']),
        v.description('The delivery log format'),
        v.metadata({ examples: ['json'] }),
      ),
    ),
    environment: v.optional(
      v.pipe(
        v.picklist(['preview', 'production']),
        v.description('The environment of log drain'),
        v.metadata({ examples: ['production'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Headers to be sent together with the request'),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[A-z0-9_ -]+$/), v.maxCodePoints(100)),
      v.description('The name of the log drain'),
      v.metadata({ examples: ['My first log drain'] }),
    ),
    projectIds: v.optional(
      v.pipe(
        v.array(v.pipe(v.string(), v.regex(/^[a-zA-z0-9_]+$/))),
        v.minLength(1),
        v.maxLength(50),
      ),
    ),
    secret: v.optional(
      v.pipe(
        v.pipe(v.string(), v.regex(/^[A-z0-9_ -]+$/), v.maxCodePoints(100)),
        v.description(
          'A secret to sign log drain notification headers so a consumer can verify their authenticity',
        ),
        v.metadata({ examples: ['a1Xsfd325fXcs'] }),
      ),
    ),
    sources: v.optional(
      v.pipe(
        v.array(v.picklist(['static', 'lambda', 'build', 'edge', 'external'])),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url(), v.regex(/^(https?|syslog\\+tls|syslog):\/\//)),
      v.description(
        'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
      ),
      v.metadata({ examples: ['https://example.com/log-drain'] }),
    ),
  }),
  response: v.object({
    branch: v.optional(
      v.pipe(
        v.string(),
        v.description('The branch regexp of log drain'),
        v.metadata({ examples: ['feature/*'] }),
      ),
    ),
    clientId: v.optional(
      v.pipe(
        v.string(),
        v.description('The oauth2 client application id that created this log drain'),
        v.metadata({ examples: ['oac_xRhY4LAB7yLhUADD69EvV7ct'] }),
      ),
    ),
    configurationId: v.optional(
      v.pipe(
        v.string(),
        v.description('The client configuration this log drain was created with'),
        v.metadata({ examples: ['icfg_cuwj0AdCdH3BwWT4LPijCC7t'] }),
      ),
    ),
    createdAt: v.pipe(
      v.number(),
      v.description('A timestamp that tells you when the log drain was created'),
      v.metadata({ examples: [1558531915505] }),
    ),
    createdFrom: v.optional(
      v.pipe(
        v.picklist(['self-served', 'integration']),
        v.description('Whether the log drain was created by an integration or by a user'),
        v.metadata({ examples: ['integration'] }),
      ),
    ),
    deliveryFormat: v.optional(
      v.pipe(
        v.picklist(['json', 'ndjson', 'syslog']),
        v.description('The delivery log format'),
        v.metadata({ examples: ['json'] }),
      ),
    ),
    environment: v.optional(
      v.pipe(
        v.picklist(['preview', 'production']),
        v.description('The environment of log drain'),
        v.metadata({ examples: ['production'] }),
      ),
    ),
    headers: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Construct a type with a set of properties K of type T'),
        v.metadata({ examples: ['{"Authorization": "Bearer 123"}'] }),
      ),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier of the log drain. Always prefixed with `ld_`'),
      v.metadata({ examples: ['ld_nBuA7zCID8g4QZ8g'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the log drain'),
      v.metadata({ examples: ['My first log drain'] }),
    ),
    ownerId: v.pipe(
      v.string(),
      v.description('The identifier of the team or user whose events will trigger the log drain'),
      v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf'] }),
    ),
    projectId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
      ),
    ),
    projectIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The identifier of the projects this log drain is associated with'),
        v.metadata({ examples: ['AbCgVkqoxXeXCDWehVir51LHGrrcWL4mkYm14W6UBPWQeb'] }),
      ),
    ),
    sources: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.picklist(['static', 'lambda', 'build', 'edge', 'external']),
            v.description(
              'The sources from which logs are currently being delivered to this log drain.',
            ),
            v.metadata({ examples: [['build', 'edge']] }),
          ),
        ),
        v.description(
          'The sources from which logs are currently being delivered to this log drain.',
        ),
        v.metadata({ examples: [['build', 'edge']] }),
      ),
    ),
    type: v.pipe(
      v.picklist(['json', 'ndjson', 'syslog']),
      v.description('The type of log format'),
      v.metadata({ examples: ['json'] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL to call when logs are generated'),
      v.metadata({ examples: ['https://example.com/log-drain'] }),
    ),
  }),
})

export const deleteV2SecretsIdOrNameHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The name or the unique identifier to which the secret belongs to.'),
      v.metadata({ examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    created: v.pipe(
      v.number(),
      v.description('The date when the secret was created.'),
      v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the deleted secret.'),
      v.metadata({ examples: ['my-api-key'] }),
    ),
    uid: v.pipe(
      v.string(),
      v.description('The unique identifier of the deleted secret.'),
      v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
    ),
  }),
})

export const postV2SecretsNameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.strictObject({
    decryptable: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Whether the secret value can be decrypted after it has been created.'),
        v.metadata({ examples: [true] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the secret (max 100 characters).'),
      v.metadata({ examples: ['my-api-key'] }),
    ),
    projectId: v.optional(
      v.pipe(
        v.string(),
        v.description('Associate a secret to a project.'),
        v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'], deprecated: true }),
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description('The value of the new secret.'),
      v.metadata({ examples: ['some secret value'] }),
    ),
  }),
  response: v.object({
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the secret was created.'),
      v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
    ),
    createdAt: v.optional(
      v.pipe(
        v.number(),
        v.description('Timestamp for when the secret was created.'),
        v.metadata({ examples: [1609492210000] }),
      ),
    ),
    decryptable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether the secret value can be decrypted after it has been created.',
        ),
        v.metadata({ examples: [true] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The name of the secret.'),
      v.metadata({ examples: ['my-api-key'] }),
    ),
    projectId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of the project which the secret belongs to.'),
        v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
      ),
    ),
    teamId: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('The unique identifier of the team the secret was created for.'),
        v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
      ),
    ),
    uid: v.pipe(
      v.string(),
      v.description('The unique identifier of the secret.'),
      v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
    ),
    userId: v.optional(
      v.pipe(
        v.string(),
        v.description('The unique identifier of the user who created the secret.'),
        v.metadata({ examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'] }),
      ),
    ),
    value: v.partial(v.object({ data: v.array(v.number()), type: v.literal('Buffer') })),
  }),
})

export const patchV2SecretsNameHandler = defineHandler({
  param: v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the secret.'),
      v.metadata({ examples: ['my-api-key'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.strictObject({
    name: v.pipe(
      v.string(),
      v.description('The name of the new secret.'),
      v.metadata({ examples: ['my-api-key'] }),
    ),
  }),
  response: v.object({
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('Enables basic storage and retrieval of dates and times.'),
    ),
    name: v.string(),
    oldName: v.string(),
    uid: v.string(),
  }),
})

export const getV2TeamsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of Teams which may be returned.'),
        v.metadata({ examples: [20] }),
      ),
      since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Timestamp (in milliseconds) to only include Teams created since then.'),
        v.metadata({ examples: [1540095775951] }),
      ),
      until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Timestamp (in milliseconds) to only include Teams created until then.'),
        v.metadata({ examples: [1540095775951] }),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      pagination: PaginationSchema,
      teams: v.array(v.union([TeamSchema, TeamLimitedSchema])),
    }),
    v.description('A paginated list of teams.'),
  ),
})

export const getV2TeamsTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  query: v.partial(v.object({ slug: v.string() })),
  response: TeamSchema,
})

export const patchV2TeamsTeamIdHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  json: v.partial(
    v.strictObject({
      avatar: v.pipe(v.string(), v.description('The hash value of an uploaded image.')),
      description: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(140)),
        v.description('A short text that describes the team.'),
        v.metadata({ examples: ['Our mission is to make cloud computing accessible to everyone'] }),
      ),
      emailDomain: v.pipe(v.nullable(v.string()), v.metadata({ examples: ['example.com'] })),
      enablePreviewFeedback: v.pipe(
        v.string(),
        v.description('Enable preview comments: one of on, off or default.'),
        v.metadata({ examples: ['on'] }),
      ),
      migrateExistingEnvVariablesToSensitive: v.pipe(
        v.boolean(),
        v.description(
          'Runs a task that migrates all existing environment variables to sensitive environment variables.',
        ),
        v.metadata({ examples: [false] }),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(256)),
        v.description('The name of the team.'),
        v.metadata({ examples: ['My Team'] }),
      ),
      previewDeploymentSuffix: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
            ),
          ),
        ),
        v.description('Suffix that will be used for all preview deployments.'),
        v.metadata({ examples: ['example.dev'] }),
      ),
      regenerateInviteCode: v.pipe(
        v.boolean(),
        v.description('Create a new invite code and replace the current one.'),
        v.metadata({ examples: [true] }),
      ),
      remoteCaching: v.pipe(
        v.partial(
          v.strictObject({
            enabled: v.pipe(
              v.boolean(),
              v.description('Enable or disable remote caching for the team.'),
              v.metadata({ examples: [true] }),
            ),
          }),
        ),
        v.description('Whether or not remote caching is enabled for the team'),
      ),
      saml: v.partial(
        v.strictObject({
          enforced: v.pipe(
            v.boolean(),
            v.description('Require that members of the team use SAML Single Sign-On.'),
            v.metadata({ examples: [true] }),
          ),
          roles: v.record(
            v.string(),
            v.picklist(['OWNER', 'MEMBER', 'VIEWER', 'DEVELOPER', 'BILLING']),
          ),
        }),
      ),
      sensitiveEnvironmentVariablePolicy: v.pipe(
        v.string(),
        v.description('Sensitive environment variable policy: one of on, off or default.'),
        v.metadata({ examples: ['on'] }),
      ),
      slug: v.pipe(
        v.string(),
        v.description('A new slug for the team.'),
        v.metadata({ examples: ['my-team'] }),
      ),
    }),
  ),
  response: TeamSchema,
})

export const getV2TeamsTeamIdMembersHandler = defineHandler({
  param: v.object({ teamId: v.string() }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Limit how many teams should be returned'),
        v.metadata({ examples: [20] }),
      ),
      since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Timestamp in milliseconds to only include members added since then.'),
        v.metadata({ examples: [1540095775951] }),
      ),
      until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Timestamp in milliseconds to only include members added until then.'),
        v.metadata({ examples: [1540095775951] }),
      ),
      search: v.pipe(
        v.string(),
        v.description('Search team members by their name, username, and email.'),
      ),
      role: v.pipe(
        v.picklist(['OWNER', 'MEMBER', 'DEVELOPER', 'VIEWER']),
        v.description('Only return members with the specified team role.'),
        v.metadata({ examples: ['OWNER'] }),
      ),
      excludeProject: v.pipe(
        v.string(),
        v.description('Exclude members who belong to the specified project.'),
      ),
    }),
  ),
  response: v.pipe(
    v.object({
      emailInviteCodes: v.optional(
        v.array(
          v.object({
            createdAt: v.optional(v.number()),
            email: v.optional(v.string()),
            id: v.string(),
            isDSyncUser: v.boolean(),
            role: v.picklist(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
          }),
        ),
      ),
      members: v.array(
        v.object({
          accessRequestedAt: v.optional(
            v.pipe(
              v.number(),
              v.description(
                'Timestamp in milliseconds for when this team member was accepted by an owner.',
              ),
              v.metadata({ examples: [1588820733602] }),
            ),
          ),
          avatar: v.optional(
            v.pipe(
              v.string(),
              v.description('ID of the file for the Avatar of this member.'),
              v.metadata({ examples: ['123a6c5209bc3778245d011443644c8d27dc2c50'] }),
            ),
          ),
          bitbucket: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  accountId: v.string(),
                  email: v.string(),
                  login: v.string(),
                  userId: v.number(),
                }),
              ),
              v.description('Information about the Bitbucket account of this user.'),
            ),
          ),
          confirmed: v.pipe(
            v.boolean(),
            v.description('Boolean that indicates if this member was confirmed by an owner.'),
            v.metadata({ examples: [true] }),
          ),
          createdAt: v.pipe(
            v.number(),
            v.description('Timestamp in milliseconds when this member was added.'),
            v.metadata({ examples: [1588720733602] }),
          ),
          email: v.pipe(
            v.string(),
            v.description('The email of this member.'),
            v.metadata({ examples: ['jane.doe@example.com'] }),
          ),
          github: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  accountId: v.string(),
                  email: v.string(),
                  login: v.string(),
                  userId: v.number(),
                }),
              ),
              v.description('Information about the GitHub account for this user.'),
            ),
          ),
          gitlab: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  accountId: v.string(),
                  email: v.string(),
                  login: v.string(),
                  userId: v.number(),
                }),
              ),
              v.description('Information about the GitLab account of this user.'),
            ),
          ),
          joinedFrom: v.optional(
            v.pipe(
              v.object({
                commitId: v.optional(v.string()),
                dsyncConnectedAt: v.optional(v.number()),
                dsyncUserId: v.optional(v.string()),
                gitUserId: v.optional(v.union([v.string(), v.number()])),
                gitUserLogin: v.optional(v.string()),
                idpUserId: v.optional(v.string()),
                origin: v.picklist([
                  'import',
                  'gitlab',
                  'bitbucket',
                  'github',
                  'mail',
                  'link',
                  'teams',
                  'saml',
                  'dsync',
                  'feedback',
                ]),
                repoId: v.optional(v.string()),
                repoPath: v.optional(v.string()),
                ssoConnectedAt: v.optional(v.number()),
                ssoUserId: v.optional(v.string()),
              }),
              v.description(
                'Map with information about the members origin if they joined by requesting access.',
              ),
            ),
          ),
          name: v.optional(
            v.pipe(
              v.string(),
              v.description('The name of this user.'),
              v.metadata({ examples: ['Jane Doe'] }),
            ),
          ),
          role: v.pipe(
            v.picklist(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
            v.description('Role of this user in the team.'),
            v.metadata({ examples: ['OWNER'] }),
          ),
          uid: v.pipe(
            v.string(),
            v.description('The ID of this user.'),
            v.metadata({ examples: ['zTuNVUXEAvvnNN3IaqinkyMw'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description('The unique username of this user.'),
            v.metadata({ examples: ['jane-doe'] }),
          ),
        }),
      ),
      pagination: v.object({
        count: v.pipe(
          v.number(),
          v.description('Amount of items in the current page.'),
          v.metadata({ examples: [20] }),
        ),
        hasNext: v.boolean(),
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
    }),
    v.description('Paginated list of members for the team.'),
  ),
})

export const getV2UserHandler = defineHandler({
  response: v.pipe(
    v.object({ user: v.union([AuthUserSchema, AuthUserLimitedSchema]) }),
    v.description('Successful response.'),
  ),
})

export const getV3EventsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of items which may be returned.'),
        v.metadata({ examples: [20] }),
      ),
      since: v.pipe(
        v.string(),
        v.description('Timestamp to only include items created since then.'),
        v.metadata({ examples: ['2019-12-08T10:00:38.976Z'] }),
      ),
      until: v.pipe(
        v.string(),
        v.description('Timestamp to only include items created until then.'),
        v.metadata({ examples: ['2019-12-09T23:00:38.976Z'] }),
      ),
      types: v.pipe(
        v.string(),
        v.description('Comma-delimited list of event \\"types\\" to filter the results by.'),
        v.metadata({ examples: ['login,team-member-join,domain-buy'] }),
      ),
      userId: v.pipe(
        v.string(),
        v.description(
          'When retrieving events for a Team, the `userId` parameter may be specified to filter events generated by a specific member of the Team.',
        ),
        v.metadata({ examples: ['aeIInYVk59zbFF2SxfyxxmuO'] }),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.pipe(
    v.object({
      events: v.pipe(
        v.array(UserEventSchema),
        v.description('Array of events generated by the User.'),
      ),
    }),
    v.description('Successful response.'),
  ),
})

export const getV3SecretsHandler = defineHandler({
  query: v.partial(
    v.object({
      id: v.pipe(
        v.string(),
        v.description('Filter out secrets based on comma separated secret ids.'),
        v.metadata({
          examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k,sec_fGc5iV0rV3ZSrFrHiruRnouQ'],
          deprecated: true,
        }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Filter out secrets that belong to a project.'),
        v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'], deprecated: true }),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.object({
    pagination: PaginationSchema,
    secrets: v.array(
      v.pipe(
        v.object({
          created: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('The date when the secret was created.'),
            v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
          ),
          createdAt: v.optional(
            v.pipe(
              v.number(),
              v.description('Timestamp for when the secret was created.'),
              v.metadata({ examples: [1609492210000] }),
            ),
          ),
          decryptable: v.optional(
            v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the secret value can be decrypted after it has been created.',
              ),
              v.metadata({ examples: [true] }),
            ),
          ),
          name: v.pipe(
            v.string(),
            v.description('The name of the secret.'),
            v.metadata({ examples: ['my-api-key'] }),
          ),
          projectId: v.optional(
            v.pipe(
              v.string(),
              v.description('The unique identifier of the project which the secret belongs to.'),
              v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
            ),
          ),
          teamId: v.optional(
            v.pipe(
              v.nullable(v.string()),
              v.description('The unique identifier of the team the secret was created for.'),
              v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
            ),
          ),
          uid: v.pipe(
            v.string(),
            v.description('The unique identifier of the secret.'),
            v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
          ),
          userId: v.optional(
            v.pipe(
              v.string(),
              v.description('The unique identifier of the user who created the secret.'),
              v.metadata({ examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'] }),
            ),
          ),
          value: v.optional(v.pipe(v.string(), v.description('The value of the secret.'))),
        }),
        v.description('Data representing a secret.'),
      ),
    ),
  }),
})

export const getV3SecretsIdOrNameHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The name or the unique identifier to which the secret belongs to.'),
      v.metadata({ examples: ['sec_RKc5iV0rV3ZSrFrHiruRno7k'] }),
    ),
  }),
  query: v.partial(
    v.object({
      decrypt: v.pipe(
        v.picklist(['true', 'false']),
        v.description(
          'Whether to try to decrypt the value of the secret. Only works if `decryptable` has been set to `true` when the secret was created.',
        ),
        v.metadata({ examples: ['true'] }),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.pipe(
    v.object({
      created: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date when the secret was created.'),
        v.metadata({ examples: ['2021-02-10T13:11:49.180Z'] }),
      ),
      createdAt: v.optional(
        v.pipe(
          v.number(),
          v.description('Timestamp for when the secret was created.'),
          v.metadata({ examples: [1609492210000] }),
        ),
      ),
      decryptable: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Indicates whether the secret value can be decrypted after it has been created.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the secret.'),
        v.metadata({ examples: ['my-api-key'] }),
      ),
      projectId: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier of the project which the secret belongs to.'),
          v.metadata({ examples: ['prj_2WjyKQmM8ZnGcJsPWMrHRHrE'] }),
        ),
      ),
      teamId: v.optional(
        v.pipe(
          v.nullable(v.string()),
          v.description('The unique identifier of the team the secret was created for.'),
          v.metadata({ examples: ['team_LLHUOMOoDlqOp8wPE4kFo9pE'] }),
        ),
      ),
      uid: v.pipe(
        v.string(),
        v.description('The unique identifier of the secret.'),
        v.metadata({ examples: ['sec_XCG7t7AIHuO2SBA8667zNUiM'] }),
      ),
      userId: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier of the user who created the secret.'),
          v.metadata({ examples: ['2qDDuGFTWXBLDNnqZfWPDp1A'] }),
        ),
      ),
      value: v.optional(v.pipe(v.string(), v.description('The value of the secret.'))),
    }),
    v.description('Data representing a secret.'),
  ),
})

export const postV3UserTokensHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.union([
    v.strictObject({ expiresAt: v.optional(v.number()), name: v.string() }),
    v.strictObject({
      clientId: v.optional(v.string()),
      expiresAt: v.optional(v.number()),
      installationId: v.optional(v.string()),
      name: v.string(),
      type: v.literal('oauth2-token'),
    }),
  ]),
  response: v.pipe(
    v.object({
      bearerToken: v.pipe(
        v.string(),
        v.description(
          "The authentication token's actual value. This token is only provided in this response, and can never be retrieved again in the future. Be sure to save it somewhere safe!",
        ),
        v.metadata({ examples: ['uRKJSTt0L4RaSkiMj41QTkxM'] }),
      ),
      token: AuthTokenSchema,
    }),
    v.description('Successful response.'),
  ),
})

export const deleteV3UserTokensTokenIdHandler = defineHandler({
  param: v.object({
    tokenId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the token to invalidate. The special value \\"current\\" may be supplied, which invalidates the token that the HTTP request was authenticated with.',
      ),
      v.metadata({
        examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
      }),
    ),
  }),
  response: v.pipe(
    v.object({
      tokenId: v.pipe(
        v.string(),
        v.description('The unique identifier of the token that was deleted.'),
        v.metadata({
          examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
        }),
      ),
    }),
    v.description('Authentication token successfully deleted.'),
  ),
})

export const getV4AliasesHandler = defineHandler({
  query: v.partial(
    v.object({
      domain: v.pipe(
        v.union([
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.any()),
          ),
          v.string(),
        ]),
        v.description('Get only aliases of the given domain name'),
        v.metadata({ examples: ['my-test-domain.com'] }),
      ),
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get only aliases created after the provided timestamp'),
        v.metadata({ examples: [1540095775951], deprecated: true }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of aliases to list from a request'),
        v.metadata({ examples: [10] }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Filter aliases from the given `projectId`'),
        v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      ),
      since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get aliases created after this JavaScript timestamp'),
        v.metadata({ examples: [1540095775941] }),
      ),
      until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get aliases created before this JavaScript timestamp'),
        v.metadata({ examples: [1540095775951] }),
      ),
      rollbackDeploymentId: v.pipe(
        v.string(),
        v.description('Get aliases that would be rolled back for the given deployment'),
        v.metadata({ examples: ['dpl_XXX'] }),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.object({
    aliases: v.array(
      v.object({
        alias: v.pipe(
          v.string(),
          v.description('The alias name, it could be a `.vercel.app` subdomain or a custom domain'),
          v.metadata({ examples: ['my-alias.vercel.app'] }),
        ),
        created: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('The date when the alias was created'),
          v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
        ),
        createdAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The date when the alias was created in milliseconds since the UNIX epoch',
            ),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        creator: v.optional(
          v.pipe(
            v.object({
              email: v.pipe(
                v.string(),
                v.description('Email of the user who created the alias'),
                v.metadata({ examples: ['john-doe@gmail.com'] }),
              ),
              uid: v.pipe(
                v.string(),
                v.description('ID of the user who created the alias'),
                v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
              ),
              username: v.pipe(
                v.string(),
                v.description('Username of the user who created the alias'),
                v.metadata({ examples: ['john-doe'] }),
              ),
            }),
            v.description('Information of the user who created the alias'),
          ),
        ),
        deletedAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The date when the alias was deleted in milliseconds since the UNIX epoch',
            ),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
        deployment: v.optional(
          v.pipe(
            v.object({
              id: v.pipe(
                v.string(),
                v.description('The deployment unique identifier'),
                v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
              ),
              meta: v.optional(
                v.pipe(
                  v.string(),
                  v.description('The deployment metadata'),
                  v.metadata({ examples: [{}] }),
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description('The deployment unique URL'),
                v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
              ),
            }),
            v.description('A map with the deployment ID, URL and metadata'),
          ),
        ),
        deploymentId: v.pipe(
          v.nullable(v.string()),
          v.description('The deployment ID'),
          v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
        ),
        projectId: v.pipe(
          v.nullable(v.string()),
          v.description('The unique identifier of the project'),
          v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
        ),
        protectionBypass: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Construct a type with a set of properties K of type T'),
          ),
        ),
        redirect: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Target destination domain for redirect when the alias is a redirect'),
          ),
        ),
        redirectStatusCode: v.optional(
          v.pipe(
            v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
            v.description('Status code to be used on redirect'),
          ),
        ),
        uid: v.pipe(v.string(), v.description('The unique identifier of the alias')),
        updatedAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'The date when the alias was updated in milliseconds since the UNIX epoch',
            ),
            v.metadata({ examples: [1540095775941] }),
          ),
        ),
      }),
    ),
    pagination: PaginationSchema,
  }),
})

export const getV4AliasesIdOrAliasHandler = defineHandler({
  param: v.object({
    idOrAlias: v.pipe(
      v.string(),
      v.description('The alias or alias ID to be retrieved'),
      v.metadata({ examples: ['example.vercel.app'] }),
    ),
  }),
  query: v.partial(
    v.object({
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get the alias only if it was created after the provided timestamp'),
        v.metadata({ examples: [1540095775951], deprecated: true }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Get the alias only if it is assigned to the provided project ID'),
        v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      ),
      since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get the alias only if it was created after this JavaScript timestamp'),
        v.metadata({ examples: [1540095775941] }),
      ),
      until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get the alias only if it was created before this JavaScript timestamp'),
        v.metadata({ examples: [1540095775951] }),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.object({
    alias: v.pipe(
      v.string(),
      v.description('The alias name, it could be a `.vercel.app` subdomain or a custom domain'),
      v.metadata({ examples: ['my-alias.vercel.app'] }),
    ),
    created: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date when the alias was created'),
      v.metadata({ examples: ['2017-04-26T23:00:34.232Z'] }),
    ),
    createdAt: v.optional(
      v.pipe(
        v.number(),
        v.description('The date when the alias was created in milliseconds since the UNIX epoch'),
        v.metadata({ examples: [1540095775941] }),
      ),
    ),
    creator: v.optional(
      v.pipe(
        v.object({
          email: v.pipe(
            v.string(),
            v.description('Email of the user who created the alias'),
            v.metadata({ examples: ['john-doe@gmail.com'] }),
          ),
          uid: v.pipe(
            v.string(),
            v.description('ID of the user who created the alias'),
            v.metadata({ examples: ['96SnxkFiMyVKsK3pnoHfx3Hz'] }),
          ),
          username: v.pipe(
            v.string(),
            v.description('Username of the user who created the alias'),
            v.metadata({ examples: ['john-doe'] }),
          ),
        }),
        v.description('Information of the user who created the alias'),
      ),
    ),
    deletedAt: v.optional(
      v.pipe(
        v.number(),
        v.description('The date when the alias was deleted in milliseconds since the UNIX epoch'),
        v.metadata({ examples: [1540095775941] }),
      ),
    ),
    deployment: v.optional(
      v.pipe(
        v.object({
          id: v.pipe(
            v.string(),
            v.description('The deployment unique identifier'),
            v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
          ),
          meta: v.optional(
            v.pipe(
              v.string(),
              v.description('The deployment metadata'),
              v.metadata({ examples: [{}] }),
            ),
          ),
          url: v.pipe(
            v.string(),
            v.description('The deployment unique URL'),
            v.metadata({ examples: ['my-instant-deployment-3ij3cxz9qr.now.sh'] }),
          ),
        }),
        v.description('A map with the deployment ID, URL and metadata'),
      ),
    ),
    deploymentId: v.pipe(
      v.nullable(v.string()),
      v.description('The deployment ID'),
      v.metadata({ examples: ['dpl_5m8CQaRBm3FnWRW1od3wKTpaECPx'] }),
    ),
    projectId: v.pipe(
      v.nullable(v.string()),
      v.description('The unique identifier of the project'),
      v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
    ),
    protectionBypass: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Construct a type with a set of properties K of type T'),
      ),
    ),
    redirect: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Target destination domain for redirect when the alias is a redirect'),
      ),
    ),
    redirectStatusCode: v.optional(
      v.pipe(
        v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
        v.description('Status code to be used on redirect'),
      ),
    ),
    uid: v.pipe(v.string(), v.description('The unique identifier of the alias')),
    updatedAt: v.optional(
      v.pipe(
        v.number(),
        v.description('The date when the alias was updated in milliseconds since the UNIX epoch'),
        v.metadata({ examples: [1540095775941] }),
      ),
    ),
  }),
})

export const postV4DomainsHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.union([
    v.strictObject({
      method: v.pipe(
        v.string(),
        v.description('The domain operation to perform.'),
        v.metadata({ examples: ['move-in'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The domain name you want to add.'),
        v.metadata({ examples: ['example.com'] }),
      ),
      token: v.optional(
        v.pipe(
          v.string(),
          v.description('The move-in token from Move Requested email.'),
          v.metadata({ examples: ['fdhfr820ad#@FAdlj$$'] }),
        ),
      ),
    }),
    v.strictObject({
      authCode: v.optional(
        v.pipe(
          v.string(),
          v.description('The authorization code assigned to the domain.'),
          v.metadata({ examples: ['fdhfr820ad#@FAdlj$$'] }),
        ),
      ),
      expectedPrice: v.optional(
        v.pipe(
          v.number(),
          v.description('The price you expect to be charged for the required 1 year renewal.'),
          v.metadata({ examples: [8] }),
        ),
      ),
      method: v.pipe(
        v.string(),
        v.description('The domain operation to perform.'),
        v.metadata({ examples: ['transfer-in'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The domain name you want to add.'),
        v.metadata({ examples: ['example.com'] }),
      ),
    }),
    v.strictObject({
      cdnEnabled: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Whether the domain has the Vercel Edge Network enabled or not.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      method: v.optional(
        v.pipe(
          v.string(),
          v.description('The domain operation to perform.'),
          v.metadata({ examples: ['add'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('The domain name you want to add.'),
        v.metadata({ examples: ['example.com'] }),
      ),
    }),
  ]),
  response: v.object({
    domain: v.object({
      boughtAt: v.pipe(
        v.nullable(v.number()),
        v.description(
          'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
        ),
        v.metadata({ examples: [1613602938882] }),
      ),
      createdAt: v.pipe(
        v.number(),
        v.description('Timestamp in milliseconds when the domain was created in the registry.'),
        v.metadata({ examples: [1613602938882] }),
      ),
      creator: v.pipe(
        v.object({
          customerId: v.optional(v.nullable(v.string())),
          email: v.string(),
          id: v.string(),
          isDomainReseller: v.optional(v.boolean()),
          username: v.string(),
        }),
        v.description(
          "An object containing information of the domain creator, including the user's id, username, and email.",
        ),
        v.metadata({
          examples: [
            { email: 'demo@example.com', id: 'ZspSRT4ljIEEmMHgoDwKWDei', username: 'vercel_user' },
          ],
        }),
      ),
      customNameservers: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
          ),
          v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
        ),
      ),
      expiresAt: v.pipe(
        v.nullable(v.number()),
        v.description(
          'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
        ),
        v.metadata({ examples: [1613602938882] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the domain.'),
        v.metadata({ examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'] }),
      ),
      intendedNameservers: v.pipe(
        v.array(v.string()),
        v.description('A list of the intended nameservers for the domain to point to Vercel DNS.'),
        v.metadata({ examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The domain name.'),
        v.metadata({ examples: ['example.com'] }),
      ),
      nameservers: v.pipe(
        v.array(v.string()),
        v.description('A list of the current nameservers of the domain.'),
        v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
      ),
      orderedAt: v.optional(
        v.pipe(
          v.number(),
          v.description('Timestamp in milliseconds at which the domain was ordered.'),
          v.metadata({ examples: [1613602938882] }),
        ),
      ),
      renew: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the domain is set to automatically renew.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      serviceType: v.pipe(
        v.picklist(['zeit.world', 'external', 'na']),
        v.description(
          'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
        ),
        v.metadata({ examples: ['zeit.world'] }),
      ),
      transferStartedAt: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
          ),
          v.metadata({ examples: [1613602938882] }),
        ),
      ),
      transferredAt: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
          ),
          v.metadata({ examples: [1613602938882] }),
        ),
      ),
      verified: v.pipe(
        v.boolean(),
        v.description('If the domain has the ownership verified.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  }),
})

export const postV4DomainsBuyHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.strictObject({
    expectedPrice: v.optional(
      v.pipe(
        v.number(),
        v.description('The price you expect to be charged for the purchase.'),
        v.metadata({ examples: [10] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The domain name to purchase.'),
      v.metadata({ examples: ['example.com'] }),
    ),
    renew: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether the domain should be automatically renewed.'),
        v.metadata({ examples: [true] }),
      ),
    ),
  }),
  response: v.object({
    domain: v.object({
      created: v.number(),
      ns: v.array(v.string()),
      pending: v.boolean(),
      uid: v.string(),
      verified: v.boolean(),
    }),
  }),
})

export const getV4DomainsPriceHandler = defineHandler({
  query: v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the domain for which the price needs to be checked.'),
      v.metadata({ examples: ['example.com'] }),
    ),
    type: v.optional(
      v.pipe(
        v.picklist(['new', 'renewal']),
        v.description('In which status of the domain the price needs to be checked.'),
        v.metadata({ examples: ['new'] }),
      ),
    ),
    teamId: v.optional(v.string()),
  }),
  response: v.pipe(
    v.object({
      period: v.pipe(
        v.number(),
        v.description('The number of years the domain could be held before paying again.'),
        v.metadata({ examples: [1] }),
      ),
      price: v.pipe(
        v.number(),
        v.description('The domain price in USD.'),
        v.metadata({ examples: [20] }),
      ),
    }),
    v.description('Successful response which returns the price of the domain and the period.'),
  ),
})

export const getV4DomainsStatusHandler = defineHandler({
  query: v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the domain for which we would like to check the status.'),
      v.metadata({ examples: ['example.com'] }),
    ),
    teamId: v.optional(v.string()),
  }),
  response: v.object({ available: v.boolean() }),
})

export const getV4DomainsDomainRecordsHandler = defineHandler({
  param: v.object({ domain: v.pipe(v.string(), v.metadata({ examples: ['example.com'] })) }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.description('Maximum number of records to list from a request.'),
        v.metadata({ examples: [20] }),
      ),
      since: v.pipe(
        v.string(),
        v.description('Get records created after this JavaScript timestamp.'),
        v.metadata({ examples: [1609499532000] }),
      ),
      until: v.pipe(
        v.string(),
        v.description('Get records created before this JavaScript timestamp.'),
        v.metadata({ examples: [1612264332000] }),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.union([
    v.string(),
    v.object({
      records: v.array(
        v.object({
          created: v.nullable(v.number()),
          createdAt: v.nullable(v.number()),
          creator: v.string(),
          id: v.string(),
          mxPriority: v.optional(v.number()),
          name: v.string(),
          priority: v.optional(v.number()),
          slug: v.string(),
          type: v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
          updated: v.nullable(v.number()),
          updatedAt: v.nullable(v.number()),
          value: v.string(),
        }),
      ),
    }),
    v.pipe(
      v.object({
        pagination: PaginationSchema,
        records: v.array(
          v.object({
            created: v.nullable(v.number()),
            createdAt: v.nullable(v.number()),
            creator: v.string(),
            id: v.string(),
            mxPriority: v.optional(v.number()),
            name: v.string(),
            priority: v.optional(v.number()),
            slug: v.string(),
            type: v.picklist(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
            updated: v.nullable(v.number()),
            updatedAt: v.nullable(v.number()),
            value: v.string(),
          }),
        ),
      }),
      v.description('Successful response retrieving a list of paginated DNS records.'),
    ),
  ]),
})

export const getV5DomainsHandler = defineHandler({
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of domains to list from a request.'),
        v.metadata({ examples: [20] }),
      ),
      since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get domains created after this JavaScript timestamp.'),
        v.metadata({ examples: [1609499532000] }),
      ),
      until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get domains created before this JavaScript timestamp.'),
        v.metadata({ examples: [1612264332000] }),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.object({
    domains: v.array(
      v.object({
        boughtAt: v.pipe(
          v.nullable(v.number()),
          v.description(
            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
          ),
          v.metadata({ examples: [1613602938882] }),
        ),
        createdAt: v.pipe(
          v.number(),
          v.description('Timestamp in milliseconds when the domain was created in the registry.'),
          v.metadata({ examples: [1613602938882] }),
        ),
        creator: v.pipe(
          v.object({
            customerId: v.optional(v.nullable(v.string())),
            email: v.string(),
            id: v.string(),
            isDomainReseller: v.optional(v.boolean()),
            username: v.string(),
          }),
          v.description(
            "An object containing information of the domain creator, including the user's id, username, and email.",
          ),
          v.metadata({
            examples: [
              {
                email: 'demo@example.com',
                id: 'ZspSRT4ljIEEmMHgoDwKWDei',
                username: 'vercel_user',
              },
            ],
          }),
        ),
        customNameservers: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description(
              'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
            ),
            v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
          ),
        ),
        expiresAt: v.pipe(
          v.nullable(v.number()),
          v.description(
            'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
          ),
          v.metadata({ examples: [1613602938882] }),
        ),
        id: v.pipe(
          v.string(),
          v.description('The unique identifier of the domain.'),
          v.metadata({ examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'] }),
        ),
        intendedNameservers: v.pipe(
          v.array(v.string()),
          v.description(
            'A list of the intended nameservers for the domain to point to Vercel DNS.',
          ),
          v.metadata({ examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']] }),
        ),
        name: v.pipe(
          v.string(),
          v.description('The domain name.'),
          v.metadata({ examples: ['example.com'] }),
        ),
        nameservers: v.pipe(
          v.array(v.string()),
          v.description('A list of the current nameservers of the domain.'),
          v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
        ),
        orderedAt: v.optional(
          v.pipe(
            v.number(),
            v.description('Timestamp in milliseconds at which the domain was ordered.'),
            v.metadata({ examples: [1613602938882] }),
          ),
        ),
        renew: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Indicates whether the domain is set to automatically renew.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        serviceType: v.pipe(
          v.picklist(['zeit.world', 'external', 'na']),
          v.description(
            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
          ),
          v.metadata({ examples: ['zeit.world'] }),
        ),
        transferStartedAt: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
            ),
            v.metadata({ examples: [1613602938882] }),
          ),
        ),
        transferredAt: v.optional(
          v.pipe(
            v.nullable(v.number()),
            v.description(
              'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
            ),
            v.metadata({ examples: [1613602938882] }),
          ),
        ),
        verified: v.pipe(
          v.boolean(),
          v.description('If the domain has the ownership verified.'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
    pagination: PaginationSchema,
  }),
})

export const getV5DomainsDomainHandler = defineHandler({
  param: v.object({
    domain: v.pipe(
      v.string(),
      v.description('The name of the domain.'),
      v.metadata({ examples: ['example.com'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    domain: v.object({
      boughtAt: v.pipe(
        v.nullable(v.number()),
        v.description(
          'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
        ),
        v.metadata({ examples: [1613602938882] }),
      ),
      createdAt: v.pipe(
        v.number(),
        v.description('Timestamp in milliseconds when the domain was created in the registry.'),
        v.metadata({ examples: [1613602938882] }),
      ),
      creator: v.pipe(
        v.object({
          customerId: v.optional(v.nullable(v.string())),
          email: v.string(),
          id: v.string(),
          isDomainReseller: v.optional(v.boolean()),
          username: v.string(),
        }),
        v.description(
          "An object containing information of the domain creator, including the user's id, username, and email.",
        ),
        v.metadata({
          examples: [
            { email: 'demo@example.com', id: 'ZspSRT4ljIEEmMHgoDwKWDei', username: 'vercel_user' },
          ],
        }),
      ),
      customNameservers: v.optional(
        v.pipe(
          v.array(v.string()),
          v.description(
            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
          ),
          v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
        ),
      ),
      expiresAt: v.pipe(
        v.nullable(v.number()),
        v.description(
          'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
        ),
        v.metadata({ examples: [1613602938882] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier of the domain.'),
        v.metadata({ examples: ['EmTbe5CEJyTk2yVAHBUWy4A3sRusca3GCwRjTC1bpeVnt1'] }),
      ),
      intendedNameservers: v.pipe(
        v.array(v.string()),
        v.description('A list of the intended nameservers for the domain to point to Vercel DNS.'),
        v.metadata({ examples: [['ns1.vercel-dns.com', 'ns2.vercel-dns.com']] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The domain name.'),
        v.metadata({ examples: ['example.com'] }),
      ),
      nameservers: v.pipe(
        v.array(v.string()),
        v.description('A list of the current nameservers of the domain.'),
        v.metadata({ examples: [['ns1.nameserver.net', 'ns2.nameserver.net']] }),
      ),
      orderedAt: v.optional(
        v.pipe(
          v.number(),
          v.description('Timestamp in milliseconds at which the domain was ordered.'),
          v.metadata({ examples: [1613602938882] }),
        ),
      ),
      renew: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Indicates whether the domain is set to automatically renew.'),
          v.metadata({ examples: [true] }),
        ),
      ),
      serviceType: v.pipe(
        v.picklist(['zeit.world', 'external', 'na']),
        v.description(
          'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
        ),
        v.metadata({ examples: ['zeit.world'] }),
      ),
      suffix: v.boolean(),
      transferStartedAt: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
          ),
          v.metadata({ examples: [1613602938882] }),
        ),
      ),
      transferredAt: v.optional(
        v.pipe(
          v.nullable(v.number()),
          v.description(
            'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
          ),
          v.metadata({ examples: [1613602938882] }),
        ),
      ),
      verified: v.pipe(
        v.boolean(),
        v.description('If the domain has the ownership verified.'),
        v.metadata({ examples: [true] }),
      ),
    }),
  }),
})

export const getV5UserTokensHandler = defineHandler({
  response: v.object({
    pagination: PaginationSchema,
    testingToken: AuthTokenSchema,
    tokens: v.array(AuthTokenSchema),
  }),
})

export const getV5UserTokensTokenIdHandler = defineHandler({
  param: v.object({
    tokenId: v.pipe(
      v.string(),
      v.description(
        'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
      ),
      v.metadata({
        examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
      }),
    ),
  }),
  response: v.pipe(v.object({ token: AuthTokenSchema }), v.description('Successful response.')),
})

export const getV6DeploymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      app: v.pipe(
        v.string(),
        v.description('Name of the deployment.'),
        v.metadata({ examples: ['docs'] }),
      ),
      from: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          'Gets the deployment created after this Date timestamp. (default: current time)',
        ),
        v.metadata({ examples: [1612948664566], deprecated: true }),
      ),
      limit: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of deployments to list from a request.'),
        v.metadata({ examples: [10] }),
      ),
      projectId: v.pipe(
        v.string(),
        v.description('Filter deployments from the given `projectId`.'),
        v.metadata({ examples: ['QmXGTs7mvAMMC7WW5ebrM33qKG32QK3h4vmQMjmY'] }),
      ),
      target: v.pipe(
        v.picklist(['production', 'preview']),
        v.description('Filter deployments based on the environment.'),
        v.metadata({ examples: ['production'] }),
      ),
      to: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description(
          'Gets the deployment created before this Date timestamp. (default: current time)',
        ),
        v.metadata({ examples: [1612948664566], deprecated: true }),
      ),
      users: v.pipe(
        v.string(),
        v.description('Filter out deployments based on users who have created the deployment.'),
        v.metadata({ examples: ['kr1PsOIzqEL5Xg6M4VZcZosf,K4amb7K9dAt5R2vBJWF32bmY'] }),
      ),
      since: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get Deployments created after this JavaScript timestamp.'),
        v.metadata({ examples: [1540095775941] }),
      ),
      until: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get Deployments created before this JavaScript timestamp.'),
        v.metadata({ examples: [1540095775951] }),
      ),
      state: v.pipe(
        v.string(),
        v.description(
          'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
        ),
        v.metadata({ examples: ['BUILDING,READY'] }),
      ),
      rollbackCandidate: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        v.description('Filter deployments based on their rollback candidacy'),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.object({
    deployments: v.array(
      v.object({
        aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
        aliasError: v.optional(
          v.pipe(
            v.nullable(v.object({ code: v.string(), message: v.string() })),
            v.description('An error object in case aliasing of the deployment failed.'),
          ),
        ),
        buildingAt: v.optional(
          v.pipe(
            v.number(),
            v.description('Timestamp of when the deployment started building at.'),
            v.metadata({ examples: [1609492210000] }),
          ),
        ),
        checksConclusion: v.optional(
          v.pipe(
            v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
            v.description('Conclusion for checks'),
          ),
        ),
        checksState: v.optional(
          v.pipe(
            v.picklist(['registered', 'running', 'completed']),
            v.description('State of all registered checks'),
          ),
        ),
        created: v.pipe(
          v.number(),
          v.description('Timestamp of when the deployment got created.'),
          v.metadata({ examples: [1609492210000] }),
        ),
        createdAt: v.optional(
          v.pipe(
            v.number(),
            v.description('Timestamp of when the deployment got created.'),
            v.metadata({ examples: [1609492210000] }),
          ),
        ),
        creator: v.pipe(
          v.object({
            email: v.optional(
              v.pipe(
                v.string(),
                v.description('The email address of the user.'),
                v.metadata({ examples: ['example@example.com'] }),
              ),
            ),
            githubLogin: v.optional(
              v.pipe(
                v.string(),
                v.description('The GitHub login of the user.'),
                v.metadata({ examples: ['johndoe'] }),
              ),
            ),
            gitlabLogin: v.optional(
              v.pipe(
                v.string(),
                v.description('The GitLab login of the user.'),
                v.metadata({ examples: ['johndoe'] }),
              ),
            ),
            uid: v.pipe(
              v.string(),
              v.description('The unique identifier of the user.'),
              v.metadata({ examples: ['eLrCnEgbKhsHyfbiNR7E8496'] }),
            ),
            username: v.optional(
              v.pipe(
                v.string(),
                v.description('The username of the user.'),
                v.metadata({ examples: ['johndoe'] }),
              ),
            ),
          }),
          v.description('Metadata information of the user who created the deployment.'),
        ),
        inspectorUrl: v.pipe(
          v.nullable(v.string()),
          v.description('Vercel URL to inspect the deployment.'),
          v.metadata({ examples: ['https://vercel.com/acme/nextjs/J1hXN00qjUeoYfpEEf7dnDtpSiVq'] }),
        ),
        isRollbackCandidate: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Deployment can be used for instant rollback'),
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description("An object containing the deployment's metadata"),
                v.metadata({ examples: [{ foo: 'bar' }] }),
              ),
            ),
            v.description("An object containing the deployment's metadata"),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        name: v.pipe(
          v.string(),
          v.description('The name of the deployment.'),
          v.metadata({ examples: ['docs'] }),
        ),
        ready: v.optional(
          v.pipe(
            v.number(),
            v.description('Timestamp of when the deployment got ready.'),
            v.metadata({ examples: [1609492210000] }),
          ),
        ),
        source: v.optional(
          v.pipe(
            v.picklist(['cli', 'git', 'import', 'import/repo', 'clone/repo']),
            v.description('The source of the deployment.'),
            v.metadata({ examples: ['cli'] }),
          ),
        ),
        state: v.optional(
          v.pipe(
            v.picklist(['BUILDING', 'ERROR', 'INITIALIZING', 'QUEUED', 'READY', 'CANCELED']),
            v.description('In which state is the deployment.'),
            v.metadata({ examples: ['READY'] }),
          ),
        ),
        target: v.optional(
          v.pipe(
            v.nullable(v.picklist(['production', 'staging'])),
            v.description('On which environment has the deployment been deployed to.'),
            v.metadata({ examples: ['production'] }),
          ),
        ),
        type: v.pipe(
          v.literal('LAMBDAS'),
          v.description('The type of the deployment.'),
          v.metadata({ examples: ['LAMBDAS'] }),
        ),
        uid: v.pipe(
          v.string(),
          v.description('The unique identifier of the deployment.'),
          v.metadata({ examples: ['dpl_2euZBFqxYdDMDG1jTrHFnNZ2eUVa'] }),
        ),
        url: v.pipe(
          v.string(),
          v.description('The URL of the deployment.'),
          v.metadata({ examples: ['docs-9jaeg38me.vercel.app'] }),
        ),
      }),
    ),
    pagination: PaginationSchema,
  }),
})

export const getV6DeploymentsIdFilesHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('The unique deployment identifier')) }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.array(FileTreeSchema),
})

export const getV6DeploymentsIdFilesFileIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(v.string(), v.description('The unique deployment identifier')),
    fileId: v.pipe(v.string(), v.description('The unique file identifier')),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
})

export const deleteV6DomainsDomainHandler = defineHandler({
  param: v.object({
    domain: v.pipe(
      v.string(),
      v.description('The name of the domain.'),
      v.metadata({ examples: ['example.com'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({ uid: v.string() }),
})

export const getV6DomainsDomainConfigHandler = defineHandler({
  param: v.object({
    domain: v.pipe(
      v.string(),
      v.description('The name of the domain.'),
      v.metadata({ examples: ['example.com'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    acceptedChallenges: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.picklist(['dns-01', 'http-01']),
            v.description('Which challenge types the domain can use for issuing certs.'),
          ),
        ),
        v.description('Which challenge types the domain can use for issuing certs.'),
      ),
    ),
    configuredBy: v.optional(
      v.pipe(
        v.nullable(v.picklist(['CNAME', 'A', 'http'])),
        v.description(
          "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
        ),
      ),
    ),
    misconfigured: v.pipe(
      v.boolean(),
      v.description(
        'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
      ),
    ),
  }),
})

export const putV7CertsHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.strictObject({
    ca: v.pipe(v.string(), v.description('The certificate authority')),
    cert: v.pipe(v.string(), v.description('The certificate')),
    key: v.pipe(v.string(), v.description('The certificate key')),
    skipValidation: v.optional(
      v.pipe(v.boolean(), v.description('Skip validation of the certificate')),
    ),
  }),
  response: v.object({
    autoRenew: v.boolean(),
    cns: v.array(v.string()),
    createdAt: v.number(),
    expiresAt: v.number(),
    id: v.string(),
  }),
})

export const postV7CertsHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.partial(
    v.object({
      cns: v.pipe(
        v.array(v.string()),
        v.description('The common names the cert should be issued for'),
      ),
    }),
  ),
  response: v.object({
    autoRenew: v.boolean(),
    cns: v.array(v.string()),
    createdAt: v.number(),
    expiresAt: v.number(),
    id: v.string(),
  }),
})

export const getV7CertsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('The cert id')) }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    autoRenew: v.boolean(),
    cns: v.array(v.string()),
    createdAt: v.number(),
    expiresAt: v.number(),
    id: v.string(),
  }),
})

export const deleteV7CertsIdHandler = defineHandler({
  param: v.object({ id: v.pipe(v.string(), v.description('The cert id to remove')) }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({}),
})

export const postV8ArtifactsHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.object({ hashes: v.pipe(v.array(v.string()), v.description('artifact hashes')) }),
  response: v.record(
    v.string(),
    v.nullable(
      v.union([
        v.object({ size: v.number(), tag: v.optional(v.string()), taskDurationMs: v.number() }),
        v.object({ message: v.string(), name: v.string(), stack: v.optional(v.string()) }),
      ]),
    ),
  ),
})

export const postV8ArtifactsEventsHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  header: v.partial(
    v.object({
      'x-artifact-client-ci': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The continuous integration or delivery environment where this artifact is downloaded.',
        ),
        v.metadata({ examples: ['VERCEL'] }),
      ),
      'x-artifact-client-interactive': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1),
        ),
        v.description('1 if the client is an interactive shell. Otherwise 0'),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  json: v.array(
    v.strictObject({
      duration: v.optional(
        v.pipe(
          v.number(),
          v.description(
            'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
          ),
          v.metadata({ examples: [400] }),
        ),
      ),
      event: v.pipe(
        v.picklist(['HIT', 'MISS']),
        v.description(
          'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
        ),
      ),
      hash: v.pipe(
        v.string(),
        v.description('The artifact hash'),
        v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
      ),
      sessionId: v.pipe(
        v.string(),
        v.description(
          'A UUID (universally unique identifer) for the session that generated this event.',
        ),
      ),
      source: v.pipe(
        v.picklist(['LOCAL', 'REMOTE']),
        v.description(
          "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
        ),
      ),
    }),
  ),
})

export const getV8ArtifactsStatusHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({ status: v.picklist(['disabled', 'enabled', 'over_limit', 'paused']) }),
})

export const getV8ArtifactsHashHandler = defineHandler({
  param: v.object({
    hash: v.pipe(
      v.string(),
      v.description('The artifact hash'),
      v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  header: v.partial(
    v.object({
      'x-artifact-client-ci': v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The continuous integration or delivery environment where this artifact is downloaded.',
        ),
        v.metadata({ examples: ['VERCEL'] }),
      ),
      'x-artifact-client-interactive': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1),
        ),
        v.description('1 if the client is an interactive shell. Otherwise 0'),
        v.metadata({ examples: [0] }),
      ),
    }),
  ),
  response: v.pipe(
    v.any(),
    v.description('An octet stream response that will be piped to the response stream.'),
  ),
})

export const putV8ArtifactsHashHandler = defineHandler({
  param: v.object({
    hash: v.pipe(
      v.string(),
      v.description('The artifact hash'),
      v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  header: v.object({
    'content-length': v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
        v.metadata({ type: 'number' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.finite(),
      ),
      v.description('The artifact size in bytes'),
    ),
    'x-artifact-duration': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('The time taken to generate the uploaded artifact in milliseconds.'),
        v.metadata({ examples: [400] }),
      ),
    ),
    'x-artifact-client-ci': v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(50)),
        v.description(
          'The continuous integration or delivery environment where this artifact was generated.',
        ),
        v.metadata({ examples: ['VERCEL'] }),
      ),
    ),
    'x-artifact-client-interactive': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1),
        ),
        v.description('1 if the client is an interactive shell. Otherwise 0'),
        v.metadata({ examples: [0] }),
      ),
    ),
    'x-artifact-tag': v.optional(
      v.pipe(
        v.pipe(v.string(), v.maxCodePoints(600)),
        v.description(
          'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
        ),
        v.metadata({ examples: ['Tc0BmHvJYMIYJ62/zx87YqO0Flxk+5Ovip25NY825CQ='] }),
      ),
    ),
  }),
  response: v.object({
    urls: v.pipe(
      v.array(v.string()),
      v.description('Array of URLs where the artifact was updated'),
      v.metadata({
        examples: [['https://api.vercel.com/v2/now/artifact/12HKQaOmR5t5Uy6vdcQsNIiZgHGB']],
      }),
    ),
  }),
})

export const headV8ArtifactsHashHandler = defineHandler({
  param: v.object({
    hash: v.pipe(
      v.string(),
      v.description('The artifact hash'),
      v.metadata({ examples: ['12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
})

export const getV9ProjectsHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.pipe(
        v.string(),
        v.description('Query only projects updated after the given timestamp'),
      ),
      gitForkProtection: v.pipe(
        v.picklist(['1', '0']),
        v.description(
          "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
        ),
        v.metadata({ examples: ['1'] }),
      ),
      limit: v.pipe(v.string(), v.description('Limit the number of projects returned')),
      search: v.pipe(v.string(), v.description('Search projects by the name field')),
      repo: v.pipe(
        v.string(),
        v.description('Filter results by repo. Also used for project count'),
      ),
      repoId: v.pipe(v.string(), v.description('Filter results by Repository ID.')),
      repoUrl: v.pipe(
        v.string(),
        v.description('Filter results by Repository URL.'),
        v.metadata({ examples: ['https://github.com/vercel/next.js'] }),
      ),
      excludeRepos: v.pipe(
        v.string(),
        v.description('Filter results by excluding those projects that belong to a repo'),
      ),
      edgeConfigId: v.pipe(v.string(), v.description('Filter results by connected Edge Config ID')),
      edgeConfigTokenId: v.pipe(
        v.string(),
        v.description('Filter results by connected Edge Config Token ID'),
      ),
      connectConfigurationId: v.pipe(
        v.string(),
        v.description('Filter results by linked Connect configuration ID'),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.object({
    pagination: PaginationSchema,
    projects: v.array(
      v.object({
        accountId: v.string(),
        analytics: v.optional(
          v.object({
            canceledAt: v.nullable(v.number()),
            disabledAt: v.number(),
            enabledAt: v.number(),
            id: v.string(),
            paidAt: v.optional(v.number()),
            sampleRatePercent: v.optional(v.nullable(v.number())),
            spendLimitInDollars: v.optional(v.nullable(v.number())),
          }),
        ),
        autoExposeSystemEnvs: v.optional(v.boolean()),
        buildCommand: v.optional(v.nullable(v.string())),
        commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
        connectConfigurationId: v.optional(v.nullable(v.string())),
        createdAt: v.optional(v.number()),
        devCommand: v.optional(v.nullable(v.string())),
        directoryListing: v.boolean(),
        enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
        env: v.optional(
          v.array(
            v.object({
              configurationId: v.optional(v.nullable(v.string())),
              createdAt: v.optional(v.number()),
              createdBy: v.optional(v.nullable(v.string())),
              decrypted: v.optional(
                v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
              ),
              edgeConfigId: v.optional(v.nullable(v.string())),
              edgeConfigTokenId: v.optional(v.nullable(v.string())),
              gitBranch: v.optional(v.string()),
              id: v.optional(v.string()),
              key: v.string(),
              target: v.optional(
                v.union([
                  v.array(
                    v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                  ),
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ]),
              ),
              type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
              updatedAt: v.optional(v.number()),
              updatedBy: v.optional(v.nullable(v.string())),
              value: v.string(),
            }),
          ),
        ),
        framework: v.optional(
          v.nullable(
            v.picklist([
              'blitzjs',
              'nextjs',
              'gatsby',
              'remix',
              'astro',
              'hexo',
              'eleventy',
              'docusaurus-2',
              'docusaurus',
              'preact',
              'solidstart',
              'dojo',
              'ember',
              'vue',
              'scully',
              'ionic-angular',
              'angular',
              'polymer',
              'svelte',
              'sveltekit',
              'sveltekit-1',
              'ionic-react',
              'create-react-app',
              'gridsome',
              'umijs',
              'sapper',
              'saber',
              'stencil',
              'nuxtjs',
              'redwoodjs',
              'hugo',
              'jekyll',
              'brunch',
              'middleman',
              'zola',
              'hydrogen',
              'vite',
              'vitepress',
              'vuepress',
              'parcel',
              'sanity',
            ]),
          ),
        ),
        gitForkProtection: v.optional(v.boolean()),
        hasFloatingAliases: v.optional(v.boolean()),
        id: v.string(),
        installCommand: v.optional(v.nullable(v.string())),
        lastRollbackTarget: v.optional(
          v.nullable(
            v.object({
              fromDeploymentId: v.string(),
              jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
              requestedAt: v.number(),
              toDeploymentId: v.string(),
            }),
          ),
        ),
        latestDeployments: v.optional(
          v.array(
            v.object({
              alias: v.optional(v.array(v.string())),
              aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
              aliasError: v.optional(
                v.nullable(v.object({ code: v.string(), message: v.string() })),
              ),
              aliasFinal: v.optional(v.nullable(v.string())),
              automaticAliases: v.optional(v.array(v.string())),
              buildingAt: v.optional(v.number()),
              builds: v.optional(
                v.array(
                  v.object({
                    dest: v.optional(v.string()),
                    src: v.optional(v.string()),
                    use: v.string(),
                  }),
                ),
              ),
              checksConclusion: v.optional(
                v.picklist(['succeeded', 'failed', 'skipped', 'canceled']),
              ),
              checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
              createdAt: v.number(),
              createdIn: v.string(),
              creator: v.nullable(
                v.object({
                  email: v.string(),
                  githubLogin: v.optional(v.string()),
                  gitlabLogin: v.optional(v.string()),
                  uid: v.string(),
                  username: v.string(),
                }),
              ),
              deploymentHostname: v.string(),
              forced: v.optional(v.boolean()),
              id: v.string(),
              meta: v.optional(
                v.pipe(
                  v.record(v.string(), v.string()),
                  v.description('Construct a type with a set of properties K of type T'),
                ),
              ),
              monorepoManager: v.optional(v.nullable(v.string())),
              name: v.string(),
              plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
              previewCommentsEnabled: v.optional(
                v.pipe(
                  v.boolean(),
                  v.description('Whether or not preview comments are enabled for the deployment'),
                  v.metadata({ examples: [false] }),
                ),
              ),
              private: v.boolean(),
              readyAt: v.optional(v.number()),
              readyState: v.picklist([
                'BUILDING',
                'ERROR',
                'INITIALIZING',
                'QUEUED',
                'READY',
                'CANCELED',
              ]),
              requestedAt: v.optional(v.number()),
              target: v.optional(v.nullable(v.string())),
              teamId: v.optional(v.nullable(v.string())),
              type: v.literal('LAMBDAS'),
              url: v.string(),
              userId: v.string(),
              withCache: v.optional(v.boolean()),
            }),
          ),
        ),
        link: v.optional(
          v.union([
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              org: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              repo: v.optional(v.string()),
              repoId: v.optional(v.number()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('github')),
              updatedAt: v.optional(v.number()),
            }),
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              projectId: v.optional(v.string()),
              projectName: v.optional(v.string()),
              projectNameWithNamespace: v.optional(v.string()),
              projectNamespace: v.optional(v.string()),
              projectUrl: v.optional(v.string()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('gitlab')),
              updatedAt: v.optional(v.number()),
            }),
            v.object({
              createdAt: v.optional(v.number()),
              deployHooks: v.array(
                v.object({
                  createdAt: v.optional(v.number()),
                  id: v.string(),
                  name: v.string(),
                  ref: v.string(),
                  url: v.string(),
                }),
              ),
              gitCredentialId: v.optional(v.string()),
              name: v.optional(v.string()),
              owner: v.optional(v.string()),
              productionBranch: v.optional(v.string()),
              slug: v.optional(v.string()),
              sourceless: v.optional(v.boolean()),
              type: v.optional(v.literal('bitbucket')),
              updatedAt: v.optional(v.number()),
              uuid: v.optional(v.string()),
              workspaceUuid: v.optional(v.string()),
            }),
          ]),
        ),
        live: v.optional(v.boolean()),
        name: v.string(),
        nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
        outputDirectory: v.optional(v.nullable(v.string())),
        passwordProtection: v.optional(
          v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
        ),
        permissions: v.optional(
          v.partial(
            v.object({
              Monitoring: v.array(ACLActionSchema),
              aliasGlobal: v.array(ACLActionSchema),
              aliasProject: v.array(ACLActionSchema),
              aliasProtectionBypass: v.array(ACLActionSchema),
              analytics: v.array(ACLActionSchema),
              analyticsSampling: v.array(ACLActionSchema),
              analyticsUsage: v.array(ACLActionSchema),
              auditLog: v.array(ACLActionSchema),
              awsBillingIntegration: v.array(ACLActionSchema),
              billingAddress: v.array(ACLActionSchema),
              billingInformation: v.array(ACLActionSchema),
              billingInvoice: v.array(ACLActionSchema),
              billingInvoiceEmailRecipient: v.array(ACLActionSchema),
              billingInvoiceLanguage: v.array(ACLActionSchema),
              billingPlan: v.array(ACLActionSchema),
              billingPurchaseOrder: v.array(ACLActionSchema),
              billingTaxId: v.array(ACLActionSchema),
              cacheArtifact: v.array(ACLActionSchema),
              cacheArtifactUsageEvent: v.array(ACLActionSchema),
              concurrentBuilds: v.array(ACLActionSchema),
              connect: v.array(ACLActionSchema),
              connectConfiguration: v.array(ACLActionSchema),
              connectConfigurationLink: v.array(ACLActionSchema),
              deployment: v.array(ACLActionSchema),
              deploymentCheck: v.array(ACLActionSchema),
              deploymentCheckPreview: v.array(ACLActionSchema),
              deploymentPreview: v.array(ACLActionSchema),
              deploymentPrivate: v.array(ACLActionSchema),
              deploymentProductionGit: v.array(ACLActionSchema),
              deploymentRollback: v.array(ACLActionSchema),
              domain: v.array(ACLActionSchema),
              domainAcceptDelegation: v.array(ACLActionSchema),
              domainAuthCodes: v.array(ACLActionSchema),
              domainCertificate: v.array(ACLActionSchema),
              domainCheckConfig: v.array(ACLActionSchema),
              domainMove: v.array(ACLActionSchema),
              domainPurchase: v.array(ACLActionSchema),
              domainRecord: v.array(ACLActionSchema),
              domainTransferIn: v.array(ACLActionSchema),
              edgeConfig: v.array(ACLActionSchema),
              edgeConfigItem: v.array(ACLActionSchema),
              edgeConfigToken: v.array(ACLActionSchema),
              endpointVerification: v.array(ACLActionSchema),
              event: v.array(ACLActionSchema),
              fileUpload: v.array(ACLActionSchema),
              gitRepository: v.array(ACLActionSchema),
              integration: v.array(ACLActionSchema),
              integrationConfiguration: v.array(ACLActionSchema),
              integrationConfigurationProjects: v.array(ACLActionSchema),
              integrationConfigurationTransfer: v.array(ACLActionSchema),
              integrationVercelConfigurationOverride: v.array(ACLActionSchema),
              job: v.array(ACLActionSchema),
              logDrain: v.array(ACLActionSchema),
              monitoringChart: v.array(ACLActionSchema),
              monitoringQuery: v.array(ACLActionSchema),
              notificationDomainConfiguration: v.array(ACLActionSchema),
              notificationDomainExpire: v.array(ACLActionSchema),
              notificationDomainMoved: v.array(ACLActionSchema),
              notificationDomainPurchase: v.array(ACLActionSchema),
              notificationDomainRenewal: v.array(ACLActionSchema),
              notificationDomainTransfer: v.array(ACLActionSchema),
              notificationDomainUnverified: v.array(ACLActionSchema),
              notificationPaymentFailed: v.array(ACLActionSchema),
              notificationSpendCap: v.array(ACLActionSchema),
              notificationUsageAlert: v.array(ACLActionSchema),
              openTelemetryEndpoint: v.array(ACLActionSchema),
              passwordProtection: v.array(ACLActionSchema),
              paymentMethod: v.array(ACLActionSchema),
              permissions: v.array(ACLActionSchema),
              previewDeploymentSuffix: v.array(ACLActionSchema),
              proTrialOnboarding: v.array(ACLActionSchema),
              project: v.array(ACLActionSchema),
              projectDeploymentHook: v.array(ACLActionSchema),
              projectDomain: v.array(ACLActionSchema),
              projectDomainMove: v.array(ACLActionSchema),
              projectEnvVars: v.array(ACLActionSchema),
              projectEnvVarsProduction: v.array(ACLActionSchema),
              projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
              projectIntegrationConfiguration: v.array(ACLActionSchema),
              projectLink: v.array(ACLActionSchema),
              projectMember: v.array(ACLActionSchema),
              projectProductionBranch: v.array(ACLActionSchema),
              projectProtectionBypass: v.array(ACLActionSchema),
              projectTransfer: v.array(ACLActionSchema),
              rateLimit: v.array(ACLActionSchema),
              redis: v.array(ACLActionSchema),
              remoteCaching: v.array(ACLActionSchema),
              samlConfig: v.array(ACLActionSchema),
              secret: v.array(ACLActionSchema),
              sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
              sharedEnvVars: v.array(ACLActionSchema),
              sharedEnvVarsProduction: v.array(ACLActionSchema),
              spendCapConfiguration: v.array(ACLActionSchema),
              spendCapState: v.array(ACLActionSchema),
              supportCase: v.array(ACLActionSchema),
              supportCaseComment: v.array(ACLActionSchema),
              team: v.array(ACLActionSchema),
              teamAccessRequest: v.array(ACLActionSchema),
              teamFellowMembership: v.array(ACLActionSchema),
              teamInvite: v.array(ACLActionSchema),
              teamInviteCode: v.array(ACLActionSchema),
              teamJoin: v.array(ACLActionSchema),
              teamOwnMembership: v.array(ACLActionSchema),
              teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
              token: v.array(ACLActionSchema),
              usage: v.array(ACLActionSchema),
              user: v.array(ACLActionSchema),
              userConnection: v.array(ACLActionSchema),
              webAnalytics: v.array(ACLActionSchema),
              webhook: v.array(ACLActionSchema),
              'webhook-event': v.array(ACLActionSchema),
            }),
          ),
        ),
        protectionBypass: v.optional(
          v.pipe(
            v.record(v.string(), v.string()),
            v.description('Construct a type with a set of properties K of type T'),
          ),
        ),
        publicSource: v.optional(v.nullable(v.boolean())),
        rootDirectory: v.optional(v.nullable(v.string())),
        serverlessFunctionRegion: v.optional(v.nullable(v.string())),
        skipGitConnectDuringLink: v.optional(v.boolean()),
        sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
        ssoProtection: v.optional(
          v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
        ),
        targets: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.string(),
                v.description("An object containing the deployment's metadata"),
                v.metadata({ examples: [{ foo: 'bar' }] }),
              ),
            ),
            v.description("An object containing the deployment's metadata"),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        transferCompletedAt: v.optional(v.number()),
        transferStartedAt: v.optional(v.number()),
        transferToAccountId: v.optional(v.string()),
        transferredFromAccountId: v.optional(v.string()),
        updatedAt: v.optional(v.number()),
      }),
    ),
  }),
})

export const postV9ProjectsHandler = defineHandler({
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.strictObject({
    buildCommand: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The build command for this project. When `null` is used this value will be automatically detected',
        ),
      ),
    ),
    commandForIgnoringBuildStep: v.optional(v.nullable(v.pipe(v.string(), v.maxCodePoints(256)))),
    devCommand: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The dev command for this project. When `null` is used this value will be automatically detected',
        ),
      ),
    ),
    environmentVariables: v.optional(
      v.pipe(
        v.array(
          v.object({
            gitBranch: v.optional(
              v.pipe(
                v.pipe(v.string(), v.maxCodePoints(250)),
                v.description('The git branch of the environment variable'),
                v.metadata({ examples: ['feature-1'] }),
              ),
            ),
            key: v.pipe(v.string(), v.description('Name of the ENV variable')),
            target: v.pipe(
              v.union([
                v.picklist([
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                ]),
                v.array(
                  v.picklist([
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                    'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                  ]),
                ),
              ]),
              v.description('Deployment Target or Targets in which the ENV variable will be used'),
            ),
            type: v.optional(
              v.pipe(
                v.picklist(['system', 'secret', 'encrypted', 'plain']),
                v.description('Type of the ENV variable'),
              ),
            ),
            value: v.pipe(v.string(), v.description('Value for the ENV variable')),
          }),
        ),
        v.description('Collection of ENV Variables the Project will use'),
      ),
    ),
    framework: v.optional(
      v.pipe(
        v.union([
          v.null(),
          v.literal('blitzjs'),
          v.literal('nextjs'),
          v.literal('gatsby'),
          v.literal('remix'),
          v.literal('astro'),
          v.literal('hexo'),
          v.literal('eleventy'),
          v.literal('docusaurus-2'),
          v.literal('docusaurus'),
          v.literal('preact'),
          v.literal('solidstart'),
          v.literal('dojo'),
          v.literal('ember'),
          v.literal('vue'),
          v.literal('scully'),
          v.literal('ionic-angular'),
          v.literal('angular'),
          v.literal('polymer'),
          v.literal('svelte'),
          v.literal('sveltekit'),
          v.literal('sveltekit-1'),
          v.literal('ionic-react'),
          v.literal('create-react-app'),
          v.literal('gridsome'),
          v.literal('umijs'),
          v.literal('sapper'),
          v.literal('saber'),
          v.literal('stencil'),
          v.literal('nuxtjs'),
          v.literal('redwoodjs'),
          v.literal('hugo'),
          v.literal('jekyll'),
          v.literal('brunch'),
          v.literal('middleman'),
          v.literal('zola'),
          v.literal('hydrogen'),
          v.literal('vite'),
          v.literal('vitepress'),
          v.literal('vuepress'),
          v.literal('parcel'),
          v.literal('sanity'),
        ]),
        v.description(
          'The framework that is being used for this project. When `null` is used no framework is selected',
        ),
      ),
    ),
    gitRepository: v.optional(
      v.pipe(
        v.object({
          repo: v.pipe(
            v.string(),
            v.description('The name of the git repository. For example: \\"vercel/next.js\\"'),
          ),
          type: v.pipe(
            v.picklist(['github', 'gitlab', 'bitbucket']),
            v.description('The Git Provider of the repository'),
          ),
        }),
        v.description(
          'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
        ),
      ),
    ),
    installCommand: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The install command for this project. When `null` is used this value will be automatically detected',
        ),
      ),
    ),
    name: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/), v.maxCodePoints(100)),
      v.description('The desired name for the project'),
      v.metadata({ examples: ['a-project-name'] }),
    ),
    outputDirectory: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The output directory of the project. When `null` is used this value will be automatically detected',
        ),
      ),
    ),
    publicSource: v.optional(
      v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Specifies whether the source code and logs of the deployments for this project should be public or not',
        ),
      ),
    ),
    rootDirectory: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
        ),
      ),
    ),
    serverlessFunctionRegion: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
        v.description('The region to deploy Serverless Functions in this project'),
      ),
    ),
    skipGitConnectDuringLink: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
        ),
        v.metadata({ deprecated: true }),
      ),
    ),
  }),
  response: v.object({
    accountId: v.string(),
    analytics: v.optional(
      v.object({
        canceledAt: v.nullable(v.number()),
        disabledAt: v.number(),
        enabledAt: v.number(),
        id: v.string(),
        paidAt: v.optional(v.number()),
        sampleRatePercent: v.optional(v.nullable(v.number())),
        spendLimitInDollars: v.optional(v.nullable(v.number())),
      }),
    ),
    autoExposeSystemEnvs: v.optional(v.boolean()),
    buildCommand: v.optional(v.nullable(v.string())),
    commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
    connectConfigurationId: v.optional(v.nullable(v.string())),
    createdAt: v.optional(v.number()),
    devCommand: v.optional(v.nullable(v.string())),
    directoryListing: v.boolean(),
    enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
    env: v.optional(
      v.array(
        v.object({
          configurationId: v.optional(v.nullable(v.string())),
          createdAt: v.optional(v.number()),
          createdBy: v.optional(v.nullable(v.string())),
          decrypted: v.optional(
            v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          ),
          edgeConfigId: v.optional(v.nullable(v.string())),
          edgeConfigTokenId: v.optional(v.nullable(v.string())),
          gitBranch: v.optional(v.string()),
          id: v.optional(v.string()),
          key: v.string(),
          target: v.optional(
            v.union([
              v.array(
                v.picklist(['production', 'preview', 'development', 'preview', 'development']),
              ),
              v.picklist(['production', 'preview', 'development', 'preview', 'development']),
            ]),
          ),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.optional(v.number()),
          updatedBy: v.optional(v.nullable(v.string())),
          value: v.string(),
        }),
      ),
    ),
    framework: v.optional(
      v.nullable(
        v.picklist([
          'blitzjs',
          'nextjs',
          'gatsby',
          'remix',
          'astro',
          'hexo',
          'eleventy',
          'docusaurus-2',
          'docusaurus',
          'preact',
          'solidstart',
          'dojo',
          'ember',
          'vue',
          'scully',
          'ionic-angular',
          'angular',
          'polymer',
          'svelte',
          'sveltekit',
          'sveltekit-1',
          'ionic-react',
          'create-react-app',
          'gridsome',
          'umijs',
          'sapper',
          'saber',
          'stencil',
          'nuxtjs',
          'redwoodjs',
          'hugo',
          'jekyll',
          'brunch',
          'middleman',
          'zola',
          'hydrogen',
          'vite',
          'vitepress',
          'vuepress',
          'parcel',
          'sanity',
        ]),
      ),
    ),
    gitForkProtection: v.optional(v.boolean()),
    hasFloatingAliases: v.optional(v.boolean()),
    id: v.string(),
    installCommand: v.optional(v.nullable(v.string())),
    lastRollbackTarget: v.optional(
      v.nullable(
        v.object({
          fromDeploymentId: v.string(),
          jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
          requestedAt: v.number(),
          toDeploymentId: v.string(),
        }),
      ),
    ),
    latestDeployments: v.optional(
      v.array(
        v.object({
          alias: v.optional(v.array(v.string())),
          aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
          aliasError: v.optional(v.nullable(v.object({ code: v.string(), message: v.string() }))),
          aliasFinal: v.optional(v.nullable(v.string())),
          automaticAliases: v.optional(v.array(v.string())),
          buildingAt: v.optional(v.number()),
          builds: v.optional(
            v.array(
              v.object({
                dest: v.optional(v.string()),
                src: v.optional(v.string()),
                use: v.string(),
              }),
            ),
          ),
          checksConclusion: v.optional(v.picklist(['succeeded', 'failed', 'skipped', 'canceled'])),
          checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
          createdAt: v.number(),
          createdIn: v.string(),
          creator: v.nullable(
            v.object({
              email: v.string(),
              githubLogin: v.optional(v.string()),
              gitlabLogin: v.optional(v.string()),
              uid: v.string(),
              username: v.string(),
            }),
          ),
          deploymentHostname: v.string(),
          forced: v.optional(v.boolean()),
          id: v.string(),
          meta: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('Construct a type with a set of properties K of type T'),
            ),
          ),
          monorepoManager: v.optional(v.nullable(v.string())),
          name: v.string(),
          plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
          previewCommentsEnabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether or not preview comments are enabled for the deployment'),
              v.metadata({ examples: [false] }),
            ),
          ),
          private: v.boolean(),
          readyAt: v.optional(v.number()),
          readyState: v.picklist([
            'BUILDING',
            'ERROR',
            'INITIALIZING',
            'QUEUED',
            'READY',
            'CANCELED',
          ]),
          requestedAt: v.optional(v.number()),
          target: v.optional(v.nullable(v.string())),
          teamId: v.optional(v.nullable(v.string())),
          type: v.literal('LAMBDAS'),
          url: v.string(),
          userId: v.string(),
          withCache: v.optional(v.boolean()),
        }),
      ),
    ),
    link: v.optional(
      v.union([
        v.object({
          createdAt: v.optional(v.number()),
          deployHooks: v.array(
            v.object({
              createdAt: v.optional(v.number()),
              id: v.string(),
              name: v.string(),
              ref: v.string(),
              url: v.string(),
            }),
          ),
          gitCredentialId: v.optional(v.string()),
          org: v.optional(v.string()),
          productionBranch: v.optional(v.string()),
          repo: v.optional(v.string()),
          repoId: v.optional(v.number()),
          sourceless: v.optional(v.boolean()),
          type: v.optional(v.literal('github')),
          updatedAt: v.optional(v.number()),
        }),
        v.object({
          createdAt: v.optional(v.number()),
          deployHooks: v.array(
            v.object({
              createdAt: v.optional(v.number()),
              id: v.string(),
              name: v.string(),
              ref: v.string(),
              url: v.string(),
            }),
          ),
          gitCredentialId: v.optional(v.string()),
          productionBranch: v.optional(v.string()),
          projectId: v.optional(v.string()),
          projectName: v.optional(v.string()),
          projectNameWithNamespace: v.optional(v.string()),
          projectNamespace: v.optional(v.string()),
          projectUrl: v.optional(v.string()),
          sourceless: v.optional(v.boolean()),
          type: v.optional(v.literal('gitlab')),
          updatedAt: v.optional(v.number()),
        }),
        v.object({
          createdAt: v.optional(v.number()),
          deployHooks: v.array(
            v.object({
              createdAt: v.optional(v.number()),
              id: v.string(),
              name: v.string(),
              ref: v.string(),
              url: v.string(),
            }),
          ),
          gitCredentialId: v.optional(v.string()),
          name: v.optional(v.string()),
          owner: v.optional(v.string()),
          productionBranch: v.optional(v.string()),
          slug: v.optional(v.string()),
          sourceless: v.optional(v.boolean()),
          type: v.optional(v.literal('bitbucket')),
          updatedAt: v.optional(v.number()),
          uuid: v.optional(v.string()),
          workspaceUuid: v.optional(v.string()),
        }),
      ]),
    ),
    live: v.optional(v.boolean()),
    name: v.string(),
    nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
    outputDirectory: v.optional(v.nullable(v.string())),
    passwordProtection: v.optional(
      v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
    ),
    permissions: v.optional(
      v.partial(
        v.object({
          Monitoring: v.array(ACLActionSchema),
          aliasGlobal: v.array(ACLActionSchema),
          aliasProject: v.array(ACLActionSchema),
          aliasProtectionBypass: v.array(ACLActionSchema),
          analytics: v.array(ACLActionSchema),
          analyticsSampling: v.array(ACLActionSchema),
          analyticsUsage: v.array(ACLActionSchema),
          auditLog: v.array(ACLActionSchema),
          awsBillingIntegration: v.array(ACLActionSchema),
          billingAddress: v.array(ACLActionSchema),
          billingInformation: v.array(ACLActionSchema),
          billingInvoice: v.array(ACLActionSchema),
          billingInvoiceEmailRecipient: v.array(ACLActionSchema),
          billingInvoiceLanguage: v.array(ACLActionSchema),
          billingPlan: v.array(ACLActionSchema),
          billingPurchaseOrder: v.array(ACLActionSchema),
          billingTaxId: v.array(ACLActionSchema),
          cacheArtifact: v.array(ACLActionSchema),
          cacheArtifactUsageEvent: v.array(ACLActionSchema),
          concurrentBuilds: v.array(ACLActionSchema),
          connect: v.array(ACLActionSchema),
          connectConfiguration: v.array(ACLActionSchema),
          connectConfigurationLink: v.array(ACLActionSchema),
          deployment: v.array(ACLActionSchema),
          deploymentCheck: v.array(ACLActionSchema),
          deploymentCheckPreview: v.array(ACLActionSchema),
          deploymentPreview: v.array(ACLActionSchema),
          deploymentPrivate: v.array(ACLActionSchema),
          deploymentProductionGit: v.array(ACLActionSchema),
          deploymentRollback: v.array(ACLActionSchema),
          domain: v.array(ACLActionSchema),
          domainAcceptDelegation: v.array(ACLActionSchema),
          domainAuthCodes: v.array(ACLActionSchema),
          domainCertificate: v.array(ACLActionSchema),
          domainCheckConfig: v.array(ACLActionSchema),
          domainMove: v.array(ACLActionSchema),
          domainPurchase: v.array(ACLActionSchema),
          domainRecord: v.array(ACLActionSchema),
          domainTransferIn: v.array(ACLActionSchema),
          edgeConfig: v.array(ACLActionSchema),
          edgeConfigItem: v.array(ACLActionSchema),
          edgeConfigToken: v.array(ACLActionSchema),
          endpointVerification: v.array(ACLActionSchema),
          event: v.array(ACLActionSchema),
          fileUpload: v.array(ACLActionSchema),
          gitRepository: v.array(ACLActionSchema),
          integration: v.array(ACLActionSchema),
          integrationConfiguration: v.array(ACLActionSchema),
          integrationConfigurationProjects: v.array(ACLActionSchema),
          integrationConfigurationTransfer: v.array(ACLActionSchema),
          integrationVercelConfigurationOverride: v.array(ACLActionSchema),
          job: v.array(ACLActionSchema),
          logDrain: v.array(ACLActionSchema),
          monitoringChart: v.array(ACLActionSchema),
          monitoringQuery: v.array(ACLActionSchema),
          notificationDomainConfiguration: v.array(ACLActionSchema),
          notificationDomainExpire: v.array(ACLActionSchema),
          notificationDomainMoved: v.array(ACLActionSchema),
          notificationDomainPurchase: v.array(ACLActionSchema),
          notificationDomainRenewal: v.array(ACLActionSchema),
          notificationDomainTransfer: v.array(ACLActionSchema),
          notificationDomainUnverified: v.array(ACLActionSchema),
          notificationPaymentFailed: v.array(ACLActionSchema),
          notificationSpendCap: v.array(ACLActionSchema),
          notificationUsageAlert: v.array(ACLActionSchema),
          openTelemetryEndpoint: v.array(ACLActionSchema),
          passwordProtection: v.array(ACLActionSchema),
          paymentMethod: v.array(ACLActionSchema),
          permissions: v.array(ACLActionSchema),
          previewDeploymentSuffix: v.array(ACLActionSchema),
          proTrialOnboarding: v.array(ACLActionSchema),
          project: v.array(ACLActionSchema),
          projectDeploymentHook: v.array(ACLActionSchema),
          projectDomain: v.array(ACLActionSchema),
          projectDomainMove: v.array(ACLActionSchema),
          projectEnvVars: v.array(ACLActionSchema),
          projectEnvVarsProduction: v.array(ACLActionSchema),
          projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
          projectIntegrationConfiguration: v.array(ACLActionSchema),
          projectLink: v.array(ACLActionSchema),
          projectMember: v.array(ACLActionSchema),
          projectProductionBranch: v.array(ACLActionSchema),
          projectProtectionBypass: v.array(ACLActionSchema),
          projectTransfer: v.array(ACLActionSchema),
          rateLimit: v.array(ACLActionSchema),
          redis: v.array(ACLActionSchema),
          remoteCaching: v.array(ACLActionSchema),
          samlConfig: v.array(ACLActionSchema),
          secret: v.array(ACLActionSchema),
          sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
          sharedEnvVars: v.array(ACLActionSchema),
          sharedEnvVarsProduction: v.array(ACLActionSchema),
          spendCapConfiguration: v.array(ACLActionSchema),
          spendCapState: v.array(ACLActionSchema),
          supportCase: v.array(ACLActionSchema),
          supportCaseComment: v.array(ACLActionSchema),
          team: v.array(ACLActionSchema),
          teamAccessRequest: v.array(ACLActionSchema),
          teamFellowMembership: v.array(ACLActionSchema),
          teamInvite: v.array(ACLActionSchema),
          teamInviteCode: v.array(ACLActionSchema),
          teamJoin: v.array(ACLActionSchema),
          teamOwnMembership: v.array(ACLActionSchema),
          teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
          token: v.array(ACLActionSchema),
          usage: v.array(ACLActionSchema),
          user: v.array(ACLActionSchema),
          userConnection: v.array(ACLActionSchema),
          webAnalytics: v.array(ACLActionSchema),
          webhook: v.array(ACLActionSchema),
          'webhook-event': v.array(ACLActionSchema),
        }),
      ),
    ),
    protectionBypass: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Construct a type with a set of properties K of type T'),
      ),
    ),
    publicSource: v.optional(v.nullable(v.boolean())),
    rootDirectory: v.optional(v.nullable(v.string())),
    serverlessFunctionRegion: v.optional(v.nullable(v.string())),
    skipGitConnectDuringLink: v.optional(v.boolean()),
    sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
    ssoProtection: v.optional(
      v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
    ),
    targets: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description("An object containing the deployment's metadata"),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        v.description("An object containing the deployment's metadata"),
        v.metadata({ examples: [{ foo: 'bar' }] }),
      ),
    ),
    transferCompletedAt: v.optional(v.number()),
    transferStartedAt: v.optional(v.number()),
    transferToAccountId: v.optional(v.string()),
    transferredFromAccountId: v.optional(v.string()),
    updatedAt: v.optional(v.number()),
  }),
})

export const getV9ProjectsIdOrNameHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.union([
        v.string(),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ]),
      v.description('The unique project identifier or the project name'),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    accountId: v.string(),
    analytics: v.optional(
      v.object({
        canceledAt: v.nullable(v.number()),
        disabledAt: v.number(),
        enabledAt: v.number(),
        id: v.string(),
        paidAt: v.optional(v.number()),
        sampleRatePercent: v.optional(v.nullable(v.number())),
        spendLimitInDollars: v.optional(v.nullable(v.number())),
      }),
    ),
    autoExposeSystemEnvs: v.optional(v.boolean()),
    buildCommand: v.optional(v.nullable(v.string())),
    commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
    connectConfigurationId: v.optional(v.nullable(v.string())),
    createdAt: v.optional(v.number()),
    devCommand: v.optional(v.nullable(v.string())),
    directoryListing: v.boolean(),
    enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
    env: v.optional(
      v.array(
        v.object({
          configurationId: v.optional(v.nullable(v.string())),
          createdAt: v.optional(v.number()),
          createdBy: v.optional(v.nullable(v.string())),
          decrypted: v.optional(
            v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          ),
          edgeConfigId: v.optional(v.nullable(v.string())),
          edgeConfigTokenId: v.optional(v.nullable(v.string())),
          gitBranch: v.optional(v.string()),
          id: v.optional(v.string()),
          key: v.string(),
          target: v.optional(
            v.union([
              v.array(
                v.picklist(['production', 'preview', 'development', 'preview', 'development']),
              ),
              v.picklist(['production', 'preview', 'development', 'preview', 'development']),
            ]),
          ),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.optional(v.number()),
          updatedBy: v.optional(v.nullable(v.string())),
          value: v.string(),
        }),
      ),
    ),
    framework: v.optional(
      v.nullable(
        v.picklist([
          'blitzjs',
          'nextjs',
          'gatsby',
          'remix',
          'astro',
          'hexo',
          'eleventy',
          'docusaurus-2',
          'docusaurus',
          'preact',
          'solidstart',
          'dojo',
          'ember',
          'vue',
          'scully',
          'ionic-angular',
          'angular',
          'polymer',
          'svelte',
          'sveltekit',
          'sveltekit-1',
          'ionic-react',
          'create-react-app',
          'gridsome',
          'umijs',
          'sapper',
          'saber',
          'stencil',
          'nuxtjs',
          'redwoodjs',
          'hugo',
          'jekyll',
          'brunch',
          'middleman',
          'zola',
          'hydrogen',
          'vite',
          'vitepress',
          'vuepress',
          'parcel',
          'sanity',
        ]),
      ),
    ),
    gitForkProtection: v.optional(v.boolean()),
    hasFloatingAliases: v.optional(v.boolean()),
    id: v.string(),
    installCommand: v.optional(v.nullable(v.string())),
    lastRollbackTarget: v.optional(
      v.nullable(
        v.object({
          fromDeploymentId: v.string(),
          jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
          requestedAt: v.number(),
          toDeploymentId: v.string(),
        }),
      ),
    ),
    latestDeployments: v.optional(
      v.array(
        v.object({
          alias: v.optional(v.array(v.string())),
          aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
          aliasError: v.optional(v.nullable(v.object({ code: v.string(), message: v.string() }))),
          aliasFinal: v.optional(v.nullable(v.string())),
          automaticAliases: v.optional(v.array(v.string())),
          buildingAt: v.optional(v.number()),
          builds: v.optional(
            v.array(
              v.object({
                dest: v.optional(v.string()),
                src: v.optional(v.string()),
                use: v.string(),
              }),
            ),
          ),
          checksConclusion: v.optional(v.picklist(['succeeded', 'failed', 'skipped', 'canceled'])),
          checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
          createdAt: v.number(),
          createdIn: v.string(),
          creator: v.nullable(
            v.object({
              email: v.string(),
              githubLogin: v.optional(v.string()),
              gitlabLogin: v.optional(v.string()),
              uid: v.string(),
              username: v.string(),
            }),
          ),
          deploymentHostname: v.string(),
          forced: v.optional(v.boolean()),
          id: v.string(),
          meta: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('Construct a type with a set of properties K of type T'),
            ),
          ),
          monorepoManager: v.optional(v.nullable(v.string())),
          name: v.string(),
          plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
          previewCommentsEnabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether or not preview comments are enabled for the deployment'),
              v.metadata({ examples: [false] }),
            ),
          ),
          private: v.boolean(),
          readyAt: v.optional(v.number()),
          readyState: v.picklist([
            'BUILDING',
            'ERROR',
            'INITIALIZING',
            'QUEUED',
            'READY',
            'CANCELED',
          ]),
          requestedAt: v.optional(v.number()),
          target: v.optional(v.nullable(v.string())),
          teamId: v.optional(v.nullable(v.string())),
          type: v.literal('LAMBDAS'),
          url: v.string(),
          userId: v.string(),
          withCache: v.optional(v.boolean()),
        }),
      ),
    ),
    link: v.optional(
      v.union([
        v.object({
          createdAt: v.optional(v.number()),
          deployHooks: v.array(
            v.object({
              createdAt: v.optional(v.number()),
              id: v.string(),
              name: v.string(),
              ref: v.string(),
              url: v.string(),
            }),
          ),
          gitCredentialId: v.optional(v.string()),
          org: v.optional(v.string()),
          productionBranch: v.optional(v.string()),
          repo: v.optional(v.string()),
          repoId: v.optional(v.number()),
          sourceless: v.optional(v.boolean()),
          type: v.optional(v.literal('github')),
          updatedAt: v.optional(v.number()),
        }),
        v.object({
          createdAt: v.optional(v.number()),
          deployHooks: v.array(
            v.object({
              createdAt: v.optional(v.number()),
              id: v.string(),
              name: v.string(),
              ref: v.string(),
              url: v.string(),
            }),
          ),
          gitCredentialId: v.optional(v.string()),
          productionBranch: v.optional(v.string()),
          projectId: v.optional(v.string()),
          projectName: v.optional(v.string()),
          projectNameWithNamespace: v.optional(v.string()),
          projectNamespace: v.optional(v.string()),
          projectUrl: v.optional(v.string()),
          sourceless: v.optional(v.boolean()),
          type: v.optional(v.literal('gitlab')),
          updatedAt: v.optional(v.number()),
        }),
        v.object({
          createdAt: v.optional(v.number()),
          deployHooks: v.array(
            v.object({
              createdAt: v.optional(v.number()),
              id: v.string(),
              name: v.string(),
              ref: v.string(),
              url: v.string(),
            }),
          ),
          gitCredentialId: v.optional(v.string()),
          name: v.optional(v.string()),
          owner: v.optional(v.string()),
          productionBranch: v.optional(v.string()),
          slug: v.optional(v.string()),
          sourceless: v.optional(v.boolean()),
          type: v.optional(v.literal('bitbucket')),
          updatedAt: v.optional(v.number()),
          uuid: v.optional(v.string()),
          workspaceUuid: v.optional(v.string()),
        }),
      ]),
    ),
    live: v.optional(v.boolean()),
    name: v.string(),
    nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
    outputDirectory: v.optional(v.nullable(v.string())),
    passwordProtection: v.optional(
      v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
    ),
    permissions: v.optional(
      v.partial(
        v.object({
          Monitoring: v.array(ACLActionSchema),
          aliasGlobal: v.array(ACLActionSchema),
          aliasProject: v.array(ACLActionSchema),
          aliasProtectionBypass: v.array(ACLActionSchema),
          analytics: v.array(ACLActionSchema),
          analyticsSampling: v.array(ACLActionSchema),
          analyticsUsage: v.array(ACLActionSchema),
          auditLog: v.array(ACLActionSchema),
          awsBillingIntegration: v.array(ACLActionSchema),
          billingAddress: v.array(ACLActionSchema),
          billingInformation: v.array(ACLActionSchema),
          billingInvoice: v.array(ACLActionSchema),
          billingInvoiceEmailRecipient: v.array(ACLActionSchema),
          billingInvoiceLanguage: v.array(ACLActionSchema),
          billingPlan: v.array(ACLActionSchema),
          billingPurchaseOrder: v.array(ACLActionSchema),
          billingTaxId: v.array(ACLActionSchema),
          cacheArtifact: v.array(ACLActionSchema),
          cacheArtifactUsageEvent: v.array(ACLActionSchema),
          concurrentBuilds: v.array(ACLActionSchema),
          connect: v.array(ACLActionSchema),
          connectConfiguration: v.array(ACLActionSchema),
          connectConfigurationLink: v.array(ACLActionSchema),
          deployment: v.array(ACLActionSchema),
          deploymentCheck: v.array(ACLActionSchema),
          deploymentCheckPreview: v.array(ACLActionSchema),
          deploymentPreview: v.array(ACLActionSchema),
          deploymentPrivate: v.array(ACLActionSchema),
          deploymentProductionGit: v.array(ACLActionSchema),
          deploymentRollback: v.array(ACLActionSchema),
          domain: v.array(ACLActionSchema),
          domainAcceptDelegation: v.array(ACLActionSchema),
          domainAuthCodes: v.array(ACLActionSchema),
          domainCertificate: v.array(ACLActionSchema),
          domainCheckConfig: v.array(ACLActionSchema),
          domainMove: v.array(ACLActionSchema),
          domainPurchase: v.array(ACLActionSchema),
          domainRecord: v.array(ACLActionSchema),
          domainTransferIn: v.array(ACLActionSchema),
          edgeConfig: v.array(ACLActionSchema),
          edgeConfigItem: v.array(ACLActionSchema),
          edgeConfigToken: v.array(ACLActionSchema),
          endpointVerification: v.array(ACLActionSchema),
          event: v.array(ACLActionSchema),
          fileUpload: v.array(ACLActionSchema),
          gitRepository: v.array(ACLActionSchema),
          integration: v.array(ACLActionSchema),
          integrationConfiguration: v.array(ACLActionSchema),
          integrationConfigurationProjects: v.array(ACLActionSchema),
          integrationConfigurationTransfer: v.array(ACLActionSchema),
          integrationVercelConfigurationOverride: v.array(ACLActionSchema),
          job: v.array(ACLActionSchema),
          logDrain: v.array(ACLActionSchema),
          monitoringChart: v.array(ACLActionSchema),
          monitoringQuery: v.array(ACLActionSchema),
          notificationDomainConfiguration: v.array(ACLActionSchema),
          notificationDomainExpire: v.array(ACLActionSchema),
          notificationDomainMoved: v.array(ACLActionSchema),
          notificationDomainPurchase: v.array(ACLActionSchema),
          notificationDomainRenewal: v.array(ACLActionSchema),
          notificationDomainTransfer: v.array(ACLActionSchema),
          notificationDomainUnverified: v.array(ACLActionSchema),
          notificationPaymentFailed: v.array(ACLActionSchema),
          notificationSpendCap: v.array(ACLActionSchema),
          notificationUsageAlert: v.array(ACLActionSchema),
          openTelemetryEndpoint: v.array(ACLActionSchema),
          passwordProtection: v.array(ACLActionSchema),
          paymentMethod: v.array(ACLActionSchema),
          permissions: v.array(ACLActionSchema),
          previewDeploymentSuffix: v.array(ACLActionSchema),
          proTrialOnboarding: v.array(ACLActionSchema),
          project: v.array(ACLActionSchema),
          projectDeploymentHook: v.array(ACLActionSchema),
          projectDomain: v.array(ACLActionSchema),
          projectDomainMove: v.array(ACLActionSchema),
          projectEnvVars: v.array(ACLActionSchema),
          projectEnvVarsProduction: v.array(ACLActionSchema),
          projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
          projectIntegrationConfiguration: v.array(ACLActionSchema),
          projectLink: v.array(ACLActionSchema),
          projectMember: v.array(ACLActionSchema),
          projectProductionBranch: v.array(ACLActionSchema),
          projectProtectionBypass: v.array(ACLActionSchema),
          projectTransfer: v.array(ACLActionSchema),
          rateLimit: v.array(ACLActionSchema),
          redis: v.array(ACLActionSchema),
          remoteCaching: v.array(ACLActionSchema),
          samlConfig: v.array(ACLActionSchema),
          secret: v.array(ACLActionSchema),
          sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
          sharedEnvVars: v.array(ACLActionSchema),
          sharedEnvVarsProduction: v.array(ACLActionSchema),
          spendCapConfiguration: v.array(ACLActionSchema),
          spendCapState: v.array(ACLActionSchema),
          supportCase: v.array(ACLActionSchema),
          supportCaseComment: v.array(ACLActionSchema),
          team: v.array(ACLActionSchema),
          teamAccessRequest: v.array(ACLActionSchema),
          teamFellowMembership: v.array(ACLActionSchema),
          teamInvite: v.array(ACLActionSchema),
          teamInviteCode: v.array(ACLActionSchema),
          teamJoin: v.array(ACLActionSchema),
          teamOwnMembership: v.array(ACLActionSchema),
          teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
          token: v.array(ACLActionSchema),
          usage: v.array(ACLActionSchema),
          user: v.array(ACLActionSchema),
          userConnection: v.array(ACLActionSchema),
          webAnalytics: v.array(ACLActionSchema),
          webhook: v.array(ACLActionSchema),
          'webhook-event': v.array(ACLActionSchema),
        }),
      ),
    ),
    protectionBypass: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Construct a type with a set of properties K of type T'),
      ),
    ),
    publicSource: v.optional(v.nullable(v.boolean())),
    rootDirectory: v.optional(v.nullable(v.string())),
    serverlessFunctionRegion: v.optional(v.nullable(v.string())),
    skipGitConnectDuringLink: v.optional(v.boolean()),
    sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
    ssoProtection: v.optional(
      v.nullable(v.object({ deploymentType: v.picklist(['preview', 'all']) })),
    ),
    targets: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description("An object containing the deployment's metadata"),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        v.description("An object containing the deployment's metadata"),
        v.metadata({ examples: [{ foo: 'bar' }] }),
      ),
    ),
    transferCompletedAt: v.optional(v.number()),
    transferStartedAt: v.optional(v.number()),
    transferToAccountId: v.optional(v.string()),
    transferredFromAccountId: v.optional(v.string()),
    updatedAt: v.optional(v.number()),
  }),
})

export const deleteV9ProjectsIdOrNameHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
      v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
})

export const patchV9ProjectsIdOrNameHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
      v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.partial(
    v.strictObject({
      autoExposeSystemEnvs: v.boolean(),
      buildCommand: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The build command for this project. When `null` is used this value will be automatically detected',
        ),
      ),
      commandForIgnoringBuildStep: v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
      devCommand: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The dev command for this project. When `null` is used this value will be automatically detected',
        ),
      ),
      directoryListing: v.boolean(),
      enablePreviewFeedback: v.pipe(
        v.nullable(v.boolean()),
        v.description('Opt-in to Preview comments on the project level'),
      ),
      framework: v.pipe(
        v.nullable(
          v.picklist([
            'blitzjs',
            'nextjs',
            'gatsby',
            'remix',
            'astro',
            'hexo',
            'eleventy',
            'docusaurus-2',
            'docusaurus',
            'preact',
            'solidstart',
            'dojo',
            'ember',
            'vue',
            'scully',
            'ionic-angular',
            'angular',
            'polymer',
            'svelte',
            'sveltekit',
            'sveltekit-1',
            'ionic-react',
            'create-react-app',
            'gridsome',
            'umijs',
            'sapper',
            'saber',
            'stencil',
            'nuxtjs',
            'redwoodjs',
            'hugo',
            'jekyll',
            'brunch',
            'middleman',
            'zola',
            'hydrogen',
            'vite',
            'vitepress',
            'vuepress',
            'parcel',
            'sanity',
          ]),
        ),
        v.description(
          'The framework that is being used for this project. When `null` is used no framework is selected',
        ),
      ),
      gitForkProtection: v.pipe(
        v.boolean(),
        v.description(
          "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
        ),
      ),
      installCommand: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The install command for this project. When `null` is used this value will be automatically detected',
        ),
      ),
      name: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/), v.maxCodePoints(100)),
        v.description('The desired name for the project'),
        v.metadata({ examples: ['a-project-name'] }),
      ),
      nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
      outputDirectory: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The output directory of the project. When `null` is used this value will be automatically detected',
        ),
      ),
      passwordProtection: v.pipe(
        v.nullable(
          v.strictObject({
            deploymentType: v.pipe(
              v.picklist(['all', 'preview']),
              v.description(
                'Specify if the password will apply to every Deployment Target or just Preview',
              ),
            ),
            password: v.optional(
              v.pipe(
                v.nullable(v.pipe(v.string(), v.maxCodePoints(72))),
                v.description('The password that will be used to protect Project Deployments'),
              ),
            ),
          }),
        ),
        v.description('Allows to protect project deployments with a password'),
      ),
      publicSource: v.pipe(
        v.nullable(v.boolean()),
        v.description(
          'Specifies whether the source code and logs of the deployments for this project should be public or not',
        ),
      ),
      rootDirectory: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(256))),
        v.description(
          'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
        ),
      ),
      serverlessFunctionRegion: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(4))),
        v.description('The region to deploy Serverless Functions in this project'),
      ),
      skipGitConnectDuringLink: v.pipe(
        v.boolean(),
        v.description(
          'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
        ),
        v.metadata({ deprecated: true }),
      ),
      sourceFilesOutsideRootDirectory: v.pipe(
        v.boolean(),
        v.description('Indicates if there are source files outside of the root directory'),
      ),
      ssoProtection: v.pipe(
        v.nullable(
          v.strictObject({
            deploymentType: v.pipe(
              v.optional(v.picklist(['all', 'preview']), 'preview'),
              v.description(
                'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
              ),
            ),
          }),
        ),
        v.description(
          'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
        ),
      ),
    }),
  ),
  response: v.object({
    accountId: v.string(),
    analytics: v.optional(
      v.object({
        canceledAt: v.nullable(v.number()),
        disabledAt: v.number(),
        enabledAt: v.number(),
        id: v.string(),
        paidAt: v.optional(v.number()),
        sampleRatePercent: v.optional(v.nullable(v.number())),
        spendLimitInDollars: v.optional(v.nullable(v.number())),
      }),
    ),
    autoExposeSystemEnvs: v.optional(v.boolean()),
    buildCommand: v.optional(v.nullable(v.string())),
    commandForIgnoringBuildStep: v.optional(v.nullable(v.string())),
    connectConfigurationId: v.optional(v.nullable(v.string())),
    createdAt: v.optional(v.number()),
    devCommand: v.optional(v.nullable(v.string())),
    directoryListing: v.boolean(),
    enablePreviewFeedback: v.optional(v.nullable(v.boolean())),
    env: v.optional(
      v.array(
        v.object({
          configurationId: v.optional(v.nullable(v.string())),
          createdAt: v.optional(v.number()),
          createdBy: v.optional(v.nullable(v.string())),
          decrypted: v.optional(
            v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
          ),
          edgeConfigId: v.optional(v.nullable(v.string())),
          edgeConfigTokenId: v.optional(v.nullable(v.string())),
          gitBranch: v.optional(v.string()),
          id: v.optional(v.string()),
          key: v.string(),
          target: v.optional(
            v.union([
              v.array(
                v.picklist(['production', 'preview', 'development', 'preview', 'development']),
              ),
              v.picklist(['production', 'preview', 'development', 'preview', 'development']),
            ]),
          ),
          type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
          updatedAt: v.optional(v.number()),
          updatedBy: v.optional(v.nullable(v.string())),
          value: v.string(),
        }),
      ),
    ),
    framework: v.optional(
      v.nullable(
        v.picklist([
          'blitzjs',
          'nextjs',
          'gatsby',
          'remix',
          'astro',
          'hexo',
          'eleventy',
          'docusaurus-2',
          'docusaurus',
          'preact',
          'solidstart',
          'dojo',
          'ember',
          'vue',
          'scully',
          'ionic-angular',
          'angular',
          'polymer',
          'svelte',
          'sveltekit',
          'sveltekit-1',
          'ionic-react',
          'create-react-app',
          'gridsome',
          'umijs',
          'sapper',
          'saber',
          'stencil',
          'nuxtjs',
          'redwoodjs',
          'hugo',
          'jekyll',
          'brunch',
          'middleman',
          'zola',
          'hydrogen',
          'vite',
          'vitepress',
          'vuepress',
          'parcel',
          'sanity',
        ]),
      ),
    ),
    gitForkProtection: v.optional(v.boolean()),
    hasFloatingAliases: v.optional(v.boolean()),
    id: v.string(),
    installCommand: v.optional(v.nullable(v.string())),
    lastRollbackTarget: v.optional(
      v.nullable(
        v.object({
          fromDeploymentId: v.string(),
          jobStatus: v.picklist(['succeeded', 'failed', 'skipped', 'pending', 'in-progress']),
          requestedAt: v.number(),
          toDeploymentId: v.string(),
        }),
      ),
    ),
    latestDeployments: v.optional(
      v.array(
        v.object({
          alias: v.optional(v.array(v.string())),
          aliasAssigned: v.optional(v.nullable(v.union([v.number(), v.boolean()]))),
          aliasError: v.optional(v.nullable(v.object({ code: v.string(), message: v.string() }))),
          aliasFinal: v.optional(v.nullable(v.string())),
          automaticAliases: v.optional(v.array(v.string())),
          buildingAt: v.optional(v.number()),
          builds: v.optional(
            v.array(
              v.object({
                dest: v.optional(v.string()),
                src: v.optional(v.string()),
                use: v.string(),
              }),
            ),
          ),
          checksConclusion: v.optional(v.picklist(['succeeded', 'failed', 'skipped', 'canceled'])),
          checksState: v.optional(v.picklist(['registered', 'running', 'completed'])),
          createdAt: v.number(),
          createdIn: v.string(),
          creator: v.nullable(
            v.object({
              email: v.string(),
              githubLogin: v.optional(v.string()),
              gitlabLogin: v.optional(v.string()),
              uid: v.string(),
              username: v.string(),
            }),
          ),
          deploymentHostname: v.string(),
          forced: v.optional(v.boolean()),
          id: v.string(),
          meta: v.optional(
            v.pipe(
              v.record(v.string(), v.string()),
              v.description('Construct a type with a set of properties K of type T'),
            ),
          ),
          monorepoManager: v.optional(v.nullable(v.string())),
          name: v.string(),
          plan: v.picklist(['hobby', 'enterprise', 'pro', 'oss']),
          previewCommentsEnabled: v.optional(
            v.pipe(
              v.boolean(),
              v.description('Whether or not preview comments are enabled for the deployment'),
              v.metadata({ examples: [false] }),
            ),
          ),
          private: v.boolean(),
          readyAt: v.optional(v.number()),
          readyState: v.picklist([
            'BUILDING',
            'ERROR',
            'INITIALIZING',
            'QUEUED',
            'READY',
            'CANCELED',
          ]),
          requestedAt: v.optional(v.number()),
          target: v.optional(v.nullable(v.string())),
          teamId: v.optional(v.nullable(v.string())),
          type: v.literal('LAMBDAS'),
          url: v.string(),
          userId: v.string(),
          withCache: v.optional(v.boolean()),
        }),
      ),
    ),
    link: v.optional(
      v.union([
        v.object({
          createdAt: v.optional(v.number()),
          deployHooks: v.array(
            v.object({
              createdAt: v.optional(v.number()),
              id: v.string(),
              name: v.string(),
              ref: v.string(),
              url: v.string(),
            }),
          ),
          gitCredentialId: v.optional(v.string()),
          org: v.optional(v.string()),
          productionBranch: v.optional(v.string()),
          repo: v.optional(v.string()),
          repoId: v.optional(v.number()),
          sourceless: v.optional(v.boolean()),
          type: v.optional(v.literal('github')),
          updatedAt: v.optional(v.number()),
        }),
        v.object({
          createdAt: v.optional(v.number()),
          deployHooks: v.array(
            v.object({
              createdAt: v.optional(v.number()),
              id: v.string(),
              name: v.string(),
              ref: v.string(),
              url: v.string(),
            }),
          ),
          gitCredentialId: v.optional(v.string()),
          productionBranch: v.optional(v.string()),
          projectId: v.optional(v.string()),
          projectName: v.optional(v.string()),
          projectNameWithNamespace: v.optional(v.string()),
          projectNamespace: v.optional(v.string()),
          projectUrl: v.optional(v.string()),
          sourceless: v.optional(v.boolean()),
          type: v.optional(v.literal('gitlab')),
          updatedAt: v.optional(v.number()),
        }),
        v.object({
          createdAt: v.optional(v.number()),
          deployHooks: v.array(
            v.object({
              createdAt: v.optional(v.number()),
              id: v.string(),
              name: v.string(),
              ref: v.string(),
              url: v.string(),
            }),
          ),
          gitCredentialId: v.optional(v.string()),
          name: v.optional(v.string()),
          owner: v.optional(v.string()),
          productionBranch: v.optional(v.string()),
          slug: v.optional(v.string()),
          sourceless: v.optional(v.boolean()),
          type: v.optional(v.literal('bitbucket')),
          updatedAt: v.optional(v.number()),
          uuid: v.optional(v.string()),
          workspaceUuid: v.optional(v.string()),
        }),
      ]),
    ),
    live: v.optional(v.boolean()),
    name: v.string(),
    nodeVersion: v.picklist(['18.x', '16.x', '14.x', '12.x', '10.x']),
    outputDirectory: v.optional(v.nullable(v.string())),
    passwordProtection: v.optional(
      v.nullable(v.object({ deploymentType: v.picklist(['all', 'preview']) })),
    ),
    permissions: v.optional(
      v.partial(
        v.object({
          Monitoring: v.array(ACLActionSchema),
          aliasGlobal: v.array(ACLActionSchema),
          aliasProject: v.array(ACLActionSchema),
          aliasProtectionBypass: v.array(ACLActionSchema),
          analytics: v.array(ACLActionSchema),
          analyticsSampling: v.array(ACLActionSchema),
          analyticsUsage: v.array(ACLActionSchema),
          auditLog: v.array(ACLActionSchema),
          awsBillingIntegration: v.array(ACLActionSchema),
          billingAddress: v.array(ACLActionSchema),
          billingInformation: v.array(ACLActionSchema),
          billingInvoice: v.array(ACLActionSchema),
          billingInvoiceEmailRecipient: v.array(ACLActionSchema),
          billingInvoiceLanguage: v.array(ACLActionSchema),
          billingPlan: v.array(ACLActionSchema),
          billingPurchaseOrder: v.array(ACLActionSchema),
          billingTaxId: v.array(ACLActionSchema),
          cacheArtifact: v.array(ACLActionSchema),
          cacheArtifactUsageEvent: v.array(ACLActionSchema),
          concurrentBuilds: v.array(ACLActionSchema),
          connect: v.array(ACLActionSchema),
          connectConfiguration: v.array(ACLActionSchema),
          connectConfigurationLink: v.array(ACLActionSchema),
          deployment: v.array(ACLActionSchema),
          deploymentCheck: v.array(ACLActionSchema),
          deploymentCheckPreview: v.array(ACLActionSchema),
          deploymentPreview: v.array(ACLActionSchema),
          deploymentPrivate: v.array(ACLActionSchema),
          deploymentProductionGit: v.array(ACLActionSchema),
          deploymentRollback: v.array(ACLActionSchema),
          domain: v.array(ACLActionSchema),
          domainAcceptDelegation: v.array(ACLActionSchema),
          domainAuthCodes: v.array(ACLActionSchema),
          domainCertificate: v.array(ACLActionSchema),
          domainCheckConfig: v.array(ACLActionSchema),
          domainMove: v.array(ACLActionSchema),
          domainPurchase: v.array(ACLActionSchema),
          domainRecord: v.array(ACLActionSchema),
          domainTransferIn: v.array(ACLActionSchema),
          edgeConfig: v.array(ACLActionSchema),
          edgeConfigItem: v.array(ACLActionSchema),
          edgeConfigToken: v.array(ACLActionSchema),
          endpointVerification: v.array(ACLActionSchema),
          event: v.array(ACLActionSchema),
          fileUpload: v.array(ACLActionSchema),
          gitRepository: v.array(ACLActionSchema),
          integration: v.array(ACLActionSchema),
          integrationConfiguration: v.array(ACLActionSchema),
          integrationConfigurationProjects: v.array(ACLActionSchema),
          integrationConfigurationTransfer: v.array(ACLActionSchema),
          integrationVercelConfigurationOverride: v.array(ACLActionSchema),
          job: v.array(ACLActionSchema),
          logDrain: v.array(ACLActionSchema),
          monitoringChart: v.array(ACLActionSchema),
          monitoringQuery: v.array(ACLActionSchema),
          notificationDomainConfiguration: v.array(ACLActionSchema),
          notificationDomainExpire: v.array(ACLActionSchema),
          notificationDomainMoved: v.array(ACLActionSchema),
          notificationDomainPurchase: v.array(ACLActionSchema),
          notificationDomainRenewal: v.array(ACLActionSchema),
          notificationDomainTransfer: v.array(ACLActionSchema),
          notificationDomainUnverified: v.array(ACLActionSchema),
          notificationPaymentFailed: v.array(ACLActionSchema),
          notificationSpendCap: v.array(ACLActionSchema),
          notificationUsageAlert: v.array(ACLActionSchema),
          openTelemetryEndpoint: v.array(ACLActionSchema),
          passwordProtection: v.array(ACLActionSchema),
          paymentMethod: v.array(ACLActionSchema),
          permissions: v.array(ACLActionSchema),
          previewDeploymentSuffix: v.array(ACLActionSchema),
          proTrialOnboarding: v.array(ACLActionSchema),
          project: v.array(ACLActionSchema),
          projectDeploymentHook: v.array(ACLActionSchema),
          projectDomain: v.array(ACLActionSchema),
          projectDomainMove: v.array(ACLActionSchema),
          projectEnvVars: v.array(ACLActionSchema),
          projectEnvVarsProduction: v.array(ACLActionSchema),
          projectEnvVarsUnownedByIntegration: v.array(ACLActionSchema),
          projectIntegrationConfiguration: v.array(ACLActionSchema),
          projectLink: v.array(ACLActionSchema),
          projectMember: v.array(ACLActionSchema),
          projectProductionBranch: v.array(ACLActionSchema),
          projectProtectionBypass: v.array(ACLActionSchema),
          projectTransfer: v.array(ACLActionSchema),
          rateLimit: v.array(ACLActionSchema),
          redis: v.array(ACLActionSchema),
          remoteCaching: v.array(ACLActionSchema),
          samlConfig: v.array(ACLActionSchema),
          secret: v.array(ACLActionSchema),
          sensitiveEnvironmentVariablePolicy: v.array(ACLActionSchema),
          sharedEnvVars: v.array(ACLActionSchema),
          sharedEnvVarsProduction: v.array(ACLActionSchema),
          spendCapConfiguration: v.array(ACLActionSchema),
          spendCapState: v.array(ACLActionSchema),
          supportCase: v.array(ACLActionSchema),
          supportCaseComment: v.array(ACLActionSchema),
          team: v.array(ACLActionSchema),
          teamAccessRequest: v.array(ACLActionSchema),
          teamFellowMembership: v.array(ACLActionSchema),
          teamInvite: v.array(ACLActionSchema),
          teamInviteCode: v.array(ACLActionSchema),
          teamJoin: v.array(ACLActionSchema),
          teamOwnMembership: v.array(ACLActionSchema),
          teamOwnMembershipDisconnectSAML: v.array(ACLActionSchema),
          token: v.array(ACLActionSchema),
          usage: v.array(ACLActionSchema),
          user: v.array(ACLActionSchema),
          userConnection: v.array(ACLActionSchema),
          webAnalytics: v.array(ACLActionSchema),
          webhook: v.array(ACLActionSchema),
          'webhook-event': v.array(ACLActionSchema),
        }),
      ),
    ),
    protectionBypass: v.optional(
      v.pipe(
        v.record(v.string(), v.string()),
        v.description('Construct a type with a set of properties K of type T'),
      ),
    ),
    publicSource: v.optional(v.nullable(v.boolean())),
    rootDirectory: v.optional(v.nullable(v.string())),
    serverlessFunctionRegion: v.optional(v.nullable(v.string())),
    skipGitConnectDuringLink: v.optional(v.boolean()),
    sourceFilesOutsideRootDirectory: v.optional(v.boolean()),
    ssoProtection: v.optional(
      v.nullable(v.object({ deploymentType: v.picklist(['all', 'preview']) })),
    ),
    targets: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description("An object containing the deployment's metadata"),
            v.metadata({ examples: [{ foo: 'bar' }] }),
          ),
        ),
        v.description("An object containing the deployment's metadata"),
        v.metadata({ examples: [{ foo: 'bar' }] }),
      ),
    ),
    transferCompletedAt: v.optional(v.number()),
    transferStartedAt: v.optional(v.number()),
    transferToAccountId: v.optional(v.string()),
    transferredFromAccountId: v.optional(v.string()),
    updatedAt: v.optional(v.number()),
  }),
})

export const getV9ProjectsIdOrNameDomainsHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.union([
        v.string(),
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ]),
      v.description('The unique project identifier or the project name'),
    ),
  }),
  query: v.object({
    production: v.pipe(
      v.optional(v.picklist(['true', 'false']), 'false'),
      v.description('Filters only production domains when set to `true`.'),
    ),
    gitBranch: v.optional(
      v.pipe(v.string(), v.description('Filters domains based on specific branch.')),
    ),
    redirects: v.pipe(
      v.optional(v.picklist(['true', 'false']), 'true'),
      v.description(
        'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
      ),
    ),
    redirect: v.optional(
      v.pipe(
        v.string(),
        v.description('Filters domains based on their redirect target.'),
        v.metadata({ examples: ['example.com'] }),
      ),
    ),
    verified: v.optional(
      v.pipe(
        v.picklist(['true', 'false']),
        v.description('Filters domains based on their verification status.'),
      ),
    ),
    limit: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Maximum number of domains to list from a request (max 100).'),
        v.metadata({ examples: [20] }),
      ),
    ),
    since: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get domains created after this JavaScript timestamp.'),
        v.metadata({ examples: [1609499532000] }),
      ),
    ),
    until: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        v.description('Get domains created before this JavaScript timestamp.'),
        v.metadata({ examples: [1612264332000] }),
      ),
    ),
    order: v.pipe(
      v.optional(v.picklist(['ASC', 'DESC']), 'DESC'),
      v.description('Domains sort order by createdAt'),
    ),
    teamId: v.optional(v.string()),
  }),
  response: v.object({
    domains: v.array(
      v.object({
        apexName: v.string(),
        createdAt: v.optional(v.number()),
        gitBranch: v.optional(v.nullable(v.string())),
        name: v.string(),
        projectId: v.string(),
        redirect: v.optional(v.nullable(v.string())),
        redirectStatusCode: v.optional(
          v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
        ),
        updatedAt: v.optional(v.number()),
        verification: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({
                  domain: v.string(),
                  reason: v.string(),
                  type: v.string(),
                  value: v.string(),
                }),
                v.description(
                  'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
                ),
              ),
            ),
            v.description(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          ),
        ),
        verified: v.pipe(
          v.boolean(),
          v.description(
            '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          ),
        ),
      }),
    ),
    pagination: PaginationSchema,
  }),
})

export const postV9ProjectsIdOrNameDomainsHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.object({
    gitBranch: v.optional(
      v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
        v.description('Git branch to link the project domain'),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The project domain name'),
      v.metadata({ examples: ['www.example.com'] }),
    ),
    redirect: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Target destination domain for redirect'),
        v.metadata({ examples: ['foobar.com'] }),
      ),
    ),
    redirectStatusCode: v.optional(
      v.pipe(
        v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
        v.description('Status code for domain redirect'),
        v.metadata({ examples: [307] }),
      ),
    ),
  }),
  response: v.object({
    apexName: v.string(),
    createdAt: v.optional(v.number()),
    gitBranch: v.optional(v.nullable(v.string())),
    name: v.string(),
    projectId: v.string(),
    redirect: v.optional(v.nullable(v.string())),
    redirectStatusCode: v.optional(
      v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
    ),
    updatedAt: v.optional(v.number()),
    verification: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              domain: v.string(),
              reason: v.string(),
              type: v.string(),
              value: v.string(),
            }),
            v.description(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          ),
        ),
        v.description(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      ),
    ),
    verified: v.pipe(
      v.boolean(),
      v.description(
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
      ),
    ),
  }),
})

export const getV9ProjectsIdOrNameDomainsDomainHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
    ),
    domain: v.pipe(
      v.string(),
      v.description('The project domain name'),
      v.metadata({ examples: ['www.example.com'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    apexName: v.string(),
    createdAt: v.optional(v.number()),
    gitBranch: v.optional(v.nullable(v.string())),
    name: v.string(),
    projectId: v.string(),
    redirect: v.optional(v.nullable(v.string())),
    redirectStatusCode: v.optional(
      v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
    ),
    updatedAt: v.optional(v.number()),
    verification: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              domain: v.string(),
              reason: v.string(),
              type: v.string(),
              value: v.string(),
            }),
            v.description(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          ),
        ),
        v.description(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      ),
    ),
    verified: v.pipe(
      v.boolean(),
      v.description(
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
      ),
    ),
  }),
})

export const deleteV9ProjectsIdOrNameDomainsDomainHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
    ),
    domain: v.pipe(
      v.string(),
      v.description('The project domain name'),
      v.metadata({ examples: ['www.example.com'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({}),
})

export const patchV9ProjectsIdOrNameDomainsDomainHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
    ),
    domain: v.pipe(
      v.string(),
      v.description('The project domain name'),
      v.metadata({ examples: ['www.example.com'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.partial(
    v.object({
      gitBranch: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
        v.description('Git branch to link the project domain'),
        v.metadata({ examples: [null] }),
      ),
      redirect: v.pipe(
        v.nullable(v.string()),
        v.description('Target destination domain for redirect'),
        v.metadata({ examples: ['foobar.com'] }),
      ),
      redirectStatusCode: v.pipe(
        v.nullable(v.union([v.literal(301), v.literal(302), v.literal(307), v.literal(308)])),
        v.description('Status code for domain redirect'),
        v.metadata({ examples: [307] }),
      ),
    }),
  ),
  response: v.object({
    apexName: v.string(),
    createdAt: v.optional(v.number()),
    gitBranch: v.optional(v.nullable(v.string())),
    name: v.string(),
    projectId: v.string(),
    redirect: v.optional(v.nullable(v.string())),
    redirectStatusCode: v.optional(
      v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
    ),
    updatedAt: v.optional(v.number()),
    verification: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              domain: v.string(),
              reason: v.string(),
              type: v.string(),
              value: v.string(),
            }),
            v.description(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          ),
        ),
        v.description(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      ),
    ),
    verified: v.pipe(
      v.boolean(),
      v.description(
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
      ),
    ),
  }),
})

export const postV9ProjectsIdOrNameDomainsDomainVerifyHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
      v.metadata({ examples: ['prj_12HKQaOmR5t5Uy6vdcQsNIiZgHGB'] }),
    ),
    domain: v.pipe(
      v.string(),
      v.description('The domain name you want to verify'),
      v.metadata({ examples: ['example.com'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.object({
    apexName: v.string(),
    createdAt: v.optional(v.number()),
    gitBranch: v.optional(v.nullable(v.string())),
    name: v.string(),
    projectId: v.string(),
    redirect: v.optional(v.nullable(v.string())),
    redirectStatusCode: v.optional(
      v.nullable(v.union([v.literal(307), v.literal(301), v.literal(302), v.literal(308)])),
    ),
    updatedAt: v.optional(v.number()),
    verification: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              domain: v.string(),
              reason: v.string(),
              type: v.string(),
              value: v.string(),
            }),
            v.description(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          ),
        ),
        v.description(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      ),
    ),
    verified: v.pipe(
      v.boolean(),
      v.description(
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
      ),
    ),
  }),
})

export const getV9ProjectsIdOrNameEnvHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
      v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
    ),
  }),
  query: v.partial(
    v.object({
      gitBranch: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(250)),
        v.description(
          'If defined, the git branch of the environment variable to filter the results',
        ),
        v.metadata({ examples: ['feature-1'] }),
      ),
      decrypt: v.pipe(
        v.picklist(['true', 'false']),
        v.description('If true, the environment variable value will be decrypted'),
        v.metadata({ examples: ['true'], deprecated: true }),
      ),
      source: v.pipe(
        v.string(),
        v.description('The source that is calling the endpoint.'),
        v.metadata({ examples: ['vercel-cli:pull'] }),
      ),
      teamId: v.string(),
    }),
  ),
  response: v.union([
    v.partial(
      v.object({
        configurationId: v.nullable(v.string()),
        createdAt: v.number(),
        createdBy: v.nullable(v.string()),
        decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
        edgeConfigId: v.nullable(v.string()),
        edgeConfigTokenId: v.nullable(v.string()),
        gitBranch: v.string(),
        id: v.string(),
        key: v.string(),
        system: v.boolean(),
        target: v.union([
          v.array(v.picklist(['production', 'preview', 'development', 'preview', 'development'])),
          v.picklist(['production', 'preview', 'development', 'preview', 'development']),
        ]),
        type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
        updatedAt: v.number(),
        updatedBy: v.nullable(v.string()),
        value: v.string(),
      }),
    ),
    v.object({
      envs: v.array(
        v.partial(
          v.object({
            configurationId: v.nullable(v.string()),
            createdAt: v.number(),
            createdBy: v.nullable(v.string()),
            decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
            edgeConfigId: v.nullable(v.string()),
            edgeConfigTokenId: v.nullable(v.string()),
            gitBranch: v.string(),
            id: v.string(),
            key: v.string(),
            system: v.boolean(),
            target: v.union([
              v.array(
                v.picklist(['production', 'preview', 'development', 'preview', 'development']),
              ),
              v.picklist(['production', 'preview', 'development', 'preview', 'development']),
            ]),
            type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
            updatedAt: v.number(),
            updatedBy: v.nullable(v.string()),
            value: v.string(),
          }),
        ),
      ),
      pagination: PaginationSchema,
    }),
    v.pipe(
      v.object({
        envs: v.array(
          v.partial(
            v.object({
              configurationId: v.nullable(v.string()),
              createdAt: v.number(),
              createdBy: v.nullable(v.string()),
              decrypted: v.pipe(v.boolean(), v.description('Whether `value` is decrypted.')),
              edgeConfigId: v.nullable(v.string()),
              edgeConfigTokenId: v.nullable(v.string()),
              gitBranch: v.string(),
              id: v.string(),
              key: v.string(),
              system: v.boolean(),
              target: v.union([
                v.array(
                  v.picklist(['production', 'preview', 'development', 'preview', 'development']),
                ),
                v.picklist(['production', 'preview', 'development', 'preview', 'development']),
              ]),
              type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
              updatedAt: v.number(),
              updatedBy: v.nullable(v.string()),
              value: v.string(),
            }),
          ),
        ),
      }),
      v.description('The list of environment variables for the given project'),
    ),
  ]),
})

export const deleteV9ProjectsIdOrNameEnvIdHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
      v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique environment variable identifier'),
      v.metadata({ examples: ['XMbOEya1gUUO1ir4'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  response: v.union([
    v.array(
      v.object({
        configurationId: v.optional(v.nullable(v.string())),
        createdAt: v.optional(v.number()),
        createdBy: v.optional(v.nullable(v.string())),
        decrypted: v.optional(v.pipe(v.boolean(), v.description('Whether `value` is decrypted.'))),
        edgeConfigId: v.optional(v.nullable(v.string())),
        edgeConfigTokenId: v.optional(v.nullable(v.string())),
        gitBranch: v.optional(v.string()),
        id: v.optional(v.string()),
        key: v.string(),
        target: v.optional(
          v.union([
            v.array(
              v.picklist([
                'production',
                'preview',
                'development',
                'preview',
                'development',
                'preview',
                'development',
              ]),
            ),
            v.picklist([
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ]),
          ]),
        ),
        type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
        updatedAt: v.optional(v.number()),
        updatedBy: v.optional(v.nullable(v.string())),
        value: v.string(),
      }),
    ),
    v.object({
      configurationId: v.optional(v.nullable(v.string())),
      createdAt: v.optional(v.number()),
      createdBy: v.optional(v.nullable(v.string())),
      decrypted: v.optional(v.pipe(v.boolean(), v.description('Whether `value` is decrypted.'))),
      edgeConfigId: v.optional(v.nullable(v.string())),
      edgeConfigTokenId: v.optional(v.nullable(v.string())),
      gitBranch: v.optional(v.string()),
      id: v.optional(v.string()),
      key: v.string(),
      system: v.optional(v.boolean()),
      target: v.optional(
        v.union([
          v.array(
            v.picklist([
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ]),
          ),
          v.picklist([
            'production',
            'preview',
            'development',
            'preview',
            'development',
            'preview',
            'development',
          ]),
        ]),
      ),
      type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
      updatedAt: v.optional(v.number()),
      updatedBy: v.optional(v.nullable(v.string())),
      value: v.string(),
    }),
    v.object({
      configurationId: v.optional(v.nullable(v.string())),
      createdAt: v.optional(v.number()),
      createdBy: v.optional(v.nullable(v.string())),
      decrypted: v.optional(v.pipe(v.boolean(), v.description('Whether `value` is decrypted.'))),
      edgeConfigId: v.optional(v.nullable(v.string())),
      edgeConfigTokenId: v.optional(v.nullable(v.string())),
      gitBranch: v.optional(v.string()),
      id: v.optional(v.string()),
      key: v.string(),
      target: v.optional(
        v.union([
          v.array(
            v.picklist([
              'production',
              'preview',
              'development',
              'preview',
              'development',
              'preview',
              'development',
            ]),
          ),
          v.picklist([
            'production',
            'preview',
            'development',
            'preview',
            'development',
            'preview',
            'development',
          ]),
        ]),
      ),
      type: v.picklist(['secret', 'system', 'encrypted', 'plain', 'sensitive']),
      updatedAt: v.optional(v.number()),
      updatedBy: v.optional(v.nullable(v.string())),
      value: v.string(),
    }),
  ]),
})

export const patchV9ProjectsIdOrNameEnvIdHandler = defineHandler({
  param: v.object({
    idOrName: v.pipe(
      v.string(),
      v.description('The unique project identifier or the project name'),
      v.metadata({ examples: ['prj_XLKmu1DyR1eY7zq8UgeRKbA7yVLA'] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique environment variable identifier'),
      v.metadata({ examples: ['XMbOEya1gUUO1ir4'] }),
    ),
  }),
  query: v.partial(v.object({ teamId: v.string() })),
  json: v.partial(
    v.strictObject({
      gitBranch: v.pipe(
        v.nullable(v.pipe(v.string(), v.maxCodePoints(250))),
        v.description('The git branch of the environment variable'),
        v.metadata({ examples: ['feature-1'] }),
      ),
      key: v.pipe(
        v.string(),
        v.description('The name of the environment variable'),
        v.metadata({ examples: ['GITHUB_APP_ID'] }),
      ),
      target: v.pipe(
        v.array(
          v.picklist([
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
          ]),
        ),
        v.description('The target environment of the environment variable'),
        v.metadata({ examples: [['preview']] }),
      ),
      type: v.pipe(
        v.picklist(['system', 'secret', 'encrypted', 'plain', 'sensitive']),
        v.description('The type of environment variable'),
        v.metadata({ examples: ['plain'] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value of the environment variable'),
        v.metadata({ examples: ['bkWIjbnxcvo78'] }),
      ),
    }),
  ),
  response: v.object({
    configurationId: v.optional(v.nullable(v.string())),
    createdAt: v.optional(v.number()),
    createdBy: v.optional(v.nullable(v.string())),
    decrypted: v.optional(v.pipe(v.boolean(), v.description('Whether `value` is decrypted.'))),
    edgeConfigId: v.optional(v.nullable(v.string())),
    edgeConfigTokenId: v.optional(v.nullable(v.string())),
    gitBranch: v.optional(v.string()),
    id: v.optional(v.string()),
    key: v.string(),
    target: v.optional(
      v.union([
        v.array(v.picklist(['production', 'preview', 'development', 'preview', 'development'])),
        v.picklist(['production', 'preview', 'development', 'preview', 'development']),
      ]),
    ),
    type: v.picklist(['system', 'encrypted', 'plain', 'sensitive', 'secret']),
    updatedAt: v.optional(v.number()),
    updatedBy: v.optional(v.nullable(v.string())),
    value: v.string(),
  }),
})
