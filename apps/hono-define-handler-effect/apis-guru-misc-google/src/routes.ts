import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const HotelListSchema = Schema.Struct({
  partnerHotelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Hotel IDs.' }),
  ),
}).annotate({
  description:
    'The properties in the Hotel Center account that can be managed with the Google Ads account.',
})

export type HotelList = Schema.Schema.Type<typeof HotelListSchema>

export const AccountLinkTargetSchema = Schema.Struct({
  allHotels: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if all properties under the Hotel Center account are made available to the account link. The default is `false`.',
    }),
  ),
  hotelList: Schema.optionalKey(
    HotelListSchema.annotate({
      description: 'List of properties that is made available to the account link.',
    }),
  ),
}).annotate({
  description:
    'Defines whether all properties or a subset of properties in the Hotel Center account can be managed with the linked Google Ads account. If a subset, the specific properties are specified.',
})

export type AccountLinkTarget = Schema.Schema.Type<typeof AccountLinkTargetSchema>

export const AccountLinkSchema = Schema.Struct({
  accountLinkTarget: Schema.optionalKey(
    AccountLinkTargetSchema.annotate({
      description:
        'Required for CREATE requests. The properties in the Hotel Center account that can be managed using the linked Google Ads account.',
    }),
  ),
  googleAdsCustomerName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required for CREATE requests. The value representing the Google Ads customer ID in the format `customers/{google_ads_customer_id}`. For example: `customers/0123456789`. Note that the `googleAdsCustomerName` field is not returned in responses to GET requests.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The resource name for the account link in the format `accounts/{account_id}/accountLinks/{account_link_id}`.',
    }),
  ),
  status: Schema.optionalKey(
    Schema.Literals([
      'ACCOUNT_LINK_STATUS_UNSPECIFIED',
      'ACCOUNT_LINK_STATUS_UNKNOWN',
      'REQUESTED_FROM_HOTEL_CENTER',
      'REQUESTED_FROM_GOOGLE_ADS',
      'APPROVED',
    ]).annotate({ description: 'The current status of the account link.' }),
  ),
}).annotate({
  description:
    'An account link. Represents the link between a Google Ads customer and a Hotel Ads (Hotel Center) account. An account link defines the set of hotels under the Hotel Center account that is linked to the Google Ads customer.',
})

export type AccountLink = Schema.Schema.Type<typeof AccountLinkSchema>

export const LocalizedTextSchema = Schema.Struct({
  languageCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
    }),
  ),
  text: Schema.optionalKey(
    Schema.String.annotate({
      description: "Localized string in the language corresponding to `language_code' below.",
    }),
  ),
}).annotate({ description: 'Localized variant of a text in a particular language.' })

export type LocalizedText = Schema.Schema.Type<typeof LocalizedTextSchema>

export const DisplayNameDisapprovalReasonSchema = Schema.Struct({
  disapprovalReason: Schema.optionalKey(
    Schema.Literals([
      'DISAPPROVAL_REASON_UNSPECIFIED',
      'PUNCTUATION',
      'MARKETING_LANGUAGE',
      'LANDING_PAGE_NOT_MATCHED',
    ]).annotate({ description: 'Disapproval reason.' }),
  ),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language of the disapproved display name.' }),
  ),
}).annotate({ description: 'Disapproval reason of the display name in a specific language.' })

export type DisplayNameDisapprovalReason = Schema.Schema.Type<
  typeof DisplayNameDisapprovalReasonSchema
>

export const BrandSchema = Schema.Struct({
  activeDisplayNames: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({
      description:
        "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
      readOnly: true,
    }),
  ),
  activeIcon: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
      readOnly: true,
    }),
  ),
  activeIconUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Output only. URL of the active icon, only present when the icon has been approved.',
      readOnly: true,
    }),
  ),
  displayNameDisapprovalReason: Schema.optionalKey(
    Schema.Array(DisplayNameDisapprovalReasonSchema).annotate({
      description:
        "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
      readOnly: true,
    }),
  ),
  displayNameState: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATE_UNSPECIFIED',
      'REVIEW_STATE_NEW',
      'APPROVED',
      'REJECTED',
    ]).annotate({
      description:
        "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
      readOnly: true,
    }),
  ),
  displayNames: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({
      description:
        "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
    }),
  ),
  icon: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
    }),
  ),
  iconDisapprovalReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
        'NOT_LIKE_SITE',
        'OFFENSIVE',
        'LOW_QUALITY',
        'ANIMATED',
        'BAD_BACKGROUND',
        'TEXT_TOO_SMALL',
      ]),
    ).annotate({
      description:
        "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
      readOnly: true,
    }),
  ),
  iconState: Schema.optionalKey(
    Schema.Literals([
      'REVIEW_STATE_UNSPECIFIED',
      'REVIEW_STATE_NEW',
      'APPROVED',
      'REJECTED',
    ]).annotate({
      description:
        "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
      readOnly: true,
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The resource name for the brand in the format `accounts/{account_id}/brands/{brand_id}`. The `brand_id` corresponds to the partner's brand identifier used for landing page matching and the property-level brand identifier. A default brand is applied to properties that do not have a brand. The `brand_id` of the default brand is `NO_BRAND_ID`. It can be fetched and updated like any configured brand.",
      readOnly: true,
    }),
  ),
  propertyCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Output only. The number of properties with the corresponding brand ID.',
      readOnly: true,
    }),
  ),
  submittedDisplayNames: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({
      description:
        "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
      readOnly: true,
    }),
  ),
  submittedIcon: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
      readOnly: true,
    }),
  ),
}).annotate({
  description:
    'Brand-level icon and display name configuration. Once approved, the icon and display name appear in the search results for properties that the partner has assigned to this brand.',
})

export type Brand = Schema.Schema.Type<typeof BrandSchema>

export const ReconciliationReportValidationIssueSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Text description of the issue, typically including what was seen and why it was invalid.',
    }),
  ),
  fieldName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Name of the invalid field. If no field name is given, this issue applies to the whole line (or file).',
    }),
  ),
  lineNum: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The line number on which the issue was detected. If this field is 0, the issue applies to the whole file.',
    }),
  ),
}).annotate({
  description: 'Represents an issue encountered when validating a reconciliation report.',
})

export type ReconciliationReportValidationIssue = Schema.Schema.Type<
  typeof ReconciliationReportValidationIssueSchema
>

export const ReconciliationReportSchema = Schema.Struct({
  contents: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
    }),
  ),
  fileName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Required. Desired filename of the reconciliation report.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
    }),
  ),
}).annotate({
  description:
    'Reconciliation report (Hotel Ads only). Covers the Reconciliation Reports functionality in pre-v3.0 API versions. Lets you see the status, validate, and upload your Commissions reconciliation reports. This only applies if you are in the Google Hotel Ads Commissions Program (GHACP). For more information about working with reconciliation reports in Hotel Center, refer to [Reconciliation reports](//support.google.com/hotelprices/answer/7019060#sending).',
})

export type ReconciliationReport = Schema.Schema.Type<typeof ReconciliationReportSchema>

export const CreateReconciliationReportResponseSchema = Schema.Struct({
  issues: Schema.optionalKey(
    Schema.Array(ReconciliationReportValidationIssueSchema).annotate({
      description: 'Issues that were encountered when validating the file.',
    }),
  ),
  reconciliationReport: Schema.optionalKey(
    ReconciliationReportSchema.annotate({
      description:
        'Resource name of the new reconciliation report. The format is `accounts/{account_id}`.',
    }),
  ),
  successfulRecordCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of commission records that were successfully saved.',
    }),
  ),
}).annotate({
  description: 'Response message for ReconciliationReportService.CreateReconciliationReport.',
})

