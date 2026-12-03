import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const AccountSchema = Schema.Struct({
  childLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Link to the list of web properties for this account.',
      }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#webproperties')),
    ).annotate({ description: 'Type of the child link. Its value is "analytics#webproperties".' }),
  }).annotate({
    description:
      'Child link for an account entry. Points to the list of web properties for this account.',
  }),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the account was created.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#account')),
  ).annotate({ description: 'Resource type for Analytics account.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Account name.' })),
  permissions: Schema.optionalKey(
    Schema.Struct({
      effective: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'All the permissions that the user has for this account. These include any implied permissions (e.g., EDIT implies VIEW).',
          readOnly: true,
        }),
      ),
    }).annotate({ description: 'Permissions the user has for this account.' }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'Link for this account.' })),
  starred: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether this account is starred or not.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the account was last modified.' }),
  ),
}).annotate({ description: 'JSON template for Analytics account entry.' })

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountRefSchema = Schema.Struct({
  href: Schema.optionalKey(Schema.String.annotate({ description: 'Link for this account.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#accountRef')),
  ).annotate({ description: 'Analytics account reference.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Account name.' })),
}).annotate({ description: 'JSON template for a linked account.' })

export type AccountRef = Schema.Schema.Type<typeof AccountRefSchema>

export const ProfileSummarySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'View (profile) ID.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#profileSummary')),
  ).annotate({ description: 'Resource type for Analytics ProfileSummary.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'View (profile) name.' })),
  starred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this view (profile) is starred or not.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'View (Profile) type. Supported types: WEB or APP.' }),
  ),
}).annotate({
  description:
    'JSON template for an Analytics ProfileSummary. ProfileSummary returns basic information (i.e., summary) for a profile.',
})

export type ProfileSummary = Schema.Schema.Type<typeof ProfileSummarySchema>

export const WebPropertySummarySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Web property ID of the form UA-XXXXX-YY.' }),
  ),
  internalWebPropertyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal ID for this web property.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#webPropertySummary')),
  ).annotate({ description: 'Resource type for Analytics WebPropertySummary.' }),
  level: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Web property name.' })),
  profiles: Schema.optionalKey(
    Schema.Array(ProfileSummarySchema).annotate({
      description: 'List of profiles under this web property.',
    }),
  ),
  starred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this web property is starred or not.',
    }),
  ),
  websiteUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Website url for this web property.' }),
  ),
}).annotate({
  description:
    'JSON template for an Analytics WebPropertySummary. WebPropertySummary returns basic information (i.e., summary) for a web property.',
})

export type WebPropertySummary = Schema.Schema.Type<typeof WebPropertySummarySchema>

export const AccountSummarySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#accountSummary')),
  ).annotate({ description: 'Resource type for Analytics AccountSummary.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Account name.' })),
  starred: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Indicates whether this account is starred or not.' }),
  ),
  webProperties: Schema.optionalKey(
    Schema.Array(WebPropertySummarySchema).annotate({
      description: 'List of web properties under this account.',
    }),
  ),
}).annotate({
  description:
    'JSON template for an Analytics AccountSummary. An AccountSummary is a lightweight tree comprised of properties/profiles.',
})

export type AccountSummary = Schema.Schema.Type<typeof AccountSummarySchema>

export const AccountSummariesSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(AccountSummarySchema).annotate({ description: 'A list of AccountSummaries.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#accountSummaries')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to next page for this AccountSummary collection.',
    }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to previous page for this AccountSummary collection.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'An AccountSummary collection lists a summary of accounts, properties and views (profiles) to which the user has access. Each resource in the collection corresponds to a single AccountSummary.',
})

export type AccountSummaries = Schema.Schema.Type<typeof AccountSummariesSchema>

export const ProfileSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID to which this view (profile) belongs.' }),
  ),
  botFilteringEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether bot filtering is enabled for this view (profile).',
    }),
  ),
  childLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({ description: 'Link to the list of goals for this view (profile).' }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#goals')),
    ).annotate({ description: 'Value is "analytics#goals".' }),
  }).annotate({
    description:
      'Child link for this view (profile). Points to the list of goals for this view (profile).',
  }),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this view (profile) was created.', readOnly: true }),
  ),
  currency: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
    }),
  ),
  defaultPage: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default page for this view (profile).' }),
  ),
  eCommerceTracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether ecommerce tracking is enabled for this view (profile).',
    }),
  ),
  enhancedECommerceTracking: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
    }),
  ),
  excludeQueryParameters: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The query parameters that are excluded from this view (profile).',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'View (Profile) ID.' })),
  internalWebPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal ID for the web property to which this view (profile) belongs.',
      readOnly: true,
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
  ).annotate({ description: 'Resource type for Analytics view (profile).', readOnly: true }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this view (profile).' })),
  parentLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Link to the web property to which this view (profile) belongs.',
      }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
    ).annotate({ description: 'Value is "analytics#webproperty".' }),
  }).annotate({
    description:
      'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
  }),
  permissions: Schema.optionalKey(
    Schema.Struct({
      effective: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
          readOnly: true,
        }),
      ),
    }).annotate({ description: 'Permissions the user has for this view (profile).' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for this view (profile).', readOnly: true }),
  ),
  siteSearchCategoryParameters: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Site search category parameters for this view (profile).',
    }),
  ),
  siteSearchQueryParameters: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The site search query parameters for this view (profile).',
    }),
  ),
  starred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this view (profile) is starred or not.',
    }),
  ),
  stripSiteSearchCategoryParameters: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
    }),
  ),
  stripSiteSearchQueryParameters: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'View (Profile) type. Supported types: WEB or APP.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this view (profile) was last modified.', readOnly: true }),
  ),
  webPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
      readOnly: true,
    }),
  ),
  websiteUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Website URL for this view (profile).' }),
  ),
}).annotate({ description: 'JSON template for an Analytics view (profile).' })

export type Profile = Schema.Schema.Type<typeof ProfileSchema>

export const WebpropertySchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID to which this web property belongs.' }),
  ),
  childLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Link to the list of views (profiles) for this web property.',
      }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#profiles')),
    ).annotate({ description: 'Type of the parent link. Its value is "analytics#profiles".' }),
  }).annotate({
    description:
      'Child link for this web property. Points to the list of views (profiles) for this web property.',
  }),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this web property was created.', readOnly: true }),
  ),
  dataRetentionResetOnNewActivity: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
    }),
  ),
  dataRetentionTtl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
    }),
  ),
  defaultProfileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Default view (profile) ID.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Web property ID of the form UA-XXXXX-YY.' }),
  ),
  industryVertical: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The industry vertical/category selected for this web property.',
    }),
  ),
  internalWebPropertyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal ID for this web property.', readOnly: true }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
  ).annotate({ description: 'Resource type for Analytics WebProperty.', readOnly: true }),
  level: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Level for this web property. Possible values are STANDARD or PREMIUM.',
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this web property.' })),
  parentLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({ description: 'Link to the account for this web property.' }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#account')),
    ).annotate({ description: 'Type of the parent link. Its value is "analytics#account".' }),
  }).annotate({
    description:
      'Parent link for this web property. Points to the account to which this web property belongs.',
  }),
  permissions: Schema.optionalKey(
    Schema.Struct({
      effective: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
          readOnly: true,
        }),
      ),
    }).annotate({ description: 'Permissions the user has for this web property.' }),
  ),
  profileCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'View (Profile) count for this web property.',
      readOnly: true,
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for this web property.', readOnly: true }),
  ),
  starred: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Indicates whether this web property is starred or not.',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this web property was last modified.', readOnly: true }),
  ),
  websiteUrl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Website url for this web property.' }),
  ),
}).annotate({ description: 'JSON template for an Analytics web property.' })

export type Webproperty = Schema.Schema.Type<typeof WebpropertySchema>

export const AccountTicketSchema = Schema.Struct({
  account: Schema.optionalKey(AccountSchema.annotate({ description: 'Account for this ticket.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ticket ID used to access the account ticket.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#accountTicket')),
  ).annotate({ description: 'Resource type for account ticket.' }),
  profile: Schema.optionalKey(
    ProfileSchema.annotate({ description: 'View (Profile) for the account.' }),
  ),
  redirectUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
    }),
  ),
  webproperty: Schema.optionalKey(
    WebpropertySchema.annotate({ description: 'Web property for the account.' }),
  ),
}).annotate({
  description:
    'JSON template for an Analytics account ticket. The account ticket consists of the ticket ID and the basic information for the account, property and profile.',
})

export type AccountTicket = Schema.Schema.Type<typeof AccountTicketSchema>

export const AccountTreeRequestSchema = Schema.Struct({
  accountName: Schema.optionalKey(Schema.String),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#accountTreeRequest')),
  ).annotate({ description: 'Resource type for account ticket.' }),
  profileName: Schema.optionalKey(Schema.String),
  timezone: Schema.optionalKey(Schema.String),
  webpropertyName: Schema.optionalKey(Schema.String),
  websiteUrl: Schema.optionalKey(Schema.String),
}).annotate({
  description:
    'JSON template for an Analytics account tree requests. The account tree request is used in the provisioning api to create an account, property, and view (profile). It contains the basic information required to make these fields.',
})

