import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

type AccountType = {
  creation_time?: string | undefined
  id?: string | undefined
  kind?: string | undefined
  name?: string | undefined
  premium?: boolean | undefined
  subAccounts?: AccountType[] | undefined
  timezone?: string | undefined
}

export const AccountSchema: v.GenericSchema<AccountType> = v.object({
  creation_time: v.optional(v.string()),
  id: v.optional(v.pipe(v.string(), v.description('Unique identifier of this account.'))),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#account'),
    v.description('Kind of resource this is, in this case adsense#account.'),
  ),
  name: v.optional(v.pipe(v.string(), v.description('Name of this account.'))),
  premium: v.optional(v.pipe(v.boolean(), v.description('Whether this account is premium.'))),
  subAccounts: v.optional(
    v.pipe(
      v.array(v.lazy(() => AccountSchema)),
      v.description('Sub accounts of the this account.'),
    ),
  ),
  timezone: v.optional(v.pipe(v.string(), v.description('AdSense timezone of this account.'))),
})

export type Account = v.InferOutput<typeof AccountSchema>

export const AccountsSchema = v.object({
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  items: v.optional(
    v.pipe(v.array(AccountSchema), v.description('The accounts returned in this list response.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#accounts'),
    v.description('Kind of list this is, in this case adsense#accounts.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Continuation token used to page through accounts. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      ),
    ),
  ),
})

export type Accounts = v.InferOutput<typeof AccountsSchema>

export const AdClientSchema = v.object({
  arcOptIn: v.optional(
    v.pipe(v.boolean(), v.description('Whether this ad client is opted in to ARC.')),
  ),
  id: v.optional(v.pipe(v.string(), v.description('Unique identifier of this ad client.'))),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#adClient'),
    v.description('Kind of resource this is, in this case adsense#adClient.'),
  ),
  productCode: v.optional(
    v.pipe(
      v.string(),
      v.description(
        "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
      ),
    ),
  ),
  supportsReporting: v.optional(
    v.pipe(v.boolean(), v.description('Whether this ad client supports being reported on.')),
  ),
})

export type AdClient = v.InferOutput<typeof AdClientSchema>

