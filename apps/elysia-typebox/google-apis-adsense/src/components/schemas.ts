import { t } from 'elysia'

export const AccountSchema = t.Recursive((Self) =>
  t.Object({
    creation_time: t.Optional(t.String()),
    id: t.Optional(t.String({ description: 'Unique identifier of this account.' })),
    kind: t.Optional(
      t.String({
        description: 'Kind of resource this is, in this case adsense#account.',
        default: 'adsense#account',
      }),
    ),
    name: t.Optional(t.String({ description: 'Name of this account.' })),
    premium: t.Optional(t.Boolean({ description: 'Whether this account is premium.' })),
    subAccounts: t.Optional(t.Array(Self, { description: 'Sub accounts of the this account.' })),
    timezone: t.Optional(t.String({ description: 'AdSense timezone of this account.' })),
  }),
)

export const AccountsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(AccountSchema, { description: 'The accounts returned in this list response.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsense#accounts.',
      default: 'adsense#accounts',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through accounts. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export const AdClientSchema = t.Object({
  arcOptIn: t.Optional(t.Boolean({ description: 'Whether this ad client is opted in to ARC.' })),
  id: t.Optional(t.String({ description: 'Unique identifier of this ad client.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsense#adClient.',
      default: 'adsense#adClient',
    }),
  ),
  productCode: t.Optional(
    t.String({
      description:
        "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
    }),
  ),
  supportsReporting: t.Optional(
    t.Boolean({ description: 'Whether this ad client supports being reported on.' }),
  ),
})

export const AdClientsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(AdClientSchema, { description: 'The ad clients returned in this list response.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsense#adClients.',
      default: 'adsense#adClients',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export const AdCodeSchema = t.Object({
  adCode: t.Optional(t.String({ description: 'The Auto ad code snippet. The ad code snippet.' })),
  ampBody: t.Optional(
    t.String({ description: 'The AMP Auto ad code snippet that goes in the body of an AMP page.' }),
  ),
  ampHead: t.Optional(
    t.String({ description: 'The AMP Auto ad code snippet that goes in the head of an AMP page.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind this is, in this case adsense#adCode.',
      default: 'adsense#adCode',
    }),
  ),
})

export const AdStyleSchema = t.Object({
  colors: t.Optional(
    t.Object(
      {
        background: t.Optional(t.String({ description: 'The color of the ad background.' })),
        border: t.Optional(t.String({ description: 'The color of the ad border.' })),
        text: t.Optional(t.String({ description: 'The color of the ad text.' })),
        title: t.Optional(t.String({ description: 'The color of the ad title.' })),
        url: t.Optional(t.String({ description: 'The color of the ad url.' })),
      },
      {
        description:
          'The colors which are included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
      },
    ),
  ),
  corners: t.Optional(
    t.String({
      description: 'The style of the corners in the ad (deprecated: never populated, ignored).',
    }),
  ),
  font: t.Optional(
    t.Object(
      {
        family: t.Optional(t.String({ description: 'The family of the font.' })),
        size: t.Optional(t.String({ description: 'The size of the font.' })),
      },
      { description: 'The font which is included in the style.' },
    ),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind this is, in this case adsense#adStyle.',
      default: 'adsense#adStyle',
    }),
  ),
})

export const AdUnitSchema = t.Object({
  code: t.Optional(
    t.String({
      description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
    }),
  ),
  contentAdsSettings: t.Optional(
    t.Object(
      {
        backupOption: t.Optional(
          t.Object(
            {
              color: t.Optional(
                t.String({ description: 'Color to use when type is set to COLOR.' }),
              ),
              type: t.Optional(
                t.String({
                  description:
                    'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                }),
              ),
              url: t.Optional(t.String({ description: 'URL to use when type is set to URL.' })),
            },
            { description: 'The backup option to be used in instances where no ad is available.' },
          ),
        ),
        size: t.Optional(t.String({ description: 'Size of this ad unit.' })),
        type: t.Optional(t.String({ description: 'Type of this ad unit.' })),
      },
      {
        description:
          'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
      },
    ),
  ),
  customStyle: t.Optional(AdStyleSchema),
  feedAdsSettings: t.Optional(
    t.Object(
      {
        adPosition: t.Optional(
          t.String({ description: 'The position of the ads relative to the feed entries.' }),
        ),
        frequency: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description:
              'The frequency at which ads should appear in the feed (i.e. every N entries).',
          }),
        ),
        minimumWordCount: t.Optional(
          t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'The minimum length an entry should be in order to have attached ads.',
          }),
        ),
        type: t.Optional(t.String({ description: 'The type of ads which should appear.' })),
      },
      { description: 'Settings specific to feed ads (AFF) - deprecated.' },
    ),
  ),
  id: t.Optional(
    t.String({
      description:
        'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsense#adUnit.',
      default: 'adsense#adUnit',
    }),
  ),
  mobileContentAdsSettings: t.Optional(
    t.Object(
      {
        markupLanguage: t.Optional(
          t.String({ description: 'The markup language to use for this ad unit.' }),
        ),
        scriptingLanguage: t.Optional(
          t.String({ description: 'The scripting language to use for this ad unit.' }),
        ),
        size: t.Optional(t.String({ description: 'Size of this ad unit.' })),
        type: t.Optional(t.String({ description: 'Type of this ad unit.' })),
      },
      { description: 'Settings specific to WAP mobile content ads (AFMC) - deprecated.' },
    ),
  ),
  name: t.Optional(t.String({ description: 'Name of this ad unit.' })),
  savedStyleId: t.Optional(
    t.String({
      description: "ID of the saved ad style which holds this ad unit's style information.",
    }),
  ),
  status: t.Optional(
    t.String({
      description:
        'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
    }),
  ),
})

