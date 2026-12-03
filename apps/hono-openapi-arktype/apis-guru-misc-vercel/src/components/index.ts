import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const ACLActionSchema = type("'create' | 'delete' | 'read' | 'update' | 'list' | 'count'")
  .describe(
    'Enum containing the actions that can be performed against a resource. Group operations are included.',
  )
  .configure({ ref: 'ACLAction' })

export type ACLAction = typeof ACLActionSchema.infer

export const AuthTokenSchema = type({
  activeAt: type('number').describe(
    'Timestamp (in milliseconds) of when the token was most recently used.',
  ),
  createdAt: type('number').describe('Timestamp (in milliseconds) of when the token was created.'),
  'expiresAt?': type('number').describe('Timestamp (in milliseconds) of when the token expires.'),
  id: type('string').describe('The unique identifier of the token.'),
  name: type('string').describe('The human-readable name of the token.'),
  'origin?': type('string').describe('The origin of how the token was created.'),
  'scopes?': type(
    type(
      type({
        createdAt: 'number',
        'expiresAt?': 'number',
        origin: "'saml' | 'github' | 'gitlab' | 'bitbucket' | 'email' | 'manual'",
        type: "'user'",
      }).describe('The access scopes granted to the token.'),
    ).or(
      type({
        createdAt: 'number',
        'expiresAt?': 'number',
        origin: "'saml' | 'github' | 'gitlab' | 'bitbucket' | 'email' | 'manual'",
        teamId: 'string',
        type: "'team'",
      }).describe('The access scopes granted to the token.'),
    ),
  )
    .array()
    .describe('The access scopes granted to the token.'),
  type: type('string').describe('The type of the token.'),
})
  .describe('Authentication token metadata.')
  .configure({ ref: 'AuthToken' })

export type AuthToken = typeof AuthTokenSchema.infer

