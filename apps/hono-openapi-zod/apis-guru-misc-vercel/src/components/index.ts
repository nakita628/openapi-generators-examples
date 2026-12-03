import * as z from 'zod'

export const ACLActionSchema = z
  .enum(['create', 'delete', 'read', 'update', 'list', 'count'])
  .meta({
    description:
      'Enum containing the actions that can be performed against a resource. Group operations are included.',
  })
  .meta({ ref: 'ACLAction' })

export type ACLAction = z.infer<typeof ACLActionSchema>

export const AuthTokenSchema = z
  .object({
    activeAt: z
      .number()
      .meta({
        description: 'Timestamp (in milliseconds) of when the token was most recently used.',
        examples: [1632816536002],
      }),
    createdAt: z
      .number()
      .meta({
        description: 'Timestamp (in milliseconds) of when the token was created.',
        examples: [1632816536002],
      }),
    expiresAt: z
      .number()
      .meta({
        description: 'Timestamp (in milliseconds) of when the token expires.',
        examples: [1632816536002],
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the token.',
        examples: ['5d9f2ebd38ddca62e5d51e9c1704c72530bdc8bfdd41e782a6687c48399e8391'],
      }),
    name: z.string().meta({ description: 'The human-readable name of the token.' }),
    origin: z
      .string()
      .meta({ description: 'The origin of how the token was created.', examples: ['github'] })
      .exactOptional(),
    scopes: z
      .array(
        z.xor([
          z
            .object({
              createdAt: z.number(),
              expiresAt: z.number().exactOptional(),
              origin: z.enum(['saml', 'github', 'gitlab', 'bitbucket', 'email', 'manual']),
              type: z.literal('user'),
            })
            .meta({ description: 'The access scopes granted to the token.' }),
          z
            .object({
              createdAt: z.number(),
              expiresAt: z.number().exactOptional(),
              origin: z.enum(['saml', 'github', 'gitlab', 'bitbucket', 'email', 'manual']),
              teamId: z.string(),
              type: z.literal('team'),
            })
            .meta({ description: 'The access scopes granted to the token.' }),
        ]),
      )
      .meta({ description: 'The access scopes granted to the token.' })
      .exactOptional(),
    type: z.string().meta({ description: 'The type of the token.', examples: ['oauth2-token'] }),
  })
  .meta({ description: 'Authentication token metadata.' })
  .meta({ ref: 'AuthToken' })

export type AuthToken = z.infer<typeof AuthTokenSchema>