export type CreateReconciliationReportResponse = Schema.Schema.Type<
  typeof CreateReconciliationReportResponseSchema
>

export const DataIssueDetailSchema = Schema.Struct({
  dataIssueSeverity: Schema.optionalKey(
    Schema.Literals(['DATA_ISSUE_SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO']).annotate({
      description: 'The severity of the data issue.',
    }),
  ),
  dataIssueType: Schema.optionalKey(
    Schema.Literals([
      'FEED_DATA_ISSUE_UNSPECIFIED',
      'FEED_DATA_ISSUE_UNKNOWN',
      'NO_DATA_ISSUE',
      'DUPLICATE_ADDRESS',
      'MISSING_PHYSICAL_STREET_ADDRESS',
      'MISSING_STREET_NAME',
      'MISSING_STREET_NUMBER',
      'MISSING_ADDRESS',
      'MISSING_COUNTRY',
      'INVALID_POSTAL_CODE',
      'INVALID_POSTAL_CODE_SUFFIX',
      'UNEXPECTED_POSTAL_CODE_SUFFIX',
      'UNEXPECTED_POSTAL_CODE',
      'INVALID_AMENITIES',
      'INVALID_EMAIL_ADDRESS',
      'DUPLICATE_LATLONG',
      'LATLONG_INCONSISTENT_WITH_ADDRESS',
      'MISSING_LATLONG',
      'COULD_NOT_GEOCODE',
      'MISSING_HOTEL_NAME',
      'HOTEL_NAME_EMPTY',
      'INVALID_HOTEL_NAME',
      'HOTEL_NAME_TOO_LONG',
      'PARSE_ERROR_IN_XML',
      'UNEXPECTED_ATTRIBUTE_IN_XML',
      'DUPLICATE_PHONE_NUMBER',
      'MISSING_PHONE_NUMBER',
      'MISSING_VOICE_PHONE_NUMBER',
      'INVALID_PHONE_NUMBER_FORMAT',
      'INVALID_PHONE_NUMBER',
      'INVALID_PHONE_NUMBER_COUNTRY_CODE',
      'PHONE_NUMBER_TOO_LONG',
      'PHONE_NUMBER_TOO_SHORT',
      'INVALID_WEBSITE_URL',
      'ADWORDS_ATTRIBUTE_TOO_LONG',
      'BRAND_NOT_ALLOWED',
      'FLAGGED_DUE_TO_SUSPICIOUS_METADATA',
      'NOT_ENOUGH_IMAGES_PROVIDED',
      'IMAGE_PROCESSING_IN_PROGRESS',
      'CANNOT_FETCH_IMAGES',
      'INCOMPATIBLE_IMAGE_SIZE_OR_LOW_QUALITY',
      'MISSING_LANG_IN_RAW_LISTING',
      'IS_HOTEL',
      'MISSING_REQ_ATTR',
      'MISSING_NAME',
      'MISSING_LANG_IN_NAME',
      'VR_NAME_TOO_LONG',
      'TEST_PROPERTY',
      'NON_VR_ACCOMMODATION_TYPE_BASED_ON_LISTING_NAME',
      'BRAND_NAME_TOO_LONG',
      'MISSING_BRAND_NAME',
      'INVALID_REVIEW_RATING',
      'INVALID_CHECKIN_FORMAT',
      'INVALID_CHECKOUT_FORMAT',
    ]).annotate({ description: 'The type of the data issue.' }),
  ),
  isSelfResolving: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether or not the issue is self-resolving. If true, the issue is expected to resolve itself. If false or not set, action is needed to resolve the issue. Refer to documentation on the data issue’s type for further information.',
    }),
  ),
}).annotate({ description: 'Details on a data issue in the listing.' })

export type DataIssueDetail = Schema.Schema.Type<typeof DataIssueDetailSchema>

export const DateSchema = Schema.Struct({
  day: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
    }),
  ),
  month: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
    }),
  ),
  year: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
    }),
  ),
}).annotate({
  description:
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
})

export type Date = Schema.Schema.Type<typeof DateSchema>

export const EmptySchema = Schema.Struct({}).annotate({
  description:
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
})

export type Empty = Schema.Schema.Type<typeof EmptySchema>

export const FreeBookingLinksResultSchema = Schema.Struct({
  clickCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total number of clicks that were recorded for this result.',
    }),
  ),
  date: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'A date within the requested date range. Only present if `date` is specified in `aggregateBy` in the request.',
    }),
  ),
  deviceType: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_UNSPECIFIED',
      'DEVICE_UNKNOWN',
      'DESKTOP',
      'MOBILE',
      'TABLET',
    ]).annotate({
      description:
        'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
    }),
  ),
  partnerHotelDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Partner's hotel name. Only present if `partnerHotelDisplayName` is specified in `aggregateBy` in the request.",
    }),
  ),
  partnerHotelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Partner's hotel ID. Only present if `partnerHotelId` is specified in `aggregateBy` in the request.",
    }),
  ),
  userRegionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
    }),
  ),
}).annotate({
  description:
    '**DEPRECATED:** Use `PropertyPerformanceResult` with `PropertyPerformanceReportService` instead. Represents a result from querying for free booking link stats for an account.',
})

export type FreeBookingLinksResult = Schema.Schema.Type<typeof FreeBookingLinksResultSchema>

export const HotelPricePerItinerarySchema = Schema.Struct({
  checkinDate: Schema.optionalKey(DateSchema.annotate({ description: 'Check-in date.' })),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Currency for `price`, `taxes`, and `fees`.' }),
  ),
  fees: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Fees for this itinerary.' }),
  ),
  lengthOfStayDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'Number of nights for the itinerary.',
    }),
  ),
  price: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Hotel price for this itinerary.' }),
  ),
  taxes: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Taxes for this itinerary.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Update timestamp for this hotel price.' }),
  ),
}).annotate({ description: 'Hotel price for a given itinerary.' })

export type HotelPricePerItinerary = Schema.Schema.Type<typeof HotelPricePerItinerarySchema>

