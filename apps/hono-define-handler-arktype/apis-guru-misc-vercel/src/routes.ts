import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ACLActionSchema = type(
  "'create' | 'delete' | 'read' | 'update' | 'list' | 'count'",
).describe(
  'Enum containing the actions that can be performed against a resource. Group operations are included.',
)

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
}).describe('Authentication token metadata.')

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
}).describe('Data for the currently authenticated User.')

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
}).describe(
  'A limited form of data for the currently authenticated User, due to the authentication token missing privileges to read the full User data.',
)

export type AuthUserLimited = typeof AuthUserLimitedSchema.infer

export const EdgeConfigItemValueSchema = scope({
  EdgeConfigItemValueSchema: [
    [[[['string', '|', 'number'], '|', 'boolean'], '|', {}], '|', 'EdgeConfigItemValueSchema[]'],
    '|',
    'null',
  ],
}).export().EdgeConfigItemValueSchema

export type EdgeConfigItemValue = typeof EdgeConfigItemValueSchema.infer

export const EdgeConfigItemSchema = type({
  createdAt: 'number',
  edgeConfigId: 'string',
  key: 'string',
  updatedAt: 'number',
  value: EdgeConfigItemValueSchema,
}).describe('The EdgeConfig.')

export type EdgeConfigItem = typeof EdgeConfigItemSchema.infer

export const EdgeConfigTokenSchema = type({
  createdAt: 'number',
  edgeConfigId: 'string',
  id: type('string').describe(
    'This is not the token itself, but rather an id to identify the token by',
  ),
  label: 'string',
  token: 'string',
}).describe('The EdgeConfig.')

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
}).export().FileTreeSchema

export type FileTree = typeof FileTreeSchema.infer

export const PaginationSchema = type({
  count: type('number').describe('Amount of items in the current page.'),
  next: type('number | null').describe('Timestamp that must be used to request the next page.'),
  prev: type('number | null').describe('Timestamp that must be used to request the previous page.'),
}).describe(
  'This object contains information related to the pagination of the current request, including the necessary parameters to get the next or previous page of data.',
)

export type Pagination = typeof PaginationSchema.infer

export const TeamSchema = type({}).describe('Data representing a Team.')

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
}).describe(
  'A limited form of data representing a Team, due to the authentication token missing privileges to read the full Team data.',
)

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
}).describe('Array of events generated by the User.')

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

export const getEdgeConfigHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'createdAt?': 'number | null',
      'creator?': 'string',
      'domain?': 'string',
      'id?': 'string',
      itemCount: 'number',
      'name?': 'string',
      'recordType?': "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
      sizeInBytes: 'number',
      'ttl?': 'number',
      'type?': "'record' | 'record-sys'",
      'value?': 'string',
    }).describe('List of all edge configs.')['~standard'],
  },
})

export const postEdgeConfigHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'items?': type({
        '[string]': type(
          type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
        ).or(
          type(
            type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
          ).array(),
        ),
      }).narrow((data) => Object.keys(data).every((key) => new RegExp('^[\\\\w-]+$').test(key))),
      slug: type('string')
        .and(/^[\\w-]+$/)
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'blocking?': 'boolean',
      'completedAt?': 'number',
      'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
      'createdAt?': 'number',
      'deploymentId?': 'string',
      'detailsUrl?': 'string',
      'externalId?': 'string',
      'id?': 'string',
      'integrationId?': 'string',
      itemCount: 'number',
      'name?': 'string',
      'output?': type({
        'metrics?': type({
          CLS: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          FCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          LCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          TBT: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          'virtualExperienceScore?': type({
            'previousValue?': 'number',
            source: "'web-vitals'",
            value: 'number | null',
          }),
        }),
      }),
      'path?': 'string',
      'rerequestable?': 'boolean',
      sizeInBytes: 'number',
      'startedAt?': 'number',
      'status?': "'registered' | 'running' | 'completed'",
      'updatedAt?': 'number',
    }).describe('An Edge Config')['~standard'],
  },
})

export const getEdgeConfigEdgeConfigIdHandler = defineHandler({
  param: { '~standard': type({ edgeConfigId: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'createdAt?': 'number | null',
      'creator?': 'string',
      'domain?': 'string',
      'id?': 'string',
      itemCount: 'number',
      'name?': 'string',
      'recordType?': "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
      sizeInBytes: 'number',
      'ttl?': 'number',
      'type?': "'record' | 'record-sys'",
      'value?': 'string',
    }).describe('The EdgeConfig.')['~standard'],
  },
})

export const putEdgeConfigEdgeConfigIdHandler = defineHandler({
  param: { '~standard': type({ edgeConfigId: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      slug: type('string')
        .and(/^[\\w-]+$/)
        .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'blocking?': 'boolean',
      'completedAt?': 'number',
      'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
      'createdAt?': 'number',
      'deploymentId?': 'string',
      'detailsUrl?': 'string',
      'externalId?': 'string',
      'id?': 'string',
      'integrationId?': 'string',
      itemCount: 'number',
      'name?': 'string',
      'output?': type({
        'metrics?': type({
          CLS: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          FCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          LCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          TBT: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          'virtualExperienceScore?': type({
            'previousValue?': 'number',
            source: "'web-vitals'",
            value: 'number | null',
          }),
        }),
      }),
      'path?': 'string',
      'rerequestable?': 'boolean',
      sizeInBytes: 'number',
      'startedAt?': 'number',
      'status?': "'registered' | 'running' | 'completed'",
      'updatedAt?': 'number',
    }).describe('An Edge Config')['~standard'],
  },
})

export const deleteEdgeConfigEdgeConfigIdHandler = defineHandler({
  param: { '~standard': type({ edgeConfigId: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
})

export const getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyHandler = defineHandler({
  param: {
    '~standard': type({ edgeConfigId: 'string', edgeConfigItemKey: 'string' })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': EdgeConfigItemSchema['~standard'] },
})

export const getEdgeConfigEdgeConfigIdItemsHandler = defineHandler({
  param: { '~standard': type({ edgeConfigId: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': EdgeConfigItemSchema['~standard'] },
})

export const patchEdgeConfigEdgeConfigIdItemsHandler = defineHandler({
  param: { '~standard': type({ edgeConfigId: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      items: type(
        type(
          type({
            key: type('string')
              .and(/^[\\w-]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            operation: "'create' | 'update' | 'upsert'",
            value: type(
              type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
            ).or(
              type(
                type(type(type(type('string').or('number')).or('boolean')).or('null')).or(type({})),
              ).array(),
            ),
          }),
        ).or(
          type({
            key: type('string')
              .and(/^[\\w-]+$/)
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              ),
            operation: "'delete'",
          }),
        ),
      ).array(),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ status: 'string' })['~standard'] },
})

export const postEdgeConfigEdgeConfigIdTokenHandler = defineHandler({
  param: { '~standard': type({ edgeConfigId: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      label: type('string').narrow(
        (data, ctx) => [...data].length <= 52 || ctx.mustBe('at most 52 characters'),
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': type({ id: 'string', token: 'string' })['~standard'] },
})

export const getEdgeConfigEdgeConfigIdTokenTokenHandler = defineHandler({
  param: { '~standard': type({ edgeConfigId: 'string', token: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': EdgeConfigTokenSchema['~standard'] },
})

export const getEdgeConfigEdgeConfigIdTokensHandler = defineHandler({
  param: { '~standard': type({ edgeConfigId: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': EdgeConfigTokenSchema['~standard'] },
})

export const deleteEdgeConfigEdgeConfigIdTokensHandler = defineHandler({
  param: { '~standard': type({ edgeConfigId: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: { '~standard': type({ tokens: 'string[]', '+': 'reject' })['~standard'] },
})

export const postRegistrationHandler = defineHandler({
  json: {
    '~standard': type({
      email: type('string').describe('The user email.'),
      'tokenName?': type('string').describe(
        'The desired name for the token. It will be displayed on the user account details.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      securityCode: type('string').describe(
        'The code the user is going to receive on the email. **Must** be displayed to the user so they can verify the request is the correct.',
      ),
      token: type('string').describe(
        'The token used to verify the user accepted the login request',
      ),
    })['~standard'],
  },
})

export const getRegistrationVerifyHandler = defineHandler({
  query: {
    '~standard': type({
      'email?': type('string').describe('Email to verify the login.'),
      token: type('string').describe('The token returned when the login was requested.'),
      'tokenName?': type('string').describe(
        'The desired name for the token. It will be displayed on the user account details.',
      ),
      'ssoUserId?': type('string').describe(
        'The SAML Profile ID, when connecting a SAML Profile to a Team member for the first time.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      email: type('string').describe('Email address of the authenticated user.'),
      'teamId?': type('string').describe(
        'When completing SAML Single Sign-On authentication, this will be the ID of the Team that was authenticated for.',
      ),
      token: type('string').describe(
        'The user authentication token that can be used to perform API requests.',
      ),
    })['~standard'],
  },
})

export const getV1DeploymentsDeploymentIdChecksHandler = defineHandler({
  param: {
    '~standard': type({
      deploymentId: type('string').describe('The deployment to get all checks for'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      checks: type(
        type({
          'completedAt?': 'number',
          'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
          createdAt: 'number',
          'detailsUrl?': 'string',
          id: 'string',
          integrationId: 'string',
          name: 'string',
          'output?': type({
            'metrics?': type({
              CLS: type({
                'previousValue?': 'number',
                source: "'web-vitals'",
                value: 'number | null',
              }),
              FCP: type({
                'previousValue?': 'number',
                source: "'web-vitals'",
                value: 'number | null',
              }),
              LCP: type({
                'previousValue?': 'number',
                source: "'web-vitals'",
                value: 'number | null',
              }),
              TBT: type({
                'previousValue?': 'number',
                source: "'web-vitals'",
                value: 'number | null',
              }),
              'virtualExperienceScore?': type({
                'previousValue?': 'number',
                source: "'web-vitals'",
                value: 'number | null',
              }),
            }),
          }),
          'path?': 'string',
          rerequestable: 'boolean',
          'startedAt?': 'number',
          status: "'registered' | 'running' | 'completed'",
          updatedAt: 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postV1DeploymentsDeploymentIdChecksHandler = defineHandler({
  param: {
    '~standard': type({
      deploymentId: type('string').describe('The deployment to create the check for.'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      blocking: type('boolean').describe(
        'Whether the check should block a deployment from succeeding',
      ),
      'detailsUrl?': type('string').describe('URL to display for further details'),
      'externalId?': type('string').describe(
        'An identifier that can be used as an external reference',
      ),
      name: type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the check being created'),
      'path?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Path of the page that is being checked'),
      'rerequestable?': type('boolean').describe(
        'Whether a user should be able to request for the check to be rerun if it fails',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      blocking: 'boolean',
      'completedAt?': 'number',
      'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
      createdAt: 'number',
      deploymentId: 'string',
      'detailsUrl?': 'string',
      'externalId?': 'string',
      id: 'string',
      integrationId: 'string',
      name: 'string',
      'output?': type({
        'metrics?': type({
          CLS: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          FCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          LCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          TBT: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          'virtualExperienceScore?': type({
            'previousValue?': 'number',
            source: "'web-vitals'",
            value: 'number | null',
          }),
        }),
      }),
      'path?': 'string',
      'rerequestable?': 'boolean',
      'startedAt?': 'number',
      status: "'registered' | 'running' | 'completed'",
      updatedAt: 'number',
    }).describe('From T, pick a set of properties whose keys are in the union K')['~standard'],
  },
})

export const getV1DeploymentsDeploymentIdChecksCheckIdHandler = defineHandler({
  param: {
    '~standard': type({
      deploymentId: type('string').describe('The deployment to get the check for.'),
      checkId: type('string').describe('The check to fetch'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'createdAt?': 'number | null',
      creator: 'string',
      domain: 'string',
      id: 'string',
      name: 'string',
      recordType: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
      'ttl?': 'number',
      type: "'record' | 'record-sys'",
      value: 'string',
    }).describe('From T, pick a set of properties whose keys are in the union K')['~standard'],
  },
})

export const patchV1DeploymentsDeploymentIdChecksCheckIdHandler = defineHandler({
  param: {
    '~standard': type({
      deploymentId: type('string').describe('The deployment to update the check for.'),
      checkId: type('string').describe('The check being updated'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'conclusion?': type("'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped'").describe(
        'The result of the check being run',
      ),
      'detailsUrl?': type('string').describe(
        'A URL a user may visit to see more information about the check',
      ),
      'externalId?': type('string').describe(
        'An identifier that can be used as an external reference',
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the check being created'),
      'output?': type({
        'metrics?': type({
          CLS: type({
            'previousValue?': type('number').describe(
              'Previous Cumulative Layout Shift value to display a delta',
            ),
            source: "'web-vitals'",
            value: type('number | null').describe('Cumulative Layout Shift value'),
          }),
          FCP: type({
            'previousValue?': type('number').describe(
              'Previous First Contentful Paint value to display a delta',
            ),
            source: "'web-vitals'",
            value: type('number | null').describe('First Contentful Paint value'),
          }),
          LCP: type({
            'previousValue?': type('number').describe(
              'Previous Largest Contentful Paint value to display a delta',
            ),
            source: "'web-vitals'",
            value: type('number | null').describe('Largest Contentful Paint value'),
          }),
          TBT: type({
            'previousValue?': type('number').describe(
              'Previous Total Blocking Time value to display a delta',
            ),
            source: "'web-vitals'",
            value: type('number | null').describe('Total Blocking Time value'),
          }),
          'virtualExperienceScore?': type({
            'previousValue?': type('number.integer >= 0 & number.integer <= 100').describe(
              'A previous Virtual Experience Score value to display a delta, between 0 and 100',
            ),
            source: "'web-vitals'",
            value: type('number.integer >= 0 & number.integer <= 100 | null').describe(
              'The calculated Virtual Experience Score value, between 0 and 100',
            ),
          }),
          '+': 'reject',
        }).describe('Metrics about the page'),
      }).describe('The results of the check Run'),
      'path?': type('string')
        .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
        .describe('Path of the page that is being checked'),
      'status?': type("'running' | 'completed'").describe('The current status of the check'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      blocking: 'boolean',
      'completedAt?': 'number',
      'conclusion?': "'canceled' | 'failed' | 'neutral' | 'succeeded' | 'skipped' | 'stale'",
      createdAt: 'number',
      deploymentId: 'string',
      'detailsUrl?': 'string',
      'externalId?': 'string',
      id: 'string',
      integrationId: 'string',
      name: 'string',
      'output?': type({
        'metrics?': type({
          CLS: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          FCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          LCP: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          TBT: type({ 'previousValue?': 'number', source: "'web-vitals'", value: 'number | null' }),
          'virtualExperienceScore?': type({
            'previousValue?': 'number',
            source: "'web-vitals'",
            value: 'number | null',
          }),
        }),
      }),
      'path?': 'string',
      'rerequestable?': 'boolean',
      'startedAt?': 'number',
      status: "'registered' | 'running' | 'completed'",
      updatedAt: 'number',
    }).describe('From T, pick a set of properties whose keys are in the union K')['~standard'],
  },
})

export const postV1DeploymentsDeploymentIdChecksCheckIdRerequestHandler = defineHandler({
  param: {
    '~standard': type({
      deploymentId: type('string').describe('The deployment to rerun the check for.'),
      checkId: type('string').describe('The check to rerun'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchV1DomainsRecordsRecordIdHandler = defineHandler({
  param: {
    '~standard': type({ recordId: type('string').describe('The id of the DNS record') })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'mxPriority?': type('number.integer | null').describe(
        'The MX priority value of the DNS record',
      ),
      'name?': type('string | null').describe('The name of the DNS record'),
      'srv?': type(
        type({
          port: type('number.integer | null').describe(''),
          priority: type('number.integer | null').describe(''),
          target: type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'),
            ),
          )
            .or('null')
            .describe(''),
          weight: type('number.integer | null').describe(''),
          '+': 'reject',
        }),
      ).or('null'),
      'ttl?': type('number.integer >= 60 & number.integer <= 2147483647 | null').describe(
        'The Time to live (TTL) value of the DNS record',
      ),
      'type?': type(
        "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS' | null",
      ).describe('The type of the DNS record'),
      'value?': type('string | null').describe('The value of the DNS record'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'createdAt?': 'number | null',
      creator: 'string',
      domain: 'string',
      id: 'string',
      name: 'string',
      recordType: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
      'ttl?': 'number',
      type: "'record' | 'record-sys'",
      value: 'string',
    }).describe('From T, pick a set of properties whose keys are in the union K')['~standard'],
  },
})

export const getV1IntegrationsConfigurationIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('ID of the configuration to check') })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'completedAt?': type('number').describe(
          'A timestamp that tells you when the configuration was installed successfully',
        ),
        createdAt: type('number').describe(
          'A timestamp that tells you when the configuration was created',
        ),
        'deletedAt?': type('number | null').describe(
          'A timestamp that tells you when the configuration was updated.',
        ),
        'disabledAt?': type('number').describe(
          "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
        ),
        id: type('string').describe('The unique identifier of the configuration'),
        integrationId: type('string').describe(
          'The unique identifier of the app the configuration was created for',
        ),
        'oauthConfiguration?': type('boolean').describe(
          'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
        ),
        ownerId: type('string').describe('The user or team ID that owns the configuration'),
        'projects?': type('string[]').describe(
          'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
        ),
        'removedLogDrainsAt?': 'number',
        'removedProjectEnvsAt?': 'number',
        'removedTokensAt?': 'number',
        'removedWebhooksAt?': 'number',
        scopes: type('string[]').describe(
          'The resources that are allowed to be accessed by the configuration.',
        ),
        'scopesQueue?': type(
          type({
            'confirmedAt?': 'number',
            note: 'string',
            requestedAt: 'number',
            scopes: type({
              added: type(
                type.enumerated(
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
                ),
              ).array(),
              upgraded: type(
                type.enumerated(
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
                ),
              ).array(),
            }),
          }),
        ).array(),
        slug: type('string').describe(
          'The slug of the integration the configuration is created for.',
        ),
        'source?': type("'marketplace' | 'deploy-button' | 'oauth' | 'external'").describe(
          'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
        ),
        'teamId?': type('string | null').describe(
          'When the configuration was created for a team, this will show the ID of the team.',
        ),
        type: "'integration-configuration'",
        updatedAt: type('number').describe(
          'A timestamp that tells you when the configuration was updated.',
        ),
        userId: type('string').describe('The ID of the user that created the configuration.'),
      }).describe('Make all properties in T optional'),
    ).or(
      type({
        'canConfigureOpenTelemetry?': 'boolean',
        'completedAt?': type('number').describe(
          'A timestamp that tells you when the configuration was installed successfully',
        ),
        createdAt: type('number').describe(
          'A timestamp that tells you when the configuration was created',
        ),
        'disabledAt?': type('number').describe(
          "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
        ),
        id: type('string').describe('The unique identifier of the configuration'),
        integrationId: type('string').describe(
          'The unique identifier of the app the configuration was created for',
        ),
        'oauthConfiguration?': type('boolean').describe(
          'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
        ),
        ownerId: type('string').describe('The user or team ID that owns the configuration'),
        projectSelection: type("'selected' | 'all'").describe(
          'A string representing the permission for projects. Possible values are `all` or `selected`.',
        ),
        'projects?': type('string[]').describe(
          'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
        ),
        scopes: type('string[]').describe(
          'The resources that are allowed to be accessed by the configuration.',
        ),
        slug: type('string').describe(
          'The slug of the integration the configuration is created for.',
        ),
        'source?': type("'marketplace' | 'deploy-button' | 'oauth' | 'external'").describe(
          'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
        ),
        'teamId?': type('string | null').describe(
          'When the configuration was created for a team, this will show the ID of the team.',
        ),
        updatedAt: type('number').describe(
          'A timestamp that tells you when the configuration was updated.',
        ),
        userId: type('string').describe('The ID of the user that created the configuration.'),
      }),
    )['~standard'],
  },
})

export const deleteV1IntegrationsConfigurationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
})

export const getV1IntegrationsConfigurationsHandler = defineHandler({
  query: { '~standard': type({ view: "'account' | 'project'", 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(
        type({
          'completedAt?': type('number').describe(
            'A timestamp that tells you when the configuration was installed successfully',
          ),
          createdAt: type('number').describe(
            'A timestamp that tells you when the configuration was created',
          ),
          'deletedAt?': type('number | null').describe(
            'A timestamp that tells you when the configuration was updated.',
          ),
          'disabledAt?': type('number').describe(
            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
          ),
          id: type('string').describe('The unique identifier of the configuration'),
          integrationId: type('string').describe(
            'The unique identifier of the app the configuration was created for',
          ),
          'oauthConfiguration?': type('boolean').describe(
            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
          ),
          ownerId: type('string').describe('The user or team ID that owns the configuration'),
          'projects?': type('string[]').describe(
            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
          ),
          'removedLogDrainsAt?': 'number',
          'removedProjectEnvsAt?': 'number',
          'removedTokensAt?': 'number',
          'removedWebhooksAt?': 'number',
          scopes: type('string[]').describe(
            'The resources that are allowed to be accessed by the configuration.',
          ),
          'scopesQueue?': type(
            type({
              'confirmedAt?': 'number',
              note: 'string',
              requestedAt: 'number',
              scopes: type({
                added: type(
                  type.enumerated(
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
                  ),
                ).array(),
                upgraded: type(
                  type.enumerated(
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
                  ),
                ).array(),
              }),
            }),
          ).array(),
          slug: type('string').describe(
            'The slug of the integration the configuration is created for.',
          ),
          'source?': type("'marketplace' | 'deploy-button' | 'oauth' | 'external'").describe(
            'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
          ),
          'teamId?': type('string | null').describe(
            'When the configuration was created for a team, this will show the ID of the team.',
          ),
          type: "'integration-configuration'",
          updatedAt: type('number').describe(
            'A timestamp that tells you when the configuration was updated.',
          ),
          userId: type('string').describe('The ID of the user that created the configuration.'),
        }).describe('Make all properties in T optional'),
      ).array(),
    ).or(
      type(
        type({
          'completedAt?': type('number').describe(
            'A timestamp that tells you when the configuration was installed successfully',
          ),
          createdAt: type('number').describe(
            'A timestamp that tells you when the configuration was created',
          ),
          'deletedAt?': type('number | null').describe(
            'A timestamp that tells you when the configuration was updated.',
          ),
          'disabledAt?': type('number').describe(
            "A timestamp that tells you when the configuration was disabled. Note: Configurations can be disabled when the associated user loses access to a team. They do not function during this time until the configuration is 'transferred', meaning the associated user is changed to one with access to the team.",
          ),
          id: type('string').describe('The unique identifier of the configuration'),
          integration: type({
            'assignedBetaLabelAt?': 'number',
            category: 'string',
            'flags?': 'string[]',
            icon: 'string',
            isLegacy: 'boolean',
            name: 'string',
          }),
          integrationId: type('string').describe(
            'The unique identifier of the app the configuration was created for',
          ),
          'oauthConfiguration?': type('boolean').describe(
            'Will be truthy in those cases where the configuration was created to authorize a client through the OAuth2 flow.',
          ),
          ownerId: type('string').describe('The user or team ID that owns the configuration'),
          'projects?': type('string[]').describe(
            'When a configuration is limited to access certain projects, this will contain each of the project ID it is allowed to access. If it is not defined, the configuration has full access.',
          ),
          'removedLogDrainsAt?': 'number',
          'removedProjectEnvsAt?': 'number',
          'removedTokensAt?': 'number',
          'removedWebhooksAt?': 'number',
          scopes: type('string[]').describe(
            'The resources that are allowed to be accessed by the configuration.',
          ),
          'scopesQueue?': type(
            type({
              'confirmedAt?': 'number',
              note: 'string',
              requestedAt: 'number',
              scopes: type({
                added: type(
                  type.enumerated(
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
                  ),
                ).array(),
                upgraded: type(
                  type.enumerated(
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
                  ),
                ).array(),
              }),
            }),
          ).array(),
          slug: type('string').describe(
            'The slug of the integration the configuration is created for.',
          ),
          'source?': type("'marketplace' | 'deploy-button' | 'oauth' | 'external'").describe(
            'Source defines where the configuration was installed from. It is used to analyze user engagement for integration installations in product metrics.',
          ),
          'teamId?': type('string | null').describe(
            'When the configuration was created for a team, this will show the ID of the team.',
          ),
          type: "'integration-configuration'",
          updatedAt: type('number').describe(
            'A timestamp that tells you when the configuration was updated.',
          ),
          userId: type('string').describe('The ID of the user that created the configuration.'),
        }),
      ).array(),
    )['~standard'],
  },
})

export const getV1IntegrationsGitNamespacesHandler = defineHandler({
  query: {
    '~standard': type({ 'provider?': "'github' | 'gitlab' | 'bitbucket'", 'teamId?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({
        id: 'string | number',
        'name?': 'string',
        ownerType: 'string',
        provider: 'string',
        slug: 'string',
      }),
    ).array()['~standard'],
  },
})

export const deleteV1IntegrationsLogDrainsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('ID of the log drain to be deleted') })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
})

export const getV1IntegrationsSearchRepoHandler = defineHandler({
  query: {
    '~standard': type({
      'query?': 'string',
      'namespaceId?': type(
        type('unknown').pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        }),
      ).or('null'),
      'provider?': "'github' | 'gitlab' | 'bitbucket'",
      'installationId?': 'string',
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      gitAccount: type({
        namespaceId: 'string | number | null',
        provider: "'github' | 'gitlab' | 'bitbucket'",
      }),
      repos: type(
        type({
          defaultBranch: 'string',
          id: 'string | number',
          name: 'string',
          namespace: 'string',
          ownerType: "'team' | 'user'",
          private: 'boolean',
          slug: 'string',
          updatedAt: 'number',
          url: 'string',
        }),
      ).array(),
    })['~standard'],
  },
})

export const getV1LogDrainsHandler = defineHandler({
  query: {
    '~standard': type({ 'projectId?': type('string').and(/^[a-zA-z0-9_]+$/), 'teamId?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type({
        'branch?': type('string').describe('The branch to filter logs by'),
        'configurationId?': type('string').describe(
          'The ID of the related integration configuration',
        ),
        createdAt: type('number').describe(
          'A number containing the date when the log-drain was created in in milliseconds',
        ),
        deliveryFormat: type("'json' | 'ndjson' | 'syslog'").describe(
          'The log-drain defined delivery format',
        ),
        'environment?': type("'preview' | 'production'").describe(
          'The environment to filter logs by',
        ),
        'headers?': type({ '[string]': 'string' }).describe(
          'Construct a type with a set of properties K of type T',
        ),
        id: type('string').describe('The log-drain id'),
        ownerId: type('string').describe('The unique ID of the team the deployment belongs to'),
        'projectIds?': type('string[]').describe(
          'The ID of the projects the deployment is associated with',
        ),
        'sources?': type(
          type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
            'The log-drain defined sources',
          ),
        )
          .array()
          .describe('The log-drain defined sources'),
        type: type("'json' | 'ndjson' | 'syslog'").describe(
          'The log-drain defined delivery format',
        ),
        url: type('string').describe('A string with the URL of the log-drain'),
      }),
    ).array()['~standard'],
  },
})

export const postV1LogDrainsHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'branch?': type('string').describe('The branch regexp of log drain'),
      deliveryFormat: type("'json' | 'ndjson'").describe('The delivery log format'),
      'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
      'headers?': type({ '[string]': 'string' }).describe(
        'Headers to be sent together with the request',
      ),
      'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
        type('1 <= unknown[] <= 50'),
      ),
      sources: type(type("'static' | 'lambda' | 'build' | 'edge' | 'external'").array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      url: type('string.url')
        .and(/^(http|https)?:\/\//)
        .describe('The log drain url'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'branch?': type('string').describe('The branch to filter logs by'),
      'configurationId?': type('string').describe(
        'The ID of the related integration configuration',
      ),
      createdAt: type('number').describe(
        'A number containing the date when the log-drain was created in in milliseconds',
      ),
      deliveryFormat: type("'json' | 'ndjson' | 'syslog'").describe(
        'The log-drain defined delivery format',
      ),
      'environment?': type("'preview' | 'production'").describe(
        'The environment to filter logs by',
      ),
      'headers?': type({ '[string]': 'string' }).describe(
        'The key/value pairs that will be sent as headers to the log-drain',
      ),
      id: type('string').describe('The log-drain id'),
      ownerId: type('string').describe('The unique ID of the team the deployment belongs to'),
      'projectIds?': type('string[]').describe(
        'The ID of the projects the deployment is associated with',
      ),
      'secret?': type('string').describe('The secret to validate the log-drain payload'),
      'sources?': type(
        type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
          'The log-drain defined sources',
        ),
      )
        .array()
        .describe('The log-drain defined sources'),
      type: type("'json' | 'ndjson' | 'syslog'").describe('The log-drain defined delivery format'),
      url: type('string').describe('A string with the URL of the log-drain'),
    })['~standard'],
  },
})

export const getV1LogDrainsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'branch?': type('string').describe('The branch to filter logs by'),
      'configurationId?': type('string').describe(
        'The ID of the related integration configuration',
      ),
      createdAt: type('number').describe(
        'A number containing the date when the log-drain was created in in milliseconds',
      ),
      deliveryFormat: type("'json' | 'ndjson' | 'syslog'").describe(
        'The log-drain defined delivery format',
      ),
      'environment?': type("'preview' | 'production'").describe(
        'The environment to filter logs by',
      ),
      'headers?': type({ '[string]': 'string' }).describe(
        'Construct a type with a set of properties K of type T',
      ),
      id: type('string').describe('The log-drain id'),
      ownerId: type('string').describe('The unique ID of the team the deployment belongs to'),
      'projectIds?': type('string[]').describe(
        'The ID of the projects the deployment is associated with',
      ),
      'sources?': type(
        type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
          'The log-drain defined sources',
        ),
      )
        .array()
        .describe('The log-drain defined sources'),
      type: type("'json' | 'ndjson' | 'syslog'").describe('The log-drain defined delivery format'),
      url: type('string').describe('A string with the URL of the log-drain'),
    })['~standard'],
  },
})

export const deleteV1LogDrainsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
})

export const getV1ProjectsIdOrNameEnvIdHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
      id: type('string').describe(
        'The unique ID for the environment variable to get the decrypted value.',
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'configurationId?': 'string | null',
      'createdAt?': 'number',
      'createdBy?': 'string | null',
      'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
      'edgeConfigId?': 'string | null',
      'edgeConfigTokenId?': 'string | null',
      'gitBranch?': 'string',
      'id?': 'string',
      key: 'string',
      'target?': type(
        type("'production' | 'preview' | 'development' | 'preview' | 'development'").array(),
      ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
      type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
      'updatedAt?': 'number',
      'updatedBy?': 'string | null',
      value: 'string',
    })['~standard'],
  },
})

export const postV1TeamsHandler = defineHandler({
  json: {
    '~standard': type({
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The desired name for the Team. It will be generated from the provided slug if nothing is provided',
        ),
      slug: type('string')
        .narrow((data, ctx) => [...data].length <= 48 || ctx.mustBe('at most 48 characters'))
        .describe('The desired slug for the Team'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({ id: type('string').describe('Id of the created team') }).describe(
      'The team was created successfuly',
    )['~standard'],
  },
})

export const deleteV1TeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'reasons?': type(
        type({
          description: type('string').describe(
            'Description of the reason why the team is being deleted.',
          ),
          slug: type('string').describe(
            'Idenitifier slug of the reason why the team is being deleted.',
          ),
          '+': 'reject',
        }).describe('An object describing the reason why the team is being deleted.'),
      )
        .array()
        .describe(
          'Optional array of objects that describe the reason why the team is being deleted.',
        ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({ id: type('string').describe('The ID of the deleted Team') }).describe(
      'The Team was successfuly deleted',
    )['~standard'],
  },
})

export const deleteV1TeamsTeamIdInvitesInviteIdHandler = defineHandler({
  param: {
    '~standard': type({
      inviteId: type('string').describe('The Team invite code ID.'),
      teamId: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ id: type('string').describe('ID of the team.') })['~standard'] },
})

export const postV1TeamsTeamIdMembersHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'email?': type('string.email').describe('The email address of the user to invite'),
      'role?': 'unknown',
      'uid?': type('string').describe('The id of the user to invite'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      email: type('string').describe('The email of the invited user'),
      role: type('string').describe('The role used for the invitation'),
      uid: type('string').describe('The ID of the invited user'),
      username: type('string').describe('The username of the invited user'),
    }).describe('The member was successfully added to the team')['~standard'],
  },
})

export const postV1TeamsTeamIdMembersTeamsJoinHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'inviteCode?': type('string').describe('The invite code to join the team.'),
      'teamId?': type('string').describe('The team ID.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      from: type('string').describe('The origin of how the user joined.'),
      name: type('string').describe('The name of the team the user joined.'),
      slug: type('string').describe('The slug of the team the user joined.'),
      teamId: type('string').describe('The ID of the team the user joined.'),
    }).describe('Successfully joined a team.')['~standard'],
  },
})

