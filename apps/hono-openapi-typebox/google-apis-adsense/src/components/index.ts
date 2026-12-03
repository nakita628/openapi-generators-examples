import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const AccountSchema = Type.Cyclic(
  {
    AccountSchema: Type.Object({
      creation_time: Type.Optional(Type.String()),
      id: Type.Optional(Type.String({ description: 'Unique identifier of this account.' })),
      kind: Type.Optional(
        Type.String({
          description: 'Kind of resource this is, in this case adsense#account.',
          default: 'adsense#account',
        }),
      ),
      name: Type.Optional(Type.String({ description: 'Name of this account.' })),
      premium: Type.Optional(Type.Boolean({ description: 'Whether this account is premium.' })),
      subAccounts: Type.Optional(
        Type.Array(Type.Ref('AccountSchema'), { description: 'Sub accounts of the this account.' }),
      ),
      timezone: Type.Optional(Type.String({ description: 'AdSense timezone of this account.' })),
    }),
  },
  'AccountSchema',
  { ref: 'Account' },
)

export type Account = Static<typeof AccountSchema>

export const AccountsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(AccountSchema, { description: 'The accounts returned in this list response.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsense#accounts.',
        default: 'adsense#accounts',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through accounts. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'Accounts' },
)

export type Accounts = Static<typeof AccountsSchema>

export const AdClientSchema = Type.Object(
  {
    arcOptIn: Type.Optional(
      Type.Boolean({ description: 'Whether this ad client is opted in to ARC.' }),
    ),
    id: Type.Optional(Type.String({ description: 'Unique identifier of this ad client.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsense#adClient.',
        default: 'adsense#adClient',
      }),
    ),
    productCode: Type.Optional(
      Type.String({
        description:
          "This ad client's product code, which corresponds to the PRODUCT_CODE report dimension.",
      }),
    ),
    supportsReporting: Type.Optional(
      Type.Boolean({ description: 'Whether this ad client supports being reported on.' }),
    ),
  },
  { ref: 'AdClient' },
)

export type AdClient = Static<typeof AdClientSchema>

export const AdClientsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(AdClientSchema, { description: 'The ad clients returned in this list response.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsense#adClients.',
        default: 'adsense#adClients',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through ad clients. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'AdClients' },
)

export type AdClients = Static<typeof AdClientsSchema>

export const AdCodeSchema = Type.Object(
  {
    adCode: Type.Optional(
      Type.String({ description: 'The Auto ad code snippet. The ad code snippet.' }),
    ),
    ampBody: Type.Optional(
      Type.String({
        description: 'The AMP Auto ad code snippet that goes in the body of an AMP page.',
      }),
    ),
    ampHead: Type.Optional(
      Type.String({
        description: 'The AMP Auto ad code snippet that goes in the head of an AMP page.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind this is, in this case adsense#adCode.',
        default: 'adsense#adCode',
      }),
    ),
  },
  { ref: 'AdCode' },
)

export type AdCode = Static<typeof AdCodeSchema>

export const AdStyleSchema = Type.Object(
  {
    colors: Type.Optional(
      Type.Object(
        {
          background: Type.Optional(
            Type.String({ description: 'The color of the ad background.' }),
          ),
          border: Type.Optional(Type.String({ description: 'The color of the ad border.' })),
          text: Type.Optional(Type.String({ description: 'The color of the ad text.' })),
          title: Type.Optional(Type.String({ description: 'The color of the ad title.' })),
          url: Type.Optional(Type.String({ description: 'The color of the ad url.' })),
        },
        {
          description:
            'The colors which are included in the style. These are represented as six hexadecimal characters, similar to HTML color codes, but without the leading hash.',
        },
      ),
    ),
    corners: Type.Optional(
      Type.String({
        description: 'The style of the corners in the ad (deprecated: never populated, ignored).',
      }),
    ),
    font: Type.Optional(
      Type.Object(
        {
          family: Type.Optional(Type.String({ description: 'The family of the font.' })),
          size: Type.Optional(Type.String({ description: 'The size of the font.' })),
        },
        { description: 'The font which is included in the style.' },
      ),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind this is, in this case adsense#adStyle.',
        default: 'adsense#adStyle',
      }),
    ),
  },
  { ref: 'AdStyle' },
)

export type AdStyle = Static<typeof AdStyleSchema>

