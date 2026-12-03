import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

type AccountType = {
  creation_time?: string
  id?: string
  kind?: string
  name?: string
  premium?: boolean
  subAccounts?: readonly AccountType[]
  timezone?: string
}

export const AccountSchema: Schema.Codec<AccountType, unknown> = Schema.Struct({
  creation_time: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of this account.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#account'))).annotate({
    description: 'Kind of resource this is, in this case adsense#account.',
  }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this account.' })),
  premium: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this account is premium.' }),
  ),
  subAccounts: Schema.optionalKey(
    Schema.Array(Schema.suspend(() => AccountSchema)).annotate({
      description: 'Sub accounts of the this account.',
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.annotate({ description: 'AdSense timezone of this account.' }),
  ),
})

export type Account = Schema.Schema.Type<typeof AccountSchema>

export const AccountsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(AccountSchema).annotate({
      description: 'The accounts returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#accounts'))).annotate(
    { description: 'Kind of list this is, in this case adsense#accounts.' },
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through accounts. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export type Accounts = Schema.Schema.Type<typeof AccountsSchema>

export const AdClientSchema = Schema.Struct({
  arcOptIn: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this ad client is opted in to ARC.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of this ad client.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#adClient'))).annotate(
    { description: 'Kind of resource this is, in this case adsense#adClient.' },
  ),
  productCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
    }),
  ),
  supportsReporting: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this ad client supports being reported on.' }),
  ),
})

export type AdClient = Schema.Schema.Type<typeof AdClientSchema>

export const AdClientsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(AdClientSchema).annotate({
      description: 'The ad clients returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsense#adClients')),
  ).annotate({ description: 'Kind of list this is, in this case adsense#adClients.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export type AdClients = Schema.Schema.Type<typeof AdClientsSchema>

export const AdCodeSchema = Schema.Struct({
  adCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Auto ad code snippet. The ad code snippet.' }),
  ),
  ampBody: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The AMP Auto ad code snippet that goes in the body of an AMP page.',
    }),
  ),
  ampHead: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The AMP Auto ad code snippet that goes in the head of an AMP page.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#adCode'))).annotate({
    description: 'Kind this is, in this case adsense#adCode.',
  }),
})

export type AdCode = Schema.Schema.Type<typeof AdCodeSchema>

export const AdStyleSchema = Schema.Struct({
  colors: Schema.optionalKey(
    Schema.Struct({
      background: Schema.optionalKey(
        Schema.String.annotate({ description: 'The color of the ad background.' }),
      ),
      border: Schema.optionalKey(
        Schema.String.annotate({ description: 'The color of the ad border.' }),
      ),
      text: Schema.optionalKey(
        Schema.String.annotate({ description: 'The color of the ad text.' }),
      ),
      title: Schema.optionalKey(
        Schema.String.annotate({ description: 'The color of the ad title.' }),
      ),
      url: Schema.optionalKey(Schema.String.annotate({ description: 'The color of the ad url.' })),
    }).annotate({
      description:
        'The colors which are included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
    }),
  ),
  corners: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The style of the corners in the ad (deprecated: never populated, ignored).',
    }),
  ),
  font: Schema.optionalKey(
    Schema.Struct({
      family: Schema.optionalKey(
        Schema.String.annotate({ description: 'The family of the font.' }),
      ),
      size: Schema.optionalKey(Schema.String.annotate({ description: 'The size of the font.' })),
    }).annotate({ description: 'The font which is included in the style.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#adStyle'))).annotate({
    description: 'Kind this is, in this case adsense#adStyle.',
  }),
})

export type AdStyle = Schema.Schema.Type<typeof AdStyleSchema>