export const HotelViewSchema = Schema.Struct({
  dataIssueDetail: Schema.optionalKey(
    Schema.Array(DataIssueDetailSchema).annotate({
      description:
        'The type and severity of each data quality issue in the feed. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
    }),
  ),
  dataIssues: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'FEED_DATA_ISSUE_UNSPECIFIED',
        'FEED_DATA_ISSUE_UNKNOWN',
        'NO_DATA_ISSUE',
        'DUPLICATE_ADDRESS',
        'MISSING_PHYSICAL_STREET_ADDRESS',
        'MISSING_STREET_NAME',
        'MISSING_STREET_NUMBER',
        'MISSING_ADDRESS',
        'MISSING_COUNTRY',
        'INVALID_POSTAL_CODE',
        'INVALID_POSTAL_CODE_SUFFIX',
        'UNEXPECTED_POSTAL_CODE_SUFFIX',
        'UNEXPECTED_POSTAL_CODE',
        'INVALID_AMENITIES',
        'INVALID_EMAIL_ADDRESS',
        'DUPLICATE_LATLONG',
        'LATLONG_INCONSISTENT_WITH_ADDRESS',
        'MISSING_LATLONG',
        'COULD_NOT_GEOCODE',
        'MISSING_HOTEL_NAME',
        'HOTEL_NAME_EMPTY',
        'INVALID_HOTEL_NAME',
        'HOTEL_NAME_TOO_LONG',
        'PARSE_ERROR_IN_XML',
        'UNEXPECTED_ATTRIBUTE_IN_XML',
        'DUPLICATE_PHONE_NUMBER',
        'MISSING_PHONE_NUMBER',
        'MISSING_VOICE_PHONE_NUMBER',
        'INVALID_PHONE_NUMBER_FORMAT',
        'INVALID_PHONE_NUMBER',
        'INVALID_PHONE_NUMBER_COUNTRY_CODE',
        'PHONE_NUMBER_TOO_LONG',
        'PHONE_NUMBER_TOO_SHORT',
        'INVALID_WEBSITE_URL',
        'ADWORDS_ATTRIBUTE_TOO_LONG',
        'BRAND_NOT_ALLOWED',
        'FLAGGED_DUE_TO_SUSPICIOUS_METADATA',
        'NOT_ENOUGH_IMAGES_PROVIDED',
        'IMAGE_PROCESSING_IN_PROGRESS',
        'CANNOT_FETCH_IMAGES',
        'INCOMPATIBLE_IMAGE_SIZE_OR_LOW_QUALITY',
        'MISSING_LANG_IN_RAW_LISTING',
        'IS_HOTEL',
        'MISSING_REQ_ATTR',
        'MISSING_NAME',
        'MISSING_LANG_IN_NAME',
        'VR_NAME_TOO_LONG',
        'TEST_PROPERTY',
        'NON_VR_ACCOMMODATION_TYPE_BASED_ON_LISTING_NAME',
        'BRAND_NAME_TOO_LONG',
        'MISSING_BRAND_NAME',
        'INVALID_REVIEW_RATING',
        'INVALID_CHECKIN_FORMAT',
        'INVALID_CHECKOUT_FORMAT',
      ]),
    ).annotate({
      description:
        'DEPRECATED. Indicates that the hotel has data quality issues. The value of this field indicates the type of error. This has been replaced with the data_issue_detail field. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
    }),
  ),
  googleClusterId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The Google Maps identifier for the hotel.' }),
  ),
  googleHotelDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: "Google's hotel name." }),
  ),
  googleHotelId: Schema.optionalKey(
    Schema.String.annotate({ description: "Google's canonical ID for the hotel." }),
  ),
  liveOnGoogle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Optional. Whether the hotel appears in Google's hotel booking links. Declaration & behavior to get detection of presence/absence in JSON conversion.",
    }),
  ),
  matchStatus: Schema.optionalKey(
    Schema.Literals([
      'MATCH_STATUS_UNSPECIFIED',
      'MATCH_STATUS_UNKNOWN',
      'NOT_MATCHED',
      'MATCHED',
      'MAP_OVERLAP',
    ]).annotate({ description: 'Current matching status of the hotel.' }),
  ),
  overclusteredPartnerHotelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'Other hotels with which the hotel is overclustered. If your feed contains overclustered hotels, update the feed and resubmit it. To do this, you can use the manual match tool.',
    }),
  ),
  partnerHotelDisplayName: Schema.optionalKey(
    Schema.String.annotate({ description: "Partner's hotel name." }),
  ),
  partnerHotelId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique ID of the hotel that the partner provides in their Hotel List Feed.',
    }),
  ),
  primaryOverclusteredPartnerHotelId: Schema.optionalKey(
    Schema.String.annotate({ description: 'The primary hotel in the overclustered set.' }),
  ),
  propertyDetails: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Optional. A URL to the property on Google. Only available for properties that are listed.',
    }),
  ),
}).annotate({ description: 'A hotel view.' })

export type HotelView = Schema.Schema.Type<typeof HotelViewSchema>

export const IconSchema = Schema.Struct({
  disapprovalReasons: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
        'NOT_LIKE_SITE',
        'OFFENSIVE',
        'LOW_QUALITY',
        'ANIMATED',
        'BAD_BACKGROUND',
        'TEXT_TOO_SMALL',
      ]),
    ).annotate({
      description:
        "Output only. The icon's disapproval reason(s). Only applies to icons with `REJECTED` state.",
      readOnly: true,
    }),
  ),
  iconUri: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Output only. The approved icon's Google-hosted URI. Only applies to icons with `APPROVED` state.",
      readOnly: true,
    }),
  ),
  imageData: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Input only. The icon contents, which must be in PNG format, or convertible to PNG.',
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Required. Output only. The resource name for the icon in the format `accounts/{account_id}/icons/{icon_id}`. Google generates the `icon_id` during the `create` operation. Use the `icon_id` to associate the icon with a brand using the [accounts.brands](/hotels/hotel-prices/api-reference/rest/v3/accounts.brands#resource:-brand) API.',
      readOnly: true,
    }),
  ),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional. Value for tracking the icon. It could be the primary key to your icon in your system, or the icon's filename. Google does not use this value.",
    }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['STATE_UNSPECIFIED', 'NEW', 'APPROVED', 'REJECTED']).annotate({
      description: "Output only. The icon's current state.",
      readOnly: true,
    }),
  ),
}).annotate({ description: "Information about a partner's icon." })

export type Icon = Schema.Schema.Type<typeof IconSchema>

export const ImageSchema = Schema.Struct({
  galleryUri: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({
      description: 'URL that is deeplink to the image in a gallery (or a webpage).',
    }),
  ),
  title: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({ description: 'Title of the image.' }),
  ),
  uri: Schema.optionalKey(
    Schema.String.annotate({
      description: 'URL that points to the binary image content directly.',
    }),
  ),
}).annotate({
  description:
    'A single image in a VR Listing. Title and gallery URL are stored per locale. NEXT ID: 4',
})

export type Image = Schema.Schema.Type<typeof ImageSchema>

