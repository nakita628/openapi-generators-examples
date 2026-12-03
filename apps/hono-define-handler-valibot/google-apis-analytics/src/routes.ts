import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountSchema = v.pipe(
  v.object({
    childLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(
              v.string(),
              v.description('Link to the list of web properties for this account.'),
            ),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#webproperties'),
            v.description('Type of the child link. Its value is "analytics#webproperties".'),
          ),
        }),
        v.description(
          'Child link for an account entry. Points to the list of web properties for this account.',
        ),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the account was created.'),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Account ID.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#account'),
      v.description('Resource type for Analytics account.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Account name.'))),
    permissions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            effective: v.pipe(
              v.array(v.string()),
              v.description(
                'All the permissions that the user has for this account. These include any implied permissions (e.g., EDIT implies VIEW).',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('Permissions the user has for this account.'),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('Link for this account.'))),
    starred: v.optional(
      v.pipe(v.boolean(), v.description('Indicates whether this account is starred or not.')),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the account was last modified.'),
      ),
    ),
  }),
  v.description('JSON template for Analytics account entry.'),
)

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountRefSchema = v.pipe(
  v.object({
    href: v.optional(v.pipe(v.string(), v.description('Link for this account.'))),
    id: v.optional(v.pipe(v.string(), v.description('Account ID.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#accountRef'),
      v.description('Analytics account reference.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Account name.'))),
  }),
  v.description('JSON template for a linked account.'),
)

export type AccountRef = v.InferOutput<typeof AccountRefSchema>

export const ProfileSummarySchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('View (profile) ID.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#profileSummary'),
      v.description('Resource type for Analytics ProfileSummary.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('View (profile) name.'))),
    starred: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether this view (profile) is starred or not.'),
      ),
    ),
    type: v.optional(
      v.pipe(v.string(), v.description('View (Profile) type. Supported types: WEB or APP.')),
    ),
  }),
  v.description(
    'JSON template for an Analytics ProfileSummary. ProfileSummary returns basic information (i.e., summary) for a profile.',
  ),
)

export type ProfileSummary = v.InferOutput<typeof ProfileSummarySchema>

export const WebPropertySummarySchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('Web property ID of the form UA-XXXXX-YY.'))),
    internalWebPropertyId: v.optional(
      v.pipe(v.string(), v.description('Internal ID for this web property.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#webPropertySummary'),
      v.description('Resource type for Analytics WebPropertySummary.'),
    ),
    level: v.optional(
      v.pipe(
        v.string(),
        v.description('Level for this web property. Possible values are STANDARD or PREMIUM.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Web property name.'))),
    profiles: v.optional(
      v.pipe(
        v.array(ProfileSummarySchema),
        v.description('List of profiles under this web property.'),
      ),
    ),
    starred: v.optional(
      v.pipe(v.boolean(), v.description('Indicates whether this web property is starred or not.')),
    ),
    websiteUrl: v.optional(v.pipe(v.string(), v.description('Website url for this web property.'))),
  }),
  v.description(
    'JSON template for an Analytics WebPropertySummary. WebPropertySummary returns basic information (i.e., summary) for a web property.',
  ),
)

export type WebPropertySummary = v.InferOutput<typeof WebPropertySummarySchema>

export const AccountSummarySchema = v.pipe(
  v.object({
    id: v.optional(v.pipe(v.string(), v.description('Account ID.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#accountSummary'),
      v.description('Resource type for Analytics AccountSummary.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Account name.'))),
    starred: v.optional(
      v.pipe(v.boolean(), v.description('Indicates whether this account is starred or not.')),
    ),
    webProperties: v.optional(
      v.pipe(
        v.array(WebPropertySummarySchema),
        v.description('List of web properties under this account.'),
      ),
    ),
  }),
  v.description(
    'JSON template for an Analytics AccountSummary. An AccountSummary is a lightweight tree comprised of properties/profiles.',
  ),
)

export type AccountSummary = v.InferOutput<typeof AccountSummarySchema>

export const AccountSummariesSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(AccountSummarySchema), v.description('A list of AccountSummaries.')),
    ),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#accountSummaries'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this AccountSummary collection.')),
    ),
    previousLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to previous page for this AccountSummary collection.'),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'An AccountSummary collection lists a summary of accounts, properties and views (profiles) to which the user has access. Each resource in the collection corresponds to a single AccountSummary.',
  ),
)

export type AccountSummaries = v.InferOutput<typeof AccountSummariesSchema>

export const ProfileSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account ID to which this view (profile) belongs.')),
    ),
    botFilteringEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether bot filtering is enabled for this view (profile).'),
      ),
    ),
    childLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(v.string(), v.description('Link to the list of goals for this view (profile).')),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#goals'),
            v.description('Value is "analytics#goals".'),
          ),
        }),
        v.description(
          'Child link for this view (profile). Points to the list of goals for this view (profile).',
        ),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this view (profile) was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    currency: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The currency type associated with this view (profile), defaults to USD. The supported values are:\nUSD, JPY, EUR, GBP, AUD, KRW, BRL, CNY, DKK, RUB, SEK, NOK, PLN, TRY, TWD, HKD, THB, IDR, ARS, MXN, VND, PHP, INR, CHF, CAD, CZK, NZD, HUF, BGN, LTL, ZAR, UAH, AED, BOB, CLP, COP, EGP, HRK, ILS, MAD, MYR, PEN, PKR, RON, RSD, SAR, SGD, VEF, LVL',
        ),
      ),
    ),
    defaultPage: v.optional(
      v.pipe(v.string(), v.description('Default page for this view (profile).')),
    ),
    eCommerceTracking: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether ecommerce tracking is enabled for this view (profile).'),
      ),
    ),
    enhancedECommerceTracking: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether enhanced ecommerce tracking is enabled for this view (profile). This property can only be enabled if ecommerce tracking is enabled.',
        ),
      ),
    ),
    excludeQueryParameters: v.optional(
      v.pipe(
        v.string(),
        v.description('The query parameters that are excluded from this view (profile).'),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('View (Profile) ID.'))),
    internalWebPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description('Internal ID for the web property to which this view (profile) belongs.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#profile'),
      v.description('Resource type for Analytics view (profile).'),
      v.metadata({ readOnly: true }),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of this view (profile).'))),
    parentLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(
              v.string(),
              v.description('Link to the web property to which this view (profile) belongs.'),
            ),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#webproperty'),
            v.description('Value is "analytics#webproperty".'),
          ),
        }),
        v.description(
          'Parent link for this view (profile). Points to the web property to which this view (profile) belongs.',
        ),
      ),
    ),
    permissions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            effective: v.pipe(
              v.array(v.string()),
              v.description(
                'All the permissions that the user has for this view (profile). These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent web property.',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('Permissions the user has for this view (profile).'),
      ),
    ),
    selfLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link for this view (profile).'),
        v.metadata({ readOnly: true }),
      ),
    ),
    siteSearchCategoryParameters: v.optional(
      v.pipe(v.string(), v.description('Site search category parameters for this view (profile).')),
    ),
    siteSearchQueryParameters: v.optional(
      v.pipe(
        v.string(),
        v.description('The site search query parameters for this view (profile).'),
      ),
    ),
    starred: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Indicates whether this view (profile) is starred or not.'),
      ),
    ),
    stripSiteSearchCategoryParameters: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether or not Analytics will strip search category parameters from the URLs in your reports.',
        ),
      ),
    ),
    stripSiteSearchQueryParameters: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Whether or not Analytics will strip search query parameters from the URLs in your reports.',
        ),
      ),
    ),
    timezone: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Time zone for which this view (profile) has been configured. Time zones are identified by strings from the TZ database.',
        ),
      ),
    ),
    type: v.optional(
      v.pipe(v.string(), v.description('View (Profile) type. Supported types: WEB or APP.')),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this view (profile) was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    webPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    websiteUrl: v.optional(
      v.pipe(v.string(), v.description('Website URL for this view (profile).')),
    ),
  }),
  v.description('JSON template for an Analytics view (profile).'),
)

export type Profile = v.InferOutput<typeof ProfileSchema>

export const WebpropertySchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account ID to which this web property belongs.')),
    ),
    childLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(
              v.string(),
              v.description('Link to the list of views (profiles) for this web property.'),
            ),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#profiles'),
            v.description('Type of the parent link. Its value is "analytics#profiles".'),
          ),
        }),
        v.description(
          'Child link for this web property. Points to the list of views (profiles) for this web property.',
        ),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this web property was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    dataRetentionResetOnNewActivity: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Set to true to reset the retention period of the user identifier with each new event from that user (thus setting the expiration date to current time plus retention period).\nSet to false to delete data associated with the user identifier automatically after the rentention period.\nThis property cannot be set on insert.',
        ),
      ),
    ),
    dataRetentionTtl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The length of time for which user and event data is retained.\nThis property cannot be set on insert.',
        ),
      ),
    ),
    defaultProfileId: v.optional(v.pipe(v.string(), v.description('Default view (profile) ID.'))),
    id: v.optional(v.pipe(v.string(), v.description('Web property ID of the form UA-XXXXX-YY.'))),
    industryVertical: v.optional(
      v.pipe(
        v.string(),
        v.description('The industry vertical/category selected for this web property.'),
      ),
    ),
    internalWebPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description('Internal ID for this web property.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#webproperty'),
      v.description('Resource type for Analytics WebProperty.'),
      v.metadata({ readOnly: true }),
    ),
    level: v.optional(
      v.pipe(
        v.string(),
        v.description('Level for this web property. Possible values are STANDARD or PREMIUM.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of this web property.'))),
    parentLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(v.string(), v.description('Link to the account for this web property.')),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#account'),
            v.description('Type of the parent link. Its value is "analytics#account".'),
          ),
        }),
        v.description(
          'Parent link for this web property. Points to the account to which this web property belongs.',
        ),
      ),
    ),
    permissions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            effective: v.pipe(
              v.array(v.string()),
              v.description(
                'All the permissions that the user has for this web property. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent account.',
              ),
              v.metadata({ readOnly: true }),
            ),
          }),
        ),
        v.description('Permissions the user has for this web property.'),
      ),
    ),
    profileCount: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('View (Profile) count for this web property.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    selfLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link for this web property.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    starred: v.optional(
      v.pipe(v.boolean(), v.description('Indicates whether this web property is starred or not.')),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this web property was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    websiteUrl: v.optional(v.pipe(v.string(), v.description('Website url for this web property.'))),
  }),
  v.description('JSON template for an Analytics web property.'),
)

export type Webproperty = v.InferOutput<typeof WebpropertySchema>