export const deleteV1TeamsTeamIdMembersUidHandler = defineHandler({
  param: {
    '~standard': type({
      uid: type('string').describe('The user ID of the member.'),
      teamId: 'string',
    })['~standard'],
  },
  response: { '~standard': type({ id: type('string').describe('ID of the team.') })['~standard'] },
})

export const patchV1TeamsTeamIdMembersUidHandler = defineHandler({
  param: {
    '~standard': type({ uid: type('string').describe('The ID of the member.'), teamId: 'string' })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'confirmed?': type('true').describe('Accept a user who requested access to the team.'),
      'joinedFrom?': type({ 'ssoUserId?': 'null', '+': 'reject' }),
      'role?': type('string').describe('The role in the team of the member.'),
    })['~standard'],
  },
  response: { '~standard': type({ id: type('string').describe('ID of the team.') })['~standard'] },
})

export const postV1TeamsTeamIdRequestHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      joinedFrom: type({
        'commitId?': type('string').describe('The commit sha if the origin is a git provider.'),
        'gitUserId?': type('string | number').describe(
          'The ID of the Git account of the user who requests access.',
        ),
        'gitUserLogin?': type('string').describe(
          'The login name for the Git account of the user who requests access.',
        ),
        origin: type(
          "'import' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'feedback'",
        ).describe('The origin of the request.'),
        'repoId?': type('string').describe('The ID of the repository for the given Git provider.'),
        'repoPath?': type('string').describe(
          'The path to the repository for the given Git provider.',
        ),
        '+': 'reject',
      }),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'accessRequestedAt?': 'number',
      bitbucket: type(type({ 'login?': 'string' })).or('null'),
      'confirmed?': 'boolean',
      github: type(type({ 'login?': 'string' })).or('null'),
      gitlab: type(type({ 'login?': 'string' })).or('null'),
      'joinedFrom?': type({
        'commitId?': 'string',
        'dsyncConnectedAt?': 'number',
        'dsyncUserId?': 'string',
        'gitUserId?': 'string | number',
        'gitUserLogin?': 'string',
        'idpUserId?': 'string',
        origin:
          "'import' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'feedback' | 'mail' | 'link' | 'saml' | 'dsync'",
        'repoId?': 'string',
        'repoPath?': 'string',
        'ssoConnectedAt?': 'number',
        'ssoUserId?': 'string',
      }),
      teamName: 'string',
      teamSlug: 'string',
    })['~standard'],
  },
})

export const getV1TeamsTeamIdRequestUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string', teamId: 'string' })['~standard'] },
  response: {
    '~standard': type({
      accessRequestedAt: type('number').describe(
        'Timestamp in milliseconds when the user requested access to the team.',
      ),
      bitbucket: type(type({ 'login?': 'string' }))
        .or('null')
        .describe('Map of the connected Bitbucket account.'),
      confirmed: type('boolean').describe(
        "Current status of the membership. Will be `true` if confirmed, if pending it'll be `false`.",
      ),
      github: type(type({ 'login?': 'string' }))
        .or('null')
        .describe('Map of the connected GitHub account.'),
      gitlab: type(type({ 'login?': 'string' }))
        .or('null')
        .describe('Map of the connected GitLab account.'),
      joinedFrom: type({
        'commitId?': 'string',
        'dsyncConnectedAt?': 'number',
        'dsyncUserId?': 'string',
        'gitUserId?': 'string | number',
        'gitUserLogin?': 'string',
        'idpUserId?': 'string',
        origin:
          "'import' | 'mail' | 'link' | 'teams' | 'github' | 'gitlab' | 'bitbucket' | 'saml' | 'dsync' | 'feedback'",
        'repoId?': 'string',
        'repoPath?': 'string',
        'ssoConnectedAt?': 'number',
        'ssoUserId?': 'string',
      }).describe('A map that describes the origin from where the user joined.'),
      teamName: type('string').describe('The name of the team.'),
      teamSlug: type('string').describe('The slug of the team.'),
    })['~standard'],
  },
})

export const deleteV1UserHandler = defineHandler({
  json: {
    '~standard': type({
      'reasons?': type(
        type({
          description: type('string').describe(
            'Description of the reason why the User account is being deleted.',
          ),
          slug: type('string').describe(
            'Idenitifier slug of the reason why the User account is being deleted.',
          ),
          '+': 'reject',
        }).describe('An object describing the reason why the User account is being deleted.'),
      )
        .array()
        .describe(
          'Optional array of objects that describe the reason why the User account is being deleted.',
        ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      email: type('string').describe('Email address of the User who has initiated deletion.'),
      id: type('string').describe('Unique identifier of the User who has initiated deletion.'),
      message: type('string').describe('User deletion progress status.'),
    })['~standard'],
  },
})

export const getV1WebhooksHandler = defineHandler({
  query: {
    '~standard': type({ 'projectId?': type('string').and(/^[a-zA-z0-9_]+$/), 'teamId?': 'string' })[
      '~standard'
    ],
  },
  response: {
    '~standard': type(
      type(
        type({
          createdAt: type('number').describe(
            'A number containing the date when the webhook was created in in milliseconds',
          ),
          events: type(
            type
              .enumerated(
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
              )
              .describe('The webhooks events'),
          )
            .array()
            .describe('The webhooks events'),
          id: type('string').describe('The webhook id'),
          ownerId: type('string').describe('The unique ID of the team the webhook belongs to'),
          'projectIds?': type('string[]').describe(
            'The ID of the projects the webhook is associated with',
          ),
          projectsMetadata: type(
            type(
              type({
                'framework?': type(
                  type.enumerated(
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
                  ),
                ).or('null'),
                id: 'string',
                'latestDeployment?': 'string',
                name: 'string',
              }),
            ).array(),
          ).or('null'),
          updatedAt: type('number').describe(
            'A number containing the date when the webhook was updated in in milliseconds',
          ),
          url: type('string').describe('A string with the URL of the webhook'),
        }),
      ).array(),
    ).or(
      type(
        type({
          createdAt: type('number').describe(
            'A number containing the date when the webhook was created in in milliseconds',
          ),
          events: type(
            type
              .enumerated(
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
              )
              .describe('The webhooks events'),
          )
            .array()
            .describe('The webhooks events'),
          id: type('string').describe('The webhook id'),
          ownerId: type('string').describe('The unique ID of the team the webhook belongs to'),
          'projectIds?': type('string[]').describe(
            'The ID of the projects the webhook is associated with',
          ),
          updatedAt: type('number').describe(
            'A number containing the date when the webhook was updated in in milliseconds',
          ),
          url: type('string').describe('A string with the URL of the webhook'),
        }),
      ).array(),
    )['~standard'],
  },
})

export const postV1WebhooksHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      events: type(
        type(
          type.enumerated(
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
          ),
        ).array(),
      ).and(type('unknown[] >= 1')),
      'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
        type('1 <= unknown[] <= 50'),
      ),
      url: type('string.url').and(/^https?:\/\//),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      createdAt: type('number').describe(
        'A number containing the date when the webhook was created in in milliseconds',
      ),
      events: type(
        type
          .enumerated(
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
          )
          .describe('The webhooks events'),
      )
        .array()
        .describe('The webhooks events'),
      id: type('string').describe('The webhook id'),
      ownerId: type('string').describe('The unique ID of the team the webhook belongs to'),
      'projectIds?': type('string[]').describe(
        'The ID of the projects the webhook is associated with',
      ),
      secret: type('string').describe('The webhook secret used to sign the payload'),
      updatedAt: type('number').describe(
        'A number containing the date when the webhook was updated in in milliseconds',
      ),
      url: type('string').describe('A string with the URL of the webhook'),
    })['~standard'],
  },
})

export const getV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      createdAt: type('number').describe(
        'A number containing the date when the webhook was created in in milliseconds',
      ),
      events: type(
        type
          .enumerated(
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
          )
          .describe('The webhooks events'),
      )
        .array()
        .describe('The webhooks events'),
      id: type('string').describe('The webhook id'),
      ownerId: type('string').describe('The unique ID of the team the webhook belongs to'),
      'projectIds?': type('string[]').describe(
        'The ID of the projects the webhook is associated with',
      ),
      updatedAt: type('number').describe(
        'A number containing the date when the webhook was updated in in milliseconds',
      ),
      url: type('string').describe('A string with the URL of the webhook'),
    })['~standard'],
  },
})

export const deleteV1WebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
})

export const postV10ProjectsIdOrNameEnvHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type({
        'gitBranch?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
          ),
        )
          .or('null')
          .describe('The git branch of the environment variable'),
        key: type('string').describe('The name of the environment variable'),
        target: type(
          type.enumerated(
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
            'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
          ),
        )
          .array()
          .describe('The target environment of the environment variable'),
        type: type("'system' | 'secret' | 'encrypted' | 'plain' | 'sensitive'").describe(
          'The type of environment variable',
        ),
        value: type('string').describe('The value of the environment variable'),
      }),
    ).or(
      type(
        type({
          'gitBranch?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
            ),
          )
            .or('null')
            .describe('The git branch of the environment variable'),
          key: type('string').describe('The name of the environment variable'),
          target: type(
            type.enumerated(
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ),
          )
            .array()
            .describe('The target environment of the environment variable'),
          type: type("'system' | 'secret' | 'encrypted' | 'plain' | 'sensitive'").describe(
            'The type of environment variable',
          ),
          value: type('string').describe('The value of the environment variable'),
        }),
      ).array(),
    )['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type({
            'configurationId?': 'string | null',
            'createdAt?': 'number',
            'createdBy?': 'string | null',
            'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
            'edgeConfigId?': 'string | null',
            'edgeConfigTokenId?': 'string | null',
            'gitBranch?': 'string',
            'id?': 'string',
            key: 'string',
            'target?': type(
              type(
                "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
              ).array(),
            ).or(
              "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
            ),
            type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
            'updatedAt?': 'number',
            'updatedBy?': 'string | null',
            value: 'string',
          }),
        ).array(),
      ).or(
        type({
          'configurationId?': 'string | null',
          'createdAt?': 'number',
          'createdBy?': 'string | null',
          'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
          'edgeConfigId?': 'string | null',
          'edgeConfigTokenId?': 'string | null',
          'gitBranch?': 'string',
          'id?': 'string',
          'key?': 'string',
          'system?': 'boolean',
          'target?': type(
            type(
              "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
            ).array(),
          ).or(
            "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
          ),
          'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
          'updatedAt?': 'number',
          'updatedBy?': 'string | null',
          'value?': 'string',
        }),
      ),
    ).or(
      type({
        created: type(
          type({
            'configurationId?': 'string | null',
            'createdAt?': 'number',
            'createdBy?': 'string | null',
            'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
            'edgeConfigId?': 'string | null',
            'edgeConfigTokenId?': 'string | null',
            'gitBranch?': 'string',
            'id?': 'string',
            'key?': 'string',
            'system?': 'boolean',
            'target?': type(
              type(
                "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
              ).array(),
            ).or(
              "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
            ),
            'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
            'updatedAt?': 'number',
            'updatedBy?': 'string | null',
            'value?': 'string',
          }),
        ).or(
          type(
            type({
              'configurationId?': 'string | null',
              'createdAt?': 'number',
              'createdBy?': 'string | null',
              'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
              'edgeConfigId?': 'string | null',
              'edgeConfigTokenId?': 'string | null',
              'gitBranch?': 'string',
              'id?': 'string',
              'key?': 'string',
              'system?': 'boolean',
              'target?': type(
                type(
                  "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                ).array(),
              ).or(
                "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
              ),
              'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
              'updatedAt?': 'number',
              'updatedBy?': 'string | null',
              'value?': 'string',
            }),
          ).array(),
        ),
        failed: type(
          type({
            error: type({
              'action?': 'string',
              code: 'string',
              'envVarId?': 'string',
              'envVarKey?': 'string',
              'gitBranch?': 'string',
              'key?': 'string',
              'link?': 'string',
              message: 'string',
              'project?': 'string',
              'target?': type(
                type(
                  "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                ).array(),
              ).or(
                "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
              ),
              'value?': type('string').or(
                type(
                  "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
                ).array(),
              ),
            }),
          }),
        ).array(),
      }),
    )['~standard'],
  },
})

export const getV11DeploymentsDeploymentIdBuildsHandler = defineHandler({
  param: {
    '~standard': type({
      deploymentId: type('string').describe('The deployment unique identifier'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      builds: type(
        type({
          'config?': type({
            'distDir?': 'string',
            'forceBuildIn?': 'string',
            'reuseWorkPathFrom?': 'string',
            'zeroConfig?': 'boolean',
          }).describe("An object that contains the Build's configuration"),
          'copiedFrom?': 'string',
          'createdAt?': type('number').describe('The time at which the Build was created'),
          'createdIn?': type('string').describe('The region where the Build was first created'),
          'deployedAt?': type('number').describe('The time at which the Build was deployed'),
          deploymentId: type('string').describe('The unique identifier of the deployment'),
          entrypoint: type('string').describe('The entrypoint of the deployment'),
          'fingerprint?': type('string | null').describe(
            'If the Build uses the `@vercel/static` Runtime, it contains a hashed string of all outputs',
          ),
          id: type('string').describe('The unique identifier of the Build'),
          output: type(
            type({
              digest: type('string').describe('The SHA1 of the file'),
              'edge?': type(
                type({
                  regions: type('string[] | null').describe(
                    'The regions where the edge function will be invoked. Only exists if the edge function as a regional edge function, see: https://vercel.com/docs/concepts/edge-network/regions#setting-edge-function-regions',
                  ),
                }),
              )
                .or('null')
                .describe('Exists if the output is an edge function.'),
              'lambda?': type(
                type({
                  deployedTo: 'string[]',
                  functionName: 'string',
                  'layers?': 'string[]',
                  'memorySize?': 'number',
                  'timeout?': 'number',
                }),
              )
                .or('null')
                .describe(
                  'If the output is a Serverless Function, an object containing the name, location and memory size of the function',
                ),
              mode: type('number').describe('The POSIX file permissions'),
              path: type('string').describe('The absolute path of the file or Serverless Function'),
              'size?': type('number').describe('The size of the file in bytes'),
              'type?': type("'lambda' | 'file' | 'edge'").describe('The type of the output'),
            }).describe(
              'A list of outputs for the Build that can be either Serverless Functions or static files',
            ),
          )
            .array()
            .describe(
              'A list of outputs for the Build that can be either Serverless Functions or static files',
            ),
          readyState: type(
            "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED' | 'UPLOADING' | 'DEPLOYING' | 'ARCHIVED'",
          ).describe(
            'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
          ),
          'readyStateAt?': type('number').describe(
            'The time at which the Build state was last modified',
          ),
          'scheduledAt?': type('number | null').describe(
            'The time at which the Build was scheduled to be built',
          ),
          'use?': type('string').describe('The Runtime the Build used to generate the output'),
        }).describe('An object representing a Build on Vercel'),
      ).array(),
    })['~standard'],
  },
})

export const patchV12DeploymentsIdCancelHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The unique identifier of the deployment.') })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      alias: type('string[]').describe(
        'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
      ),
      aliasAssigned: type('boolean').describe(
        'A boolean that will be true when the aliases from the alias property were assigned successfully',
      ),
      'aliasAssignedAt?': 'number | boolean | null',
      'aliasError?': type(type({ code: 'string', message: 'string' }))
        .or('null')
        .describe(
          'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
        ),
      'aliasFinal?': 'string | null',
      'aliasWarning?': type(
        type({ 'action?': 'string', code: 'string', 'link?': 'string', message: 'string' }),
      ).or('null'),
      'automaticAliases?': 'string[]',
      bootedAt: 'number',
      build: type({
        env: type('string[]').describe(
          'The keys of the environment variables that were assigned during the build phase.',
        ),
      }),
      'buildErrorAt?': 'number',
      buildingAt: 'number',
      'builds?': type(
        type({
          'config?': type({
            '[string]': type('string').describe("An object containing the deployment's metadata"),
          }).describe("An object containing the deployment's metadata"),
          'src?': 'string',
          use: 'string',
        }),
      ).array(),
      'canceledAt?': 'number',
      'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
      'checksState?': "'registered' | 'running' | 'completed'",
      createdAt: type('number').describe(
        'A number containing the date when the deployment was created in milliseconds',
      ),
      createdIn: type('string').describe('The region where the deployment was first created'),
      creator: type({
        uid: type('string').describe('The ID of the user that created the deployment'),
        'username?': type('string').describe(
          'The username of the user that created the deployment',
        ),
      }).describe('Information about the deployment creator'),
      env: type('string[]').describe(
        'The keys of the environment variables that were assigned during runtime',
      ),
      'errorCode?': 'string',
      'errorLink?': 'string',
      'errorMessage?': 'string | null',
      'errorStep?': 'string',
      'functions?': type(
        type({
          '[string]': type({
            'excludeFiles?': 'string',
            'includeFiles?': 'string',
            'maxDuration?': 'number',
            'memory?': 'number',
            'runtime?': 'string',
          }).describe('An object used to configure your Serverless Functions'),
        }),
      )
        .or('null')
        .describe('An object used to configure your Serverless Functions'),
      'gitRepo?': type(
        type(
          type(
            type({
              defaultBranch: 'string',
              name: 'string',
              namespace: 'string',
              ownerType: "'user' | 'team'",
              path: 'string',
              private: 'boolean',
              projectId: 'number',
              type: "'gitlab'",
              url: 'string',
            }),
          ).or(
            type({
              defaultBranch: 'string',
              name: 'string',
              org: 'string',
              ownerType: "'user' | 'team'",
              path: 'string',
              private: 'boolean',
              repo: 'string',
              repoId: 'number',
              repoOwnerId: 'string',
              type: "'github'",
            }),
          ),
        ).or(
          type({
            defaultBranch: 'string',
            name: 'string',
            owner: 'string',
            ownerType: "'user' | 'team'",
            path: 'string',
            private: 'boolean',
            repoUuid: 'string',
            slug: 'string',
            type: "'bitbucket'",
            workspaceUuid: 'string',
          }),
        ),
      ).or('null'),
      'gitSource?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type({
                        'prId?': 'number | null',
                        'ref?': 'string | null',
                        repoId: 'string | number',
                        'sha?': 'string',
                        type: "'github'",
                      }),
                    ).or(
                      type({
                        org: 'string',
                        'prId?': 'number | null',
                        'ref?': 'string | null',
                        repo: 'string',
                        'sha?': 'string',
                        type: "'github'",
                      }),
                    ),
                  ).or(
                    type({
                      'prId?': 'number | null',
                      projectId: 'string | number',
                      'ref?': 'string | null',
                      'sha?': 'string',
                      type: "'gitlab'",
                    }),
                  ),
                ).or(
                  type({
                    'prId?': 'number | null',
                    'ref?': 'string | null',
                    repoUuid: 'string',
                    'sha?': 'string',
                    type: "'bitbucket'",
                    'workspaceUuid?': 'string',
                  }),
                ),
              ).or(
                type({
                  owner: 'string',
                  'prId?': 'number | null',
                  'ref?': 'string | null',
                  'sha?': 'string',
                  slug: 'string',
                  type: "'bitbucket'",
                }),
              ),
            ).or(type({ gitUrl: 'string', ref: 'string', sha: 'string', type: "'custom'" })),
          ).or(
            type({
              'org?': 'string',
              ref: 'string',
              'repo?': 'string',
              repoId: 'number',
              sha: 'string',
              type: "'github'",
            }),
          ),
        ).or(type({ projectId: 'number', ref: 'string', sha: 'string', type: "'gitlab'" })),
      ).or(
        type({
          'owner?': 'string',
          ref: 'string',
          repoUuid: 'string',
          sha: 'string',
          'slug?': 'string',
          type: "'bitbucket'",
          workspaceUuid: 'string',
        }),
      ),
      id: type('string').describe('A string holding the unique ID of the deployment'),
      inspectorUrl: type('string | null').describe('Vercel URL to inspect the deployment.'),
      isInConcurrentBuildsQueue: type('boolean').describe(
        'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
      ),
      'lambdas?': type(
        type({
          'createdAt?': 'number',
          'entrypoint?': 'string | null',
          id: 'string',
          output: type(type({ functionName: 'string', path: 'string' })).array(),
          'readyState?': "'INITIALIZING' | 'BUILDING' | 'READY' | 'ERROR'",
          'readyStateAt?': 'number',
        }),
      ).array(),
      meta: type({
        '[string]': type('string').describe("An object containing the deployment's metadata"),
      }).describe("An object containing the deployment's metadata"),
      'monorepoManager?': type('string | null').describe(
        'An monorepo manager that was used for the deployment',
      ),
      name: type('string').describe(
        'The name of the project associated with the deployment at the time that the deployment was created',
      ),
      ownerId: type('string').describe(
        'The unique ID of the user or team the deployment belongs to',
      ),
      plan: type("'hobby' | 'enterprise' | 'pro' | 'oss'").describe(
        'The pricing plan the deployment was made under',
      ),
      'previewCommentsEnabled?': type('boolean').describe(
        'Whether or not preview comments are enabled for the deployment',
      ),
      projectId: type('string').describe('The ID of the project the deployment is associated with'),
      public: type('boolean').describe(
        'A boolean representing if the deployment is public or not. By default this is `false`',
      ),
      readyState: type(
        "'INITIALIZING' | 'BUILDING' | 'READY' | 'ERROR' | 'QUEUED' | 'CANCELED'",
      ).describe(
        'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
      ),
      regions: type('string[]').describe('The regions the deployment exists in'),
      routes: type(
        type(
          type(
            type(
              type({
                'caseSensitive?': 'boolean',
                'check?': 'boolean',
                'continue?': 'boolean',
                'dest?': 'string',
                'has?': type(
                  type(type({ type: "'host'", value: 'string' })).or(
                    type({
                      key: 'string',
                      type: "'header' | 'cookie' | 'query'",
                      'value?': 'string',
                    }),
                  ),
                ).array(),
                'headers?': type({ '[string]': 'string' }),
                'important?': 'boolean',
                'locale?': type({
                  'cookie?': 'string',
                  'redirect?': type({ '[string]': 'string' }).describe(
                    'Construct a type with a set of properties K of type T',
                  ),
                }),
                'methods?': 'string[]',
                'middleware?': type('number').describe(
                  'A middleware index in the `middleware` key under the build result',
                ),
                'middlewarePath?': type('string').describe(
                  'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                ),
                'middlewareRawSrc?': type('string[]').describe('The original middleware matchers.'),
                'missing?': type(
                  type(type({ type: "'host'", value: 'string' })).or(
                    type({
                      key: 'string',
                      type: "'header' | 'cookie' | 'query'",
                      'value?': 'string',
                    }),
                  ),
                ).array(),
                'override?': 'boolean',
                src: 'string',
                'status?': 'number',
              }).describe(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
            ).or(
              type({
                'dest?': 'string',
                handle: "'filesystem' | 'hit' | 'miss' | 'rewrite' | 'error' | 'resource'",
                'src?': 'string',
                'status?': 'number',
              }).describe(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
            ),
          ).or(
            type({ continue: 'boolean', middleware: '0', src: 'string' }).describe(
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            ),
          ),
        ).array(),
      )
        .or('null')
        .describe(
          'A list of routes objects used to rewrite paths to point towards other internal or external paths',
        ),
      'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
        'Where was the deployment created from',
      ),
      'target?': type("'staging' | 'production' | null").describe(
        'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
      ),
      'team?': type({
        id: type('string').describe('The ID of the team owner'),
        name: type('string').describe('The name of the team owner'),
        slug: type('string').describe('The slug of the team owner'),
      }).describe('The team that owns the deployment if any'),
      type: "'LAMBDAS'",
      url: type('string').describe('A string with the unique URL of the deployment'),
      'userAliases?': type('string[]').describe(
        'An array of domains that were provided by the user when creating the Deployment.',
      ),
      version: type('2').describe('The platform version that was used to create the deployment.'),
    })['~standard'],
  },
})

