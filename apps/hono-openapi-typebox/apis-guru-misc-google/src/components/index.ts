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

export const HotelListSchema = Type.Object(
  { partnerHotelIds: Type.Optional(Type.Array(Type.String(), { description: 'Hotel IDs.' })) },
  {
    ref: 'HotelList',
    description:
      'The properties in the Hotel Center account that can be managed with the Google Ads account.',
  },
)

export type HotelList = Static<typeof HotelListSchema>

export const AccountLinkTargetSchema = Type.Object(
  {
    allHotels: Type.Optional(
      Type.Boolean({
        description:
          'True if all properties under the Hotel Center account are made available to the account link. The default is `false`.',
      }),
    ),
    hotelList: Type.Optional(HotelListSchema),
  },
  {
    ref: 'AccountLinkTarget',
    description:
      'Defines whether all properties or a subset of properties in the Hotel Center account can be managed with the linked Google Ads account. If a subset, the specific properties are specified.',
  },
)

export type AccountLinkTarget = Static<typeof AccountLinkTargetSchema>

export const AccountLinkSchema = Type.Object(
  {
    accountLinkTarget: Type.Optional(AccountLinkTargetSchema),
    googleAdsCustomerName: Type.Optional(
      Type.String({
        description:
          'Required for CREATE requests. The value representing the Google Ads customer ID in the format `customers/{google_ads_customer_id}`. For example: `customers/0123456789`. Note that the `googleAdsCustomerName` field is not returned in responses to GET requests.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'The resource name for the account link in the format `accounts/{account_id}/accountLinks/{account_link_id}`.',
      }),
    ),
    status: Type.Optional(
      Type.Union(
        [
          Type.Literal('ACCOUNT_LINK_STATUS_UNSPECIFIED'),
          Type.Literal('ACCOUNT_LINK_STATUS_UNKNOWN'),
          Type.Literal('REQUESTED_FROM_HOTEL_CENTER'),
          Type.Literal('REQUESTED_FROM_GOOGLE_ADS'),
          Type.Literal('APPROVED'),
        ],
        { description: 'The current status of the account link.' },
      ),
    ),
  },
  {
    ref: 'AccountLink',
    description:
      'An account link. Represents the link between a Google Ads customer and a Hotel Ads (Hotel Center) account. An account link defines the set of hotels under the Hotel Center account that is linked to the Google Ads customer.',
  },
)

export type AccountLink = Static<typeof AccountLinkSchema>

export const LocalizedTextSchema = Type.Object(
  {
    languageCode: Type.Optional(
      Type.String({
        description:
          'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    text: Type.Optional(
      Type.String({
        description: "Localized string in the language corresponding to `language_code' below.",
      }),
    ),
  },
  { ref: 'LocalizedText', description: 'Localized variant of a text in a particular language.' },
)

export type LocalizedText = Static<typeof LocalizedTextSchema>

export const DisplayNameDisapprovalReasonSchema = Type.Object(
  {
    disapprovalReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('DISAPPROVAL_REASON_UNSPECIFIED'),
          Type.Literal('PUNCTUATION'),
          Type.Literal('MARKETING_LANGUAGE'),
          Type.Literal('LANDING_PAGE_NOT_MATCHED'),
        ],
        { description: 'Disapproval reason.' },
      ),
    ),
    languageCode: Type.Optional(
      Type.String({ description: 'Language of the disapproved display name.' }),
    ),
  },
  {
    ref: 'DisplayNameDisapprovalReason',
    description: 'Disapproval reason of the display name in a specific language.',
  },
)

export type DisplayNameDisapprovalReason = Static<typeof DisplayNameDisapprovalReasonSchema>

export const BrandSchema = Type.Object(
  {
    activeDisplayNames: Type.Optional(
      Type.Array(LocalizedTextSchema, {
        description:
          "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
        readOnly: true,
      }),
    ),
    activeIcon: Type.Optional(
      Type.String({
        description:
          "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
        readOnly: true,
      }),
    ),
    activeIconUri: Type.Optional(
      Type.String({
        description:
          'Output only. URL of the active icon, only present when the icon has been approved.',
        readOnly: true,
      }),
    ),
    displayNameDisapprovalReason: Type.Optional(
      Type.Array(DisplayNameDisapprovalReasonSchema, {
        description:
          "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
        readOnly: true,
      }),
    ),
    displayNameState: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATE_UNSPECIFIED'),
          Type.Literal('REVIEW_STATE_NEW'),
          Type.Literal('APPROVED'),
          Type.Literal('REJECTED'),
        ],
        {
          description:
            "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
          readOnly: true,
        },
      ),
    ),
    displayNames: Type.Optional(
      Type.Array(LocalizedTextSchema, {
        description:
          "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
      }),
    ),
    icon: Type.Optional(
      Type.String({
        description:
          "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
      }),
    ),
    iconDisapprovalReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('IMAGE_DISAPPROVAL_REASON_UNSPECIFIED'),
          Type.Literal('NOT_LIKE_SITE'),
          Type.Literal('OFFENSIVE'),
          Type.Literal('LOW_QUALITY'),
          Type.Literal('ANIMATED'),
          Type.Literal('BAD_BACKGROUND'),
          Type.Literal('TEXT_TOO_SMALL'),
        ]),
        {
          description:
            "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
          readOnly: true,
        },
      ),
    ),
    iconState: Type.Optional(
      Type.Union(
        [
          Type.Literal('REVIEW_STATE_UNSPECIFIED'),
          Type.Literal('REVIEW_STATE_NEW'),
          Type.Literal('APPROVED'),
          Type.Literal('REJECTED'),
        ],
        {
          description:
            "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
          readOnly: true,
        },
      ),
    ),
    name: Type.Optional(
      Type.String({
        description:
          "Output only. The resource name for the brand in the format `accounts/{account_id}/brands/{brand_id}`. The `brand_id` corresponds to the partner's brand identifier used for landing page matching and the property-level brand identifier. A default brand is applied to properties that do not have a brand. The `brand_id` of the default brand is `NO_BRAND_ID`. It can be fetched and updated like any configured brand.",
        readOnly: true,
      }),
    ),
    propertyCount: Type.Optional(
      Type.String({
        description: 'Output only. The number of properties with the corresponding brand ID.',
        readOnly: true,
      }),
    ),
    submittedDisplayNames: Type.Optional(
      Type.Array(LocalizedTextSchema, {
        description:
          "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
        readOnly: true,
      }),
    ),
    submittedIcon: Type.Optional(
      Type.String({
        description:
          "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
        readOnly: true,
      }),
    ),
  },
  {
    ref: 'Brand',
    description:
      'Brand-level icon and display name configuration. Once approved, the icon and display name appear in the search results for properties that the partner has assigned to this brand.',
  },
)

export type Brand = Static<typeof BrandSchema>

export const ReconciliationReportValidationIssueSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description:
          'Text description of the issue, typically including what was seen and why it was invalid.',
      }),
    ),
    fieldName: Type.Optional(
      Type.String({
        description:
          'Name of the invalid field. If no field name is given, this issue applies to the whole line (or file).',
      }),
    ),
    lineNum: Type.Optional(
      Type.Integer({
        description:
          'The line number on which the issue was detected. If this field is 0, the issue applies to the whole file.',
      }),
    ),
  },
  {
    ref: 'ReconciliationReportValidationIssue',
    description: 'Represents an issue encountered when validating a reconciliation report.',
  },
)

export type ReconciliationReportValidationIssue = Static<
  typeof ReconciliationReportValidationIssueSchema
>

export const ReconciliationReportSchema = Type.Object(
  {
    contents: Type.Optional(
      Type.String({
        description:
          'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
      }),
    ),
    fileName: Type.Optional(
      Type.String({ description: 'Required. Desired filename of the reconciliation report.' }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
      }),
    ),
  },
  {
    ref: 'ReconciliationReport',
    description:
      'Reconciliation report (Hotel Ads only). Covers the Reconciliation Reports functionality in pre-v3.0 API versions. Lets you see the status, validate, and upload your Commissions reconciliation reports. This only applies if you are in the Google Hotel Ads Commissions Program (GHACP). For more information about working with reconciliation reports in Hotel Center, refer to [Reconciliation reports](//support.google.com/hotelprices/answer/7019060#sending).',
  },
)

export type ReconciliationReport = Static<typeof ReconciliationReportSchema>

export const CreateReconciliationReportResponseSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Array(ReconciliationReportValidationIssueSchema, {
        description: 'Issues that were encountered when validating the file.',
      }),
    ),
    reconciliationReport: Type.Optional(ReconciliationReportSchema),
    successfulRecordCount: Type.Optional(
      Type.Integer({
        description: 'The number of commission records that were successfully saved.',
      }),
    ),
  },
  {
    ref: 'CreateReconciliationReportResponse',
    description: 'Response message for ReconciliationReportService.CreateReconciliationReport.',
  },
)

export type CreateReconciliationReportResponse = Static<
  typeof CreateReconciliationReportResponseSchema
>

export const DataIssueDetailSchema = Type.Object(
  {
    dataIssueSeverity: Type.Optional(
      Type.Union(
        [
          Type.Literal('DATA_ISSUE_SEVERITY_UNSPECIFIED'),
          Type.Literal('ERROR'),
          Type.Literal('WARNING'),
          Type.Literal('INFO'),
        ],
        { description: 'The severity of the data issue.' },
      ),
    ),
    dataIssueType: Type.Optional(
      Type.Union(
        [
          Type.Literal('FEED_DATA_ISSUE_UNSPECIFIED'),
          Type.Literal('FEED_DATA_ISSUE_UNKNOWN'),
          Type.Literal('NO_DATA_ISSUE'),
          Type.Literal('DUPLICATE_ADDRESS'),
          Type.Literal('MISSING_PHYSICAL_STREET_ADDRESS'),
          Type.Literal('MISSING_STREET_NAME'),
          Type.Literal('MISSING_STREET_NUMBER'),
          Type.Literal('MISSING_ADDRESS'),
          Type.Literal('MISSING_COUNTRY'),
          Type.Literal('INVALID_POSTAL_CODE'),
          Type.Literal('INVALID_POSTAL_CODE_SUFFIX'),
          Type.Literal('UNEXPECTED_POSTAL_CODE_SUFFIX'),
          Type.Literal('UNEXPECTED_POSTAL_CODE'),
          Type.Literal('INVALID_AMENITIES'),
          Type.Literal('INVALID_EMAIL_ADDRESS'),
          Type.Literal('DUPLICATE_LATLONG'),
          Type.Literal('LATLONG_INCONSISTENT_WITH_ADDRESS'),
          Type.Literal('MISSING_LATLONG'),
          Type.Literal('COULD_NOT_GEOCODE'),
          Type.Literal('MISSING_HOTEL_NAME'),
          Type.Literal('HOTEL_NAME_EMPTY'),
          Type.Literal('INVALID_HOTEL_NAME'),
          Type.Literal('HOTEL_NAME_TOO_LONG'),
          Type.Literal('PARSE_ERROR_IN_XML'),
          Type.Literal('UNEXPECTED_ATTRIBUTE_IN_XML'),
          Type.Literal('DUPLICATE_PHONE_NUMBER'),
          Type.Literal('MISSING_PHONE_NUMBER'),
          Type.Literal('MISSING_VOICE_PHONE_NUMBER'),
          Type.Literal('INVALID_PHONE_NUMBER_FORMAT'),
          Type.Literal('INVALID_PHONE_NUMBER'),
          Type.Literal('INVALID_PHONE_NUMBER_COUNTRY_CODE'),
          Type.Literal('PHONE_NUMBER_TOO_LONG'),
          Type.Literal('PHONE_NUMBER_TOO_SHORT'),
          Type.Literal('INVALID_WEBSITE_URL'),
          Type.Literal('ADWORDS_ATTRIBUTE_TOO_LONG'),
          Type.Literal('BRAND_NOT_ALLOWED'),
          Type.Literal('FLAGGED_DUE_TO_SUSPICIOUS_METADATA'),
          Type.Literal('NOT_ENOUGH_IMAGES_PROVIDED'),
          Type.Literal('IMAGE_PROCESSING_IN_PROGRESS'),
          Type.Literal('CANNOT_FETCH_IMAGES'),
          Type.Literal('INCOMPATIBLE_IMAGE_SIZE_OR_LOW_QUALITY'),
          Type.Literal('MISSING_LANG_IN_RAW_LISTING'),
          Type.Literal('IS_HOTEL'),
          Type.Literal('MISSING_REQ_ATTR'),
          Type.Literal('MISSING_NAME'),
          Type.Literal('MISSING_LANG_IN_NAME'),
          Type.Literal('VR_NAME_TOO_LONG'),
          Type.Literal('TEST_PROPERTY'),
          Type.Literal('NON_VR_ACCOMMODATION_TYPE_BASED_ON_LISTING_NAME'),
          Type.Literal('BRAND_NAME_TOO_LONG'),
          Type.Literal('MISSING_BRAND_NAME'),
          Type.Literal('INVALID_REVIEW_RATING'),
          Type.Literal('INVALID_CHECKIN_FORMAT'),
          Type.Literal('INVALID_CHECKOUT_FORMAT'),
        ],
        { description: 'The type of the data issue.' },
      ),
    ),
    isSelfResolving: Type.Optional(
      Type.Boolean({
        description:
          'Whether or not the issue is self-resolving. If true, the issue is expected to resolve itself. If false or not set, action is needed to resolve the issue. Refer to documentation on the data issue’s type for further information.',
      }),
    ),
  },
  { ref: 'DataIssueDetail', description: 'Details on a data issue in the listing.' },
)

export type DataIssueDetail = Static<typeof DataIssueDetailSchema>