export type AccountTreeRequest = Schema.Schema.Type<typeof AccountTreeRequestSchema>

export const AccountTreeResponseSchema = Schema.Struct({
  account: Schema.optionalKey(AccountSchema.annotate({ description: 'The account created.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#accountTreeResponse')),
  ).annotate({ description: 'Resource type for account ticket.' }),
  profile: Schema.optionalKey(
    ProfileSchema.annotate({ description: 'View (Profile) for the account.' }),
  ),
  webproperty: Schema.optionalKey(
    WebpropertySchema.annotate({ description: 'Web property for the account.' }),
  ),
}).annotate({
  description:
    'JSON template for an Analytics account tree response. The account tree response is used in the provisioning api to return the result of creating an account, property, and view (profile).',
})

export type AccountTreeResponse = Schema.Schema.Type<typeof AccountTreeResponseSchema>

export const AccountsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(AccountSchema).annotate({ description: 'A list of accounts.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#accounts')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Next link for this account collection.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Previous link for this account collection.' }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'An account collection provides a list of Analytics accounts to which a user has access. The account collection is the entry point to all management information. Each resource in the collection corresponds to a single Analytics account.',
})

export type Accounts = Schema.Schema.Type<typeof AccountsSchema>

export const AdWordsAccountSchema = Schema.Struct({
  autoTaggingEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if auto-tagging is enabled on the Google Ads account. Read-only after the insert operation.',
    }),
  ),
  customerId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Customer ID. This field is required when creating a Google Ads link.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#adWordsAccount')),
  ).annotate({ description: 'Resource type for Google Ads account.' }),
}).annotate({ description: 'JSON template for an Google Ads account.' })

export type AdWordsAccount = Schema.Schema.Type<typeof AdWordsAccountSchema>

export const AnalyticsDataimportDeleteUploadDataRequestSchema = Schema.Struct({
  customDataImportUids: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'A list of upload UIDs.' }),
  ),
}).annotate({ description: 'Request template for the delete upload data request.' })

export type AnalyticsDataimportDeleteUploadDataRequest = Schema.Schema.Type<
  typeof AnalyticsDataimportDeleteUploadDataRequestSchema
>

export const ColumnSchema = Schema.Struct({
  attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({ description: 'The name of the attribute.' }),
    ).annotate({ description: 'Map of attribute name and value for this column.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Column id.' })),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('analytics#column'))).annotate(
    { description: 'Resource type for Analytics column.' },
  ),
}).annotate({ description: 'JSON template for a metadata column.' })

export type Column = Schema.Schema.Type<typeof ColumnSchema>

export const ColumnsSchema = Schema.Struct({
  attributeNames: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of attributes names returned by columns.',
    }),
  ),
  etag: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Etag of collection. This etag can be compared with the last response etag to check if response has changed.',
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(ColumnSchema).annotate({ description: 'List of columns for a report type.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#columns')),
  ).annotate({ description: 'Collection type.' }),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Total number of columns returned in the response.',
    }),
  ),
}).annotate({ description: 'Lists columns (dimensions and metrics) for a particular report type.' })

export type Columns = Schema.Schema.Type<typeof ColumnsSchema>

export const CustomDataSourceSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID to which this custom data source belongs.' }),
  ),
  childLink: Schema.optionalKey(
    Schema.Struct({
      href: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Link to the list of daily uploads for this custom data source. Link to the list of uploads for this custom data source.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Value is "analytics#dailyUploads". Value is "analytics#uploads".',
        }),
      ),
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this custom data source was created.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Description of custom data source.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Custom data source ID.' })),
  importBehavior: Schema.optionalKey(Schema.String),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#customDataSource')),
  ).annotate({ description: 'Resource type for Analytics custom data source.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of this custom data source.' }),
  ),
  parentLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Link to the web property to which this custom data source belongs.',
      }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
    ).annotate({ description: 'Value is "analytics#webproperty".' }),
  }).annotate({
    description:
      'Parent link for this custom data source. Points to the web property to which this custom data source belongs.',
  }),
  profilesLinked: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of views (profiles) linked to the custom data source.',
    }),
  ),
  schema: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Collection of schema headers of the custom data source.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for this Analytics custom data source.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Type of the custom data source.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this custom data source was last modified.' }),
  ),
  uploadType: Schema.optionalKey(
    Schema.String.annotate({ description: 'Upload type of the custom data source.' }),
  ),
  webPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Web property ID of the form UA-XXXXX-YY to which this custom data source belongs.',
    }),
  ),
}).annotate({ description: 'JSON template for an Analytics custom data source.' })

export type CustomDataSource = Schema.Schema.Type<typeof CustomDataSourceSchema>

export const CustomDataSourcesSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(CustomDataSourceSchema).annotate({
      description: 'Collection of custom data sources.',
    }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#customDataSources')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to next page for this custom data source collection.',
    }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to previous page for this custom data source collection.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'Lists Analytics custom data sources to which the user has access. Each resource in the collection corresponds to a single Analytics custom data source.',
})

export type CustomDataSources = Schema.Schema.Type<typeof CustomDataSourcesSchema>

export const CustomDimensionSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean indicating whether the custom dimension is active.',
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the custom dimension was created.', readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Custom dimension ID.' })),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the custom dimension.',
      readOnly: true,
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#customDimension')),
  ).annotate({
    description:
      'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
    readOnly: true,
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of the custom dimension.' }),
  ),
  parentLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Link to the property to which the custom dimension belongs.',
      }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
    ).annotate({ description: 'Type of the parent link. Set to "analytics#webproperty".' }),
  }).annotate({
    description:
      'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
  }),
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for the custom dimension', readOnly: true }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the custom dimension was last modified.', readOnly: true }),
  ),
  webPropertyId: Schema.optionalKey(Schema.String.annotate({ description: 'Property ID.' })),
}).annotate({ description: 'JSON template for Analytics Custom Dimension.' })

export type CustomDimension = Schema.Schema.Type<typeof CustomDimensionSchema>

export const CustomDimensionsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(CustomDimensionSchema).annotate({
      description: 'Collection of custom dimensions.',
    }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#customDimensions')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to next page for this custom dimension collection.',
    }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to previous page for this custom dimension collection.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'A custom dimension collection lists Analytics custom dimensions to which the user has access. Each resource in the collection corresponds to a single Analytics custom dimension.',
})

export type CustomDimensions = Schema.Schema.Type<typeof CustomDimensionsSchema>

export const CustomMetricSchema = Schema.Struct({
  accountId: Schema.optionalKey(Schema.String.annotate({ description: 'Account ID.' })),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean indicating whether the custom metric is active.',
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the custom metric was created.', readOnly: true }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Custom metric ID.' })),
  index: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Index of the custom metric.',
      readOnly: true,
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#customMetric')),
  ).annotate({
    description:
      'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
    readOnly: true,
  }),
  max_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Max value of custom metric.' }),
  ),
  min_value: Schema.optionalKey(
    Schema.String.annotate({ description: 'Min value of custom metric.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of the custom metric.' })),
  parentLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Link to the property to which the custom metric belongs.',
      }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#webproperty')),
    ).annotate({ description: 'Type of the parent link. Set to "analytics#webproperty".' }),
  }).annotate({
    description:
      'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
  }),
  scope: Schema.optionalKey(
    Schema.String.annotate({ description: 'Scope of the custom metric: HIT or PRODUCT.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for the custom metric', readOnly: true }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ description: 'Data type of custom metric.' })),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the custom metric was last modified.', readOnly: true }),
  ),
  webPropertyId: Schema.optionalKey(Schema.String.annotate({ description: 'Property ID.' })),
}).annotate({ description: 'JSON template for Analytics Custom Metric.' })

export type CustomMetric = Schema.Schema.Type<typeof CustomMetricSchema>

export const CustomMetricsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(CustomMetricSchema).annotate({ description: 'Collection of custom metrics.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#customMetrics')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to next page for this custom metric collection.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to previous page for this custom metric collection.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'A custom metric collection lists Analytics custom metrics to which the user has access. Each resource in the collection corresponds to a single Analytics custom metric.',
})

export type CustomMetrics = Schema.Schema.Type<typeof CustomMetricsSchema>

export const WebPropertyRefSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID to which this web property belongs.' }),
  ),
  href: Schema.optionalKey(Schema.String.annotate({ description: 'Link for this web property.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Web property ID of the form UA-XXXXX-YY.' }),
  ),
  internalWebPropertyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Internal ID for this web property.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#webPropertyRef')),
  ).annotate({ description: 'Analytics web property reference.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this web property.' })),
}).annotate({ description: 'JSON template for a web property reference.' })

export type WebPropertyRef = Schema.Schema.Type<typeof WebPropertyRefSchema>