export const AuthUserSchema = z
  .object({
    activeDashboardViews: z
      .array(
        z
          .object({ scopeId: z.string(), viewPreference: z.enum(['cards', 'list']) })
          .meta({ description: 'set of dashboard view preferences (cards or list) per scopeId' }),
      )
      .meta({ description: 'set of dashboard view preferences (cards or list) per scopeId' })
      .exactOptional(),
    avatar: z
      .string()
      .nullable()
      .meta({
        description:
          'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
        examples: ['22cb30c85ff45ac4c72de8981500006b28114aa1'],
      }),
    billing: z
      .object({
        addons: z
          .array(z.enum(['custom-deployment-suffix', 'live-support']))
          .nullable()
          .exactOptional(),
        address: z
          .object({
            city: z.string().exactOptional(),
            country: z.string().exactOptional(),
            line1: z.string(),
            line2: z.string().exactOptional(),
            postalCode: z.string().exactOptional(),
            state: z.string().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        cancelation: z.number().nullable().exactOptional(),
        contract: z.object({ end: z.number(), start: z.number() }).nullable().exactOptional(),
        controls: z
          .object({
            analyticsSampleRateInPercent: z.number().nullable().exactOptional(),
            analyticsSpendLimitInDollars: z.number().nullable().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        currency: z.enum(['usd', 'eur']).exactOptional(),
        email: z.string().nullable().exactOptional(),
        invoiceItems: z
          .object({
            analytics: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            analyticsUsage: z
              .object({
                batch: z.number(),
                disabledAt: z.number().nullable().exactOptional(),
                hidden: z.boolean(),
                name: z.string().exactOptional(),
                price: z.number(),
                threshold: z.number(),
              })
              .exactOptional(),
            artifacts: z
              .object({
                batch: z.number(),
                disabledAt: z.number().nullable().exactOptional(),
                hidden: z.boolean(),
                name: z.string().exactOptional(),
                price: z.number(),
                threshold: z.number(),
              })
              .exactOptional(),
            bandwidth: z
              .object({
                batch: z.number(),
                disabledAt: z.number().nullable().exactOptional(),
                hidden: z.boolean(),
                name: z.string().exactOptional(),
                price: z.number(),
                threshold: z.number(),
              })
              .exactOptional(),
            builds: z
              .object({
                batch: z.number(),
                disabledAt: z.number().nullable().exactOptional(),
                hidden: z.boolean(),
                name: z.string().exactOptional(),
                price: z.number(),
                threshold: z.number(),
              })
              .exactOptional(),
            concurrentBuilds: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            customCerts: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            edgeFunctionExecutionUnits: z
              .object({
                batch: z.number(),
                disabledAt: z.number().nullable().exactOptional(),
                hidden: z.boolean(),
                name: z.string().exactOptional(),
                price: z.number(),
                threshold: z.number(),
              })
              .exactOptional(),
            edgeMiddlewareInvocations: z
              .object({
                batch: z.number(),
                disabledAt: z.number().nullable().exactOptional(),
                hidden: z.boolean(),
                name: z.string().exactOptional(),
                price: z.number(),
                threshold: z.number(),
              })
              .exactOptional(),
            enterprise: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            monitoring: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            monitoringMetric: z
              .object({
                batch: z.number(),
                disabledAt: z.number().nullable().exactOptional(),
                hidden: z.boolean(),
                name: z.string().exactOptional(),
                price: z.number(),
                threshold: z.number(),
              })
              .exactOptional(),
            passwordProtection: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            previewDeploymentSuffix: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            pro: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            saml: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            serverlessFunctionExecution: z
              .object({
                batch: z.number(),
                disabledAt: z.number().nullable().exactOptional(),
                hidden: z.boolean(),
                name: z.string().exactOptional(),
                price: z.number(),
                threshold: z.number(),
              })
              .exactOptional(),
            sourceImages: z
              .object({
                batch: z.number(),
                disabledAt: z.number().nullable().exactOptional(),
                hidden: z.boolean(),
                name: z.string().exactOptional(),
                price: z.number(),
                threshold: z.number(),
              })
              .exactOptional(),
            ssoProtection: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            teamSeats: z
              .object({
                createdAt: z.number().exactOptional(),
                disabledAt: z.number().nullable().exactOptional(),
                frequency: z
                  .object({
                    interval: z.literal('month'),
                    intervalCount: z.union([
                      z.literal(1),
                      z.literal(3),
                      z.literal(2),
                      z.literal(6),
                      z.literal(12),
                    ]),
                  })
                  .exactOptional(),
                hidden: z.boolean(),
                maxQuantity: z.number().exactOptional(),
                name: z.string().exactOptional(),
                price: z.number(),
                quantity: z.number(),
              })
              .meta({
                description:
                  'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
              })
              .exactOptional(),
            webAnalyticsDataPoint: z
              .object({
                batch: z.number(),
                disabledAt: z.number().nullable().exactOptional(),
                hidden: z.boolean(),
                name: z.string().exactOptional(),
                price: z.number(),
                threshold: z.number(),
              })
              .exactOptional(),
          })
          .nullable()
          .exactOptional(),
        invoiceSettings: z.object({ footer: z.string().exactOptional() }).exactOptional(),
        language: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        overdue: z.boolean().nullable().exactOptional(),
        period: z.object({ end: z.number(), start: z.number() }).nullable(),
        plan: z.enum(['hobby', 'enterprise', 'pro']),
        platform: z.enum(['stripe', 'stripeTestMode']).exactOptional(),
        pricingExperiment: z.literal('august-2022').exactOptional(),
        programType: z.enum(['startup', 'agency']).exactOptional(),
        purchaseOrder: z.string().nullable().exactOptional(),
        status: z.enum(['active', 'canceled', 'trialing', 'overdue', 'expired']).exactOptional(),
        subscriptions: z
          .array(
            z.object({
              discount: z
                .object({
                  coupon: z.object({
                    amountOff: z.number().nullable(),
                    duration: z.enum(['forever', 'repeating', 'once']),
                    durationInMonths: z.number().nullable(),
                    id: z.string(),
                    name: z.string().nullable(),
                    percentageOff: z.number().nullable(),
                  }),
                  id: z.string(),
                })
                .nullable(),
              frequency: z.object({
                interval: z.enum(['month', 'day', 'week', 'year']),
                intervalCount: z.number(),
              }),
              id: z.string(),
              items: z.array(
                z.object({
                  amount: z.number(),
                  id: z.string(),
                  priceId: z.string(),
                  productId: z.string(),
                  quantity: z.number(),
                }),
              ),
              period: z.object({ end: z.number(), start: z.number() }),
              trial: z.object({ end: z.number(), start: z.number() }).nullable(),
            }),
          )
          .nullable()
          .exactOptional(),
        tax: z.object({ id: z.string(), type: z.string() }).nullable().exactOptional(),
        trial: z.object({ end: z.number(), start: z.number() }).nullable().exactOptional(),
      })
      .nullable()
      .meta({
        description: 'An object containing billing infomation associated with the User account.',
      }),
    createdAt: z
      .number()
      .meta({
        description: 'UNIX timestamp (in milliseconds) when the User account was created.',
        examples: [1630748523395],
      }),
    dismissedToasts: z
      .array(
        z
          .object({
            dismissals: z.array(z.object({ createdAt: z.number(), scopeId: z.string() })),
            name: z.string(),
          })
          .meta({
            description: 'A record of when, under a certain scopeId, a toast was dismissed',
          }),
      )
      .meta({ description: 'A record of when, under a certain scopeId, a toast was dismissed' })
      .exactOptional(),
    email: z
      .string()
      .meta({
        description: 'Email address associated with the User account.',
        examples: ['me@example.com'],
      }),
    hasTrialAvailable: z
      .boolean()
      .meta({
        description: 'Whether the user has a trial available for a paid plan subscription.',
      }),
    id: z
      .string()
      .meta({
        description: "The User's unique identifier.",
        examples: ['AEIIDYVk59zbFF2Sxfyxxmua'],
      }),
    importFlowGitNamespace: z.xor([z.string(), z.number()]).nullable().exactOptional(),
    importFlowGitNamespaceId: z.xor([z.string(), z.number()]).nullable().exactOptional(),
    importFlowGitProvider: z.enum(['github', 'gitlab', 'bitbucket']).exactOptional(),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'Name associated with the User account, or `null` if none has been provided.',
        examples: ['John Doe'],
      }),
    preferredScopesAndGitNamespaces: z
      .array(
        z.object({
          gitNamespaceId: z.xor([z.string(), z.number()]).nullable(),
          scopeId: z.string(),
        }),
      )
      .exactOptional(),
    remoteCaching: z
      .object({ enabled: z.boolean().exactOptional() })
      .meta({ description: 'remote caching settings' })
      .exactOptional(),
    resourceConfig: z
      .object({
        awsAccountIds: z.array(z.string()).exactOptional(),
        awsAccountType: z.string().exactOptional(),
        cfZoneName: z.string().exactOptional(),
        concurrentBuilds: z.number().exactOptional(),
        edgeConfigSize: z
          .number()
          .meta({
            description:
              'To overwrite the maximum size of an Edge Config per account. Size is in kilobytes, eg 64 leads to 64kB or 64_000 bytes worth of storage',
          })
          .exactOptional(),
        edgeConfigs: z
          .number()
          .meta({ description: 'To overwrite the number of Edge Configs an account can create.' })
          .exactOptional(),
        nodeType: z.string().exactOptional(),
      })
      .meta({
        description:
          'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
      }),
    softBlock: z
      .object({
        blockedAt: z.number(),
        reason: z.enum([
          'FAIR_USE_LIMITS_EXCEEDED',
          'ENTERPRISE_TRIAL_ENDED',
          'BLOCKED_FOR_PLATFORM_ABUSE',
          'UNPAID_INVOICE',
          'SUBSCRIPTION_EXPIRED',
          'SUBSCRIPTION_CANCELED',
        ]),
      })
      .nullable()
      .meta({
        description:
          'When the User account has been "soft blocked", this property will contain the date when the restriction was enacted, and the identifier for why.',
      }),
    stagingPrefix: z
      .string()
      .meta({
        description:
          'Prefix that will be used in the URL of "Preview" deployments created by the User account.',
      }),
    username: z
      .string()
      .meta({
        description: 'Unique username associated with the User account.',
        examples: ['jdoe'],
      }),
  })
  .meta({ description: 'Data for the currently authenticated User.' })
  .meta({ ref: 'AuthUser' })

export type AuthUser = z.infer<typeof AuthUserSchema>

export const AuthUserLimitedSchema = z
  .object({
    avatar: z
      .string()
      .nullable()
      .meta({
        description:
          'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
        examples: ['22cb30c85ff45ac4c72de8981500006b28114aa1'],
      }),
    email: z
      .string()
      .meta({
        description: 'Email address associated with the User account.',
        examples: ['me@example.com'],
      }),
    id: z
      .string()
      .meta({
        description: "The User's unique identifier.",
        examples: ['AEIIDYVk59zbFF2Sxfyxxmua'],
      }),
    limited: z
      .boolean()
      .meta({
        description:
          'Property indicating that this User data contains only limited information, due to the authentication token missing privileges to read the full User data. Re-login with email, GitHub, GitLab or Bitbucket in order to upgrade the authentication token with the necessary privileges.',
      }),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'Name associated with the User account, or `null` if none has been provided.',
        examples: ['John Doe'],
      }),
    username: z
      .string()
      .meta({
        description: 'Unique username associated with the User account.',
        examples: ['jdoe'],
      }),
  })
  .meta({
    description:
      'A limited form of data for the currently authenticated User, due to the authentication token missing privileges to read the full User data.',
  })
  .meta({ ref: 'AuthUserLimited' })