export const AccountTicketSchema = v.pipe(
  v.object({
    account: v.optional(v.pipe(AccountSchema, v.description('Account for this ticket.'))),
    id: v.optional(
      v.pipe(v.string(), v.description('Account ticket ID used to access the account ticket.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#accountTicket'),
      v.description('Resource type for account ticket.'),
    ),
    profile: v.optional(v.pipe(ProfileSchema, v.description('View (Profile) for the account.'))),
    redirectUri: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Redirect URI where the user will be sent after accepting Terms of Service. Must be configured in APIs console as a callback URL.',
        ),
      ),
    ),
    webproperty: v.optional(
      v.pipe(WebpropertySchema, v.description('Web property for the account.')),
    ),
  }),
  v.description(
    'JSON template for an Analytics account ticket. The account ticket consists of the ticket ID and the basic information for the account, property and profile.',
  ),
)

export type AccountTicket = v.InferOutput<typeof AccountTicketSchema>

export const AccountTreeRequestSchema = v.pipe(
  v.object({
    accountName: v.optional(v.string()),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#accountTreeRequest'),
      v.description('Resource type for account ticket.'),
    ),
    profileName: v.optional(v.string()),
    timezone: v.optional(v.string()),
    webpropertyName: v.optional(v.string()),
    websiteUrl: v.optional(v.string()),
  }),
  v.description(
    'JSON template for an Analytics account tree requests. The account tree request is used in the provisioning api to create an account, property, and view (profile). It contains the basic information required to make these fields.',
  ),
)

export type AccountTreeRequest = v.InferOutput<typeof AccountTreeRequestSchema>

export const AccountTreeResponseSchema = v.pipe(
  v.object({
    account: v.optional(v.pipe(AccountSchema, v.description('The account created.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#accountTreeResponse'),
      v.description('Resource type for account ticket.'),
    ),
    profile: v.optional(v.pipe(ProfileSchema, v.description('View (Profile) for the account.'))),
    webproperty: v.optional(
      v.pipe(WebpropertySchema, v.description('Web property for the account.')),
    ),
  }),
  v.description(
    'JSON template for an Analytics account tree response. The account tree response is used in the provisioning api to return the result of creating an account, property, and view (profile).',
  ),
)

export type AccountTreeResponse = v.InferOutput<typeof AccountTreeResponseSchema>

export const AccountsSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(AccountSchema), v.description('A list of accounts.'))),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(v.optional(v.string(), 'analytics#accounts'), v.description('Collection type.')),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Next link for this account collection.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Previous link for this account collection.')),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'An account collection provides a list of Analytics accounts to which a user has access. The account collection is the entry point to all management information. Each resource in the collection corresponds to a single Analytics account.',
  ),
)

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const AdWordsAccountSchema = v.pipe(
  v.object({
    autoTaggingEnabled: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'True if auto-tagging is enabled on the Google Ads account. Read-only after the insert operation.',
        ),
      ),
    ),
    customerId: v.optional(
      v.pipe(
        v.string(),
        v.description('Customer ID. This field is required when creating a Google Ads link.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#adWordsAccount'),
      v.description('Resource type for Google Ads account.'),
    ),
  }),
  v.description('JSON template for an Google Ads account.'),
)

export type AdWordsAccount = v.InferOutput<typeof AdWordsAccountSchema>

export const AnalyticsDataimportDeleteUploadDataRequestSchema = v.pipe(
  v.partial(
    v.object({
      customDataImportUids: v.pipe(v.array(v.string()), v.description('A list of upload UIDs.')),
    }),
  ),
  v.description('Request template for the delete upload data request.'),
)

export type AnalyticsDataimportDeleteUploadDataRequest = v.InferOutput<
  typeof AnalyticsDataimportDeleteUploadDataRequestSchema
>

export const ColumnSchema = v.pipe(
  v.object({
    attributes: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.description('The name of the attribute.'))),
        v.description('Map of attribute name and value for this column.'),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Column id.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#column'),
      v.description('Resource type for Analytics column.'),
    ),
  }),
  v.description('JSON template for a metadata column.'),
)

export type Column = v.InferOutput<typeof ColumnSchema>

export const ColumnsSchema = v.pipe(
  v.object({
    attributeNames: v.optional(
      v.pipe(v.array(v.string()), v.description('List of attributes names returned by columns.')),
    ),
    etag: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Etag of collection. This etag can be compared with the last response etag to check if response has changed.',
        ),
      ),
    ),
    items: v.optional(
      v.pipe(v.array(ColumnSchema), v.description('List of columns for a report type.')),
    ),
    kind: v.pipe(v.optional(v.string(), 'analytics#columns'), v.description('Collection type.')),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Total number of columns returned in the response.'),
      ),
    ),
  }),
  v.description('Lists columns (dimensions and metrics) for a particular report type.'),
)

export type Columns = v.InferOutput<typeof ColumnsSchema>

export const CustomDataSourceSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account ID to which this custom data source belongs.')),
    ),
    childLink: v.optional(
      v.partial(
        v.object({
          href: v.pipe(
            v.string(),
            v.description(
              'Link to the list of daily uploads for this custom data source. Link to the list of uploads for this custom data source.',
            ),
          ),
          type: v.pipe(
            v.string(),
            v.description('Value is "analytics#dailyUploads". Value is "analytics#uploads".'),
          ),
        }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this custom data source was created.'),
      ),
    ),
    description: v.optional(
      v.pipe(v.string(), v.description('Description of custom data source.')),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Custom data source ID.'))),
    importBehavior: v.optional(v.string()),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#customDataSource'),
      v.description('Resource type for Analytics custom data source.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of this custom data source.'))),
    parentLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(
              v.string(),
              v.description('Link to the web property to which this custom data source belongs.'),
            ),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#webproperty'),
            v.description('Value is "analytics#webproperty".'),
          ),
        }),
        v.description(
          'Parent link for this custom data source. Points to the web property to which this custom data source belongs.',
        ),
      ),
    ),
    profilesLinked: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('IDs of views (profiles) linked to the custom data source.'),
      ),
    ),
    schema: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('Collection of schema headers of the custom data source.'),
      ),
    ),
    selfLink: v.optional(
      v.pipe(v.string(), v.description('Link for this Analytics custom data source.')),
    ),
    type: v.optional(v.pipe(v.string(), v.description('Type of the custom data source.'))),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this custom data source was last modified.'),
      ),
    ),
    uploadType: v.optional(
      v.pipe(v.string(), v.description('Upload type of the custom data source.')),
    ),
    webPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Web property ID of the form UA-XXXXX-YY to which this custom data source belongs.',
        ),
      ),
    ),
  }),
  v.description('JSON template for an Analytics custom data source.'),
)

export type CustomDataSource = v.InferOutput<typeof CustomDataSourceSchema>

export const CustomDataSourcesSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(CustomDataSourceSchema), v.description('Collection of custom data sources.')),
    ),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#customDataSources'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to next page for this custom data source collection.'),
      ),
    ),
    previousLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to previous page for this custom data source collection.'),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'Lists Analytics custom data sources to which the user has access. Each resource in the collection corresponds to a single Analytics custom data source.',
  ),
)

export type CustomDataSources = v.InferOutput<typeof CustomDataSourcesSchema>

export const CustomDimensionSchema = v.pipe(
  v.object({
    accountId: v.optional(v.pipe(v.string(), v.description('Account ID.'))),
    active: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Boolean indicating whether the custom dimension is active.'),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the custom dimension was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Custom dimension ID.'))),
    index: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the custom dimension.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#customDimension'),
      v.description(
        'Kind value for a custom dimension. Set to "analytics#customDimension". It is a read-only field.',
      ),
      v.metadata({ readOnly: true }),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of the custom dimension.'))),
    parentLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(
              v.string(),
              v.description('Link to the property to which the custom dimension belongs.'),
            ),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#webproperty'),
            v.description('Type of the parent link. Set to "analytics#webproperty".'),
          ),
        }),
        v.description(
          'Parent link for the custom dimension. Points to the property to which the custom dimension belongs.',
        ),
      ),
    ),
    scope: v.optional(
      v.pipe(
        v.string(),
        v.description('Scope of the custom dimension: HIT, SESSION, USER or PRODUCT.'),
      ),
    ),
    selfLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link for the custom dimension'),
        v.metadata({ readOnly: true }),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the custom dimension was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    webPropertyId: v.optional(v.pipe(v.string(), v.description('Property ID.'))),
  }),
  v.description('JSON template for Analytics Custom Dimension.'),
)

export type CustomDimension = v.InferOutput<typeof CustomDimensionSchema>

export const CustomDimensionsSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(CustomDimensionSchema), v.description('Collection of custom dimensions.')),
    ),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#customDimensions'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this custom dimension collection.')),
    ),
    previousLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to previous page for this custom dimension collection.'),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'A custom dimension collection lists Analytics custom dimensions to which the user has access. Each resource in the collection corresponds to a single Analytics custom dimension.',
  ),
)

export type CustomDimensions = v.InferOutput<typeof CustomDimensionsSchema>

export const CustomMetricSchema = v.pipe(
  v.object({
    accountId: v.optional(v.pipe(v.string(), v.description('Account ID.'))),
    active: v.optional(
      v.pipe(v.boolean(), v.description('Boolean indicating whether the custom metric is active.')),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the custom metric was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Custom metric ID.'))),
    index: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Index of the custom metric.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#customMetric'),
      v.description(
        'Kind value for a custom metric. Set to "analytics#customMetric". It is a read-only field.',
      ),
      v.metadata({ readOnly: true }),
    ),
    max_value: v.optional(v.pipe(v.string(), v.description('Max value of custom metric.'))),
    min_value: v.optional(v.pipe(v.string(), v.description('Min value of custom metric.'))),
    name: v.optional(v.pipe(v.string(), v.description('Name of the custom metric.'))),
    parentLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(
              v.string(),
              v.description('Link to the property to which the custom metric belongs.'),
            ),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#webproperty'),
            v.description('Type of the parent link. Set to "analytics#webproperty".'),
          ),
        }),
        v.description(
          'Parent link for the custom metric. Points to the property to which the custom metric belongs.',
        ),
      ),
    ),
    scope: v.optional(
      v.pipe(v.string(), v.description('Scope of the custom metric: HIT or PRODUCT.')),
    ),
    selfLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link for the custom metric'),
        v.metadata({ readOnly: true }),
      ),
    ),
    type: v.optional(v.pipe(v.string(), v.description('Data type of custom metric.'))),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the custom metric was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    webPropertyId: v.optional(v.pipe(v.string(), v.description('Property ID.'))),
  }),
  v.description('JSON template for Analytics Custom Metric.'),
)

export type CustomMetric = v.InferOutput<typeof CustomMetricSchema>