export const postV13DeploymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'forceNew?': type("'0' | '1'").describe(
        'Forces a new deployment even if there is a previous similar deployment',
      ),
      'skipAutoDetectionConfirmation?': type("'0' | '1'").describe(
        'Allows to skip framework detection so the API would not fail to ask for confirmation',
      ),
      'teamId?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      '$schema?': type('string').describe(
        'Ignored. Can be set to get completions, validations and documentation in some editors.',
      ),
      'alias?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 253 || ctx.mustBe('at most 253 characters'),
          ),
        ).array(),
      )
        .and(type('unknown[] <= 50'))
        .describe(
          'Aliases that will get assigned when the deployment is `READY` and the target is `production`. The client needs to make a `GET` request to its API to ensure the assignment',
        ),
      'build?': type({
        'env?': type({
          '[string]': type('string').narrow(
            (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
          ),
        }).describe(
          "An object containing the deployment's environment variable names and values to be passed to Builds. Secrets can be referenced by prefixing the value with `@`",
        ),
        '+': 'reject',
      }).describe(
        'An object containing another object with information to be passed to the Build Process',
      ),
      'buildCommand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The build command for this project. When `null` is used this value will be automatically detected',
        ),
      'builds?': type(
        type(
          type({
            'config?': type({}).describe(
              'Optionally, an object including arbitrary metadata to be passed to the Builder',
            ),
            'src?': type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe(
                'A glob expression or pathname. If more than one file is resolved, one build will be created per matched file. It can include `*` and `**`',
              ),
            use: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
              )
              .describe(
                'An npm module to be installed by the build process. It can include a semver compatible version (e.g.: `@org/proj@1`)',
              ),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('0 <= unknown[] <= 128'))
        .describe('A list of build descriptions whose src references valid source files.'),
      'cleanUrls?': type('boolean').describe(
        'When set to `true`, all HTML files and Serverless Functions will have their extension removed. When visiting a path that ends with the extension, a 308 response will redirect the client to the extensionless path.',
      ),
      'crons?': type(
        type(
          type({
            path: type('string')
              .and(/^\/.*/)
              .narrow(
                (data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'),
              ),
            schedule: type('string').narrow(
              (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
            ),
          }),
        ).array(),
      )
        .and(type('unknown[] <= 20'))
        .describe('An array of cron jobs that should be created for production Deployments.'),
      'deploymentId?': type('string').describe(
        'An deployment id for an existing deployment to redeploy',
      ),
      'devCommand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The dev command for this project. When `null` is used this value will be automatically detected',
        ),
      'env?': type({
        '[string]': type('string').narrow(
          (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
        ),
      }).describe(
        "An object containing the deployment's environment variable names and values. Secrets can be referenced by prefixing the value with `@`",
      ),
      'files?': type(
        type(
          type({
            data: type('string').describe(
              'The file content, it could be either a `base64` (useful for images, etc.) of the files or the plain content for source code',
            ),
            'encoding?': type("'base64' | 'utf-8'").describe(
              'The file content encoding, it could be either a base64 (useful for images, etc.) of the files or the plain text for source code.',
            ),
            file: type('string').describe('The file name including the whole path'),
            '+': 'reject',
          }).describe('Used in the case you want to inline a file inside the request'),
        ).or(
          type({
            file: type('string').describe('The file path relative to the project root'),
            'sha?': type('string').describe(
              'The file contents hashed with SHA1, used to check the integrity',
            ),
            'size?': type('number.integer').describe('The file size in bytes'),
            '+': 'reject',
          }).describe('Used in the case you want to reference a file that was already uploaded'),
        ),
      )
        .array()
        .describe('A list of objects with the files to be deployed'),
      'framework?': type(
        type.enumerated(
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
        ),
      )
        .or('null')
        .describe(
          'The framework that is being used for this project. When `null` is used no framework is selected',
        ),
      'functions?': type({
        '[string]': type({
          'excludeFiles?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              'A glob pattern to match files that should be excluded from your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
            ),
          'includeFiles?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe(
              'A glob pattern to match files that should be included in your Serverless Function. If you’re using a Community Runtime, the behavior might vary.',
            ),
          'maxDuration?': type('number >= 1 & number <= 900').describe(
            'An integer defining how long your Serverless Function should be allowed to run on every request in seconds (between 1 and the maximum limit of your plan).',
          ),
          'memory?': type('number >= 128 & number <= 3008').describe(
            'An integer defining the memory your Serverless Function should be provided with (between 128 and 3008).',
          ),
          'runtime?': type('string')
            .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
            .describe('The npm package name of a Runtime, including its version'),
          '+': 'reject',
        }),
      }).describe(
        'An object describing custom options for your Serverless Functions. Each key must be glob pattern that matches the paths of the Serverless Functions you would like to customize (like `api/*.js` or `api/test.js`).',
      ),
      'git?': type({
        'deploymentEnabled?': type('boolean')
          .or(type({ '[string]': 'boolean' }))
          .describe(
            'Specifies the branches that will not trigger an auto-deployment when committing to them. Any non specified branch is `true` by default.',
          ),
      }),
      'gitMetadata?': type({
        'commitAuthorName?': type('string').describe('The name of the author of the commit'),
        'commitMessage?': type('string').describe('The commit message'),
        'commitRef?': type('string').describe('The branch on which the commit was made'),
        'commitSha?': type('string').describe('The hash of the commit'),
        'dirty?': type('boolean').describe(
          'Whether or not there have been modifications to the working tree since the latest commit',
        ),
        remoteUrl: type('string').describe("The git repository's remote origin url"),
        '+': 'reject',
      }).describe('Populates initial git metadata for different git providers.'),
      'gitSource?': type(
        type(
          type(
            type(
              type({
                ref: 'string',
                repoId: 'number | string',
                'sha?': 'string',
                type: "'github'",
              }),
            ).or(
              type({
                org: 'string',
                ref: 'string',
                repo: 'string',
                'sha?': 'string',
                type: "'github'",
              }),
            ),
          ).or(
            type({
              projectId: 'number | string',
              ref: 'string',
              'sha?': 'string',
              type: "'gitlab'",
            }),
          ),
        ).or(
          type({
            ref: 'string',
            repoUuid: 'string',
            'sha?': 'string',
            type: "'bitbucket'",
            'workspaceUuid?': 'string',
          }),
        ),
      )
        .or(
          type({
            owner: 'string',
            ref: 'string',
            'sha?': 'string',
            slug: 'string',
            type: "'bitbucket'",
          }),
        )
        .describe(
          'Defines the Git Repository source to be deployed. This property can not be used in combination with `files`.',
        ),
      'headers?': type(
        type(
          type({
            'has?': type(
              type(
                type(
                  type({
                    type: type("'host'").describe('The type of request element to check'),
                    value: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    key: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe('The name of the element contained in the particular type'),
                    type: type("'header' | 'cookie' | 'query'").describe(
                      'The type of request element to check',
                    ),
                    'value?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ),
              ).array(),
            )
              .and(type('unknown[] <= 16'))
              .describe('An array of requirements that are needed to match'),
            headers: type(
              type(
                type({
                  key: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  value: type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                  '+': 'reject',
                }),
              ).array(),
            )
              .and(type('unknown[] <= 1024'))
              .describe('An array of key/value pairs representing each response header.'),
            'missing?': type(
              type(
                type(
                  type({
                    type: type("'host'").describe('The type of request element to check'),
                    value: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    key: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe('The name of the element contained in the particular type'),
                    type: type("'header' | 'cookie' | 'query'").describe(
                      'The type of request element to check',
                    ),
                    'value?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ),
              ).array(),
            )
              .and(type('unknown[] <= 16'))
              .describe('An array of requirements that are needed to match'),
            source: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('A pattern that matches each incoming pathname (excluding querystring)'),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('unknown[] <= 1024'))
        .describe('A list of header definitions.'),
      'ignoreCommand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      ).or('null'),
      'installCommand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The install command for this project. When `null` is used this value will be automatically detected',
        ),
      'meta?': type({
        '[string]': type('string').narrow(
          (data, ctx) => [...data].length <= 65536 || ctx.mustBe('at most 65536 characters'),
        ),
      }).describe(
        "An object containing the deployment's metadata. Multiple key-value pairs can be attached to a deployment",
      ),
      'monorepoManager?': type('string | null').describe(
        'The monorepo manager that is being used for this deployment. When `null` is used no monorepo manager is selected',
      ),
      name: type('string').describe('A string with the project name used in the deployment URL'),
      'outputDirectory?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The output directory of the project. When `null` is used this value will be automatically detected',
        ),
      'project?': type('string').describe(
        'The target project identifier in which the deployment will be created. When defined, this parameter overrides name',
      ),
      'projectSettings?': type({
        'buildCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The build command for this project. When `null` is used this value will be automatically detected',
          ),
        'commandForIgnoringBuildStep?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).or('null'),
        'devCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The dev command for this project. When `null` is used this value will be automatically detected',
          ),
        'framework?': type(
          type.enumerated(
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
          ),
        )
          .or('null')
          .describe(
            'The framework that is being used for this project. When `null` is used no framework is selected',
          ),
        'installCommand?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The install command for this project. When `null` is used this value will be automatically detected',
          ),
        'outputDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The output directory of the project. When `null` is used this value will be automatically detected',
          ),
        'rootDirectory?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        )
          .or('null')
          .describe(
            'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
          ),
        'serverlessFunctionRegion?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
          ),
        )
          .or('null')
          .describe('The region to deploy Serverless Functions in this project'),
        'skipGitConnectDuringLink?': type('boolean').describe(
          'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
        ),
        'sourceFilesOutsideRootDirectory?': type('boolean').describe(
          'Indicates if there are source files outside of the root directory, typically used for monorepos',
        ),
        '+': 'reject',
      }).describe(
        'Project settings that will be applied to the deployment. It is required for the first deployment of a project and will be saved for any following deployments',
      ),
      'public?': type('boolean').describe(
        "Whether a deployment's source and logs are available publicly",
      ),
      'redirects?': type(
        type(
          type({
            destination: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('A location destination defined as an absolute pathname or external URL.'),
            'has?': type(
              type(
                type(
                  type({
                    type: type("'host'").describe('The type of request element to check'),
                    value: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    key: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe('The name of the element contained in the particular type'),
                    type: type("'header' | 'cookie' | 'query'").describe(
                      'The type of request element to check',
                    ),
                    'value?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ),
              ).array(),
            )
              .and(type('unknown[] <= 16'))
              .describe('An array of requirements that are needed to match'),
            'missing?': type(
              type(
                type(
                  type({
                    type: type("'host'").describe('The type of request element to check'),
                    value: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    key: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe('The name of the element contained in the particular type'),
                    type: type("'header' | 'cookie' | 'query'").describe(
                      'The type of request element to check',
                    ),
                    'value?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ),
              ).array(),
            )
              .and(type('unknown[] <= 16'))
              .describe('An array of requirements that are needed to match'),
            'permanent?': type('boolean').describe(
              'A boolean to toggle between permanent and temporary redirect. When `true`, the status code is `308`. When `false` the status code is `307`.',
            ),
            source: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('A pattern that matches each incoming pathname (excluding querystring).'),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('unknown[] <= 1024'))
        .describe('A list of redirect definitions.'),
      'regions?': type(
        type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
          ),
        ).array(),
      )
        .and(type('1 <= unknown[] <= 1000'))
        .describe(
          "An array of the regions the deployment's Serverless Functions should be deployed to",
        ),
      'rewrites?': type(
        type(
          type({
            destination: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('An absolute pathname to an existing resource or an external URL.'),
            'has?': type(
              type(
                type(
                  type({
                    type: type("'host'").describe('The type of request element to check'),
                    value: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    key: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe('The name of the element contained in the particular type'),
                    type: type("'header' | 'cookie' | 'query'").describe(
                      'The type of request element to check',
                    ),
                    'value?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ),
              ).array(),
            )
              .and(type('unknown[] <= 16'))
              .describe('An array of requirements that are needed to match'),
            'missing?': type(
              type(
                type(
                  type({
                    type: type("'host'").describe('The type of request element to check'),
                    value: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ).or(
                  type({
                    key: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe('The name of the element contained in the particular type'),
                    type: type("'header' | 'cookie' | 'query'").describe(
                      'The type of request element to check',
                    ),
                    'value?': type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                      )
                      .describe(
                        'A regular expression used to match the value. Named groups can be used in the destination',
                      ),
                    '+': 'reject',
                  }),
                ),
              ).array(),
            )
              .and(type('unknown[] <= 16'))
              .describe('An array of requirements that are needed to match'),
            source: type('string')
              .narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              )
              .describe('A pattern that matches each incoming pathname (excluding querystring).'),
            '+': 'reject',
          }),
        ).array(),
      )
        .and(type('unknown[] <= 1024'))
        .describe('A list of rewrite definitions.'),
      'routes?': type(
        type(
          type(
            type({
              'caseSensitive?': 'boolean',
              'check?': 'boolean',
              'continue?': 'boolean',
              'dest?': type('string').narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              ),
              'has?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'headers?': type({
                '[string]': type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
              }),
              'important?': 'boolean',
              'locale?': type({
                'cookie?': type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
                'default?': type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
                'path?': type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
                'redirect?': type({
                  '[string]': type('string').narrow(
                    (data, ctx) =>
                      [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                  ),
                }),
                'value?': type('string').narrow(
                  (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                ),
                '+': 'reject',
              }).narrow((data) => Object.keys(data).length >= 1),
              'methods?': type(
                type(
                  type('string').narrow(
                    (data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters'),
                  ),
                ).array(),
              ).and(type('unknown[] <= 10')),
              'middleware?': 'number',
              'middlewarePath?': 'string',
              'middlewareRawSrc?': 'string[]',
              'missing?': type(
                type(
                  type(
                    type({
                      type: type("'host'").describe('The type of request element to check'),
                      value: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      key: type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe('The name of the element contained in the particular type'),
                      type: type("'header' | 'cookie' | 'query'").describe(
                        'The type of request element to check',
                      ),
                      'value?': type('string')
                        .narrow(
                          (data, ctx) =>
                            [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
                        )
                        .describe(
                          'A regular expression used to match the value. Named groups can be used in the destination',
                        ),
                      '+': 'reject',
                    }),
                  ),
                ).array(),
              )
                .and(type('unknown[] <= 16'))
                .describe('An array of requirements that are needed to match'),
              'override?': 'boolean',
              src: type('string').narrow(
                (data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'),
              ),
              'status?': 'number.integer >= 100 & number.integer <= 999',
              'user?': 'boolean',
              '+': 'reject',
            }),
          ).or(
            type({
              handle: "'error' | 'filesystem' | 'hit' | 'miss' | 'resource' | 'rewrite'",
              '+': 'reject',
            }),
          ),
        ).array(),
      )
        .and(type('unknown[] <= 1024'))
        .describe(
          'A list of routes objects used to rewrite paths to point towards other internal or external paths',
        ),
      'target?': type("'staging' | 'production'").describe(
        'Either not defined, `staging`, or `production`. If `staging`, a staging alias in the format `<project>.<team>.now.sh` will be assigned. If `production`, any aliases defined in `alias` will be assigned',
      ),
      'trailingSlash?': type('boolean').describe(
        'When `false`, visiting a path that ends with a forward slash will respond with a `308` status code and redirect to the path without the trailing slash.',
      ),
      'withLatestCommit?': type('boolean').describe(
        "When `true` and `deploymentId` is passed in, the sha from the previous deployment's `gitSource` is removed forcing the latest commit to be used.",
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      alias: type('string[]').describe(
        'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
      ),
      aliasAssigned: type('boolean').describe(
        'A boolean that will be true when the aliases from the alias property were assigned successfully',
      ),
      'aliasAssignedAt?': 'number | boolean | null',
      'aliasError?': type(type({ code: 'string', message: 'string' }))
        .or('null')
        .describe(
          'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
        ),
      'aliasFinal?': 'string | null',
      'aliasWarning?': type(
        type({ 'action?': 'string', code: 'string', 'link?': 'string', message: 'string' }),
      ).or('null'),
      'automaticAliases?': 'string[]',
      bootedAt: 'number',
      build: type({
        env: type('string[]').describe(
          'The keys of the environment variables that were assigned during the build phase.',
        ),
      }),
      'buildErrorAt?': 'number',
      buildingAt: 'number',
      'builds?': type(type({})).array(),
      'canceledAt?': 'number',
      'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
      'checksState?': "'registered' | 'running' | 'completed'",
      createdAt: type('number').describe(
        'A number containing the date when the deployment was created in milliseconds',
      ),
      createdIn: type('string').describe('The region where the deployment was first created'),
      creator: type({
        uid: type('string').describe('The ID of the user that created the deployment'),
        'username?': type('string').describe(
          'The username of the user that created the deployment',
        ),
      }).describe('Information about the deployment creator'),
      env: type('string[]').describe(
        'The keys of the environment variables that were assigned during runtime',
      ),
      'errorCode?': 'string',
      'errorLink?': 'string',
      'errorMessage?': 'string | null',
      'errorStep?': 'string',
      'functions?': type(
        type({
          '[string]': type({
            'excludeFiles?': 'string',
            'includeFiles?': 'string',
            'maxDuration?': 'number',
            'memory?': 'number',
            'runtime?': 'string',
          }).describe('An object used to configure your Serverless Functions'),
        }),
      )
        .or('null')
        .describe('An object used to configure your Serverless Functions'),
      'gitRepo?': type(
        type(
          type(
            type({
              defaultBranch: 'string',
              name: 'string',
              namespace: 'string',
              ownerType: "'team' | 'user'",
              path: 'string',
              private: 'boolean',
              projectId: 'number',
              type: "'gitlab'",
              url: 'string',
            }),
          ).or(
            type({
              defaultBranch: 'string',
              name: 'string',
              org: 'string',
              ownerType: "'team' | 'user'",
              path: 'string',
              private: 'boolean',
              repo: 'string',
              repoId: 'number',
              repoOwnerId: 'string',
              type: "'github'",
            }),
          ),
        ).or(
          type({
            defaultBranch: 'string',
            name: 'string',
            owner: 'string',
            ownerType: "'team' | 'user'",
            path: 'string',
            private: 'boolean',
            repoUuid: 'string',
            slug: 'string',
            type: "'bitbucket'",
            workspaceUuid: 'string',
          }),
        ),
      ).or('null'),
      'gitSource?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type({
                        'prId?': 'number | null',
                        'ref?': 'string | null',
                        repoId: 'string | number',
                        'sha?': 'string',
                        type: "'github'",
                      }),
                    ).or(
                      type({
                        org: 'string',
                        'prId?': 'number | null',
                        'ref?': 'string | null',
                        repo: 'string',
                        'sha?': 'string',
                        type: "'github'",
                      }),
                    ),
                  ).or(
                    type({
                      'prId?': 'number | null',
                      projectId: 'string | number',
                      'ref?': 'string | null',
                      'sha?': 'string',
                      type: "'gitlab'",
                    }),
                  ),
                ).or(
                  type({
                    'prId?': 'number | null',
                    'ref?': 'string | null',
                    repoUuid: 'string',
                    'sha?': 'string',
                    type: "'bitbucket'",
                    'workspaceUuid?': 'string',
                  }),
                ),
              ).or(
                type({
                  owner: 'string',
                  'prId?': 'number | null',
                  'ref?': 'string | null',
                  'sha?': 'string',
                  slug: 'string',
                  type: "'bitbucket'",
                }),
              ),
            ).or(type({ gitUrl: 'string', ref: 'string', sha: 'string', type: "'custom'" })),
          ).or(
            type({
              'org?': 'string',
              ref: 'string',
              'repo?': 'string',
              repoId: 'number',
              sha: 'string',
              type: "'github'",
            }),
          ),
        ).or(type({ projectId: 'number', ref: 'string', sha: 'string', type: "'gitlab'" })),
      ).or(
        type({
          'owner?': 'string',
          ref: 'string',
          repoUuid: 'string',
          sha: 'string',
          'slug?': 'string',
          type: "'bitbucket'",
          workspaceUuid: 'string',
        }),
      ),
      id: type('string').describe('A string holding the unique ID of the deployment'),
      inspectorUrl: type('string | null').describe('Vercel URL to inspect the deployment.'),
      isInConcurrentBuildsQueue: type('boolean').describe(
        'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
      ),
      'lambdas?': type(
        type({
          'createdAt?': 'number',
          'entrypoint?': 'string | null',
          id: 'string',
          output: type(type({ functionName: 'string', path: 'string' })).array(),
          'readyState?': "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY'",
          'readyStateAt?': 'number',
        }),
      ).array(),
      meta: type({
        '[string]': type('string').describe("An object containing the deployment's metadata"),
      }).describe("An object containing the deployment's metadata"),
      'monorepoManager?': type('string | null').describe(
        'An monorepo manager that was used for the deployment',
      ),
      name: type('string').describe(
        'The name of the project associated with the deployment at the time that the deployment was created',
      ),
      ownerId: type('string').describe(
        'The unique ID of the user or team the deployment belongs to',
      ),
      plan: type("'hobby' | 'enterprise' | 'pro' | 'oss'").describe(
        'The pricing plan the deployment was made under',
      ),
      'previewCommentsEnabled?': type('boolean').describe(
        'Whether or not preview comments are enabled for the deployment',
      ),
      projectId: type('string').describe('The ID of the project the deployment is associated with'),
      public: type('boolean').describe(
        'A boolean representing if the deployment is public or not. By default this is `false`',
      ),
      readyState: type(
        "'QUEUED' | 'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY' | 'CANCELED'",
      ).describe(
        'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
      ),
      regions: type('string[]').describe('The regions the deployment exists in'),
      routes: type(
        type(
          type(
            type(
              type({
                'caseSensitive?': 'boolean',
                'check?': 'boolean',
                'continue?': 'boolean',
                'dest?': 'string',
                'has?': type(
                  type(type({ type: "'host'", value: 'string' })).or(
                    type({
                      key: 'string',
                      type: "'header' | 'cookie' | 'query'",
                      'value?': 'string',
                    }),
                  ),
                ).array(),
                'headers?': type({ '[string]': 'string' }),
                'important?': 'boolean',
                'locale?': type({
                  'cookie?': 'string',
                  'redirect?': type({ '[string]': 'string' }).describe(
                    'Construct a type with a set of properties K of type T',
                  ),
                }),
                'methods?': 'string[]',
                'middleware?': type('number').describe(
                  'A middleware index in the `middleware` key under the build result',
                ),
                'middlewarePath?': type('string').describe(
                  'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                ),
                'middlewareRawSrc?': type('string[]').describe('The original middleware matchers.'),
                'missing?': type(
                  type(type({ type: "'host'", value: 'string' })).or(
                    type({
                      key: 'string',
                      type: "'header' | 'cookie' | 'query'",
                      'value?': 'string',
                    }),
                  ),
                ).array(),
                'override?': 'boolean',
                src: 'string',
                'status?': 'number',
              }).describe(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
            ).or(
              type({
                'dest?': 'string',
                handle: "'filesystem' | 'hit' | 'miss' | 'rewrite' | 'error' | 'resource'",
                'src?': 'string',
                'status?': 'number',
              }).describe(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
            ),
          ).or(
            type({ continue: 'boolean', middleware: '0', src: 'string' }).describe(
              'A list of routes objects used to rewrite paths to point towards other internal or external paths',
            ),
          ),
        ).array(),
      )
        .or('null')
        .describe(
          'A list of routes objects used to rewrite paths to point towards other internal or external paths',
        ),
      'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
        'Where was the deployment created from',
      ),
      'target?': type("'production' | 'staging' | null").describe(
        'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
      ),
      'team?': type({
        id: type('string').describe('The ID of the team owner'),
        name: type('string').describe('The name of the team owner'),
        slug: type('string').describe('The slug of the team owner'),
      }).describe('The team that owns the deployment if any'),
      type: "'LAMBDAS'",
      url: type('string').describe('A string with the unique URL of the deployment'),
      'userAliases?': type('string[]').describe(
        'An array of domains that were provided by the user when creating the Deployment.',
      ),
      version: type('2').describe('The platform version that was used to create the deployment.'),
    }).describe('The successfully created deployment')['~standard'],
  },
})

export const getV13DeploymentsIdOrUrlHandler = defineHandler({
  param: {
    '~standard': type({
      idOrUrl: type('string').describe('The unique identifier or hostname of the deployment.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'withGitRepoInfo?': type('string').describe('Whether to add in gitRepo information.'),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({
        alias: type('string[]').describe(
          'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
        ),
        aliasAssigned: type('boolean').describe(
          'A boolean that will be true when the aliases from the alias property were assigned successfully',
        ),
        'aliasAssignedAt?': 'number | boolean | null',
        'aliasError?': type(type({ code: 'string', message: 'string' }))
          .or('null')
          .describe(
            'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
          ),
        'aliasFinal?': 'string | null',
        'aliasWarning?': type(
          type({ 'action?': 'string', code: 'string', 'link?': 'string', message: 'string' }),
        ).or('null'),
        'automaticAliases?': 'string[]',
        bootedAt: 'number',
        build: type({
          env: type('string[]').describe(
            'The keys of the environment variables that were assigned during the build phase.',
          ),
        }),
        'buildErrorAt?': 'number',
        buildingAt: 'number',
        'builds?': type(type({})).array(),
        'canceledAt?': 'number',
        'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
        'checksState?': "'registered' | 'running' | 'completed'",
        createdAt: type('number').describe(
          'A number containing the date when the deployment was created in milliseconds',
        ),
        createdIn: type('string').describe('The region where the deployment was first created'),
        creator: type({
          uid: type('string').describe('The ID of the user that created the deployment'),
          'username?': type('string').describe(
            'The username of the user that created the deployment',
          ),
        }).describe('Information about the deployment creator'),
        env: type('string[]').describe(
          'The keys of the environment variables that were assigned during runtime',
        ),
        'errorCode?': 'string',
        'errorLink?': 'string',
        'errorMessage?': 'string | null',
        'errorStep?': 'string',
        'functions?': type(
          type({
            '[string]': type({
              'excludeFiles?': 'string',
              'includeFiles?': 'string',
              'maxDuration?': 'number',
              'memory?': 'number',
              'runtime?': 'string',
            }).describe('An object used to configure your Serverless Functions'),
          }),
        )
          .or('null')
          .describe('An object used to configure your Serverless Functions'),
        'gitRepo?': type(
          type(
            type(
              type({
                defaultBranch: 'string',
                name: 'string',
                namespace: 'string',
                ownerType: "'team' | 'user'",
                path: 'string',
                private: 'boolean',
                projectId: 'number',
                type: "'gitlab'",
                url: 'string',
              }),
            ).or(
              type({
                defaultBranch: 'string',
                name: 'string',
                org: 'string',
                ownerType: "'team' | 'user'",
                path: 'string',
                private: 'boolean',
                repo: 'string',
                repoId: 'number',
                repoOwnerId: 'string',
                type: "'github'",
              }),
            ),
          ).or(
            type({
              defaultBranch: 'string',
              name: 'string',
              owner: 'string',
              ownerType: "'team' | 'user'",
              path: 'string',
              private: 'boolean',
              repoUuid: 'string',
              slug: 'string',
              type: "'bitbucket'",
              workspaceUuid: 'string',
            }),
          ),
        ).or('null'),
        'gitSource?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          'prId?': 'number | null',
                          'ref?': 'string | null',
                          repoId: 'string | number',
                          'sha?': 'string',
                          type: "'github'",
                        }),
                      ).or(
                        type({
                          org: 'string',
                          'prId?': 'number | null',
                          'ref?': 'string | null',
                          repo: 'string',
                          'sha?': 'string',
                          type: "'github'",
                        }),
                      ),
                    ).or(
                      type({
                        'prId?': 'number | null',
                        projectId: 'string | number',
                        'ref?': 'string | null',
                        'sha?': 'string',
                        type: "'gitlab'",
                      }),
                    ),
                  ).or(
                    type({
                      'prId?': 'number | null',
                      'ref?': 'string | null',
                      repoUuid: 'string',
                      'sha?': 'string',
                      type: "'bitbucket'",
                      'workspaceUuid?': 'string',
                    }),
                  ),
                ).or(
                  type({
                    owner: 'string',
                    'prId?': 'number | null',
                    'ref?': 'string | null',
                    'sha?': 'string',
                    slug: 'string',
                    type: "'bitbucket'",
                  }),
                ),
              ).or(type({ gitUrl: 'string', ref: 'string', sha: 'string', type: "'custom'" })),
            ).or(
              type({
                'org?': 'string',
                ref: 'string',
                'repo?': 'string',
                repoId: 'number',
                sha: 'string',
                type: "'github'",
              }),
            ),
          ).or(type({ projectId: 'number', ref: 'string', sha: 'string', type: "'gitlab'" })),
        ).or(
          type({
            'owner?': 'string',
            ref: 'string',
            repoUuid: 'string',
            sha: 'string',
            'slug?': 'string',
            type: "'bitbucket'",
            workspaceUuid: 'string',
          }),
        ),
        id: type('string').describe('A string holding the unique ID of the deployment'),
        inspectorUrl: type('string | null').describe('Vercel URL to inspect the deployment.'),
        isInConcurrentBuildsQueue: type('boolean').describe(
          'Is the deployment currently queued waiting for a Concurrent Build Slot to be available',
        ),
        'lambdas?': type(
          type({
            'createdAt?': 'number',
            'entrypoint?': 'string | null',
            id: 'string',
            output: type(type({ functionName: 'string', path: 'string' })).array(),
            'readyState?': "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY'",
            'readyStateAt?': 'number',
          }),
        ).array(),
        meta: type({
          '[string]': type('string').describe("An object containing the deployment's metadata"),
        }).describe("An object containing the deployment's metadata"),
        'monorepoManager?': type('string | null').describe(
          'An monorepo manager that was used for the deployment',
        ),
        name: type('string').describe(
          'The name of the project associated with the deployment at the time that the deployment was created',
        ),
        ownerId: type('string').describe(
          'The unique ID of the user or team the deployment belongs to',
        ),
        plan: type("'hobby' | 'enterprise' | 'pro' | 'oss'").describe(
          'The pricing plan the deployment was made under',
        ),
        'previewCommentsEnabled?': type('boolean').describe(
          'Whether or not preview comments are enabled for the deployment',
        ),
        projectId: type('string').describe(
          'The ID of the project the deployment is associated with',
        ),
        public: type('boolean').describe(
          'A boolean representing if the deployment is public or not. By default this is `false`',
        ),
        readyState: type(
          "'QUEUED' | 'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY' | 'CANCELED'",
        ).describe(
          'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
        ),
        regions: type('string[]').describe('The regions the deployment exists in'),
        routes: type(
          type(
            type(
              type(
                type({
                  'caseSensitive?': 'boolean',
                  'check?': 'boolean',
                  'continue?': 'boolean',
                  'dest?': 'string',
                  'has?': type(
                    type(type({ type: "'host'", value: 'string' })).or(
                      type({
                        key: 'string',
                        type: "'header' | 'cookie' | 'query'",
                        'value?': 'string',
                      }),
                    ),
                  ).array(),
                  'headers?': type({ '[string]': 'string' }),
                  'important?': 'boolean',
                  'locale?': type({
                    'cookie?': 'string',
                    'redirect?': type({ '[string]': 'string' }).describe(
                      'Construct a type with a set of properties K of type T',
                    ),
                  }),
                  'methods?': 'string[]',
                  'middleware?': type('number').describe(
                    'A middleware index in the `middleware` key under the build result',
                  ),
                  'middlewarePath?': type('string').describe(
                    'A middleware key within the `output` key under the build result. Overrides a `middleware` definition.',
                  ),
                  'middlewareRawSrc?': type('string[]').describe(
                    'The original middleware matchers.',
                  ),
                  'missing?': type(
                    type(type({ type: "'host'", value: 'string' })).or(
                      type({
                        key: 'string',
                        type: "'header' | 'cookie' | 'query'",
                        'value?': 'string',
                      }),
                    ),
                  ).array(),
                  'override?': 'boolean',
                  src: 'string',
                  'status?': 'number',
                }).describe(
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                ),
              ).or(
                type({
                  'dest?': 'string',
                  handle: "'filesystem' | 'hit' | 'miss' | 'rewrite' | 'error' | 'resource'",
                  'src?': 'string',
                  'status?': 'number',
                }).describe(
                  'A list of routes objects used to rewrite paths to point towards other internal or external paths',
                ),
              ),
            ).or(
              type({ continue: 'boolean', middleware: '0', src: 'string' }).describe(
                'A list of routes objects used to rewrite paths to point towards other internal or external paths',
              ),
            ),
          ).array(),
        )
          .or('null')
          .describe(
            'A list of routes objects used to rewrite paths to point towards other internal or external paths',
          ),
        'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
          'Where was the deployment created from',
        ),
        'target?': type("'production' | 'staging' | null").describe(
          'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
        ),
        'team?': type({
          id: type('string').describe('The ID of the team owner'),
          name: type('string').describe('The name of the team owner'),
          slug: type('string').describe('The slug of the team owner'),
        }).describe('The team that owns the deployment if any'),
        type: "'LAMBDAS'",
        url: type('string').describe('A string with the unique URL of the deployment'),
        'userAliases?': type('string[]').describe(
          'An array of domains that were provided by the user when creating the Deployment.',
        ),
        version: type('2').describe('The platform version that was used to create the deployment.'),
      }).describe('The deployment including both public and private information'),
    ).or(
      type({
        alias: type('string[]').describe(
          'A list of all the aliases (default aliases, staging aliases and production aliases) that were assigned upon deployment creation',
        ),
        aliasAssigned: type('boolean').describe(
          'A boolean that will be true when the aliases from the alias property were assigned successfully',
        ),
        'aliasError?': type(type({ code: 'string', message: 'string' }))
          .or('null')
          .describe(
            'An object that will contain a `code` and a `message` when the aliasing fails, otherwise the value will be `null`',
          ),
        'aliasFinal?': 'string | null',
        'aliasWarning?': type(
          type({ 'action?': 'string', code: 'string', 'link?': 'string', message: 'string' }),
        ).or('null'),
        'automaticAliases?': 'string[]',
        bootedAt: 'number',
        'buildErrorAt?': 'number',
        buildingAt: 'number',
        'canceledAt?': 'number',
        'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
        'checksState?': "'registered' | 'running' | 'completed'",
        createdAt: type('number').describe(
          'A number containing the date when the deployment was created in milliseconds',
        ),
        creator: type({
          uid: type('string').describe('The ID of the user that created the deployment'),
          'username?': type('string').describe(
            'The username of the user that created the deployment',
          ),
        }).describe('Information about the deployment creator'),
        'errorCode?': 'string',
        'errorLink?': 'string',
        'errorMessage?': 'string | null',
        'errorStep?': 'string',
        'gitSource?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type({
                          'prId?': 'number | null',
                          'ref?': 'string | null',
                          repoId: 'string | number',
                          'sha?': 'string',
                          type: "'github'",
                        }),
                      ).or(
                        type({
                          org: 'string',
                          'prId?': 'number | null',
                          'ref?': 'string | null',
                          repo: 'string',
                          'sha?': 'string',
                          type: "'github'",
                        }),
                      ),
                    ).or(
                      type({
                        'prId?': 'number | null',
                        projectId: 'string | number',
                        'ref?': 'string | null',
                        'sha?': 'string',
                        type: "'gitlab'",
                      }),
                    ),
                  ).or(
                    type({
                      'prId?': 'number | null',
                      'ref?': 'string | null',
                      repoUuid: 'string',
                      'sha?': 'string',
                      type: "'bitbucket'",
                      'workspaceUuid?': 'string',
                    }),
                  ),
                ).or(
                  type({
                    owner: 'string',
                    'prId?': 'number | null',
                    'ref?': 'string | null',
                    'sha?': 'string',
                    slug: 'string',
                    type: "'bitbucket'",
                  }),
                ),
              ).or(type({ gitUrl: 'string', ref: 'string', sha: 'string', type: "'custom'" })),
            ).or(
              type({
                'org?': 'string',
                ref: 'string',
                'repo?': 'string',
                repoId: 'number',
                sha: 'string',
                type: "'github'",
              }),
            ),
          ).or(type({ projectId: 'number', ref: 'string', sha: 'string', type: "'gitlab'" })),
        ).or(
          type({
            'owner?': 'string',
            ref: 'string',
            repoUuid: 'string',
            sha: 'string',
            'slug?': 'string',
            type: "'bitbucket'",
            workspaceUuid: 'string',
          }),
        ),
        id: type('string').describe('A string holding the unique ID of the deployment'),
        'lambdas?': type(
          type({
            'createdAt?': 'number',
            'entrypoint?': 'string | null',
            id: 'string',
            output: type(type({ functionName: 'string', path: 'string' })).array(),
            'readyState?': "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY'",
            'readyStateAt?': 'number',
          }),
        ).array(),
        meta: type({
          '[string]': type('string').describe("An object containing the deployment's metadata"),
        }).describe("An object containing the deployment's metadata"),
        name: type('string').describe(
          'The name of the project associated with the deployment at the time that the deployment was created',
        ),
        'previewCommentsEnabled?': type('boolean').describe(
          'Whether or not preview comments are enabled for the deployment',
        ),
        public: type('boolean').describe(
          'A boolean representing if the deployment is public or not. By default this is `false`',
        ),
        readyState: type(
          "'QUEUED' | 'BUILDING' | 'ERROR' | 'INITIALIZING' | 'READY' | 'CANCELED'",
        ).describe(
          'The state of the deployment depending on the process of deploying, or if it is ready or in an error state',
        ),
        regions: type('string[]').describe('The regions the deployment exists in'),
        'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
          'Where was the deployment created from',
        ),
        'target?': type("'production' | 'staging' | null").describe(
          'If defined, either `staging` if a staging alias in the format `<project>.<team>.now.sh` was assigned upon creation, or `production` if the aliases from `alias` were assigned',
        ),
        'team?': type({
          id: type('string').describe('The ID of the team owner'),
          name: type('string').describe('The name of the team owner'),
          slug: type('string').describe('The slug of the team owner'),
        }).describe('The team that owns the deployment if any'),
        type: "'LAMBDAS'",
        url: type('string').describe('A string with the unique URL of the deployment'),
        'userAliases?': type('string[]').describe(
          'An array of domains that were provided by the user when creating the Deployment.',
        ),
        version: type('2').describe('The platform version that was used to create the deployment.'),
      }).describe('The deployment including only public information'),
    )['~standard'],
  },
})