export type AuthUserLimited = z.infer<typeof AuthUserLimitedSchema>

type EdgeConfigItemValueType =
  | string
  | number
  | boolean
  | { [key: string]: unknown }
  | EdgeConfigItemValueType[]

export const EdgeConfigItemValueSchema: z.ZodType<EdgeConfigItemValueType> = z
  .xor([
    z.string(),
    z.number(),
    z.boolean(),
    z.object({}),
    z.array(z.lazy(() => EdgeConfigItemValueSchema)),
  ])
  .nullable()
  .meta({ ref: 'EdgeConfigItemValue' })

export type EdgeConfigItemValue = z.infer<typeof EdgeConfigItemValueSchema>

export const EdgeConfigItemSchema = z
  .object({
    createdAt: z.number(),
    edgeConfigId: z.string(),
    key: z.string(),
    updatedAt: z.number(),
    value: EdgeConfigItemValueSchema,
  })
  .meta({ description: 'The EdgeConfig.' })
  .meta({ ref: 'EdgeConfigItem' })

export type EdgeConfigItem = z.infer<typeof EdgeConfigItemSchema>

export const EdgeConfigTokenSchema = z
  .object({
    createdAt: z.number(),
    edgeConfigId: z.string(),
    id: z
      .string()
      .meta({
        description: 'This is not the token itself, but rather an id to identify the token by',
      }),
    label: z.string(),
    token: z.string(),
  })
  .meta({ description: 'The EdgeConfig.' })
  .meta({ ref: 'EdgeConfigToken' })