export const AdUnitSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
    }),
  ),
  contentAdsSettings: Schema.optionalKey(
    Schema.Struct({
      backupOption: Schema.optionalKey(
        Schema.Struct({
          color: Schema.optionalKey(
            Schema.String.annotate({ description: 'Color to use when type is set to COLOR.' }),
          ),
          type: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Type of the backup option. Possible values are BLANK, COLOR and URL.',
            }),
          ),
          url: Schema.optionalKey(
            Schema.String.annotate({ description: 'URL to use when type is set to URL.' }),
          ),
        }).annotate({
          description: 'The backup option to be used in instances where no ad is available.',
        }),
      ),
      size: Schema.optionalKey(Schema.String.annotate({ description: 'Size of this ad unit.' })),
      type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of this ad unit.' })),
    }).annotate({
      description:
        'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
    }),
  ),
  customStyle: Schema.optionalKey(
    AdStyleSchema.annotate({ description: 'Custom style information specific to this ad unit.' }),
  ),
  feedAdsSettings: Schema.optionalKey(
    Schema.Struct({
      adPosition: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The position of the ads relative to the feed entries.',
        }),
      ),
      frequency: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description:
            'The frequency at which ads should appear in the feed (i.e. every N entries).',
        }),
      ),
      minimumWordCount: Schema.optionalKey(
        Schema.Number.check(Schema.isInt32()).annotate({
          description: 'The minimum length an entry should be in order to have attached ads.',
        }),
      ),
      type: Schema.optionalKey(
        Schema.String.annotate({ description: 'The type of ads which should appear.' }),
      ),
    }).annotate({ description: 'Settings specific to feed ads (AFF) - deprecated.' }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#adUnit'))).annotate({
    description: 'Kind of resource this is, in this case adsense#adUnit.',
  }),
  mobileContentAdsSettings: Schema.optionalKey(
    Schema.Struct({
      markupLanguage: Schema.optionalKey(
        Schema.String.annotate({ description: 'The markup language to use for this ad unit.' }),
      ),
      scriptingLanguage: Schema.optionalKey(
        Schema.String.annotate({ description: 'The scripting language to use for this ad unit.' }),
      ),
      size: Schema.optionalKey(Schema.String.annotate({ description: 'Size of this ad unit.' })),
      type: Schema.optionalKey(Schema.String.annotate({ description: 'Type of this ad unit.' })),
    }).annotate({
      description: 'Settings specific to WAP mobile content ads (AFMC) - deprecated.',
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this ad unit.' })),
  savedStyleId: Schema.optionalKey(
    Schema.String.annotate({
      description: "ID of the saved ad style which holds this ad unit's style information.",
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
    }),
  ),
})

export type AdUnit = Schema.Schema.Type<typeof AdUnitSchema>

export const AdUnitsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(AdUnitSchema).annotate({
      description: 'The ad units returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#adUnits'))).annotate({
    description: 'Kind of list this is, in this case adsense#adUnits.',
  }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export type AdUnits = Schema.Schema.Type<typeof AdUnitsSchema>

export const AdsenseReportsGenerateResponseSchema = Schema.Struct({
  averages: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
    }),
  ),
  endDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The requested end date in yyyy-mm-dd format.' }),
  ),
  headers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        currency: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
          }),
        ),
        name: Schema.optionalKey(
          Schema.String.annotate({ description: 'The name of the header.' }),
        ),
        type: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'The type of the header; one of DIMENSION, METRIC_TALLY, METRIC_RATIO, or METRIC_CURRENCY.',
          }),
        ),
      }),
    ).annotate({
      description:
        'The header information of the columns requested in the report. This is a list of headers; one for each dimension in the request, followed by one for each metric in the request.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#report'))).annotate({
    description: 'Kind this is, in this case adsense#report.',
  }),
  rows: Schema.optionalKey(
    Schema.Array(Schema.Array(Schema.String)).annotate({
      description:
        'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
    }),
  ),
  startDate: Schema.optionalKey(
    Schema.String.annotate({ description: 'The requested start date in yyyy-mm-dd format.' }),
  ),
  totalMatchedRows: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
    }),
  ),
  totals: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
    }),
  ),
  warnings: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Any warnings associated with generation of the report.',
    }),
  ),
})

export type AdsenseReportsGenerateResponse = Schema.Schema.Type<
  typeof AdsenseReportsGenerateResponseSchema
>