export const DateSchema = Type.Object(
  {
    day: Type.Optional(
      Type.Integer({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: Type.Optional(
      Type.Integer({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: Type.Optional(
      Type.Integer({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    ref: 'Date',
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export type Date = Static<typeof DateSchema>

export const EmptySchema = Type.Object(
  {},
  {
    ref: 'Empty',
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export type Empty = Static<typeof EmptySchema>

export const FreeBookingLinksResultSchema = Type.Object(
  {
    clickCount: Type.Optional(
      Type.String({
        description: 'The total number of clicks that were recorded for this result.',
      }),
    ),
    date: Type.Optional(DateSchema),
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_UNSPECIFIED'),
          Type.Literal('DEVICE_UNKNOWN'),
          Type.Literal('DESKTOP'),
          Type.Literal('MOBILE'),
          Type.Literal('TABLET'),
        ],
        {
          description:
            'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
        },
      ),
    ),
    partnerHotelDisplayName: Type.Optional(
      Type.String({
        description:
          "Partner's hotel name. Only present if `partnerHotelDisplayName` is specified in `aggregateBy` in the request.",
      }),
    ),
    partnerHotelId: Type.Optional(
      Type.String({
        description:
          "Partner's hotel ID. Only present if `partnerHotelId` is specified in `aggregateBy` in the request.",
      }),
    ),
    userRegionCode: Type.Optional(
      Type.String({
        description:
          'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
      }),
    ),
  },
  {
    ref: 'FreeBookingLinksResult',
    description:
      '**DEPRECATED:** Use `PropertyPerformanceResult` with `PropertyPerformanceReportService` instead. Represents a result from querying for free booking link stats for an account.',
  },
)

export type FreeBookingLinksResult = Static<typeof FreeBookingLinksResultSchema>

export const HotelPricePerItinerarySchema = Type.Object(
  {
    checkinDate: Type.Optional(DateSchema),
    currencyCode: Type.Optional(
      Type.String({ description: 'Currency for `price`, `taxes`, and `fees`.' }),
    ),
    fees: Type.Optional(Type.Number({ description: 'Fees for this itinerary.' })),
    lengthOfStayDays: Type.Optional(
      Type.Integer({ description: 'Number of nights for the itinerary.' }),
    ),
    price: Type.Optional(Type.Number({ description: 'Hotel price for this itinerary.' })),
    taxes: Type.Optional(Type.Number({ description: 'Taxes for this itinerary.' })),
    updateTime: Type.Optional(
      Type.String({ description: 'Update timestamp for this hotel price.' }),
    ),
  },
  { ref: 'HotelPricePerItinerary', description: 'Hotel price for a given itinerary.' },
)

export type HotelPricePerItinerary = Static<typeof HotelPricePerItinerarySchema>

export const HotelViewSchema = Type.Object(
  {
    dataIssueDetail: Type.Optional(
      Type.Array(DataIssueDetailSchema, {
        description:
          'The type and severity of each data quality issue in the feed. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
      }),
    ),
    dataIssues: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('FEED_DATA_ISSUE_UNSPECIFIED'),
          Type.Literal('FEED_DATA_ISSUE_UNKNOWN'),
          Type.Literal('NO_DATA_ISSUE'),
          Type.Literal('DUPLICATE_ADDRESS'),
          Type.Literal('MISSING_PHYSICAL_STREET_ADDRESS'),
          Type.Literal('MISSING_STREET_NAME'),
          Type.Literal('MISSING_STREET_NUMBER'),
          Type.Literal('MISSING_ADDRESS'),
          Type.Literal('MISSING_COUNTRY'),
          Type.Literal('INVALID_POSTAL_CODE'),
          Type.Literal('INVALID_POSTAL_CODE_SUFFIX'),
          Type.Literal('UNEXPECTED_POSTAL_CODE_SUFFIX'),
          Type.Literal('UNEXPECTED_POSTAL_CODE'),
          Type.Literal('INVALID_AMENITIES'),
          Type.Literal('INVALID_EMAIL_ADDRESS'),
          Type.Literal('DUPLICATE_LATLONG'),
          Type.Literal('LATLONG_INCONSISTENT_WITH_ADDRESS'),
          Type.Literal('MISSING_LATLONG'),
          Type.Literal('COULD_NOT_GEOCODE'),
          Type.Literal('MISSING_HOTEL_NAME'),
          Type.Literal('HOTEL_NAME_EMPTY'),
          Type.Literal('INVALID_HOTEL_NAME'),
          Type.Literal('HOTEL_NAME_TOO_LONG'),
          Type.Literal('PARSE_ERROR_IN_XML'),
          Type.Literal('UNEXPECTED_ATTRIBUTE_IN_XML'),
          Type.Literal('DUPLICATE_PHONE_NUMBER'),
          Type.Literal('MISSING_PHONE_NUMBER'),
          Type.Literal('MISSING_VOICE_PHONE_NUMBER'),
          Type.Literal('INVALID_PHONE_NUMBER_FORMAT'),
          Type.Literal('INVALID_PHONE_NUMBER'),
          Type.Literal('INVALID_PHONE_NUMBER_COUNTRY_CODE'),
          Type.Literal('PHONE_NUMBER_TOO_LONG'),
          Type.Literal('PHONE_NUMBER_TOO_SHORT'),
          Type.Literal('INVALID_WEBSITE_URL'),
          Type.Literal('ADWORDS_ATTRIBUTE_TOO_LONG'),
          Type.Literal('BRAND_NOT_ALLOWED'),
          Type.Literal('FLAGGED_DUE_TO_SUSPICIOUS_METADATA'),
          Type.Literal('NOT_ENOUGH_IMAGES_PROVIDED'),
          Type.Literal('IMAGE_PROCESSING_IN_PROGRESS'),
          Type.Literal('CANNOT_FETCH_IMAGES'),
          Type.Literal('INCOMPATIBLE_IMAGE_SIZE_OR_LOW_QUALITY'),
          Type.Literal('MISSING_LANG_IN_RAW_LISTING'),
          Type.Literal('IS_HOTEL'),
          Type.Literal('MISSING_REQ_ATTR'),
          Type.Literal('MISSING_NAME'),
          Type.Literal('MISSING_LANG_IN_NAME'),
          Type.Literal('VR_NAME_TOO_LONG'),
          Type.Literal('TEST_PROPERTY'),
          Type.Literal('NON_VR_ACCOMMODATION_TYPE_BASED_ON_LISTING_NAME'),
          Type.Literal('BRAND_NAME_TOO_LONG'),
          Type.Literal('MISSING_BRAND_NAME'),
          Type.Literal('INVALID_REVIEW_RATING'),
          Type.Literal('INVALID_CHECKIN_FORMAT'),
          Type.Literal('INVALID_CHECKOUT_FORMAT'),
        ]),
        {
          description:
            'DEPRECATED. Indicates that the hotel has data quality issues. The value of this field indicates the type of error. This has been replaced with the data_issue_detail field. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
        },
      ),
    ),
    googleClusterId: Type.Optional(
      Type.String({ description: 'The Google Maps identifier for the hotel.' }),
    ),
    googleHotelDisplayName: Type.Optional(Type.String({ description: "Google's hotel name." })),
    googleHotelId: Type.Optional(
      Type.String({ description: "Google's canonical ID for the hotel." }),
    ),
    liveOnGoogle: Type.Optional(
      Type.Boolean({
        description:
          "Optional. Whether the hotel appears in Google's hotel booking links. Declaration & behavior to get detection of presence/absence in JSON conversion.",
      }),
    ),
    matchStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('MATCH_STATUS_UNSPECIFIED'),
          Type.Literal('MATCH_STATUS_UNKNOWN'),
          Type.Literal('NOT_MATCHED'),
          Type.Literal('MATCHED'),
          Type.Literal('MAP_OVERLAP'),
        ],
        { description: 'Current matching status of the hotel.' },
      ),
    ),
    overclusteredPartnerHotelIds: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Other hotels with which the hotel is overclustered. If your feed contains overclustered hotels, update the feed and resubmit it. To do this, you can use the manual match tool.',
      }),
    ),
    partnerHotelDisplayName: Type.Optional(Type.String({ description: "Partner's hotel name." })),
    partnerHotelId: Type.Optional(
      Type.String({
        description:
          'The unique ID of the hotel that the partner provides in their Hotel List Feed.',
      }),
    ),
    primaryOverclusteredPartnerHotelId: Type.Optional(
      Type.String({ description: 'The primary hotel in the overclustered set.' }),
    ),
    propertyDetails: Type.Optional(
      Type.String({
        description:
          'Optional. A URL to the property on Google. Only available for properties that are listed.',
      }),
    ),
  },
  { ref: 'HotelView', description: 'A hotel view.' },
)

export type HotelView = Static<typeof HotelViewSchema>

export const IconSchema = Type.Object(
  {
    disapprovalReasons: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('IMAGE_DISAPPROVAL_REASON_UNSPECIFIED'),
          Type.Literal('NOT_LIKE_SITE'),
          Type.Literal('OFFENSIVE'),
          Type.Literal('LOW_QUALITY'),
          Type.Literal('ANIMATED'),
          Type.Literal('BAD_BACKGROUND'),
          Type.Literal('TEXT_TOO_SMALL'),
        ]),
        {
          description:
            "Output only. The icon's disapproval reason(s). Only applies to icons with `REJECTED` state.",
          readOnly: true,
        },
      ),
    ),
    iconUri: Type.Optional(
      Type.String({
        description:
          "Output only. The approved icon's Google-hosted URI. Only applies to icons with `APPROVED` state.",
        readOnly: true,
      }),
    ),
    imageData: Type.Optional(
      Type.String({
        description:
          'Required. Input only. The icon contents, which must be in PNG format, or convertible to PNG.',
      }),
    ),
    name: Type.Optional(
      Type.String({
        description:
          'Required. Output only. The resource name for the icon in the format `accounts/{account_id}/icons/{icon_id}`. Google generates the `icon_id` during the `create` operation. Use the `icon_id` to associate the icon with a brand using the [accounts.brands](/hotels/hotel-prices/api-reference/rest/v3/accounts.brands#resource:-brand) API.',
        readOnly: true,
      }),
    ),
    reference: Type.Optional(
      Type.String({
        description:
          "Optional. Value for tracking the icon. It could be the primary key to your icon in your system, or the icon's filename. Google does not use this value.",
      }),
    ),
    state: Type.Optional(
      Type.Union(
        [
          Type.Literal('STATE_UNSPECIFIED'),
          Type.Literal('NEW'),
          Type.Literal('APPROVED'),
          Type.Literal('REJECTED'),
        ],
        { description: "Output only. The icon's current state.", readOnly: true },
      ),
    ),
  },
  { ref: 'Icon', description: "Information about a partner's icon." },
)

export type Icon = Static<typeof IconSchema>

export const ImageSchema = Type.Object(
  {
    galleryUri: Type.Optional(
      Type.Array(LocalizedTextSchema, {
        description: 'URL that is deeplink to the image in a gallery (or a webpage).',
      }),
    ),
    title: Type.Optional(Type.Array(LocalizedTextSchema, { description: 'Title of the image.' })),
    uri: Type.Optional(
      Type.String({ description: 'URL that points to the binary image content directly.' }),
    ),
  },
  {
    ref: 'Image',
    description:
      'A single image in a VR Listing. Title and gallery URL are stored per locale. NEXT ID: 4',
  },
)