export const EntityAdWordsLinkSchema = Schema.Struct({
  adWordsAccounts: Schema.optionalKey(
    Schema.Array(AdWordsAccountSchema).annotate({
      description:
        'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
    }),
  ),
  entity: Schema.optionalKey(
    Schema.Struct({ webPropertyRef: Schema.optionalKey(WebPropertyRefSchema) }).annotate({
      description: 'Web property being linked.',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity Google Ads link ID' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#entityAdWordsLink')),
  ).annotate({ description: 'Resource type for entity Google Ads link.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Name of the link. This field is required when creating a Google Ads link.',
    }),
  ),
  profileIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'IDs of linked Views (Profiles) represented as strings.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL link for this Google Analytics - Google Ads link.',
    }),
  ),
}).annotate({ description: 'JSON template for Analytics Entity Google Ads Link.' })

export type EntityAdWordsLink = Schema.Schema.Type<typeof EntityAdWordsLinkSchema>

export const EntityAdWordsLinksSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(EntityAdWordsLinkSchema).annotate({
      description: 'A list of entity Google Ads links.',
    }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#entityAdWordsLinks')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Next link for this Google Ads link collection.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Previous link for this Google Ads link collection.' }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
}).annotate({
  description:
    'An entity Google Ads link collection provides a list of GA-Google Ads links Each resource in this collection corresponds to a single link.',
})

export type EntityAdWordsLinks = Schema.Schema.Type<typeof EntityAdWordsLinksSchema>

export const ProfileRefSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID to which this view (profile) belongs.' }),
  ),
  href: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for this view (profile).' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'View (Profile) ID.' })),
  internalWebPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal ID for the web property to which this view (profile) belongs.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#profileRef')),
  ).annotate({ description: 'Analytics view (profile) reference.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this view (profile).' })),
  webPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
    }),
  ),
}).annotate({ description: 'JSON template for a linked view (profile).' })

export type ProfileRef = Schema.Schema.Type<typeof ProfileRefSchema>

export const UserRefSchema = Schema.Struct({
  email: Schema.optionalKey(Schema.String.annotate({ description: 'Email ID of this user.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'User ID.' })),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('analytics#userRef'))),
}).annotate({ description: 'JSON template for a user reference.' })

export type UserRef = Schema.Schema.Type<typeof UserRefSchema>

export const EntityUserLinkSchema = Schema.Struct({
  entity: Schema.optionalKey(
    Schema.Struct({
      accountRef: Schema.optionalKey(
        AccountRefSchema.annotate({ description: 'Account for this link.' }),
      ),
      profileRef: Schema.optionalKey(
        ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
      ),
      webPropertyRef: Schema.optionalKey(
        WebPropertyRefSchema.annotate({ description: 'Web property for this link.' }),
      ),
    }).annotate({
      description:
        'Entity for this link. It can be an account, a web property, or a view (profile).',
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity user link ID' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#entityUserLink')),
  ).annotate({ description: 'Resource type for entity user link.' }),
  permissions: Schema.optionalKey(
    Schema.Struct({
      effective: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
          readOnly: true,
        }),
      ),
      local: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description:
            'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
        }),
      ),
    }).annotate({ description: 'Permissions the user has for this entity.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Self link for this resource.' }),
  ),
  userRef: Schema.optionalKey(UserRefSchema.annotate({ description: 'User reference.' })),
}).annotate({
  description:
    'JSON template for an Analytics Entity-User Link. Returns permissions that a user has for an entity.',
})

export type EntityUserLink = Schema.Schema.Type<typeof EntityUserLinkSchema>

export const EntityUserLinksSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(EntityUserLinkSchema).annotate({ description: 'A list of entity user links.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#entityUserLinks')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Next link for this account collection.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Previous link for this account collection.' }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
}).annotate({
  description:
    'An entity user link collection provides a list of Analytics ACL links Each resource in this collection corresponds to a single link.',
})

export type EntityUserLinks = Schema.Schema.Type<typeof EntityUserLinksSchema>

export const ExperimentSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID to which this experiment belongs. This field is read-only.',
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the experiment was created. This field is read-only.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Notes about this experiment.' }),
  ),
  editableInGaUi: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
    }),
  ),
  endTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
    }),
  ),
  equalWeighting: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Experiment ID. Required for patch and update. Disallowed for create.',
    }),
  ),
  internalWebPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Internal ID for the web property to which this experiment belongs. This field is read-only.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#experiment')),
  ).annotate({
    description: 'Resource type for an Analytics experiment. This field is read-only.',
  }),
  minimumExperimentLengthInDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
    }),
  ),
  objectiveMetric: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
    }),
  ),
  optimizationType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
    }),
  ),
  parentLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Link to the view (profile) to which this experiment belongs. This field is read-only.',
      }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
    ).annotate({ description: 'Value is "analytics#profile". This field is read-only.' }),
  }).annotate({
    description:
      'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
  }),
  profileId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'View (Profile) ID to which this experiment belongs. This field is read-only.',
    }),
  ),
  reasonExperimentEnded: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
    }),
  ),
  rewriteVariationUrlsAsOriginal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for this experiment. This field is read-only.' }),
  ),
  servingFramework: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
    }),
  ),
  snippet: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The snippet of code to include on the control page(s). This field is read-only.',
    }),
  ),
  startTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
    }),
  ),
  trafficCoverage: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the experiment was last modified. This field is read-only.' }),
  ),
  variations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
          }),
        ),
        status: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
          }),
        ),
        url: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
          }),
        ),
        weight: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
          }),
        ),
        won: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
          }),
        ),
      }),
    ).annotate({
      description:
        'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
    }),
  ),
  webPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Web property ID to which this experiment belongs. The web property ID is of the form UA-XXXXX-YY. This field is read-only.',
    }),
  ),
  winnerConfidenceLevel: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
    }),
  ),
  winnerFound: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
    }),
  ),
}).annotate({ description: 'JSON template for Analytics experiment resource.' })

export type Experiment = Schema.Schema.Type<typeof ExperimentSchema>

export const ExperimentsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(ExperimentSchema).annotate({ description: 'A list of experiments.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#experiments')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to next page for this experiment collection.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to previous page for this experiment collection.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of resources in the result.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'An experiment collection lists Analytics experiments to which the user has access. Each view (profile) can have a set of experiments. Each resource in the Experiment collection corresponds to a single Analytics experiment.',
})

export type Experiments = Schema.Schema.Type<typeof ExperimentsSchema>

export const FilterExpressionSchema = Schema.Struct({
  caseSensitive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines if the filter is case sensitive.' }),
  ),
  expressionValue: Schema.optionalKey(
    Schema.String.annotate({ description: 'Filter expression value' }),
  ),
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Field to filter. Possible values:  \n- Content and Traffic  \n- PAGE_REQUEST_URI, \n- PAGE_HOSTNAME, \n- PAGE_TITLE, \n- REFERRAL, \n- COST_DATA_URI (Campaign target URL), \n- HIT_TYPE, \n- INTERNAL_SEARCH_TERM, \n- INTERNAL_SEARCH_TYPE, \n- SOURCE_PROPERTY_TRACKING_ID,   \n- Campaign or AdGroup  \n- CAMPAIGN_SOURCE, \n- CAMPAIGN_MEDIUM, \n- CAMPAIGN_NAME, \n- CAMPAIGN_AD_GROUP, \n- CAMPAIGN_TERM, \n- CAMPAIGN_CONTENT, \n- CAMPAIGN_CODE, \n- CAMPAIGN_REFERRAL_PATH,   \n- E-Commerce  \n- TRANSACTION_COUNTRY, \n- TRANSACTION_REGION, \n- TRANSACTION_CITY, \n- TRANSACTION_AFFILIATION (Store or order location), \n- ITEM_NAME, \n- ITEM_CODE, \n- ITEM_VARIATION, \n- TRANSACTION_ID, \n- TRANSACTION_CURRENCY_CODE, \n- PRODUCT_ACTION_TYPE,   \n- Audience/Users  \n- BROWSER, \n- BROWSER_VERSION, \n- BROWSER_SIZE, \n- PLATFORM, \n- PLATFORM_VERSION, \n- LANGUAGE, \n- SCREEN_RESOLUTION, \n- SCREEN_COLORS, \n- JAVA_ENABLED (Boolean Field), \n- FLASH_VERSION, \n- GEO_SPEED (Connection speed), \n- VISITOR_TYPE, \n- GEO_ORGANIZATION (ISP organization), \n- GEO_DOMAIN, \n- GEO_IP_ADDRESS, \n- GEO_IP_VERSION,   \n- Location  \n- GEO_COUNTRY, \n- GEO_REGION, \n- GEO_CITY,   \n- Event  \n- EVENT_CATEGORY, \n- EVENT_ACTION, \n- EVENT_LABEL,   \n- Other  \n- CUSTOM_FIELD_1, \n- CUSTOM_FIELD_2, \n- USER_DEFINED_VALUE,   \n- Application  \n- APP_ID, \n- APP_INSTALLER_ID, \n- APP_NAME, \n- APP_VERSION, \n- SCREEN, \n- IS_APP (Boolean Field), \n- IS_FATAL_EXCEPTION (Boolean Field), \n- EXCEPTION_DESCRIPTION,   \n- Mobile device  \n- IS_MOBILE (Boolean Field, Deprecated. Use DEVICE_CATEGORY=mobile), \n- IS_TABLET (Boolean Field, Deprecated. Use DEVICE_CATEGORY=tablet), \n- DEVICE_CATEGORY, \n- MOBILE_HAS_QWERTY_KEYBOARD (Boolean Field), \n- MOBILE_HAS_NFC_SUPPORT (Boolean Field), \n- MOBILE_HAS_CELLULAR_RADIO (Boolean Field), \n- MOBILE_HAS_WIFI_SUPPORT (Boolean Field), \n- MOBILE_BRAND_NAME, \n- MOBILE_MODEL_NAME, \n- MOBILE_MARKETING_NAME, \n- MOBILE_POINTING_METHOD,   \n- Social  \n- SOCIAL_NETWORK, \n- SOCIAL_ACTION, \n- SOCIAL_ACTION_TARGET,   \n- Custom dimension  \n- CUSTOM_DIMENSION (See accompanying field index),',
    }),
  ),
  fieldIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The Index of the custom dimension. Set only if the field is a is CUSTOM_DIMENSION.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#filterExpression')),
  ).annotate({ description: 'Kind value for filter expression' }),
  matchType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Match type for this filter. Possible values are BEGINS_WITH, EQUAL, ENDS_WITH, CONTAINS, or MATCHES. GEO_DOMAIN, GEO_IP_ADDRESS, PAGE_REQUEST_URI, or PAGE_HOSTNAME filters can use any match type; all other filters must use MATCHES.',
    }),
  ),
}).annotate({ description: 'JSON template for an Analytics filter expression.' })