export type EdgeConfigToken = z.infer<typeof EdgeConfigTokenSchema>

type FileTreeType = {
  children?: FileTreeType[]
  contentType?: string
  mode: number
  name: string
  symlink?: string
  type: 'directory' | 'file' | 'symlink' | 'lambda' | 'middleware' | 'invalid'
  uid?: string
}

export const FileTreeSchema: z.ZodType<FileTreeType> = z
  .object({
    children: z
      .array(z.lazy(() => FileTreeSchema))
      .meta({
        description:
          'The list of children files of the directory (only valid for the `directory` type)',
      })
      .exactOptional(),
    contentType: z
      .string()
      .meta({
        description: 'The content-type of the file (only valid for the `file` type)',
        examples: ['application/json'],
      })
      .exactOptional(),
    mode: z.number().meta({ description: 'The file "mode" indicating file type and permissions.' }),
    name: z
      .string()
      .meta({ description: 'The name of the file tree entry', examples: ['my-file.json'] }),
    symlink: z
      .string()
      .meta({ description: 'Not currently used. See `file-list-to-tree.ts`.' })
      .exactOptional(),
    type: z
      .enum(['directory', 'file', 'symlink', 'lambda', 'middleware', 'invalid'])
      .meta({ description: 'String indicating the type of file tree entry.', examples: ['file'] }),
    uid: z
      .string()
      .meta({
        description: 'The unique identifier of the file (only valid for the `file` type)',
        examples: ['2d4aad419917f15b1146e9e03ddc9bb31747e4d0'],
      })
      .exactOptional(),
  })
  .meta({ description: 'A deployment file tree entry' })
  .meta({ ref: 'FileTree' })