export const AdClientsSchema = v.object({
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  items: v.optional(
    v.pipe(
      v.array(AdClientSchema),
      v.description('The ad clients returned in this list response.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#adClients'),
    v.description('Kind of list this is, in this case adsense#adClients.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      ),
    ),
  ),
})

export type AdClients = v.InferOutput<typeof AdClientsSchema>

export const AdCodeSchema = v.object({
  adCode: v.optional(
    v.pipe(v.string(), v.description('The Auto ad code snippet. The ad code snippet.')),
  ),
  ampBody: v.optional(
    v.pipe(
      v.string(),
      v.description('The AMP Auto ad code snippet that goes in the body of an AMP page.'),
    ),
  ),
  ampHead: v.optional(
    v.pipe(
      v.string(),
      v.description('The AMP Auto ad code snippet that goes in the head of an AMP page.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#adCode'),
    v.description('Kind this is, in this case adsense#adCode.'),
  ),
})

export type AdCode = v.InferOutput<typeof AdCodeSchema>

export const AdStyleSchema = v.object({
  colors: v.optional(
    v.pipe(
      v.partial(
        v.object({
          background: v.pipe(v.string(), v.description('The color of the ad background.')),
          border: v.pipe(v.string(), v.description('The color of the ad border.')),
          text: v.pipe(v.string(), v.description('The color of the ad text.')),
          title: v.pipe(v.string(), v.description('The color of the ad title.')),
          url: v.pipe(v.string(), v.description('The color of the ad url.')),
        }),
      ),
      v.description(
        'The colors which are included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
      ),
    ),
  ),
  corners: v.optional(
    v.pipe(
      v.string(),
      v.description('The style of the corners in the ad (deprecated: never populated, ignored).'),
    ),
  ),
  font: v.optional(
    v.pipe(
      v.partial(
        v.object({
          family: v.pipe(v.string(), v.description('The family of the font.')),
          size: v.pipe(v.string(), v.description('The size of the font.')),
        }),
      ),
      v.description('The font which is included in the style.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#adStyle'),
    v.description('Kind this is, in this case adsense#adStyle.'),
  ),
})

export type AdStyle = v.InferOutput<typeof AdStyleSchema>

export const AdUnitSchema = v.object({
  code: v.optional(
    v.pipe(
      v.string(),
      v.description('Identity code of this ad unit, not necessarily unique across ad clients.'),
    ),
  ),
  contentAdsSettings: v.optional(
    v.pipe(
      v.partial(
        v.object({
          backupOption: v.pipe(
            v.partial(
              v.object({
                color: v.pipe(v.string(), v.description('Color to use when type is set to COLOR.')),
                type: v.pipe(
                  v.string(),
                  v.description(
                    'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                  ),
                ),
                url: v.pipe(v.string(), v.description('URL to use when type is set to URL.')),
              }),
            ),
            v.description('The backup option to be used in instances where no ad is available.'),
          ),
          size: v.pipe(v.string(), v.description('Size of this ad unit.')),
          type: v.pipe(v.string(), v.description('Type of this ad unit.')),
        }),
      ),
      v.description(
        'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
      ),
    ),
  ),
  customStyle: v.optional(
    v.pipe(AdStyleSchema, v.description('Custom style information specific to this ad unit.')),
  ),
  feedAdsSettings: v.optional(
    v.pipe(
      v.partial(
        v.object({
          adPosition: v.pipe(
            v.string(),
            v.description('The position of the ads relative to the feed entries.'),
          ),
          frequency: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description(
              'The frequency at which ads should appear in the feed (i.e. every N entries).',
            ),
          ),
          minimumWordCount: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('The minimum length an entry should be in order to have attached ads.'),
          ),
          type: v.pipe(v.string(), v.description('The type of ads which should appear.')),
        }),
      ),
      v.description('Settings specific to feed ads (AFF) - deprecated.'),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#adUnit'),
    v.description('Kind of resource this is, in this case adsense#adUnit.'),
  ),
  mobileContentAdsSettings: v.optional(
    v.pipe(
      v.partial(
        v.object({
          markupLanguage: v.pipe(
            v.string(),
            v.description('The markup language to use for this ad unit.'),
          ),
          scriptingLanguage: v.pipe(
            v.string(),
            v.description('The scripting language to use for this ad unit.'),
          ),
          size: v.pipe(v.string(), v.description('Size of this ad unit.')),
          type: v.pipe(v.string(), v.description('Type of this ad unit.')),
        }),
      ),
      v.description('Settings specific to WAP mobile content ads (AFMC) - deprecated.'),
    ),
  ),
  name: v.optional(v.pipe(v.string(), v.description('Name of this ad unit.'))),
  savedStyleId: v.optional(
    v.pipe(
      v.string(),
      v.description("ID of the saved ad style which holds this ad unit's style information."),
    ),
  ),
  status: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
      ),
    ),
  ),
})

export type AdUnit = v.InferOutput<typeof AdUnitSchema>

export const AdUnitsSchema = v.object({
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  items: v.optional(
    v.pipe(v.array(AdUnitSchema), v.description('The ad units returned in this list response.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#adUnits'),
    v.description('Kind of list this is, in this case adsense#adUnits.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      ),
    ),
  ),
})

export type AdUnits = v.InferOutput<typeof AdUnitsSchema>

export const AdsenseReportsGenerateResponseSchema = v.object({
  averages: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
      ),
    ),
  ),
  endDate: v.optional(
    v.pipe(v.string(), v.description('The requested end date in yyyy-mm-dd format.')),
  ),
  headers: v.optional(
    v.pipe(
      v.array(
        v.partial(
          v.object({
            currency: v.pipe(
              v.string(),
              v.description(
                'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
              ),
            ),
            name: v.pipe(v.string(), v.description('The name of the header.')),
            type: v.pipe(
              v.string(),
              v.description(
                'The type of the header; one of DIMENSION, METRIC_TALLY, METRIC_RATIO, or METRIC_CURRENCY.',
              ),
            ),
          }),
        ),
      ),
      v.description(
        'The header information of the columns requested in the report. This is a list of headers; one for each dimension in the request, followed by one for each metric in the request.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#report'),
    v.description('Kind this is, in this case adsense#report.'),
  ),
  rows: v.optional(
    v.pipe(
      v.array(v.array(v.string())),
      v.description(
        'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
      ),
    ),
  ),
  startDate: v.optional(
    v.pipe(v.string(), v.description('The requested start date in yyyy-mm-dd format.')),
  ),
  totalMatchedRows: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
      ),
    ),
  ),
  totals: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
      ),
    ),
  ),
  warnings: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description('Any warnings associated with generation of the report.'),
    ),
  ),
})