export const AdUnitsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(AdUnitSchema, { description: 'The ad units returned in this list response.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsense#adUnits.',
      default: 'adsense#adUnits',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export const AdsenseReportsGenerateResponseSchema = t.Object({
  averages: t.Optional(
    t.Array(t.String(), {
      description:
        'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
    }),
  ),
  endDate: t.Optional(t.String({ description: 'The requested end date in yyyy-mm-dd format.' })),
  headers: t.Optional(
    t.Array(
      t.Object({
        currency: t.Optional(
          t.String({
            description:
              'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
          }),
        ),
        name: t.Optional(t.String({ description: 'The name of the header.' })),
        type: t.Optional(
          t.String({
            description:
              'The type of the header; one of DIMENSION, METRIC_TALLY, METRIC_RATIO, or METRIC_CURRENCY.',
          }),
        ),
      }),
      {
        description:
          'The header information of the columns requested in the report. This is a list of headers; one for each dimension in the request, followed by one for each metric in the request.',
      },
    ),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind this is, in this case adsense#report.',
      default: 'adsense#report',
    }),
  ),
  rows: t.Optional(
    t.Array(t.Array(t.String()), {
      description:
        'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
    }),
  ),
  startDate: t.Optional(
    t.String({ description: 'The requested start date in yyyy-mm-dd format.' }),
  ),
  totalMatchedRows: t.Optional(
    t.String({
      description:
        'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
    }),
  ),
  totals: t.Optional(
    t.Array(t.String(), {
      description:
        'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
    }),
  ),
  warnings: t.Optional(
    t.Array(t.String(), { description: 'Any warnings associated with generation of the report.' }),
  ),
})

export const AlertSchema = t.Object({
  id: t.Optional(
    t.String({
      description:
        'Unique identifier of this alert. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  isDismissible: t.Optional(t.Boolean({ description: 'Whether this alert can be dismissed.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsense#alert.',
      default: 'adsense#alert',
    }),
  ),
  message: t.Optional(t.String({ description: 'The localized alert message.' })),
  severity: t.Optional(
    t.String({ description: 'Severity of this alert. Possible values: INFO, WARNING, SEVERE.' }),
  ),
  type: t.Optional(
    t.String({
      description:
        'Type of this alert. Possible values: SELF_HOLD, MIGRATED_TO_BILLING3, ADDRESS_PIN_VERIFICATION, PHONE_PIN_VERIFICATION, CORPORATE_ENTITY, GRAYLISTED_PUBLISHER, API_HOLD.',
    }),
  ),
})

export const AlertsSchema = t.Object({
  items: t.Optional(
    t.Array(AlertSchema, { description: 'The alerts returned in this list response.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsense#alerts.',
      default: 'adsense#alerts',
    }),
  ),
})

export const CustomChannelSchema = t.Object({
  code: t.Optional(
    t.String({
      description: 'Code of this custom channel, not necessarily unique across ad clients.',
    }),
  ),
  id: t.Optional(
    t.String({
      description:
        'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsense#customChannel.',
      default: 'adsense#customChannel',
    }),
  ),
  name: t.Optional(t.String({ description: 'Name of this custom channel.' })),
  targetingInfo: t.Optional(
    t.Object(
      {
        adsAppearOn: t.Optional(
          t.String({ description: 'The name used to describe this channel externally.' }),
        ),
        description: t.Optional(
          t.String({ description: 'The external description of the channel.' }),
        ),
        location: t.Optional(
          t.String({
            description:
              'The locations in which ads appear. (Only valid for content and mobile content ads (deprecated)). Acceptable values for content ads are: TOP_LEFT, TOP_CENTER, TOP_RIGHT, MIDDLE_LEFT, MIDDLE_CENTER, MIDDLE_RIGHT, BOTTOM_LEFT, BOTTOM_CENTER, BOTTOM_RIGHT, MULTIPLE_LOCATIONS. Acceptable values for mobile content ads (deprecated) are: TOP, MIDDLE, BOTTOM, MULTIPLE_LOCATIONS.',
          }),
        ),
        siteLanguage: t.Optional(
          t.String({ description: 'The language of the sites ads will be displayed on.' }),
        ),
      },
      { description: 'The targeting information of this custom channel, if activated.' },
    ),
  ),
})