export const CustomMetricsSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(CustomMetricSchema), v.description('Collection of custom metrics.')),
    ),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#customMetrics'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this custom metric collection.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Link to previous page for this custom metric collection.')),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'A custom metric collection lists Analytics custom metrics to which the user has access. Each resource in the collection corresponds to a single Analytics custom metric.',
  ),
)

export type CustomMetrics = v.InferOutput<typeof CustomMetricsSchema>

export const WebPropertyRefSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account ID to which this web property belongs.')),
    ),
    href: v.optional(v.pipe(v.string(), v.description('Link for this web property.'))),
    id: v.optional(v.pipe(v.string(), v.description('Web property ID of the form UA-XXXXX-YY.'))),
    internalWebPropertyId: v.optional(
      v.pipe(v.string(), v.description('Internal ID for this web property.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#webPropertyRef'),
      v.description('Analytics web property reference.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of this web property.'))),
  }),
  v.description('JSON template for a web property reference.'),
)

export type WebPropertyRef = v.InferOutput<typeof WebPropertyRefSchema>

export const EntityAdWordsLinkSchema = v.pipe(
  v.object({
    adWordsAccounts: v.optional(
      v.pipe(
        v.array(AdWordsAccountSchema),
        v.description(
          'A list of Google Ads client accounts. These cannot be MCC accounts. This field is required when creating a Google Ads link. It cannot be empty.',
        ),
      ),
    ),
    entity: v.optional(
      v.pipe(
        v.partial(v.object({ webPropertyRef: WebPropertyRefSchema })),
        v.description('Web property being linked.'),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Entity Google Ads link ID'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#entityAdWordsLink'),
      v.description('Resource type for entity Google Ads link.'),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('Name of the link. This field is required when creating a Google Ads link.'),
      ),
    ),
    profileIds: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('IDs of linked Views (Profiles) represented as strings.'),
      ),
    ),
    selfLink: v.optional(
      v.pipe(v.string(), v.description('URL link for this Google Analytics - Google Ads link.')),
    ),
  }),
  v.description('JSON template for Analytics Entity Google Ads Link.'),
)

export type EntityAdWordsLink = v.InferOutput<typeof EntityAdWordsLinkSchema>

export const EntityAdWordsLinksSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(EntityAdWordsLinkSchema), v.description('A list of entity Google Ads links.')),
    ),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#entityAdWordsLinks'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Next link for this Google Ads link collection.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Previous link for this Google Ads link collection.')),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
  }),
  v.description(
    'An entity Google Ads link collection provides a list of GA-Google Ads links Each resource in this collection corresponds to a single link.',
  ),
)

export type EntityAdWordsLinks = v.InferOutput<typeof EntityAdWordsLinksSchema>

export const ProfileRefSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account ID to which this view (profile) belongs.')),
    ),
    href: v.optional(v.pipe(v.string(), v.description('Link for this view (profile).'))),
    id: v.optional(v.pipe(v.string(), v.description('View (Profile) ID.'))),
    internalWebPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description('Internal ID for the web property to which this view (profile) belongs.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#profileRef'),
      v.description('Analytics view (profile) reference.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of this view (profile).'))),
    webPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Web property ID of the form UA-XXXXX-YY to which this view (profile) belongs.',
        ),
      ),
    ),
  }),
  v.description('JSON template for a linked view (profile).'),
)

export type ProfileRef = v.InferOutput<typeof ProfileRefSchema>

export const UserRefSchema = v.pipe(
  v.object({
    email: v.optional(v.pipe(v.string(), v.description('Email ID of this user.'))),
    id: v.optional(v.pipe(v.string(), v.description('User ID.'))),
    kind: v.optional(v.string(), 'analytics#userRef'),
  }),
  v.description('JSON template for a user reference.'),
)

export type UserRef = v.InferOutput<typeof UserRefSchema>

export const EntityUserLinkSchema = v.pipe(
  v.object({
    entity: v.optional(
      v.pipe(
        v.partial(
          v.object({
            accountRef: v.pipe(AccountRefSchema, v.description('Account for this link.')),
            profileRef: v.pipe(ProfileRefSchema, v.description('View (Profile) for this link.')),
            webPropertyRef: v.pipe(
              WebPropertyRefSchema,
              v.description('Web property for this link.'),
            ),
          }),
        ),
        v.description(
          'Entity for this link. It can be an account, a web property, or a view (profile).',
        ),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Entity user link ID'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#entityUserLink'),
      v.description('Resource type for entity user link.'),
    ),
    permissions: v.optional(
      v.pipe(
        v.partial(
          v.object({
            effective: v.pipe(
              v.array(v.string()),
              v.description(
                'Effective permissions represent all the permissions that a user has for this entity. These include any implied permissions (e.g., EDIT implies VIEW) or inherited permissions from the parent entity. Effective permissions are read-only.',
              ),
              v.metadata({ readOnly: true }),
            ),
            local: v.pipe(
              v.array(v.string()),
              v.description(
                'Permissions that a user has been assigned at this very level. Does not include any implied or inherited permissions. Local permissions are modifiable.',
              ),
            ),
          }),
        ),
        v.description('Permissions the user has for this entity.'),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('Self link for this resource.'))),
    userRef: v.optional(v.pipe(UserRefSchema, v.description('User reference.'))),
  }),
  v.description(
    'JSON template for an Analytics Entity-User Link. Returns permissions that a user has for an entity.',
  ),
)

export type EntityUserLink = v.InferOutput<typeof EntityUserLinkSchema>

export const EntityUserLinksSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(EntityUserLinkSchema), v.description('A list of entity user links.')),
    ),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of entries the response can contain, regardless of the actual number of entries returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#entityUserLinks'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Next link for this account collection.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Previous link for this account collection.')),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the entries, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
  }),
  v.description(
    'An entity user link collection provides a list of Analytics ACL links Each resource in this collection corresponds to a single link.',
  ),
)

export type EntityUserLinks = v.InferOutput<typeof EntityUserLinksSchema>

export const ExperimentSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(
        v.string(),
        v.description('Account ID to which this experiment belongs. This field is read-only.'),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the experiment was created. This field is read-only.'),
      ),
    ),
    description: v.optional(v.pipe(v.string(), v.description('Notes about this experiment.'))),
    editableInGaUi: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, the end user will be able to edit the experiment via the Google Analytics user interface.',
        ),
      ),
    ),
    endTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The ending time of the experiment (the time the status changed from RUNNING to ENDED). This field is present only if the experiment has ended. This field is read-only.',
        ),
      ),
    ),
    equalWeighting: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean specifying whether to distribute traffic evenly across all variations. If the value is False, content experiments follows the default behavior of adjusting traffic dynamically based on variation performance. Optional -- defaults to False. This field may not be changed for an experiment whose status is ENDED.',
        ),
      ),
    ),
    id: v.optional(
      v.pipe(
        v.string(),
        v.description('Experiment ID. Required for patch and update. Disallowed for create.'),
      ),
    ),
    internalWebPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Internal ID for the web property to which this experiment belongs. This field is read-only.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#experiment'),
      v.description('Resource type for an Analytics experiment. This field is read-only.'),
    ),
    minimumExperimentLengthInDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer number in [3, 90]. Specifies the minimum length of the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
        ),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Experiment name. This field may not be changed for an experiment whose status is ENDED. This field is required when creating an experiment.',
        ),
      ),
    ),
    objectiveMetric: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The metric that the experiment is optimizing. Valid values: "ga:goal(n)Completions", "ga:adsenseAdsClicks", "ga:adsenseAdsViewed", "ga:adsenseRevenue", "ga:bounces", "ga:pageviews", "ga:sessionDuration", "ga:transactions", "ga:transactionRevenue". This field is required if status is "RUNNING" and servingFramework is one of "REDIRECT" or "API".',
        ),
      ),
    ),
    optimizationType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Whether the objectiveMetric should be minimized or maximized. Possible values: "MAXIMUM", "MINIMUM". Optional--defaults to "MAXIMUM". Cannot be specified without objectiveMetric. Cannot be modified when status is "RUNNING" or "ENDED".',
        ),
      ),
    ),
    parentLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(
              v.string(),
              v.description(
                'Link to the view (profile) to which this experiment belongs. This field is read-only.',
              ),
            ),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#profile'),
            v.description('Value is "analytics#profile". This field is read-only.'),
          ),
        }),
        v.description(
          'Parent link for an experiment. Points to the view (profile) to which this experiment belongs.',
        ),
      ),
    ),
    profileId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'View (Profile) ID to which this experiment belongs. This field is read-only.',
        ),
      ),
    ),
    reasonExperimentEnded: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Why the experiment ended. Possible values: "STOPPED_BY_USER", "WINNER_FOUND", "EXPERIMENT_EXPIRED", "ENDED_WITH_NO_WINNER", "GOAL_OBJECTIVE_CHANGED". "ENDED_WITH_NO_WINNER" means that the experiment didn\'t expire but no winner was projected to be found. If the experiment status is changed via the API to ENDED this field is set to STOPPED_BY_USER. This field is read-only.',
        ),
      ),
    ),
    rewriteVariationUrlsAsOriginal: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean specifying whether variations URLS are rewritten to match those of the original. This field may not be changed for an experiments whose status is ENDED.',
        ),
      ),
    ),
    selfLink: v.optional(
      v.pipe(v.string(), v.description('Link for this experiment. This field is read-only.')),
    ),
    servingFramework: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The framework used to serve the experiment variations and evaluate the results. One of:  \n- REDIRECT: Google Analytics redirects traffic to different variation pages, reports the chosen variation and evaluates the results.\n- API: Google Analytics chooses and reports the variation to serve and evaluates the results; the caller is responsible for serving the selected variation.\n- EXTERNAL: The variations will be served externally and the chosen variation reported to Google Analytics. The caller is responsible for serving the selected variation and evaluating the results.',
        ),
      ),
    ),
    snippet: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The snippet of code to include on the control page(s). This field is read-only.',
        ),
      ),
    ),
    startTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The starting time of the experiment (the time the status changed from READY_TO_RUN to RUNNING). This field is present only if the experiment has started. This field is read-only.',
        ),
      ),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Experiment status. Possible values: "DRAFT", "READY_TO_RUN", "RUNNING", "ENDED". Experiments can be created in the "DRAFT", "READY_TO_RUN" or "RUNNING" state. This field is required when creating an experiment.',
        ),
      ),
    ),
    trafficCoverage: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'A floating-point number in (0, 1]. Specifies the fraction of the traffic that participates in the experiment. Can be changed for a running experiment. This field may not be changed for an experiments whose status is ENDED.',
        ),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the experiment was last modified. This field is read-only.'),
      ),
    ),
    variations: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              name: v.pipe(
                v.string(),
                v.description(
                  'The name of the variation. This field is required when creating an experiment. This field may not be changed for an experiment whose status is ENDED.',
                ),
              ),
              status: v.pipe(
                v.string(),
                v.description(
                  'Status of the variation. Possible values: "ACTIVE", "INACTIVE". INACTIVE variations are not served. This field may not be changed for an experiment whose status is ENDED.',
                ),
              ),
              url: v.pipe(
                v.string(),
                v.description(
                  'The URL of the variation. This field may not be changed for an experiment whose status is RUNNING or ENDED.',
                ),
              ),
              weight: v.pipe(
                v.number(),
                v.description(
                  'Weight that this variation should receive. Only present if the experiment is running. This field is read-only.',
                ),
              ),
              won: v.pipe(
                v.boolean(),
                v.description(
                  'True if the experiment has ended and this variation performed (statistically) significantly better than the original. This field is read-only.',
                ),
              ),
            }),
          ),
        ),
        v.description(
          'Array of variations. The first variation in the array is the original. The number of variations may not change once an experiment is in the RUNNING state. At least two variations are required before status can be set to RUNNING.',
        ),
      ),
    ),
    webPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Web property ID to which this experiment belongs. The web property ID is of the form UA-XXXXX-YY. This field is read-only.',
        ),
      ),
    ),
    winnerConfidenceLevel: v.optional(
      v.pipe(
        v.number(),
        v.description(
          'A floating-point number in (0, 1). Specifies the necessary confidence level to choose a winner. This field may not be changed for an experiments whose status is ENDED.',
        ),
      ),
    ),
    winnerFound: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean specifying whether a winner has been found for this experiment. This field is read-only.',
        ),
      ),
    ),
  }),
  v.description('JSON template for Analytics experiment resource.'),
)