export type Image = Static<typeof ImageSchema>

export const KeySchema = Type.Object(
  {
    advanceBookingWindow: Type.Optional(
      Type.Integer({
        description:
          'The number of days in advance the user wants to book the itinerary. If `advanceBookingWindow` is not a value of the `aggregateBy` parameter in the request call, then the `advanceBookingWindow` field is not returned in the `Key`.',
      }),
    ),
    checkinDate: Type.Optional(DateSchema),
    date: Type.Optional(DateSchema),
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_UNSPECIFIED'),
          Type.Literal('DEVICE_UNKNOWN'),
          Type.Literal('DESKTOP'),
          Type.Literal('MOBILE'),
          Type.Literal('TABLET'),
        ],
        {
          description:
            'The user’s device type. If `deviceType` is not a value of the `aggregateBy` parameter in the request call, then the `deviceType` field is not returned in the `Key`.',
        },
      ),
    ),
    hotelRegionCode: Type.Optional(
      Type.String({
        description:
          'CLDR region code of the country/region of the hotel. If `hotelRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `hotelRegionCode` field is not returned in the `Key`.',
      }),
    ),
    lengthOfStayDays: Type.Optional(
      Type.Integer({
        description:
          'The number of nights for the itinerary. If `lengthOfStayDays` is not a value of the `aggregateBy` parameter in the request call, then the `lengthOfStayDays` field is not returned in the `Key`.',
      }),
    ),
    occupancy: Type.Optional(
      Type.Integer({
        description:
          'The total occupancy of the itinerary. If `occupancy` is not a value of the `aggregateBy` parameter in the request call, then the `occupancy` field is not returned in the `Key`.',
      }),
    ),
    partnerHotelId: Type.Optional(
      Type.String({
        description:
          "Partner's hotel ID. If `partnerHotelId` is not a value of the `aggregateBy` parameter in the request call, then the `partnerHotelId` field is not returned in the `Key`.",
      }),
    ),
    userRegionCode: Type.Optional(
      Type.String({
        description:
          'ISO 3116 region code of the country/region of the user. If `userRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `userRegionCode` field is not returned in the `Key`.',
      }),
    ),
  },
  { ref: 'Key', description: 'Key of a result.' },
)

export type Key = Static<typeof KeySchema>

export const LatLngSchema = Type.Object(
  {
    latitude: Type.Optional(
      Type.Number({
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: Type.Optional(
      Type.Number({
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    ref: 'LatLng',
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export type LatLng = Static<typeof LatLngSchema>

export const ListAccountLinksResponseSchema = Type.Object(
  {
    accountLinks: Type.Optional(
      Type.Array(AccountLinkSchema, {
        description:
          'A list of all account links associated with the Hotel Center account being queried.',
      }),
    ),
  },
  {
    ref: 'ListAccountLinksResponse',
    description: 'Response message for AccountLinkService.ListAccountLinks.',
  },
)

export type ListAccountLinksResponse = Static<typeof ListAccountLinksResponseSchema>

export const ListBrandsResponseSchema = Type.Object(
  {
    brands: Type.Optional(
      Type.Array(BrandSchema, {
        description: 'A list of all brands associated with the Hotel Center account being queried.',
      }),
    ),
  },
  { ref: 'ListBrandsResponse', description: 'Response message for BrandService.ListBrands.' },
)

export type ListBrandsResponse = Static<typeof ListBrandsResponseSchema>

export const ListHotelViewsResponseSchema = Type.Object(
  {
    hotelViews: Type.Optional(
      Type.Array(HotelViewSchema, { description: 'The list of rows that match the query.' }),
    ),
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token used to retrieve the next page of results.' }),
    ),
  },
  {
    ref: 'ListHotelViewsResponse',
    description: 'Response message for HotelViewService.ListHotelViews.',
  },
)

export type ListHotelViewsResponse = Static<typeof ListHotelViewsResponseSchema>

export const ListIconsResponseSchema = Type.Object(
  {
    icons: Type.Optional(
      Type.Array(IconSchema, {
        description: 'A list of all icons associated with the queried partner account.',
      }),
    ),
  },
  { ref: 'ListIconsResponse', description: 'Response message for IconService.ListIcons.' },
)

export type ListIconsResponse = Static<typeof ListIconsResponseSchema>

export const PriceRecordSchema = Type.Object(
  {
    basePrice: Type.Optional(Type.Number({ description: 'Base price.' })),
    currencyCode: Type.Optional(Type.String({ description: 'ISO 4217 currency code.' })),
    taxesAndFees: Type.Optional(Type.Number({ description: 'Taxes and fees.' })),
    time: Type.Optional(Type.String({ description: 'Timestamp of this price record.' })),
  },
  { ref: 'PriceRecord', description: 'A price record.' },
)

export type PriceRecord = Static<typeof PriceRecordSchema>

export const PriceAccuracyRowSchema = Type.Object(
  {
    adultOccupancy: Type.Optional(
      Type.Integer({
        description: 'The number of adults in the occupancy details of the validation query.',
      }),
    ),
    affectsScore: Type.Optional(
      Type.Boolean({
        description:
          'True if this row affects the placement of a price. This field has been renamed to “Affects placement” in Hotel Center.',
      }),
    ),
    cachedPriceRecord: Type.Optional(PriceRecordSchema),
    checkinDate: Type.Optional(DateSchema),
    childOccupancy: Type.Optional(
      Type.Integer({
        description: 'The number of children in the occupancy details of the validation query.',
      }),
    ),
    correctionTime: Type.Optional(
      Type.String({
        description: 'Time at which an incorrect price is updated to a correct price.',
      }),
    ),
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_UNSPECIFIED'),
          Type.Literal('DEVICE_UNKNOWN'),
          Type.Literal('DESKTOP'),
          Type.Literal('MOBILE'),
          Type.Literal('TABLET'),
        ],
        { description: "The user's device type." },
      ),
    ),
    fetchedPriceRecord: Type.Optional(PriceRecordSchema),
    finalDomain: Type.Optional(
      Type.String({ description: 'The domain of the final page from which prices are read.' }),
    ),
    hotel: Type.Optional(Type.String({ description: 'Partner-defined hotel ID.' })),
    hotelCountryCode: Type.Optional(
      Type.String({ description: 'The country of the hotel (based on address).' }),
    ),
    lengthOfStayDays: Type.Optional(Type.Integer({ description: 'Length of stay.' })),
    mismatchReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('MISMATCH_REASON_UNSPECIFIED'),
          Type.Literal('MISMATCH_REASON_UNKNOWN'),
          Type.Literal('TAX_MISMATCH'),
          Type.Literal('ROOM_UNAVAILABLE'),
          Type.Literal('SITE_ERROR'),
          Type.Literal('PRICE_FEED_DELAYED'),
          Type.Literal('DISCOUNT_MISSING'),
          Type.Literal('INCORRECT_DISCOUNT_VALUE'),
          Type.Literal('WRONG_ITINERARY'),
        ],
        { description: "The reason why the fetched price didn't match the cached price." },
      ),
    ),
    rateRuleId: Type.Optional(
      Type.String({ description: 'The rate rule of the advertised price for non-public rates.' }),
    ),
    signalSource: Type.Optional(
      Type.Union(
        [
          Type.Literal('SIGNAL_SOURCE_UNSPECIFIED'),
          Type.Literal('SIGNAL_SOURCE_UNKNOWN'),
          Type.Literal('FETCHED'),
          Type.Literal('PIXEL'),
        ],
        { description: 'Source of the price accuracy signal.' },
      ),
    ),
    url: Type.Optional(Type.String({ description: 'Initial URL visited on the partner website.' })),
    userRegionCode: Type.Optional(Type.String({ description: "The user's region." })),
  },
  { ref: 'PriceAccuracyRow', description: 'A price accuracy row.' },
)

export type PriceAccuracyRow = Static<typeof PriceAccuracyRowSchema>

export const PriceAccuracyViewSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Resource name should be in the format `accounts/{account_id}/priceAccuracyViews/{report_date}`.',
      }),
    ),
    results: Type.Optional(
      Type.Array(PriceAccuracyRowSchema, { description: 'The list of rows that match the query.' }),
    ),
  },
  {
    ref: 'PriceAccuracyView',
    description:
      'A price accuracy view. Covers the price accuracy reports functionality in pre-v3.0 API versions. For more information, refer to [Price Accuracy report](https://support.google.com/hotelprices/answer/6318506).',
  },
)