export const AuthUserSchema = type({
  'activeDashboardViews?': type(
    type({ scopeId: 'string', viewPreference: "'cards' | 'list'" }).describe(
      'set of dashboard view preferences (cards or list) per scopeId',
    ),
  )
    .array()
    .describe('set of dashboard view preferences (cards or list) per scopeId'),
  avatar: type('string | null').describe(
    'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
  ),
  billing: type(
    type({
      'addons?': type(type("'custom-deployment-suffix' | 'live-support'").array()).or('null'),
      'address?': type(
        type({
          'city?': 'string',
          'country?': 'string',
          line1: 'string',
          'line2?': 'string',
          'postalCode?': 'string',
          'state?': 'string',
        }),
      ).or('null'),
      'cancelation?': 'number | null',
      'contract?': type(type({ end: 'number', start: 'number' })).or('null'),
      'controls?': type(
        type({
          'analyticsSampleRateInPercent?': 'number | null',
          'analyticsSpendLimitInDollars?': 'number | null',
        }),
      ).or('null'),
      'currency?': "'usd' | 'eur'",
      'email?': 'string | null',
      'invoiceItems?': type(
        type({
          'analytics?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'analyticsUsage?': type({
            batch: 'number',
            'disabledAt?': 'number | null',
            hidden: 'boolean',
            'name?': 'string',
            price: 'number',
            threshold: 'number',
          }),
          'artifacts?': type({
            batch: 'number',
            'disabledAt?': 'number | null',
            hidden: 'boolean',
            'name?': 'string',
            price: 'number',
            threshold: 'number',
          }),
          'bandwidth?': type({
            batch: 'number',
            'disabledAt?': 'number | null',
            hidden: 'boolean',
            'name?': 'string',
            price: 'number',
            threshold: 'number',
          }),
          'builds?': type({
            batch: 'number',
            'disabledAt?': 'number | null',
            hidden: 'boolean',
            'name?': 'string',
            price: 'number',
            threshold: 'number',
          }),
          'concurrentBuilds?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'customCerts?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'edgeFunctionExecutionUnits?': type({
            batch: 'number',
            'disabledAt?': 'number | null',
            hidden: 'boolean',
            'name?': 'string',
            price: 'number',
            threshold: 'number',
          }),
          'edgeMiddlewareInvocations?': type({
            batch: 'number',
            'disabledAt?': 'number | null',
            hidden: 'boolean',
            'name?': 'string',
            price: 'number',
            threshold: 'number',
          }),
          'enterprise?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'monitoring?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'monitoringMetric?': type({
            batch: 'number',
            'disabledAt?': 'number | null',
            hidden: 'boolean',
            'name?': 'string',
            price: 'number',
            threshold: 'number',
          }),
          'passwordProtection?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'previewDeploymentSuffix?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'pro?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'saml?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'serverlessFunctionExecution?': type({
            batch: 'number',
            'disabledAt?': 'number | null',
            hidden: 'boolean',
            'name?': 'string',
            price: 'number',
            threshold: 'number',
          }),
          'sourceImages?': type({
            batch: 'number',
            'disabledAt?': 'number | null',
            hidden: 'boolean',
            'name?': 'string',
            price: 'number',
            threshold: 'number',
          }),
          'ssoProtection?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'teamSeats?': type({
            'createdAt?': 'number',
            'disabledAt?': 'number | null',
            'frequency?': type({ interval: "'month'", intervalCount: '1 | 3 | 2 | 6 | 12' }),
            hidden: 'boolean',
            'maxQuantity?': 'number',
            'name?': 'string',
            price: 'number',
            quantity: 'number',
          }).describe(
            'Will be used to create an invoice item. The price must be in cents: 2000 for $20.',
          ),
          'webAnalyticsDataPoint?': type({
            batch: 'number',
            'disabledAt?': 'number | null',
            hidden: 'boolean',
            'name?': 'string',
            price: 'number',
            threshold: 'number',
          }),
        }),
      ).or('null'),
      'invoiceSettings?': type({ 'footer?': 'string' }),
      'language?': 'string | null',
      'name?': 'string | null',
      'overdue?': 'boolean | null',
      period: type(type({ end: 'number', start: 'number' })).or('null'),
      plan: "'hobby' | 'enterprise' | 'pro'",
      'platform?': "'stripe' | 'stripeTestMode'",
      'pricingExperiment?': "'august-2022'",
      'programType?': "'startup' | 'agency'",
      'purchaseOrder?': 'string | null',
      'status?': "'active' | 'canceled' | 'trialing' | 'overdue' | 'expired'",
      'subscriptions?': type(
        type(
          type({
            discount: type(
              type({
                coupon: type({
                  amountOff: 'number | null',
                  duration: "'forever' | 'repeating' | 'once'",
                  durationInMonths: 'number | null',
                  id: 'string',
                  name: 'string | null',
                  percentageOff: 'number | null',
                }),
                id: 'string',
              }),
            ).or('null'),
            frequency: type({
              interval: "'month' | 'day' | 'week' | 'year'",
              intervalCount: 'number',
            }),
            id: 'string',
            items: type(
              type({
                amount: 'number',
                id: 'string',
                priceId: 'string',
                productId: 'string',
                quantity: 'number',
              }),
            ).array(),
            period: type({ end: 'number', start: 'number' }),
            trial: type(type({ end: 'number', start: 'number' })).or('null'),
          }),
        ).array(),
      ).or('null'),
      'tax?': type(type({ id: 'string', type: 'string' })).or('null'),
      'trial?': type(type({ end: 'number', start: 'number' })).or('null'),
    }),
  )
    .or('null')
    .describe('An object containing billing infomation associated with the User account.'),
  createdAt: type('number').describe(
    'UNIX timestamp (in milliseconds) when the User account was created.',
  ),
  'dismissedToasts?': type(
    type({
      dismissals: type(type({ createdAt: 'number', scopeId: 'string' })).array(),
      name: 'string',
    }).describe('A record of when, under a certain scopeId, a toast was dismissed'),
  )
    .array()
    .describe('A record of when, under a certain scopeId, a toast was dismissed'),
  email: type('string').describe('Email address associated with the User account.'),
  hasTrialAvailable: type('boolean').describe(
    'Whether the user has a trial available for a paid plan subscription.',
  ),
  id: type('string').describe("The User's unique identifier."),
  'importFlowGitNamespace?': 'string | number | null',
  'importFlowGitNamespaceId?': 'string | number | null',
  'importFlowGitProvider?': "'github' | 'gitlab' | 'bitbucket'",
  name: type('string | null').describe(
    'Name associated with the User account, or `null` if none has been provided.',
  ),
  'preferredScopesAndGitNamespaces?': type(
    type({ gitNamespaceId: 'string | number | null', scopeId: 'string' }),
  ).array(),
  'remoteCaching?': type({ 'enabled?': 'boolean' }).describe('remote caching settings'),
  resourceConfig: type({
    'awsAccountIds?': 'string[]',
    'awsAccountType?': 'string',
    'cfZoneName?': 'string',
    'concurrentBuilds?': 'number',
    'edgeConfigSize?': type('number').describe(
      'To overwrite the maximum size of an Edge Config per account. Size is in kilobytes, eg 64 leads to 64kB or 64_000 bytes worth of storage',
    ),
    'edgeConfigs?': type('number').describe(
      'To overwrite the number of Edge Configs an account can create.',
    ),
    'nodeType?': 'string',
  }).describe(
    'An object containing infomation related to the amount of platform resources may be allocated to the User account.',
  ),
  softBlock: type(
    type({
      blockedAt: 'number',
      reason:
        "'FAIR_USE_LIMITS_EXCEEDED' | 'ENTERPRISE_TRIAL_ENDED' | 'BLOCKED_FOR_PLATFORM_ABUSE' | 'UNPAID_INVOICE' | 'SUBSCRIPTION_EXPIRED' | 'SUBSCRIPTION_CANCELED'",
    }),
  )
    .or('null')
    .describe(
      'When the User account has been "soft blocked", this property will contain the date when the restriction was enacted, and the identifier for why.',
    ),
  stagingPrefix: type('string').describe(
    'Prefix that will be used in the URL of "Preview" deployments created by the User account.',
  ),
  username: type('string').describe('Unique username associated with the User account.'),
})
  .describe('Data for the currently authenticated User.')
  .configure({ ref: 'AuthUser' })