export const KeySchema = Schema.Struct({
  advanceBookingWindow: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of days in advance the user wants to book the itinerary. If `advanceBookingWindow` is not a value of the `aggregateBy` parameter in the request call, then the `advanceBookingWindow` field is not returned in the `Key`.',
    }),
  ),
  checkinDate: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The check-in date of the itinerary. If `checkinDate` is not a value of the `aggregateBy` parameter in the request call, then the `checkinDate` field is not returned in the `Key`.',
    }),
  ),
  date: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'The date for which you are requesting metrics. If `date` is not a value of the `aggregateBy` parameter in the request call, then the `date` field is not returned in the `Key`.',
    }),
  ),
  deviceType: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_UNSPECIFIED',
      'DEVICE_UNKNOWN',
      'DESKTOP',
      'MOBILE',
      'TABLET',
    ]).annotate({
      description:
        'The user’s device type. If `deviceType` is not a value of the `aggregateBy` parameter in the request call, then the `deviceType` field is not returned in the `Key`.',
    }),
  ),
  hotelRegionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'CLDR region code of the country/region of the hotel. If `hotelRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `hotelRegionCode` field is not returned in the `Key`.',
    }),
  ),
  lengthOfStayDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The number of nights for the itinerary. If `lengthOfStayDays` is not a value of the `aggregateBy` parameter in the request call, then the `lengthOfStayDays` field is not returned in the `Key`.',
    }),
  ),
  occupancy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'The total occupancy of the itinerary. If `occupancy` is not a value of the `aggregateBy` parameter in the request call, then the `occupancy` field is not returned in the `Key`.',
    }),
  ),
  partnerHotelId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Partner's hotel ID. If `partnerHotelId` is not a value of the `aggregateBy` parameter in the request call, then the `partnerHotelId` field is not returned in the `Key`.",
    }),
  ),
  userRegionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 3116 region code of the country/region of the user. If `userRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `userRegionCode` field is not returned in the `Key`.',
    }),
  ),
}).annotate({ description: 'Key of a result.' })

export type Key = Schema.Schema.Type<typeof KeySchema>

export const LatLngSchema = Schema.Struct({
  latitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
    }),
  ),
  longitude: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
    }),
  ),
}).annotate({
  description:
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
})

export type LatLng = Schema.Schema.Type<typeof LatLngSchema>

export const ListAccountLinksResponseSchema = Schema.Struct({
  accountLinks: Schema.optionalKey(
    Schema.Array(AccountLinkSchema).annotate({
      description:
        'A list of all account links associated with the Hotel Center account being queried.',
    }),
  ),
}).annotate({ description: 'Response message for AccountLinkService.ListAccountLinks.' })

export type ListAccountLinksResponse = Schema.Schema.Type<typeof ListAccountLinksResponseSchema>

export const ListBrandsResponseSchema = Schema.Struct({
  brands: Schema.optionalKey(
    Schema.Array(BrandSchema).annotate({
      description: 'A list of all brands associated with the Hotel Center account being queried.',
    }),
  ),
}).annotate({ description: 'Response message for BrandService.ListBrands.' })

export type ListBrandsResponse = Schema.Schema.Type<typeof ListBrandsResponseSchema>

export const ListHotelViewsResponseSchema = Schema.Struct({
  hotelViews: Schema.optionalKey(
    Schema.Array(HotelViewSchema).annotate({
      description: 'The list of rows that match the query.',
    }),
  ),
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token used to retrieve the next page of results.',
    }),
  ),
}).annotate({ description: 'Response message for HotelViewService.ListHotelViews.' })

export type ListHotelViewsResponse = Schema.Schema.Type<typeof ListHotelViewsResponseSchema>

export const ListIconsResponseSchema = Schema.Struct({
  icons: Schema.optionalKey(
    Schema.Array(IconSchema).annotate({
      description: 'A list of all icons associated with the queried partner account.',
    }),
  ),
}).annotate({ description: 'Response message for IconService.ListIcons.' })

export type ListIconsResponse = Schema.Schema.Type<typeof ListIconsResponseSchema>

export const PriceRecordSchema = Schema.Struct({
  basePrice: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Base price.' }),
  ),
  currencyCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'ISO 4217 currency code.' }),
  ),
  taxesAndFees: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'Taxes and fees.' }),
  ),
  time: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of this price record.' }),
  ),
}).annotate({ description: 'A price record.' })

export type PriceRecord = Schema.Schema.Type<typeof PriceRecordSchema>

export const PriceAccuracyRowSchema = Schema.Struct({
  adultOccupancy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of adults in the occupancy details of the validation query.',
    }),
  ),
  affectsScore: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'True if this row affects the placement of a price. This field has been renamed to “Affects placement” in Hotel Center.',
    }),
  ),
  cachedPriceRecord: Schema.optionalKey(
    PriceRecordSchema.annotate({ description: 'Price as advertised.' }),
  ),
  checkinDate: Schema.optionalKey(DateSchema.annotate({ description: 'Check-in date.' })),
  childOccupancy: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of children in the occupancy details of the validation query.',
    }),
  ),
  correctionTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Time at which an incorrect price is updated to a correct price.',
    }),
  ),
  deviceType: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_UNSPECIFIED',
      'DEVICE_UNKNOWN',
      'DESKTOP',
      'MOBILE',
      'TABLET',
    ]).annotate({ description: "The user's device type." }),
  ),
  fetchedPriceRecord: Schema.optionalKey(
    PriceRecordSchema.annotate({ description: 'Price as read from the partner website.' }),
  ),
  finalDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain of the final page from which prices are read.',
    }),
  ),
  hotel: Schema.optionalKey(Schema.String.annotate({ description: 'Partner-defined hotel ID.' })),
  hotelCountryCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country of the hotel (based on address).' }),
  ),
  lengthOfStayDays: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Length of stay.' }),
  ),
  mismatchReason: Schema.optionalKey(
    Schema.Literals([
      'MISMATCH_REASON_UNSPECIFIED',
      'MISMATCH_REASON_UNKNOWN',
      'TAX_MISMATCH',
      'ROOM_UNAVAILABLE',
      'SITE_ERROR',
      'PRICE_FEED_DELAYED',
      'DISCOUNT_MISSING',
      'INCORRECT_DISCOUNT_VALUE',
      'WRONG_ITINERARY',
    ]).annotate({ description: "The reason why the fetched price didn't match the cached price." }),
  ),
  rateRuleId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The rate rule of the advertised price for non-public rates.',
    }),
  ),
  signalSource: Schema.optionalKey(
    Schema.Literals([
      'SIGNAL_SOURCE_UNSPECIFIED',
      'SIGNAL_SOURCE_UNKNOWN',
      'FETCHED',
      'PIXEL',
    ]).annotate({ description: 'Source of the price accuracy signal.' }),
  ),
  url: Schema.optionalKey(
    Schema.String.annotate({ description: 'Initial URL visited on the partner website.' }),
  ),
  userRegionCode: Schema.optionalKey(Schema.String.annotate({ description: "The user's region." })),
}).annotate({ description: 'A price accuracy row.' })

export type PriceAccuracyRow = Schema.Schema.Type<typeof PriceAccuracyRowSchema>

export const PriceAccuracyViewSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name should be in the format `accounts/{account_id}/priceAccuracyViews/{report_date}`.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(PriceAccuracyRowSchema).annotate({
      description: 'The list of rows that match the query.',
    }),
  ),
}).annotate({
  description:
    'A price accuracy view. Covers the price accuracy reports functionality in pre-v3.0 API versions. For more information, refer to [Price Accuracy report](https://support.google.com/hotelprices/answer/6318506).',
})

export type PriceAccuracyView = Schema.Schema.Type<typeof PriceAccuracyViewSchema>

export const ListPriceAccuracyViewsResponseSchema = Schema.Struct({
  priceAccuracyViews: Schema.optionalKey(
    Schema.Array(PriceAccuracyViewSchema).annotate({
      description: 'The list of rows that match the query.',
    }),
  ),
}).annotate({
  description: 'Response message for PriceAccuracyViewService.ListPriceAccuracyViews.',
})

export type ListPriceAccuracyViewsResponse = Schema.Schema.Type<
  typeof ListPriceAccuracyViewsResponseSchema
>

export const PriceCoverageBucketSchema = Schema.Struct({
  advanceBookingWindowRange: Schema.optionalKey(
    Schema.Literals([
      'ADVANCE_BOOKING_WINDOW_RANGE_UNSPECIFIED',
      'ADVANCE_BOOKING_WINDOW_RANGE_UNKNOWN',
      'DAYS_0_TO_30',
      'DAYS_31_TO_60',
      'DAYS_61_TO_90',
      'DAYS_91_TO_120',
      'DAYS_121_TO_150',
      'DAYS_151_TO_180',
      'DAYS_181_TO_210',
      'DAYS_211_TO_240',
      'DAYS_241_TO_270',
      'DAYS_271_TO_300',
      'DAYS_301_TO_330',
    ]).annotate({ description: 'Advance booking window range.' }),
  ),
  availablePriceCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Number of prices for this advance booking window bucket and length of stay bucket.',
    }),
  ),
  lengthOfStayRange: Schema.optionalKey(
    Schema.Literals([
      'LENGTH_OF_STAY_RANGE_UNSPECIFIED',
      'LENGTH_OF_STAY_RANGE_UNKNOWN',
      'LENGTH_OF_STAY_1_TO_7',
      'LENGTH_OF_STAY_8_TO_14',
      'LENGTH_OF_STAY_15_TO_30',
    ]).annotate({ description: 'Length of stay range.' }),
  ),
  priceCoveragePercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percent of itineraries for which you have coverage for this advance booking window bucket and length of stay bucket.',
    }),
  ),
}).annotate({
  description: 'Coverage stats for one combination of advance booking window and length of stay.',
})

export type PriceCoverageBucket = Schema.Schema.Type<typeof PriceCoverageBucketSchema>

export const PriceCoverageViewSchema = Schema.Struct({
  calculationDate: Schema.optionalKey(
    DateSchema.annotate({ description: 'The date on which the calculations were made.' }),
  ),
  matchedPropertyCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The total number of properties that have prices for the given itineraries.',
    }),
  ),
  priceCoverageBinaryPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The ratio between the number of hotels which have at least one price for the calculation period and `matched_property_count`.',
    }),
  ),
  priceCoverageBuckets: Schema.optionalKey(
    Schema.Array(PriceCoverageBucketSchema).annotate({
      description:
        'Price coverage stats for combinations of advance booking window and length of stay ranges.',
    }),
  ),
  priceCoveragePercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The overall price coverage for an account. This value is the ratio between the number of hotel prices for the calculation booking window and length of stay range divided by the number of all possible prices, which is `matched_property_count` times 330 (for advance book window) times 30 (for length of stay).',
    }),
  ),
}).annotate({
  description:
    'A price coverage view. Covers the `price_coverage_stats` Scorecard functionality in pre-v3.0 API versions. For more information, refer to Price Coverage for Push and Hint partners.',
})

export type PriceCoverageView = Schema.Schema.Type<typeof PriceCoverageViewSchema>

export const ListPriceCoverageViewsResponseSchema = Schema.Struct({
  priceCoverageViews: Schema.optionalKey(
    Schema.Array(PriceCoverageViewSchema).annotate({ description: 'Hotel price coverage stats.' }),
  ),
}).annotate({
  description: 'Response message for PriceCoverageViewService.ListPriceCoverageViews.',
})

export type ListPriceCoverageViewsResponse = Schema.Schema.Type<
  typeof ListPriceCoverageViewsResponseSchema
>

export const ListReconciliationReportsResponseSchema = Schema.Struct({
  reconciliationReports: Schema.optionalKey(
    Schema.Array(ReconciliationReportSchema).annotate({
      description:
        'The list of names of reconciliation reports. Note that the `contents` and `fileName` fields of each `ReconciliationReport` object are not returned by this call.',
    }),
  ),
}).annotate({
  description: 'Response message for ReconciliationReportService.ListReconciliationReports.',
})

export type ListReconciliationReportsResponse = Schema.Schema.Type<
  typeof ListReconciliationReportsResponseSchema
>

export const NoPriceCountDetailsSchema = Schema.Struct({
  livePricingConfigIssueCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't have live pricing configured for these searches. * You restricted Google from accessing the hotel itinerary in question.",
    }),
  ),
  livePricingNotAvailableCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of missed participation due to live pricing being unavailable. Live pricing will not be triggered for certain default itineraries or UIs. In this scenario, partners will need a cached price to participate.',
    }),
  ),
  livePricingNotTriggeredCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't set a bid. * You didn't have a valid landing page. * There weren't enough prices in the cache.",
    }),
  ),
  livePricingOtherReasonCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of missed participations due to other issues with live pricing.',
    }),
  ),
  livePricingTechnicalIssueCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of missed participation due to technical issues with live pricing for any of the following reasons: * You didn’t respond quickly enough and exceeded the response deadline (around 4000 milliseconds). * You returned an error. * Your response was malformed.',
    }),
  ),
}).annotate({
  description:
    'The reasons that contributed to the no price count and the total count for each reason.',
})

export type NoPriceCountDetails = Schema.Schema.Type<typeof NoPriceCountDetailsSchema>

export const PriceMissingCountDetailsSchema = Schema.Struct({
  bandwidthDepletedCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'No price was cached for this itinerary, and there was no live query quota remaining.',
    }),
  ),
  cacheRateMissingCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'No price exists in the cache for this itinerary. A live query was not done due to page constraints.',
    }),
  ),
  itineraryBlockedCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The itinerary was outside of your basic parameters, so no price was pulled for the itinerary from either live query or cache fill.',
    }),
  ),
  livePricingErrorCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'No price was cached for this itinerary. A live query did not time out, but your system returned an error.',
    }),
  ),
  livePricingNotSetupCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'No price was cached for this itinerary, and live query was not configured for this account.',
    }),
  ),
  livePricingTimeoutCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'No price was cached for this itinerary, and a live query sent to your system timed out.',
    }),
  ),
}).annotate({
  description:
    'The reasons that contributed to the price missing count and the total count for each reason.',
})

export type PriceMissingCountDetails = Schema.Schema.Type<typeof PriceMissingCountDetailsSchema>

export const PriceProblemCountDetailsSchema = Schema.Struct({
  hotelSuspendedCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The hotel was suspended. This may be due to persistent problems in areas such as incorrect taxes and fees.',
    }),
  ),
  priceUnusuallyHighCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The price given for this itinerary seemed oddly high compared to regional trends.',
    }),
  ),
  priceUnusuallyLowCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The price given for this itinerary seemed oddly low compared to regional trends.',
    }),
  ),
  taxesAndFeesMissingCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Taxes and fees were missing from pricing.' }),
  ),
}).annotate({
  description:
    'The reasons that contributed to the price problem count and the total count for each reason.',
})

export type PriceProblemCountDetails = Schema.Schema.Type<typeof PriceProblemCountDetailsSchema>

export const PriceUnavailableCountDetailsSchema = Schema.Struct({
  participationNotLikelyCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'No price was cached for this itinerary, and no live query was done because your server usually tells us the hotel is unavailable or sold out.',
    }),
  ),
  priceUnavailableCount: Schema.optionalKey(
    Schema.String.annotate({
      description: "Hotel did not participate because it wasn't available for the itinerary dates.",
    }),
  ),
}).annotate({
  description:
    'The reasons that contributed to the price unavailable count and the total count for each reason.',
})

export type PriceUnavailableCountDetails = Schema.Schema.Type<
  typeof PriceUnavailableCountDetailsSchema
>

export const MissedParticipationCountDetailsSchema = Schema.Struct({
  hotelSuspendedCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of missed participations due to one or more of your hotels being suspended due to price accuracy violations.',
    }),
  ),
  noAvailabilityCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of missed participation due to the hotel/itinerary combination being unavailable, or the traveler was ineligible for the rates. To participate in these auctions, you may need to provide more pricing information.',
    }),
  ),
  noLandingPageCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'No landing page matched the user.' }),
  ),
  noPriceCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of missed participations due to a price not being offered for the requested itinerary.',
    }),
  ),
  noPriceCountDetails: Schema.optionalKey(
    NoPriceCountDetailsSchema.annotate({
      description:
        'The reasons that contributed to the no price count (for example, live pricing not available) and the total count for each reason.',
    }),
  ),
  noTaxBreakdownCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of missed participation due to one or more of your hotels not specifying taxes and fees separately.',
    }),
  ),
  otherReasonCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'Hotel did not participate for an unknown reason.' }),
  ),
  priceMissingCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The total number of missed participations due to either a price not being present in Google's cache or failing to successfully respond to live pricing. Comprised of the following: * Bandwidth depleted * Cache rate missing * Itinerary blocked * Live pricing not set up * Live pricing timeout * Live pricing error",
    }),
  ),
  priceMissingCountDetails: Schema.optionalKey(
    PriceMissingCountDetailsSchema.annotate({
      description: 'The reasons that contributed to the price missing count.',
    }),
  ),
  priceProblemCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of missed participation due to an issue with the accuracy of the price provided for the itinerary. Comprised of the following: * Hotel suspended * Price unusually high * Price unusually low * Taxes and feeds missing',
    }),
  ),
  priceProblemCountDetails: Schema.optionalKey(
    PriceProblemCountDetailsSchema.annotate({
      description: 'The reasons that contributed to the price problem count.',
    }),
  ),
  priceUnavailableCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of missed participation due to price listed as unavailable (-1) for the requested itinerary. Comprised of the following: * Price unavailable * Participation not likely * Other',
    }),
  ),
  priceUnavailableCountDetails: Schema.optionalKey(
    PriceUnavailableCountDetailsSchema.annotate({
      description: 'The reasons that contributed to the price unavailable count.',
    }),
  ),
}).annotate({ description: 'Missed participation count broken down by reason.' })

export type MissedParticipationCountDetails = Schema.Schema.Type<
  typeof MissedParticipationCountDetailsSchema
>

export const RatingSchema = Schema.Struct({
  ratingScale: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({ description: 'Maximum rating possible.' }),
  ),
  score: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ description: 'The rating score. (e.g. 8.5)' }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['TYPE_UNSPECIFIED', 'OVERALL']).annotate({
      description: 'The type of the rating.',
    }),
  ),
}).annotate({ description: 'A rating within a vacation rentals Listing. NEXT ID: 4' })

export type Rating = Schema.Schema.Type<typeof RatingSchema>

export const ReviewSchema = Schema.Struct({
  author: Schema.optionalKey(Schema.String.annotate({ description: 'The author of the review.' })),
  body: Schema.optionalKey(Schema.String.annotate({ description: 'The body of the review.' })),
  languageCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'Language of the review, such as "en", "de", etc.' }),
  ),
  link: Schema.optionalKey(Schema.String.annotate({ description: 'The url of the review.' })),
  rating: Schema.optionalKey(
    Schema.Array(RatingSchema).annotate({
      description:
        'Any ratings associated with this review. This is repeated because reviews can include ratings on different aspects of a listing, e.g. location, cleanliness, etc.',
    }),
  ),
  reviewTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Unix timestamp (in seconds) of the review, in UTC+0.' }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title of the review, for example: Great three bedrooms.',
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['UNKNOWN', 'EDITORIAL', 'USER']).annotate({
      description: 'The type of the review.',
    }),
  ),
  visitTime: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Unix timestamp (in seconds) of when the stay was, in UTC+0.',
    }),
  ),
}).annotate({ description: 'A single review in a VR Listing. NEXT ID: 10' })

export type Review = Schema.Schema.Type<typeof ReviewSchema>

export const ParsedListingSchema = Schema.Struct({
  brand: Schema.optionalKey(
    Schema.String.annotate({
      description: 'If not empty, it indicates that this listing belongs to a brand of the feed.',
    }),
  ),
  category: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({
      description: 'The partner provided category (accommodation type) of the property.',
    }),
  ),
  dataIssueDetail: Schema.optionalKey(
    Schema.Array(DataIssueDetailSchema).annotate({ description: 'Data issues about this listing' }),
  ),
  description: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({ description: 'Description of the property.' }),
  ),
  image: Schema.optionalKey(
    Schema.Array(ImageSchema).annotate({
      description: 'Images associated with this listing, localized.',
    }),
  ),
  imprecisionRadiusMeters: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description:
        'Represents the accuracy of the location. The listing can be anywhere within the defined circular area.',
    }),
  ),
  isServed: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the listing can be served based on non image data alone.',
    }),
  ),
  listingName: Schema.optionalKey(
    Schema.Array(LocalizedTextSchema).annotate({ description: 'List of localized names.' }),
  ),
  location: Schema.optionalKey(
    LatLngSchema.annotate({ description: 'Location of listing in lat/lng (degrees).' }),
  ),
  partnerListId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The list id on partner lec feed, provided by partner.',
    }),
  ),
  regionCode: Schema.optionalKey(
    Schema.String.annotate({ description: 'The country code where the listing is located.' }),
  ),
  review: Schema.optionalKey(
    Schema.Array(ReviewSchema).annotate({
      description:
        'Reviews associated with this listing. Each review proto has a single language attached to it.',
    }),
  ),
  unitAttributes: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String).annotate({ description: 'VR List attribute.' }),
  ),
}).annotate({ description: 'A parsed listing' })

export type ParsedListing = Schema.Schema.Type<typeof ParsedListingSchema>

export const ParticipationResultSchema = Schema.Struct({
  key: Schema.optionalKey(KeySchema.annotate({ description: 'Key of the result.' })),
  missedParticipationCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of opportunities **not** eligible for the Google Ads auction process. Comprised of the following: * Landing page missing * Price missing * Price problem * Price unavailable * Other',
    }),
  ),
  missedParticipationCountDetails: Schema.optionalKey(
    MissedParticipationCountDetailsSchema.annotate({
      description:
        'The reasons that contributed to the missed participation count (for example, no availability) and a total count for each reason.',
    }),
  ),
  opportunityCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'For a specific hotel, the total number of opportunities that were available. Opportunities are the total number of instances when a hotel ad could have been displayed to a user.',
    }),
  ),
  participationCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of opportunities for which you were eligible to enter in the Google Ads auction process.',
    }),
  ),
  participationPercent: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The percentage rate of participation where the number of successfully participated opportunities is divided by the total number of opportunities. For example, if a property was eligible to enter the Google Ads auction 90 times out of 100 opportunities, the participation rate is 90%.',
    }),
  ),
  partnerHotelDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Partner's hotel display name. This field is only populated when the result is aggregated by `partnerHotelId`.",
    }),
  ),
}).annotate({
  description: 'Represents a result from querying for participation stats for an account.',
})

export type ParticipationResult = Schema.Schema.Type<typeof ParticipationResultSchema>

export const PriceViewSchema = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Resource name in the format `accounts/{account_id}/priceViews/{partner_hotel_id}`.',
    }),
  ),
  perItineraryPrices: Schema.optionalKey(
    Schema.Array(HotelPricePerItinerarySchema).annotate({
      description: 'Price for each itinerary.',
    }),
  ),
}).annotate({
  description: 'A price view. Covers the Prices functionality in pre-v3.0 API versions.',
})

export type PriceView = Schema.Schema.Type<typeof PriceViewSchema>

export const PropertyPerformanceResultSchema = Schema.Struct({
  adsClickCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total number of ad clicks that were recorded for this result.',
    }),
  ),
  adsClickthroughRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Equal to `ads_click_count` divided by `ads_impression_count`.',
    }),
  ),
  adsImpressionCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The total number of ad impressions that were recorded for this result.',
    }),
  ),
  advanceBookingWindow: Schema.optionalKey(
    Schema.Literals([
      'ADVANCE_BOOKING_WINDOW_UNSPECIFIED',
      'ADVANCE_BOOKING_WINDOW_SAME_DAY',
      'ADVANCE_BOOKING_WINDOW_NEXT_DAY',
      'ADVANCE_BOOKING_WINDOW_DAYS_2_TO_7',
      'ADVANCE_BOOKING_WINDOW_DAYS_8_TO_14',
      'ADVANCE_BOOKING_WINDOW_DAYS_15_TO_30',
      'ADVANCE_BOOKING_WINDOW_DAYS_31_TO_60',
      'ADVANCE_BOOKING_WINDOW_DAYS_61_TO_90',
      'ADVANCE_BOOKING_WINDOW_DAYS_91_TO_120',
      'ADVANCE_BOOKING_WINDOW_DAYS_121_TO_150',
      'ADVANCE_BOOKING_WINDOW_DAYS_151_TO_180',
      'ADVANCE_BOOKING_WINDOW_DAYS_OVER_180',
    ]).annotate({
      description:
        "Difference in days between query date and check-in date in property's local timezone. Only present if `advanceBookingWindow` is specified in `aggregateBy` in the request.",
    }),
  ),
  brand: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Partner-specified brand for the property. Only present if `brand` is specified in `aggregateBy` in the request.',
    }),
  ),
  clickCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of free booking link clicks that were recorded for this result.',
    }),
  ),
  clickthroughRate: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'Equal to `click_count` divided by `impression_count`.',
    }),
  ),
  date: Schema.optionalKey(
    DateSchema.annotate({
      description:
        'A date within the requested date range. Only present if `date` is specified in `aggregateBy` in the request.',
    }),
  ),
  deviceType: Schema.optionalKey(
    Schema.Literals([
      'DEVICE_UNSPECIFIED',
      'DEVICE_UNKNOWN',
      'DESKTOP',
      'MOBILE',
      'TABLET',
    ]).annotate({
      description:
        'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
    }),
  ),
  highIntentUsers: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the user’s query indicated a strong interest in booking. Only present if `highIntentUsers` is specified in `aggregateBy` in the request.',
    }),
  ),
  impressionCount: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The total number of free booking link impressions that were recorded for this result. This value is rounded to preserve user privacy.',
    }),
  ),
  lengthOfStay: Schema.optionalKey(
    Schema.Literals([
      'LENGTH_OF_STAY_UNSPECIFIED',
      'LENGTH_OF_STAY_NIGHTS_1',
      'LENGTH_OF_STAY_NIGHTS_2',
      'LENGTH_OF_STAY_NIGHTS_3',
      'LENGTH_OF_STAY_NIGHTS_4_TO_7',
      'LENGTH_OF_STAY_NIGHTS_8_TO_14',
      'LENGTH_OF_STAY_NIGHTS_15_TO_21',
      'LENGTH_OF_STAY_NIGHTS_22_TO_30',
      'LENGTH_OF_STAY_NIGHTS_OVER_30',
    ]).annotate({
      description:
        'Number of nights between check-in and check-out dates specified by user. Only present if `lengthOfStay` is specified in `aggregateBy` in the request.',
    }),
  ),
  occupancy: Schema.optionalKey(
    Schema.Literals([
      'OCCUPANCY_UNSPECIFIED',
      'OCCUPANCY_1',
      'OCCUPANCY_2',
      'OCCUPANCY_3',
      'OCCUPANCY_4',
      'OCCUPANCY_OVER_4',
    ]).annotate({
      description:
        'Requested number of people staying at the property. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.',
    }),
  ),
  partnerPropertyDisplayName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Partner's property name. Only present if `partnerPropertyDisplayName` is specified in `aggregateBy` in the request.",
    }),
  ),
  partnerPropertyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Partner's property ID. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.",
    }),
  ),
  propertyRegionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 3116 region code of the country/region of the property. Only present if `propertyRegionCode` is specified in `aggregateBy` in the request',
    }),
  ),
  userRegionCode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
    }),
  ),
}).annotate({
  description:
    'Represents a result from querying for the property performance report for an account.',
})

export type PropertyPerformanceResult = Schema.Schema.Type<typeof PropertyPerformanceResultSchema>

export const QueryFreeBookingLinksReportResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(FreeBookingLinksResultSchema).annotate({
      description: 'The list of results that match the query.',
    }),
  ),
}).annotate({
  description:
    '**DEPRECATED:** Use `QueryPropertyPerformanceReportResponse` with `PropertyPerformanceReportService` instead. Response message for FreeBookingLinksReportService.QueryFreeBookingLinksReport.',
})

export type QueryFreeBookingLinksReportResponse = Schema.Schema.Type<
  typeof QueryFreeBookingLinksReportResponseSchema
>

export const QueryParticipationReportResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Pagination token used to retrieve the next page of results.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(ParticipationResultSchema).annotate({
      description: 'The list of results that matches the query.',
    }),
  ),
}).annotate({
  description: 'Response message for ParticipationReportService.QueryParticipationReport.',
})

export type QueryParticipationReportResponse = Schema.Schema.Type<
  typeof QueryParticipationReportResponseSchema
>

export const QueryPropertyPerformanceReportResponseSchema = Schema.Struct({
  nextPageToken: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
    }),
  ),
  results: Schema.optionalKey(
    Schema.Array(PropertyPerformanceResultSchema).annotate({
      description: 'The list of results that match the query.',
    }),
  ),
}).annotate({
  description:
    'Response message for PropertyPerformanceReportService.QueryPropertyPerformanceReport.',
})

export type QueryPropertyPerformanceReportResponse = Schema.Schema.Type<
  typeof QueryPropertyPerformanceReportResponseSchema
>

export const SetLiveOnGoogleRequestSchema = Schema.Struct({
  liveOnGoogle: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Required. Whether the property will show on Google. When true, Google will show the properties if their integration is complete and the property is available. When false, Google will never show the properties.',
    }),
  ),
  partnerHotelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Required. Identifies the properties to update with the liveOnGoogle setting.',
    }),
  ),
}).annotate({ description: 'Request message for HotelService.SetLiveOnGoogle.' })

export type SetLiveOnGoogleRequest = Schema.Schema.Type<typeof SetLiveOnGoogleRequestSchema>

export const SetLiveOnGoogleResponseSchema = Schema.Struct({
  failedHotelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'Identifies properties that Google could not update.',
    }),
  ),
  updatedHotelIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({ description: 'Identifies the updated properties.' }),
  ),
}).annotate({ description: 'Response message for HotelService.SetLiveOnGoogle.' })

export type SetLiveOnGoogleResponse = Schema.Schema.Type<typeof SetLiveOnGoogleResponseSchema>

export const SummarizeHotelViewsResponseSchema = Schema.Struct({
  lastFeedSubmissionTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of the last hotel feed submission.' }),
  ),
  lastManifestUpdateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'Timestamp of the last hotel manifest update.' }),
  ),
  liveOnGooglePropertyCount: Schema.optionalKey(
    Schema.String.annotate({ description: 'The number of properties that are Live on Google.' }),
  ),
  matchedPropertyCount: Schema.optionalKey(
    Schema.String.annotate({
      description: "The number of properties that match Google's manifest.",
    }),
  ),
  overclusteredPropertyCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of hotels that are considered overclustered.',
    }),
  ),
  overclusteredPropertyWithErrorsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of overclustered properties that have data-related errors.',
    }),
  ),
  unmatchedPropertyCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of properties that are considered unmatched.',
    }),
  ),
  unmatchedPropertyWithErrorsCount: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The number of unmatched properties that have data-related errors.',
    }),
  ),
}).annotate({ description: 'Response message for HotelViewService.SummarizeHotelViews.' })

export type SummarizeHotelViewsResponse = Schema.Schema.Type<
  typeof SummarizeHotelViewsResponseSchema
>

export const SummarizePriceAccuracyResponseSchema = Schema.Struct({
  currentBookOnGoogleScore: Schema.optionalKey(
    Schema.Literals([
      'PRICE_ACCURACY_STATE_UNSPECIFIED',
      'PRICE_ACCURACY_STATE_UNKNOWN',
      'EXCELLENT',
      'GOOD',
      'POOR',
      'AT_RISK',
      'FAILED',
    ]).annotate({ description: 'The current Book on Google price accuracy score.' }),
  ),
  currentOverallScore: Schema.optionalKey(
    Schema.Literals([
      'PRICE_ACCURACY_STATE_UNSPECIFIED',
      'PRICE_ACCURACY_STATE_UNKNOWN',
      'EXCELLENT',
      'GOOD',
      'POOR',
      'AT_RISK',
      'FAILED',
    ]).annotate({
      description:
        'The current price accuracy score combining both website and Book on Google scores.',
    }),
  ),
  currentScore: Schema.optionalKey(
    Schema.Literals([
      'PRICE_ACCURACY_STATE_UNSPECIFIED',
      'PRICE_ACCURACY_STATE_UNKNOWN',
      'EXCELLENT',
      'GOOD',
      'POOR',
      'AT_RISK',
      'FAILED',
    ]).annotate({
      description:
        "The current price accuracy score. Contains the same value as `current_website_score`. For clarity, use either `current_website_score` or 'current_overall_score` depending upon which is needed.",
    }),
  ),
  currentWebsiteScore: Schema.optionalKey(
    Schema.Literals([
      'PRICE_ACCURACY_STATE_UNSPECIFIED',
      'PRICE_ACCURACY_STATE_UNKNOWN',
      'EXCELLENT',
      'GOOD',
      'POOR',
      'AT_RISK',
      'FAILED',
    ]).annotate({ description: 'The current website price accuracy score.' }),
  ),
  predictedBookOnGoogleScore: Schema.optionalKey(
    Schema.Literals([
      'PRICE_ACCURACY_STATE_UNSPECIFIED',
      'PRICE_ACCURACY_STATE_UNKNOWN',
      'EXCELLENT',
      'GOOD',
      'POOR',
      'AT_RISK',
      'FAILED',
    ]).annotate({ description: 'The predicted Book on Google price accuracy score.' }),
  ),
  predictedOverallScore: Schema.optionalKey(
    Schema.Literals([
      'PRICE_ACCURACY_STATE_UNSPECIFIED',
      'PRICE_ACCURACY_STATE_UNKNOWN',
      'EXCELLENT',
      'GOOD',
      'POOR',
      'AT_RISK',
      'FAILED',
    ]).annotate({
      description:
        'The predicted price accuracy score combining both website and Book on Google scores.',
    }),
  ),
  predictedScore: Schema.optionalKey(
    Schema.Literals([
      'PRICE_ACCURACY_STATE_UNSPECIFIED',
      'PRICE_ACCURACY_STATE_UNKNOWN',
      'EXCELLENT',
      'GOOD',
      'POOR',
      'AT_RISK',
      'FAILED',
    ]).annotate({
      description:
        "The predicted price accuracy score. Contains the same value as `predicted_website_score`. For clarity, use either `predicted_website_score` or 'predicted_overall_score` depending upon which is needed.",
    }),
  ),
  predictedWebsiteScore: Schema.optionalKey(
    Schema.Literals([
      'PRICE_ACCURACY_STATE_UNSPECIFIED',
      'PRICE_ACCURACY_STATE_UNKNOWN',
      'EXCELLENT',
      'GOOD',
      'POOR',
      'AT_RISK',
      'FAILED',
    ]).annotate({ description: 'The predicted website price accuracy score.' }),
  ),
  updateTime: Schema.optionalKey(
    Schema.String.annotate({ description: 'The update timestamp for the current score.' }),
  ),
}).annotate({
  description: 'Response message for PriceAccuracyViewService.SummarizePriceAccuracy.',
})