export type PriceAccuracyView = Static<typeof PriceAccuracyViewSchema>

export const ListPriceAccuracyViewsResponseSchema = Type.Object(
  {
    priceAccuracyViews: Type.Optional(
      Type.Array(PriceAccuracyViewSchema, {
        description: 'The list of rows that match the query.',
      }),
    ),
  },
  {
    ref: 'ListPriceAccuracyViewsResponse',
    description: 'Response message for PriceAccuracyViewService.ListPriceAccuracyViews.',
  },
)

export type ListPriceAccuracyViewsResponse = Static<typeof ListPriceAccuracyViewsResponseSchema>

export const PriceCoverageBucketSchema = Type.Object(
  {
    advanceBookingWindowRange: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADVANCE_BOOKING_WINDOW_RANGE_UNSPECIFIED'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_RANGE_UNKNOWN'),
          Type.Literal('DAYS_0_TO_30'),
          Type.Literal('DAYS_31_TO_60'),
          Type.Literal('DAYS_61_TO_90'),
          Type.Literal('DAYS_91_TO_120'),
          Type.Literal('DAYS_121_TO_150'),
          Type.Literal('DAYS_151_TO_180'),
          Type.Literal('DAYS_181_TO_210'),
          Type.Literal('DAYS_211_TO_240'),
          Type.Literal('DAYS_241_TO_270'),
          Type.Literal('DAYS_271_TO_300'),
          Type.Literal('DAYS_301_TO_330'),
        ],
        { description: 'Advance booking window range.' },
      ),
    ),
    availablePriceCount: Type.Optional(
      Type.String({
        description:
          'Number of prices for this advance booking window bucket and length of stay bucket.',
      }),
    ),
    lengthOfStayRange: Type.Optional(
      Type.Union(
        [
          Type.Literal('LENGTH_OF_STAY_RANGE_UNSPECIFIED'),
          Type.Literal('LENGTH_OF_STAY_RANGE_UNKNOWN'),
          Type.Literal('LENGTH_OF_STAY_1_TO_7'),
          Type.Literal('LENGTH_OF_STAY_8_TO_14'),
          Type.Literal('LENGTH_OF_STAY_15_TO_30'),
        ],
        { description: 'Length of stay range.' },
      ),
    ),
    priceCoveragePercent: Type.Optional(
      Type.Number({
        description:
          'The percent of itineraries for which you have coverage for this advance booking window bucket and length of stay bucket.',
      }),
    ),
  },
  {
    ref: 'PriceCoverageBucket',
    description: 'Coverage stats for one combination of advance booking window and length of stay.',
  },
)

export type PriceCoverageBucket = Static<typeof PriceCoverageBucketSchema>

export const PriceCoverageViewSchema = Type.Object(
  {
    calculationDate: Type.Optional(DateSchema),
    matchedPropertyCount: Type.Optional(
      Type.Integer({
        description: 'The total number of properties that have prices for the given itineraries.',
      }),
    ),
    priceCoverageBinaryPercent: Type.Optional(
      Type.Number({
        description:
          'The ratio between the number of hotels which have at least one price for the calculation period and `matched_property_count`.',
      }),
    ),
    priceCoverageBuckets: Type.Optional(
      Type.Array(PriceCoverageBucketSchema, {
        description:
          'Price coverage stats for combinations of advance booking window and length of stay ranges.',
      }),
    ),
    priceCoveragePercent: Type.Optional(
      Type.Number({
        description:
          'The overall price coverage for an account. This value is the ratio between the number of hotel prices for the calculation booking window and length of stay range divided by the number of all possible prices, which is `matched_property_count` times 330 (for advance book window) times 30 (for length of stay).',
      }),
    ),
  },
  {
    ref: 'PriceCoverageView',
    description:
      'A price coverage view. Covers the `price_coverage_stats` Scorecard functionality in pre-v3.0 API versions. For more information, refer to Price Coverage for Push and Hint partners.',
  },
)

export type PriceCoverageView = Static<typeof PriceCoverageViewSchema>

export const ListPriceCoverageViewsResponseSchema = Type.Object(
  {
    priceCoverageViews: Type.Optional(
      Type.Array(PriceCoverageViewSchema, { description: 'Hotel price coverage stats.' }),
    ),
  },
  {
    ref: 'ListPriceCoverageViewsResponse',
    description: 'Response message for PriceCoverageViewService.ListPriceCoverageViews.',
  },
)

export type ListPriceCoverageViewsResponse = Static<typeof ListPriceCoverageViewsResponseSchema>

export const ListReconciliationReportsResponseSchema = Type.Object(
  {
    reconciliationReports: Type.Optional(
      Type.Array(ReconciliationReportSchema, {
        description:
          'The list of names of reconciliation reports. Note that the `contents` and `fileName` fields of each `ReconciliationReport` object are not returned by this call.',
      }),
    ),
  },
  {
    ref: 'ListReconciliationReportsResponse',
    description: 'Response message for ReconciliationReportService.ListReconciliationReports.',
  },
)

export type ListReconciliationReportsResponse = Static<
  typeof ListReconciliationReportsResponseSchema
>

export const NoPriceCountDetailsSchema = Type.Object(
  {
    livePricingConfigIssueCount: Type.Optional(
      Type.String({
        description:
          "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't have live pricing configured for these searches. * You restricted Google from accessing the hotel itinerary in question.",
      }),
    ),
    livePricingNotAvailableCount: Type.Optional(
      Type.String({
        description:
          'The total number of missed participation due to live pricing being unavailable. Live pricing will not be triggered for certain default itineraries or UIs. In this scenario, partners will need a cached price to participate.',
      }),
    ),
    livePricingNotTriggeredCount: Type.Optional(
      Type.String({
        description:
          "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't set a bid. * You didn't have a valid landing page. * There weren't enough prices in the cache.",
      }),
    ),
    livePricingOtherReasonCount: Type.Optional(
      Type.String({
        description: 'The number of missed participations due to other issues with live pricing.',
      }),
    ),
    livePricingTechnicalIssueCount: Type.Optional(
      Type.String({
        description:
          'The total number of missed participation due to technical issues with live pricing for any of the following reasons: * You didn’t respond quickly enough and exceeded the response deadline (around 4000 milliseconds). * You returned an error. * Your response was malformed.',
      }),
    ),
  },
  {
    ref: 'NoPriceCountDetails',
    description:
      'The reasons that contributed to the no price count and the total count for each reason.',
  },
)

export type NoPriceCountDetails = Static<typeof NoPriceCountDetailsSchema>

export const PriceMissingCountDetailsSchema = Type.Object(
  {
    bandwidthDepletedCount: Type.Optional(
      Type.String({
        description:
          'No price was cached for this itinerary, and there was no live query quota remaining.',
      }),
    ),
    cacheRateMissingCount: Type.Optional(
      Type.String({
        description:
          'No price exists in the cache for this itinerary. A live query was not done due to page constraints.',
      }),
    ),
    itineraryBlockedCount: Type.Optional(
      Type.String({
        description:
          'The itinerary was outside of your basic parameters, so no price was pulled for the itinerary from either live query or cache fill.',
      }),
    ),
    livePricingErrorCount: Type.Optional(
      Type.String({
        description:
          'No price was cached for this itinerary. A live query did not time out, but your system returned an error.',
      }),
    ),
    livePricingNotSetupCount: Type.Optional(
      Type.String({
        description:
          'No price was cached for this itinerary, and live query was not configured for this account.',
      }),
    ),
    livePricingTimeoutCount: Type.Optional(
      Type.String({
        description:
          'No price was cached for this itinerary, and a live query sent to your system timed out.',
      }),
    ),
  },
  {
    ref: 'PriceMissingCountDetails',
    description:
      'The reasons that contributed to the price missing count and the total count for each reason.',
  },
)

export type PriceMissingCountDetails = Static<typeof PriceMissingCountDetailsSchema>

export const PriceProblemCountDetailsSchema = Type.Object(
  {
    hotelSuspendedCount: Type.Optional(
      Type.String({
        description:
          'The hotel was suspended. This may be due to persistent problems in areas such as incorrect taxes and fees.',
      }),
    ),
    priceUnusuallyHighCount: Type.Optional(
      Type.String({
        description:
          'The price given for this itinerary seemed oddly high compared to regional trends.',
      }),
    ),
    priceUnusuallyLowCount: Type.Optional(
      Type.String({
        description:
          'The price given for this itinerary seemed oddly low compared to regional trends.',
      }),
    ),
    taxesAndFeesMissingCount: Type.Optional(
      Type.String({ description: 'Taxes and fees were missing from pricing.' }),
    ),
  },
  {
    ref: 'PriceProblemCountDetails',
    description:
      'The reasons that contributed to the price problem count and the total count for each reason.',
  },
)