export type Experiment = v.InferOutput<typeof ExperimentSchema>

export const ExperimentsSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(ExperimentSchema), v.description('A list of experiments.'))),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#experiments'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this experiment collection.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Link to previous page for this experiment collection.')),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of resources in the result.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'An experiment collection lists Analytics experiments to which the user has access. Each view (profile) can have a set of experiments. Each resource in the Experiment collection corresponds to a single Analytics experiment.',
  ),
)

export type Experiments = v.InferOutput<typeof ExperimentsSchema>

export const FilterExpressionSchema = v.pipe(
  v.object({
    caseSensitive: v.optional(
      v.pipe(v.boolean(), v.description('Determines if the filter is case sensitive.')),
    ),
    expressionValue: v.optional(v.pipe(v.string(), v.description('Filter expression value'))),
    field: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Field to filter. Possible values:  \n- Content and Traffic  \n- PAGE_REQUEST_URI, \n- PAGE_HOSTNAME, \n- PAGE_TITLE, \n- REFERRAL, \n- COST_DATA_URI (Campaign target URL), \n- HIT_TYPE, \n- INTERNAL_SEARCH_TERM, \n- INTERNAL_SEARCH_TYPE, \n- SOURCE_PROPERTY_TRACKING_ID,   \n- Campaign or AdGroup  \n- CAMPAIGN_SOURCE, \n- CAMPAIGN_MEDIUM, \n- CAMPAIGN_NAME, \n- CAMPAIGN_AD_GROUP, \n- CAMPAIGN_TERM, \n- CAMPAIGN_CONTENT, \n- CAMPAIGN_CODE, \n- CAMPAIGN_REFERRAL_PATH,   \n- E-Commerce  \n- TRANSACTION_COUNTRY, \n- TRANSACTION_REGION, \n- TRANSACTION_CITY, \n- TRANSACTION_AFFILIATION (Store or order location), \n- ITEM_NAME, \n- ITEM_CODE, \n- ITEM_VARIATION, \n- TRANSACTION_ID, \n- TRANSACTION_CURRENCY_CODE, \n- PRODUCT_ACTION_TYPE,   \n- Audience/Users  \n- BROWSER, \n- BROWSER_VERSION, \n- BROWSER_SIZE, \n- PLATFORM, \n- PLATFORM_VERSION, \n- LANGUAGE, \n- SCREEN_RESOLUTION, \n- SCREEN_COLORS, \n- JAVA_ENABLED (Boolean Field), \n- FLASH_VERSION, \n- GEO_SPEED (Connection speed), \n- VISITOR_TYPE, \n- GEO_ORGANIZATION (ISP organization), \n- GEO_DOMAIN, \n- GEO_IP_ADDRESS, \n- GEO_IP_VERSION,   \n- Location  \n- GEO_COUNTRY, \n- GEO_REGION, \n- GEO_CITY,   \n- Event  \n- EVENT_CATEGORY, \n- EVENT_ACTION, \n- EVENT_LABEL,   \n- Other  \n- CUSTOM_FIELD_1, \n- CUSTOM_FIELD_2, \n- USER_DEFINED_VALUE,   \n- Application  \n- APP_ID, \n- APP_INSTALLER_ID, \n- APP_NAME, \n- APP_VERSION, \n- SCREEN, \n- IS_APP (Boolean Field), \n- IS_FATAL_EXCEPTION (Boolean Field), \n- EXCEPTION_DESCRIPTION,   \n- Mobile device  \n- IS_MOBILE (Boolean Field, Deprecated. Use DEVICE_CATEGORY=mobile), \n- IS_TABLET (Boolean Field, Deprecated. Use DEVICE_CATEGORY=tablet), \n- DEVICE_CATEGORY, \n- MOBILE_HAS_QWERTY_KEYBOARD (Boolean Field), \n- MOBILE_HAS_NFC_SUPPORT (Boolean Field), \n- MOBILE_HAS_CELLULAR_RADIO (Boolean Field), \n- MOBILE_HAS_WIFI_SUPPORT (Boolean Field), \n- MOBILE_BRAND_NAME, \n- MOBILE_MODEL_NAME, \n- MOBILE_MARKETING_NAME, \n- MOBILE_POINTING_METHOD,   \n- Social  \n- SOCIAL_NETWORK, \n- SOCIAL_ACTION, \n- SOCIAL_ACTION_TARGET,   \n- Custom dimension  \n- CUSTOM_DIMENSION (See accompanying field index),',
        ),
      ),
    ),
    fieldIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The Index of the custom dimension. Set only if the field is a is CUSTOM_DIMENSION.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#filterExpression'),
      v.description('Kind value for filter expression'),
    ),
    matchType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Match type for this filter. Possible values are BEGINS_WITH, EQUAL, ENDS_WITH, CONTAINS, or MATCHES. GEO_DOMAIN, GEO_IP_ADDRESS, PAGE_REQUEST_URI, or PAGE_HOSTNAME filters can use any match type; all other filters must use MATCHES.',
        ),
      ),
    ),
  }),
  v.description('JSON template for an Analytics filter expression.'),
)

export type FilterExpression = v.InferOutput<typeof FilterExpressionSchema>

export const FilterSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account ID to which this filter belongs.')),
    ),
    advancedDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            caseSensitive: v.pipe(
              v.boolean(),
              v.description('Indicates if the filter expressions are case sensitive.'),
            ),
            extractA: v.pipe(v.string(), v.description('Expression to extract from field A.')),
            extractB: v.pipe(v.string(), v.description('Expression to extract from field B.')),
            fieldA: v.pipe(v.string(), v.description('Field A.')),
            fieldAIndex: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              ),
            ),
            fieldARequired: v.pipe(
              v.boolean(),
              v.description('Indicates if field A is required to match.'),
            ),
            fieldB: v.pipe(v.string(), v.description('Field B.')),
            fieldBIndex: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              ),
            ),
            fieldBRequired: v.pipe(
              v.boolean(),
              v.description('Indicates if field B is required to match.'),
            ),
            outputConstructor: v.pipe(
              v.string(),
              v.description('Expression used to construct the output value.'),
            ),
            outputToField: v.pipe(v.string(), v.description('Output field.')),
            outputToFieldIndex: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              ),
            ),
            overrideOutputField: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if the existing value of the output field, if any, should be overridden by the output expression.',
              ),
            ),
          }),
        ),
        v.description('Details for the filter of the type ADVANCED.'),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this filter was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    excludeDetails: v.optional(
      v.pipe(FilterExpressionSchema, v.description('Details for the filter of the type EXCLUDE.')),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Filter ID.'))),
    includeDetails: v.optional(
      v.pipe(FilterExpressionSchema, v.description('Details for the filter of the type INCLUDE.')),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#filter'),
      v.description('Resource type for Analytics filter.'),
      v.metadata({ readOnly: true }),
    ),
    lowercaseDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Field to use in the filter.')),
            fieldIndex: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              ),
            ),
          }),
        ),
        v.description('Details for the filter of the type LOWER.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of this filter.'))),
    parentLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(v.string(), v.description('Link to the account to which this filter belongs.')),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#account'),
            v.description('Value is "analytics#account".'),
          ),
        }),
        v.description(
          'Parent link for this filter. Points to the account to which this filter belongs.',
        ),
      ),
    ),
    searchAndReplaceDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            caseSensitive: v.pipe(
              v.boolean(),
              v.description('Determines if the filter is case sensitive.'),
            ),
            field: v.pipe(v.string(), v.description('Field to use in the filter.')),
            fieldIndex: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              ),
            ),
            replaceString: v.pipe(
              v.string(),
              v.description('Term to replace the search term with.'),
            ),
            searchString: v.pipe(v.string(), v.description('Term to search.')),
          }),
        ),
        v.description('Details for the filter of the type SEARCH_AND_REPLACE.'),
      ),
    ),
    selfLink: v.optional(
      v.pipe(v.string(), v.description('Link for this filter.'), v.metadata({ readOnly: true })),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Type of this filter. Possible values are INCLUDE, EXCLUDE, LOWERCASE, UPPERCASE, SEARCH_AND_REPLACE and ADVANCED.',
        ),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this filter was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    uppercaseDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            field: v.pipe(v.string(), v.description('Field to use in the filter.')),
            fieldIndex: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description(
                'The Index of the custom dimension. Required if field is a CUSTOM_DIMENSION.',
              ),
            ),
          }),
        ),
        v.description('Details for the filter of the type UPPER.'),
      ),
    ),
  }),
  v.description('JSON template for an Analytics account filter.'),
)

export type Filter = v.InferOutput<typeof FilterSchema>

export const FilterRefSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(
        v.string(),
        v.description('Account ID to which this filter belongs.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    href: v.optional(v.pipe(v.string(), v.description('Link for this filter.'))),
    id: v.optional(v.pipe(v.string(), v.description('Filter ID.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#filterRef'),
      v.description('Kind value for filter reference.'),
    ),
    name: v.optional(
      v.pipe(v.string(), v.description('Name of this filter.'), v.metadata({ readOnly: true })),
    ),
  }),
  v.description('JSON template for a profile filter link.'),
)

export type FilterRef = v.InferOutput<typeof FilterRefSchema>

