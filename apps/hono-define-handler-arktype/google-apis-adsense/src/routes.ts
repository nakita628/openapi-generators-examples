import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const AccountSchema = scope({
  AccountSchema: {
    'creation_time?': 'string',
    'id?': ['string', '@', 'Unique identifier of this account.'],
    'kind?': ['string', '@', 'Kind of resource this is, in this case adsense#account.'],
    'name?': ['string', '@', 'Name of this account.'],
    'premium?': ['boolean', '@', 'Whether this account is premium.'],
    'subAccounts?': ['AccountSchema[]', '@', 'Sub accounts of the this account.'],
    'timezone?': ['string', '@', 'AdSense timezone of this account.'],
  },
}).export().AccountSchema

export type Account = typeof AccountSchema.infer

export const AccountsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(AccountSchema).array().describe('The accounts returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsense#accounts.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through accounts. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
})

export type Accounts = typeof AccountsSchema.infer

export const AdClientSchema = type({
  'arcOptIn?': type('boolean').describe('Whether this ad client is opted in to ARC.'),
  'id?': type('string').describe('Unique identifier of this ad client.'),
  'kind?': type('string').describe('Kind of resource this is, in this case adsense#adClient.'),
  'productCode?': type('string').describe(
    "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
  ),
  'supportsReporting?': type('boolean').describe(
    'Whether this ad client supports being reported on.',
  ),
})

export type AdClient = typeof AdClientSchema.infer

export const AdClientsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(AdClientSchema).array().describe('The ad clients returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsense#adClients.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
})

export type AdClients = typeof AdClientsSchema.infer

export const AdCodeSchema = type({
  'adCode?': type('string').describe('The Auto ad code snippet. The ad code snippet.'),
  'ampBody?': type('string').describe(
    'The AMP Auto ad code snippet that goes in the body of an AMP page.',
  ),
  'ampHead?': type('string').describe(
    'The AMP Auto ad code snippet that goes in the head of an AMP page.',
  ),
  'kind?': type('string').describe('Kind this is, in this case adsense#adCode.'),
})

export type AdCode = typeof AdCodeSchema.infer

export const AdStyleSchema = type({
  'colors?': type({
    'background?': type('string').describe('The color of the ad background.'),
    'border?': type('string').describe('The color of the ad border.'),
    'text?': type('string').describe('The color of the ad text.'),
    'title?': type('string').describe('The color of the ad title.'),
    'url?': type('string').describe('The color of the ad url.'),
  }).describe(
    'The colors which are included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
  ),
  'corners?': type('string').describe(
    'The style of the corners in the ad (deprecated: never populated, ignored).',
  ),
  'font?': type({
    'family?': type('string').describe('The family of the font.'),
    'size?': type('string').describe('The size of the font.'),
  }).describe('The font which is included in the style.'),
  'kind?': type('string').describe('Kind this is, in this case adsense#adStyle.'),
})

export type AdStyle = typeof AdStyleSchema.infer

export const AdUnitSchema = type({
  'code?': type('string').describe(
    'Identity code of this ad unit, not necessarily unique across ad clients.',
  ),
  'contentAdsSettings?': type({
    'backupOption?': type({
      'color?': type('string').describe('Color to use when type is set to COLOR.'),
      'type?': type('string').describe(
        'Type of the backup option. Possible values are BLANK, COLOR and URL.',
      ),
      'url?': type('string').describe('URL to use when type is set to URL.'),
    }).describe('The backup option to be used in instances where no ad is available.'),
    'size?': type('string').describe('Size of this ad unit.'),
    'type?': type('string').describe('Type of this ad unit.'),
  }).describe(
    'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
  ),
  'customStyle?': AdStyleSchema.describe('Custom style information specific to this ad unit.'),
  'feedAdsSettings?': type({
    'adPosition?': type('string').describe('The position of the ads relative to the feed entries.'),
    'frequency?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'The frequency at which ads should appear in the feed (i.e. every N entries).',
    ),
    'minimumWordCount?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('The minimum length an entry should be in order to have attached ads.'),
    'type?': type('string').describe('The type of ads which should appear.'),
  }).describe('Settings specific to feed ads (AFF) - deprecated.'),
  'id?': type('string').describe(
    'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
  ),
  'kind?': type('string').describe('Kind of resource this is, in this case adsense#adUnit.'),
  'mobileContentAdsSettings?': type({
    'markupLanguage?': type('string').describe('The markup language to use for this ad unit.'),
    'scriptingLanguage?': type('string').describe(
      'The scripting language to use for this ad unit.',
    ),
    'size?': type('string').describe('Size of this ad unit.'),
    'type?': type('string').describe('Type of this ad unit.'),
  }).describe('Settings specific to WAP mobile content ads (AFMC) - deprecated.'),
  'name?': type('string').describe('Name of this ad unit.'),
  'savedStyleId?': type('string').describe(
    "ID of the saved ad style which holds this ad unit's style information.",
  ),
  'status?': type('string').describe(
    'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
  ),
})