export type FilterExpression = Schema.Schema.Type<typeof FilterExpressionSchema>

export const FilterSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID to which this filter belongs.' }),
  ),
  advancedDetails: Schema.optionalKey(
    Schema.Struct({
      caseSensitive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Indicates if the filter expressions are case sensitive.',
        }),
      ),
      extractA: Schema.optionalKey(
        Schema.String.annotate({ description: 'Expression to extract from field A.' }),
      ),
      extractB: Schema.optionalKey(
        Schema.String.annotate({ description: 'Expression to extract from field B.' }),
      ),
      fieldA: Schema.optionalKey(Schema.String.annotate({ description: 'Field A.' })),
      fieldAIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
        }),
      ),
      fieldARequired: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates if field A is required to match.' }),
      ),
      fieldB: Schema.optionalKey(Schema.String.annotate({ description: 'Field B.' })),
      fieldBIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
        }),
      ),
      fieldBRequired: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Indicates if field B is required to match.' }),
      ),
      outputConstructor: Schema.optionalKey(
        Schema.String.annotate({ description: 'Expression used to construct the output value.' }),
      ),
      outputToField: Schema.optionalKey(Schema.String.annotate({ description: 'Output field.' })),
      outputToFieldIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
        }),
      ),
      overrideOutputField: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
        }),
      ),
    }).annotate({ description: 'Details for the filter of the type ADVANCED.' }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this filter was created.', readOnly: true }),
  ),
  excludeDetails: Schema.optionalKey(
    FilterExpressionSchema.annotate({ description: 'Details for the filter of the type EXCLUDE.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Filter ID.' })),
  includeDetails: Schema.optionalKey(
    FilterExpressionSchema.annotate({ description: 'Details for the filter of the type INCLUDE.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('analytics#filter'))).annotate(
    { description: 'Resource type for Analytics filter.', readOnly: true },
  ),
  lowercaseDetails: Schema.optionalKey(
    Schema.Struct({
      field: Schema.optionalKey(
        Schema.String.annotate({ description: 'Field to use in the filter.' }),
      ),
      fieldIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
        }),
      ),
    }).annotate({ description: 'Details for the filter of the type LOWER.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this filter.' })),
  parentLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({ description: 'Link to the account to which this filter belongs.' }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#account')),
    ).annotate({ description: 'Value is "analytics#account".' }),
  }).annotate({
    description: 'Parent link for this filter. Points to the account to which this filter belongs.',
  }),
  searchAndReplaceDetails: Schema.optionalKey(
    Schema.Struct({
      caseSensitive: Schema.optionalKey(
        Schema.Boolean.annotate({ description: 'Determines if the filter is case sensitive.' }),
      ),
      field: Schema.optionalKey(
        Schema.String.annotate({ description: 'Field to use in the filter.' }),
      ),
      fieldIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
        }),
      ),
      replaceString: Schema.optionalKey(
        Schema.String.annotate({ description: 'Term to replace the search term with.' }),
      ),
      searchString: Schema.optionalKey(Schema.String.annotate({ description: 'Term to search.' })),
    }).annotate({ description: 'Details for the filter of the type SEARCH_AND_REPLACE.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for this filter.', readOnly: true }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this filter was last modified.', readOnly: true }),
  ),
  uppercaseDetails: Schema.optionalKey(
    Schema.Struct({
      field: Schema.optionalKey(
        Schema.String.annotate({ description: 'Field to use in the filter.' }),
      ),
      fieldIndex: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
        }),
      ),
    }).annotate({ description: 'Details for the filter of the type UPPER.' }),
  ),
}).annotate({ description: 'JSON template for an Analytics account filter.' })

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const FilterRefSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID to which this filter belongs.',
      readOnly: true,
    }),
  ),
  href: Schema.optionalKey(Schema.String.annotate({ description: 'Link for this filter.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Filter ID.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#filterRef')),
  ).annotate({ description: 'Kind value for filter reference.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Name of this filter.', readOnly: true }),
  ),
}).annotate({ description: 'JSON template for a profile filter link.' })

export type FilterRef = Schema.Schema.Type<typeof FilterRefSchema>

export const FiltersSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(FilterSchema).annotate({ description: 'A list of filters.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#filters')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to next page for this filter collection.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to previous page for this filter collection.' }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'A filter collection lists filters created by users in an Analytics account. Each resource in the collection corresponds to a filter.',
})

export type Filters = Schema.Schema.Type<typeof FiltersSchema>

export const GaDataSchema = Schema.Struct({
  columnHeaders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        columnType: Schema.optionalKey(
          Schema.String.annotate({ description: 'Column Type. Either DIMENSION or METRIC.' }),
        ),
        dataType: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
          }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Column name.' })),
      }),
    ).annotate({
      description:
        'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
    }),
  ),
  containsSampledData: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines if Analytics data contains samples.' }),
  ),
  dataLastRefreshed: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last refreshed time in seconds for Analytics data.',
    }),
  ),
  dataTable: Schema.optionalKey(
    Schema.Struct({
      cols: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(Schema.String),
            label: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
          }),
        ),
      ),
      rows: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            c: Schema.optionalKey(
              Schema.Array(Schema.Struct({ v: Schema.optionalKey(Schema.String) })),
            ),
          }),
        ),
      ),
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID for this data response.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('analytics#gaData'))).annotate(
    { description: 'Resource type.' },
  ),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to next page for this Analytics data query.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to previous page for this Analytics data query.' }),
  ),
  profileInfo: Schema.optionalKey(
    Schema.Struct({
      accountId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Account ID to which this view (profile) belongs.' }),
      ),
      internalWebPropertyId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Internal ID for the web property to which this view (profile) belongs.',
        }),
      ),
      profileId: Schema.optionalKey(Schema.String.annotate({ description: 'View (Profile) ID.' })),
      profileName: Schema.optionalKey(
        Schema.String.annotate({ description: 'View (Profile) name.' }),
      ),
      tableId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Table ID for view (profile).' }),
      ),
      webPropertyId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Web Property ID to which this view (profile) belongs.',
        }),
      ),
    }).annotate({
      description:
        'Information for the view (profile), for which the Analytics data was requested.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.Struct({
      dimensions: Schema.optionalKey(
        Schema.String.annotate({ description: 'List of analytics dimensions.' }),
      ),
      'end-date': Schema.optionalKey(Schema.String.annotate({ description: 'End date.' })),
      filters: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Comma-separated list of dimension or metric filters.',
        }),
      ),
      ids: Schema.optionalKey(Schema.String.annotate({ description: 'Unique table ID.' })),
      'max-results': Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Maximum results per page.',
        }),
      ),
      metrics: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of analytics metrics.' }),
      ),
      samplingLevel: Schema.optionalKey(
        Schema.String.annotate({ description: 'Desired sampling level' }),
      ),
      segment: Schema.optionalKey(
        Schema.String.annotate({ description: 'Analytics advanced segment.' }),
      ),
      sort: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of dimensions or metrics based on which Analytics data is sorted.',
        }),
      ),
      'start-date': Schema.optionalKey(Schema.String.annotate({ description: 'Start date.' })),
      'start-index': Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: 'Start index.' }),
      ),
    }).annotate({ description: 'Analytics data request query parameters.' }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.String)).annotate({
      description:
        'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
    }),
  ),
  sampleSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of samples used to calculate the result.' }),
  ),
  sampleSpace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total size of the sample space from which the samples were selected.',
    }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'Link to this page.' })),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of rows for the query, regardless of the number of rows in the response.',
    }),
  ),
  totalsForAllResults: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
      }),
    ).annotate({
      description:
        'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
    }),
  ),
}).annotate({ description: 'Analytics data for a given view (profile).' })