export const FiltersSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(FilterSchema), v.description('A list of filters.'))),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(v.optional(v.string(), 'analytics#filters'), v.description('Collection type.')),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this filter collection.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Link to previous page for this filter collection.')),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'A filter collection lists filters created by users in an Analytics account. Each resource in the collection corresponds to a filter.',
  ),
)

export type Filters = v.InferOutput<typeof FiltersSchema>

export const GaDataSchema = v.pipe(
  v.object({
    columnHeaders: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              columnType: v.pipe(
                v.string(),
                v.description('Column Type. Either DIMENSION or METRIC.'),
              ),
              dataType: v.pipe(
                v.string(),
                v.description(
                  'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
                ),
              ),
              name: v.pipe(v.string(), v.description('Column name.')),
            }),
          ),
        ),
        v.description(
          'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
        ),
      ),
    ),
    containsSampledData: v.optional(
      v.pipe(v.boolean(), v.description('Determines if Analytics data contains samples.')),
    ),
    dataLastRefreshed: v.optional(
      v.pipe(v.string(), v.description('The last refreshed time in seconds for Analytics data.')),
    ),
    dataTable: v.optional(
      v.partial(
        v.object({
          cols: v.array(
            v.partial(v.object({ id: v.string(), label: v.string(), type: v.string() })),
          ),
          rows: v.array(
            v.partial(v.object({ c: v.array(v.partial(v.object({ v: v.string() }))) })),
          ),
        }),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Unique ID for this data response.'))),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(v.optional(v.string(), 'analytics#gaData'), v.description('Resource type.')),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this Analytics data query.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Link to previous page for this Analytics data query.')),
    ),
    profileInfo: v.optional(
      v.pipe(
        v.partial(
          v.object({
            accountId: v.pipe(
              v.string(),
              v.description('Account ID to which this view (profile) belongs.'),
            ),
            internalWebPropertyId: v.pipe(
              v.string(),
              v.description(
                'Internal ID for the web property to which this view (profile) belongs.',
              ),
            ),
            profileId: v.pipe(v.string(), v.description('View (Profile) ID.')),
            profileName: v.pipe(v.string(), v.description('View (Profile) name.')),
            tableId: v.pipe(v.string(), v.description('Table ID for view (profile).')),
            webPropertyId: v.pipe(
              v.string(),
              v.description('Web Property ID to which this view (profile) belongs.'),
            ),
          }),
        ),
        v.description(
          'Information for the view (profile), for which the Analytics data was requested.',
        ),
      ),
    ),
    query: v.optional(
      v.pipe(
        v.partial(
          v.object({
            dimensions: v.pipe(v.string(), v.description('List of analytics dimensions.')),
            'end-date': v.pipe(v.string(), v.description('End date.')),
            filters: v.pipe(
              v.string(),
              v.description('Comma-separated list of dimension or metric filters.'),
            ),
            ids: v.pipe(v.string(), v.description('Unique table ID.')),
            'max-results': v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Maximum results per page.'),
            ),
            metrics: v.pipe(v.array(v.string()), v.description('List of analytics metrics.')),
            samplingLevel: v.pipe(v.string(), v.description('Desired sampling level')),
            segment: v.pipe(v.string(), v.description('Analytics advanced segment.')),
            sort: v.pipe(
              v.array(v.string()),
              v.description(
                'List of dimensions or metrics based on which Analytics data is sorted.',
              ),
            ),
            'start-date': v.pipe(v.string(), v.description('Start date.')),
            'start-index': v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Start index.'),
            ),
          }),
        ),
        v.description('Analytics data request query parameters.'),
      ),
    ),
    rows: v.optional(
      v.pipe(
        v.array(v.array(v.string())),
        v.description(
          'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
        ),
      ),
    ),
    sampleSize: v.optional(
      v.pipe(v.string(), v.description('The number of samples used to calculate the result.')),
    ),
    sampleSpace: v.optional(
      v.pipe(
        v.string(),
        v.description('Total size of the sample space from which the samples were selected.'),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('Link to this page.'))),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of rows for the query, regardless of the number of rows in the response.',
        ),
      ),
    ),
    totalsForAllResults: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description(
              'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
            ),
          ),
        ),
        v.description(
          'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
        ),
      ),
    ),
  }),
  v.description('Analytics data for a given view (profile).'),
)

export type GaData = v.InferOutput<typeof GaDataSchema>

export const GoalSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account ID to which this goal belongs.')),
    ),
    active: v.optional(
      v.pipe(v.boolean(), v.description('Determines whether this goal is active.')),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this goal was created.'),
      ),
    ),
    eventDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            eventConditions: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    comparisonType: v.pipe(
                      v.string(),
                      v.description(
                        'Type of comparison. Possible values are LESS_THAN, GREATER_THAN or EQUAL.',
                      ),
                    ),
                    comparisonValue: v.pipe(
                      v.string(),
                      v.description('Value used for this comparison.'),
                    ),
                    expression: v.pipe(
                      v.string(),
                      v.description('Expression used for this match.'),
                    ),
                    matchType: v.pipe(
                      v.string(),
                      v.description(
                        'Type of the match to be performed. Possible values are REGEXP, BEGINS_WITH, or EXACT.',
                      ),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'Type of this event condition. Possible values are CATEGORY, ACTION, LABEL, or VALUE.',
                      ),
                    ),
                  }),
                ),
              ),
              v.description('List of event conditions.'),
            ),
            useEventValue: v.pipe(
              v.boolean(),
              v.description(
                'Determines if the event value should be used as the value for this goal.',
              ),
            ),
          }),
        ),
        v.description('Details for the goal of the type EVENT.'),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Goal ID.'))),
    internalWebPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description('Internal ID for the web property to which this goal belongs.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#goal'),
      v.description('Resource type for an Analytics goal.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Goal name.'))),
    parentLink: v.optional(
      v.pipe(
        v.object({
          href: v.optional(
            v.pipe(
              v.string(),
              v.description('Link to the view (profile) to which this goal belongs.'),
            ),
          ),
          type: v.pipe(
            v.optional(v.string(), 'analytics#profile'),
            v.description('Value is "analytics#profile".'),
          ),
        }),
        v.description(
          'Parent link for a goal. Points to the view (profile) to which this goal belongs.',
        ),
      ),
    ),
    profileId: v.optional(
      v.pipe(v.string(), v.description('View (Profile) ID to which this goal belongs.')),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('Link for this goal.'))),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Goal type. Possible values are URL_DESTINATION, VISIT_TIME_ON_SITE, VISIT_NUM_PAGES, AND EVENT.',
        ),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this goal was last modified.'),
      ),
    ),
    urlDestinationDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            caseSensitive: v.pipe(
              v.boolean(),
              v.description(
                'Determines if the goal URL must exactly match the capitalization of visited URLs.',
              ),
            ),
            firstStepRequired: v.pipe(
              v.boolean(),
              v.description('Determines if the first step in this goal is required.'),
            ),
            matchType: v.pipe(
              v.string(),
              v.description(
                'Match type for the goal URL. Possible values are HEAD, EXACT, or REGEX.',
              ),
            ),
            steps: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    name: v.pipe(v.string(), v.description('Step name.')),
                    number: v.pipe(
                      v.pipe(
                        v.number(),
                        v.integer(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description('Step number.'),
                    ),
                    url: v.pipe(v.string(), v.description('URL for this step.')),
                  }),
                ),
              ),
              v.description('List of steps configured for this goal funnel.'),
            ),
            url: v.pipe(v.string(), v.description('URL for this goal.')),
          }),
        ),
        v.description('Details for the goal of the type URL_DESTINATION.'),
      ),
    ),
    value: v.optional(
      v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Goal value.'),
      ),
    ),
    visitNumPagesDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            comparisonType: v.pipe(
              v.string(),
              v.description(
                'Type of comparison. Possible values are LESS_THAN, GREATER_THAN, or EQUAL.',
              ),
            ),
            comparisonValue: v.pipe(v.string(), v.description('Value used for this comparison.')),
          }),
        ),
        v.description('Details for the goal of the type VISIT_NUM_PAGES.'),
      ),
    ),
    visitTimeOnSiteDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            comparisonType: v.pipe(
              v.string(),
              v.description('Type of comparison. Possible values are LESS_THAN or GREATER_THAN.'),
            ),
            comparisonValue: v.pipe(v.string(), v.description('Value used for this comparison.')),
          }),
        ),
        v.description('Details for the goal of the type VISIT_TIME_ON_SITE.'),
      ),
    ),
    webPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Web property ID to which this goal belongs. The web property ID is of the form UA-XXXXX-YY.',
        ),
      ),
    ),
  }),
  v.description('JSON template for Analytics goal resource.'),
)

export type Goal = v.InferOutput<typeof GoalSchema>

export const GoalsSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(GoalSchema), v.description('A list of goals.'))),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(v.optional(v.string(), 'analytics#goals'), v.description('Collection type.')),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this goal collection.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Link to previous page for this goal collection.')),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of resources in the result.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'A goal collection lists Analytics goals to which the user has access. Each view (profile) can have a set of goals. Each resource in the Goal collection corresponds to a single Analytics goal.',
  ),
)

export type Goals = v.InferOutput<typeof GoalsSchema>

export const HashClientIdRequestSchema = v.pipe(
  v.object({
    clientId: v.optional(v.string()),
    kind: v.optional(v.string(), 'analytics#hashClientIdRequest'),
    webPropertyId: v.optional(v.string()),
  }),
  v.description('JSON template for a hash Client Id request resource.'),
)

export type HashClientIdRequest = v.InferOutput<typeof HashClientIdRequestSchema>

export const HashClientIdResponseSchema = v.pipe(
  v.object({
    clientId: v.optional(v.string()),
    hashedClientId: v.optional(v.string()),
    kind: v.optional(v.string(), 'analytics#hashClientIdResponse'),
    webPropertyId: v.optional(v.string()),
  }),
  v.description('JSON template for a hash Client Id response resource.'),
)

export type HashClientIdResponse = v.InferOutput<typeof HashClientIdResponseSchema>

export const IncludeConditionsSchema = v.pipe(
  v.object({
    daysToLookBack: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The look-back window lets you specify a time frame for evaluating the behavior that qualifies users for your audience. For example, if your filters include users from Central Asia, and Transactions Greater than 2, and you set the look-back window to 14 days, then any user from Central Asia whose cumulative transactions exceed 2 during the last 14 days is added to the audience.',
        ),
      ),
    ),
    isSmartList: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Boolean indicating whether this segment is a smart list. https://support.google.com/analytics/answer/4628577',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#includeConditions'),
      v.description('Resource type for include conditions.'),
    ),
    membershipDurationDays: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of days (in the range 1 to 540) a user remains in the audience.'),
      ),
    ),
    segment: v.optional(
      v.pipe(
        v.string(),
        v.description('The segment condition that will cause a user to be added to an audience.'),
      ),
    ),
  }),
  v.description('JSON template for an Analytics Remarketing Include Conditions.'),
)