export type SummarizePriceAccuracyResponse = Schema.Schema.Type<
  typeof SummarizePriceAccuracyResponseSchema
>

export const ValidateReconciliationReportResponseSchema = Schema.Struct({
  issues: Schema.optionalKey(
    Schema.Array(ReconciliationReportValidationIssueSchema).annotate({
      description: 'Issues that were encountered when validating the file.',
    }),
  ),
  successfulRecordCount: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The number of commission records that were successfully validated.',
    }),
  ),
}).annotate({
  description: 'Response message for ReconciliationReportService.ValidateReconciliationReport.',
})

export type ValidateReconciliationReportResponse = Schema.Schema.Type<
  typeof ValidateReconciliationReportResponseSchema
>

export const VerifyListingsRequestSchema = Schema.Struct({
  xmlListing: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
    }),
  ),
}).annotate({
  description: 'Request message for VRPartnerListingVerificationService.VerifyPartnerListings.',
})

export type VerifyListingsRequest = Schema.Schema.Type<typeof VerifyListingsRequestSchema>

export const VerifyListingsResponseSchema = Schema.Struct({
  parsedListing: Schema.optionalKey(
    ParsedListingSchema.annotate({ description: 'The parsed listing output.' }),
  ),
}).annotate({
  description: 'Response message for VRPartnerListingVerificationService.VerifyPartnerListings.',
})