export type GaData = Schema.Schema.Type<typeof GaDataSchema>

export const GoalSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID to which this goal belongs.' }),
  ),
  active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Determines whether this goal is active.' }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this goal was created.' }),
  ),
  eventDetails: Schema.optionalKey(
    Schema.Struct({
      eventConditions: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            comparisonType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
              }),
            ),
            comparisonValue: Schema.optionalKey(
              Schema.String.annotate({ description: 'Value used for this comparison.' }),
            ),
            expression: Schema.optionalKey(
              Schema.String.annotate({ description: 'Expression used for this match.' }),
            ),
            matchType: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
              }),
            ),
            type: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
              }),
            ),
          }),
        ).annotate({ description: 'List of event conditions.' }),
      ),
      useEventValue: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Determines if the event value should be used as the value for this goal.',
        }),
      ),
    }).annotate({ description: 'Details for the goal of the type EVENT.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Goal ID.' })),
  internalWebPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal ID for the web property to which this goal belongs.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('analytics#goal'))).annotate({
    description: 'Resource type for an Analytics goal.',
  }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Goal name.' })),
  parentLink: Schema.Struct({
    href: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Link to the view (profile) to which this goal belongs.',
      }),
    ),
    type: Schema.String.pipe(
      Schema.withDecodingDefault(Effect.succeed('analytics#profile')),
    ).annotate({ description: 'Value is "analytics#profile".' }),
  }).annotate({
    description: 'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
  }),
  profileId: Schema.optionalKey(
    Schema.String.annotate({ description: 'View (Profile) ID to which this goal belongs.' }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'Link for this goal.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this goal was last modified.' }),
  ),
  urlDestinationDetails: Schema.optionalKey(
    Schema.Struct({
      caseSensitive: Schema.optionalKey(
        Schema.Boolean.annotate({
          description:
            'Determines if the goal URL must exactly match the capitalization of visited URLs.',
        }),
      ),
      firstStepRequired: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Determines if the first step in this goal is required.',
        }),
      ),
      matchType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
        }),
      ),
      steps: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(Schema.String.annotate({ description: 'Step name.' })),
            number: Schema.optionalKey(
              Schema.Number.check(Schema.isInt32()).annotate({ description: 'Step number.' }),
            ),
            url: Schema.optionalKey(Schema.String.annotate({ description: 'URL for this step.' })),
          }),
        ).annotate({ description: 'List of steps configured for this goal funnel.' }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ description: 'URL for this goal.' })),
    }).annotate({ description: 'Details for the goal of the type URL_DESTINATION.' }),
  ),
  value: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Goal value.' }),
  ),
  visitNumPagesDetails: Schema.optionalKey(
    Schema.Struct({
      comparisonType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
        }),
      ),
      comparisonValue: Schema.optionalKey(
        Schema.String.annotate({ description: 'Value used for this comparison.' }),
      ),
    }).annotate({ description: 'Details for the goal of the type VISIT_NUM_PAGES.' }),
  ),
  visitTimeOnSiteDetails: Schema.optionalKey(
    Schema.Struct({
      comparisonType: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Type of comparison. Possible values are LESS_THAN or GREATER_THAN.',
        }),
      ),
      comparisonValue: Schema.optionalKey(
        Schema.String.annotate({ description: 'Value used for this comparison.' }),
      ),
    }).annotate({ description: 'Details for the goal of the type VISIT_TIME_ON_SITE.' }),
  ),
  webPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Web property ID to which this goal belongs. The web property ID is of the form UA-XXXXX-YY.',
    }),
  ),
}).annotate({ description: 'JSON template for Analytics goal resource.' })

export type Goal = Schema.Schema.Type<typeof GoalSchema>

export const GoalsSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(GoalSchema).annotate({ description: 'A list of goals.' })),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('analytics#goals'))).annotate({
    description: 'Collection type.',
  }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to next page for this goal collection.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to previous page for this goal collection.' }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of resources in the result.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'A goal collection lists Analytics goals to which the user has access. Each view (profile) can have a set of goals. Each resource in the Goal collection corresponds to a single Analytics goal.',
})

export type Goals = Schema.Schema.Type<typeof GoalsSchema>

export const HashClientIdRequestSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#hashClientIdRequest')),
  ),
  webPropertyId: Schema.optionalKey(Schema.String),
}).annotate({ description: 'JSON template for a hash Client Id request resource.' })

export type HashClientIdRequest = Schema.Schema.Type<typeof HashClientIdRequestSchema>

export const HashClientIdResponseSchema = Schema.Struct({
  clientId: Schema.optionalKey(Schema.String),
  hashedClientId: Schema.optionalKey(Schema.String),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#hashClientIdResponse')),
  ),
  webPropertyId: Schema.optionalKey(Schema.String),
}).annotate({ description: 'JSON template for a hash Client Id response resource.' })

export type HashClientIdResponse = Schema.Schema.Type<typeof HashClientIdResponseSchema>

export const IncludeConditionsSchema = Schema.Struct({
  daysToLookBack: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The look-back window lets you specify a time frame for evaluating the behavior that qualifies users for your audience. For example, if your filters include users from Central Asia, and Transactions Greater than 2, and you set the look-back window to 14 days, then any user from Central Asia whose cumulative transactions exceed 2 during the last 14 days is added to the audience.',
    }),
  ),
  isSmartList: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Boolean indicating whether this segment is a smart list. https://support.google.com/analytics/answer/4628577',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#includeConditions')),
  ).annotate({ description: 'Resource type for include conditions.' }),
  membershipDurationDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of days (in the range 1 to 540) a user remains in the audience.',
    }),
  ),
  segment: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The segment condition that will cause a user to be added to an audience.',
    }),
  ),
}).annotate({ description: 'JSON template for an Analytics Remarketing Include Conditions.' })

export type IncludeConditions = Schema.Schema.Type<typeof IncludeConditionsSchema>

export const LinkedForeignAccountSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID to which this linked foreign account belongs.',
    }),
  ),
  eligibleForSearch: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Boolean indicating whether this is eligible for search.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Entity ad account link ID.' })),
  internalWebPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal ID for the web property to which this linked foreign account belongs.',
      readOnly: true,
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#linkedForeignAccount')),
  ).annotate({ description: 'Resource type for linked foreign account.' }),
  linkedAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The foreign account ID. For example the an Google Ads `linkedAccountId` has the following format XXX-XXX-XXXX.',
    }),
  ),
  remarketingAudienceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Remarketing audience ID to which this linked foreign account belongs.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'The status of this foreign account link.' }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of the foreign account. For example, `ADWORDS_LINKS`, `DBM_LINKS`, `MCC_LINKS` or `OPTIMIZE`.',
    }),
  ),
  webPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Web property ID of the form UA-XXXXX-YY to which this linked foreign account belongs.',
    }),
  ),
}).annotate({ description: 'JSON template for an Analytics Remarketing Audience Foreign Link.' })

export type LinkedForeignAccount = Schema.Schema.Type<typeof LinkedForeignAccountSchema>

export const McfDataSchema = Schema.Struct({
  columnHeaders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        columnType: Schema.optionalKey(
          Schema.String.annotate({ description: 'Column Type. Either DIMENSION or METRIC.' }),
        ),
        dataType: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Data type. Dimension and metric values data types such as INTEGER, DOUBLE, CURRENCY, MCF_SEQUENCE etc.',
          }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Column name.' })),
      }),
    ).annotate({
      description:
        'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
    }),
  ),
  containsSampledData: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Determines if the Analytics data contains sampled data.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID for this data response.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#mcfData')),
  ).annotate({ description: 'Resource type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to next page for this Analytics data query.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to previous page for this Analytics data query.' }),
  ),
  profileInfo: Schema.optionalKey(
    Schema.Struct({
      accountId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Account ID to which this view (profile) belongs.' }),
      ),
      internalWebPropertyId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Internal ID for the web property to which this view (profile) belongs.',
        }),
      ),
      profileId: Schema.optionalKey(Schema.String.annotate({ description: 'View (Profile) ID.' })),
      profileName: Schema.optionalKey(
        Schema.String.annotate({ description: 'View (Profile) name.' }),
      ),
      tableId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Table ID for view (profile).' }),
      ),
      webPropertyId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Web Property ID to which this view (profile) belongs.',
        }),
      ),
    }).annotate({
      description:
        'Information for the view (profile), for which the Analytics data was requested.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.Struct({
      dimensions: Schema.optionalKey(
        Schema.String.annotate({ description: 'List of analytics dimensions.' }),
      ),
      'end-date': Schema.optionalKey(Schema.String.annotate({ description: 'End date.' })),
      filters: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Comma-separated list of dimension or metric filters.',
        }),
      ),
      ids: Schema.optionalKey(Schema.String.annotate({ description: 'Unique table ID.' })),
      'max-results': Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Maximum results per page.',
        }),
      ),
      metrics: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of analytics metrics.' }),
      ),
      samplingLevel: Schema.optionalKey(
        Schema.String.annotate({ description: 'Desired sampling level' }),
      ),
      segment: Schema.optionalKey(
        Schema.String.annotate({ description: 'Analytics advanced segment.' }),
      ),
      sort: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of dimensions or metrics based on which Analytics data is sorted.',
        }),
      ),
      'start-date': Schema.optionalKey(Schema.String.annotate({ description: 'Start date.' })),
      'start-index': Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({ description: 'Start index.' }),
      ),
    }).annotate({ description: 'Analytics data request query parameters.' }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(
      Schema.Array(
        Schema.Struct({
          conversionPathValue: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                interactionType: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Type of an interaction on conversion path. Such as CLICK, IMPRESSION etc.',
                  }),
                ),
                nodeValue: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'Node value of an interaction on conversion path. Such as source, medium etc.',
                  }),
                ),
              }),
            ).annotate({
              description:
                'A conversion path dimension value, containing a list of interactions with their attributes.',
            }),
          ),
          primitiveValue: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A primitive dimension value. A primitive metric value.',
            }),
          ),
        }).annotate({
          description:
            'A union object representing a dimension or metric value. Only one of "primitiveValue" or "conversionPathValue" attribute will be populated.',
        }),
      ),
    ).annotate({
      description:
        'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
    }),
  ),
  sampleSize: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of samples used to calculate the result.' }),
  ),
  sampleSpace: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Total size of the sample space from which the samples were selected.',
    }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'Link to this page.' })),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of rows for the query, regardless of the number of rows in the response.',
    }),
  ),
  totalsForAllResults: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
      }),
    ).annotate({
      description:
        'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
    }),
  ),
}).annotate({ description: 'Multi-Channel Funnels data for a given view (profile).' })