export type AdUnit = typeof AdUnitSchema.infer

export const AdUnitsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(AdUnitSchema).array().describe('The ad units returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsense#adUnits.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
})

export type AdUnits = typeof AdUnitsSchema.infer

export const AdsenseReportsGenerateResponseSchema = type({
  'averages?': type('string[]').describe(
    'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
  ),
  'endDate?': type('string').describe('The requested end date in yyyy-mm-dd format.'),
  'headers?': type(
    type({
      'currency?': type('string').describe(
        'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
      ),
      'name?': type('string').describe('The name of the header.'),
      'type?': type('string').describe(
        'The type of the header; one of DIMENSION, METRIC_TALLY, METRIC_RATIO, or METRIC_CURRENCY.',
      ),
    }),
  )
    .array()
    .describe(
      'The header information of the columns requested in the report. This is a list of headers; one for each dimension in the request, followed by one for each metric in the request.',
    ),
  'kind?': type('string').describe('Kind this is, in this case adsense#report.'),
  'rows?': type('string[][]').describe(
    'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
  ),
  'startDate?': type('string').describe('The requested start date in yyyy-mm-dd format.'),
  'totalMatchedRows?': type('string').describe(
    'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
  ),
  'totals?': type('string[]').describe(
    'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
  ),
  'warnings?': type('string[]').describe('Any warnings associated with generation of the report.'),
})

export type AdsenseReportsGenerateResponse = typeof AdsenseReportsGenerateResponseSchema.infer

export const AlertSchema = type({
  'id?': type('string').describe(
    'Unique identifier of this alert. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
  ),
  'isDismissible?': type('boolean').describe('Whether this alert can be dismissed.'),
  'kind?': type('string').describe('Kind of resource this is, in this case adsense#alert.'),
  'message?': type('string').describe('The localized alert message.'),
  'severity?': type('string').describe(
    'Severity of this alert. Possible values: INFO, WARNING, SEVERE.',
  ),
  'type?': type('string').describe(
    'Type of this alert. Possible values: SELF_HOLD, MIGRATED_TO_BILLING3, ADDRESS_PIN_VERIFICATION, PHONE_PIN_VERIFICATION, CORPORATE_ENTITY, GRAYLISTED_PUBLISHER, API_HOLD.',
  ),
})

export type Alert = typeof AlertSchema.infer

export const AlertsSchema = type({
  'items?': type(AlertSchema).array().describe('The alerts returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsense#alerts.'),
})

export type Alerts = typeof AlertsSchema.infer