export const deleteV13DeploymentsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The ID of the deployment to be deleted') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'url?': type('string').describe(
        'A Deployment or Alias URL. In case it is passed, the ID will be ignored',
      ),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      state: type("'DELETED'").describe('A constant with the final state of the deployment.'),
      uid: type('string').describe('The removed deployment ID.'),
    })['~standard'],
  },
})

export const deleteV2AliasesAliasIdHandler = defineHandler({
  param: {
    '~standard': type({ aliasId: type('string').describe('The ID or alias that will be removed') })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': type({ status: "'SUCCESS'" })['~standard'] },
})

export const getV2DeploymentsIdOrUrlEventsHandler = defineHandler({
  param: {
    '~standard': type({
      idOrUrl: type('string').describe('The unique identifier or hostname of the deployment.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'direction?': type("'backward' | 'forward'").describe(
        'Order of the returned events based on the timestamp.',
      ),
      'follow?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1')
        .describe('When enabled, this endpoint will return live events as they happen.'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of events to return. Provide `-1` to return all available logs.'),
      'name?': type('string').describe('Deployment build ID.'),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Timestamp for when build logs should be pulled from.'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Timestamp for when the build logs should be pulled up until.'),
      'statusCode?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            }),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('HTTP status code range to filter events by.'),
      'delimiter?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1'),
      'builds?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('0 | 1'),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type({
                    created: 'number',
                    payload: type({
                      date: 'number',
                      deploymentId: 'string',
                      id: 'string',
                      serial: 'string',
                      'text?': 'string',
                    }),
                    type: "'command'",
                  }),
                ).or(
                  type({
                    created: 'number',
                    payload: type({
                      date: 'number',
                      deploymentId: 'string',
                      id: 'string',
                      info: type({
                        'entrypoint?': 'string',
                        name: 'string',
                        'path?': 'string',
                        'step?': 'string',
                        type: 'string',
                      }),
                      serial: 'string',
                    }),
                    type: "'deployment-state'",
                  }),
                ),
              ).or(
                type({
                  created: 'number',
                  payload: type({
                    date: 'number',
                    deploymentId: 'string',
                    id: 'string',
                    info: type({
                      'entrypoint?': 'string',
                      name: 'string',
                      'path?': 'string',
                      'step?': 'string',
                      type: 'string',
                    }),
                    serial: 'string',
                  }),
                  type: "'delimiter'",
                }),
              ),
            ).or(
              type({
                created: 'number',
                payload: type({
                  created: 'number',
                  date: 'number',
                  deploymentId: 'string',
                  id: 'string',
                  serial: 'string',
                  'text?': 'string',
                }),
                type: "'exit'",
              }),
            ),
          ).or(
            type({
              created: 'number',
              payload: type({
                date: 'number',
                deploymentId: 'string',
                id: 'string',
                info: type({
                  'entrypoint?': 'string',
                  name: 'string',
                  'path?': 'string',
                  'step?': 'string',
                  type: 'string',
                }),
                'requestId?': 'string',
                serial: 'string',
                'text?': 'string',
              }),
              type: "'middleware'",
            }),
          ),
        ).or(
          type({
            created: 'number',
            payload: type({
              date: 'number',
              deploymentId: 'string',
              id: 'string',
              info: type({
                'entrypoint?': 'string',
                name: 'string',
                'path?': 'string',
                'step?': 'string',
                type: 'string',
              }),
              'requestId?': 'string',
              serial: 'string',
              'statusCode?': 'number',
              'text?': 'string',
            }),
            type: "'delimiter' | 'command' | 'stdout' | 'stderr' | 'exit' | 'deployment-state' | 'middleware' | 'middleware-invocation' | 'edge-function-invocation' | 'fatal'",
          }),
        ),
      ).array(),
    ).or(
      type(
        type(
          type(
            type(
              type(
                type(
                  type({
                    created: 'number',
                    payload: type({
                      date: 'number',
                      deploymentId: 'string',
                      id: 'string',
                      serial: 'string',
                      'text?': 'string',
                    }),
                    type: "'command'",
                  }),
                ).or(
                  type({
                    created: 'number',
                    payload: type({
                      date: 'number',
                      deploymentId: 'string',
                      id: 'string',
                      info: type({
                        'entrypoint?': 'string',
                        name: 'string',
                        'path?': 'string',
                        'step?': 'string',
                        type: 'string',
                      }),
                      serial: 'string',
                    }),
                    type: "'deployment-state'",
                  }),
                ),
              ).or(
                type({
                  created: 'number',
                  payload: type({
                    date: 'number',
                    deploymentId: 'string',
                    id: 'string',
                    info: type({
                      'entrypoint?': 'string',
                      name: 'string',
                      'path?': 'string',
                      'step?': 'string',
                      type: 'string',
                    }),
                    serial: 'string',
                  }),
                  type: "'delimiter'",
                }),
              ),
            ).or(
              type({
                created: 'number',
                payload: type({
                  created: 'number',
                  date: 'number',
                  deploymentId: 'string',
                  id: 'string',
                  serial: 'string',
                  'text?': 'string',
                }),
                type: "'exit'",
              }),
            ),
          ).or(
            type({
              created: 'number',
              payload: type({
                date: 'number',
                deploymentId: 'string',
                id: 'string',
                info: type({
                  'entrypoint?': 'string',
                  name: 'string',
                  'path?': 'string',
                  'step?': 'string',
                  type: 'string',
                }),
                'requestId?': 'string',
                serial: 'string',
                'text?': 'string',
              }),
              type: "'middleware'",
            }),
          ),
        ).or(
          type({
            created: 'number',
            payload: type({
              date: 'number',
              deploymentId: 'string',
              id: 'string',
              info: type({
                'entrypoint?': 'string',
                name: 'string',
                'path?': 'string',
                'step?': 'string',
                type: 'string',
              }),
              'requestId?': 'string',
              serial: 'string',
              'statusCode?': 'number',
              'text?': 'string',
            }),
            type: "'delimiter' | 'command' | 'stdout' | 'stderr' | 'exit' | 'deployment-state' | 'middleware' | 'middleware-invocation' | 'edge-function-invocation' | 'fatal'",
          }),
        ),
      ).or(
        type(
          type(
            type(
              type(
                type(
                  type(type({})).or(
                    type({
                      created: 'number',
                      payload: type({
                        date: 'number',
                        deploymentId: 'string',
                        id: 'string',
                        serial: 'string',
                        'text?': 'string',
                      }),
                      type: "'command'",
                    }),
                  ),
                ).or(
                  type({
                    created: 'number',
                    payload: type({
                      date: 'number',
                      deploymentId: 'string',
                      id: 'string',
                      info: type({
                        'entrypoint?': 'string',
                        name: 'string',
                        'path?': 'string',
                        'step?': 'string',
                        type: 'string',
                      }),
                      serial: 'string',
                    }),
                    type: "'deployment-state'",
                  }),
                ),
              ).or(
                type({
                  created: 'number',
                  payload: type({
                    date: 'number',
                    deploymentId: 'string',
                    id: 'string',
                    info: type({
                      'entrypoint?': 'string',
                      name: 'string',
                      'path?': 'string',
                      'step?': 'string',
                      type: 'string',
                    }),
                    serial: 'string',
                  }),
                  type: "'delimiter'",
                }),
              ),
            ).or(
              type({
                created: 'number',
                payload: type({
                  created: 'number',
                  date: 'number',
                  deploymentId: 'string',
                  id: 'string',
                  serial: 'string',
                  'text?': 'string',
                }),
                type: "'exit'",
              }),
            ),
          ).or(
            type({
              created: 'number',
              payload: type({
                date: 'number',
                deploymentId: 'string',
                id: 'string',
                info: type({
                  'entrypoint?': 'string',
                  name: 'string',
                  'path?': 'string',
                  'step?': 'string',
                  type: 'string',
                }),
                'requestId?': 'string',
                serial: 'string',
                'text?': 'string',
              }),
              type: "'middleware'",
            }),
          ),
        ).or(
          type({
            created: 'number',
            payload: type({
              date: 'number',
              deploymentId: 'string',
              id: 'string',
              info: type({
                'entrypoint?': 'string',
                name: 'string',
                'path?': 'string',
                'step?': 'string',
                type: 'string',
              }),
              'requestId?': 'string',
              serial: 'string',
              'statusCode?': 'number',
              'text?': 'string',
            }),
            type: "'delimiter' | 'command' | 'stdout' | 'stderr' | 'exit' | 'deployment-state' | 'middleware' | 'middleware-invocation' | 'edge-function-invocation' | 'fatal'",
          }),
        ),
      ),
    )['~standard'],
  },
})

export const getV2DeploymentsIdAliasesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe('The ID of the deployment the aliases should be listed for'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      aliases: type(
        type({
          alias: type('string').describe(
            'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
          ),
          created: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date when the alias was created'),
          'protectionBypass?': type({ '[string]': 'string' }).describe(
            'Construct a type with a set of properties K of type T',
          ),
          'redirect?': type('string | null').describe(
            'Target destination domain for redirect when the alias is a redirect',
          ),
          uid: type('string').describe('The unique identifier of the alias'),
        }).describe('A list of the aliases assigned to the deployment'),
      )
        .array()
        .describe('A list of the aliases assigned to the deployment'),
    })['~standard'],
  },
})

export const postV2DeploymentsIdAliasesHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe('The ID of the deployment the aliases should be listed for'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'alias?': type('string').describe(
        'The alias we want to assign to the deployment defined in the URL',
      ),
      'redirect?': type('string | null').describe(
        'The redirect property will take precedence over the deployment id from the URL and consists of a hostname (like test.com) to which the alias should redirect using status code 307',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      alias: type('string').describe('The assigned alias name'),
      created: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date when the alias was created'),
      'oldDeploymentId?': type('string | null').describe(
        'The unique identifier of the previously aliased deployment, only received when the alias was used before',
      ),
      uid: type('string').describe('The unique identifier of the alias'),
    })['~standard'],
  },
})