export type VerifyListingsResponse = Schema.Schema.Type<typeof VerifyListingsResponseSchema>

export const XgafvParamsSchema = Schema.Literals(['1', '2'])
export const AccessTokenParamsSchema = Schema.String
export const AltParamsSchema = Schema.Literals(['json', 'media', 'proto'])
export const CallbackParamsSchema = Schema.String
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
export const UploadTypeParamsSchema = Schema.String
export const UploadProtocolParamsSchema = Schema.String

export const postV3AccountHotelsSetLiveOnGoogleHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ account: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(SetLiveOnGoogleRequestSchema),
  response: Schema.toStandardSchemaV1(SetLiveOnGoogleResponseSchema),
})

export const getV3NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      includeMatchedPrices: Schema.optionalKey(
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
      includeNonScoring: Schema.optionalKey(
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
      includePixels: Schema.optionalKey(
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
  response: Schema.toStandardSchemaV1(ReconciliationReportSchema),
})

export const deleteV3NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmptySchema),
})

export const patchV3NameHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      allowMissing: Schema.optionalKey(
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
      updateMask: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BrandSchema),
  response: Schema.toStandardSchemaV1(BrandSchema),
})

export const getV3NameFreeBookingLinksReportViewsQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      aggregateBy: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueryFreeBookingLinksReportResponseSchema),
})