export const AlertSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this alert. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  isDismissible: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether this alert can be dismissed.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#alert'))).annotate({
    description: 'Kind of resource this is, in this case adsense#alert.',
  }),
  message: Schema.optionalKey(
    Schema.String.annotate({ description: 'The localized alert message.' }),
  ),
  severity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Severity of this alert. Possible values: INFO, WARNING, SEVERE.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Type of this alert. Possible values: SELF_HOLD, MIGRATED_TO_BILLING3, ADDRESS_PIN_VERIFICATION, PHONE_PIN_VERIFICATION, CORPORATE_ENTITY, GRAYLISTED_PUBLISHER, API_HOLD.',
    }),
  ),
})

export type Alert = Schema.Schema.Type<typeof AlertSchema>

export const AlertsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(AlertSchema).annotate({
      description: 'The alerts returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#alerts'))).annotate({
    description: 'Kind of list this is, in this case adsense#alerts.',
  }),
})

export type Alerts = Schema.Schema.Type<typeof AlertsSchema>

export const CustomChannelSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Code of this custom channel, not necessarily unique across ad clients.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsense#customChannel')),
  ).annotate({ description: 'Kind of resource this is, in this case adsense#customChannel.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Name of this custom channel.' })),
  targetingInfo: Schema.optionalKey(
    Schema.Struct({
      adsAppearOn: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The name used to describe this channel externally.',
        }),
      ),
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'The external description of the channel.' }),
      ),
      location: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The locations in which ads appear. (Only valid for content and mobile content ads (deprecated)). Acceptable values for content ads are: TOP_LEFT, TOP_CENTER, TOP_RIGHT, MIDDLE_LEFT, MIDDLE_CENTER, MIDDLE_RIGHT, BOTTOM_LEFT, BOTTOM_CENTER, BOTTOM_RIGHT, MULTIPLE_LOCATIONS. Acceptable values for mobile content ads (deprecated) are: TOP, MIDDLE, BOTTOM, MULTIPLE_LOCATIONS.',
        }),
      ),
      siteLanguage: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The language of the sites ads will be displayed on.',
        }),
      ),
    }).annotate({ description: 'The targeting information of this custom channel, if activated.' }),
  ),
})

export type CustomChannel = Schema.Schema.Type<typeof CustomChannelSchema>

export const CustomChannelsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(CustomChannelSchema).annotate({
      description: 'The custom channels returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsense#customChannels')),
  ).annotate({ description: 'Kind of list this is, in this case adsense#customChannels.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export type CustomChannels = Schema.Schema.Type<typeof CustomChannelsSchema>

export const ReportingMetadataEntrySchema = Schema.Struct({
  compatibleDimensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'For metrics this is a list of dimension IDs which the metric is compatible with, for dimensions it is a list of compatibility groups the dimension belongs to.',
    }),
  ),
  compatibleMetrics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The names of the metrics the dimension or metric this reporting metadata entry describes is compatible with.',
    }),
  ),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this reporting metadata entry, corresponding to the name of the appropriate dimension or metric.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsense#reportingMetadataEntry')),
  ).annotate({
    description: 'Kind of resource this is, in this case adsense#reportingMetadataEntry.',
  }),
  requiredDimensions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The names of the dimensions which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
    }),
  ),
  requiredMetrics: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The names of the metrics which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
    }),
  ),
  supportedProducts: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'The codes of the projects supported by the dimension or metric this reporting metadata entry describes.',
    }),
  ),
})

export type ReportingMetadataEntry = Schema.Schema.Type<typeof ReportingMetadataEntrySchema>

export const MetadataSchema = Schema.Struct({
  items: Schema.optionalKey(Schema.Array(ReportingMetadataEntrySchema)),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#metadata'))).annotate(
    { description: 'Kind of list this is, in this case adsense#metadata.' },
  ),
})

export type Metadata = Schema.Schema.Type<typeof MetadataSchema>

export const PaymentSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of this Payment.' }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#payment'))).annotate({
    description: 'Kind of resource this is, in this case adsense#payment.',
  }),
  paymentAmount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The amount to be paid.' }),
  ),
  paymentAmountCurrencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The currency code for the amount to be paid.' }),
  ),
  paymentDate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The date this payment was/will be credited to the user, or none if the payment threshold has not been met.',
    }),
  ),
})