export const AdUnitSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'Identity code of this ad unit, not necessarily unique across ad clients.',
      }),
    ),
    contentAdsSettings: Type.Optional(
      Type.Object(
        {
          backupOption: Type.Optional(
            Type.Object(
              {
                color: Type.Optional(
                  Type.String({ description: 'Color to use when type is set to COLOR.' }),
                ),
                type: Type.Optional(
                  Type.String({
                    description:
                      'Type of the backup option. Possible values are BLANK, COLOR and URL.',
                  }),
                ),
                url: Type.Optional(
                  Type.String({ description: 'URL to use when type is set to URL.' }),
                ),
              },
              {
                description: 'The backup option to be used in instances where no ad is available.',
              },
            ),
          ),
          size: Type.Optional(Type.String({ description: 'Size of this ad unit.' })),
          type: Type.Optional(Type.String({ description: 'Type of this ad unit.' })),
        },
        {
          description:
            'Settings specific to content ads (AFC) and highend mobile content ads (AFMC - deprecated).',
        },
      ),
    ),
    customStyle: Type.Optional(AdStyleSchema),
    feedAdsSettings: Type.Optional(
      Type.Object(
        {
          adPosition: Type.Optional(
            Type.String({ description: 'The position of the ads relative to the feed entries.' }),
          ),
          frequency: Type.Optional(
            Type.Integer({
              description:
                'The frequency at which ads should appear in the feed (i.e. every N entries).',
            }),
          ),
          minimumWordCount: Type.Optional(
            Type.Integer({
              description: 'The minimum length an entry should be in order to have attached ads.',
            }),
          ),
          type: Type.Optional(Type.String({ description: 'The type of ads which should appear.' })),
        },
        { description: 'Settings specific to feed ads (AFF) - deprecated.' },
      ),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this ad unit. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsense#adUnit.',
        default: 'adsense#adUnit',
      }),
    ),
    mobileContentAdsSettings: Type.Optional(
      Type.Object(
        {
          markupLanguage: Type.Optional(
            Type.String({ description: 'The markup language to use for this ad unit.' }),
          ),
          scriptingLanguage: Type.Optional(
            Type.String({ description: 'The scripting language to use for this ad unit.' }),
          ),
          size: Type.Optional(Type.String({ description: 'Size of this ad unit.' })),
          type: Type.Optional(Type.String({ description: 'Type of this ad unit.' })),
        },
        { description: 'Settings specific to WAP mobile content ads (AFMC) - deprecated.' },
      ),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this ad unit.' })),
    savedStyleId: Type.Optional(
      Type.String({
        description: "ID of the saved ad style which holds this ad unit's style information.",
      }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'Status of this ad unit. Possible values are:\nNEW: Indicates that the ad unit was created within the last seven days and does not yet have any activity associated with it.\n\nACTIVE: Indicates that there has been activity on this ad unit in the last seven days.\n\nINACTIVE: Indicates that there has been no activity on this ad unit in the last seven days.',
      }),
    ),
  },
  { ref: 'AdUnit' },
)

export type AdUnit = Static<typeof AdUnitSchema>

export const AdUnitsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(AdUnitSchema, { description: 'The ad units returned in this list response.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsense#adUnits.',
        default: 'adsense#adUnits',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'AdUnits' },
)

export type AdUnits = Static<typeof AdUnitsSchema>

export const AdsenseReportsGenerateResponseSchema = Type.Object(
  {
    averages: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The averages of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
      }),
    ),
    endDate: Type.Optional(
      Type.String({ description: 'The requested end date in yyyy-mm-dd format.' }),
    ),
    headers: Type.Optional(
      Type.Array(
        Type.Object({
          currency: Type.Optional(
            Type.String({
              description:
                'The currency of this column. Only present if the header type is METRIC_CURRENCY.',
            }),
          ),
          name: Type.Optional(Type.String({ description: 'The name of the header.' })),
          type: Type.Optional(
            Type.String({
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
    kind: Type.Optional(
      Type.String({
        description: 'Kind this is, in this case adsense#report.',
        default: 'adsense#report',
      }),
    ),
    rows: Type.Optional(
      Type.Array(Type.Array(Type.String()), {
        description:
          'The output rows of the report. Each row is a list of cells; one for each dimension in the request, followed by one for each metric in the request. The dimension cells contain strings, and the metric cells contain numbers.',
      }),
    ),
    startDate: Type.Optional(
      Type.String({ description: 'The requested start date in yyyy-mm-dd format.' }),
    ),
    totalMatchedRows: Type.Optional(
      Type.String({
        description:
          'The total number of rows matched by the report request. Fewer rows may be returned in the response due to being limited by the row count requested or the report row limit.',
      }),
    ),
    totals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The totals of the report. This is the same length as any other row in the report; cells corresponding to dimension columns are empty.',
      }),
    ),
    warnings: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Any warnings associated with generation of the report.',
      }),
    ),
  },
  { ref: 'AdsenseReportsGenerateResponse' },
)