export const postV2DomainsDomainRecordsHandler = defineHandler({
  param: {
    '~standard': type({
      domain: type('string').describe('The domain used to create the DNS record.'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type({
                      name: type('string').describe(
                        'A subdomain name or an empty string for the root domain.',
                      ),
                      'ttl?': type('number >= 60 & number <= 2147483647').describe(
                        'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                      ),
                      type: type("'A'").describe('Must be of type `A`.'),
                      value: type('string.ip.v4').describe(
                        'The record value must be a valid IPv4 address.',
                      ),
                      '+': 'reject',
                    }),
                  ).or(
                    type({
                      name: type('string').describe(
                        'A subdomain name or an empty string for the root domain.',
                      ),
                      'ttl?': type('number >= 60 & number <= 2147483647').describe(
                        'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                      ),
                      type: type("'AAAA'").describe('Must be of type `AAAA`.'),
                      value: type('string.ip.v6').describe(
                        'An AAAA record pointing to an IPv6 address.',
                      ),
                      '+': 'reject',
                    }),
                  ),
                ).or(
                  type({
                    name: type('string').describe(
                      'A subdomain name or an empty string for the root domain.',
                    ),
                    'ttl?': type('number >= 60 & number <= 2147483647').describe(
                      'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                    ),
                    type: type("'ALIAS'").describe('Must be of type `ALIAS`.'),
                    value: type('string').describe(
                      'An ALIAS virtual record pointing to a hostname resolved to an A record on server side.',
                    ),
                    '+': 'reject',
                  }),
                ),
              ).or(
                type({
                  name: type('string').describe(
                    'A subdomain name or an empty string for the root domain.',
                  ),
                  'ttl?': type('number >= 60 & number <= 2147483647').describe(
                    'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                  ),
                  type: type("'CAA'").describe('Must be of type `CAA`.'),
                  value: type('string').describe(
                    'A CAA record to specify which Certificate Authorities (CAs) are allowed to issue certificates for the domain.',
                  ),
                  '+': 'reject',
                }),
              ),
            ).or(
              type({
                name: type('string').describe(
                  'A subdomain name or an empty string for the root domain.',
                ),
                'ttl?': type('number >= 60 & number <= 2147483647').describe(
                  'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
                ),
                type: type("'CNAME'").describe('Must be of type `CNAME`.'),
                'value?': type('string').describe('A CNAME record mapping to another domain name.'),
                '+': 'reject',
              }),
            ),
          ).or(
            type({
              mxPriority: 'number >= 0 & number <= 65535',
              name: type('string').describe(
                'A subdomain name or an empty string for the root domain.',
              ),
              'ttl?': type('number >= 60 & number <= 2147483647').describe(
                'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
              ),
              type: type("'MX'").describe('Must be of type `MX`.'),
              value: type('string').describe(
                'An MX record specifying the mail server responsible for accepting messages on behalf of the domain name.',
              ),
              '+': 'reject',
            }),
          ),
        ).or(
          type({
            name: type('string').describe(
              'A subdomain name or an empty string for the root domain.',
            ),
            srv: type({
              port: 'number >= 0 & number <= 65535 | null',
              priority: 'number >= 0 & number <= 65535 | null',
              'target?': 'string',
              weight: 'number >= 0 & number <= 65535 | null',
              '+': 'reject',
            }),
            'ttl?': type('number >= 60 & number <= 2147483647').describe(
              'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
            ),
            type: type("'SRV'").describe('Must be of type `SRV`.'),
            '+': 'reject',
          }),
        ),
      ).or(
        type({
          name: type('string').describe('A subdomain name or an empty string for the root domain.'),
          'ttl?': type('number >= 60 & number <= 2147483647').describe(
            'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
          ),
          type: type("'TXT'").describe('Must be of type `TXT`.'),
          value: type('string').describe('A TXT record containing arbitrary text.'),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        name: type('string').describe('A subdomain name.'),
        'ttl?': type('number >= 60 & number <= 2147483647').describe(
          'The TTL value. Must be a number between 60 and 2147483647. Default value is 60.',
        ),
        type: type("'NS'").describe('Must be of type `NS`.'),
        'value?': type('string').describe('An NS domain value.'),
        '+': 'reject',
      }),
    )['~standard'],
  },
  response: {
    '~standard': type(type({ uid: 'string', updated: 'number' })).or(
      type({ uid: type('string').describe('The id of the newly created DNS record') }),
    )['~standard'],
  },
})

export const deleteV2DomainsDomainRecordsRecordIdHandler = defineHandler({
  param: { '~standard': type({ domain: 'string', recordId: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postV2FilesHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'content-length?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('The file size in bytes'),
      'x-vercel-digest?': type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('The file SHA1 used to check the integrity'),
      'x-now-digest?': type('string')
        .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))
        .describe('The file SHA1 used to check the integrity'),
      'x-now-size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('The file size as an alternative to `Content-Length`'),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type({ urls: type('string[]').describe('Array of URLs where the file was updated') }),
    ).or(type({}))['~standard'],
  },
})

export const getV2IntegrationsLogDrainsHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type({
        'branch?': type('string').describe('The branch regexp of log drain'),
        'clientId?': type('string').describe(
          'The oauth2 client application id that created this log drain',
        ),
        'configurationId?': type('string').describe(
          'The client configuration this log drain was created with',
        ),
        createdAt: type('number').describe(
          'A timestamp that tells you when the log drain was created',
        ),
        'createdFrom?': type("'self-served' | 'integration'").describe(
          'Whether the log drain was created by an integration or by a user',
        ),
        'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe('The delivery log format'),
        'environment?': type("'production' | 'preview'").describe('The environment of log drain'),
        'headers?': type({ '[string]': 'string' }).describe(
          'Construct a type with a set of properties K of type T',
        ),
        id: type('string').describe(
          'The unique identifier of the log drain. Always prefixed with `ld_`',
        ),
        name: type('string').describe('The name of the log drain'),
        ownerId: type('string').describe(
          'The identifier of the team or user whose events will trigger the log drain',
        ),
        'projectId?': 'string | null',
        'projectIds?': type('string[]').describe(
          'The identifier of the projects this log drain is associated with',
        ),
        'sources?': type(
          type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
            'The sources from which logs are currently being delivered to this log drain.',
          ),
        )
          .array()
          .describe('The sources from which logs are currently being delivered to this log drain.'),
        type: type("'json' | 'ndjson' | 'syslog'").describe('The type of log format'),
        url: type('string').describe('The URL to call when logs are generated'),
      }),
    ).array()['~standard'],
  },
})

export const postV2IntegrationsLogDrainsHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'branch?': type('string').describe('The branch regexp of log drain'),
      'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe('The delivery log format'),
      'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
      'headers?': type({ '[string]': 'string' }).describe(
        'Headers to be sent together with the request',
      ),
      name: type('string')
        .and(/^[A-z0-9_ -]+$/)
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The name of the log drain'),
      'projectIds?': type(type(type('string').and(/^[a-zA-z0-9_]+$/)).array()).and(
        type('1 <= unknown[] <= 50'),
      ),
      'secret?': type('string')
        .and(/^[A-z0-9_ -]+$/)
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe(
          'A secret to sign log drain notification headers so a consumer can verify their authenticity',
        ),
      'sources?': type(type("'static' | 'lambda' | 'build' | 'edge' | 'external'").array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      url: type('string.url')
        .and(/^(https?|syslog\\+tls|syslog):\/\//)
        .describe(
          'The url where you will receive logs. The protocol must be `https://` or `http://` when type is `json` and `ndjson`, and `syslog+tls:` or `syslog:` when the type is `syslog`.',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'branch?': type('string').describe('The branch regexp of log drain'),
      'clientId?': type('string').describe(
        'The oauth2 client application id that created this log drain',
      ),
      'configurationId?': type('string').describe(
        'The client configuration this log drain was created with',
      ),
      createdAt: type('number').describe(
        'A timestamp that tells you when the log drain was created',
      ),
      'createdFrom?': type("'self-served' | 'integration'").describe(
        'Whether the log drain was created by an integration or by a user',
      ),
      'deliveryFormat?': type("'json' | 'ndjson' | 'syslog'").describe('The delivery log format'),
      'environment?': type("'preview' | 'production'").describe('The environment of log drain'),
      'headers?': type({ '[string]': 'string' }).describe(
        'Construct a type with a set of properties K of type T',
      ),
      id: type('string').describe(
        'The unique identifier of the log drain. Always prefixed with `ld_`',
      ),
      name: type('string').describe('The name of the log drain'),
      ownerId: type('string').describe(
        'The identifier of the team or user whose events will trigger the log drain',
      ),
      'projectId?': 'string | null',
      'projectIds?': type('string[]').describe(
        'The identifier of the projects this log drain is associated with',
      ),
      'sources?': type(
        type("'static' | 'lambda' | 'build' | 'edge' | 'external'").describe(
          'The sources from which logs are currently being delivered to this log drain.',
        ),
      )
        .array()
        .describe('The sources from which logs are currently being delivered to this log drain.'),
      type: type("'json' | 'ndjson' | 'syslog'").describe('The type of log format'),
      url: type('string').describe('The URL to call when logs are generated'),
    })['~standard'],
  },
})

export const deleteV2SecretsIdOrNameHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe(
        'The name or the unique identifier to which the secret belongs to.',
      ),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      created: type('number').describe('The date when the secret was created.'),
      name: type('string').describe('The name of the deleted secret.'),
      uid: type('string').describe('The unique identifier of the deleted secret.'),
    })['~standard'],
  },
})

export const postV2SecretsNameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'decryptable?': type('boolean').describe(
        'Whether the secret value can be decrypted after it has been created.',
      ),
      name: type('string').describe('The name of the secret (max 100 characters).'),
      'projectId?': type('string').describe('Associate a secret to a project.'),
      value: type('string').describe('The value of the new secret.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      created: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date when the secret was created.'),
      'createdAt?': type('number').describe('Timestamp for when the secret was created.'),
      'decryptable?': type('boolean').describe(
        'Indicates whether the secret value can be decrypted after it has been created.',
      ),
      name: type('string').describe('The name of the secret.'),
      'projectId?': type('string').describe(
        'The unique identifier of the project which the secret belongs to.',
      ),
      'teamId?': type('string | null').describe(
        'The unique identifier of the team the secret was created for.',
      ),
      uid: type('string').describe('The unique identifier of the secret.'),
      'userId?': type('string').describe(
        'The unique identifier of the user who created the secret.',
      ),
      value: type({ 'data?': 'number[]', 'type?': "'Buffer'" }),
    })['~standard'],
  },
})

export const patchV2SecretsNameHandler = defineHandler({
  param: {
    '~standard': type({ name: type('string').describe('The name of the secret.') })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      name: type('string').describe('The name of the new secret.'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      created: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('Enables basic storage and retrieval of dates and times.'),
      name: 'string',
      oldName: 'string',
      uid: 'string',
    })['~standard'],
  },
})

export const getV2TeamsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of Teams which may be returned.'),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Timestamp (in milliseconds) to only include Teams created since then.'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Timestamp (in milliseconds) to only include Teams created until then.'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      pagination: PaginationSchema,
      teams: type(type(TeamSchema).or(TeamLimitedSchema)).array(),
    }).describe('A paginated list of teams.')['~standard'],
  },
})

export const getV2TeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  query: { '~standard': type({ 'slug?': 'string' })['~standard'] },
  response: { '~standard': TeamSchema['~standard'] },
})

export const patchV2TeamsTeamIdHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  json: {
    '~standard': type({
      'avatar?': type('string').describe('The hash value of an uploaded image.'),
      'description?': type('string')
        .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
        .describe('A short text that describes the team.'),
      'emailDomain?': 'string | null',
      'enablePreviewFeedback?': type('string').describe(
        'Enable preview comments: one of on, off or default.',
      ),
      'migrateExistingEnvVariablesToSensitive?': type('boolean').describe(
        'Runs a task that migrates all existing environment variables to sensitive environment variables.',
      ),
      'name?': type('string')
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The name of the team.'),
      'previewDeploymentSuffix?': type(
        type(
          /^(?=.{1,253}\.?$)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[-0-9a-zA-Z]{0,61}[0-9a-zA-Z])?)*\.?$/,
        ),
      )
        .or('null')
        .describe('Suffix that will be used for all preview deployments.'),
      'regenerateInviteCode?': type('boolean').describe(
        'Create a new invite code and replace the current one.',
      ),
      'remoteCaching?': type({
        'enabled?': type('boolean').describe('Enable or disable remote caching for the team.'),
        '+': 'reject',
      }).describe('Whether or not remote caching is enabled for the team'),
      'saml?': type({
        'enforced?': type('boolean').describe(
          'Require that members of the team use SAML Single Sign-On.',
        ),
        'roles?': type({ '[string]': "'OWNER' | 'MEMBER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'" }),
        '+': 'reject',
      }),
      'sensitiveEnvironmentVariablePolicy?': type('string').describe(
        'Sensitive environment variable policy: one of on, off or default.',
      ),
      'slug?': type('string').describe('A new slug for the team.'),
      '+': 'reject',
    })['~standard'],
  },
  response: { '~standard': TeamSchema['~standard'] },
})

export const getV2TeamsTeamIdMembersHandler = defineHandler({
  param: { '~standard': type({ teamId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Limit how many teams should be returned'),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Timestamp in milliseconds to only include members added since then.'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Timestamp in milliseconds to only include members added until then.'),
      'search?': type('string').describe('Search team members by their name, username, and email.'),
      'role?': type("'OWNER' | 'MEMBER' | 'DEVELOPER' | 'VIEWER'").describe(
        'Only return members with the specified team role.',
      ),
      'excludeProject?': type('string').describe(
        'Exclude members who belong to the specified project.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'emailInviteCodes?': type(
        type({
          'createdAt?': 'number',
          'email?': 'string',
          id: 'string',
          isDSyncUser: 'boolean',
          role: "'MEMBER' | 'OWNER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'",
        }),
      ).array(),
      members: type(
        type({
          'accessRequestedAt?': type('number').describe(
            'Timestamp in milliseconds for when this team member was accepted by an owner.',
          ),
          'avatar?': type('string').describe('ID of the file for the Avatar of this member.'),
          'bitbucket?': type({
            'accountId?': 'string',
            'email?': 'string',
            'login?': 'string',
            'userId?': 'number',
          }).describe('Information about the Bitbucket account of this user.'),
          confirmed: type('boolean').describe(
            'Boolean that indicates if this member was confirmed by an owner.',
          ),
          createdAt: type('number').describe(
            'Timestamp in milliseconds when this member was added.',
          ),
          email: type('string').describe('The email of this member.'),
          'github?': type({
            'accountId?': 'string',
            'email?': 'string',
            'login?': 'string',
            'userId?': 'number',
          }).describe('Information about the GitHub account for this user.'),
          'gitlab?': type({
            'accountId?': 'string',
            'email?': 'string',
            'login?': 'string',
            'userId?': 'number',
          }).describe('Information about the GitLab account of this user.'),
          'joinedFrom?': type({
            'commitId?': 'string',
            'dsyncConnectedAt?': 'number',
            'dsyncUserId?': 'string',
            'gitUserId?': 'string | number',
            'gitUserLogin?': 'string',
            'idpUserId?': 'string',
            origin:
              "'import' | 'gitlab' | 'bitbucket' | 'github' | 'mail' | 'link' | 'teams' | 'saml' | 'dsync' | 'feedback'",
            'repoId?': 'string',
            'repoPath?': 'string',
            'ssoConnectedAt?': 'number',
            'ssoUserId?': 'string',
          }).describe(
            'Map with information about the members origin if they joined by requesting access.',
          ),
          'name?': type('string').describe('The name of this user.'),
          role: type("'MEMBER' | 'OWNER' | 'VIEWER' | 'DEVELOPER' | 'BILLING'").describe(
            'Role of this user in the team.',
          ),
          uid: type('string').describe('The ID of this user.'),
          username: type('string').describe('The unique username of this user.'),
        }),
      ).array(),
      pagination: type({
        count: type('number').describe('Amount of items in the current page.'),
        hasNext: 'boolean',
        next: type('number | null').describe(
          'Timestamp that must be used to request the next page.',
        ),
        prev: type('number | null').describe(
          'Timestamp that must be used to request the previous page.',
        ),
      }),
    }).describe('Paginated list of members for the team.')['~standard'],
  },
})

export const getV2UserHandler = defineHandler({
  response: {
    '~standard': type({ user: type(AuthUserSchema).or(AuthUserLimitedSchema) }).describe(
      'Successful response.',
    )['~standard'],
  },
})

export const getV3EventsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of items which may be returned.'),
      'since?': type('string').describe('Timestamp to only include items created since then.'),
      'until?': type('string').describe('Timestamp to only include items created until then.'),
      'types?': type('string').describe(
        'Comma-delimited list of event \\"types\\" to filter the results by.',
      ),
      'userId?': type('string').describe(
        'When retrieving events for a Team, the `userId` parameter may be specified to filter events generated by a specific member of the Team.',
      ),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      events: type(UserEventSchema).array().describe('Array of events generated by the User.'),
    }).describe('Successful response.')['~standard'],
  },
})

export const getV3SecretsHandler = defineHandler({
  query: {
    '~standard': type({
      'id?': type('string').describe('Filter out secrets based on comma separated secret ids.'),
      'projectId?': type('string').describe('Filter out secrets that belong to a project.'),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      pagination: PaginationSchema,
      secrets: type(
        type({
          created: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date when the secret was created.'),
          'createdAt?': type('number').describe('Timestamp for when the secret was created.'),
          'decryptable?': type('boolean').describe(
            'Indicates whether the secret value can be decrypted after it has been created.',
          ),
          name: type('string').describe('The name of the secret.'),
          'projectId?': type('string').describe(
            'The unique identifier of the project which the secret belongs to.',
          ),
          'teamId?': type('string | null').describe(
            'The unique identifier of the team the secret was created for.',
          ),
          uid: type('string').describe('The unique identifier of the secret.'),
          'userId?': type('string').describe(
            'The unique identifier of the user who created the secret.',
          ),
          'value?': type('string').describe('The value of the secret.'),
        }).describe('Data representing a secret.'),
      ).array(),
    })['~standard'],
  },
})

export const getV3SecretsIdOrNameHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe(
        'The name or the unique identifier to which the secret belongs to.',
      ),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'decrypt?': type("'true' | 'false'").describe(
        'Whether to try to decrypt the value of the secret. Only works if `decryptable` has been set to `true` when the secret was created.',
      ),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      created: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date when the secret was created.'),
      'createdAt?': type('number').describe('Timestamp for when the secret was created.'),
      'decryptable?': type('boolean').describe(
        'Indicates whether the secret value can be decrypted after it has been created.',
      ),
      name: type('string').describe('The name of the secret.'),
      'projectId?': type('string').describe(
        'The unique identifier of the project which the secret belongs to.',
      ),
      'teamId?': type('string | null').describe(
        'The unique identifier of the team the secret was created for.',
      ),
      uid: type('string').describe('The unique identifier of the secret.'),
      'userId?': type('string').describe(
        'The unique identifier of the user who created the secret.',
      ),
      'value?': type('string').describe('The value of the secret.'),
    }).describe('Data representing a secret.')['~standard'],
  },
})

export const postV3UserTokensHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type(type({ 'expiresAt?': 'number', name: 'string', '+': 'reject' })).or(
      type({
        'clientId?': 'string',
        'expiresAt?': 'number',
        'installationId?': 'string',
        name: 'string',
        type: "'oauth2-token'",
        '+': 'reject',
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      bearerToken: type('string').describe(
        "The authentication token's actual value. This token is only provided in this response, and can never be retrieved again in the future. Be sure to save it somewhere safe!",
      ),
      token: AuthTokenSchema,
    }).describe('Successful response.')['~standard'],
  },
})

export const deleteV3UserTokensTokenIdHandler = defineHandler({
  param: {
    '~standard': type({
      tokenId: type('string').describe(
        'The identifier of the token to invalidate. The special value \\"current\\" may be supplied, which invalidates the token that the HTTP request was authenticated with.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      tokenId: type('string').describe('The unique identifier of the token that was deleted.'),
    }).describe('Authentication token successfully deleted.')['~standard'],
  },
})

export const getV4AliasesHandler = defineHandler({
  query: {
    '~standard': type({
      'domain?': type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('unknown')
              .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
              .to('unknown[]'),
            type('string'),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('Get only aliases of the given domain name'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get only aliases created after the provided timestamp'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of aliases to list from a request'),
      'projectId?': type('string').describe('Filter aliases from the given `projectId`'),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get aliases created after this JavaScript timestamp'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get aliases created before this JavaScript timestamp'),
      'rollbackDeploymentId?': type('string').describe(
        'Get aliases that would be rolled back for the given deployment',
      ),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      aliases: type(
        type({
          alias: type('string').describe(
            'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
          ),
          created: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe('The date when the alias was created'),
          'createdAt?': type('number').describe(
            'The date when the alias was created in milliseconds since the UNIX epoch',
          ),
          'creator?': type({
            email: type('string').describe('Email of the user who created the alias'),
            uid: type('string').describe('ID of the user who created the alias'),
            username: type('string').describe('Username of the user who created the alias'),
          }).describe('Information of the user who created the alias'),
          'deletedAt?': type('number').describe(
            'The date when the alias was deleted in milliseconds since the UNIX epoch',
          ),
          'deployment?': type({
            id: type('string').describe('The deployment unique identifier'),
            'meta?': type('string').describe('The deployment metadata'),
            url: type('string').describe('The deployment unique URL'),
          }).describe('A map with the deployment ID, URL and metadata'),
          deploymentId: type('string | null').describe('The deployment ID'),
          projectId: type('string | null').describe('The unique identifier of the project'),
          'protectionBypass?': type({ '[string]': 'string' }).describe(
            'Construct a type with a set of properties K of type T',
          ),
          'redirect?': type('string | null').describe(
            'Target destination domain for redirect when the alias is a redirect',
          ),
          'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
            'Status code to be used on redirect',
          ),
          uid: type('string').describe('The unique identifier of the alias'),
          'updatedAt?': type('number').describe(
            'The date when the alias was updated in milliseconds since the UNIX epoch',
          ),
        }),
      ).array(),
      pagination: PaginationSchema,
    })['~standard'],
  },
})

export const getV4AliasesIdOrAliasHandler = defineHandler({
  param: {
    '~standard': type({
      idOrAlias: type('string').describe('The alias or alias ID to be retrieved'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get the alias only if it was created after the provided timestamp'),
      'projectId?': type('string').describe(
        'Get the alias only if it is assigned to the provided project ID',
      ),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get the alias only if it was created after this JavaScript timestamp'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get the alias only if it was created before this JavaScript timestamp'),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      alias: type('string').describe(
        'The alias name, it could be a `.vercel.app` subdomain or a custom domain',
      ),
      created: type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe('The date when the alias was created'),
      'createdAt?': type('number').describe(
        'The date when the alias was created in milliseconds since the UNIX epoch',
      ),
      'creator?': type({
        email: type('string').describe('Email of the user who created the alias'),
        uid: type('string').describe('ID of the user who created the alias'),
        username: type('string').describe('Username of the user who created the alias'),
      }).describe('Information of the user who created the alias'),
      'deletedAt?': type('number').describe(
        'The date when the alias was deleted in milliseconds since the UNIX epoch',
      ),
      'deployment?': type({
        id: type('string').describe('The deployment unique identifier'),
        'meta?': type('string').describe('The deployment metadata'),
        url: type('string').describe('The deployment unique URL'),
      }).describe('A map with the deployment ID, URL and metadata'),
      deploymentId: type('string | null').describe('The deployment ID'),
      projectId: type('string | null').describe('The unique identifier of the project'),
      'protectionBypass?': type({ '[string]': 'string' }).describe(
        'Construct a type with a set of properties K of type T',
      ),
      'redirect?': type('string | null').describe(
        'Target destination domain for redirect when the alias is a redirect',
      ),
      'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
        'Status code to be used on redirect',
      ),
      uid: type('string').describe('The unique identifier of the alias'),
      'updatedAt?': type('number').describe(
        'The date when the alias was updated in milliseconds since the UNIX epoch',
      ),
    })['~standard'],
  },
})

export const postV4DomainsHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type(
      type(
        type({
          method: type('string').describe('The domain operation to perform.'),
          name: type('string').describe('The domain name you want to add.'),
          'token?': type('string').describe('The move-in token from Move Requested email.'),
          '+': 'reject',
        }),
      ).or(
        type({
          'authCode?': type('string').describe('The authorization code assigned to the domain.'),
          'expectedPrice?': type('number').describe(
            'The price you expect to be charged for the required 1 year renewal.',
          ),
          method: type('string').describe('The domain operation to perform.'),
          name: type('string').describe('The domain name you want to add.'),
          '+': 'reject',
        }),
      ),
    ).or(
      type({
        'cdnEnabled?': type('boolean').describe(
          'Whether the domain has the Vercel Edge Network enabled or not.',
        ),
        'method?': type('string').describe('The domain operation to perform.'),
        name: type('string').describe('The domain name you want to add.'),
        '+': 'reject',
      }),
    )['~standard'],
  },
  response: {
    '~standard': type({
      domain: type({
        boughtAt: type('number | null').describe(
          'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
        ),
        createdAt: type('number').describe(
          'Timestamp in milliseconds when the domain was created in the registry.',
        ),
        creator: type({
          'customerId?': 'string | null',
          email: 'string',
          id: 'string',
          'isDomainReseller?': 'boolean',
          username: 'string',
        }).describe(
          "An object containing information of the domain creator, including the user's id, username, and email.",
        ),
        'customNameservers?': type('string[]').describe(
          'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
        ),
        expiresAt: type('number | null').describe(
          'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
        ),
        id: type('string').describe('The unique identifier of the domain.'),
        intendedNameservers: type('string[]').describe(
          'A list of the intended nameservers for the domain to point to Vercel DNS.',
        ),
        name: type('string').describe('The domain name.'),
        nameservers: type('string[]').describe('A list of the current nameservers of the domain.'),
        'orderedAt?': type('number').describe(
          'Timestamp in milliseconds at which the domain was ordered.',
        ),
        'renew?': type('boolean').describe(
          'Indicates whether the domain is set to automatically renew.',
        ),
        serviceType: type("'zeit.world' | 'external' | 'na'").describe(
          'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
        ),
        'transferStartedAt?': type('number').describe(
          'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
        ),
        'transferredAt?': type('number | null').describe(
          'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
        ),
        verified: type('boolean').describe('If the domain has the ownership verified.'),
      }),
    })['~standard'],
  },
})

export const postV4DomainsBuyHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'expectedPrice?': type('number').describe(
        'The price you expect to be charged for the purchase.',
      ),
      name: type('string').describe('The domain name to purchase.'),
      'renew?': type('boolean').describe(
        'Indicates whether the domain should be automatically renewed.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      domain: type({
        created: 'number',
        ns: 'string[]',
        pending: 'boolean',
        uid: 'string',
        verified: 'boolean',
      }),
    })['~standard'],
  },
})

export const getV4DomainsPriceHandler = defineHandler({
  query: {
    '~standard': type({
      name: type('string').describe(
        'The name of the domain for which the price needs to be checked.',
      ),
      'type?': type("'new' | 'renewal'").describe(
        'In which status of the domain the price needs to be checked.',
      ),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      period: type('number').describe(
        'The number of years the domain could be held before paying again.',
      ),
      price: type('number').describe('The domain price in USD.'),
    }).describe('Successful response which returns the price of the domain and the period.')[
      '~standard'
    ],
  },
})

export const getV4DomainsStatusHandler = defineHandler({
  query: {
    '~standard': type({
      name: type('string').describe(
        'The name of the domain for which we would like to check the status.',
      ),
      'teamId?': 'string',
    })['~standard'],
  },
  response: { '~standard': type({ available: 'boolean' })['~standard'] },
})