export type AdsenseReportsGenerateResponse = v.InferOutput<
  typeof AdsenseReportsGenerateResponseSchema
>

export const AlertSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier of this alert. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      ),
    ),
  ),
  isDismissible: v.optional(
    v.pipe(v.boolean(), v.description('Whether this alert can be dismissed.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#alert'),
    v.description('Kind of resource this is, in this case adsense#alert.'),
  ),
  message: v.optional(v.pipe(v.string(), v.description('The localized alert message.'))),
  severity: v.optional(
    v.pipe(
      v.string(),
      v.description('Severity of this alert. Possible values: INFO, WARNING, SEVERE.'),
    ),
  ),
  type: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Type of this alert. Possible values: SELF_HOLD, MIGRATED_TO_BILLING3, ADDRESS_PIN_VERIFICATION, PHONE_PIN_VERIFICATION, CORPORATE_ENTITY, GRAYLISTED_PUBLISHER, API_HOLD.',
      ),
    ),
  ),
})

export type Alert = v.InferOutput<typeof AlertSchema>

export const AlertsSchema = v.object({
  items: v.optional(
    v.pipe(v.array(AlertSchema), v.description('The alerts returned in this list response.')),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#alerts'),
    v.description('Kind of list this is, in this case adsense#alerts.'),
  ),
})

export type Alerts = v.InferOutput<typeof AlertsSchema>

export const CustomChannelSchema = v.object({
  code: v.optional(
    v.pipe(
      v.string(),
      v.description('Code of this custom channel, not necessarily unique across ad clients.'),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#customChannel'),
    v.description('Kind of resource this is, in this case adsense#customChannel.'),
  ),
  name: v.optional(v.pipe(v.string(), v.description('Name of this custom channel.'))),
  targetingInfo: v.optional(
    v.pipe(
      v.partial(
        v.object({
          adsAppearOn: v.pipe(
            v.string(),
            v.description('The name used to describe this channel externally.'),
          ),
          description: v.pipe(
            v.string(),
            v.description('The external description of the channel.'),
          ),
          location: v.pipe(
            v.string(),
            v.description(
              'The locations in which ads appear. (Only valid for content and mobile content ads (deprecated)). Acceptable values for content ads are: TOP_LEFT, TOP_CENTER, TOP_RIGHT, MIDDLE_LEFT, MIDDLE_CENTER, MIDDLE_RIGHT, BOTTOM_LEFT, BOTTOM_CENTER, BOTTOM_RIGHT, MULTIPLE_LOCATIONS. Acceptable values for mobile content ads (deprecated) are: TOP, MIDDLE, BOTTOM, MULTIPLE_LOCATIONS.',
            ),
          ),
          siteLanguage: v.pipe(
            v.string(),
            v.description('The language of the sites ads will be displayed on.'),
          ),
        }),
      ),
      v.description('The targeting information of this custom channel, if activated.'),
    ),
  ),
})

export type CustomChannel = v.InferOutput<typeof CustomChannelSchema>

export const CustomChannelsSchema = v.object({
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  items: v.optional(
    v.pipe(
      v.array(CustomChannelSchema),
      v.description('The custom channels returned in this list response.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#customChannels'),
    v.description('Kind of list this is, in this case adsense#customChannels.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      ),
    ),
  ),
})

export type CustomChannels = v.InferOutput<typeof CustomChannelsSchema>

export const ReportingMetadataEntrySchema = v.object({
  compatibleDimensions: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'For metrics this is a list of dimension IDs which the metric is compatible with, for dimensions it is a list of compatibility groups the dimension belongs to.',
      ),
    ),
  ),
  compatibleMetrics: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The names of the metrics the dimension or metric this reporting metadata entry describes is compatible with.',
      ),
    ),
  ),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier of this reporting metadata entry, corresponding to the name of the appropriate dimension or metric.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#reportingMetadataEntry'),
    v.description('Kind of resource this is, in this case adsense#reportingMetadataEntry.'),
  ),
  requiredDimensions: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The names of the dimensions which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
      ),
    ),
  ),
  requiredMetrics: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The names of the metrics which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
      ),
    ),
  ),
  supportedProducts: v.optional(
    v.pipe(
      v.array(v.string()),
      v.description(
        'The codes of the projects supported by the dimension or metric this reporting metadata entry describes.',
      ),
    ),
  ),
})