export const getV3NameParticipationReportViewsQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      aggregateBy: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueryParticipationReportResponseSchema),
})

export const getV3NamePropertyPerformanceReportViewsQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      aggregateBy: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(QueryPropertyPerformanceReportResponseSchema),
})

export const getV3ParentAccountLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListAccountLinksResponseSchema),
})

export const postV3ParentAccountLinksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(AccountLinkSchema),
  response: Schema.toStandardSchemaV1(AccountLinkSchema),
})

export const getV3ParentBrandsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListBrandsResponseSchema),
})

export const postV3ParentBrandsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      brandId: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(BrandSchema),
  response: Schema.toStandardSchemaV1(BrandSchema),
})

export const getV3ParentHotelViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      filter: Schema.optionalKey(Schema.String),
      pageSize: Schema.optionalKey(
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
      pageToken: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListHotelViewsResponseSchema),
})

export const getV3ParentHotelViewsSummarizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SummarizeHotelViewsResponseSchema),
})

export const getV3ParentIconsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListIconsResponseSchema),
})

export const postV3ParentIconsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(IconSchema),
  response: Schema.toStandardSchemaV1(IconSchema),
})

export const postV3ParentListingsVerifyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(VerifyListingsRequestSchema),
  response: Schema.toStandardSchemaV1(VerifyListingsResponseSchema),
})