export type PriceProblemCountDetails = Static<typeof PriceProblemCountDetailsSchema>

export const PriceUnavailableCountDetailsSchema = Type.Object(
  {
    participationNotLikelyCount: Type.Optional(
      Type.String({
        description:
          'No price was cached for this itinerary, and no live query was done because your server usually tells us the hotel is unavailable or sold out.',
      }),
    ),
    priceUnavailableCount: Type.Optional(
      Type.String({
        description:
          "Hotel did not participate because it wasn't available for the itinerary dates.",
      }),
    ),
  },
  {
    ref: 'PriceUnavailableCountDetails',
    description:
      'The reasons that contributed to the price unavailable count and the total count for each reason.',
  },
)

export type PriceUnavailableCountDetails = Static<typeof PriceUnavailableCountDetailsSchema>

export const MissedParticipationCountDetailsSchema = Type.Object(
  {
    hotelSuspendedCount: Type.Optional(
      Type.String({
        description:
          'The total number of missed participations due to one or more of your hotels being suspended due to price accuracy violations.',
      }),
    ),
    noAvailabilityCount: Type.Optional(
      Type.String({
        description:
          'The total number of missed participation due to the hotel/itinerary combination being unavailable, or the traveler was ineligible for the rates. To participate in these auctions, you may need to provide more pricing information.',
      }),
    ),
    noLandingPageCount: Type.Optional(
      Type.String({ description: 'No landing page matched the user.' }),
    ),
    noPriceCount: Type.Optional(
      Type.String({
        description:
          'The total number of missed participations due to a price not being offered for the requested itinerary.',
      }),
    ),
    noPriceCountDetails: Type.Optional(NoPriceCountDetailsSchema),
    noTaxBreakdownCount: Type.Optional(
      Type.String({
        description:
          'The total number of missed participation due to one or more of your hotels not specifying taxes and fees separately.',
      }),
    ),
    otherReasonCount: Type.Optional(
      Type.String({ description: 'Hotel did not participate for an unknown reason.' }),
    ),
    priceMissingCount: Type.Optional(
      Type.String({
        description:
          "The total number of missed participations due to either a price not being present in Google's cache or failing to successfully respond to live pricing. Comprised of the following: * Bandwidth depleted * Cache rate missing * Itinerary blocked * Live pricing not set up * Live pricing timeout * Live pricing error",
      }),
    ),
    priceMissingCountDetails: Type.Optional(PriceMissingCountDetailsSchema),
    priceProblemCount: Type.Optional(
      Type.String({
        description:
          'The total number of missed participation due to an issue with the accuracy of the price provided for the itinerary. Comprised of the following: * Hotel suspended * Price unusually high * Price unusually low * Taxes and feeds missing',
      }),
    ),
    priceProblemCountDetails: Type.Optional(PriceProblemCountDetailsSchema),
    priceUnavailableCount: Type.Optional(
      Type.String({
        description:
          'The total number of missed participation due to price listed as unavailable (-1) for the requested itinerary. Comprised of the following: * Price unavailable * Participation not likely * Other',
      }),
    ),
    priceUnavailableCountDetails: Type.Optional(PriceUnavailableCountDetailsSchema),
  },
  {
    ref: 'MissedParticipationCountDetails',
    description: 'Missed participation count broken down by reason.',
  },
)

export type MissedParticipationCountDetails = Static<typeof MissedParticipationCountDetailsSchema>

export const RatingSchema = Type.Object(
  {
    ratingScale: Type.Optional(Type.Integer({ description: 'Maximum rating possible.' })),
    score: Type.Optional(Type.Number({ description: 'The rating score. (e.g. 8.5)' })),
    type: Type.Optional(
      Type.Union([Type.Literal('TYPE_UNSPECIFIED'), Type.Literal('OVERALL')], {
        description: 'The type of the rating.',
      }),
    ),
  },
  { ref: 'Rating', description: 'A rating within a vacation rentals Listing. NEXT ID: 4' },
)

export type Rating = Static<typeof RatingSchema>

export const ReviewSchema = Type.Object(
  {
    author: Type.Optional(Type.String({ description: 'The author of the review.' })),
    body: Type.Optional(Type.String({ description: 'The body of the review.' })),
    languageCode: Type.Optional(
      Type.String({ description: 'Language of the review, such as "en", "de", etc.' }),
    ),
    link: Type.Optional(Type.String({ description: 'The url of the review.' })),
    rating: Type.Optional(
      Type.Array(RatingSchema, {
        description:
          'Any ratings associated with this review. This is repeated because reviews can include ratings on different aspects of a listing, e.g. location, cleanliness, etc.',
      }),
    ),
    reviewTime: Type.Optional(
      Type.String({ description: 'Unix timestamp (in seconds) of the review, in UTC+0.' }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the review, for example: Great three bedrooms.' }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('UNKNOWN'), Type.Literal('EDITORIAL'), Type.Literal('USER')], {
        description: 'The type of the review.',
      }),
    ),
    visitTime: Type.Optional(
      Type.String({ description: 'Unix timestamp (in seconds) of when the stay was, in UTC+0.' }),
    ),
  },
  { ref: 'Review', description: 'A single review in a VR Listing. NEXT ID: 10' },
)

export type Review = Static<typeof ReviewSchema>

export const ParsedListingSchema = Type.Object(
  {
    brand: Type.Optional(
      Type.String({
        description: 'If not empty, it indicates that this listing belongs to a brand of the feed.',
      }),
    ),
    category: Type.Optional(
      Type.Array(LocalizedTextSchema, {
        description: 'The partner provided category (accommodation type) of the property.',
      }),
    ),
    dataIssueDetail: Type.Optional(
      Type.Array(DataIssueDetailSchema, { description: 'Data issues about this listing' }),
    ),
    description: Type.Optional(
      Type.Array(LocalizedTextSchema, { description: 'Description of the property.' }),
    ),
    image: Type.Optional(
      Type.Array(ImageSchema, { description: 'Images associated with this listing, localized.' }),
    ),
    imprecisionRadiusMeters: Type.Optional(
      Type.Integer({
        description:
          'Represents the accuracy of the location. The listing can be anywhere within the defined circular area.',
      }),
    ),
    isServed: Type.Optional(
      Type.Boolean({
        description: 'Whether the listing can be served based on non image data alone.',
      }),
    ),
    listingName: Type.Optional(
      Type.Array(LocalizedTextSchema, { description: 'List of localized names.' }),
    ),
    location: Type.Optional(LatLngSchema),
    partnerListId: Type.Optional(
      Type.String({ description: 'The list id on partner lec feed, provided by partner.' }),
    ),
    regionCode: Type.Optional(
      Type.String({ description: 'The country code where the listing is located.' }),
    ),
    review: Type.Optional(
      Type.Array(ReviewSchema, {
        description:
          'Reviews associated with this listing. Each review proto has a single language attached to it.',
      }),
    ),
    unitAttributes: Type.Optional(
      Type.Record(Type.String(), Type.String(), { description: 'VR List attribute.' }),
    ),
  },
  { ref: 'ParsedListing', description: 'A parsed listing' },
)

export type ParsedListing = Static<typeof ParsedListingSchema>

export const ParticipationResultSchema = Type.Object(
  {
    key: Type.Optional(KeySchema),
    missedParticipationCount: Type.Optional(
      Type.String({
        description:
          'The total number of opportunities **not** eligible for the Google Ads auction process. Comprised of the following: * Landing page missing * Price missing * Price problem * Price unavailable * Other',
      }),
    ),
    missedParticipationCountDetails: Type.Optional(MissedParticipationCountDetailsSchema),
    opportunityCount: Type.Optional(
      Type.String({
        description:
          'For a specific hotel, the total number of opportunities that were available. Opportunities are the total number of instances when a hotel ad could have been displayed to a user.',
      }),
    ),
    participationCount: Type.Optional(
      Type.String({
        description:
          'The total number of opportunities for which you were eligible to enter in the Google Ads auction process.',
      }),
    ),
    participationPercent: Type.Optional(
      Type.Number({
        description:
          'The percentage rate of participation where the number of successfully participated opportunities is divided by the total number of opportunities. For example, if a property was eligible to enter the Google Ads auction 90 times out of 100 opportunities, the participation rate is 90%.',
      }),
    ),
    partnerHotelDisplayName: Type.Optional(
      Type.String({
        description:
          "Partner's hotel display name. This field is only populated when the result is aggregated by `partnerHotelId`.",
      }),
    ),
  },
  {
    ref: 'ParticipationResult',
    description: 'Represents a result from querying for participation stats for an account.',
  },
)