export type AuthUser = typeof AuthUserSchema.infer

export const AuthUserLimitedSchema = type({
  avatar: type('string | null').describe(
    'SHA1 hash of the avatar for the User account. Can be used in conjuction with the ... endpoint to retrieve the avatar image.',
  ),
  email: type('string').describe('Email address associated with the User account.'),
  id: type('string').describe("The User's unique identifier."),
  limited: type('boolean').describe(
    'Property indicating that this User data contains only limited information, due to the authentication token missing privileges to read the full User data. Re-login with email, GitHub, GitLab or Bitbucket in order to upgrade the authentication token with the necessary privileges.',
  ),
  name: type('string | null').describe(
    'Name associated with the User account, or `null` if none has been provided.',
  ),
  username: type('string').describe('Unique username associated with the User account.'),
})
  .describe(
    'A limited form of data for the currently authenticated User, due to the authentication token missing privileges to read the full User data.',
  )
  .configure({ ref: 'AuthUserLimited' })

export type AuthUserLimited = typeof AuthUserLimitedSchema.infer

export const EdgeConfigItemValueSchema = scope({
  EdgeConfigItemValueSchema: [
    [[[['string', '|', 'number'], '|', 'boolean'], '|', {}], '|', 'EdgeConfigItemValueSchema[]'],
    '|',
    'null',
  ],
})
  .export()
  .EdgeConfigItemValueSchema.configure({ ref: 'EdgeConfigItemValue' })