export type IncludeConditions = v.InferOutput<typeof IncludeConditionsSchema>

export const LinkedForeignAccountSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account ID to which this linked foreign account belongs.')),
    ),
    eligibleForSearch: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Boolean indicating whether this is eligible for search.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Entity ad account link ID.'))),
    internalWebPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Internal ID for the web property to which this linked foreign account belongs.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#linkedForeignAccount'),
      v.description('Resource type for linked foreign account.'),
    ),
    linkedAccountId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The foreign account ID. For example the an Google Ads `linkedAccountId` has the following format XXX-XXX-XXXX.',
        ),
      ),
    ),
    remarketingAudienceId: v.optional(
      v.pipe(
        v.string(),
        v.description('Remarketing audience ID to which this linked foreign account belongs.'),
      ),
    ),
    status: v.optional(
      v.pipe(v.string(), v.description('The status of this foreign account link.')),
    ),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The type of the foreign account. For example, `ADWORDS_LINKS`, `DBM_LINKS`, `MCC_LINKS` or `OPTIMIZE`.',
        ),
      ),
    ),
    webPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Web property ID of the form UA-XXXXX-YY to which this linked foreign account belongs.',
        ),
      ),
    ),
  }),
  v.description('JSON template for an Analytics Remarketing Audience Foreign Link.'),
)

export type LinkedForeignAccount = v.InferOutput<typeof LinkedForeignAccountSchema>

export const McfDataSchema = v.pipe(
  v.object({
    columnHeaders: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              columnType: v.pipe(
                v.string(),
                v.description('Column Type. Either DIMENSION or METRIC.'),
              ),
              dataType: v.pipe(
                v.string(),
                v.description(
                  'Data type. Dimension and metric values data types such as INTEGER, DOUBLE, CURRENCY, MCF_SEQUENCE etc.',
                ),
              ),
              name: v.pipe(v.string(), v.description('Column name.')),
            }),
          ),
        ),
        v.description(
          'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
        ),
      ),
    ),
    containsSampledData: v.optional(
      v.pipe(v.boolean(), v.description('Determines if the Analytics data contains sampled data.')),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Unique ID for this data response.'))),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of rows the response can contain, regardless of the actual number of rows returned. Its value ranges from 1 to 10,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(v.optional(v.string(), 'analytics#mcfData'), v.description('Resource type.')),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this Analytics data query.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Link to previous page for this Analytics data query.')),
    ),
    profileInfo: v.optional(
      v.pipe(
        v.partial(
          v.object({
            accountId: v.pipe(
              v.string(),
              v.description('Account ID to which this view (profile) belongs.'),
            ),
            internalWebPropertyId: v.pipe(
              v.string(),
              v.description(
                'Internal ID for the web property to which this view (profile) belongs.',
              ),
            ),
            profileId: v.pipe(v.string(), v.description('View (Profile) ID.')),
            profileName: v.pipe(v.string(), v.description('View (Profile) name.')),
            tableId: v.pipe(v.string(), v.description('Table ID for view (profile).')),
            webPropertyId: v.pipe(
              v.string(),
              v.description('Web Property ID to which this view (profile) belongs.'),
            ),
          }),
        ),
        v.description(
          'Information for the view (profile), for which the Analytics data was requested.',
        ),
      ),
    ),
    query: v.optional(
      v.pipe(
        v.partial(
          v.object({
            dimensions: v.pipe(v.string(), v.description('List of analytics dimensions.')),
            'end-date': v.pipe(v.string(), v.description('End date.')),
            filters: v.pipe(
              v.string(),
              v.description('Comma-separated list of dimension or metric filters.'),
            ),
            ids: v.pipe(v.string(), v.description('Unique table ID.')),
            'max-results': v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Maximum results per page.'),
            ),
            metrics: v.pipe(v.array(v.string()), v.description('List of analytics metrics.')),
            samplingLevel: v.pipe(v.string(), v.description('Desired sampling level')),
            segment: v.pipe(v.string(), v.description('Analytics advanced segment.')),
            sort: v.pipe(
              v.array(v.string()),
              v.description(
                'List of dimensions or metrics based on which Analytics data is sorted.',
              ),
            ),
            'start-date': v.pipe(v.string(), v.description('Start date.')),
            'start-index': v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Start index.'),
            ),
          }),
        ),
        v.description('Analytics data request query parameters.'),
      ),
    ),
    rows: v.optional(
      v.pipe(
        v.array(
          v.array(
            v.pipe(
              v.partial(
                v.object({
                  conversionPathValue: v.pipe(
                    v.array(
                      v.partial(
                        v.object({
                          interactionType: v.pipe(
                            v.string(),
                            v.description(
                              'Type of an interaction on conversion path. Such as CLICK, IMPRESSION etc.',
                            ),
                          ),
                          nodeValue: v.pipe(
                            v.string(),
                            v.description(
                              'Node value of an interaction on conversion path. Such as source, medium etc.',
                            ),
                          ),
                        }),
                      ),
                    ),
                    v.description(
                      'A conversion path dimension value, containing a list of interactions with their attributes.',
                    ),
                  ),
                  primitiveValue: v.pipe(
                    v.string(),
                    v.description('A primitive dimension value. A primitive metric value.'),
                  ),
                }),
              ),
              v.description(
                'A union object representing a dimension or metric value. Only one of "primitiveValue" or "conversionPathValue" attribute will be populated.',
              ),
            ),
          ),
        ),
        v.description(
          'Analytics data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
        ),
      ),
    ),
    sampleSize: v.optional(
      v.pipe(v.string(), v.description('The number of samples used to calculate the result.')),
    ),
    sampleSpace: v.optional(
      v.pipe(
        v.string(),
        v.description('Total size of the sample space from which the samples were selected.'),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('Link to this page.'))),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of rows for the query, regardless of the number of rows in the response.',
        ),
      ),
    ),
    totalsForAllResults: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description(
              'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
            ),
          ),
        ),
        v.description(
          'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
        ),
      ),
    ),
  }),
  v.description('Multi-Channel Funnels data for a given view (profile).'),
)

export type McfData = v.InferOutput<typeof McfDataSchema>

export const ProfileFilterLinkSchema = v.pipe(
  v.object({
    filterRef: v.optional(v.pipe(FilterRefSchema, v.description('Filter for this link.'))),
    id: v.optional(v.pipe(v.string(), v.description('Profile filter link ID.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#profileFilterLink'),
      v.description('Resource type for Analytics filter.'),
      v.metadata({ readOnly: true }),
    ),
    profileRef: v.optional(
      v.pipe(ProfileRefSchema, v.description('View (Profile) for this link.')),
    ),
    rank: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "The rank of this profile filter link relative to the other filters linked to the same profile.\nFor readonly (i.e., list and get) operations, the rank always starts at 1.\nFor write (i.e., create, update, or delete) operations, you may specify a value between 0 and 255 inclusively, [0, 255]. In order to insert a link at the end of the list, either don't specify a rank or set a rank to a number greater than the largest rank in the list. In order to insert a link to the beginning of the list specify a rank that is less than or equal to 1. The new link will move all existing filters with the same or lower rank down the list. After the link is inserted/updated/deleted all profile filter links will be renumbered starting at 1.",
        ),
      ),
    ),
    selfLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link for this profile filter link.'),
        v.metadata({ readOnly: true }),
      ),
    ),
  }),
  v.description('JSON template for an Analytics profile filter link.'),
)

export type ProfileFilterLink = v.InferOutput<typeof ProfileFilterLinkSchema>

export const ProfileFilterLinksSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(ProfileFilterLinkSchema), v.description('A list of profile filter links.')),
    ),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1,000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#profileFilterLinks'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to next page for this profile filter link collection.'),
      ),
    ),
    previousLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to previous page for this profile filter link collection.'),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'A profile filter link collection lists profile filter links between profiles and filters. Each resource in the collection corresponds to a profile filter link.',
  ),
)

export type ProfileFilterLinks = v.InferOutput<typeof ProfileFilterLinksSchema>

export const ProfilesSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(ProfileSchema), v.description('A list of views (profiles).'))),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(v.optional(v.string(), 'analytics#profiles'), v.description('Collection type.')),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this view (profile) collection.')),
    ),
    previousLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to previous page for this view (profile) collection.'),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'A view (profile) collection lists Analytics views (profiles) to which the user has access. Each resource in the collection corresponds to a single Analytics view (profile).',
  ),
)

export type Profiles = v.InferOutput<typeof ProfilesSchema>

export const RealtimeDataSchema = v.pipe(
  v.object({
    columnHeaders: v.optional(
      v.pipe(
        v.array(
          v.partial(
            v.object({
              columnType: v.pipe(
                v.string(),
                v.description('Column Type. Either DIMENSION or METRIC.'),
              ),
              dataType: v.pipe(
                v.string(),
                v.description(
                  'Data type. Dimension column headers have only STRING as the data type. Metric column headers have data types for metric values such as INTEGER, DOUBLE, CURRENCY etc.',
                ),
              ),
              name: v.pipe(v.string(), v.description('Column name.')),
            }),
          ),
        ),
        v.description(
          'Column headers that list dimension names followed by the metric names. The order of dimensions and metrics is same as specified in the request.',
        ),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Unique ID for this data response.'))),
    kind: v.pipe(v.optional(v.string(), 'analytics#realtimeData'), v.description('Resource type.')),
    profileInfo: v.optional(
      v.pipe(
        v.partial(
          v.object({
            accountId: v.pipe(
              v.string(),
              v.description('Account ID to which this view (profile) belongs.'),
            ),
            internalWebPropertyId: v.pipe(
              v.string(),
              v.description(
                'Internal ID for the web property to which this view (profile) belongs.',
              ),
            ),
            profileId: v.pipe(v.string(), v.description('View (Profile) ID.')),
            profileName: v.pipe(v.string(), v.description('View (Profile) name.')),
            tableId: v.pipe(v.string(), v.description('Table ID for view (profile).')),
            webPropertyId: v.pipe(
              v.string(),
              v.description('Web Property ID to which this view (profile) belongs.'),
            ),
          }),
        ),
        v.description(
          'Information for the view (profile), for which the real time data was requested.',
        ),
      ),
    ),
    query: v.optional(
      v.pipe(
        v.partial(
          v.object({
            dimensions: v.pipe(v.string(), v.description('List of real time dimensions.')),
            filters: v.pipe(
              v.string(),
              v.description('Comma-separated list of dimension or metric filters.'),
            ),
            ids: v.pipe(v.string(), v.description('Unique table ID.')),
            'max-results': v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Maximum results per page.'),
            ),
            metrics: v.pipe(v.array(v.string()), v.description('List of real time metrics.')),
            sort: v.pipe(
              v.array(v.string()),
              v.description(
                'List of dimensions or metrics based on which real time data is sorted.',
              ),
            ),
          }),
        ),
        v.description('Real time data request query parameters.'),
      ),
    ),
    rows: v.optional(
      v.pipe(
        v.array(v.array(v.string())),
        v.description(
          'Real time data rows, where each row contains a list of dimension values followed by the metric values. The order of dimensions and metrics is same as specified in the request.',
        ),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('Link to this page.'))),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of rows for the query, regardless of the number of rows in the response.',
        ),
      ),
    ),
    totalsForAllResults: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.string(),
            v.description(
              'Key-value pair for the total value of a metric. Key is the metric name and the value is the total value for that metric.',
            ),
          ),
        ),
        v.description(
          'Total values for the requested metrics over all the results, not just the results returned in this response. The order of the metric totals is same as the metric order specified in the request.',
        ),
      ),
    ),
  }),
  v.description('Real time data for a given view (profile).'),
)