export const CustomChannelsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(CustomChannelSchema, {
      description: 'The custom channels returned in this list response.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsense#customChannels.',
      default: 'adsense#customChannels',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export const ReportingMetadataEntrySchema = t.Object({
  compatibleDimensions: t.Optional(
    t.Array(t.String(), {
      description:
        'For metrics this is a list of dimension IDs which the metric is compatible with, for dimensions it is a list of compatibility groups the dimension belongs to.',
    }),
  ),
  compatibleMetrics: t.Optional(
    t.Array(t.String(), {
      description:
        'The names of the metrics the dimension or metric this reporting metadata entry describes is compatible with.',
    }),
  ),
  id: t.Optional(
    t.String({
      description:
        'Unique identifier of this reporting metadata entry, corresponding to the name of the appropriate dimension or metric.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsense#reportingMetadataEntry.',
      default: 'adsense#reportingMetadataEntry',
    }),
  ),
  requiredDimensions: t.Optional(
    t.Array(t.String(), {
      description:
        'The names of the dimensions which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
    }),
  ),
  requiredMetrics: t.Optional(
    t.Array(t.String(), {
      description:
        'The names of the metrics which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
    }),
  ),
  supportedProducts: t.Optional(
    t.Array(t.String(), {
      description:
        'The codes of the projects supported by the dimension or metric this reporting metadata entry describes.',
    }),
  ),
})

export const MetadataSchema = t.Object({
  items: t.Optional(t.Array(ReportingMetadataEntrySchema)),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsense#metadata.',
      default: 'adsense#metadata',
    }),
  ),
})

export const PaymentSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier of this Payment.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsense#payment.',
      default: 'adsense#payment',
    }),
  ),
  paymentAmount: t.Optional(t.String({ description: 'The amount to be paid.' })),
  paymentAmountCurrencyCode: t.Optional(
    t.String({ description: 'The currency code for the amount to be paid.' }),
  ),
  paymentDate: t.Optional(
    t.String({
      description:
        'The date this payment was/will be credited to the user, or none if the payment threshold has not been met.',
    }),
  ),
})

export const PaymentsSchema = t.Object({
  items: t.Optional(
    t.Array(PaymentSchema, {
      description:
        "The list of Payments for the account. One or both of a) the account's most recent payment; and b) the account's upcoming payment.",
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsense#payments.',
      default: 'adsense#payments',
    }),
  ),
})

export const SavedAdStyleSchema = t.Object({
  adStyle: t.Optional(AdStyleSchema),
  id: t.Optional(
    t.String({
      description:
        'Unique identifier of this saved ad style. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsense#savedAdStyle.',
      default: 'adsense#savedAdStyle',
    }),
  ),
  name: t.Optional(t.String({ description: 'The user selected name of this SavedAdStyle.' })),
})

export const SavedAdStylesSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(SavedAdStyleSchema, {
      description: 'The saved ad styles returned in this list response.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsense#savedAdStyles.',
      default: 'adsense#savedAdStyles',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export const SavedReportSchema = t.Object({
  id: t.Optional(t.String({ description: 'Unique identifier of this saved report.' })),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsense#savedReport.',
      default: 'adsense#savedReport',
    }),
  ),
  name: t.Optional(t.String({ description: "This saved report's name." })),
})

export const SavedReportsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(SavedReportSchema, {
      description: 'The saved reports returned in this list response.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsense#savedReports.',
      default: 'adsense#savedReports',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through saved reports. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})

export const UrlChannelSchema = t.Object({
  id: t.Optional(
    t.String({
      description:
        'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
    }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of resource this is, in this case adsense#urlChannel.',
      default: 'adsense#urlChannel',
    }),
  ),
  urlPattern: t.Optional(
    t.String({
      description:
        'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
    }),
  ),
})

export const UrlChannelsSchema = t.Object({
  etag: t.Optional(t.String({ description: 'ETag of this response for caching purposes.' })),
  items: t.Optional(
    t.Array(UrlChannelSchema, { description: 'The URL channels returned in this list response.' }),
  ),
  kind: t.Optional(
    t.String({
      description: 'Kind of list this is, in this case adsense#urlChannels.',
      default: 'adsense#urlChannels',
    }),
  ),
  nextPageToken: t.Optional(
    t.String({
      description:
        'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
    }),
  ),
})