export type McfData = Schema.Schema.Type<typeof McfDataSchema>

export const ProfileFilterLinkSchema = Schema.Struct({
  filterRef: Schema.optionalKey(FilterRefSchema.annotate({ description: 'Filter for this link.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Profile filter link ID.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#profileFilterLink')),
  ).annotate({ description: 'Resource type for Analytics filter.', readOnly: true }),
  profileRef: Schema.optionalKey(
    ProfileRefSchema.annotate({ description: 'View (Profile) for this link.' }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
    }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for this profile filter link.', readOnly: true }),
  ),
}).annotate({ description: 'JSON template for an Analytics profile filter link.' })

export type ProfileFilterLink = Schema.Schema.Type<typeof ProfileFilterLinkSchema>

export const ProfileFilterLinksSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(ProfileFilterLinkSchema).annotate({
      description: 'A list of profile filter links.',
    }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#profileFilterLinks')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to next page for this profile filter link collection.',
    }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to previous page for this profile filter link collection.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'A profile filter link collection lists profile filter links between profiles and filters. Each resource in the collection corresponds to a profile filter link.',
})

export type ProfileFilterLinks = Schema.Schema.Type<typeof ProfileFilterLinksSchema>

export const ProfilesSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(ProfileSchema).annotate({ description: 'A list of views (profiles).' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#profiles')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to next page for this view (profile) collection.',
    }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to previous page for this view (profile) collection.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'A view (profile) collection lists Analytics views (profiles) to which the user has access. Each resource in the collection corresponds to a single Analytics view (profile).',
})

export type Profiles = Schema.Schema.Type<typeof ProfilesSchema>

export const RealtimeDataSchema = Schema.Struct({
  columnHeaders: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        columnType: Schema.optionalKey(
          Schema.String.annotate({ description: 'Column Type. Either DIMENSION or METRIC.' }),
        ),
        dataType: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
          }),
        ),
        name: Schema.optionalKey(Schema.String.annotate({ description: 'Column name.' })),
      }),
    ).annotate({
      description:
        'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique ID for this data response.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#realtimeData')),
  ).annotate({ description: 'Resource type.' }),
  profileInfo: Schema.optionalKey(
    Schema.Struct({
      accountId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Account ID to which this view (profile) belongs.' }),
      ),
      internalWebPropertyId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Internal ID for the web property to which this view (profile) belongs.',
        }),
      ),
      profileId: Schema.optionalKey(Schema.String.annotate({ description: 'View (Profile) ID.' })),
      profileName: Schema.optionalKey(
        Schema.String.annotate({ description: 'View (Profile) name.' }),
      ),
      tableId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Table ID for view (profile).' }),
      ),
      webPropertyId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Web Property ID to which this view (profile) belongs.',
        }),
      ),
    }).annotate({
      description:
        'Information for the view (profile), for which the real time data was requested.',
    }),
  ),
  query: Schema.optionalKey(
    Schema.Struct({
      dimensions: Schema.optionalKey(
        Schema.String.annotate({ description: 'List of real time dimensions.' }),
      ),
      filters: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Comma-separated list of dimension or metric filters.',
        }),
      ),
      ids: Schema.optionalKey(Schema.String.annotate({ description: 'Unique table ID.' })),
      'max-results': Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'Maximum results per page.',
        }),
      ),
      metrics: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({ description: 'List of real time metrics.' }),
      ),
      sort: Schema.optionalKey(
        Schema.Array(Schema.String).annotate({
          description: 'List of dimensions or metrics based on which real time data is sorted.',
        }),
      ),
    }).annotate({ description: 'Real time data request query parameters.' }),
  ),
  rows: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.String)).annotate({
      description:
        'Real time data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
    }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'Link to this page.' })),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of rows for the query, regardless of the number of rows in the response.',
    }),
  ),
  totalsForAllResults: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.String.annotate({
        description:
          'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
      }),
    ).annotate({
      description:
        'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
    }),
  ),
}).annotate({ description: 'Real time data for a given view (profile).' })

export type RealtimeData = Schema.Schema.Type<typeof RealtimeDataSchema>

export const RemarketingAudienceSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Account ID to which this remarketing audience belongs.',
    }),
  ),
  audienceDefinition: Schema.optionalKey(
    Schema.Struct({
      includeConditions: Schema.optionalKey(
        IncludeConditionsSchema.annotate({
          description: 'Defines the conditions to include users to the audience.',
        }),
      ),
    }).annotate({
      description:
        'The simple audience definition that will cause a user to be added to an audience.',
    }),
  ),
  audienceType: Schema.optionalKey(
    Schema.String.annotate({ description: 'The type of audience, either SIMPLE or STATE_BASED.' }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this remarketing audience was created.', readOnly: true }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of this remarketing audience.',
      readOnly: true,
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Remarketing Audience ID.' })),
  internalWebPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal ID for the web property to which this remarketing audience belongs.',
      readOnly: true,
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#remarketingAudience')),
  ).annotate({ description: 'Collection type.' }),
  linkedAdAccounts: Schema.optionalKey(
    Schema.Array(LinkedForeignAccountSchema).annotate({
      description:
        'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
    }),
  ),
  linkedViews: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'The views (profiles) that this remarketing audience is linked to.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of this remarketing audience.' }),
  ),
  stateBasedAudienceDefinition: Schema.optionalKey(
    Schema.Struct({
      excludeConditions: Schema.optionalKey(
        Schema.Struct({
          exclusionDuration: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Whether to make the exclusion TEMPORARY or PERMANENT.',
            }),
          ),
          segment: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'The segment condition that will cause a user to be removed from an audience.',
            }),
          ),
        }).annotate({ description: 'Defines the conditions to exclude users from the audience.' }),
      ),
      includeConditions: Schema.optionalKey(
        IncludeConditionsSchema.annotate({
          description: 'Defines the conditions to include users to the audience.',
        }),
      ),
    }).annotate({
      description:
        'A state based audience definition that will cause a user to be added or removed from an audience.',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'Time this remarketing audience was last modified.',
      readOnly: true,
    }),
  ),
  webPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Web property ID of the form UA-XXXXX-YY to which this remarketing audience belongs.',
    }),
  ),
}).annotate({ description: 'JSON template for an Analytics remarketing audience.' })

export type RemarketingAudience = Schema.Schema.Type<typeof RemarketingAudienceSchema>

export const RemarketingAudiencesSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(RemarketingAudienceSchema).annotate({
      description: 'A list of remarketing audiences.',
    }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#remarketingAudiences')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to next page for this remarketing audience collection.',
    }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to previous page for this view (profile) collection.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'A remarketing audience collection lists Analytics remarketing audiences to which the user has access. Each resource in the collection corresponds to a single Analytics remarketing audience.',
})

export type RemarketingAudiences = Schema.Schema.Type<typeof RemarketingAudiencesSchema>

export const SegmentSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the segment was created.' }),
  ),
  definition: Schema.optionalKey(Schema.String.annotate({ description: 'Segment definition.' })),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Segment ID.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#segment')),
  ).annotate({ description: 'Resource type for Analytics segment.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Segment name.' })),
  segmentId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Segment ID. Can be used with the 'segment' parameter in Core Reporting API.",
    }),
  ),
  selfLink: Schema.optionalKey(Schema.String.annotate({ description: 'Link for this segment.' })),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Type for a segment. Possible values are "BUILT_IN" or "CUSTOM".',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time the segment was last modified.' }),
  ),
}).annotate({ description: 'JSON template for an Analytics segment.' })