export type RealtimeData = v.InferOutput<typeof RealtimeDataSchema>

export const RemarketingAudienceSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account ID to which this remarketing audience belongs.')),
    ),
    audienceDefinition: v.optional(
      v.pipe(
        v.partial(
          v.object({
            includeConditions: v.pipe(
              IncludeConditionsSchema,
              v.description('Defines the conditions to include users to the audience.'),
            ),
          }),
        ),
        v.description(
          'The simple audience definition that will cause a user to be added to an audience.',
        ),
      ),
    ),
    audienceType: v.optional(
      v.pipe(v.string(), v.description('The type of audience, either SIMPLE or STATE_BASED.')),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this remarketing audience was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of this remarketing audience.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    id: v.optional(v.pipe(v.string(), v.description('Remarketing Audience ID.'))),
    internalWebPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Internal ID for the web property to which this remarketing audience belongs.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#remarketingAudience'),
      v.description('Collection type.'),
    ),
    linkedAdAccounts: v.optional(
      v.pipe(
        v.array(LinkedForeignAccountSchema),
        v.description(
          'The linked ad accounts associated with this remarketing audience. A remarketing audience can have only one linkedAdAccount currently.',
        ),
      ),
    ),
    linkedViews: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description('The views (profiles) that this remarketing audience is linked to.'),
      ),
    ),
    name: v.optional(v.pipe(v.string(), v.description('The name of this remarketing audience.'))),
    stateBasedAudienceDefinition: v.optional(
      v.pipe(
        v.partial(
          v.object({
            excludeConditions: v.pipe(
              v.partial(
                v.object({
                  exclusionDuration: v.pipe(
                    v.string(),
                    v.description('Whether to make the exclusion TEMPORARY or PERMANENT.'),
                  ),
                  segment: v.pipe(
                    v.string(),
                    v.description(
                      'The segment condition that will cause a user to be removed from an audience.',
                    ),
                  ),
                }),
              ),
              v.description('Defines the conditions to exclude users from the audience.'),
            ),
            includeConditions: v.pipe(
              IncludeConditionsSchema,
              v.description('Defines the conditions to include users to the audience.'),
            ),
          }),
        ),
        v.description(
          'A state based audience definition that will cause a user to be added or removed from an audience.',
        ),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this remarketing audience was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    webPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Web property ID of the form UA-XXXXX-YY to which this remarketing audience belongs.',
        ),
      ),
    ),
  }),
  v.description('JSON template for an Analytics remarketing audience.'),
)

export type RemarketingAudience = v.InferOutput<typeof RemarketingAudienceSchema>

export const RemarketingAudiencesSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(RemarketingAudienceSchema), v.description('A list of remarketing audiences.')),
    ),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#remarketingAudiences'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to next page for this remarketing audience collection.'),
      ),
    ),
    previousLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to previous page for this view (profile) collection.'),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'A remarketing audience collection lists Analytics remarketing audiences to which the user has access. Each resource in the collection corresponds to a single Analytics remarketing audience.',
  ),
)

export type RemarketingAudiences = v.InferOutput<typeof RemarketingAudiencesSchema>

export const SegmentSchema = v.pipe(
  v.object({
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the segment was created.'),
      ),
    ),
    definition: v.optional(v.pipe(v.string(), v.description('Segment definition.'))),
    id: v.optional(v.pipe(v.string(), v.description('Segment ID.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#segment'),
      v.description('Resource type for Analytics segment.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Segment name.'))),
    segmentId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "Segment ID. Can be used with the 'segment' parameter in Core Reporting API.",
        ),
      ),
    ),
    selfLink: v.optional(v.pipe(v.string(), v.description('Link for this segment.'))),
    type: v.optional(
      v.pipe(
        v.string(),
        v.description('Type for a segment. Possible values are "BUILT_IN" or "CUSTOM".'),
      ),
    ),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time the segment was last modified.'),
      ),
    ),
  }),
  v.description('JSON template for an Analytics segment.'),
)

export type Segment = v.InferOutput<typeof SegmentSchema>

export const SegmentsSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(SegmentSchema), v.description('A list of segments.'))),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#segments'),
      v.description('Collection type for segments.'),
    ),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this segment collection.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Link to previous page for this segment collection.')),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'An segment collection lists Analytics segments that the user has access to. Each resource in the collection corresponds to a single Analytics segment.',
  ),
)

export type Segments = v.InferOutput<typeof SegmentsSchema>

export const UnsampledReportSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account ID to which this unsampled report belongs.')),
    ),
    cloudStorageDownloadDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            bucketId: v.pipe(
              v.string(),
              v.description('Id of the bucket the file object is stored in.'),
            ),
            objectId: v.pipe(
              v.string(),
              v.description('Id of the file object containing the report data.'),
            ),
          }),
        ),
        v.description('Download details for a file stored in Google Cloud Storage.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    created: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this unsampled report was created.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    dimensions: v.optional(
      v.pipe(v.string(), v.description('The dimensions for the unsampled report.')),
    ),
    downloadType: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The type of download you need to use for the report data file. Possible values include `GOOGLE_DRIVE` and `GOOGLE_CLOUD_STORAGE`. If the value is `GOOGLE_DRIVE`, see the `driveDownloadDetails` field. If the value is `GOOGLE_CLOUD_STORAGE`, see the `cloudStorageDownloadDetails` field.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    driveDownloadDetails: v.optional(
      v.pipe(
        v.partial(
          v.object({
            documentId: v.pipe(
              v.string(),
              v.description('Id of the document/file containing the report data.'),
            ),
          }),
        ),
        v.description('Download details for a file stored in Google Drive.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    'end-date': v.optional(
      v.pipe(v.string(), v.description('The end date for the unsampled report.')),
    ),
    filters: v.optional(v.pipe(v.string(), v.description('The filters for the unsampled report.'))),
    id: v.optional(v.pipe(v.string(), v.description('Unsampled report ID.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#unsampledReport'),
      v.description('Resource type for an Analytics unsampled report.'),
      v.metadata({ readOnly: true }),
    ),
    metrics: v.optional(v.pipe(v.string(), v.description('The metrics for the unsampled report.'))),
    profileId: v.optional(
      v.pipe(
        v.string(),
        v.description('View (Profile) ID to which this unsampled report belongs.'),
      ),
    ),
    segment: v.optional(v.pipe(v.string(), v.description('The segment for the unsampled report.'))),
    selfLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link for this unsampled report.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    'start-date': v.optional(
      v.pipe(v.string(), v.description('The start date for the unsampled report.')),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Status of this unsampled report. Possible values are PENDING, COMPLETED, or FAILED.',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    title: v.optional(v.pipe(v.string(), v.description('Title of the unsampled report.'))),
    updated: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this unsampled report was last modified.'),
        v.metadata({ readOnly: true }),
      ),
    ),
    webPropertyId: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Web property ID to which this unsampled report belongs. The web property ID is of the form UA-XXXXX-YY.',
        ),
      ),
    ),
  }),
  v.description('JSON template for Analytics unsampled report resource.'),
)

export type UnsampledReport = v.InferOutput<typeof UnsampledReportSchema>

export const UnsampledReportsSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(UnsampledReportSchema), v.description('A list of unsampled reports.')),
    ),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#unsampledReports'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this unsampled report collection.')),
    ),
    previousLink: v.optional(
      v.pipe(
        v.string(),
        v.description('Link to previous page for this unsampled report collection.'),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of resources in the result.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'An unsampled report collection lists Analytics unsampled reports to which the user has access. Each view (profile) can have a set of unsampled reports. Each resource in the unsampled report collection corresponds to a single Analytics unsampled report.',
  ),
)

export type UnsampledReports = v.InferOutput<typeof UnsampledReportsSchema>

export const UploadSchema = v.pipe(
  v.object({
    accountId: v.optional(
      v.pipe(v.string(), v.description('Account Id to which this upload belongs.')),
    ),
    customDataSourceId: v.optional(
      v.pipe(v.string(), v.description('Custom data source Id to which this data import belongs.')),
    ),
    errors: v.optional(
      v.pipe(v.array(v.string()), v.description('Data import errors collection.')),
    ),
    id: v.optional(v.pipe(v.string(), v.description('A unique ID for this upload.'))),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#upload'),
      v.description('Resource type for Analytics upload.'),
    ),
    status: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Upload status. Possible values: PENDING, COMPLETED, FAILED, DELETING, DELETED.',
        ),
      ),
    ),
    uploadTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Time this file is uploaded.'),
      ),
    ),
  }),
  v.description('Metadata returned for an upload operation.'),
)

export type Upload = v.InferOutput<typeof UploadSchema>

export const UploadsSchema = v.pipe(
  v.object({
    items: v.optional(v.pipe(v.array(UploadSchema), v.description('A list of uploads.'))),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(v.optional(v.string(), 'analytics#uploads'), v.description('Collection type.')),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this upload collection.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Link to previous page for this upload collection.')),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of resources in the result.',
        ),
      ),
    ),
  }),
  v.description(
    'Upload collection lists Analytics uploads to which the user has access. Each custom data source can have a set of uploads. Each resource in the upload collection corresponds to a single Analytics data upload.',
  ),
)

export type Uploads = v.InferOutput<typeof UploadsSchema>