export const getV4DomainsDomainRecordsHandler = defineHandler({
  param: { '~standard': type({ domain: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').describe('Maximum number of records to list from a request.'),
      'since?': type('string').describe('Get records created after this JavaScript timestamp.'),
      'until?': type('string').describe('Get records created before this JavaScript timestamp.'),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type('string').or(
        type({
          records: type(
            type({
              created: 'number | null',
              createdAt: 'number | null',
              creator: 'string',
              id: 'string',
              'mxPriority?': 'number',
              name: 'string',
              'priority?': 'number',
              slug: 'string',
              type: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
              updated: 'number | null',
              updatedAt: 'number | null',
              value: 'string',
            }),
          ).array(),
        }),
      ),
    ).or(
      type({
        pagination: PaginationSchema,
        records: type(
          type({
            created: 'number | null',
            createdAt: 'number | null',
            creator: 'string',
            id: 'string',
            'mxPriority?': 'number',
            name: 'string',
            'priority?': 'number',
            slug: 'string',
            type: "'A' | 'AAAA' | 'ALIAS' | 'CAA' | 'CNAME' | 'MX' | 'SRV' | 'TXT' | 'NS'",
            updated: 'number | null',
            updatedAt: 'number | null',
            value: 'string',
          }),
        ).array(),
      }).describe('Successful response retrieving a list of paginated DNS records.'),
    )['~standard'],
  },
})

export const getV5DomainsHandler = defineHandler({
  query: {
    '~standard': type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of domains to list from a request.'),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get domains created after this JavaScript timestamp.'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get domains created before this JavaScript timestamp.'),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      domains: type(
        type({
          boughtAt: type('number | null').describe(
            'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
          ),
          createdAt: type('number').describe(
            'Timestamp in milliseconds when the domain was created in the registry.',
          ),
          creator: type({
            'customerId?': 'string | null',
            email: 'string',
            id: 'string',
            'isDomainReseller?': 'boolean',
            username: 'string',
          }).describe(
            "An object containing information of the domain creator, including the user's id, username, and email.",
          ),
          'customNameservers?': type('string[]').describe(
            'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
          ),
          expiresAt: type('number | null').describe(
            'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
          ),
          id: type('string').describe('The unique identifier of the domain.'),
          intendedNameservers: type('string[]').describe(
            'A list of the intended nameservers for the domain to point to Vercel DNS.',
          ),
          name: type('string').describe('The domain name.'),
          nameservers: type('string[]').describe(
            'A list of the current nameservers of the domain.',
          ),
          'orderedAt?': type('number').describe(
            'Timestamp in milliseconds at which the domain was ordered.',
          ),
          'renew?': type('boolean').describe(
            'Indicates whether the domain is set to automatically renew.',
          ),
          serviceType: type("'zeit.world' | 'external' | 'na'").describe(
            'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
          ),
          'transferStartedAt?': type('number').describe(
            'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
          ),
          'transferredAt?': type('number | null').describe(
            'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
          ),
          verified: type('boolean').describe('If the domain has the ownership verified.'),
        }),
      ).array(),
      pagination: PaginationSchema,
    })['~standard'],
  },
})

export const getV5DomainsDomainHandler = defineHandler({
  param: {
    '~standard': type({ domain: type('string').describe('The name of the domain.') })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      domain: type({
        boughtAt: type('number | null').describe(
          'If it was purchased through Vercel, the timestamp in milliseconds when it was purchased.',
        ),
        createdAt: type('number').describe(
          'Timestamp in milliseconds when the domain was created in the registry.',
        ),
        creator: type({
          'customerId?': 'string | null',
          email: 'string',
          id: 'string',
          'isDomainReseller?': 'boolean',
          username: 'string',
        }).describe(
          "An object containing information of the domain creator, including the user's id, username, and email.",
        ),
        'customNameservers?': type('string[]').describe(
          'A list of custom nameservers for the domain to point to. Only applies to domains purchased with Vercel.',
        ),
        expiresAt: type('number | null').describe(
          'Timestamp in milliseconds at which the domain is set to expire. `null` if not bought with Vercel.',
        ),
        id: type('string').describe('The unique identifier of the domain.'),
        intendedNameservers: type('string[]').describe(
          'A list of the intended nameservers for the domain to point to Vercel DNS.',
        ),
        name: type('string').describe('The domain name.'),
        nameservers: type('string[]').describe('A list of the current nameservers of the domain.'),
        'orderedAt?': type('number').describe(
          'Timestamp in milliseconds at which the domain was ordered.',
        ),
        'renew?': type('boolean').describe(
          'Indicates whether the domain is set to automatically renew.',
        ),
        serviceType: type("'zeit.world' | 'external' | 'na'").describe(
          'The type of service the domain is handled by. `external` if the DNS is externally handled, `zeit.world` if handled with Vercel, or `na` if the service is not available.',
        ),
        suffix: 'boolean',
        'transferStartedAt?': type('number').describe(
          'If transferred into Vercel, timestamp in milliseconds when the domain transfer was initiated.',
        ),
        'transferredAt?': type('number | null').describe(
          'Timestamp in milliseconds at which the domain was successfully transferred into Vercel. `null` if the transfer is still processing or was never transferred in.',
        ),
        verified: type('boolean').describe('If the domain has the ownership verified.'),
      }),
    })['~standard'],
  },
})

export const getV5UserTokensHandler = defineHandler({
  response: {
    '~standard': type({
      pagination: PaginationSchema,
      testingToken: AuthTokenSchema,
      tokens: type(AuthTokenSchema).array(),
    })['~standard'],
  },
})

export const getV5UserTokensTokenIdHandler = defineHandler({
  param: {
    '~standard': type({
      tokenId: type('string').describe(
        'The identifier of the token to retrieve. The special value \\"current\\" may be supplied, which returns the metadata for the token that the current HTTP request is authenticated with.',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({ token: AuthTokenSchema }).describe('Successful response.')['~standard'],
  },
})

export const getV6DeploymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'app?': type('string').describe('Name of the deployment.'),
      'from?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Gets the deployment created after this Date timestamp. (default: current time)'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of deployments to list from a request.'),
      'projectId?': type('string').describe('Filter deployments from the given `projectId`.'),
      'target?': type("'production' | 'preview'").describe(
        'Filter deployments based on the environment.',
      ),
      'to?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe(
          'Gets the deployment created before this Date timestamp. (default: current time)',
        ),
      'users?': type('string').describe(
        'Filter out deployments based on users who have created the deployment.',
      ),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get Deployments created after this JavaScript timestamp.'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get Deployments created before this JavaScript timestamp.'),
      'state?': type('string').describe(
        'Filter deployments based on their state (`BUILDING`, `ERROR`, `INITIALIZING`, `QUEUED`, `READY`, `CANCELED`)',
      ),
      'rollbackCandidate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .describe('Filter deployments based on their rollback candidacy'),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      deployments: type(
        type({
          'aliasAssigned?': 'number | boolean | null',
          'aliasError?': type(type({ code: 'string', message: 'string' }))
            .or('null')
            .describe('An error object in case aliasing of the deployment failed.'),
          'buildingAt?': type('number').describe(
            'Timestamp of when the deployment started building at.',
          ),
          'checksConclusion?': type("'succeeded' | 'failed' | 'skipped' | 'canceled'").describe(
            'Conclusion for checks',
          ),
          'checksState?': type("'registered' | 'running' | 'completed'").describe(
            'State of all registered checks',
          ),
          created: type('number').describe('Timestamp of when the deployment got created.'),
          'createdAt?': type('number').describe('Timestamp of when the deployment got created.'),
          creator: type({
            'email?': type('string').describe('The email address of the user.'),
            'githubLogin?': type('string').describe('The GitHub login of the user.'),
            'gitlabLogin?': type('string').describe('The GitLab login of the user.'),
            uid: type('string').describe('The unique identifier of the user.'),
            'username?': type('string').describe('The username of the user.'),
          }).describe('Metadata information of the user who created the deployment.'),
          inspectorUrl: type('string | null').describe('Vercel URL to inspect the deployment.'),
          'isRollbackCandidate?': type('boolean | null').describe(
            'Deployment can be used for instant rollback',
          ),
          'meta?': type({
            '[string]': type('string').describe("An object containing the deployment's metadata"),
          }).describe("An object containing the deployment's metadata"),
          name: type('string').describe('The name of the deployment.'),
          'ready?': type('number').describe('Timestamp of when the deployment got ready.'),
          'source?': type("'cli' | 'git' | 'import' | 'import/repo' | 'clone/repo'").describe(
            'The source of the deployment.',
          ),
          'state?': type(
            "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
          ).describe('In which state is the deployment.'),
          'target?': type("'production' | 'staging' | null").describe(
            'On which environment has the deployment been deployed to.',
          ),
          type: type("'LAMBDAS'").describe('The type of the deployment.'),
          uid: type('string').describe('The unique identifier of the deployment.'),
          url: type('string').describe('The URL of the deployment.'),
        }),
      ).array(),
      pagination: PaginationSchema,
    })['~standard'],
  },
})

export const getV6DeploymentsIdFilesHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The unique deployment identifier') })[
      '~standard'
    ],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': type(FileTreeSchema).array()['~standard'] },
})

export const getV6DeploymentsIdFilesFileIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string').describe('The unique deployment identifier'),
      fileId: type('string').describe('The unique file identifier'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
})

export const deleteV6DomainsDomainHandler = defineHandler({
  param: {
    '~standard': type({ domain: type('string').describe('The name of the domain.') })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': type({ uid: 'string' })['~standard'] },
})

export const getV6DomainsDomainConfigHandler = defineHandler({
  param: {
    '~standard': type({ domain: type('string').describe('The name of the domain.') })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      'acceptedChallenges?': type(
        type("'dns-01' | 'http-01'").describe(
          'Which challenge types the domain can use for issuing certs.',
        ),
      )
        .array()
        .describe('Which challenge types the domain can use for issuing certs.'),
      'configuredBy?': type("'CNAME' | 'A' | 'http' | null").describe(
        "How we see the domain's configuration. - `CNAME`: Domain has a CNAME pointing to Vercel. - `A`: Domain's A record is resolving to Vercel. - `http`: Domain is resolving to Vercel but may be behind a Proxy. - `null`: Domain is not resolving to Vercel.",
      ),
      misconfigured: type('boolean').describe(
        'Whether or not the domain is configured AND we can automatically generate a TLS certificate.',
      ),
    })['~standard'],
  },
})

export const putV7CertsHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      ca: type('string').describe('The certificate authority'),
      cert: type('string').describe('The certificate'),
      key: type('string').describe('The certificate key'),
      'skipValidation?': type('boolean').describe('Skip validation of the certificate'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      autoRenew: 'boolean',
      cns: 'string[]',
      createdAt: 'number',
      expiresAt: 'number',
      id: 'string',
    })['~standard'],
  },
})

export const postV7CertsHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'cns?': type('string[]').describe('The common names the cert should be issued for'),
    })['~standard'],
  },
  response: {
    '~standard': type({
      autoRenew: 'boolean',
      cns: 'string[]',
      createdAt: 'number',
      expiresAt: 'number',
      id: 'string',
    })['~standard'],
  },
})

export const getV7CertsIdHandler = defineHandler({
  param: { '~standard': type({ id: type('string').describe('The cert id') })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      autoRenew: 'boolean',
      cns: 'string[]',
      createdAt: 'number',
      expiresAt: 'number',
      id: 'string',
    })['~standard'],
  },
})

export const deleteV7CertsIdHandler = defineHandler({
  param: {
    '~standard': type({ id: type('string').describe('The cert id to remove') })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const postV8ArtifactsHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({ hashes: type('string[]').describe('artifact hashes') })['~standard'],
  },
  response: {
    '~standard': type({
      '[string]': type(
        type(type({ size: 'number', 'tag?': 'string', taskDurationMs: 'number' })).or(
          type({ message: 'string', name: 'string', 'stack?': 'string' }),
        ),
      ).or('null'),
    })['~standard'],
  },
})

export const postV8ArtifactsEventsHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-artifact-client-ci?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'The continuous integration or delivery environment where this artifact is downloaded.',
        ),
      'x-artifact-client-interactive?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1')
        .describe('1 if the client is an interactive shell. Otherwise 0'),
    })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'duration?': type('number').describe(
          'The time taken to generate the artifact. This should be sent as a body parameter on `HIT` events.',
        ),
        event: type("'HIT' | 'MISS'").describe(
          'One of `HIT` or `MISS`. `HIT` specifies that a cached artifact for `hash` was found in the cache. `MISS` specifies that a cached artifact with `hash` was not found.',
        ),
        hash: type('string').describe('The artifact hash'),
        sessionId: type('string').describe(
          'A UUID (universally unique identifer) for the session that generated this event.',
        ),
        source: type("'LOCAL' | 'REMOTE'").describe(
          "One of `LOCAL` or `REMOTE`. `LOCAL` specifies that the cache event was from the user's filesystem cache. `REMOTE` specifies that the cache event is from a remote cache.",
        ),
        '+': 'reject',
      }),
    ).array()['~standard'],
  },
})

export const getV8ArtifactsStatusHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({ status: "'disabled' | 'enabled' | 'over_limit' | 'paused'" })['~standard'],
  },
})

export const getV8ArtifactsHashHandler = defineHandler({
  param: { '~standard': type({ hash: type('string').describe('The artifact hash') })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'x-artifact-client-ci?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'The continuous integration or delivery environment where this artifact is downloaded.',
        ),
      'x-artifact-client-interactive?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1')
        .describe('1 if the client is an interactive shell. Otherwise 0'),
    })['~standard'],
  },
  response: {
    '~standard': type('unknown').describe(
      'An octet stream response that will be piped to the response stream.',
    )['~standard'],
  },
})

export const putV8ArtifactsHashHandler = defineHandler({
  param: { '~standard': type({ hash: type('string').describe('The artifact hash') })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  header: {
    '~standard': type({
      'content-length': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('The artifact size in bytes'),
      'x-artifact-duration?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('The time taken to generate the uploaded artifact in milliseconds.'),
      'x-artifact-client-ci?': type('string')
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters'))
        .describe(
          'The continuous integration or delivery environment where this artifact was generated.',
        ),
      'x-artifact-client-interactive?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1')
        .describe('1 if the client is an interactive shell. Otherwise 0'),
      'x-artifact-tag?': type('string')
        .narrow((data, ctx) => [...data].length <= 600 || ctx.mustBe('at most 600 characters'))
        .describe(
          'The base64 encoded tag for this artifact. The value is sent back to clients when the artifact is downloaded as the header `x-artifact-tag`',
        ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      urls: type('string[]').describe('Array of URLs where the artifact was updated'),
    })['~standard'],
  },
})

export const headV8ArtifactsHashHandler = defineHandler({
  param: { '~standard': type({ hash: type('string').describe('The artifact hash') })['~standard'] },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
})

export const getV9ProjectsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string').describe('Query only projects updated after the given timestamp'),
      'gitForkProtection?': type("'1' | '0'").describe(
        "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
      ),
      'limit?': type('string').describe('Limit the number of projects returned'),
      'search?': type('string').describe('Search projects by the name field'),
      'repo?': type('string').describe('Filter results by repo. Also used for project count'),
      'repoId?': type('string').describe('Filter results by Repository ID.'),
      'repoUrl?': type('string').describe('Filter results by Repository URL.'),
      'excludeRepos?': type('string').describe(
        'Filter results by excluding those projects that belong to a repo',
      ),
      'edgeConfigId?': type('string').describe('Filter results by connected Edge Config ID'),
      'edgeConfigTokenId?': type('string').describe(
        'Filter results by connected Edge Config Token ID',
      ),
      'connectConfigurationId?': type('string').describe(
        'Filter results by linked Connect configuration ID',
      ),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      pagination: PaginationSchema,
      projects: type(
        type({
          accountId: 'string',
          'analytics?': type({
            canceledAt: 'number | null',
            disabledAt: 'number',
            enabledAt: 'number',
            id: 'string',
            'paidAt?': 'number',
            'sampleRatePercent?': 'number | null',
            'spendLimitInDollars?': 'number | null',
          }),
          'autoExposeSystemEnvs?': 'boolean',
          'buildCommand?': 'string | null',
          'commandForIgnoringBuildStep?': 'string | null',
          'connectConfigurationId?': 'string | null',
          'createdAt?': 'number',
          'devCommand?': 'string | null',
          directoryListing: 'boolean',
          'enablePreviewFeedback?': 'boolean | null',
          'env?': type(
            type({
              'configurationId?': 'string | null',
              'createdAt?': 'number',
              'createdBy?': 'string | null',
              'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
              'edgeConfigId?': 'string | null',
              'edgeConfigTokenId?': 'string | null',
              'gitBranch?': 'string',
              'id?': 'string',
              key: 'string',
              'target?': type(
                type(
                  "'production' | 'preview' | 'development' | 'preview' | 'development'",
                ).array(),
              ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
              type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
              'updatedAt?': 'number',
              'updatedBy?': 'string | null',
              value: 'string',
            }),
          ).array(),
          'framework?': type(
            type.enumerated(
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
            ),
          ).or('null'),
          'gitForkProtection?': 'boolean',
          'hasFloatingAliases?': 'boolean',
          id: 'string',
          'installCommand?': 'string | null',
          'lastRollbackTarget?': type(
            type({
              fromDeploymentId: 'string',
              jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
              requestedAt: 'number',
              toDeploymentId: 'string',
            }),
          ).or('null'),
          'latestDeployments?': type(
            type({
              'alias?': 'string[]',
              'aliasAssigned?': 'number | boolean | null',
              'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
              'aliasFinal?': 'string | null',
              'automaticAliases?': 'string[]',
              'buildingAt?': 'number',
              'builds?': type(type({ 'dest?': 'string', 'src?': 'string', use: 'string' })).array(),
              'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
              'checksState?': "'registered' | 'running' | 'completed'",
              createdAt: 'number',
              createdIn: 'string',
              creator: type(
                type({
                  email: 'string',
                  'githubLogin?': 'string',
                  'gitlabLogin?': 'string',
                  uid: 'string',
                  username: 'string',
                }),
              ).or('null'),
              deploymentHostname: 'string',
              'forced?': 'boolean',
              id: 'string',
              'meta?': type({ '[string]': 'string' }).describe(
                'Construct a type with a set of properties K of type T',
              ),
              'monorepoManager?': 'string | null',
              name: 'string',
              plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
              'previewCommentsEnabled?': type('boolean').describe(
                'Whether or not preview comments are enabled for the deployment',
              ),
              private: 'boolean',
              'readyAt?': 'number',
              readyState: "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
              'requestedAt?': 'number',
              'target?': 'string | null',
              'teamId?': 'string | null',
              type: "'LAMBDAS'",
              url: 'string',
              userId: 'string',
              'withCache?': 'boolean',
            }),
          ).array(),
          'link?': type(
            type(
              type({
                'createdAt?': 'number',
                deployHooks: type(
                  type({
                    'createdAt?': 'number',
                    id: 'string',
                    name: 'string',
                    ref: 'string',
                    url: 'string',
                  }),
                ).array(),
                'gitCredentialId?': 'string',
                'org?': 'string',
                'productionBranch?': 'string',
                'repo?': 'string',
                'repoId?': 'number',
                'sourceless?': 'boolean',
                'type?': "'github'",
                'updatedAt?': 'number',
              }),
            ).or(
              type({
                'createdAt?': 'number',
                deployHooks: type(
                  type({
                    'createdAt?': 'number',
                    id: 'string',
                    name: 'string',
                    ref: 'string',
                    url: 'string',
                  }),
                ).array(),
                'gitCredentialId?': 'string',
                'productionBranch?': 'string',
                'projectId?': 'string',
                'projectName?': 'string',
                'projectNameWithNamespace?': 'string',
                'projectNamespace?': 'string',
                'projectUrl?': 'string',
                'sourceless?': 'boolean',
                'type?': "'gitlab'",
                'updatedAt?': 'number',
              }),
            ),
          ).or(
            type({
              'createdAt?': 'number',
              deployHooks: type(
                type({
                  'createdAt?': 'number',
                  id: 'string',
                  name: 'string',
                  ref: 'string',
                  url: 'string',
                }),
              ).array(),
              'gitCredentialId?': 'string',
              'name?': 'string',
              'owner?': 'string',
              'productionBranch?': 'string',
              'slug?': 'string',
              'sourceless?': 'boolean',
              'type?': "'bitbucket'",
              'updatedAt?': 'number',
              'uuid?': 'string',
              'workspaceUuid?': 'string',
            }),
          ),
          'live?': 'boolean',
          name: 'string',
          nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
          'outputDirectory?': 'string | null',
          'passwordProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
          'permissions?': type({
            'Monitoring?': type(ACLActionSchema).array(),
            'aliasGlobal?': type(ACLActionSchema).array(),
            'aliasProject?': type(ACLActionSchema).array(),
            'aliasProtectionBypass?': type(ACLActionSchema).array(),
            'analytics?': type(ACLActionSchema).array(),
            'analyticsSampling?': type(ACLActionSchema).array(),
            'analyticsUsage?': type(ACLActionSchema).array(),
            'auditLog?': type(ACLActionSchema).array(),
            'awsBillingIntegration?': type(ACLActionSchema).array(),
            'billingAddress?': type(ACLActionSchema).array(),
            'billingInformation?': type(ACLActionSchema).array(),
            'billingInvoice?': type(ACLActionSchema).array(),
            'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
            'billingInvoiceLanguage?': type(ACLActionSchema).array(),
            'billingPlan?': type(ACLActionSchema).array(),
            'billingPurchaseOrder?': type(ACLActionSchema).array(),
            'billingTaxId?': type(ACLActionSchema).array(),
            'cacheArtifact?': type(ACLActionSchema).array(),
            'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
            'concurrentBuilds?': type(ACLActionSchema).array(),
            'connect?': type(ACLActionSchema).array(),
            'connectConfiguration?': type(ACLActionSchema).array(),
            'connectConfigurationLink?': type(ACLActionSchema).array(),
            'deployment?': type(ACLActionSchema).array(),
            'deploymentCheck?': type(ACLActionSchema).array(),
            'deploymentCheckPreview?': type(ACLActionSchema).array(),
            'deploymentPreview?': type(ACLActionSchema).array(),
            'deploymentPrivate?': type(ACLActionSchema).array(),
            'deploymentProductionGit?': type(ACLActionSchema).array(),
            'deploymentRollback?': type(ACLActionSchema).array(),
            'domain?': type(ACLActionSchema).array(),
            'domainAcceptDelegation?': type(ACLActionSchema).array(),
            'domainAuthCodes?': type(ACLActionSchema).array(),
            'domainCertificate?': type(ACLActionSchema).array(),
            'domainCheckConfig?': type(ACLActionSchema).array(),
            'domainMove?': type(ACLActionSchema).array(),
            'domainPurchase?': type(ACLActionSchema).array(),
            'domainRecord?': type(ACLActionSchema).array(),
            'domainTransferIn?': type(ACLActionSchema).array(),
            'edgeConfig?': type(ACLActionSchema).array(),
            'edgeConfigItem?': type(ACLActionSchema).array(),
            'edgeConfigToken?': type(ACLActionSchema).array(),
            'endpointVerification?': type(ACLActionSchema).array(),
            'event?': type(ACLActionSchema).array(),
            'fileUpload?': type(ACLActionSchema).array(),
            'gitRepository?': type(ACLActionSchema).array(),
            'integration?': type(ACLActionSchema).array(),
            'integrationConfiguration?': type(ACLActionSchema).array(),
            'integrationConfigurationProjects?': type(ACLActionSchema).array(),
            'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
            'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
            'job?': type(ACLActionSchema).array(),
            'logDrain?': type(ACLActionSchema).array(),
            'monitoringChart?': type(ACLActionSchema).array(),
            'monitoringQuery?': type(ACLActionSchema).array(),
            'notificationDomainConfiguration?': type(ACLActionSchema).array(),
            'notificationDomainExpire?': type(ACLActionSchema).array(),
            'notificationDomainMoved?': type(ACLActionSchema).array(),
            'notificationDomainPurchase?': type(ACLActionSchema).array(),
            'notificationDomainRenewal?': type(ACLActionSchema).array(),
            'notificationDomainTransfer?': type(ACLActionSchema).array(),
            'notificationDomainUnverified?': type(ACLActionSchema).array(),
            'notificationPaymentFailed?': type(ACLActionSchema).array(),
            'notificationSpendCap?': type(ACLActionSchema).array(),
            'notificationUsageAlert?': type(ACLActionSchema).array(),
            'openTelemetryEndpoint?': type(ACLActionSchema).array(),
            'passwordProtection?': type(ACLActionSchema).array(),
            'paymentMethod?': type(ACLActionSchema).array(),
            'permissions?': type(ACLActionSchema).array(),
            'previewDeploymentSuffix?': type(ACLActionSchema).array(),
            'proTrialOnboarding?': type(ACLActionSchema).array(),
            'project?': type(ACLActionSchema).array(),
            'projectDeploymentHook?': type(ACLActionSchema).array(),
            'projectDomain?': type(ACLActionSchema).array(),
            'projectDomainMove?': type(ACLActionSchema).array(),
            'projectEnvVars?': type(ACLActionSchema).array(),
            'projectEnvVarsProduction?': type(ACLActionSchema).array(),
            'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
            'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
            'projectLink?': type(ACLActionSchema).array(),
            'projectMember?': type(ACLActionSchema).array(),
            'projectProductionBranch?': type(ACLActionSchema).array(),
            'projectProtectionBypass?': type(ACLActionSchema).array(),
            'projectTransfer?': type(ACLActionSchema).array(),
            'rateLimit?': type(ACLActionSchema).array(),
            'redis?': type(ACLActionSchema).array(),
            'remoteCaching?': type(ACLActionSchema).array(),
            'samlConfig?': type(ACLActionSchema).array(),
            'secret?': type(ACLActionSchema).array(),
            'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
            'sharedEnvVars?': type(ACLActionSchema).array(),
            'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
            'spendCapConfiguration?': type(ACLActionSchema).array(),
            'spendCapState?': type(ACLActionSchema).array(),
            'supportCase?': type(ACLActionSchema).array(),
            'supportCaseComment?': type(ACLActionSchema).array(),
            'team?': type(ACLActionSchema).array(),
            'teamAccessRequest?': type(ACLActionSchema).array(),
            'teamFellowMembership?': type(ACLActionSchema).array(),
            'teamInvite?': type(ACLActionSchema).array(),
            'teamInviteCode?': type(ACLActionSchema).array(),
            'teamJoin?': type(ACLActionSchema).array(),
            'teamOwnMembership?': type(ACLActionSchema).array(),
            'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
            'token?': type(ACLActionSchema).array(),
            'usage?': type(ACLActionSchema).array(),
            'user?': type(ACLActionSchema).array(),
            'userConnection?': type(ACLActionSchema).array(),
            'webAnalytics?': type(ACLActionSchema).array(),
            'webhook?': type(ACLActionSchema).array(),
            'webhook-event?': type(ACLActionSchema).array(),
          }),
          'protectionBypass?': type({ '[string]': 'string' }).describe(
            'Construct a type with a set of properties K of type T',
          ),
          'publicSource?': 'boolean | null',
          'rootDirectory?': 'string | null',
          'serverlessFunctionRegion?': 'string | null',
          'skipGitConnectDuringLink?': 'boolean',
          'sourceFilesOutsideRootDirectory?': 'boolean',
          'ssoProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
          'targets?': type({
            '[string]': type('string').describe("An object containing the deployment's metadata"),
          }).describe("An object containing the deployment's metadata"),
          'transferCompletedAt?': 'number',
          'transferStartedAt?': 'number',
          'transferToAccountId?': 'string',
          'transferredFromAccountId?': 'string',
          'updatedAt?': 'number',
        }),
      ).array(),
    })['~standard'],
  },
})