export type ParticipationResult = Static<typeof ParticipationResultSchema>

export const PriceViewSchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({
        description:
          'Resource name in the format `accounts/{account_id}/priceViews/{partner_hotel_id}`.',
      }),
    ),
    perItineraryPrices: Type.Optional(
      Type.Array(HotelPricePerItinerarySchema, { description: 'Price for each itinerary.' }),
    ),
  },
  {
    ref: 'PriceView',
    description: 'A price view. Covers the Prices functionality in pre-v3.0 API versions.',
  },
)

export type PriceView = Static<typeof PriceViewSchema>

export const PropertyPerformanceResultSchema = Type.Object(
  {
    adsClickCount: Type.Optional(
      Type.String({
        description: 'The total number of ad clicks that were recorded for this result.',
      }),
    ),
    adsClickthroughRate: Type.Optional(
      Type.Number({ description: 'Equal to `ads_click_count` divided by `ads_impression_count`.' }),
    ),
    adsImpressionCount: Type.Optional(
      Type.String({
        description: 'The total number of ad impressions that were recorded for this result.',
      }),
    ),
    advanceBookingWindow: Type.Optional(
      Type.Union(
        [
          Type.Literal('ADVANCE_BOOKING_WINDOW_UNSPECIFIED'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_SAME_DAY'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_NEXT_DAY'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_DAYS_2_TO_7'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_DAYS_8_TO_14'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_DAYS_15_TO_30'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_DAYS_31_TO_60'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_DAYS_61_TO_90'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_DAYS_91_TO_120'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_DAYS_121_TO_150'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_DAYS_151_TO_180'),
          Type.Literal('ADVANCE_BOOKING_WINDOW_DAYS_OVER_180'),
        ],
        {
          description:
            "Difference in days between query date and check-in date in property's local timezone. Only present if `advanceBookingWindow` is specified in `aggregateBy` in the request.",
        },
      ),
    ),
    brand: Type.Optional(
      Type.String({
        description:
          'Partner-specified brand for the property. Only present if `brand` is specified in `aggregateBy` in the request.',
      }),
    ),
    clickCount: Type.Optional(
      Type.String({
        description:
          'The total number of free booking link clicks that were recorded for this result.',
      }),
    ),
    clickthroughRate: Type.Optional(
      Type.Number({ description: 'Equal to `click_count` divided by `impression_count`.' }),
    ),
    date: Type.Optional(DateSchema),
    deviceType: Type.Optional(
      Type.Union(
        [
          Type.Literal('DEVICE_UNSPECIFIED'),
          Type.Literal('DEVICE_UNKNOWN'),
          Type.Literal('DESKTOP'),
          Type.Literal('MOBILE'),
          Type.Literal('TABLET'),
        ],
        {
          description:
            'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
        },
      ),
    ),
    highIntentUsers: Type.Optional(
      Type.Boolean({
        description:
          'Whether the user’s query indicated a strong interest in booking. Only present if `highIntentUsers` is specified in `aggregateBy` in the request.',
      }),
    ),
    impressionCount: Type.Optional(
      Type.String({
        description:
          'The total number of free booking link impressions that were recorded for this result. This value is rounded to preserve user privacy.',
      }),
    ),
    lengthOfStay: Type.Optional(
      Type.Union(
        [
          Type.Literal('LENGTH_OF_STAY_UNSPECIFIED'),
          Type.Literal('LENGTH_OF_STAY_NIGHTS_1'),
          Type.Literal('LENGTH_OF_STAY_NIGHTS_2'),
          Type.Literal('LENGTH_OF_STAY_NIGHTS_3'),
          Type.Literal('LENGTH_OF_STAY_NIGHTS_4_TO_7'),
          Type.Literal('LENGTH_OF_STAY_NIGHTS_8_TO_14'),
          Type.Literal('LENGTH_OF_STAY_NIGHTS_15_TO_21'),
          Type.Literal('LENGTH_OF_STAY_NIGHTS_22_TO_30'),
          Type.Literal('LENGTH_OF_STAY_NIGHTS_OVER_30'),
        ],
        {
          description:
            'Number of nights between check-in and check-out dates specified by user. Only present if `lengthOfStay` is specified in `aggregateBy` in the request.',
        },
      ),
    ),
    occupancy: Type.Optional(
      Type.Union(
        [
          Type.Literal('OCCUPANCY_UNSPECIFIED'),
          Type.Literal('OCCUPANCY_1'),
          Type.Literal('OCCUPANCY_2'),
          Type.Literal('OCCUPANCY_3'),
          Type.Literal('OCCUPANCY_4'),
          Type.Literal('OCCUPANCY_OVER_4'),
        ],
        {
          description:
            'Requested number of people staying at the property. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.',
        },
      ),
    ),
    partnerPropertyDisplayName: Type.Optional(
      Type.String({
        description:
          "Partner's property name. Only present if `partnerPropertyDisplayName` is specified in `aggregateBy` in the request.",
      }),
    ),
    partnerPropertyId: Type.Optional(
      Type.String({
        description:
          "Partner's property ID. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.",
      }),
    ),
    propertyRegionCode: Type.Optional(
      Type.String({
        description:
          'ISO 3116 region code of the country/region of the property. Only present if `propertyRegionCode` is specified in `aggregateBy` in the request',
      }),
    ),
    userRegionCode: Type.Optional(
      Type.String({
        description:
          'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
      }),
    ),
  },
  {
    ref: 'PropertyPerformanceResult',
    description:
      'Represents a result from querying for the property performance report for an account.',
  },
)

export type PropertyPerformanceResult = Static<typeof PropertyPerformanceResultSchema>

export const QueryFreeBookingLinksReportResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    results: Type.Optional(
      Type.Array(FreeBookingLinksResultSchema, {
        description: 'The list of results that match the query.',
      }),
    ),
  },
  {
    ref: 'QueryFreeBookingLinksReportResponse',
    description:
      '**DEPRECATED:** Use `QueryPropertyPerformanceReportResponse` with `PropertyPerformanceReportService` instead. Response message for FreeBookingLinksReportService.QueryFreeBookingLinksReport.',
  },
)

export type QueryFreeBookingLinksReportResponse = Static<
  typeof QueryFreeBookingLinksReportResponseSchema
>

export const QueryParticipationReportResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({ description: 'Pagination token used to retrieve the next page of results.' }),
    ),
    results: Type.Optional(
      Type.Array(ParticipationResultSchema, {
        description: 'The list of results that matches the query.',
      }),
    ),
  },
  {
    ref: 'QueryParticipationReportResponse',
    description: 'Response message for ParticipationReportService.QueryParticipationReport.',
  },
)

export type QueryParticipationReportResponse = Static<typeof QueryParticipationReportResponseSchema>

export const QueryPropertyPerformanceReportResponseSchema = Type.Object(
  {
    nextPageToken: Type.Optional(
      Type.String({
        description:
          'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    results: Type.Optional(
      Type.Array(PropertyPerformanceResultSchema, {
        description: 'The list of results that match the query.',
      }),
    ),
  },
  {
    ref: 'QueryPropertyPerformanceReportResponse',
    description:
      'Response message for PropertyPerformanceReportService.QueryPropertyPerformanceReport.',
  },
)

export type QueryPropertyPerformanceReportResponse = Static<
  typeof QueryPropertyPerformanceReportResponseSchema
>

export const SetLiveOnGoogleRequestSchema = Type.Object(
  {
    liveOnGoogle: Type.Optional(
      Type.Boolean({
        description:
          'Required. Whether the property will show on Google. When true, Google will show the properties if their integration is complete and the property is available. When false, Google will never show the properties.',
      }),
    ),
    partnerHotelIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Required. Identifies the properties to update with the liveOnGoogle setting.',
      }),
    ),
  },
  {
    ref: 'SetLiveOnGoogleRequest',
    description: 'Request message for HotelService.SetLiveOnGoogle.',
  },
)