export type FileTree = z.infer<typeof FileTreeSchema>

export const PaginationSchema = z
  .object({
    count: z.number().meta({ description: 'Amount of items in the current page.', examples: [20] }),
    next: z
      .number()
      .nullable()
      .meta({
        description: 'Timestamp that must be used to request the next page.',
        examples: [1540095775951],
      }),
    prev: z
      .number()
      .nullable()
      .meta({
        description: 'Timestamp that must be used to request the previous page.',
        examples: [1540095775951],
      }),
  })
  .meta({
    description:
      'This object contains information related to the pagination of the current request, including the necessary parameters to get the next or previous page of data.',
  })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const TeamSchema = z
  .object({})
  .meta({ description: 'Data representing a Team.' })
  .meta({ ref: 'Team' })

export type Team = z.infer<typeof TeamSchema>

export const TeamLimitedSchema = z
  .object({
    avatar: z
      .string()
      .nullable()
      .meta({
        description: 'The ID of the file used as avatar for this Team.',
        examples: ['6eb07268bcfadd309905ffb1579354084c24655c'],
      }),
    created: z.string().meta({ description: 'Will remain undocumented. Remove in v3 API.' }),
    createdAt: z
      .number()
      .meta({
        description: 'UNIX timestamp (in milliseconds) when the Team was created.',
        examples: [1630748523395],
      }),
    id: z
      .string()
      .meta({
        description: "The Team's unique identifier.",
        examples: ['team_nllPyCtREAqxxdyFKbbMDlxd'],
      }),
    limited: z
      .boolean()
      .meta({
        description:
          "Property indicating that this Team data contains only limited information, due to the authentication token missing privileges to read the full Team data. Re-login with the Team's configured SAML Single Sign-On provider in order to upgrade the authentication token with the necessary privileges.",
      }),
    membership: z.xor([
      z
        .object({
          accessRequestedAt: z.number().exactOptional(),
          confirmed: z.boolean(),
          confirmedAt: z.number(),
          created: z.number(),
          createdAt: z.number(),
          joinedFrom: z
            .object({
              commitId: z.string().exactOptional(),
              dsyncConnectedAt: z.number().exactOptional(),
              dsyncUserId: z.string().exactOptional(),
              gitUserId: z.xor([z.string(), z.number()]).exactOptional(),
              gitUserLogin: z.string().exactOptional(),
              idpUserId: z.string().exactOptional(),
              origin: z.enum([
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
              repoId: z.string().exactOptional(),
              repoPath: z.string().exactOptional(),
              ssoConnectedAt: z.number().exactOptional(),
              ssoUserId: z.string().exactOptional(),
            })
            .exactOptional(),
          role: z.enum(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
          teamId: z.string().exactOptional(),
          uid: z.string(),
        })
        .meta({ description: 'The membership of the authenticated User in relation to the Team.' }),
      z
        .object({
          accessRequestedAt: z.number(),
          confirmed: z.boolean(),
          confirmedAt: z.number().exactOptional(),
          created: z.number(),
          createdAt: z.number(),
          joinedFrom: z
            .object({
              commitId: z.string().exactOptional(),
              dsyncConnectedAt: z.number().exactOptional(),
              dsyncUserId: z.string().exactOptional(),
              gitUserId: z.xor([z.string(), z.number()]).exactOptional(),
              gitUserLogin: z.string().exactOptional(),
              idpUserId: z.string().exactOptional(),
              origin: z.enum([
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
              repoId: z.string().exactOptional(),
              repoPath: z.string().exactOptional(),
              ssoConnectedAt: z.number().exactOptional(),
              ssoUserId: z.string().exactOptional(),
            })
            .exactOptional(),
          role: z.enum(['MEMBER', 'OWNER', 'VIEWER', 'DEVELOPER', 'BILLING']),
          teamId: z.string().exactOptional(),
          uid: z.string(),
        })
        .meta({ description: 'The membership of the authenticated User in relation to the Team.' }),
    ]),
    name: z
      .string()
      .nullable()
      .meta({
        description: 'Name associated with the Team account, or `null` if none has been provided.',
        examples: ['My Team'],
      }),
    saml: z
      .object({
        connection: z
          .object({
            createdAt: z.number().nullable().exactOptional(),
            creator: z.string(),
            domain: z.string(),
            id: z.string(),
            name: z.string(),
            recordType: z.enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
            ttl: z.number().exactOptional(),
            type: z.enum(['record', 'record-sys']),
            value: z.string(),
          })
          .meta({ description: 'From T, pick a set of properties whose keys are in the union K' })
          .exactOptional(),
        directory: z
          .object({
            createdAt: z.number().nullable().exactOptional(),
            creator: z.string(),
            domain: z.string(),
            id: z.string(),
            name: z.string(),
            recordType: z.enum(['A', 'AAAA', 'ALIAS', 'CAA', 'CNAME', 'MX', 'SRV', 'TXT', 'NS']),
            ttl: z.number().exactOptional(),
            type: z.enum(['record', 'record-sys']),
            value: z.string(),
          })
          .meta({ description: 'From T, pick a set of properties whose keys are in the union K' })
          .exactOptional(),
        enforced: z
          .boolean()
          .meta({
            description:
              "When `true`, interactions with the Team **must** be done with an authentication token that has been authenticated with the Team's SAML Single Sign-On provider.",
          }),
      })
      .meta({
        description:
          'When "Single Sign-On (SAML)" is configured, this object contains information that allows the client-side to identify whether or not this Team has SAML enforced.',
      })
      .exactOptional(),
    slug: z
      .string()
      .meta({
        description: "The Team's slug, which is unique across the Vercel platform.",
        examples: ['my-team'],
      }),
  })
  .meta({
    description:
      'A limited form of data representing a Team, due to the authentication token missing privileges to read the full Team data.',
  })
  .meta({ ref: 'TeamLimited' })

export type TeamLimited = z.infer<typeof TeamLimitedSchema>

export const UserEventSchema = z
  .object({
    createdAt: z
      .number()
      .meta({
        description: 'Timestamp (in milliseconds) of when the event was generated.',
        examples: [1632859321020],
      }),
    entities: z
      .array(
        z
          .object({
            end: z
              .number()
              .meta({
                description:
                  'The index of where the entity ends within the `text` (non-inclusive).',
                examples: [3],
              }),
            start: z
              .number()
              .meta({
                description: 'The index of where the entity begins within the `text` (inclusive).',
                examples: [0],
              }),
            type: z
              .enum([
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
              ])
              .meta({ description: 'The type of entity.', examples: ['author'] }),
          })
          .meta({
            description:
              'A list of "entities" within the event `text`. Useful for enhancing the displayed text with additional styling and links.',
          }),
      )
      .meta({
        description:
          'A list of "entities" within the event `text`. Useful for enhancing the displayed text with additional styling and links.',
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier of the Event.',
        examples: ['uev_bfmMjiMnXfnPbT97dGdpJbCN'],
      }),
    text: z
      .string()
      .meta({
        description: 'The human-readable text of the Event.',
        examples: ['You logged in via GitHub'],
      }),
    user: z
      .object({
        avatar: z.string(),
        email: z.string(),
        slug: z.string().exactOptional(),
        uid: z.string(),
        username: z.string(),
      })
      .meta({ description: 'Metadata for the User who generated the event.' })
      .exactOptional(),
    userId: z
      .string()
      .meta({
        description: 'The unique identifier of the User who generated the event.',
        examples: ['zTuNVUXEAvvnNN3IaqinkyMw'],
      }),
  })
  .meta({ description: 'Array of events generated by the User.' })
  .meta({ ref: 'UserEvent' })

export type UserEvent = z.infer<typeof UserEventSchema>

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