export type EdgeConfigItemValue = typeof EdgeConfigItemValueSchema.infer

export const EdgeConfigItemSchema = type({
  createdAt: 'number',
  edgeConfigId: 'string',
  key: 'string',
  updatedAt: 'number',
  value: EdgeConfigItemValueSchema,
})
  .describe('The EdgeConfig.')
  .configure({ ref: 'EdgeConfigItem' })

export type EdgeConfigItem = typeof EdgeConfigItemSchema.infer

export const EdgeConfigTokenSchema = type({
  createdAt: 'number',
  edgeConfigId: 'string',
  id: type('string').describe(
    'This is not the token itself, but rather an id to identify the token by',
  ),
  label: 'string',
  token: 'string',
})
  .describe('The EdgeConfig.')
  .configure({ ref: 'EdgeConfigToken' })

export type EdgeConfigToken = typeof EdgeConfigTokenSchema.infer

export const FileTreeSchema = scope({
  FileTreeSchema: [
    {
      'children?': [
        'FileTreeSchema[]',
        '@',
        'The list of children files of the directory (only valid for the `directory` type)',
      ],
      'contentType?': [
        'string',
        '@',
        'The content-type of the file (only valid for the `file` type)',
      ],
      mode: ['number', '@', 'The file "mode" indicating file type and permissions.'],
      name: ['string', '@', 'The name of the file tree entry'],
      'symlink?': ['string', '@', 'Not currently used. See `file-list-to-tree.ts`.'],
      type: [
        "'directory' | 'file' | 'symlink' | 'lambda' | 'middleware' | 'invalid'",
        '@',
        'String indicating the type of file tree entry.',
      ],
      'uid?': ['string', '@', 'The unique identifier of the file (only valid for the `file` type)'],
    },
    '@',
    'A deployment file tree entry',
  ],
})
  .export()
  .FileTreeSchema.configure({ ref: 'FileTree' })

export type FileTree = typeof FileTreeSchema.infer

export const PaginationSchema = type({
  count: type('number').describe('Amount of items in the current page.'),
  next: type('number | null').describe('Timestamp that must be used to request the next page.'),
  prev: type('number | null').describe('Timestamp that must be used to request the previous page.'),
})
  .describe(
    'This object contains information related to the pagination of the current request, including the necessary parameters to get the next or previous page of data.',
  )
  .configure({ ref: 'Pagination' })

export type Pagination = typeof PaginationSchema.infer

export const TeamSchema = type({}).describe('Data representing a Team.').configure({ ref: 'Team' })

export type Team = typeof TeamSchema.infer