export const UserDeletionRequestSchema = v.pipe(
  v.object({
    deletionRequestTime: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'This marks the point in time for which all user data before should be deleted',
        ),
        v.metadata({ readOnly: true }),
      ),
    ),
    firebaseProjectId: v.optional(v.pipe(v.string(), v.description('Firebase Project Id'))),
    id: v.optional(
      v.pipe(
        v.partial(
          v.object({
            type: v.pipe(v.string(), v.description('Type of user')),
            userId: v.pipe(v.string(), v.description("The User's id")),
          }),
        ),
        v.description('User ID.'),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#userDeletionRequest'),
      v.description('Value is "analytics#userDeletionRequest".'),
    ),
    propertyId: v.optional(v.pipe(v.string(), v.description('Property ID'))),
    webPropertyId: v.optional(
      v.pipe(v.string(), v.description('Web property ID of the form UA-XXXXX-YY.')),
    ),
  }),
  v.description('JSON template for a user deletion request resource.'),
)

export type UserDeletionRequest = v.InferOutput<typeof UserDeletionRequestSchema>

export const WebpropertiesSchema = v.pipe(
  v.object({
    items: v.optional(
      v.pipe(v.array(WebpropertySchema), v.description('A list of web properties.')),
    ),
    itemsPerPage: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The maximum number of resources the response can contain, regardless of the actual number of resources returned. Its value ranges from 1 to 1000 with a value of 1000 by default, or otherwise specified by the max-results query parameter.',
        ),
      ),
    ),
    kind: v.pipe(
      v.optional(v.string(), 'analytics#webproperties'),
      v.description('Collection type.'),
    ),
    nextLink: v.optional(
      v.pipe(v.string(), v.description('Link to next page for this web property collection.')),
    ),
    previousLink: v.optional(
      v.pipe(v.string(), v.description('Link to previous page for this web property collection.')),
    ),
    startIndex: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The starting index of the resources, which is 1 by default or otherwise specified by the start-index query parameter.',
        ),
      ),
    ),
    totalResults: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of results for the query, regardless of the number of results in the response.',
        ),
      ),
    ),
    username: v.optional(v.pipe(v.string(), v.description('Email ID of the authenticated user'))),
  }),
  v.description(
    'A web property collection lists Analytics web properties to which the user has access. Each resource in the collection corresponds to a single Analytics web property.',
  ),
)

export type Webproperties = v.InferOutput<typeof WebpropertiesSchema>

export const AltParamsSchema = v.literal('json')
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UserIpParamsSchema = v.string()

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
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
    ids: v.string(),
    'start-date': v.string(),
    'end-date': v.string(),
    metrics: v.string(),
    dimensions: v.optional(v.string()),
    filters: v.optional(v.string()),
    'include-empty-rows': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    'max-results': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    output: v.optional(v.picklist(['dataTable', 'json'])),
    samplingLevel: v.optional(v.picklist(['DEFAULT', 'FASTER', 'HIGHER_PRECISION'])),
    segment: v.optional(v.string()),
    sort: v.optional(v.string()),
    'start-index': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
  }),
  response: GaDataSchema,
})

export const getDataMcfHandler = defineHandler({
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
    ids: v.string(),
    'start-date': v.string(),
    'end-date': v.string(),
    metrics: v.string(),
    dimensions: v.optional(v.string()),
    filters: v.optional(v.string()),
    'max-results': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    samplingLevel: v.optional(v.picklist(['DEFAULT', 'FASTER', 'HIGHER_PRECISION'])),
    sort: v.optional(v.string()),
    'start-index': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    ),
  }),
  response: McfDataSchema,
})

export const getDataRealtimeHandler = defineHandler({
  query: v.object({
    alt: v.optional(v.literal('json')),
    fields: v.optional(v.string()),
    key: v.optional(v.string()),
    oauth_token: v.optional(v.string()),
    prettyPrint: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    quotaUser: v.optional(v.string()),
    userIp: v.optional(v.string()),
    ids: v.string(),
    metrics: v.string(),
    dimensions: v.optional(v.string()),
    filters: v.optional(v.string()),
    'max-results': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    ),
    sort: v.optional(v.string()),
  }),
  response: RealtimeDataSchema,
})

export const getManagementAccountSummariesHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'start-index': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    }),
  ),
  response: AccountSummariesSchema,
})

export const getManagementAccountsHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'start-index': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    }),
  ),
  response: AccountsSchema,
})

export const getManagementAccountsAccountIdEntityUserLinksHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'start-index': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    }),
  ),
  response: EntityUserLinksSchema,
})

export const postManagementAccountsAccountIdEntityUserLinksHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: EntityUserLinkSchema,
  response: EntityUserLinkSchema,
})

export const putManagementAccountsAccountIdEntityUserLinksLinkIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), linkId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: EntityUserLinkSchema,
  response: EntityUserLinkSchema,
})

export const deleteManagementAccountsAccountIdEntityUserLinksLinkIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), linkId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
})

export const getManagementAccountsAccountIdFiltersHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'start-index': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    }),
  ),
  response: FiltersSchema,
})

export const postManagementAccountsAccountIdFiltersHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: FilterSchema,
  response: FilterSchema,
})

export const getManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), filterId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: FilterSchema,
})

export const putManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), filterId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: FilterSchema,
  response: FilterSchema,
})

export const deleteManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), filterId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: FilterSchema,
})

export const patchManagementAccountsAccountIdFiltersFilterIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), filterId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: FilterSchema,
  response: FilterSchema,
})

export const getManagementAccountsAccountIdWebpropertiesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'start-index': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    }),
  ),
  response: WebpropertiesSchema,
})

export const postManagementAccountsAccountIdWebpropertiesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: WebpropertySchema,
  response: WebpropertySchema,
})

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: WebpropertySchema,
})

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: WebpropertySchema,
  response: WebpropertySchema,
})

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: WebpropertySchema,
  response: WebpropertySchema,
})

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: CustomDataSourcesSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdDeleteUploadDataHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      customDataSourceId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: AnalyticsDataimportDeleteUploadDataRequestSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      customDataSourceId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: UploadsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      customDataSourceId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: UploadSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDataSourcesCustomDataSourceIdUploadsUploadIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      customDataSourceId: v.string(),
      uploadId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: UploadSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: CustomDimensionsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: CustomDimensionSchema,
    response: CustomDimensionSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      customDimensionId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: CustomDimensionSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      customDimensionId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        ignoreCustomDataSourceLinks: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    json: CustomDimensionSchema,
    response: CustomDimensionSchema,
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomDimensionsCustomDimensionIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      customDimensionId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        ignoreCustomDataSourceLinks: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    json: CustomDimensionSchema,
    response: CustomDimensionSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: CustomMetricsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: CustomMetricSchema,
    response: CustomMetricSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      customMetricId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: CustomMetricSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      customMetricId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        ignoreCustomDataSourceLinks: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    json: CustomMetricSchema,
    response: CustomMetricSchema,
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdCustomMetricsCustomMetricIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      customMetricId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        ignoreCustomDataSourceLinks: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      }),
    ),
    json: CustomMetricSchema,
    response: CustomMetricSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: EntityAdWordsLinksSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: EntityAdWordsLinkSchema,
    response: EntityAdWordsLinkSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      webPropertyAdWordsLinkId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: EntityAdWordsLinkSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      webPropertyAdWordsLinkId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: EntityAdWordsLinkSchema,
    response: EntityAdWordsLinkSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      webPropertyAdWordsLinkId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityAdWordsLinksWebPropertyAdWordsLinkIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      webPropertyAdWordsLinkId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: EntityAdWordsLinkSchema,
    response: EntityAdWordsLinkSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: EntityUserLinksSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: EntityUserLinkSchema,
    response: EntityUserLinkSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), linkId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: EntityUserLinkSchema,
    response: EntityUserLinkSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), linkId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: ProfilesSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: ProfileSchema,
    response: ProfileSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: ProfileSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: ProfileSchema,
    response: ProfileSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: ProfileSchema,
    response: ProfileSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: EntityUserLinksSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: EntityUserLinkSchema,
    response: EntityUserLinkSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      linkId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: EntityUserLinkSchema,
    response: EntityUserLinkSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdEntityUserLinksLinkIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      linkId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: ExperimentsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: ExperimentSchema,
    response: ExperimentSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      experimentId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: ExperimentSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      experimentId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: ExperimentSchema,
    response: ExperimentSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      experimentId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdExperimentsExperimentIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      experimentId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: ExperimentSchema,
    response: ExperimentSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: GoalsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: GoalSchema,
    response: GoalSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      goalId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: GoalSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      goalId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: GoalSchema,
    response: GoalSchema,
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdGoalsGoalIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      goalId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: GoalSchema,
    response: GoalSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: ProfileFilterLinksSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: ProfileFilterLinkSchema,
    response: ProfileFilterLinkSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      linkId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: ProfileFilterLinkSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      linkId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: ProfileFilterLinkSchema,
    response: ProfileFilterLinkSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      linkId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdProfileFilterLinksLinkIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      linkId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: ProfileFilterLinkSchema,
    response: ProfileFilterLinkSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      }),
    ),
    response: UnsampledReportsSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string(), profileId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: UnsampledReportSchema,
    response: UnsampledReportSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      unsampledReportId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: UnsampledReportSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdProfilesProfileIdUnsampledReportsUnsampledReportIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      profileId: v.string(),
      unsampledReportId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
        'max-results': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        'start-index': v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        type: v.string(),
      }),
    ),
    response: RemarketingAudiencesSchema,
  })

export const postManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), webPropertyId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: RemarketingAudienceSchema,
    response: RemarketingAudienceSchema,
  })

export const getManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      remarketingAudienceId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    response: RemarketingAudienceSchema,
  })

export const putManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      remarketingAudienceId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: RemarketingAudienceSchema,
    response: RemarketingAudienceSchema,
  })

export const deleteManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      remarketingAudienceId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  })

export const patchManagementAccountsAccountIdWebpropertiesWebPropertyIdRemarketingAudiencesRemarketingAudienceIdHandler =
  defineHandler({
    param: v.object({
      accountId: v.string(),
      webPropertyId: v.string(),
      remarketingAudienceId: v.string(),
    }),
    query: v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
    json: RemarketingAudienceSchema,
    response: RemarketingAudienceSchema,
  })

export const postManagementClientIdHashClientIdHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: HashClientIdRequestSchema,
  response: HashClientIdResponseSchema,
})

export const getManagementSegmentsHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
      'max-results': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'start-index': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
      ),
    }),
  ),
  response: SegmentsSchema,
})

export const getMetadataReportTypeColumnsHandler = defineHandler({
  param: v.object({ reportType: v.string() }),
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  response: ColumnsSchema,
})

export const postProvisioningCreateAccountTicketHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: AccountTicketSchema,
  response: AccountTicketSchema,
})

export const postProvisioningCreateAccountTreeHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: AccountTreeRequestSchema,
  response: AccountTreeResponseSchema,
})

export const postUserDeletionUserDeletionRequestsUpsertHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.literal('json'),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      userIp: v.string(),
    }),
  ),
  json: UserDeletionRequestSchema,
  response: UserDeletionRequestSchema,
})