export type ReportingMetadataEntry = v.InferOutput<typeof ReportingMetadataEntrySchema>

export const MetadataSchema = v.object({
  items: v.optional(v.array(ReportingMetadataEntrySchema)),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#metadata'),
    v.description('Kind of list this is, in this case adsense#metadata.'),
  ),
})

export type Metadata = v.InferOutput<typeof MetadataSchema>

export const PaymentSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.description('Unique identifier of this Payment.'))),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#payment'),
    v.description('Kind of resource this is, in this case adsense#payment.'),
  ),
  paymentAmount: v.optional(v.pipe(v.string(), v.description('The amount to be paid.'))),
  paymentAmountCurrencyCode: v.optional(
    v.pipe(v.string(), v.description('The currency code for the amount to be paid.')),
  ),
  paymentDate: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'The date this payment was/will be credited to the user, or none if the payment threshold has not been met.',
      ),
    ),
  ),
})

export type Payment = v.InferOutput<typeof PaymentSchema>

export const PaymentsSchema = v.object({
  items: v.optional(
    v.pipe(
      v.array(PaymentSchema),
      v.description(
        "The list of Payments for the account. One or both of a) the account's most recent payment; and b) the account's upcoming payment.",
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#payments'),
    v.description('Kind of list this is, in this case adsense#payments.'),
  ),
})

export type Payments = v.InferOutput<typeof PaymentsSchema>

export const SavedAdStyleSchema = v.object({
  adStyle: v.optional(v.pipe(AdStyleSchema, v.description('The AdStyle itself.'))),
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier of this saved ad style. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#savedAdStyle'),
    v.description('Kind of resource this is, in this case adsense#savedAdStyle.'),
  ),
  name: v.optional(
    v.pipe(v.string(), v.description('The user selected name of this SavedAdStyle.')),
  ),
})

export type SavedAdStyle = v.InferOutput<typeof SavedAdStyleSchema>

export const SavedAdStylesSchema = v.object({
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  items: v.optional(
    v.pipe(
      v.array(SavedAdStyleSchema),
      v.description('The saved ad styles returned in this list response.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#savedAdStyles'),
    v.description('Kind of list this is, in this case adsense#savedAdStyles.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      ),
    ),
  ),
})

export type SavedAdStyles = v.InferOutput<typeof SavedAdStylesSchema>

export const SavedReportSchema = v.object({
  id: v.optional(v.pipe(v.string(), v.description('Unique identifier of this saved report.'))),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#savedReport'),
    v.description('Kind of resource this is, in this case adsense#savedReport.'),
  ),
  name: v.optional(v.pipe(v.string(), v.description("This saved report's name."))),
})

export type SavedReport = v.InferOutput<typeof SavedReportSchema>

export const SavedReportsSchema = v.object({
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  items: v.optional(
    v.pipe(
      v.array(SavedReportSchema),
      v.description('The saved reports returned in this list response.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#savedReports'),
    v.description('Kind of list this is, in this case adsense#savedReports.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Continuation token used to page through saved reports. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      ),
    ),
  ),
})

export type SavedReports = v.InferOutput<typeof SavedReportsSchema>

export const UrlChannelSchema = v.object({
  id: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      ),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#urlChannel'),
    v.description('Kind of resource this is, in this case adsense#urlChannel.'),
  ),
  urlPattern: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
      ),
    ),
  ),
})