export const TeamLimitedSchema = type({
  avatar: type('string | null').describe('The ID of the file used as avatar for this Team.'),
  created: type('string').describe('Will remain undocumented. Remove in v3 API.'),
  createdAt: type('number').describe('UNIX timestamp (in milliseconds) when the Team was created.'),
  id: type('string').describe("The Team's unique identifier."),
  limited: type('boolean').describe(
    "Property indicating that this Team data contains only limited information, due to the authentication token missing privileges to read the full Team data. Re-login with the Team's configured SAML Single Sign-On provider in order to upgrade the authentication token with the necessary privileges.",
  ),
  membership: type(
    type({
      'accessRequestedAt?': 'number',
      confirmed: 'boolean',
      confirmedAt: 'number',
      created: 'number',
      createdAt: 'number',
      'joinedFrom?': type({
        'commitId?': 'string',
        'dsyncConnectedAt?': 'number',
        'dsyncUserId?': 'string',
        'gitUserId?': 'string | number',
        'gitUserLogin?': 'string',
        'idpUserId?': 'string',
        origin:
          "'import' | 'saml' | 'mail' | 'link' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'dsync' | 'feedback'",
        'repoId?': 'string',
        'repoPath?': 'string',
        'ssoConnectedAt?': 'number',
        'ssoUserId?': 'string',
      }),
      role: "'MEMBER' | 'OWNER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'",
      'teamId?': 'string',
      uid: 'string',
    }).describe('The membership of the authenticated User in relation to the Team.'),
  ).or(
    type({
      accessRequestedAt: 'number',
      confirmed: 'boolean',
      'confirmedAt?': 'number',
      created: 'number',
      createdAt: 'number',
      'joinedFrom?': type({
        'commitId?': 'string',
        'dsyncConnectedAt?': 'number',
        'dsyncUserId?': 'string',
        'gitUserId?': 'string | number',
        'gitUserLogin?': 'string',
        'idpUserId?': 'string',
        origin:
          "'import' | 'saml' | 'mail' | 'link' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'dsync' | 'feedback'",
        'repoId?': 'string',
        'repoPath?': 'string',
        'ssoConnectedAt?': 'number',
        'ssoUserId?': 'string',
      }),
      role: "'MEMBER' | 'OWNER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'",
      'teamId?': 'string',
      uid: 'string',
    }).describe('The membership of the authenticated User in relation to the Team.'),
  ),
  name: type('string | null').describe(
    'Name associated with the Team account, or `null` if none has been provided.',
  ),
  'saml?': type({
    'connection?': type({
      'createdAt?': 'number | null',
      creator: 'string',
      domain: 'string',
      id: 'string',
      name: 'string',
      recordType: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
      'ttl?': 'number',
      type: "'record' | 'record-sys'",
      value: 'string',
    }).describe('From T, pick a set of properties whose keys are in the union K'),
    'directory?': type({
      'createdAt?': 'number | null',
      creator: 'string',
      domain: 'string',
      id: 'string',
      name: 'string',
      recordType: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
      'ttl?': 'number',
      type: "'record' | 'record-sys'",
      value: 'string',
    }).describe('From T, pick a set of properties whose keys are in the union K'),
    enforced: type('boolean').describe(
      "When `true`, interactions with the Team **must** be done with an authentication token that has been authenticated with the Team's SAML Single Sign-On provider.",
    ),
  }).describe(
    'When "Single Sign-On (SAML)" is configured, this object contains information that allows the client-side to identify whether or not this Team has SAML enforced.',
  ),
  slug: type('string').describe("The Team's slug, which is unique across the Vercel platform."),
})
  .describe(
    'A limited form of data representing a Team, due to the authentication token missing privileges to read the full Team data.',
  )
  .configure({ ref: 'TeamLimited' })

export type TeamLimited = typeof TeamLimitedSchema.infer

export const UserEventSchema = type({
  createdAt: type('number').describe(
    'Timestamp (in milliseconds) of when the event was generated.',
  ),
  entities: type(
    type({
      end: type('number').describe(
        'The index of where the entity ends within the `text` (non-inclusive).',
      ),
      start: type('number').describe(
        'The index of where the entity begins within the `text` (inclusive).',
      ),
      type: type
        .enumerated(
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
        )
        .describe('The type of entity.'),
    }).describe(
      'A list of "entities" within the event `text`. Useful for enhancing the displayed text with additional styling and links.',
    ),
  )
    .array()
    .describe(
      'A list of "entities" within the event `text`. Useful for enhancing the displayed text with additional styling and links.',
    ),
  id: type('string').describe('The unique identifier of the Event.'),
  text: type('string').describe('The human-readable text of the Event.'),
  'user?': type({
    avatar: 'string',
    email: 'string',
    'slug?': 'string',
    uid: 'string',
    username: 'string',
  }).describe('Metadata for the User who generated the event.'),
  userId: type('string').describe('The unique identifier of the User who generated the event.'),
})
  .describe('Array of events generated by the User.')
  .configure({ ref: 'UserEvent' })

export type UserEvent = typeof UserEventSchema.infer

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
