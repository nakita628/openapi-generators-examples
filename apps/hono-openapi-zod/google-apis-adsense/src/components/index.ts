import { resolver } from 'hono-openapi'
import * as z from 'zod'

type AccountType = {
  creation_time?: string
  id?: string
  kind?: string
  name?: string
  premium?: boolean
  subAccounts?: AccountType[]
  timezone?: string
}

export const AccountSchema: z.ZodType<AccountType> = z
  .object({
    creation_time: z.string().exactOptional(),
    id: z.string().meta({ description: 'Unique identifier of this account.' }).exactOptional(),
    kind: z
      .string()
      .default('adsense#account')
      .meta({ description: 'Kind of resource this is, in this case adsense#account.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this account.' }).exactOptional(),
    premium: z.boolean().meta({ description: 'Whether this account is premium.' }).exactOptional(),
    subAccounts: z
      .array(z.lazy(() => AccountSchema))
      .meta({ description: 'Sub accounts of the this account.' })
      .exactOptional(),
    timezone: z.string().meta({ description: 'AdSense timezone of this account.' }).exactOptional(),
  })
  .meta({ ref: 'Account' })

export type Account = z.infer<typeof AccountSchema>

export const AccountsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(AccountSchema)
      .meta({ description: 'The accounts returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#accounts')
      .meta({ description: 'Kind of list this is, in this case adsense#accounts.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through accounts. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Accounts' })

export type Accounts = z.infer<typeof AccountsSchema>

export const AdClientSchema = z
  .object({
    arcOptIn: z
      .boolean()
      .meta({ description: 'Whether this ad client is opted in to ARC.' })
      .exactOptional(),
    id: z.string().meta({ description: 'Unique identifier of this ad client.' }).exactOptional(),
    kind: z
      .string()
      .default('adsense#adClient')
      .meta({ description: 'Kind of resource this is, in this case adsense#adClient.' })
      .exactOptional(),
    productCode: z
      .string()
      .meta({
        description:
          "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
      })
      .exactOptional(),
    supportsReporting: z
      .boolean()
      .meta({ description: 'Whether this ad client supports being reported on.' })
      .exactOptional(),
  })
  .meta({ ref: 'AdClient' })

export type AdClient = z.infer<typeof AdClientSchema>

export const AdClientsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(AdClientSchema)
      .meta({ description: 'The ad clients returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#adClients')
      .meta({ description: 'Kind of list this is, in this case adsense#adClients.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdClients' })

export type AdClients = z.infer<typeof AdClientsSchema>

export const AdCodeSchema = z
  .object({
    adCode: z
      .string()
      .meta({ description: 'The Auto ad code snippet. The ad code snippet.' })
      .exactOptional(),
    ampBody: z
      .string()
      .meta({ description: 'The AMP Auto ad code snippet that goes in the body of an AMP page.' })
      .exactOptional(),
    ampHead: z
      .string()
      .meta({ description: 'The AMP Auto ad code snippet that goes in the head of an AMP page.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#adCode')
      .meta({ description: 'Kind this is, in this case adsense#adCode.' })
      .exactOptional(),
  })
  .meta({ ref: 'AdCode' })

export type AdCode = z.infer<typeof AdCodeSchema>

export const AdStyleSchema = z
  .object({
    colors: z
      .object({
        background: z
          .string()
          .meta({ description: 'The color of the ad background.' })
          .exactOptional(),
        border: z.string().meta({ description: 'The color of the ad border.' }).exactOptional(),
        text: z.string().meta({ description: 'The color of the ad text.' }).exactOptional(),
        title: z.string().meta({ description: 'The color of the ad title.' }).exactOptional(),
        url: z.string().meta({ description: 'The color of the ad url.' }).exactOptional(),
      })
      .meta({
        description:
          'The colors which are included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
      })
      .exactOptional(),
    corners: z
      .string()
      .meta({
        description: 'The style of the corners in the ad (deprecated: never populated, ignored).',
      })
      .exactOptional(),
    font: z
      .object({
        family: z.string().meta({ description: 'The family of the font.' }).exactOptional(),
        size: z.string().meta({ description: 'The size of the font.' }).exactOptional(),
      })
      .meta({ description: 'The font which is included in the style.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#adStyle')
      .meta({ description: 'Kind this is, in this case adsense#adStyle.' })
      .exactOptional(),
  })
  .meta({ ref: 'AdStyle' })

export type AdStyle = z.infer<typeof AdStyleSchema>

export const AdUnitSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
      })
      .exactOptional(),
    contentAdsSettings: z
      .object({
        backupOption: z
          .object({
            color: z
              .string()
              .meta({ description: 'Color to use when type is set to COLOR.' })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description: 'Type of the backup option. Possible values are BLANK, COLOR and URL.',
              })
              .exactOptional(),
            url: z
              .string()
              .meta({ description: 'URL to use when type is set to URL.' })
              .exactOptional(),
          })
          .meta({
            description: 'The backup option to be used in instances where no ad is available.',
          })
          .exactOptional(),
        size: z.string().meta({ description: 'Size of this ad unit.' }).exactOptional(),
        type: z.string().meta({ description: 'Type of this ad unit.' }).exactOptional(),
      })
      .meta({
        description:
          'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
      })
      .exactOptional(),
    customStyle: AdStyleSchema.meta({
      description: 'Custom style information specific to this ad unit.',
    }).exactOptional(),
    feedAdsSettings: z
      .object({
        adPosition: z
          .string()
          .meta({ description: 'The position of the ads relative to the feed entries.' })
          .exactOptional(),
        frequency: z
          .int32()
          .meta({
            description:
              'The frequency at which ads should appear in the feed (i.e. every N entries).',
          })
          .exactOptional(),
        minimumWordCount: z
          .int32()
          .meta({
            description: 'The minimum length an entry should be in order to have attached ads.',
          })
          .exactOptional(),
        type: z
          .string()
          .meta({ description: 'The type of ads which should appear.' })
          .exactOptional(),
      })
      .meta({ description: 'Settings specific to feed ads (AFF) - deprecated.' })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#adUnit')
      .meta({ description: 'Kind of resource this is, in this case adsense#adUnit.' })
      .exactOptional(),
    mobileContentAdsSettings: z
      .object({
        markupLanguage: z
          .string()
          .meta({ description: 'The markup language to use for this ad unit.' })
          .exactOptional(),
        scriptingLanguage: z
          .string()
          .meta({ description: 'The scripting language to use for this ad unit.' })
          .exactOptional(),
        size: z.string().meta({ description: 'Size of this ad unit.' }).exactOptional(),
        type: z.string().meta({ description: 'Type of this ad unit.' }).exactOptional(),
      })
      .meta({ description: 'Settings specific to WAP mobile content ads (AFMC) - deprecated.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this ad unit.' }).exactOptional(),
    savedStyleId: z
      .string()
      .meta({
        description: "ID of the saved ad style which holds this ad unit's style information.",
      })
      .exactOptional(),
    status: z
      .string()
      .meta({
        description:
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdUnit' })

export type AdUnit = z.infer<typeof AdUnitSchema>

export const AdUnitsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(AdUnitSchema)
      .meta({ description: 'The ad units returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#adUnits')
      .meta({ description: 'Kind of list this is, in this case adsense#adUnits.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'AdUnits' })

export type AdUnits = z.infer<typeof AdUnitsSchema>

export const AdsenseReportsGenerateResponseSchema = z
  .object({
    averages: z
      .array(z.string())
      .meta({
        description:
          'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
      })
      .exactOptional(),
    endDate: z
      .string()
      .meta({ description: 'The requested end date in yyyy-mm-dd format.' })
      .exactOptional(),
    headers: z
      .array(
        z.object({
          currency: z
            .string()
            .meta({
              description:
                'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
            })
            .exactOptional(),
          name: z.string().meta({ description: 'The name of the header.' }).exactOptional(),
          type: z
            .string()
            .meta({
              description:
                'The type of the header; one of DIMENSION, METRIC_TALLY, METRIC_RATIO, or METRIC_CURRENCY.',
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'The header information of the columns requested in the report. This is a list of headers; one for each dimension in the request, followed by one for each metric in the request.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#report')
      .meta({ description: 'Kind this is, in this case adsense#report.' })
      .exactOptional(),
    rows: z
      .array(z.array(z.string()))
      .meta({
        description:
          'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
      })
      .exactOptional(),
    startDate: z
      .string()
      .meta({ description: 'The requested start date in yyyy-mm-dd format.' })
      .exactOptional(),
    totalMatchedRows: z
      .string()
      .meta({
        description:
          'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
      })
      .exactOptional(),
    totals: z
      .array(z.string())
      .meta({
        description:
          'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
      })
      .exactOptional(),
    warnings: z
      .array(z.string())
      .meta({ description: 'Any warnings associated with generation of the report.' })
      .exactOptional(),
  })
  .meta({ ref: 'AdsenseReportsGenerateResponse' })

export type AdsenseReportsGenerateResponse = z.infer<typeof AdsenseReportsGenerateResponseSchema>

export const AlertSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of this alert. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      })
      .exactOptional(),
    isDismissible: z
      .boolean()
      .meta({ description: 'Whether this alert can be dismissed.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#alert')
      .meta({ description: 'Kind of resource this is, in this case adsense#alert.' })
      .exactOptional(),
    message: z.string().meta({ description: 'The localized alert message.' }).exactOptional(),
    severity: z
      .string()
      .meta({ description: 'Severity of this alert. Possible values: INFO, WARNING, SEVERE.' })
      .exactOptional(),
    type: z
      .string()
      .meta({
        description:
          'Type of this alert. Possible values: SELF_HOLD, MIGRATED_TO_BILLING3, ADDRESS_PIN_VERIFICATION, PHONE_PIN_VERIFICATION, CORPORATE_ENTITY, GRAYLISTED_PUBLISHER, API_HOLD.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Alert' })

export type Alert = z.infer<typeof AlertSchema>

export const AlertsSchema = z
  .object({
    items: z
      .array(AlertSchema)
      .meta({ description: 'The alerts returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#alerts')
      .meta({ description: 'Kind of list this is, in this case adsense#alerts.' })
      .exactOptional(),
  })
  .meta({ ref: 'Alerts' })

export type Alerts = z.infer<typeof AlertsSchema>

export const CustomChannelSchema = z
  .object({
    code: z
      .string()
      .meta({
        description: 'Code of this custom channel, not necessarily unique across ad clients.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#customChannel')
      .meta({ description: 'Kind of resource this is, in this case adsense#customChannel.' })
      .exactOptional(),
    name: z.string().meta({ description: 'Name of this custom channel.' }).exactOptional(),
    targetingInfo: z
      .object({
        adsAppearOn: z
          .string()
          .meta({ description: 'The name used to describe this channel externally.' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'The external description of the channel.' })
          .exactOptional(),
        location: z
          .string()
          .meta({
            description:
              'The locations in which ads appear. (Only valid for content and mobile content ads (deprecated)). Acceptable values for content ads are: TOP_LEFT, TOP_CENTER, TOP_RIGHT, MIDDLE_LEFT, MIDDLE_CENTER, MIDDLE_RIGHT, BOTTOM_LEFT, BOTTOM_CENTER, BOTTOM_RIGHT, MULTIPLE_LOCATIONS. Acceptable values for mobile content ads (deprecated) are: TOP, MIDDLE, BOTTOM, MULTIPLE_LOCATIONS.',
          })
          .exactOptional(),
        siteLanguage: z
          .string()
          .meta({ description: 'The language of the sites ads will be displayed on.' })
          .exactOptional(),
      })
      .meta({ description: 'The targeting information of this custom channel, if activated.' })
      .exactOptional(),
  })
  .meta({ ref: 'CustomChannel' })

export type CustomChannel = z.infer<typeof CustomChannelSchema>

export const CustomChannelsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(CustomChannelSchema)
      .meta({ description: 'The custom channels returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#customChannels')
      .meta({ description: 'Kind of list this is, in this case adsense#customChannels.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'CustomChannels' })

export type CustomChannels = z.infer<typeof CustomChannelsSchema>

export const ReportingMetadataEntrySchema = z
  .object({
    compatibleDimensions: z
      .array(z.string())
      .meta({
        description:
          'For metrics this is a list of dimension IDs which the metric is compatible with, for dimensions it is a list of compatibility groups the dimension belongs to.',
      })
      .exactOptional(),
    compatibleMetrics: z
      .array(z.string())
      .meta({
        description:
          'The names of the metrics the dimension or metric this reporting metadata entry describes is compatible with.',
      })
      .exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of this reporting metadata entry, corresponding to the name of the appropriate dimension or metric.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#reportingMetadataEntry')
      .meta({
        description: 'Kind of resource this is, in this case adsense#reportingMetadataEntry.',
      })
      .exactOptional(),
    requiredDimensions: z
      .array(z.string())
      .meta({
        description:
          'The names of the dimensions which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
      })
      .exactOptional(),
    requiredMetrics: z
      .array(z.string())
      .meta({
        description:
          'The names of the metrics which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
      })
      .exactOptional(),
    supportedProducts: z
      .array(z.string())
      .meta({
        description:
          'The codes of the projects supported by the dimension or metric this reporting metadata entry describes.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'ReportingMetadataEntry' })

export type ReportingMetadataEntry = z.infer<typeof ReportingMetadataEntrySchema>

export const MetadataSchema = z
  .object({
    items: z.array(ReportingMetadataEntrySchema).exactOptional(),
    kind: z
      .string()
      .default('adsense#metadata')
      .meta({ description: 'Kind of list this is, in this case adsense#metadata.' })
      .exactOptional(),
  })
  .meta({ ref: 'Metadata' })

export type Metadata = z.infer<typeof MetadataSchema>

export const PaymentSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of this Payment.' }).exactOptional(),
    kind: z
      .string()
      .default('adsense#payment')
      .meta({ description: 'Kind of resource this is, in this case adsense#payment.' })
      .exactOptional(),
    paymentAmount: z.string().meta({ description: 'The amount to be paid.' }).exactOptional(),
    paymentAmountCurrencyCode: z
      .string()
      .meta({ description: 'The currency code for the amount to be paid.' })
      .exactOptional(),
    paymentDate: z
      .string()
      .meta({
        description:
          'The date this payment was/will be credited to the user, or none if the payment threshold has not been met.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'Payment' })

export type Payment = z.infer<typeof PaymentSchema>

export const PaymentsSchema = z
  .object({
    items: z
      .array(PaymentSchema)
      .meta({
        description:
          "The list of Payments for the account. One or both of a) the account's most recent payment; and b) the account's upcoming payment.",
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#payments')
      .meta({ description: 'Kind of list this is, in this case adsense#payments.' })
      .exactOptional(),
  })
  .meta({ ref: 'Payments' })

export type Payments = z.infer<typeof PaymentsSchema>

export const SavedAdStyleSchema = z
  .object({
    adStyle: AdStyleSchema.meta({ description: 'The AdStyle itself.' }).exactOptional(),
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of this saved ad style. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#savedAdStyle')
      .meta({ description: 'Kind of resource this is, in this case adsense#savedAdStyle.' })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The user selected name of this SavedAdStyle.' })
      .exactOptional(),
  })
  .meta({ ref: 'SavedAdStyle' })

export type SavedAdStyle = z.infer<typeof SavedAdStyleSchema>

export const SavedAdStylesSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(SavedAdStyleSchema)
      .meta({ description: 'The saved ad styles returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#savedAdStyles')
      .meta({ description: 'Kind of list this is, in this case adsense#savedAdStyles.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SavedAdStyles' })

export type SavedAdStyles = z.infer<typeof SavedAdStylesSchema>

export const SavedReportSchema = z
  .object({
    id: z.string().meta({ description: 'Unique identifier of this saved report.' }).exactOptional(),
    kind: z
      .string()
      .default('adsense#savedReport')
      .meta({ description: 'Kind of resource this is, in this case adsense#savedReport.' })
      .exactOptional(),
    name: z.string().meta({ description: "This saved report's name." }).exactOptional(),
  })
  .meta({ ref: 'SavedReport' })

export type SavedReport = z.infer<typeof SavedReportSchema>

export const SavedReportsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(SavedReportSchema)
      .meta({ description: 'The saved reports returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#savedReports')
      .meta({ description: 'Kind of list this is, in this case adsense#savedReports.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through saved reports. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'SavedReports' })

export type SavedReports = z.infer<typeof SavedReportsSchema>

export const UrlChannelSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#urlChannel')
      .meta({ description: 'Kind of resource this is, in this case adsense#urlChannel.' })
      .exactOptional(),
    urlPattern: z
      .string()
      .meta({
        description:
          'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UrlChannel' })

export type UrlChannel = z.infer<typeof UrlChannelSchema>

export const UrlChannelsSchema = z
  .object({
    etag: z
      .string()
      .meta({ description: 'ETag of this response for caching purposes.' })
      .exactOptional(),
    items: z
      .array(UrlChannelSchema)
      .meta({ description: 'The URL channels returned in this list response.' })
      .exactOptional(),
    kind: z
      .string()
      .default('adsense#urlChannels')
      .meta({ description: 'Kind of list this is, in this case adsense#urlChannels.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({
        description:
          'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      })
      .exactOptional(),
  })
  .meta({ ref: 'UrlChannels' })

export type UrlChannels = z.infer<typeof UrlChannelsSchema>

export const AltParamsSchema = resolver(z.enum(['csv', 'json']))
export const FieldsParamsSchema = resolver(z.string())
export const KeyParamsSchema = resolver(z.string())
export const OauthTokenParamsSchema = resolver(z.string())
export const PrettyPrintParamsSchema = resolver(z.stringbool())
export const QuotaUserParamsSchema = resolver(z.string())
export const UserIpParamsSchema = resolver(z.string())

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