export type Segment = Schema.Schema.Type<typeof SegmentSchema>

export const SegmentsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(SegmentSchema).annotate({ description: 'A list of segments.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#segments')),
  ).annotate({ description: 'Collection type for segments.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to next page for this segment collection.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to previous page for this segment collection.' }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'An segment collection lists Analytics segments that the user has access to. Each resource in the collection corresponds to a single Analytics segment.',
})

export type Segments = Schema.Schema.Type<typeof SegmentsSchema>

export const UnsampledReportSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account ID to which this unsampled report belongs.' }),
  ),
  cloudStorageDownloadDetails: Schema.optionalKey(
    Schema.Struct({
      bucketId: Schema.optionalKey(
        Schema.String.annotate({ description: 'Id of the bucket the file object is stored in.' }),
      ),
      objectId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Id of the file object containing the report data.',
        }),
      ),
    }).annotate({
      description: 'Download details for a file stored in Google Cloud Storage.',
      readOnly: true,
    }),
  ),
  created: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this unsampled report was created.', readOnly: true }),
  ),
  dimensions: Schema.optionalKey(
    Schema.String.annotate({ description: 'The dimensions for the unsampled report.' }),
  ),
  downloadType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
      readOnly: true,
    }),
  ),
  driveDownloadDetails: Schema.optionalKey(
    Schema.Struct({
      documentId: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Id of the document/file containing the report data.',
        }),
      ),
    }).annotate({
      description: 'Download details for a file stored in Google Drive.',
      readOnly: true,
    }),
  ),
  'end-date': Schema.optionalKey(
    Schema.String.annotate({ description: 'The end date for the unsampled report.' }),
  ),
  filters: Schema.optionalKey(
    Schema.String.annotate({ description: 'The filters for the unsampled report.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'Unsampled report ID.' })),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#unsampledReport')),
  ).annotate({ description: 'Resource type for an Analytics unsampled report.', readOnly: true }),
  metrics: Schema.optionalKey(
    Schema.String.annotate({ description: 'The metrics for the unsampled report.' }),
  ),
  profileId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'View (Profile) ID to which this unsampled report belongs.',
    }),
  ),
  segment: Schema.optionalKey(
    Schema.String.annotate({ description: 'The segment for the unsampled report.' }),
  ),
  selfLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link for this unsampled report.', readOnly: true }),
  ),
  'start-date': Schema.optionalKey(
    Schema.String.annotate({ description: 'The start date for the unsampled report.' }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
      readOnly: true,
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({ description: 'Title of the unsampled report.' }),
  ),
  updated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this unsampled report was last modified.', readOnly: true }),
  ),
  webPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Web property ID to which this unsampled report belongs. The web property ID is of the form UA-XXXXX-YY.',
    }),
  ),
}).annotate({ description: 'JSON template for Analytics unsampled report resource.' })

export type UnsampledReport = Schema.Schema.Type<typeof UnsampledReportSchema>

export const UnsampledReportsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(UnsampledReportSchema).annotate({ description: 'A list of unsampled reports.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#unsampledReports')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to next page for this unsampled report collection.',
    }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to previous page for this unsampled report collection.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of resources in the result.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'An unsampled report collection lists Analytics unsampled reports to which the user has access. Each view (profile) can have a set of unsampled reports. Each resource in the unsampled report collection corresponds to a single Analytics unsampled report.',
})

export type UnsampledReports = Schema.Schema.Type<typeof UnsampledReportsSchema>

export const UploadSchema = Schema.Struct({
  accountId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Account Id to which this upload belongs.' }),
  ),
  customDataSourceId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Custom data source Id to which this data import belongs.',
    }),
  ),
  errors: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Data import errors collection.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'A unique ID for this upload.' })),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('analytics#upload'))).annotate(
    { description: 'Resource type for Analytics upload.' },
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Upload status. Possible values: PENDING, COMPLETED, FAILED, DELETING, DELETED.',
    }),
  ),
  uploadTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Time this file is uploaded.' }),
  ),
}).annotate({ description: 'Metadata returned for an upload operation.' })

export type Upload = Schema.Schema.Type<typeof UploadSchema>

export const UploadsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(UploadSchema).annotate({ description: 'A list of uploads.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#uploads')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to next page for this upload collection.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to previous page for this upload collection.' }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of resources in the result.',
    }),
  ),
}).annotate({
  description:
    'Upload collection lists Analytics uploads to which the user has access. Each custom data source can have a set of uploads. Each resource in the upload collection corresponds to a single Analytics data upload.',
})

export type Uploads = Schema.Schema.Type<typeof UploadsSchema>

export const UserDeletionRequestSchema = Schema.Struct({
  deletionRequestTime: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'This marks the point in time for which all user data before should be deleted',
      readOnly: true,
    }),
  ),
  firebaseProjectId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Firebase Project Id' }),
  ),
  id: Schema.optionalKey(
    Schema.Struct({
      type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of user' })),
      userId: Schema.optionalKey(Schema.String.annotate({ description: "The User's id" })),
    }).annotate({ description: 'User ID.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#userDeletionRequest')),
  ).annotate({ description: 'Value is "analytics#userDeletionRequest".' }),
  propertyId: Schema.optionalKey(Schema.String.annotate({ description: 'Property ID' })),
  webPropertyId: Schema.optionalKey(
    Schema.String.annotate({ description: 'Web property ID of the form UA-XXXXX-YY.' }),
  ),
}).annotate({ description: 'JSON template for a user deletion request resource.' })

export type UserDeletionRequest = Schema.Schema.Type<typeof UserDeletionRequestSchema>

export const WebpropertiesSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(WebpropertySchema).annotate({ description: 'A list of web properties.' }),
  ),
  itemsPerPage: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('analytics#webproperties')),
  ).annotate({ description: 'Collection type.' }),
  nextLink: Schema.optionalKey(
    Schema.String.annotate({ description: 'Link to next page for this web property collection.' }),
  ),
  previousLink: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Link to previous page for this web property collection.',
    }),
  ),
  startIndex: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
    }),
  ),
  totalResults: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total number of results for the query, regardless of the number of results in the response.',
    }),
  ),
  username: Schema.optionalKey(
    Schema.String.annotate({ description: 'Email ID of the authenticated user' }),
  ),
}).annotate({
  description:
    'A web property collection lists Analytics web properties to which the user has access. Each resource in the collection corresponds to a single Analytics web property.',
})

export type Webproperties = Schema.Schema.Type<typeof WebpropertiesSchema>

export const AltParamsSchema = Schema.Literal('json')
export const FieldsParamsSchema = Schema.String
export const KeyParamsSchema = Schema.String
export const OauthTokenParamsSchema = Schema.String
export const PrettyPrintParamsSchema = Schema.String.check(
  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
).pipe(
  Schema.decodeTo(
    Schema.Boolean,
    SchemaTransformation.transform({
      decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
      encode: (output) => (output ? 'true' : 'false'),
    }),
  ),
)
export const QuotaUserParamsSchema = Schema.String
export const UserIpParamsSchema = Schema.String

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/analytics': 'View and manage your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.edit':
          'Edit Google Analytics management entities',
        'https://www.googleapis.com/auth/analytics.manage.users':
          'Manage Google Analytics Account users by email address',
        'https://www.googleapis.com/auth/analytics.manage.users.readonly':
          'View Google Analytics user permissions',
        'https://www.googleapis.com/auth/analytics.provision':
          'Create a new Google Analytics account along with its default property and view',
        'https://www.googleapis.com/auth/analytics.readonly': 'View your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.user.deletion':
          'Manage Google Analytics user deletion requests',
      },
    },
  },
  type: 'oauth2',
}
export const Oauth2cSecurityScheme = {
  description: 'Oauth 2.0 authorizationCode authentication',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/analytics': 'View and manage your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.edit':
          'Edit Google Analytics management entities',
        'https://www.googleapis.com/auth/analytics.manage.users':
          'Manage Google Analytics Account users by email address',
        'https://www.googleapis.com/auth/analytics.manage.users.readonly':
          'View Google Analytics user permissions',
        'https://www.googleapis.com/auth/analytics.provision':
          'Create a new Google Analytics account along with its default property and view',
        'https://www.googleapis.com/auth/analytics.readonly': 'View your Google Analytics data',
        'https://www.googleapis.com/auth/analytics.user.deletion':
          'Manage Google Analytics user deletion requests',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getDataGaHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ids: Schema.String,
      'start-date': Schema.String,
      'end-date': Schema.String,
      metrics: Schema.String,
      dimensions: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
      'include-empty-rows': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'max-results': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      output: Schema.optionalKey(Schema.Literals(['dataTable', 'json'])),
      samplingLevel: Schema.optionalKey(Schema.Literals(['DEFAULT', 'FASTER', 'HIGHER_PRECISION'])),
      segment: Schema.optionalKey(Schema.String),
      sort: Schema.optionalKey(Schema.String),
      'start-index': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(GaDataSchema),
})