export const getV3ParentPriceAccuracyViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPriceAccuracyViewsResponseSchema),
})

export const getV3ParentPriceAccuracyViewsSummarizeHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SummarizePriceAccuracyResponseSchema),
})

export const getV3ParentPriceCoverageViewsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListPriceCoverageViewsResponseSchema),
})

export const getV3ParentPriceCoverageViewsLatestHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(PriceCoverageViewSchema),
})

export const getV3ParentReconciliationReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
      endDate: Schema.optionalKey(Schema.String),
      startDate: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ListReconciliationReportsResponseSchema),
})

export const postV3ParentReconciliationReportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReconciliationReportSchema),
  response: Schema.toStandardSchemaV1(CreateReconciliationReportResponseSchema),
})

export const postV3ParentReconciliationReportsValidateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ parent: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      '$.xgafv': Schema.optionalKey(Schema.Literals(['1', '2'])),
      access_token: Schema.optionalKey(Schema.String),
      alt: Schema.optionalKey(Schema.Literals(['json', 'media', 'proto'])),
      callback: Schema.optionalKey(Schema.String),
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
      upload_protocol: Schema.optionalKey(Schema.String),
      uploadType: Schema.optionalKey(Schema.String),
    }),
  ),
  json: Schema.toStandardSchemaV1(ReconciliationReportSchema),
  response: Schema.toStandardSchemaV1(ValidateReconciliationReportResponseSchema),
})