export type AdsenseReportsGenerateResponse = Static<typeof AdsenseReportsGenerateResponseSchema>

export const AlertSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this alert. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      }),
    ),
    isDismissible: Type.Optional(
      Type.Boolean({ description: 'Whether this alert can be dismissed.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsense#alert.',
        default: 'adsense#alert',
      }),
    ),
    message: Type.Optional(Type.String({ description: 'The localized alert message.' })),
    severity: Type.Optional(
      Type.String({
        description: 'Severity of this alert. Possible values: INFO, WARNING, SEVERE.',
      }),
    ),
    type: Type.Optional(
      Type.String({
        description:
          'Type of this alert. Possible values: SELF_HOLD, MIGRATED_TO_BILLING3, ADDRESS_PIN_VERIFICATION, PHONE_PIN_VERIFICATION, CORPORATE_ENTITY, GRAYLISTED_PUBLISHER, API_HOLD.',
      }),
    ),
  },
  { ref: 'Alert' },
)

export type Alert = Static<typeof AlertSchema>

export const AlertsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(AlertSchema, { description: 'The alerts returned in this list response.' }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsense#alerts.',
        default: 'adsense#alerts',
      }),
    ),
  },
  { ref: 'Alerts' },
)

export type Alerts = Static<typeof AlertsSchema>

export const CustomChannelSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'Code of this custom channel, not necessarily unique across ad clients.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this custom channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsense#customChannel.',
        default: 'adsense#customChannel',
      }),
    ),
    name: Type.Optional(Type.String({ description: 'Name of this custom channel.' })),
    targetingInfo: Type.Optional(
      Type.Object(
        {
          adsAppearOn: Type.Optional(
            Type.String({ description: 'The name used to describe this channel externally.' }),
          ),
          description: Type.Optional(
            Type.String({ description: 'The external description of the channel.' }),
          ),
          location: Type.Optional(
            Type.String({
              description:
                'The locations in which ads appear. (Only valid for content and mobile content ads (deprecated)). Acceptable values for content ads are: TOP_LEFT, TOP_CENTER, TOP_RIGHT, MIDDLE_LEFT, MIDDLE_CENTER, MIDDLE_RIGHT, BOTTOM_LEFT, BOTTOM_CENTER, BOTTOM_RIGHT, MULTIPLE_LOCATIONS. Acceptable values for mobile content ads (deprecated) are: TOP, MIDDLE, BOTTOM, MULTIPLE_LOCATIONS.',
            }),
          ),
          siteLanguage: Type.Optional(
            Type.String({ description: 'The language of the sites ads will be displayed on.' }),
          ),
        },
        { description: 'The targeting information of this custom channel, if activated.' },
      ),
    ),
  },
  { ref: 'CustomChannel' },
)

export type CustomChannel = Static<typeof CustomChannelSchema>

export const CustomChannelsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(CustomChannelSchema, {
        description: 'The custom channels returned in this list response.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsense#customChannels.',
        default: 'adsense#customChannels',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through custom channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'CustomChannels' },
)

export type CustomChannels = Static<typeof CustomChannelsSchema>

export const ReportingMetadataEntrySchema = Type.Object(
  {
    compatibleDimensions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'For metrics this is a list of dimension IDs which the metric is compatible with, for dimensions it is a list of compatibility groups the dimension belongs to.',
      }),
    ),
    compatibleMetrics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The names of the metrics the dimension or metric this reporting metadata entry describes is compatible with.',
      }),
    ),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this reporting metadata entry, corresponding to the name of the appropriate dimension or metric.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsense#reportingMetadataEntry.',
        default: 'adsense#reportingMetadataEntry',
      }),
    ),
    requiredDimensions: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The names of the dimensions which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
      }),
    ),
    requiredMetrics: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The names of the metrics which the dimension or metric this reporting metadata entry describes requires to also be present in order for the report to be valid. Omitting these will not cause an error or warning, but may result in data which cannot be correctly interpreted.',
      }),
    ),
    supportedProducts: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'The codes of the projects supported by the dimension or metric this reporting metadata entry describes.',
      }),
    ),
  },
  { ref: 'ReportingMetadataEntry' },
)