export const postV9ProjectsHandler = defineHandler({
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'buildCommand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The build command for this project. When `null` is used this value will be automatically detected',
        ),
      'commandForIgnoringBuildStep?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      ).or('null'),
      'devCommand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The dev command for this project. When `null` is used this value will be automatically detected',
        ),
      'environmentVariables?': type(
        type({
          'gitBranch?': type('string')
            .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
            .describe('The git branch of the environment variable'),
          key: type('string').describe('Name of the ENV variable'),
          target: type(
            type.enumerated(
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
              'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
            ),
          )
            .or(
              type(
                type.enumerated(
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
                  'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
                ),
              ).array(),
            )
            .describe('Deployment Target or Targets in which the ENV variable will be used'),
          'type?': type("'system' | 'secret' | 'encrypted' | 'plain'").describe(
            'Type of the ENV variable',
          ),
          value: type('string').describe('Value for the ENV variable'),
        }),
      )
        .array()
        .describe('Collection of ENV Variables the Project will use'),
      'framework?': type
        .enumerated(
          null,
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
        )
        .describe(
          'The framework that is being used for this project. When `null` is used no framework is selected',
        ),
      'gitRepository?': type({
        repo: type('string').describe(
          'The name of the git repository. For example: \\"vercel/next.js\\"',
        ),
        type: type("'github' | 'gitlab' | 'bitbucket'").describe(
          'The Git Provider of the repository',
        ),
      }).describe(
        'The Git Repository that will be connected to the project. When this is defined, any pushes to the specified connected Git Repository will be automatically deployed',
      ),
      'installCommand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The install command for this project. When `null` is used this value will be automatically detected',
        ),
      name: type('string')
        .and(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The desired name for the project'),
      'outputDirectory?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The output directory of the project. When `null` is used this value will be automatically detected',
        ),
      'publicSource?': type('boolean | null').describe(
        'Specifies whether the source code and logs of the deployments for this project should be public or not',
      ),
      'rootDirectory?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
        ),
      'serverlessFunctionRegion?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
        ),
      )
        .or('null')
        .describe('The region to deploy Serverless Functions in this project'),
      'skipGitConnectDuringLink?': type('boolean').describe(
        'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
      ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      accountId: 'string',
      'analytics?': type({
        canceledAt: 'number | null',
        disabledAt: 'number',
        enabledAt: 'number',
        id: 'string',
        'paidAt?': 'number',
        'sampleRatePercent?': 'number | null',
        'spendLimitInDollars?': 'number | null',
      }),
      'autoExposeSystemEnvs?': 'boolean',
      'buildCommand?': 'string | null',
      'commandForIgnoringBuildStep?': 'string | null',
      'connectConfigurationId?': 'string | null',
      'createdAt?': 'number',
      'devCommand?': 'string | null',
      directoryListing: 'boolean',
      'enablePreviewFeedback?': 'boolean | null',
      'env?': type(
        type({
          'configurationId?': 'string | null',
          'createdAt?': 'number',
          'createdBy?': 'string | null',
          'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
          'edgeConfigId?': 'string | null',
          'edgeConfigTokenId?': 'string | null',
          'gitBranch?': 'string',
          'id?': 'string',
          key: 'string',
          'target?': type(
            type("'production' | 'preview' | 'development' | 'preview' | 'development'").array(),
          ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
          type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
          'updatedAt?': 'number',
          'updatedBy?': 'string | null',
          value: 'string',
        }),
      ).array(),
      'framework?': type(
        type.enumerated(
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
        ),
      ).or('null'),
      'gitForkProtection?': 'boolean',
      'hasFloatingAliases?': 'boolean',
      id: 'string',
      'installCommand?': 'string | null',
      'lastRollbackTarget?': type(
        type({
          fromDeploymentId: 'string',
          jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
          requestedAt: 'number',
          toDeploymentId: 'string',
        }),
      ).or('null'),
      'latestDeployments?': type(
        type({
          'alias?': 'string[]',
          'aliasAssigned?': 'number | boolean | null',
          'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
          'aliasFinal?': 'string | null',
          'automaticAliases?': 'string[]',
          'buildingAt?': 'number',
          'builds?': type(type({ 'dest?': 'string', 'src?': 'string', use: 'string' })).array(),
          'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
          'checksState?': "'registered' | 'running' | 'completed'",
          createdAt: 'number',
          createdIn: 'string',
          creator: type(
            type({
              email: 'string',
              'githubLogin?': 'string',
              'gitlabLogin?': 'string',
              uid: 'string',
              username: 'string',
            }),
          ).or('null'),
          deploymentHostname: 'string',
          'forced?': 'boolean',
          id: 'string',
          'meta?': type({ '[string]': 'string' }).describe(
            'Construct a type with a set of properties K of type T',
          ),
          'monorepoManager?': 'string | null',
          name: 'string',
          plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
          'previewCommentsEnabled?': type('boolean').describe(
            'Whether or not preview comments are enabled for the deployment',
          ),
          private: 'boolean',
          'readyAt?': 'number',
          readyState: "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
          'requestedAt?': 'number',
          'target?': 'string | null',
          'teamId?': 'string | null',
          type: "'LAMBDAS'",
          url: 'string',
          userId: 'string',
          'withCache?': 'boolean',
        }),
      ).array(),
      'link?': type(
        type(
          type({
            'createdAt?': 'number',
            deployHooks: type(
              type({
                'createdAt?': 'number',
                id: 'string',
                name: 'string',
                ref: 'string',
                url: 'string',
              }),
            ).array(),
            'gitCredentialId?': 'string',
            'org?': 'string',
            'productionBranch?': 'string',
            'repo?': 'string',
            'repoId?': 'number',
            'sourceless?': 'boolean',
            'type?': "'github'",
            'updatedAt?': 'number',
          }),
        ).or(
          type({
            'createdAt?': 'number',
            deployHooks: type(
              type({
                'createdAt?': 'number',
                id: 'string',
                name: 'string',
                ref: 'string',
                url: 'string',
              }),
            ).array(),
            'gitCredentialId?': 'string',
            'productionBranch?': 'string',
            'projectId?': 'string',
            'projectName?': 'string',
            'projectNameWithNamespace?': 'string',
            'projectNamespace?': 'string',
            'projectUrl?': 'string',
            'sourceless?': 'boolean',
            'type?': "'gitlab'",
            'updatedAt?': 'number',
          }),
        ),
      ).or(
        type({
          'createdAt?': 'number',
          deployHooks: type(
            type({
              'createdAt?': 'number',
              id: 'string',
              name: 'string',
              ref: 'string',
              url: 'string',
            }),
          ).array(),
          'gitCredentialId?': 'string',
          'name?': 'string',
          'owner?': 'string',
          'productionBranch?': 'string',
          'slug?': 'string',
          'sourceless?': 'boolean',
          'type?': "'bitbucket'",
          'updatedAt?': 'number',
          'uuid?': 'string',
          'workspaceUuid?': 'string',
        }),
      ),
      'live?': 'boolean',
      name: 'string',
      nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
      'outputDirectory?': 'string | null',
      'passwordProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
      'permissions?': type({
        'Monitoring?': type(ACLActionSchema).array(),
        'aliasGlobal?': type(ACLActionSchema).array(),
        'aliasProject?': type(ACLActionSchema).array(),
        'aliasProtectionBypass?': type(ACLActionSchema).array(),
        'analytics?': type(ACLActionSchema).array(),
        'analyticsSampling?': type(ACLActionSchema).array(),
        'analyticsUsage?': type(ACLActionSchema).array(),
        'auditLog?': type(ACLActionSchema).array(),
        'awsBillingIntegration?': type(ACLActionSchema).array(),
        'billingAddress?': type(ACLActionSchema).array(),
        'billingInformation?': type(ACLActionSchema).array(),
        'billingInvoice?': type(ACLActionSchema).array(),
        'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
        'billingInvoiceLanguage?': type(ACLActionSchema).array(),
        'billingPlan?': type(ACLActionSchema).array(),
        'billingPurchaseOrder?': type(ACLActionSchema).array(),
        'billingTaxId?': type(ACLActionSchema).array(),
        'cacheArtifact?': type(ACLActionSchema).array(),
        'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
        'concurrentBuilds?': type(ACLActionSchema).array(),
        'connect?': type(ACLActionSchema).array(),
        'connectConfiguration?': type(ACLActionSchema).array(),
        'connectConfigurationLink?': type(ACLActionSchema).array(),
        'deployment?': type(ACLActionSchema).array(),
        'deploymentCheck?': type(ACLActionSchema).array(),
        'deploymentCheckPreview?': type(ACLActionSchema).array(),
        'deploymentPreview?': type(ACLActionSchema).array(),
        'deploymentPrivate?': type(ACLActionSchema).array(),
        'deploymentProductionGit?': type(ACLActionSchema).array(),
        'deploymentRollback?': type(ACLActionSchema).array(),
        'domain?': type(ACLActionSchema).array(),
        'domainAcceptDelegation?': type(ACLActionSchema).array(),
        'domainAuthCodes?': type(ACLActionSchema).array(),
        'domainCertificate?': type(ACLActionSchema).array(),
        'domainCheckConfig?': type(ACLActionSchema).array(),
        'domainMove?': type(ACLActionSchema).array(),
        'domainPurchase?': type(ACLActionSchema).array(),
        'domainRecord?': type(ACLActionSchema).array(),
        'domainTransferIn?': type(ACLActionSchema).array(),
        'edgeConfig?': type(ACLActionSchema).array(),
        'edgeConfigItem?': type(ACLActionSchema).array(),
        'edgeConfigToken?': type(ACLActionSchema).array(),
        'endpointVerification?': type(ACLActionSchema).array(),
        'event?': type(ACLActionSchema).array(),
        'fileUpload?': type(ACLActionSchema).array(),
        'gitRepository?': type(ACLActionSchema).array(),
        'integration?': type(ACLActionSchema).array(),
        'integrationConfiguration?': type(ACLActionSchema).array(),
        'integrationConfigurationProjects?': type(ACLActionSchema).array(),
        'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
        'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
        'job?': type(ACLActionSchema).array(),
        'logDrain?': type(ACLActionSchema).array(),
        'monitoringChart?': type(ACLActionSchema).array(),
        'monitoringQuery?': type(ACLActionSchema).array(),
        'notificationDomainConfiguration?': type(ACLActionSchema).array(),
        'notificationDomainExpire?': type(ACLActionSchema).array(),
        'notificationDomainMoved?': type(ACLActionSchema).array(),
        'notificationDomainPurchase?': type(ACLActionSchema).array(),
        'notificationDomainRenewal?': type(ACLActionSchema).array(),
        'notificationDomainTransfer?': type(ACLActionSchema).array(),
        'notificationDomainUnverified?': type(ACLActionSchema).array(),
        'notificationPaymentFailed?': type(ACLActionSchema).array(),
        'notificationSpendCap?': type(ACLActionSchema).array(),
        'notificationUsageAlert?': type(ACLActionSchema).array(),
        'openTelemetryEndpoint?': type(ACLActionSchema).array(),
        'passwordProtection?': type(ACLActionSchema).array(),
        'paymentMethod?': type(ACLActionSchema).array(),
        'permissions?': type(ACLActionSchema).array(),
        'previewDeploymentSuffix?': type(ACLActionSchema).array(),
        'proTrialOnboarding?': type(ACLActionSchema).array(),
        'project?': type(ACLActionSchema).array(),
        'projectDeploymentHook?': type(ACLActionSchema).array(),
        'projectDomain?': type(ACLActionSchema).array(),
        'projectDomainMove?': type(ACLActionSchema).array(),
        'projectEnvVars?': type(ACLActionSchema).array(),
        'projectEnvVarsProduction?': type(ACLActionSchema).array(),
        'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
        'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
        'projectLink?': type(ACLActionSchema).array(),
        'projectMember?': type(ACLActionSchema).array(),
        'projectProductionBranch?': type(ACLActionSchema).array(),
        'projectProtectionBypass?': type(ACLActionSchema).array(),
        'projectTransfer?': type(ACLActionSchema).array(),
        'rateLimit?': type(ACLActionSchema).array(),
        'redis?': type(ACLActionSchema).array(),
        'remoteCaching?': type(ACLActionSchema).array(),
        'samlConfig?': type(ACLActionSchema).array(),
        'secret?': type(ACLActionSchema).array(),
        'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
        'sharedEnvVars?': type(ACLActionSchema).array(),
        'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
        'spendCapConfiguration?': type(ACLActionSchema).array(),
        'spendCapState?': type(ACLActionSchema).array(),
        'supportCase?': type(ACLActionSchema).array(),
        'supportCaseComment?': type(ACLActionSchema).array(),
        'team?': type(ACLActionSchema).array(),
        'teamAccessRequest?': type(ACLActionSchema).array(),
        'teamFellowMembership?': type(ACLActionSchema).array(),
        'teamInvite?': type(ACLActionSchema).array(),
        'teamInviteCode?': type(ACLActionSchema).array(),
        'teamJoin?': type(ACLActionSchema).array(),
        'teamOwnMembership?': type(ACLActionSchema).array(),
        'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
        'token?': type(ACLActionSchema).array(),
        'usage?': type(ACLActionSchema).array(),
        'user?': type(ACLActionSchema).array(),
        'userConnection?': type(ACLActionSchema).array(),
        'webAnalytics?': type(ACLActionSchema).array(),
        'webhook?': type(ACLActionSchema).array(),
        'webhook-event?': type(ACLActionSchema).array(),
      }),
      'protectionBypass?': type({ '[string]': 'string' }).describe(
        'Construct a type with a set of properties K of type T',
      ),
      'publicSource?': 'boolean | null',
      'rootDirectory?': 'string | null',
      'serverlessFunctionRegion?': 'string | null',
      'skipGitConnectDuringLink?': 'boolean',
      'sourceFilesOutsideRootDirectory?': 'boolean',
      'ssoProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
      'targets?': type({
        '[string]': type('string').describe("An object containing the deployment's metadata"),
      }).describe("An object containing the deployment's metadata"),
      'transferCompletedAt?': 'number',
      'transferStartedAt?': 'number',
      'transferToAccountId?': 'string',
      'transferredFromAccountId?': 'string',
      'updatedAt?': 'number',
    })['~standard'],
  },
})

export const getV9ProjectsIdOrNameHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
              /^(?:true|1|yes|on|y|enabled)$/i.test(data),
            ),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The unique project identifier or the project name'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      accountId: 'string',
      'analytics?': type({
        canceledAt: 'number | null',
        disabledAt: 'number',
        enabledAt: 'number',
        id: 'string',
        'paidAt?': 'number',
        'sampleRatePercent?': 'number | null',
        'spendLimitInDollars?': 'number | null',
      }),
      'autoExposeSystemEnvs?': 'boolean',
      'buildCommand?': 'string | null',
      'commandForIgnoringBuildStep?': 'string | null',
      'connectConfigurationId?': 'string | null',
      'createdAt?': 'number',
      'devCommand?': 'string | null',
      directoryListing: 'boolean',
      'enablePreviewFeedback?': 'boolean | null',
      'env?': type(
        type({
          'configurationId?': 'string | null',
          'createdAt?': 'number',
          'createdBy?': 'string | null',
          'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
          'edgeConfigId?': 'string | null',
          'edgeConfigTokenId?': 'string | null',
          'gitBranch?': 'string',
          'id?': 'string',
          key: 'string',
          'target?': type(
            type("'production' | 'preview' | 'development' | 'preview' | 'development'").array(),
          ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
          type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
          'updatedAt?': 'number',
          'updatedBy?': 'string | null',
          value: 'string',
        }),
      ).array(),
      'framework?': type(
        type.enumerated(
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
        ),
      ).or('null'),
      'gitForkProtection?': 'boolean',
      'hasFloatingAliases?': 'boolean',
      id: 'string',
      'installCommand?': 'string | null',
      'lastRollbackTarget?': type(
        type({
          fromDeploymentId: 'string',
          jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
          requestedAt: 'number',
          toDeploymentId: 'string',
        }),
      ).or('null'),
      'latestDeployments?': type(
        type({
          'alias?': 'string[]',
          'aliasAssigned?': 'number | boolean | null',
          'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
          'aliasFinal?': 'string | null',
          'automaticAliases?': 'string[]',
          'buildingAt?': 'number',
          'builds?': type(type({ 'dest?': 'string', 'src?': 'string', use: 'string' })).array(),
          'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
          'checksState?': "'registered' | 'running' | 'completed'",
          createdAt: 'number',
          createdIn: 'string',
          creator: type(
            type({
              email: 'string',
              'githubLogin?': 'string',
              'gitlabLogin?': 'string',
              uid: 'string',
              username: 'string',
            }),
          ).or('null'),
          deploymentHostname: 'string',
          'forced?': 'boolean',
          id: 'string',
          'meta?': type({ '[string]': 'string' }).describe(
            'Construct a type with a set of properties K of type T',
          ),
          'monorepoManager?': 'string | null',
          name: 'string',
          plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
          'previewCommentsEnabled?': type('boolean').describe(
            'Whether or not preview comments are enabled for the deployment',
          ),
          private: 'boolean',
          'readyAt?': 'number',
          readyState: "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
          'requestedAt?': 'number',
          'target?': 'string | null',
          'teamId?': 'string | null',
          type: "'LAMBDAS'",
          url: 'string',
          userId: 'string',
          'withCache?': 'boolean',
        }),
      ).array(),
      'link?': type(
        type(
          type({
            'createdAt?': 'number',
            deployHooks: type(
              type({
                'createdAt?': 'number',
                id: 'string',
                name: 'string',
                ref: 'string',
                url: 'string',
              }),
            ).array(),
            'gitCredentialId?': 'string',
            'org?': 'string',
            'productionBranch?': 'string',
            'repo?': 'string',
            'repoId?': 'number',
            'sourceless?': 'boolean',
            'type?': "'github'",
            'updatedAt?': 'number',
          }),
        ).or(
          type({
            'createdAt?': 'number',
            deployHooks: type(
              type({
                'createdAt?': 'number',
                id: 'string',
                name: 'string',
                ref: 'string',
                url: 'string',
              }),
            ).array(),
            'gitCredentialId?': 'string',
            'productionBranch?': 'string',
            'projectId?': 'string',
            'projectName?': 'string',
            'projectNameWithNamespace?': 'string',
            'projectNamespace?': 'string',
            'projectUrl?': 'string',
            'sourceless?': 'boolean',
            'type?': "'gitlab'",
            'updatedAt?': 'number',
          }),
        ),
      ).or(
        type({
          'createdAt?': 'number',
          deployHooks: type(
            type({
              'createdAt?': 'number',
              id: 'string',
              name: 'string',
              ref: 'string',
              url: 'string',
            }),
          ).array(),
          'gitCredentialId?': 'string',
          'name?': 'string',
          'owner?': 'string',
          'productionBranch?': 'string',
          'slug?': 'string',
          'sourceless?': 'boolean',
          'type?': "'bitbucket'",
          'updatedAt?': 'number',
          'uuid?': 'string',
          'workspaceUuid?': 'string',
        }),
      ),
      'live?': 'boolean',
      name: 'string',
      nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
      'outputDirectory?': 'string | null',
      'passwordProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
      'permissions?': type({
        'Monitoring?': type(ACLActionSchema).array(),
        'aliasGlobal?': type(ACLActionSchema).array(),
        'aliasProject?': type(ACLActionSchema).array(),
        'aliasProtectionBypass?': type(ACLActionSchema).array(),
        'analytics?': type(ACLActionSchema).array(),
        'analyticsSampling?': type(ACLActionSchema).array(),
        'analyticsUsage?': type(ACLActionSchema).array(),
        'auditLog?': type(ACLActionSchema).array(),
        'awsBillingIntegration?': type(ACLActionSchema).array(),
        'billingAddress?': type(ACLActionSchema).array(),
        'billingInformation?': type(ACLActionSchema).array(),
        'billingInvoice?': type(ACLActionSchema).array(),
        'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
        'billingInvoiceLanguage?': type(ACLActionSchema).array(),
        'billingPlan?': type(ACLActionSchema).array(),
        'billingPurchaseOrder?': type(ACLActionSchema).array(),
        'billingTaxId?': type(ACLActionSchema).array(),
        'cacheArtifact?': type(ACLActionSchema).array(),
        'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
        'concurrentBuilds?': type(ACLActionSchema).array(),
        'connect?': type(ACLActionSchema).array(),
        'connectConfiguration?': type(ACLActionSchema).array(),
        'connectConfigurationLink?': type(ACLActionSchema).array(),
        'deployment?': type(ACLActionSchema).array(),
        'deploymentCheck?': type(ACLActionSchema).array(),
        'deploymentCheckPreview?': type(ACLActionSchema).array(),
        'deploymentPreview?': type(ACLActionSchema).array(),
        'deploymentPrivate?': type(ACLActionSchema).array(),
        'deploymentProductionGit?': type(ACLActionSchema).array(),
        'deploymentRollback?': type(ACLActionSchema).array(),
        'domain?': type(ACLActionSchema).array(),
        'domainAcceptDelegation?': type(ACLActionSchema).array(),
        'domainAuthCodes?': type(ACLActionSchema).array(),
        'domainCertificate?': type(ACLActionSchema).array(),
        'domainCheckConfig?': type(ACLActionSchema).array(),
        'domainMove?': type(ACLActionSchema).array(),
        'domainPurchase?': type(ACLActionSchema).array(),
        'domainRecord?': type(ACLActionSchema).array(),
        'domainTransferIn?': type(ACLActionSchema).array(),
        'edgeConfig?': type(ACLActionSchema).array(),
        'edgeConfigItem?': type(ACLActionSchema).array(),
        'edgeConfigToken?': type(ACLActionSchema).array(),
        'endpointVerification?': type(ACLActionSchema).array(),
        'event?': type(ACLActionSchema).array(),
        'fileUpload?': type(ACLActionSchema).array(),
        'gitRepository?': type(ACLActionSchema).array(),
        'integration?': type(ACLActionSchema).array(),
        'integrationConfiguration?': type(ACLActionSchema).array(),
        'integrationConfigurationProjects?': type(ACLActionSchema).array(),
        'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
        'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
        'job?': type(ACLActionSchema).array(),
        'logDrain?': type(ACLActionSchema).array(),
        'monitoringChart?': type(ACLActionSchema).array(),
        'monitoringQuery?': type(ACLActionSchema).array(),
        'notificationDomainConfiguration?': type(ACLActionSchema).array(),
        'notificationDomainExpire?': type(ACLActionSchema).array(),
        'notificationDomainMoved?': type(ACLActionSchema).array(),
        'notificationDomainPurchase?': type(ACLActionSchema).array(),
        'notificationDomainRenewal?': type(ACLActionSchema).array(),
        'notificationDomainTransfer?': type(ACLActionSchema).array(),
        'notificationDomainUnverified?': type(ACLActionSchema).array(),
        'notificationPaymentFailed?': type(ACLActionSchema).array(),
        'notificationSpendCap?': type(ACLActionSchema).array(),
        'notificationUsageAlert?': type(ACLActionSchema).array(),
        'openTelemetryEndpoint?': type(ACLActionSchema).array(),
        'passwordProtection?': type(ACLActionSchema).array(),
        'paymentMethod?': type(ACLActionSchema).array(),
        'permissions?': type(ACLActionSchema).array(),
        'previewDeploymentSuffix?': type(ACLActionSchema).array(),
        'proTrialOnboarding?': type(ACLActionSchema).array(),
        'project?': type(ACLActionSchema).array(),
        'projectDeploymentHook?': type(ACLActionSchema).array(),
        'projectDomain?': type(ACLActionSchema).array(),
        'projectDomainMove?': type(ACLActionSchema).array(),
        'projectEnvVars?': type(ACLActionSchema).array(),
        'projectEnvVarsProduction?': type(ACLActionSchema).array(),
        'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
        'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
        'projectLink?': type(ACLActionSchema).array(),
        'projectMember?': type(ACLActionSchema).array(),
        'projectProductionBranch?': type(ACLActionSchema).array(),
        'projectProtectionBypass?': type(ACLActionSchema).array(),
        'projectTransfer?': type(ACLActionSchema).array(),
        'rateLimit?': type(ACLActionSchema).array(),
        'redis?': type(ACLActionSchema).array(),
        'remoteCaching?': type(ACLActionSchema).array(),
        'samlConfig?': type(ACLActionSchema).array(),
        'secret?': type(ACLActionSchema).array(),
        'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
        'sharedEnvVars?': type(ACLActionSchema).array(),
        'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
        'spendCapConfiguration?': type(ACLActionSchema).array(),
        'spendCapState?': type(ACLActionSchema).array(),
        'supportCase?': type(ACLActionSchema).array(),
        'supportCaseComment?': type(ACLActionSchema).array(),
        'team?': type(ACLActionSchema).array(),
        'teamAccessRequest?': type(ACLActionSchema).array(),
        'teamFellowMembership?': type(ACLActionSchema).array(),
        'teamInvite?': type(ACLActionSchema).array(),
        'teamInviteCode?': type(ACLActionSchema).array(),
        'teamJoin?': type(ACLActionSchema).array(),
        'teamOwnMembership?': type(ACLActionSchema).array(),
        'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
        'token?': type(ACLActionSchema).array(),
        'usage?': type(ACLActionSchema).array(),
        'user?': type(ACLActionSchema).array(),
        'userConnection?': type(ACLActionSchema).array(),
        'webAnalytics?': type(ACLActionSchema).array(),
        'webhook?': type(ACLActionSchema).array(),
        'webhook-event?': type(ACLActionSchema).array(),
      }),
      'protectionBypass?': type({ '[string]': 'string' }).describe(
        'Construct a type with a set of properties K of type T',
      ),
      'publicSource?': 'boolean | null',
      'rootDirectory?': 'string | null',
      'serverlessFunctionRegion?': 'string | null',
      'skipGitConnectDuringLink?': 'boolean',
      'sourceFilesOutsideRootDirectory?': 'boolean',
      'ssoProtection?': type(type({ deploymentType: "'preview' | 'all'" })).or('null'),
      'targets?': type({
        '[string]': type('string').describe("An object containing the deployment's metadata"),
      }).describe("An object containing the deployment's metadata"),
      'transferCompletedAt?': 'number',
      'transferStartedAt?': 'number',
      'transferToAccountId?': 'string',
      'transferredFromAccountId?': 'string',
      'updatedAt?': 'number',
    })['~standard'],
  },
})

export const deleteV9ProjectsIdOrNameHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
})