export const getDataMcfHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ids: Schema.String,
      'start-date': Schema.String,
      'end-date': Schema.String,
      metrics: Schema.String,
      dimensions: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
      'max-results': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      samplingLevel: Schema.optionalKey(Schema.Literals(['DEFAULT', 'FASTER', 'HIGHER_PRECISION'])),
      sort: Schema.optionalKey(Schema.String),
      'start-index': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(McfDataSchema),
})

export const getDataRealtimeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      ids: Schema.String,
      metrics: Schema.String,
      dimensions: Schema.optionalKey(Schema.String),
      filters: Schema.optionalKey(Schema.String),
      'max-results': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      sort: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(RealtimeDataSchema),
})

export const getManagementAccountSummariesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      'max-results': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'start-index': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountSummariesSchema),
})

export const getManagementAccountsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      'max-results': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'start-index': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountsSchema),
})

export const getManagementAccountsAccountIdEntityUserLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      'max-results': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'start-index': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EntityUserLinksSchema),
})

export const postManagementAccountsAccountIdEntityUserLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntityUserLinkSchema),
  response: Schema.toStandardSchemaV1(EntityUserLinkSchema),
})

export const putManagementAccountsAccountIdEntityUserLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, linkId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(EntityUserLinkSchema),
  response: Schema.toStandardSchemaV1(EntityUserLinkSchema),
})

export const deleteManagementAccountsAccountIdEntityUserLinksLinkIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, linkId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getManagementAccountsAccountIdFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      'max-results': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'start-index': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(FiltersSchema),
})

export const postManagementAccountsAccountIdFiltersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FilterSchema),
  response: Schema.toStandardSchemaV1(FilterSchema),
})

export const getManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, filterId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FilterSchema),
})

export const putManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, filterId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FilterSchema),
  response: Schema.toStandardSchemaV1(FilterSchema),
})

export const deleteManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, filterId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(FilterSchema),
})

export const patchManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, filterId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(FilterSchema),
  response: Schema.toStandardSchemaV1(FilterSchema),
})

export const getManagementAccountsAccountIdWebpropertiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      'max-results': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'start-index': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebpropertiesSchema),
})

export const postManagementAccountsAccountIdWebpropertiesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebpropertySchema),
  response: Schema.toStandardSchemaV1(WebpropertySchema),
})

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebpropertySchema),
})

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebpropertySchema),
  response: Schema.toStandardSchemaV1(WebpropertySchema),
})

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(WebpropertySchema),
  response: Schema.toStandardSchemaV1(WebpropertySchema),
})

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(CustomDataSourcesSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        customDataSourceId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(AnalyticsDataimportDeleteUploadDataRequestSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        customDataSourceId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(UploadsSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        customDataSourceId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(UploadSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        customDataSourceId: Schema.String,
        uploadId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(UploadSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(CustomDimensionsSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(CustomDimensionSchema),
    response: Schema.toStandardSchemaV1(CustomDimensionSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        customDimensionId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(CustomDimensionSchema),
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        customDimensionId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        ignoreCustomDataSourceLinks: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(CustomDimensionSchema),
    response: Schema.toStandardSchemaV1(CustomDimensionSchema),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        customDimensionId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        ignoreCustomDataSourceLinks: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(CustomDimensionSchema),
    response: Schema.toStandardSchemaV1(CustomDimensionSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(CustomMetricsSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(CustomMetricSchema),
    response: Schema.toStandardSchemaV1(CustomMetricSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        customMetricId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(CustomMetricSchema),
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        customMetricId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        ignoreCustomDataSourceLinks: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(CustomMetricSchema),
    response: Schema.toStandardSchemaV1(CustomMetricSchema),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        customMetricId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        ignoreCustomDataSourceLinks: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
      }),
    ),
    json: Schema.toStandardSchemaV1(CustomMetricSchema),
    response: Schema.toStandardSchemaV1(CustomMetricSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(EntityAdWordsLinksSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(EntityAdWordsLinkSchema),
    response: Schema.toStandardSchemaV1(EntityAdWordsLinkSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        webPropertyAdWordsLinkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(EntityAdWordsLinkSchema),
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        webPropertyAdWordsLinkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(EntityAdWordsLinkSchema),
    response: Schema.toStandardSchemaV1(EntityAdWordsLinkSchema),
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        webPropertyAdWordsLinkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        webPropertyAdWordsLinkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(EntityAdWordsLinkSchema),
    response: Schema.toStandardSchemaV1(EntityAdWordsLinkSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(EntityUserLinksSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(EntityUserLinkSchema),
    response: Schema.toStandardSchemaV1(EntityUserLinkSchema),
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        linkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(EntityUserLinkSchema),
    response: Schema.toStandardSchemaV1(EntityUserLinkSchema),
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        linkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ProfilesSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ProfileSchema),
    response: Schema.toStandardSchemaV1(ProfileSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ProfileSchema),
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ProfileSchema),
    response: Schema.toStandardSchemaV1(ProfileSchema),
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ProfileSchema),
    response: Schema.toStandardSchemaV1(ProfileSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(EntityUserLinksSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(EntityUserLinkSchema),
    response: Schema.toStandardSchemaV1(EntityUserLinkSchema),
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        linkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(EntityUserLinkSchema),
    response: Schema.toStandardSchemaV1(EntityUserLinkSchema),
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        linkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ExperimentsSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ExperimentSchema),
    response: Schema.toStandardSchemaV1(ExperimentSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        experimentId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ExperimentSchema),
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        experimentId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ExperimentSchema),
    response: Schema.toStandardSchemaV1(ExperimentSchema),
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        experimentId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        experimentId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ExperimentSchema),
    response: Schema.toStandardSchemaV1(ExperimentSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(GoalsSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(GoalSchema),
    response: Schema.toStandardSchemaV1(GoalSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        goalId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(GoalSchema),
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        goalId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(GoalSchema),
    response: Schema.toStandardSchemaV1(GoalSchema),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        goalId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(GoalSchema),
    response: Schema.toStandardSchemaV1(GoalSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(ProfileFilterLinksSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ProfileFilterLinkSchema),
    response: Schema.toStandardSchemaV1(ProfileFilterLinkSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        linkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(ProfileFilterLinkSchema),
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        linkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ProfileFilterLinkSchema),
    response: Schema.toStandardSchemaV1(ProfileFilterLinkSchema),
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        linkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        linkId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(ProfileFilterLinkSchema),
    response: Schema.toStandardSchemaV1(ProfileFilterLinkSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
      }),
    ),
    response: Schema.toStandardSchemaV1(UnsampledReportsSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(UnsampledReportSchema),
    response: Schema.toStandardSchemaV1(UnsampledReportSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        unsampledReportId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(UnsampledReportSchema),
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        profileId: Schema.String,
        unsampledReportId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
        'max-results': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt()),
        ),
        'start-index': Schema.optionalKey(
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
        ),
        type: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(RemarketingAudiencesSchema),
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({ accountId: Schema.String, webPropertyId: Schema.String }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(RemarketingAudienceSchema),
    response: Schema.toStandardSchemaV1(RemarketingAudienceSchema),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        remarketingAudienceId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(RemarketingAudienceSchema),
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        remarketingAudienceId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(RemarketingAudienceSchema),
    response: Schema.toStandardSchemaV1(RemarketingAudienceSchema),
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        remarketingAudienceId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        webPropertyId: Schema.String,
        remarketingAudienceId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literal('json')),
        fields: Schema.optionalKey(Schema.String),
        key: Schema.optionalKey(Schema.String),
        oauth_token: Schema.optionalKey(Schema.String),
        prettyPrint: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ),
        quotaUser: Schema.optionalKey(Schema.String),
        userIp: Schema.optionalKey(Schema.String),
      }),
    ),
    json: Schema.toStandardSchemaV1(RemarketingAudienceSchema),
    response: Schema.toStandardSchemaV1(RemarketingAudienceSchema),
  })

export const postManagementClientIdHashClientIdHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(HashClientIdRequestSchema),
  response: Schema.toStandardSchemaV1(HashClientIdResponseSchema),
})

export const getManagementSegmentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
      'max-results': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      'start-index': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(SegmentsSchema),
})

export const getMetadataReportTypeColumnsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ reportType: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ColumnsSchema),
})

export const postProvisioningCreateAccountTicketHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountTicketSchema),
  response: Schema.toStandardSchemaV1(AccountTicketSchema),
})

export const postProvisioningCreateAccountTreeHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountTreeRequestSchema),
  response: Schema.toStandardSchemaV1(AccountTreeResponseSchema),
})

export const postUserDeletionUserDeletionRequestsUpsertHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literal('json')),
      fields: Schema.optionalKey(Schema.String),
      key: Schema.optionalKey(Schema.String),
      oauth_token: Schema.optionalKey(Schema.String),
      prettyPrint: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      quotaUser: Schema.optionalKey(Schema.String),
      userIp: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(UserDeletionRequestSchema),
  response: Schema.toStandardSchemaV1(UserDeletionRequestSchema),
})