export type UrlChannel = v.InferOutput<typeof UrlChannelSchema>

export const UrlChannelsSchema = v.object({
  etag: v.optional(
    v.pipe(v.string(), v.description('ETag of this response for caching purposes.')),
  ),
  items: v.optional(
    v.pipe(
      v.array(UrlChannelSchema),
      v.description('The URL channels returned in this list response.'),
    ),
  ),
  kind: v.pipe(
    v.optional(v.string(), 'adsense#urlChannels'),
    v.description('Kind of list this is, in this case adsense#urlChannels.'),
  ),
  nextPageToken: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      ),
    ),
  ),
})

export type UrlChannels = v.InferOutput<typeof UrlChannelsSchema>

export const AltParamsSchema = v.picklist(['csv', 'json'])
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
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: AccountsSchema,
})

export const getAccountsAccountIdHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      tree: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AccountSchema,
})

export const getAccountsAccountIdAdclientsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: AdClientsSchema,
})

export const getAccountsAccountIdAdclientsAdClientIdAdcodeHandler = defineHandler({
  param: v.object({ accountId: v.string(), adClientId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      tagPartner: v.string(),
    }),
  ),
  response: AdCodeSchema,
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsHandler = defineHandler({
  param: v.object({ accountId: v.string(), adClientId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      includeInactive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: AdUnitsSchema,
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), adClientId: v.string(), adUnitId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: AdUnitSchema,
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler = defineHandler({
  param: v.object({ accountId: v.string(), adClientId: v.string(), adUnitId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: AdCodeSchema,
})

export const getAccountsAccountIdAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), adClientId: v.string(), adUnitId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.picklist(['csv', 'json']),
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
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(10000),
        ),
        pageToken: v.string(),
      }),
    ),
    response: CustomChannelsSchema,
  })

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsHandler = defineHandler({
  param: v.object({ accountId: v.string(), adClientId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: CustomChannelsSchema,
})

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), adClientId: v.string(), customChannelId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.picklist(['csv', 'json']),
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
    response: CustomChannelSchema,
  })

export const getAccountsAccountIdAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsHandler =
  defineHandler({
    param: v.object({ accountId: v.string(), adClientId: v.string(), customChannelId: v.string() }),
    query: v.partial(
      v.object({
        alt: v.picklist(['csv', 'json']),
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
        includeInactive: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(10000),
        ),
        pageToken: v.string(),
      }),
    ),
    response: AdUnitsSchema,
  })

export const getAccountsAccountIdAdclientsAdClientIdUrlchannelsHandler = defineHandler({
  param: v.object({ accountId: v.string(), adClientId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: UrlChannelsSchema,
})

export const getAccountsAccountIdAlertsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      locale: v.string(),
    }),
  ),
  response: AlertsSchema,
})

export const deleteAccountsAccountIdAlertsAlertIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), alertId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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

export const getAccountsAccountIdPaymentsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: PaymentsSchema,
})

export const getAccountsAccountIdReportsHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.object({
    alt: v.optional(v.picklist(['csv', 'json'])),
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
    startDate: v.string(),
    endDate: v.string(),
    currency: v.optional(v.string()),
    dimension: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    locale: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50000),
      ),
    ),
    metric: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(5000),
      ),
    ),
    useTimezoneReporting: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: AdsenseReportsGenerateResponseSchema,
})

export const getAccountsAccountIdReportsSavedHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(100),
      ),
      pageToken: v.string(),
    }),
  ),
  response: SavedReportsSchema,
})

export const getAccountsAccountIdReportsSavedReportIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), savedReportId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      locale: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50000),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(5000),
      ),
    }),
  ),
  response: AdsenseReportsGenerateResponseSchema,
})

export const getAccountsAccountIdSavedadstylesHandler = defineHandler({
  param: v.object({ accountId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: SavedAdStylesSchema,
})

export const getAccountsAccountIdSavedadstylesSavedAdStyleIdHandler = defineHandler({
  param: v.object({ accountId: v.string(), savedAdStyleId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: SavedAdStyleSchema,
})

export const getAdclientsHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: AdClientsSchema,
})

export const getAdclientsAdClientIdAdunitsHandler = defineHandler({
  param: v.object({ adClientId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      includeInactive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: AdUnitsSchema,
})

export const getAdclientsAdClientIdAdunitsAdUnitIdHandler = defineHandler({
  param: v.object({ adClientId: v.string(), adUnitId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: AdUnitSchema,
})

export const getAdclientsAdClientIdAdunitsAdUnitIdAdcodeHandler = defineHandler({
  param: v.object({ adClientId: v.string(), adUnitId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: AdCodeSchema,
})

export const getAdclientsAdClientIdAdunitsAdUnitIdCustomchannelsHandler = defineHandler({
  param: v.object({ adClientId: v.string(), adUnitId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: CustomChannelsSchema,
})

export const getAdclientsAdClientIdCustomchannelsHandler = defineHandler({
  param: v.object({ adClientId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: CustomChannelsSchema,
})

export const getAdclientsAdClientIdCustomchannelsCustomChannelIdHandler = defineHandler({
  param: v.object({ adClientId: v.string(), customChannelId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: CustomChannelSchema,
})

export const getAdclientsAdClientIdCustomchannelsCustomChannelIdAdunitsHandler = defineHandler({
  param: v.object({ adClientId: v.string(), customChannelId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      includeInactive: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: AdUnitsSchema,
})

export const getAdclientsAdClientIdUrlchannelsHandler = defineHandler({
  param: v.object({ adClientId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: UrlChannelsSchema,
})

export const getAlertsHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      locale: v.string(),
    }),
  ),
  response: AlertsSchema,
})

export const deleteAlertsAlertIdHandler = defineHandler({
  param: v.object({ alertId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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

export const getMetadataDimensionsHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: MetadataSchema,
})

export const getMetadataMetricsHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: MetadataSchema,
})

export const getPaymentsHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: PaymentsSchema,
})

export const getReportsHandler = defineHandler({
  query: v.object({
    alt: v.optional(v.picklist(['csv', 'json'])),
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
    startDate: v.string(),
    endDate: v.string(),
    accountId: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    currency: v.optional(v.string()),
    dimension: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    filter: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    locale: v.optional(v.string()),
    maxResults: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50000),
      ),
    ),
    metric: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    sort: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.string()),
      ),
    ),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(5000),
      ),
    ),
    useTimezoneReporting: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: AdsenseReportsGenerateResponseSchema,
})

export const getReportsSavedHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(100),
      ),
      pageToken: v.string(),
    }),
  ),
  response: SavedReportsSchema,
})

export const getReportsSavedReportIdHandler = defineHandler({
  param: v.object({ savedReportId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      locale: v.string(),
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 50000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(50000),
      ),
      startIndex: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(5000),
      ),
    }),
  ),
  response: AdsenseReportsGenerateResponseSchema,
})

export const getSavedadstylesHandler = defineHandler({
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
      maxResults: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 10000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(0),
        v.maxValue(10000),
      ),
      pageToken: v.string(),
    }),
  ),
  response: SavedAdStylesSchema,
})

export const getSavedadstylesSavedAdStyleIdHandler = defineHandler({
  param: v.object({ savedAdStyleId: v.string() }),
  query: v.partial(
    v.object({
      alt: v.picklist(['csv', 'json']),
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
  response: SavedAdStyleSchema,
})