export const patchV9ProjectsIdOrNameHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'autoExposeSystemEnvs?': 'boolean',
      'buildCommand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The build command for this project. When `null` is used this value will be automatically detected',
        ),
      'commandForIgnoringBuildStep?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      ).or('null'),
      'devCommand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The dev command for this project. When `null` is used this value will be automatically detected',
        ),
      'directoryListing?': 'boolean',
      'enablePreviewFeedback?': type('boolean | null').describe(
        'Opt-in to Preview comments on the project level',
      ),
      'framework?': type(
        type.enumerated(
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
        ),
      )
        .or('null')
        .describe(
          'The framework that is being used for this project. When `null` is used no framework is selected',
        ),
      'gitForkProtection?': type('boolean').describe(
        "Specifies whether PRs from Git forks should require a team member's authorization before it can be deployed",
      ),
      'installCommand?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The install command for this project. When `null` is used this value will be automatically detected',
        ),
      'name?': type('string')
        .and(/^[a-z0-9]([a-z0-9]|-[a-z0-9])*$/)
        .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
        .describe('The desired name for the project'),
      'nodeVersion?': "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
      'outputDirectory?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The output directory of the project. When `null` is used this value will be automatically detected',
        ),
      'passwordProtection?': type(
        type({
          deploymentType: type("'all' | 'preview'").describe(
            'Specify if the password will apply to every Deployment Target or just Preview',
          ),
          'password?': type(
            type('string').narrow(
              (data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'),
            ),
          )
            .or('null')
            .describe('The password that will be used to protect Project Deployments'),
          '+': 'reject',
        }),
      )
        .or('null')
        .describe('Allows to protect project deployments with a password'),
      'publicSource?': type('boolean | null').describe(
        'Specifies whether the source code and logs of the deployments for this project should be public or not',
      ),
      'rootDirectory?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
        ),
      )
        .or('null')
        .describe(
          'The name of a directory or relative path to the source code of your project. When `null` is used it will default to the project root',
        ),
      'serverlessFunctionRegion?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters'),
        ),
      )
        .or('null')
        .describe('The region to deploy Serverless Functions in this project'),
      'skipGitConnectDuringLink?': type('boolean').describe(
        'Opts-out of the message prompting a CLI user to connect a Git repository in `vercel link`.',
      ),
      'sourceFilesOutsideRootDirectory?': type('boolean').describe(
        'Indicates if there are source files outside of the root directory',
      ),
      'ssoProtection?': type(
        type({
          deploymentType: type("'all' | 'preview'").describe(
            'Specify if the Vercel Authentication (SSO Protection) will apply to every Deployment Target or just Preview',
          ),
          '+': 'reject',
        }),
      )
        .or('null')
        .describe(
          'Ensures visitors to your Preview Deployments are logged into Vercel and have a minimum of Viewer access on your team',
        ),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      accountId: 'string',
      'analytics?': type({
        canceledAt: 'number | null',
        disabledAt: 'number',
        enabledAt: 'number',
        id: 'string',
        'paidAt?': 'number',
        'sampleRatePercent?': 'number | null',
        'spendLimitInDollars?': 'number | null',
      }),
      'autoExposeSystemEnvs?': 'boolean',
      'buildCommand?': 'string | null',
      'commandForIgnoringBuildStep?': 'string | null',
      'connectConfigurationId?': 'string | null',
      'createdAt?': 'number',
      'devCommand?': 'string | null',
      directoryListing: 'boolean',
      'enablePreviewFeedback?': 'boolean | null',
      'env?': type(
        type({
          'configurationId?': 'string | null',
          'createdAt?': 'number',
          'createdBy?': 'string | null',
          'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
          'edgeConfigId?': 'string | null',
          'edgeConfigTokenId?': 'string | null',
          'gitBranch?': 'string',
          'id?': 'string',
          key: 'string',
          'target?': type(
            type("'production' | 'preview' | 'development' | 'preview' | 'development'").array(),
          ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
          type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
          'updatedAt?': 'number',
          'updatedBy?': 'string | null',
          value: 'string',
        }),
      ).array(),
      'framework?': type(
        type.enumerated(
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
        ),
      ).or('null'),
      'gitForkProtection?': 'boolean',
      'hasFloatingAliases?': 'boolean',
      id: 'string',
      'installCommand?': 'string | null',
      'lastRollbackTarget?': type(
        type({
          fromDeploymentId: 'string',
          jobStatus: "'succeeded' | 'failed' | 'skipped' | 'pending' | 'in-progress'",
          requestedAt: 'number',
          toDeploymentId: 'string',
        }),
      ).or('null'),
      'latestDeployments?': type(
        type({
          'alias?': 'string[]',
          'aliasAssigned?': 'number | boolean | null',
          'aliasError?': type(type({ code: 'string', message: 'string' })).or('null'),
          'aliasFinal?': 'string | null',
          'automaticAliases?': 'string[]',
          'buildingAt?': 'number',
          'builds?': type(type({ 'dest?': 'string', 'src?': 'string', use: 'string' })).array(),
          'checksConclusion?': "'succeeded' | 'failed' | 'skipped' | 'canceled'",
          'checksState?': "'registered' | 'running' | 'completed'",
          createdAt: 'number',
          createdIn: 'string',
          creator: type(
            type({
              email: 'string',
              'githubLogin?': 'string',
              'gitlabLogin?': 'string',
              uid: 'string',
              username: 'string',
            }),
          ).or('null'),
          deploymentHostname: 'string',
          'forced?': 'boolean',
          id: 'string',
          'meta?': type({ '[string]': 'string' }).describe(
            'Construct a type with a set of properties K of type T',
          ),
          'monorepoManager?': 'string | null',
          name: 'string',
          plan: "'hobby' | 'enterprise' | 'pro' | 'oss'",
          'previewCommentsEnabled?': type('boolean').describe(
            'Whether or not preview comments are enabled for the deployment',
          ),
          private: 'boolean',
          'readyAt?': 'number',
          readyState: "'BUILDING' | 'ERROR' | 'INITIALIZING' | 'QUEUED' | 'READY' | 'CANCELED'",
          'requestedAt?': 'number',
          'target?': 'string | null',
          'teamId?': 'string | null',
          type: "'LAMBDAS'",
          url: 'string',
          userId: 'string',
          'withCache?': 'boolean',
        }),
      ).array(),
      'link?': type(
        type(
          type({
            'createdAt?': 'number',
            deployHooks: type(
              type({
                'createdAt?': 'number',
                id: 'string',
                name: 'string',
                ref: 'string',
                url: 'string',
              }),
            ).array(),
            'gitCredentialId?': 'string',
            'org?': 'string',
            'productionBranch?': 'string',
            'repo?': 'string',
            'repoId?': 'number',
            'sourceless?': 'boolean',
            'type?': "'github'",
            'updatedAt?': 'number',
          }),
        ).or(
          type({
            'createdAt?': 'number',
            deployHooks: type(
              type({
                'createdAt?': 'number',
                id: 'string',
                name: 'string',
                ref: 'string',
                url: 'string',
              }),
            ).array(),
            'gitCredentialId?': 'string',
            'productionBranch?': 'string',
            'projectId?': 'string',
            'projectName?': 'string',
            'projectNameWithNamespace?': 'string',
            'projectNamespace?': 'string',
            'projectUrl?': 'string',
            'sourceless?': 'boolean',
            'type?': "'gitlab'",
            'updatedAt?': 'number',
          }),
        ),
      ).or(
        type({
          'createdAt?': 'number',
          deployHooks: type(
            type({
              'createdAt?': 'number',
              id: 'string',
              name: 'string',
              ref: 'string',
              url: 'string',
            }),
          ).array(),
          'gitCredentialId?': 'string',
          'name?': 'string',
          'owner?': 'string',
          'productionBranch?': 'string',
          'slug?': 'string',
          'sourceless?': 'boolean',
          'type?': "'bitbucket'",
          'updatedAt?': 'number',
          'uuid?': 'string',
          'workspaceUuid?': 'string',
        }),
      ),
      'live?': 'boolean',
      name: 'string',
      nodeVersion: "'18.x' | '16.x' | '14.x' | '12.x' | '10.x'",
      'outputDirectory?': 'string | null',
      'passwordProtection?': type(type({ deploymentType: "'all' | 'preview'" })).or('null'),
      'permissions?': type({
        'Monitoring?': type(ACLActionSchema).array(),
        'aliasGlobal?': type(ACLActionSchema).array(),
        'aliasProject?': type(ACLActionSchema).array(),
        'aliasProtectionBypass?': type(ACLActionSchema).array(),
        'analytics?': type(ACLActionSchema).array(),
        'analyticsSampling?': type(ACLActionSchema).array(),
        'analyticsUsage?': type(ACLActionSchema).array(),
        'auditLog?': type(ACLActionSchema).array(),
        'awsBillingIntegration?': type(ACLActionSchema).array(),
        'billingAddress?': type(ACLActionSchema).array(),
        'billingInformation?': type(ACLActionSchema).array(),
        'billingInvoice?': type(ACLActionSchema).array(),
        'billingInvoiceEmailRecipient?': type(ACLActionSchema).array(),
        'billingInvoiceLanguage?': type(ACLActionSchema).array(),
        'billingPlan?': type(ACLActionSchema).array(),
        'billingPurchaseOrder?': type(ACLActionSchema).array(),
        'billingTaxId?': type(ACLActionSchema).array(),
        'cacheArtifact?': type(ACLActionSchema).array(),
        'cacheArtifactUsageEvent?': type(ACLActionSchema).array(),
        'concurrentBuilds?': type(ACLActionSchema).array(),
        'connect?': type(ACLActionSchema).array(),
        'connectConfiguration?': type(ACLActionSchema).array(),
        'connectConfigurationLink?': type(ACLActionSchema).array(),
        'deployment?': type(ACLActionSchema).array(),
        'deploymentCheck?': type(ACLActionSchema).array(),
        'deploymentCheckPreview?': type(ACLActionSchema).array(),
        'deploymentPreview?': type(ACLActionSchema).array(),
        'deploymentPrivate?': type(ACLActionSchema).array(),
        'deploymentProductionGit?': type(ACLActionSchema).array(),
        'deploymentRollback?': type(ACLActionSchema).array(),
        'domain?': type(ACLActionSchema).array(),
        'domainAcceptDelegation?': type(ACLActionSchema).array(),
        'domainAuthCodes?': type(ACLActionSchema).array(),
        'domainCertificate?': type(ACLActionSchema).array(),
        'domainCheckConfig?': type(ACLActionSchema).array(),
        'domainMove?': type(ACLActionSchema).array(),
        'domainPurchase?': type(ACLActionSchema).array(),
        'domainRecord?': type(ACLActionSchema).array(),
        'domainTransferIn?': type(ACLActionSchema).array(),
        'edgeConfig?': type(ACLActionSchema).array(),
        'edgeConfigItem?': type(ACLActionSchema).array(),
        'edgeConfigToken?': type(ACLActionSchema).array(),
        'endpointVerification?': type(ACLActionSchema).array(),
        'event?': type(ACLActionSchema).array(),
        'fileUpload?': type(ACLActionSchema).array(),
        'gitRepository?': type(ACLActionSchema).array(),
        'integration?': type(ACLActionSchema).array(),
        'integrationConfiguration?': type(ACLActionSchema).array(),
        'integrationConfigurationProjects?': type(ACLActionSchema).array(),
        'integrationConfigurationTransfer?': type(ACLActionSchema).array(),
        'integrationVercelConfigurationOverride?': type(ACLActionSchema).array(),
        'job?': type(ACLActionSchema).array(),
        'logDrain?': type(ACLActionSchema).array(),
        'monitoringChart?': type(ACLActionSchema).array(),
        'monitoringQuery?': type(ACLActionSchema).array(),
        'notificationDomainConfiguration?': type(ACLActionSchema).array(),
        'notificationDomainExpire?': type(ACLActionSchema).array(),
        'notificationDomainMoved?': type(ACLActionSchema).array(),
        'notificationDomainPurchase?': type(ACLActionSchema).array(),
        'notificationDomainRenewal?': type(ACLActionSchema).array(),
        'notificationDomainTransfer?': type(ACLActionSchema).array(),
        'notificationDomainUnverified?': type(ACLActionSchema).array(),
        'notificationPaymentFailed?': type(ACLActionSchema).array(),
        'notificationSpendCap?': type(ACLActionSchema).array(),
        'notificationUsageAlert?': type(ACLActionSchema).array(),
        'openTelemetryEndpoint?': type(ACLActionSchema).array(),
        'passwordProtection?': type(ACLActionSchema).array(),
        'paymentMethod?': type(ACLActionSchema).array(),
        'permissions?': type(ACLActionSchema).array(),
        'previewDeploymentSuffix?': type(ACLActionSchema).array(),
        'proTrialOnboarding?': type(ACLActionSchema).array(),
        'project?': type(ACLActionSchema).array(),
        'projectDeploymentHook?': type(ACLActionSchema).array(),
        'projectDomain?': type(ACLActionSchema).array(),
        'projectDomainMove?': type(ACLActionSchema).array(),
        'projectEnvVars?': type(ACLActionSchema).array(),
        'projectEnvVarsProduction?': type(ACLActionSchema).array(),
        'projectEnvVarsUnownedByIntegration?': type(ACLActionSchema).array(),
        'projectIntegrationConfiguration?': type(ACLActionSchema).array(),
        'projectLink?': type(ACLActionSchema).array(),
        'projectMember?': type(ACLActionSchema).array(),
        'projectProductionBranch?': type(ACLActionSchema).array(),
        'projectProtectionBypass?': type(ACLActionSchema).array(),
        'projectTransfer?': type(ACLActionSchema).array(),
        'rateLimit?': type(ACLActionSchema).array(),
        'redis?': type(ACLActionSchema).array(),
        'remoteCaching?': type(ACLActionSchema).array(),
        'samlConfig?': type(ACLActionSchema).array(),
        'secret?': type(ACLActionSchema).array(),
        'sensitiveEnvironmentVariablePolicy?': type(ACLActionSchema).array(),
        'sharedEnvVars?': type(ACLActionSchema).array(),
        'sharedEnvVarsProduction?': type(ACLActionSchema).array(),
        'spendCapConfiguration?': type(ACLActionSchema).array(),
        'spendCapState?': type(ACLActionSchema).array(),
        'supportCase?': type(ACLActionSchema).array(),
        'supportCaseComment?': type(ACLActionSchema).array(),
        'team?': type(ACLActionSchema).array(),
        'teamAccessRequest?': type(ACLActionSchema).array(),
        'teamFellowMembership?': type(ACLActionSchema).array(),
        'teamInvite?': type(ACLActionSchema).array(),
        'teamInviteCode?': type(ACLActionSchema).array(),
        'teamJoin?': type(ACLActionSchema).array(),
        'teamOwnMembership?': type(ACLActionSchema).array(),
        'teamOwnMembershipDisconnectSAML?': type(ACLActionSchema).array(),
        'token?': type(ACLActionSchema).array(),
        'usage?': type(ACLActionSchema).array(),
        'user?': type(ACLActionSchema).array(),
        'userConnection?': type(ACLActionSchema).array(),
        'webAnalytics?': type(ACLActionSchema).array(),
        'webhook?': type(ACLActionSchema).array(),
        'webhook-event?': type(ACLActionSchema).array(),
      }),
      'protectionBypass?': type({ '[string]': 'string' }).describe(
        'Construct a type with a set of properties K of type T',
      ),
      'publicSource?': 'boolean | null',
      'rootDirectory?': 'string | null',
      'serverlessFunctionRegion?': 'string | null',
      'skipGitConnectDuringLink?': 'boolean',
      'sourceFilesOutsideRootDirectory?': 'boolean',
      'ssoProtection?': type(type({ deploymentType: "'all' | 'preview'" })).or('null'),
      'targets?': type({
        '[string]': type('string').describe("An object containing the deployment's metadata"),
      }).describe("An object containing the deployment's metadata"),
      'transferCompletedAt?': 'number',
      'transferStartedAt?': 'number',
      'transferToAccountId?': 'string',
      'transferredFromAccountId?': 'string',
      'updatedAt?': 'number',
    })['~standard'],
  },
})

export const getV9ProjectsIdOrNameDomainsHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('unknown')
        .pipe((data, ctx) => {
          for (const branch of [
            type('string'),
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ]) {
            const out = branch(data)
            if (!(out instanceof type.errors)) return out
          }
          return ctx.error('one of the members')
        })
        .describe('The unique project identifier or the project name'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'production?': type("'true' | 'false'").describe(
        'Filters only production domains when set to `true`.',
      ),
      'gitBranch?': type('string').describe('Filters domains based on specific branch.'),
      'redirects?': type("'true' | 'false'").describe(
        'Excludes redirect project domains when \\"false\\". Includes redirect project domains when \\"true\\" (default).',
      ),
      'redirect?': type('string').describe('Filters domains based on their redirect target.'),
      'verified?': type("'true' | 'false'").describe(
        'Filters domains based on their verification status.',
      ),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Maximum number of domains to list from a request (max 100).'),
      'since?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get domains created after this JavaScript timestamp.'),
      'until?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .describe('Get domains created before this JavaScript timestamp.'),
      'order?': type("'ASC' | 'DESC'").describe('Domains sort order by createdAt'),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type({
      domains: type(
        type({
          apexName: 'string',
          'createdAt?': 'number',
          'gitBranch?': 'string | null',
          name: 'string',
          projectId: 'string',
          'redirect?': 'string | null',
          'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
          'updatedAt?': 'number',
          'verification?': type(
            type({ domain: 'string', reason: 'string', type: 'string', value: 'string' }).describe(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          )
            .array()
            .describe(
              'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
            ),
          verified: type('boolean').describe(
            '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
          ),
        }),
      ).array(),
      pagination: PaginationSchema,
    })['~standard'],
  },
})

export const postV9ProjectsIdOrNameDomainsHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gitBranch?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      )
        .or('null')
        .describe('Git branch to link the project domain'),
      name: type('string').describe('The project domain name'),
      'redirect?': type('string | null').describe('Target destination domain for redirect'),
      'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
        'Status code for domain redirect',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      apexName: 'string',
      'createdAt?': 'number',
      'gitBranch?': 'string | null',
      name: 'string',
      projectId: 'string',
      'redirect?': 'string | null',
      'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
      'updatedAt?': 'number',
      'verification?': type(
        type({ domain: 'string', reason: 'string', type: 'string', value: 'string' }).describe(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      )
        .array()
        .describe(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      verified: type('boolean').describe(
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
      ),
    })['~standard'],
  },
})

export const getV9ProjectsIdOrNameDomainsDomainHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
      domain: type('string').describe('The project domain name'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      apexName: 'string',
      'createdAt?': 'number',
      'gitBranch?': 'string | null',
      name: 'string',
      projectId: 'string',
      'redirect?': 'string | null',
      'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
      'updatedAt?': 'number',
      'verification?': type(
        type({ domain: 'string', reason: 'string', type: 'string', value: 'string' }).describe(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      )
        .array()
        .describe(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      verified: type('boolean').describe(
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
      ),
    })['~standard'],
  },
})

export const deleteV9ProjectsIdOrNameDomainsDomainHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
      domain: type('string').describe('The project domain name'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const patchV9ProjectsIdOrNameDomainsDomainHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
      domain: type('string').describe('The project domain name'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gitBranch?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      )
        .or('null')
        .describe('Git branch to link the project domain'),
      'redirect?': type('string | null').describe('Target destination domain for redirect'),
      'redirectStatusCode?': type('301 | 302 | 307 | 308 | null').describe(
        'Status code for domain redirect',
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      apexName: 'string',
      'createdAt?': 'number',
      'gitBranch?': 'string | null',
      name: 'string',
      projectId: 'string',
      'redirect?': 'string | null',
      'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
      'updatedAt?': 'number',
      'verification?': type(
        type({ domain: 'string', reason: 'string', type: 'string', value: 'string' }).describe(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      )
        .array()
        .describe(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      verified: type('boolean').describe(
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
      ),
    })['~standard'],
  },
})

export const postV9ProjectsIdOrNameDomainsDomainVerifyHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
      domain: type('string').describe('The domain name you want to verify'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type({
      apexName: 'string',
      'createdAt?': 'number',
      'gitBranch?': 'string | null',
      name: 'string',
      projectId: 'string',
      'redirect?': 'string | null',
      'redirectStatusCode?': '307 | 301 | 302 | 308 | null',
      'updatedAt?': 'number',
      'verification?': type(
        type({ domain: 'string', reason: 'string', type: 'string', value: 'string' }).describe(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      )
        .array()
        .describe(
          'A list of verification challenges, one of which must be completed to verify the domain for use on the project. After the challenge is complete `POST /projects/:idOrName/domains/:domain/verify` to verify the domain. Possible challenges: - If `verification.type = TXT` the `verification.domain` will be checked for a TXT record matching `verification.value`.',
        ),
      verified: type('boolean').describe(
        '`true` if the domain is verified for use with the project. If `false` it will not be used as an alias on this project until the challenge in `verification` is completed.',
      ),
    })['~standard'],
  },
})

export const getV9ProjectsIdOrNameEnvHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'gitBranch?': type('string')
        .narrow((data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'))
        .describe('If defined, the git branch of the environment variable to filter the results'),
      'decrypt?': type("'true' | 'false'").describe(
        'If true, the environment variable value will be decrypted',
      ),
      'source?': type('string').describe('The source that is calling the endpoint.'),
      'teamId?': 'string',
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type({
          'configurationId?': 'string | null',
          'createdAt?': 'number',
          'createdBy?': 'string | null',
          'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
          'edgeConfigId?': 'string | null',
          'edgeConfigTokenId?': 'string | null',
          'gitBranch?': 'string',
          'id?': 'string',
          'key?': 'string',
          'system?': 'boolean',
          'target?': type(
            type("'production' | 'preview' | 'development' | 'preview' | 'development'").array(),
          ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
          'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
          'updatedAt?': 'number',
          'updatedBy?': 'string | null',
          'value?': 'string',
        }),
      ).or(
        type({
          envs: type(
            type({
              'configurationId?': 'string | null',
              'createdAt?': 'number',
              'createdBy?': 'string | null',
              'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
              'edgeConfigId?': 'string | null',
              'edgeConfigTokenId?': 'string | null',
              'gitBranch?': 'string',
              'id?': 'string',
              'key?': 'string',
              'system?': 'boolean',
              'target?': type(
                type(
                  "'production' | 'preview' | 'development' | 'preview' | 'development'",
                ).array(),
              ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
              'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
              'updatedAt?': 'number',
              'updatedBy?': 'string | null',
              'value?': 'string',
            }),
          ).array(),
          pagination: PaginationSchema,
        }),
      ),
    ).or(
      type({
        envs: type(
          type({
            'configurationId?': 'string | null',
            'createdAt?': 'number',
            'createdBy?': 'string | null',
            'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
            'edgeConfigId?': 'string | null',
            'edgeConfigTokenId?': 'string | null',
            'gitBranch?': 'string',
            'id?': 'string',
            'key?': 'string',
            'system?': 'boolean',
            'target?': type(
              type("'production' | 'preview' | 'development' | 'preview' | 'development'").array(),
            ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
            'type?': "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
            'updatedAt?': 'number',
            'updatedBy?': 'string | null',
            'value?': 'string',
          }),
        ).array(),
      }).describe('The list of environment variables for the given project'),
    )['~standard'],
  },
})

export const deleteV9ProjectsIdOrNameEnvIdHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
      id: type('string').describe('The unique environment variable identifier'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(
        type(
          type({
            'configurationId?': 'string | null',
            'createdAt?': 'number',
            'createdBy?': 'string | null',
            'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
            'edgeConfigId?': 'string | null',
            'edgeConfigTokenId?': 'string | null',
            'gitBranch?': 'string',
            'id?': 'string',
            key: 'string',
            'target?': type(
              type(
                "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
              ).array(),
            ).or(
              "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
            ),
            type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
            'updatedAt?': 'number',
            'updatedBy?': 'string | null',
            value: 'string',
          }),
        ).array(),
      ).or(
        type({
          'configurationId?': 'string | null',
          'createdAt?': 'number',
          'createdBy?': 'string | null',
          'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
          'edgeConfigId?': 'string | null',
          'edgeConfigTokenId?': 'string | null',
          'gitBranch?': 'string',
          'id?': 'string',
          key: 'string',
          'system?': 'boolean',
          'target?': type(
            type(
              "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
            ).array(),
          ).or(
            "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
          ),
          type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
          'updatedAt?': 'number',
          'updatedBy?': 'string | null',
          value: 'string',
        }),
      ),
    ).or(
      type({
        'configurationId?': 'string | null',
        'createdAt?': 'number',
        'createdBy?': 'string | null',
        'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
        'edgeConfigId?': 'string | null',
        'edgeConfigTokenId?': 'string | null',
        'gitBranch?': 'string',
        'id?': 'string',
        key: 'string',
        'target?': type(
          type(
            "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
          ).array(),
        ).or(
          "'production' | 'preview' | 'development' | 'preview' | 'development' | 'preview' | 'development'",
        ),
        type: "'secret' | 'system' | 'encrypted' | 'plain' | 'sensitive'",
        'updatedAt?': 'number',
        'updatedBy?': 'string | null',
        value: 'string',
      }),
    )['~standard'],
  },
})

export const patchV9ProjectsIdOrNameEnvIdHandler = defineHandler({
  param: {
    '~standard': type({
      idOrName: type('string').describe('The unique project identifier or the project name'),
      id: type('string').describe('The unique environment variable identifier'),
    })['~standard'],
  },
  query: { '~standard': type({ 'teamId?': 'string' })['~standard'] },
  json: {
    '~standard': type({
      'gitBranch?': type(
        type('string').narrow(
          (data, ctx) => [...data].length <= 250 || ctx.mustBe('at most 250 characters'),
        ),
      )
        .or('null')
        .describe('The git branch of the environment variable'),
      'key?': type('string').describe('The name of the environment variable'),
      'target?': type(
        type.enumerated(
          'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Productio',
          'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Previe',
          'mport("/vercel/path0/utils/env-variable-util/types").EnvTarget.Developmen',
        ),
      )
        .array()
        .describe('The target environment of the environment variable'),
      'type?': type("'system' | 'secret' | 'encrypted' | 'plain' | 'sensitive'").describe(
        'The type of environment variable',
      ),
      'value?': type('string').describe('The value of the environment variable'),
      '+': 'reject',
    })['~standard'],
  },
  response: {
    '~standard': type({
      'configurationId?': 'string | null',
      'createdAt?': 'number',
      'createdBy?': 'string | null',
      'decrypted?': type('boolean').describe('Whether `value` is decrypted.'),
      'edgeConfigId?': 'string | null',
      'edgeConfigTokenId?': 'string | null',
      'gitBranch?': 'string',
      'id?': 'string',
      key: 'string',
      'target?': type(
        type("'production' | 'preview' | 'development' | 'preview' | 'development'").array(),
      ).or("'production' | 'preview' | 'development' | 'preview' | 'development'"),
      type: "'system' | 'encrypted' | 'plain' | 'sensitive' | 'secret'",
      'updatedAt?': 'number',
      'updatedBy?': 'string | null',
      value: 'string',
    })['~standard'],
  },
})