export const CustomChannelSchema = type({
  'code?': type('string').describe(
    'Code of this custom channel, not necessarily unique across ad clients.',
  ),
  'id?': type('string').describe(
    'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
  ),
  'kind?': type('string').describe('Kind of resource this is, in this case adsense#customChannel.'),
  'name?': type('string').describe('Name of this custom channel.'),
  'targetingInfo?': type({
    'adsAppearOn?': type('string').describe('The name used to describe this channel externally.'),
    'description?': type('string').describe('The external description of the channel.'),
    'location?': type('string').describe(
      'The locations in which ads appear. (Only valid for content and mobile content ads (deprecated)). Acceptable values for content ads are: TOP_LEFT, TOP_CENTER, TOP_RIGHT, MIDDLE_LEFT, MIDDLE_CENTER, MIDDLE_RIGHT, BOTTOM_LEFT, BOTTOM_CENTER, BOTTOM_RIGHT, MULTIPLE_LOCATIONS. Acceptable values for mobile content ads (deprecated) are: TOP, MIDDLE, BOTTOM, MULTIPLE_LOCATIONS.',
    ),
    'siteLanguage?': type('string').describe('The language of the sites ads will be displayed on.'),
  }).describe('The targeting information of this custom channel, if activated.'),
})

export type CustomChannel = typeof CustomChannelSchema.infer

export const CustomChannelsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(CustomChannelSchema)
    .array()
    .describe('The custom channels returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsense#customChannels.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
})

export type CustomChannels = typeof CustomChannelsSchema.infer

export const ReportingMetadataEntrySchema = type({
  'compatibleDimensions?': type('string[]').describe(
    'For metrics this is a list of dimension IDs which the metric is compatible with, for dimensions it is a list of compatibility groups the dimension belongs to.',
  ),
  'compatibleMetrics?': type('string[]').describe(
    'The names of the metrics the dimension or metric this reporting metadata entry describes is compatible with.',
  ),
  'id?': type('string').describe(
    'Unique identifier of this reporting metadata entry, corresponding to the name of the appropriate dimension or metric.',
  ),
  'kind?': type('string').describe(
    'Kind of resource this is, in this case adsense#reportingMetadataEntry.',
  ),
  'requiredDimensions?': type('string[]').describe(
    'The names of the dimensions which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
  ),
  'requiredMetrics?': type('string[]').describe(
    'The names of the metrics which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
  ),
  'supportedProducts?': type('string[]').describe(
    'The codes of the projects supported by the dimension or metric this reporting metadata entry describes.',
  ),
})

export type ReportingMetadataEntry = typeof ReportingMetadataEntrySchema.infer

export const MetadataSchema = type({
  'items?': type(ReportingMetadataEntrySchema).array(),
  'kind?': type('string').describe('Kind of list this is, in this case adsense#metadata.'),
})

export type Metadata = typeof MetadataSchema.infer

export const PaymentSchema = type({
  'id?': type('string').describe('Unique identifier of this Payment.'),
  'kind?': type('string').describe('Kind of resource this is, in this case adsense#payment.'),
  'paymentAmount?': type('string').describe('The amount to be paid.'),
  'paymentAmountCurrencyCode?': type('string').describe(
    'The currency code for the amount to be paid.',
  ),
  'paymentDate?': type('string').describe(
    'The date this payment was/will be credited to the user, or none if the payment threshold has not been met.',
  ),
})

export type Payment = typeof PaymentSchema.infer

export const PaymentsSchema = type({
  'items?': type(PaymentSchema)
    .array()
    .describe(
      "The list of Payments for the account. One or both of a) the account's most recent payment; and b) the account's upcoming payment.",
    ),
  'kind?': type('string').describe('Kind of list this is, in this case adsense#payments.'),
})

export type Payments = typeof PaymentsSchema.infer

export const SavedAdStyleSchema = type({
  'adStyle?': AdStyleSchema.describe('The AdStyle itself.'),
  'id?': type('string').describe(
    'Unique identifier of this saved ad style. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
  ),
  'kind?': type('string').describe('Kind of resource this is, in this case adsense#savedAdStyle.'),
  'name?': type('string').describe('The user selected name of this SavedAdStyle.'),
})

export type SavedAdStyle = typeof SavedAdStyleSchema.infer

export const SavedAdStylesSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(SavedAdStyleSchema)
    .array()
    .describe('The saved ad styles returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsense#savedAdStyles.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
})

export type SavedAdStyles = typeof SavedAdStylesSchema.infer