export type Payment = Schema.Schema.Type<typeof PaymentSchema>

export const PaymentsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(PaymentSchema).annotate({
      description:
        "The list of Payments for the account. One or both of a) the account's most recent payment; and b) the account's upcoming payment.",
    }),
  ),
  kind: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('adsense#payments'))).annotate(
    { description: 'Kind of list this is, in this case adsense#payments.' },
  ),
})

export type Payments = Schema.Schema.Type<typeof PaymentsSchema>

export const SavedAdStyleSchema = Schema.Struct({
  adStyle: Schema.optionalKey(AdStyleSchema.annotate({ description: 'The AdStyle itself.' })),
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this saved ad style. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsense#savedAdStyle')),
  ).annotate({ description: 'Kind of resource this is, in this case adsense#savedAdStyle.' }),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'The user selected name of this SavedAdStyle.' }),
  ),
})

export type SavedAdStyle = Schema.Schema.Type<typeof SavedAdStyleSchema>

export const SavedAdStylesSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(SavedAdStyleSchema).annotate({
      description: 'The saved ad styles returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsense#savedAdStyles')),
  ).annotate({ description: 'Kind of list this is, in this case adsense#savedAdStyles.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export type SavedAdStyles = Schema.Schema.Type<typeof SavedAdStylesSchema>

export const SavedReportSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unique identifier of this saved report.' }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsense#savedReport')),
  ).annotate({ description: 'Kind of resource this is, in this case adsense#savedReport.' }),
  name: Schema.optionalKey(Schema.String.annotate({ description: "This saved report's name." })),
})

export type SavedReport = Schema.Schema.Type<typeof SavedReportSchema>

export const SavedReportsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(SavedReportSchema).annotate({
      description: 'The saved reports returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsense#savedReports')),
  ).annotate({ description: 'Kind of list this is, in this case adsense#savedReports.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through saved reports. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export type SavedReports = Schema.Schema.Type<typeof SavedReportsSchema>

export const UrlChannelSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsense#urlChannel')),
  ).annotate({ description: 'Kind of resource this is, in this case adsense#urlChannel.' }),
  urlPattern: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
    }),
  ),
})

export type UrlChannel = Schema.Schema.Type<typeof UrlChannelSchema>

export const UrlChannelsSchema = Schema.Struct({
  etag: Schema.optionalKey(
    Schema.String.annotate({ description: 'ETag of this response for caching purposes.' }),
  ),
  items: Schema.optionalKey(
    Schema.Array(UrlChannelSchema).annotate({
      description: 'The URL channels returned in this list response.',
    }),
  ),
  kind: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('adsense#urlChannels')),
  ).annotate({ description: 'Kind of list this is, in this case adsense#urlChannels.' }),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export type UrlChannels = Schema.Schema.Type<typeof UrlChannelsSchema>

export const AltParamsSchema = Schema.Literals(['csv', 'json'])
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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AccountsSchema),
})

export const getAccountsAccountIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      tree: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(AccountSchema),
})

export const getAccountsAccountIdAdclientsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdClientsSchema),
})

export const getAccountsAccountIdAdclientsAdClientIdAdcodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, adClientId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      tagPartner: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdCodeSchema),
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, adClientId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      includeInactive: Schema.optionalKey(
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdUnitsSchema),
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, adClientId: Schema.String, adUnitId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(AdUnitSchema),
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, adClientId: Schema.String, adUnitId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(AdCodeSchema),
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        adClientId: Schema.String,
        adUnitId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
        maxResults: Schema.optionalKey(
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10000),
            ),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(CustomChannelsSchema),
  })

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, adClientId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomChannelsSchema),
})

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        adClientId: Schema.String,
        customChannelId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
    response: Schema.toStandardSchemaV1(CustomChannelSchema),
  })

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsHandler =
  defineHandler({
    param: Schema.toStandardSchemaV1(
      Schema.Struct({
        accountId: Schema.String,
        adClientId: Schema.String,
        customChannelId: Schema.String,
      }),
    ),
    query: Schema.toStandardSchemaV1(
      Schema.Struct({
        alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
        includeInactive: Schema.optionalKey(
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
        maxResults: Schema.optionalKey(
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
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(0),
              Schema.isLessThanOrEqualTo(10000),
            ),
        ),
        pageToken: Schema.optionalKey(Schema.String),
      }),
    ),
    response: Schema.toStandardSchemaV1(AdUnitsSchema),
  })