export type ReportingMetadataEntry = Static<typeof ReportingMetadataEntrySchema>

export const MetadataSchema = Type.Object(
  {
    items: Type.Optional(Type.Array(ReportingMetadataEntrySchema)),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsense#metadata.',
        default: 'adsense#metadata',
      }),
    ),
  },
  { ref: 'Metadata' },
)

export type Metadata = Static<typeof MetadataSchema>

export const PaymentSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of this Payment.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsense#payment.',
        default: 'adsense#payment',
      }),
    ),
    paymentAmount: Type.Optional(Type.String({ description: 'The amount to be paid.' })),
    paymentAmountCurrencyCode: Type.Optional(
      Type.String({ description: 'The currency code for the amount to be paid.' }),
    ),
    paymentDate: Type.Optional(
      Type.String({
        description:
          'The date this payment was/will be credited to the user, or none if the payment threshold has not been met.',
      }),
    ),
  },
  { ref: 'Payment' },
)

export type Payment = Static<typeof PaymentSchema>

export const PaymentsSchema = Type.Object(
  {
    items: Type.Optional(
      Type.Array(PaymentSchema, {
        description:
          "The list of Payments for the account. One or both of a) the account's most recent payment; and b) the account's upcoming payment.",
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsense#payments.',
        default: 'adsense#payments',
      }),
    ),
  },
  { ref: 'Payments' },
)

export type Payments = Static<typeof PaymentsSchema>

export const SavedAdStyleSchema = Type.Object(
  {
    adStyle: Type.Optional(AdStyleSchema),
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this saved ad style. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsense#savedAdStyle.',
        default: 'adsense#savedAdStyle',
      }),
    ),
    name: Type.Optional(
      Type.String({ description: 'The user selected name of this SavedAdStyle.' }),
    ),
  },
  { ref: 'SavedAdStyle' },
)

export type SavedAdStyle = Static<typeof SavedAdStyleSchema>

export const SavedAdStylesSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(SavedAdStyleSchema, {
        description: 'The saved ad styles returned in this list response.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsense#savedAdStyles.',
        default: 'adsense#savedAdStyles',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through ad units. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'SavedAdStyles' },
)

export type SavedAdStyles = Static<typeof SavedAdStylesSchema>

export const SavedReportSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ description: 'Unique identifier of this saved report.' })),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsense#savedReport.',
        default: 'adsense#savedReport',
      }),
    ),
    name: Type.Optional(Type.String({ description: "This saved report's name." })),
  },
  { ref: 'SavedReport' },
)

export type SavedReport = Static<typeof SavedReportSchema>

export const SavedReportsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(SavedReportSchema, {
        description: 'The saved reports returned in this list response.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsense#savedReports.',
        default: 'adsense#savedReports',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through saved reports. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'SavedReports' },
)

export type SavedReports = Static<typeof SavedReportsSchema>

export const UrlChannelSchema = Type.Object(
  {
    id: Type.Optional(
      Type.String({
        description:
          'Unique identifier of this URL channel. This should be considered an opaque identifier; it is not safe to rely on it being in any particular format.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of resource this is, in this case adsense#urlChannel.',
        default: 'adsense#urlChannel',
      }),
    ),
    urlPattern: Type.Optional(
      Type.String({
        description:
          'URL Pattern of this URL channel. Does not include "http://" or "https://". Example: www.example.com/home',
      }),
    ),
  },
  { ref: 'UrlChannel' },
)

export type UrlChannel = Static<typeof UrlChannelSchema>

export const UrlChannelsSchema = Type.Object(
  {
    etag: Type.Optional(
      Type.String({ description: 'ETag of this response for caching purposes.' }),
    ),
    items: Type.Optional(
      Type.Array(UrlChannelSchema, {
        description: 'The URL channels returned in this list response.',
      }),
    ),
    kind: Type.Optional(
      Type.String({
        description: 'Kind of list this is, in this case adsense#urlChannels.',
        default: 'adsense#urlChannels',
      }),
    ),
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Continuation token used to page through URL channels. To retrieve the next page of results, set the next request\'s "pageToken" value to this.',
      }),
    ),
  },
  { ref: 'UrlChannels' },
)

export type UrlChannels = Static<typeof UrlChannelsSchema>

export const AltParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('csv'), Type.Literal('json')])),
)
export const FieldsParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const KeyParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const OauthTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PrettyPrintParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const QuotaUserParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UserIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))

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