export type SetLiveOnGoogleRequest = Static<typeof SetLiveOnGoogleRequestSchema>

export const SetLiveOnGoogleResponseSchema = Type.Object(
  {
    failedHotelIds: Type.Optional(
      Type.Array(Type.String(), {
        description: 'Identifies properties that Google could not update.',
      }),
    ),
    updatedHotelIds: Type.Optional(
      Type.Array(Type.String(), { description: 'Identifies the updated properties.' }),
    ),
  },
  {
    ref: 'SetLiveOnGoogleResponse',
    description: 'Response message for HotelService.SetLiveOnGoogle.',
  },
)

export type SetLiveOnGoogleResponse = Static<typeof SetLiveOnGoogleResponseSchema>

export const SummarizeHotelViewsResponseSchema = Type.Object(
  {
    lastFeedSubmissionTime: Type.Optional(
      Type.String({ description: 'Timestamp of the last hotel feed submission.' }),
    ),
    lastManifestUpdateTime: Type.Optional(
      Type.String({ description: 'Timestamp of the last hotel manifest update.' }),
    ),
    liveOnGooglePropertyCount: Type.Optional(
      Type.String({ description: 'The number of properties that are Live on Google.' }),
    ),
    matchedPropertyCount: Type.Optional(
      Type.String({ description: "The number of properties that match Google's manifest." }),
    ),
    overclusteredPropertyCount: Type.Optional(
      Type.String({ description: 'The number of hotels that are considered overclustered.' }),
    ),
    overclusteredPropertyWithErrorsCount: Type.Optional(
      Type.String({
        description: 'The number of overclustered properties that have data-related errors.',
      }),
    ),
    unmatchedPropertyCount: Type.Optional(
      Type.String({ description: 'The number of properties that are considered unmatched.' }),
    ),
    unmatchedPropertyWithErrorsCount: Type.Optional(
      Type.String({
        description: 'The number of unmatched properties that have data-related errors.',
      }),
    ),
  },
  {
    ref: 'SummarizeHotelViewsResponse',
    description: 'Response message for HotelViewService.SummarizeHotelViews.',
  },
)

export type SummarizeHotelViewsResponse = Static<typeof SummarizeHotelViewsResponseSchema>

export const SummarizePriceAccuracyResponseSchema = Type.Object(
  {
    currentBookOnGoogleScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICE_ACCURACY_STATE_UNSPECIFIED'),
          Type.Literal('PRICE_ACCURACY_STATE_UNKNOWN'),
          Type.Literal('EXCELLENT'),
          Type.Literal('GOOD'),
          Type.Literal('POOR'),
          Type.Literal('AT_RISK'),
          Type.Literal('FAILED'),
        ],
        { description: 'The current Book on Google price accuracy score.' },
      ),
    ),
    currentOverallScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICE_ACCURACY_STATE_UNSPECIFIED'),
          Type.Literal('PRICE_ACCURACY_STATE_UNKNOWN'),
          Type.Literal('EXCELLENT'),
          Type.Literal('GOOD'),
          Type.Literal('POOR'),
          Type.Literal('AT_RISK'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            'The current price accuracy score combining both website and Book on Google scores.',
        },
      ),
    ),
    currentScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICE_ACCURACY_STATE_UNSPECIFIED'),
          Type.Literal('PRICE_ACCURACY_STATE_UNKNOWN'),
          Type.Literal('EXCELLENT'),
          Type.Literal('GOOD'),
          Type.Literal('POOR'),
          Type.Literal('AT_RISK'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            "The current price accuracy score. Contains the same value as `current_website_score`. For clarity, use either `current_website_score` or 'current_overall_score` depending upon which is needed.",
        },
      ),
    ),
    currentWebsiteScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICE_ACCURACY_STATE_UNSPECIFIED'),
          Type.Literal('PRICE_ACCURACY_STATE_UNKNOWN'),
          Type.Literal('EXCELLENT'),
          Type.Literal('GOOD'),
          Type.Literal('POOR'),
          Type.Literal('AT_RISK'),
          Type.Literal('FAILED'),
        ],
        { description: 'The current website price accuracy score.' },
      ),
    ),
    predictedBookOnGoogleScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICE_ACCURACY_STATE_UNSPECIFIED'),
          Type.Literal('PRICE_ACCURACY_STATE_UNKNOWN'),
          Type.Literal('EXCELLENT'),
          Type.Literal('GOOD'),
          Type.Literal('POOR'),
          Type.Literal('AT_RISK'),
          Type.Literal('FAILED'),
        ],
        { description: 'The predicted Book on Google price accuracy score.' },
      ),
    ),
    predictedOverallScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICE_ACCURACY_STATE_UNSPECIFIED'),
          Type.Literal('PRICE_ACCURACY_STATE_UNKNOWN'),
          Type.Literal('EXCELLENT'),
          Type.Literal('GOOD'),
          Type.Literal('POOR'),
          Type.Literal('AT_RISK'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            'The predicted price accuracy score combining both website and Book on Google scores.',
        },
      ),
    ),
    predictedScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICE_ACCURACY_STATE_UNSPECIFIED'),
          Type.Literal('PRICE_ACCURACY_STATE_UNKNOWN'),
          Type.Literal('EXCELLENT'),
          Type.Literal('GOOD'),
          Type.Literal('POOR'),
          Type.Literal('AT_RISK'),
          Type.Literal('FAILED'),
        ],
        {
          description:
            "The predicted price accuracy score. Contains the same value as `predicted_website_score`. For clarity, use either `predicted_website_score` or 'predicted_overall_score` depending upon which is needed.",
        },
      ),
    ),
    predictedWebsiteScore: Type.Optional(
      Type.Union(
        [
          Type.Literal('PRICE_ACCURACY_STATE_UNSPECIFIED'),
          Type.Literal('PRICE_ACCURACY_STATE_UNKNOWN'),
          Type.Literal('EXCELLENT'),
          Type.Literal('GOOD'),
          Type.Literal('POOR'),
          Type.Literal('AT_RISK'),
          Type.Literal('FAILED'),
        ],
        { description: 'The predicted website price accuracy score.' },
      ),
    ),
    updateTime: Type.Optional(
      Type.String({ description: 'The update timestamp for the current score.' }),
    ),
  },
  {
    ref: 'SummarizePriceAccuracyResponse',
    description: 'Response message for PriceAccuracyViewService.SummarizePriceAccuracy.',
  },
)

export type SummarizePriceAccuracyResponse = Static<typeof SummarizePriceAccuracyResponseSchema>

export const ValidateReconciliationReportResponseSchema = Type.Object(
  {
    issues: Type.Optional(
      Type.Array(ReconciliationReportValidationIssueSchema, {
        description: 'Issues that were encountered when validating the file.',
      }),
    ),
    successfulRecordCount: Type.Optional(
      Type.Integer({
        description: 'The number of commission records that were successfully validated.',
      }),
    ),
  },
  {
    ref: 'ValidateReconciliationReportResponse',
    description: 'Response message for ReconciliationReportService.ValidateReconciliationReport.',
  },
)

export type ValidateReconciliationReportResponse = Static<
  typeof ValidateReconciliationReportResponseSchema
>

export const VerifyListingsRequestSchema = Type.Object(
  {
    xmlListing: Type.Optional(
      Type.String({
        description:
          'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
      }),
    ),
  },
  {
    ref: 'VerifyListingsRequest',
    description: 'Request message for VRPartnerListingVerificationService.VerifyPartnerListings.',
  },
)

export type VerifyListingsRequest = Static<typeof VerifyListingsRequestSchema>

export const VerifyListingsResponseSchema = Type.Object(
  { parsedListing: Type.Optional(ParsedListingSchema) },
  {
    ref: 'VerifyListingsResponse',
    description: 'Response message for VRPartnerListingVerificationService.VerifyPartnerListings.',
  },
)

export type VerifyListingsResponse = Static<typeof VerifyListingsResponseSchema>

export const XgafvParamsSchema = resolver(
  toStandardSchemaV1(Type.Union([Type.Literal('1'), Type.Literal('2')])),
)
export const AccessTokenParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AltParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Union([Type.Literal('json'), Type.Literal('media'), Type.Literal('proto')]),
  ),
)
export const CallbackParamsSchema = resolver(toStandardSchemaV1(Type.String()))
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
export const UploadTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const UploadProtocolParamsSchema = resolver(toStandardSchemaV1(Type.String()))