export const getAccountsAccountIdAdclientsAdClientIdUrlchannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, adClientId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UrlChannelsSchema),
})

export const getAccountsAccountIdAlertsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      locale: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlertsSchema),
})

export const deleteAccountsAccountIdAlertsAlertIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, alertId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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

export const getAccountsAccountIdPaymentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(PaymentsSchema),
})

export const getAccountsAccountIdReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      startDate: Schema.String,
      endDate: Schema.String,
      currency: Schema.optionalKey(Schema.String),
      dimension: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      filter: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      locale: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(50000),
          ),
      ),
      metric: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      startIndex: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5000),
          ),
      ),
      useTimezoneReporting: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(AdsenseReportsGenerateResponseSchema),
})

export const getAccountsAccountIdReportsSavedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SavedReportsSchema),
})

export const getAccountsAccountIdReportsSavedReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, savedReportId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      locale: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(50000),
          ),
      ),
      startIndex: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5000),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdsenseReportsGenerateResponseSchema),
})

export const getAccountsAccountIdSavedadstylesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ accountId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SavedAdStylesSchema),
})

export const getAccountsAccountIdSavedadstylesSavedAdStyleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ accountId: Schema.String, savedAdStyleId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(SavedAdStyleSchema),
})

export const getAdclientsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdClientsSchema),
})

export const getAdclientsAdClientIdAdunitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ adClientId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      includeInactive: Schema.optionalKey(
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdUnitsSchema),
})

export const getAdclientsAdClientIdAdunitsAdUnitIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ adClientId: Schema.String, adUnitId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(AdUnitSchema),
})

export const getAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ adClientId: Schema.String, adUnitId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(AdCodeSchema),
})

export const getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ adClientId: Schema.String, adUnitId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomChannelsSchema),
})

export const getAdclientsAdClientIdCustomchannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ adClientId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomChannelsSchema),
})

export const getAdclientsAdClientIdCustomchannelsCustomChannelIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ adClientId: Schema.String, customChannelId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(CustomChannelSchema),
})

export const getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ adClientId: Schema.String, customChannelId: Schema.String }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      includeInactive: Schema.optionalKey(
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdUnitsSchema),
})

export const getAdclientsAdClientIdUrlchannelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ adClientId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(UrlChannelsSchema),
})

export const getAlertsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      locale: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(AlertsSchema),
})

export const deleteAlertsAlertIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ alertId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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

export const getMetadataDimensionsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(MetadataSchema),
})

export const getMetadataMetricsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(MetadataSchema),
})

export const getPaymentsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(PaymentsSchema),
})

export const getReportsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      startDate: Schema.String,
      endDate: Schema.String,
      accountId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      currency: Schema.optionalKey(Schema.String),
      dimension: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      filter: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      locale: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(50000),
          ),
      ),
      metric: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      sort: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String)),
        ),
      ),
      startIndex: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5000),
          ),
      ),
      useTimezoneReporting: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(AdsenseReportsGenerateResponseSchema),
})

export const getReportsSavedHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(100)),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SavedReportsSchema),
})

export const getReportsSavedReportIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ savedReportId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      locale: Schema.optionalKey(Schema.String),
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(50000),
          ),
      ),
      startIndex: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(5000),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(AdsenseReportsGenerateResponseSchema),
})

export const getSavedadstylesHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
      maxResults: Schema.optionalKey(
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
          .check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(10000),
          ),
      ),
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SavedAdStylesSchema),
})

export const getSavedadstylesSavedAdStyleIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ savedAdStyleId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      alt: Schema.optionalKey(Schema.Literals(['csv', 'json'])),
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
  response: Schema.toStandardSchemaV1(SavedAdStyleSchema),
})