export const SavedReportSchema = type({
  'id?': type('string').describe('Unique identifier of this saved report.'),
  'kind?': type('string').describe('Kind of resource this is, in this case adsense#savedReport.'),
  'name?': type('string').describe("This saved report's name."),
})

export type SavedReport = typeof SavedReportSchema.infer

export const SavedReportsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(SavedReportSchema)
    .array()
    .describe('The saved reports returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsense#savedReports.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through saved reports. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
})

export type SavedReports = typeof SavedReportsSchema.infer

export const UrlChannelSchema = type({
  'id?': type('string').describe(
    'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
  ),
  'kind?': type('string').describe('Kind of resource this is, in this case adsense#urlChannel.'),
  'urlPattern?': type('string').describe(
    'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
  ),
})

export type UrlChannel = typeof UrlChannelSchema.infer

export const UrlChannelsSchema = type({
  'etag?': type('string').describe('ETag of this response for caching purposes.'),
  'items?': type(UrlChannelSchema)
    .array()
    .describe('The URL channels returned in this list response.'),
  'kind?': type('string').describe('Kind of list this is, in this case adsense#urlChannels.'),
  'nextPageToken?': type('string').describe(
    'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
  ),
})

export type UrlChannels = typeof UrlChannelsSchema.infer

export const AltParamsSchema = type("'csv' | 'json'")
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UserIpParamsSchema = type('string')

export const Oauth2SecurityScheme = {
  description: 'Oauth 2.0 implicit authentication',
  flows: {
    implicit: {
      authorizationUrl: 'https://accounts.google.com/o/oauth2/auth',
      scopes: {
        'https://www.googleapis.com/auth/adsense': 'View and manage your AdSense data',
        'https://www.googleapis.com/auth/adsense.readonly': 'View your AdSense data',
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
        'https://www.googleapis.com/auth/adsense': 'View and manage your AdSense data',
        'https://www.googleapis.com/auth/adsense.readonly': 'View your AdSense data',
      },
      tokenUrl: 'https://accounts.google.com/o/oauth2/token',
    },
  },
  type: 'oauth2',
}

export const getAccountsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AccountsSchema['~standard'] },
})

export const getAccountsAccountIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'tree?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AccountSchema['~standard'] },
})

export const getAccountsAccountIdAdclientsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdClientsSchema['~standard'] },
})

export const getAccountsAccountIdAdclientsAdClientIdAdcodeHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', adClientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'tagPartner?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdCodeSchema['~standard'] },
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', adClientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdUnitsSchema['~standard'] },
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', adClientId: 'string', adUnitId: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdUnitSchema['~standard'] },
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler = defineHandler({
  param: {
    '~standard': type({ accountId: 'string', adClientId: 'string', adUnitId: 'string' })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdCodeSchema['~standard'] },
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', adClientId: 'string', adUnitId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': CustomChannelsSchema['~standard'] },
  })

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', adClientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomChannelsSchema['~standard'] },
})

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', adClientId: 'string', customChannelId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
      })['~standard'],
    },
    response: { '~standard': CustomChannelSchema['~standard'] },
  })

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsHandler =
  defineHandler({
    param: {
      '~standard': type({ accountId: 'string', adClientId: 'string', customChannelId: 'string' })[
        '~standard'
      ],
    },
    query: {
      '~standard': type({
        'alt?': "'csv' | 'json'",
        'fields?': 'string',
        'key?': 'string',
        'oauth_token?': 'string',
        'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'quotaUser?': 'string',
        'userIp?': 'string',
        'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'maxResults?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0 & number.integer <= 10000'),
        'pageToken?': 'string',
      })['~standard'],
    },
    response: { '~standard': AdUnitsSchema['~standard'] },
  })

export const getAccountsAccountIdAdclientsAdClientIdUrlchannelsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', adClientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': UrlChannelsSchema['~standard'] },
})

export const getAccountsAccountIdAlertsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'locale?': 'string',
    })['~standard'],
  },
  response: { '~standard': AlertsSchema['~standard'] },
})

export const deleteAccountsAccountIdAlertsAlertIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', alertId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const getAccountsAccountIdPaymentsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentsSchema['~standard'] },
})

export const getAccountsAccountIdReportsHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      startDate: 'string',
      endDate: 'string',
      'currency?': 'string',
      'dimension?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'locale?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50000'),
      'metric?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 5000'),
      'useTimezoneReporting?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': AdsenseReportsGenerateResponseSchema['~standard'] },
})

export const getAccountsAccountIdReportsSavedHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SavedReportsSchema['~standard'] },
})

export const getAccountsAccountIdReportsSavedReportIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', savedReportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'locale?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50000'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 5000'),
    })['~standard'],
  },
  response: { '~standard': AdsenseReportsGenerateResponseSchema['~standard'] },
})

export const getAccountsAccountIdSavedadstylesHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SavedAdStylesSchema['~standard'] },
})

export const getAccountsAccountIdSavedadstylesSavedAdStyleIdHandler = defineHandler({
  param: { '~standard': type({ accountId: 'string', savedAdStyleId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': SavedAdStyleSchema['~standard'] },
})

export const getAdclientsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdClientsSchema['~standard'] },
})

export const getAdclientsAdClientIdAdunitsHandler = defineHandler({
  param: { '~standard': type({ adClientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdUnitsSchema['~standard'] },
})

export const getAdclientsAdClientIdAdunitsAdUnitIdHandler = defineHandler({
  param: { '~standard': type({ adClientId: 'string', adUnitId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdUnitSchema['~standard'] },
})

export const getAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler = defineHandler({
  param: { '~standard': type({ adClientId: 'string', adUnitId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdCodeSchema['~standard'] },
})

export const getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsHandler = defineHandler({
  param: { '~standard': type({ adClientId: 'string', adUnitId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomChannelsSchema['~standard'] },
})

export const getAdclientsAdClientIdCustomchannelsHandler = defineHandler({
  param: { '~standard': type({ adClientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomChannelsSchema['~standard'] },
})

export const getAdclientsAdClientIdCustomchannelsCustomChannelIdHandler = defineHandler({
  param: { '~standard': type({ adClientId: 'string', customChannelId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': CustomChannelSchema['~standard'] },
})

export const getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsHandler = defineHandler({
  param: { '~standard': type({ adClientId: 'string', customChannelId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'includeInactive?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': AdUnitsSchema['~standard'] },
})

export const getAdclientsAdClientIdUrlchannelsHandler = defineHandler({
  param: { '~standard': type({ adClientId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': UrlChannelsSchema['~standard'] },
})

export const getAlertsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'locale?': 'string',
    })['~standard'],
  },
  response: { '~standard': AlertsSchema['~standard'] },
})

export const deleteAlertsAlertIdHandler = defineHandler({
  param: { '~standard': type({ alertId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
})

export const getMetadataDimensionsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': MetadataSchema['~standard'] },
})

export const getMetadataMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': MetadataSchema['~standard'] },
})

export const getPaymentsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': PaymentsSchema['~standard'] },
})

export const getReportsHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      startDate: 'string',
      endDate: 'string',
      'accountId?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'currency?': 'string',
      'dimension?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'filter?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'locale?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50000'),
      'metric?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'sort?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 5000'),
      'useTimezoneReporting?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
  response: { '~standard': AdsenseReportsGenerateResponseSchema['~standard'] },
})

export const getReportsSavedHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 100'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SavedReportsSchema['~standard'] },
})

export const getReportsSavedReportIdHandler = defineHandler({
  param: { '~standard': type({ savedReportId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'locale?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 50000'),
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 5000'),
    })['~standard'],
  },
  response: { '~standard': AdsenseReportsGenerateResponseSchema['~standard'] },
})

export const getSavedadstylesHandler = defineHandler({
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 10000'),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': SavedAdStylesSchema['~standard'] },
})

export const getSavedadstylesSavedAdStyleIdHandler = defineHandler({
  param: { '~standard': type({ savedAdStyleId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'alt?': "'csv' | 'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
    })['~standard'],
  },
  response: { '~standard': SavedAdStyleSchema['~standard'] },
})
