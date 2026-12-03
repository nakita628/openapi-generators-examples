import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const HotelListSchema = type({
  'partnerHotelIds?': type('string[]').describe('Hotel IDs.'),
}).describe(
  'The properties in the Hotel Center account that can be managed with the Google Ads account.',
)

export type HotelList = typeof HotelListSchema.infer

export const AccountLinkTargetSchema = type({
  'allHotels?': type('boolean').describe(
    'True if all properties under the Hotel Center account are made available to the account link. The default is `false`.',
  ),
  'hotelList?': HotelListSchema.describe(
    'List of properties that is made available to the account link.',
  ),
}).describe(
  'Defines whether all properties or a subset of properties in the Hotel Center account can be managed with the linked Google Ads account. If a subset, the specific properties are specified.',
)

export type AccountLinkTarget = typeof AccountLinkTargetSchema.infer

export const AccountLinkSchema = type({
  'accountLinkTarget?': AccountLinkTargetSchema.describe(
    'Required for CREATE requests. The properties in the Hotel Center account that can be managed using the linked Google Ads account.',
  ),
  'googleAdsCustomerName?': type('string').describe(
    'Required for CREATE requests. The value representing the Google Ads customer ID in the format `customers/{google_ads_customer_id}`. For example: `customers/0123456789`. Note that the `googleAdsCustomerName` field is not returned in responses to GET requests.',
  ),
  'name?': type('string').describe(
    'The resource name for the account link in the format `accounts/{account_id}/accountLinks/{account_link_id}`.',
  ),
  'status?': type(
    "'ACCOUNT_LINK_STATUS_UNSPECIFIED' | 'ACCOUNT_LINK_STATUS_UNKNOWN' | 'REQUESTED_FROM_HOTEL_CENTER' | 'REQUESTED_FROM_GOOGLE_ADS' | 'APPROVED'",
  ).describe('The current status of the account link.'),
}).describe(
  'An account link. Represents the link between a Google Ads customer and a Hotel Ads (Hotel Center) account. An account link defines the set of hotels under the Hotel Center account that is linked to the Google Ads customer.',
)

export type AccountLink = typeof AccountLinkSchema.infer

export const LocalizedTextSchema = type({
  'languageCode?': type('string').describe(
    'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
  ),
  'text?': type('string').describe(
    "Localized string in the language corresponding to `language_code' below.",
  ),
}).describe('Localized variant of a text in a particular language.')

export type LocalizedText = typeof LocalizedTextSchema.infer

export const DisplayNameDisapprovalReasonSchema = type({
  'disapprovalReason?': type(
    "'DISAPPROVAL_REASON_UNSPECIFIED' | 'PUNCTUATION' | 'MARKETING_LANGUAGE' | 'LANDING_PAGE_NOT_MATCHED'",
  ).describe('Disapproval reason.'),
  'languageCode?': type('string').describe('Language of the disapproved display name.'),
}).describe('Disapproval reason of the display name in a specific language.')

export type DisplayNameDisapprovalReason = typeof DisplayNameDisapprovalReasonSchema.infer

export const BrandSchema = type({
  'activeDisplayNames?': type(LocalizedTextSchema)
    .array()
    .describe(
      "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
    ),
  'activeIcon?': type('string').describe(
    "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
  ),
  'activeIconUri?': type('string').describe(
    'Output only. URL of the active icon, only present when the icon has been approved.',
  ),
  'displayNameDisapprovalReason?': type(DisplayNameDisapprovalReasonSchema)
    .array()
    .describe(
      "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
    ),
  'displayNameState?': type(
    "'REVIEW_STATE_UNSPECIFIED' | 'REVIEW_STATE_NEW' | 'APPROVED' | 'REJECTED'",
  ).describe(
    "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
  ),
  'displayNames?': type(LocalizedTextSchema)
    .array()
    .describe(
      "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
    ),
  'icon?': type('string').describe(
    "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
  ),
  'iconDisapprovalReasons?': type(
    "'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED' | 'NOT_LIKE_SITE' | 'OFFENSIVE' | 'LOW_QUALITY' | 'ANIMATED' | 'BAD_BACKGROUND' | 'TEXT_TOO_SMALL'",
  )
    .array()
    .describe(
      "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
    ),
  'iconState?': type(
    "'REVIEW_STATE_UNSPECIFIED' | 'REVIEW_STATE_NEW' | 'APPROVED' | 'REJECTED'",
  ).describe(
    "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
  ),
  'name?': type('string').describe(
    "Output only. The resource name for the brand in the format `accounts/{account_id}/brands/{brand_id}`. The `brand_id` corresponds to the partner's brand identifier used for landing page matching and the property-level brand identifier. A default brand is applied to properties that do not have a brand. The `brand_id` of the default brand is `NO_BRAND_ID`. It can be fetched and updated like any configured brand.",
  ),
  'propertyCount?': type('string').describe(
    'Output only. The number of properties with the corresponding brand ID.',
  ),
  'submittedDisplayNames?': type(LocalizedTextSchema)
    .array()
    .describe(
      "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
    ),
  'submittedIcon?': type('string').describe(
    "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
  ),
}).describe(
  'Brand-level icon and display name configuration. Once approved, the icon and display name appear in the search results for properties that the partner has assigned to this brand.',
)

export type Brand = typeof BrandSchema.infer

export const ReconciliationReportValidationIssueSchema = type({
  'description?': type('string').describe(
    'Text description of the issue, typically including what was seen and why it was invalid.',
  ),
  'fieldName?': type('string').describe(
    'Name of the invalid field. If no field name is given, this issue applies to the whole line (or file).',
  ),
  'lineNum?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The line number on which the issue was detected. If this field is 0, the issue applies to the whole file.',
  ),
}).describe('Represents an issue encountered when validating a reconciliation report.')

export type ReconciliationReportValidationIssue =
  typeof ReconciliationReportValidationIssueSchema.infer

export const ReconciliationReportSchema = type({
  'contents?': type('string').describe(
    'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
  ),
  'fileName?': type('string').describe('Required. Desired filename of the reconciliation report.'),
  'name?': type('string').describe(
    'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
  ),
}).describe(
  'Reconciliation report (Hotel Ads only). Covers the Reconciliation Reports functionality in pre-v3.0 API versions. Lets you see the status, validate, and upload your Commissions reconciliation reports. This only applies if you are in the Google Hotel Ads Commissions Program (GHACP). For more information about working with reconciliation reports in Hotel Center, refer to [Reconciliation reports](//support.google.com/hotelprices/answer/7019060#sending).',
)

export type ReconciliationReport = typeof ReconciliationReportSchema.infer

export const CreateReconciliationReportResponseSchema = type({
  'issues?': type(ReconciliationReportValidationIssueSchema)
    .array()
    .describe('Issues that were encountered when validating the file.'),
  'reconciliationReport?': ReconciliationReportSchema.describe(
    'Resource name of the new reconciliation report. The format is `accounts/{account_id}`.',
  ),
  'successfulRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of commission records that were successfully saved.'),
}).describe('Response message for ReconciliationReportService.CreateReconciliationReport.')

export type CreateReconciliationReportResponse =
  typeof CreateReconciliationReportResponseSchema.infer

export const DataIssueDetailSchema = type({
  'dataIssueSeverity?': type(
    "'DATA_ISSUE_SEVERITY_UNSPECIFIED' | 'ERROR' | 'WARNING' | 'INFO'",
  ).describe('The severity of the data issue.'),
  'dataIssueType?': type
    .enumerated(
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
    )
    .describe('The type of the data issue.'),
  'isSelfResolving?': type('boolean').describe(
    'Whether or not the issue is self-resolving. If true, the issue is expected to resolve itself. If false or not set, action is needed to resolve the issue. Refer to documentation on the data issue’s type for further information.',
  ),
}).describe('Details on a data issue in the listing.')

export type DataIssueDetail = typeof DataIssueDetailSchema.infer

export const DateSchema = type({
  'day?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
  ),
  'month?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
  ),
  'year?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
  ),
}).describe(
  'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
)

export type Date = typeof DateSchema.infer

export const EmptySchema = type({}).describe(
  'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
)

export type Empty = typeof EmptySchema.infer

export const FreeBookingLinksResultSchema = type({
  'clickCount?': type('string').describe(
    'The total number of clicks that were recorded for this result.',
  ),
  'date?': DateSchema.describe(
    'A date within the requested date range. Only present if `date` is specified in `aggregateBy` in the request.',
  ),
  'deviceType?': type(
    "'DEVICE_UNSPECIFIED' | 'DEVICE_UNKNOWN' | 'DESKTOP' | 'MOBILE' | 'TABLET'",
  ).describe(
    'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
  ),
  'partnerHotelDisplayName?': type('string').describe(
    "Partner's hotel name. Only present if `partnerHotelDisplayName` is specified in `aggregateBy` in the request.",
  ),
  'partnerHotelId?': type('string').describe(
    "Partner's hotel ID. Only present if `partnerHotelId` is specified in `aggregateBy` in the request.",
  ),
  'userRegionCode?': type('string').describe(
    'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
  ),
}).describe(
  '**DEPRECATED:** Use `PropertyPerformanceResult` with `PropertyPerformanceReportService` instead. Represents a result from querying for free booking link stats for an account.',
)

export type FreeBookingLinksResult = typeof FreeBookingLinksResultSchema.infer

export const HotelPricePerItinerarySchema = type({
  'checkinDate?': DateSchema.describe('Check-in date.'),
  'currencyCode?': type('string').describe('Currency for `price`, `taxes`, and `fees`.'),
  'fees?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Fees for this itinerary.'),
  'lengthOfStayDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Number of nights for the itinerary.'),
  'price?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Hotel price for this itinerary.'),
  'taxes?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Taxes for this itinerary.'),
  'updateTime?': type('string').describe('Update timestamp for this hotel price.'),
}).describe('Hotel price for a given itinerary.')

export type HotelPricePerItinerary = typeof HotelPricePerItinerarySchema.infer

export const HotelViewSchema = type({
  'dataIssueDetail?': type(DataIssueDetailSchema)
    .array()
    .describe(
      'The type and severity of each data quality issue in the feed. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
    ),
  'dataIssues?': type(
    type.enumerated(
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
    ),
  )
    .array()
    .describe(
      'DEPRECATED. Indicates that the hotel has data quality issues. The value of this field indicates the type of error. This has been replaced with the data_issue_detail field. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
    ),
  'googleClusterId?': type('string').describe('The Google Maps identifier for the hotel.'),
  'googleHotelDisplayName?': type('string').describe("Google's hotel name."),
  'googleHotelId?': type('string').describe("Google's canonical ID for the hotel."),
  'liveOnGoogle?': type('boolean').describe(
    "Optional. Whether the hotel appears in Google's hotel booking links. Declaration & behavior to get detection of presence/absence in JSON conversion.",
  ),
  'matchStatus?': type(
    "'MATCH_STATUS_UNSPECIFIED' | 'MATCH_STATUS_UNKNOWN' | 'NOT_MATCHED' | 'MATCHED' | 'MAP_OVERLAP'",
  ).describe('Current matching status of the hotel.'),
  'overclusteredPartnerHotelIds?': type('string[]').describe(
    'Other hotels with which the hotel is overclustered. If your feed contains overclustered hotels, update the feed and resubmit it. To do this, you can use the manual match tool.',
  ),
  'partnerHotelDisplayName?': type('string').describe("Partner's hotel name."),
  'partnerHotelId?': type('string').describe(
    'The unique ID of the hotel that the partner provides in their Hotel List Feed.',
  ),
  'primaryOverclusteredPartnerHotelId?': type('string').describe(
    'The primary hotel in the overclustered set.',
  ),
  'propertyDetails?': type('string').describe(
    'Optional. A URL to the property on Google. Only available for properties that are listed.',
  ),
}).describe('A hotel view.')

export type HotelView = typeof HotelViewSchema.infer

export const IconSchema = type({
  'disapprovalReasons?': type(
    "'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED' | 'NOT_LIKE_SITE' | 'OFFENSIVE' | 'LOW_QUALITY' | 'ANIMATED' | 'BAD_BACKGROUND' | 'TEXT_TOO_SMALL'",
  )
    .array()
    .describe(
      "Output only. The icon's disapproval reason(s). Only applies to icons with `REJECTED` state.",
    ),
  'iconUri?': type('string').describe(
    "Output only. The approved icon's Google-hosted URI. Only applies to icons with `APPROVED` state.",
  ),
  'imageData?': type('string').describe(
    'Required. Input only. The icon contents, which must be in PNG format, or convertible to PNG.',
  ),
  'name?': type('string').describe(
    'Required. Output only. The resource name for the icon in the format `accounts/{account_id}/icons/{icon_id}`. Google generates the `icon_id` during the `create` operation. Use the `icon_id` to associate the icon with a brand using the [accounts.brands](/hotels/hotel-prices/api-reference/rest/v3/accounts.brands#resource:-brand) API.',
  ),
  'reference?': type('string').describe(
    "Optional. Value for tracking the icon. It could be the primary key to your icon in your system, or the icon's filename. Google does not use this value.",
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'NEW' | 'APPROVED' | 'REJECTED'").describe(
    "Output only. The icon's current state.",
  ),
}).describe("Information about a partner's icon.")

export type Icon = typeof IconSchema.infer

export const ImageSchema = type({
  'galleryUri?': type(LocalizedTextSchema)
    .array()
    .describe('URL that is deeplink to the image in a gallery (or a webpage).'),
  'title?': type(LocalizedTextSchema).array().describe('Title of the image.'),
  'uri?': type('string').describe('URL that points to the binary image content directly.'),
}).describe(
  'A single image in a VR Listing. Title and gallery URL are stored per locale. NEXT ID: 4',
)

export type Image = typeof ImageSchema.infer

export const KeySchema = type({
  'advanceBookingWindow?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of days in advance the user wants to book the itinerary. If `advanceBookingWindow` is not a value of the `aggregateBy` parameter in the request call, then the `advanceBookingWindow` field is not returned in the `Key`.',
  ),
  'checkinDate?': DateSchema.describe(
    'The check-in date of the itinerary. If `checkinDate` is not a value of the `aggregateBy` parameter in the request call, then the `checkinDate` field is not returned in the `Key`.',
  ),
  'date?': DateSchema.describe(
    'The date for which you are requesting metrics. If `date` is not a value of the `aggregateBy` parameter in the request call, then the `date` field is not returned in the `Key`.',
  ),
  'deviceType?': type(
    "'DEVICE_UNSPECIFIED' | 'DEVICE_UNKNOWN' | 'DESKTOP' | 'MOBILE' | 'TABLET'",
  ).describe(
    'The user’s device type. If `deviceType` is not a value of the `aggregateBy` parameter in the request call, then the `deviceType` field is not returned in the `Key`.',
  ),
  'hotelRegionCode?': type('string').describe(
    'CLDR region code of the country/region of the hotel. If `hotelRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `hotelRegionCode` field is not returned in the `Key`.',
  ),
  'lengthOfStayDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of nights for the itinerary. If `lengthOfStayDays` is not a value of the `aggregateBy` parameter in the request call, then the `lengthOfStayDays` field is not returned in the `Key`.',
  ),
  'occupancy?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total occupancy of the itinerary. If `occupancy` is not a value of the `aggregateBy` parameter in the request call, then the `occupancy` field is not returned in the `Key`.',
  ),
  'partnerHotelId?': type('string').describe(
    "Partner's hotel ID. If `partnerHotelId` is not a value of the `aggregateBy` parameter in the request call, then the `partnerHotelId` field is not returned in the `Key`.",
  ),
  'userRegionCode?': type('string').describe(
    'ISO 3116 region code of the country/region of the user. If `userRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `userRegionCode` field is not returned in the `Key`.',
  ),
}).describe('Key of a result.')

export type Key = typeof KeySchema.infer

export const LatLngSchema = type({
  'latitude?': type('number').describe(
    'The latitude in degrees. It must be in the range [-90.0, +90.0].',
  ),
  'longitude?': type('number').describe(
    'The longitude in degrees. It must be in the range [-180.0, +180.0].',
  ),
}).describe(
  'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
)

export type LatLng = typeof LatLngSchema.infer

export const ListAccountLinksResponseSchema = type({
  'accountLinks?': type(AccountLinkSchema)
    .array()
    .describe(
      'A list of all account links associated with the Hotel Center account being queried.',
    ),
}).describe('Response message for AccountLinkService.ListAccountLinks.')

export type ListAccountLinksResponse = typeof ListAccountLinksResponseSchema.infer

export const ListBrandsResponseSchema = type({
  'brands?': type(BrandSchema)
    .array()
    .describe('A list of all brands associated with the Hotel Center account being queried.'),
}).describe('Response message for BrandService.ListBrands.')

export type ListBrandsResponse = typeof ListBrandsResponseSchema.infer

export const ListHotelViewsResponseSchema = type({
  'hotelViews?': type(HotelViewSchema).array().describe('The list of rows that match the query.'),
  'nextPageToken?': type('string').describe(
    'Pagination token used to retrieve the next page of results.',
  ),
}).describe('Response message for HotelViewService.ListHotelViews.')

export type ListHotelViewsResponse = typeof ListHotelViewsResponseSchema.infer

export const ListIconsResponseSchema = type({
  'icons?': type(IconSchema)
    .array()
    .describe('A list of all icons associated with the queried partner account.'),
}).describe('Response message for IconService.ListIcons.')

export type ListIconsResponse = typeof ListIconsResponseSchema.infer

export const PriceRecordSchema = type({
  'basePrice?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Base price.'),
  'currencyCode?': type('string').describe('ISO 4217 currency code.'),
  'taxesAndFees?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('Taxes and fees.'),
  'time?': type('string').describe('Timestamp of this price record.'),
}).describe('A price record.')

export type PriceRecord = typeof PriceRecordSchema.infer

export const PriceAccuracyRowSchema = type({
  'adultOccupancy?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of adults in the occupancy details of the validation query.',
  ),
  'affectsScore?': type('boolean').describe(
    'True if this row affects the placement of a price. This field has been renamed to “Affects placement” in Hotel Center.',
  ),
  'cachedPriceRecord?': PriceRecordSchema.describe('Price as advertised.'),
  'checkinDate?': DateSchema.describe('Check-in date.'),
  'childOccupancy?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of children in the occupancy details of the validation query.',
  ),
  'correctionTime?': type('string').describe(
    'Time at which an incorrect price is updated to a correct price.',
  ),
  'deviceType?': type(
    "'DEVICE_UNSPECIFIED' | 'DEVICE_UNKNOWN' | 'DESKTOP' | 'MOBILE' | 'TABLET'",
  ).describe("The user's device type."),
  'fetchedPriceRecord?': PriceRecordSchema.describe('Price as read from the partner website.'),
  'finalDomain?': type('string').describe(
    'The domain of the final page from which prices are read.',
  ),
  'hotel?': type('string').describe('Partner-defined hotel ID.'),
  'hotelCountryCode?': type('string').describe('The country of the hotel (based on address).'),
  'lengthOfStayDays?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Length of stay.'),
  'mismatchReason?': type(
    "'MISMATCH_REASON_UNSPECIFIED' | 'MISMATCH_REASON_UNKNOWN' | 'TAX_MISMATCH' | 'ROOM_UNAVAILABLE' | 'SITE_ERROR' | 'PRICE_FEED_DELAYED' | 'DISCOUNT_MISSING' | 'INCORRECT_DISCOUNT_VALUE' | 'WRONG_ITINERARY'",
  ).describe("The reason why the fetched price didn't match the cached price."),
  'rateRuleId?': type('string').describe(
    'The rate rule of the advertised price for non-public rates.',
  ),
  'signalSource?': type(
    "'SIGNAL_SOURCE_UNSPECIFIED' | 'SIGNAL_SOURCE_UNKNOWN' | 'FETCHED' | 'PIXEL'",
  ).describe('Source of the price accuracy signal.'),
  'url?': type('string').describe('Initial URL visited on the partner website.'),
  'userRegionCode?': type('string').describe("The user's region."),
}).describe('A price accuracy row.')

export type PriceAccuracyRow = typeof PriceAccuracyRowSchema.infer

export const PriceAccuracyViewSchema = type({
  'name?': type('string').describe(
    'Resource name should be in the format `accounts/{account_id}/priceAccuracyViews/{report_date}`.',
  ),
  'results?': type(PriceAccuracyRowSchema)
    .array()
    .describe('The list of rows that match the query.'),
}).describe(
  'A price accuracy view. Covers the price accuracy reports functionality in pre-v3.0 API versions. For more information, refer to [Price Accuracy report](https://support.google.com/hotelprices/answer/6318506).',
)

export type PriceAccuracyView = typeof PriceAccuracyViewSchema.infer

export const ListPriceAccuracyViewsResponseSchema = type({
  'priceAccuracyViews?': type(PriceAccuracyViewSchema)
    .array()
    .describe('The list of rows that match the query.'),
}).describe('Response message for PriceAccuracyViewService.ListPriceAccuracyViews.')

export type ListPriceAccuracyViewsResponse = typeof ListPriceAccuracyViewsResponseSchema.infer

export const PriceCoverageBucketSchema = type({
  'advanceBookingWindowRange?': type(
    "'ADVANCE_BOOKING_WINDOW_RANGE_UNSPECIFIED' | 'ADVANCE_BOOKING_WINDOW_RANGE_UNKNOWN' | 'DAYS_0_TO_30' | 'DAYS_31_TO_60' | 'DAYS_61_TO_90' | 'DAYS_91_TO_120' | 'DAYS_121_TO_150' | 'DAYS_151_TO_180' | 'DAYS_181_TO_210' | 'DAYS_211_TO_240' | 'DAYS_241_TO_270' | 'DAYS_271_TO_300' | 'DAYS_301_TO_330'",
  ).describe('Advance booking window range.'),
  'availablePriceCount?': type('string').describe(
    'Number of prices for this advance booking window bucket and length of stay bucket.',
  ),
  'lengthOfStayRange?': type(
    "'LENGTH_OF_STAY_RANGE_UNSPECIFIED' | 'LENGTH_OF_STAY_RANGE_UNKNOWN' | 'LENGTH_OF_STAY_1_TO_7' | 'LENGTH_OF_STAY_8_TO_14' | 'LENGTH_OF_STAY_15_TO_30'",
  ).describe('Length of stay range.'),
  'priceCoveragePercent?': type('number').describe(
    'The percent of itineraries for which you have coverage for this advance booking window bucket and length of stay bucket.',
  ),
}).describe('Coverage stats for one combination of advance booking window and length of stay.')

export type PriceCoverageBucket = typeof PriceCoverageBucketSchema.infer

export const PriceCoverageViewSchema = type({
  'calculationDate?': DateSchema.describe('The date on which the calculations were made.'),
  'matchedPropertyCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The total number of properties that have prices for the given itineraries.'),
  'priceCoverageBinaryPercent?': type('number').describe(
    'The ratio between the number of hotels which have at least one price for the calculation period and `matched_property_count`.',
  ),
  'priceCoverageBuckets?': type(PriceCoverageBucketSchema)
    .array()
    .describe(
      'Price coverage stats for combinations of advance booking window and length of stay ranges.',
    ),
  'priceCoveragePercent?': type('number').describe(
    'The overall price coverage for an account. This value is the ratio between the number of hotel prices for the calculation booking window and length of stay range divided by the number of all possible prices, which is `matched_property_count` times 330 (for advance book window) times 30 (for length of stay).',
  ),
}).describe(
  'A price coverage view. Covers the `price_coverage_stats` Scorecard functionality in pre-v3.0 API versions. For more information, refer to Price Coverage for Push and Hint partners.',
)

export type PriceCoverageView = typeof PriceCoverageViewSchema.infer

export const ListPriceCoverageViewsResponseSchema = type({
  'priceCoverageViews?': type(PriceCoverageViewSchema)
    .array()
    .describe('Hotel price coverage stats.'),
}).describe('Response message for PriceCoverageViewService.ListPriceCoverageViews.')

export type ListPriceCoverageViewsResponse = typeof ListPriceCoverageViewsResponseSchema.infer

export const ListReconciliationReportsResponseSchema = type({
  'reconciliationReports?': type(ReconciliationReportSchema)
    .array()
    .describe(
      'The list of names of reconciliation reports. Note that the `contents` and `fileName` fields of each `ReconciliationReport` object are not returned by this call.',
    ),
}).describe('Response message for ReconciliationReportService.ListReconciliationReports.')

export type ListReconciliationReportsResponse = typeof ListReconciliationReportsResponseSchema.infer

export const NoPriceCountDetailsSchema = type({
  'livePricingConfigIssueCount?': type('string').describe(
    "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't have live pricing configured for these searches. * You restricted Google from accessing the hotel itinerary in question.",
  ),
  'livePricingNotAvailableCount?': type('string').describe(
    'The total number of missed participation due to live pricing being unavailable. Live pricing will not be triggered for certain default itineraries or UIs. In this scenario, partners will need a cached price to participate.',
  ),
  'livePricingNotTriggeredCount?': type('string').describe(
    "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't set a bid. * You didn't have a valid landing page. * There weren't enough prices in the cache.",
  ),
  'livePricingOtherReasonCount?': type('string').describe(
    'The number of missed participations due to other issues with live pricing.',
  ),
  'livePricingTechnicalIssueCount?': type('string').describe(
    'The total number of missed participation due to technical issues with live pricing for any of the following reasons: * You didn’t respond quickly enough and exceeded the response deadline (around 4000 milliseconds). * You returned an error. * Your response was malformed.',
  ),
}).describe(
  'The reasons that contributed to the no price count and the total count for each reason.',
)

export type NoPriceCountDetails = typeof NoPriceCountDetailsSchema.infer

export const PriceMissingCountDetailsSchema = type({
  'bandwidthDepletedCount?': type('string').describe(
    'No price was cached for this itinerary, and there was no live query quota remaining.',
  ),
  'cacheRateMissingCount?': type('string').describe(
    'No price exists in the cache for this itinerary. A live query was not done due to page constraints.',
  ),
  'itineraryBlockedCount?': type('string').describe(
    'The itinerary was outside of your basic parameters, so no price was pulled for the itinerary from either live query or cache fill.',
  ),
  'livePricingErrorCount?': type('string').describe(
    'No price was cached for this itinerary. A live query did not time out, but your system returned an error.',
  ),
  'livePricingNotSetupCount?': type('string').describe(
    'No price was cached for this itinerary, and live query was not configured for this account.',
  ),
  'livePricingTimeoutCount?': type('string').describe(
    'No price was cached for this itinerary, and a live query sent to your system timed out.',
  ),
}).describe(
  'The reasons that contributed to the price missing count and the total count for each reason.',
)

export type PriceMissingCountDetails = typeof PriceMissingCountDetailsSchema.infer

export const PriceProblemCountDetailsSchema = type({
  'hotelSuspendedCount?': type('string').describe(
    'The hotel was suspended. This may be due to persistent problems in areas such as incorrect taxes and fees.',
  ),
  'priceUnusuallyHighCount?': type('string').describe(
    'The price given for this itinerary seemed oddly high compared to regional trends.',
  ),
  'priceUnusuallyLowCount?': type('string').describe(
    'The price given for this itinerary seemed oddly low compared to regional trends.',
  ),
  'taxesAndFeesMissingCount?': type('string').describe('Taxes and fees were missing from pricing.'),
}).describe(
  'The reasons that contributed to the price problem count and the total count for each reason.',
)

export type PriceProblemCountDetails = typeof PriceProblemCountDetailsSchema.infer

export const PriceUnavailableCountDetailsSchema = type({
  'participationNotLikelyCount?': type('string').describe(
    'No price was cached for this itinerary, and no live query was done because your server usually tells us the hotel is unavailable or sold out.',
  ),
  'priceUnavailableCount?': type('string').describe(
    "Hotel did not participate because it wasn't available for the itinerary dates.",
  ),
}).describe(
  'The reasons that contributed to the price unavailable count and the total count for each reason.',
)

export type PriceUnavailableCountDetails = typeof PriceUnavailableCountDetailsSchema.infer

export const MissedParticipationCountDetailsSchema = type({
  'hotelSuspendedCount?': type('string').describe(
    'The total number of missed participations due to one or more of your hotels being suspended due to price accuracy violations.',
  ),
  'noAvailabilityCount?': type('string').describe(
    'The total number of missed participation due to the hotel/itinerary combination being unavailable, or the traveler was ineligible for the rates. To participate in these auctions, you may need to provide more pricing information.',
  ),
  'noLandingPageCount?': type('string').describe('No landing page matched the user.'),
  'noPriceCount?': type('string').describe(
    'The total number of missed participations due to a price not being offered for the requested itinerary.',
  ),
  'noPriceCountDetails?': NoPriceCountDetailsSchema.describe(
    'The reasons that contributed to the no price count (for example, live pricing not available) and the total count for each reason.',
  ),
  'noTaxBreakdownCount?': type('string').describe(
    'The total number of missed participation due to one or more of your hotels not specifying taxes and fees separately.',
  ),
  'otherReasonCount?': type('string').describe('Hotel did not participate for an unknown reason.'),
  'priceMissingCount?': type('string').describe(
    "The total number of missed participations due to either a price not being present in Google's cache or failing to successfully respond to live pricing. Comprised of the following: * Bandwidth depleted * Cache rate missing * Itinerary blocked * Live pricing not set up * Live pricing timeout * Live pricing error",
  ),
  'priceMissingCountDetails?': PriceMissingCountDetailsSchema.describe(
    'The reasons that contributed to the price missing count.',
  ),
  'priceProblemCount?': type('string').describe(
    'The total number of missed participation due to an issue with the accuracy of the price provided for the itinerary. Comprised of the following: * Hotel suspended * Price unusually high * Price unusually low * Taxes and feeds missing',
  ),
  'priceProblemCountDetails?': PriceProblemCountDetailsSchema.describe(
    'The reasons that contributed to the price problem count.',
  ),
  'priceUnavailableCount?': type('string').describe(
    'The total number of missed participation due to price listed as unavailable (-1) for the requested itinerary. Comprised of the following: * Price unavailable * Participation not likely * Other',
  ),
  'priceUnavailableCountDetails?': PriceUnavailableCountDetailsSchema.describe(
    'The reasons that contributed to the price unavailable count.',
  ),
}).describe('Missed participation count broken down by reason.')

export type MissedParticipationCountDetails = typeof MissedParticipationCountDetailsSchema.infer

export const RatingSchema = type({
  'ratingScale?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Maximum rating possible.',
  ),
  'score?': type('number')
    .atLeast(-3.4028234663852886e38)
    .atMost(3.4028234663852886e38)
    .describe('The rating score. (e.g. 8.5)'),
  'type?': type("'TYPE_UNSPECIFIED' | 'OVERALL'").describe('The type of the rating.'),
}).describe('A rating within a vacation rentals Listing. NEXT ID: 4')

export type Rating = typeof RatingSchema.infer

export const ReviewSchema = type({
  'author?': type('string').describe('The author of the review.'),
  'body?': type('string').describe('The body of the review.'),
  'languageCode?': type('string').describe('Language of the review, such as "en", "de", etc.'),
  'link?': type('string').describe('The url of the review.'),
  'rating?': type(RatingSchema)
    .array()
    .describe(
      'Any ratings associated with this review. This is repeated because reviews can include ratings on different aspects of a listing, e.g. location, cleanliness, etc.',
    ),
  'reviewTime?': type('string').describe('Unix timestamp (in seconds) of the review, in UTC+0.'),
  'title?': type('string').describe('The title of the review, for example: Great three bedrooms.'),
  'type?': type("'UNKNOWN' | 'EDITORIAL' | 'USER'").describe('The type of the review.'),
  'visitTime?': type('string').describe(
    'Unix timestamp (in seconds) of when the stay was, in UTC+0.',
  ),
}).describe('A single review in a VR Listing. NEXT ID: 10')

export type Review = typeof ReviewSchema.infer

export const ParsedListingSchema = type({
  'brand?': type('string').describe(
    'If not empty, it indicates that this listing belongs to a brand of the feed.',
  ),
  'category?': type(LocalizedTextSchema)
    .array()
    .describe('The partner provided category (accommodation type) of the property.'),
  'dataIssueDetail?': type(DataIssueDetailSchema)
    .array()
    .describe('Data issues about this listing'),
  'description?': type(LocalizedTextSchema).array().describe('Description of the property.'),
  'image?': type(ImageSchema).array().describe('Images associated with this listing, localized.'),
  'imprecisionRadiusMeters?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'Represents the accuracy of the location. The listing can be anywhere within the defined circular area.',
  ),
  'isServed?': type('boolean').describe(
    'Whether the listing can be served based on non image data alone.',
  ),
  'listingName?': type(LocalizedTextSchema).array().describe('List of localized names.'),
  'location?': LatLngSchema.describe('Location of listing in lat/lng (degrees).'),
  'partnerListId?': type('string').describe(
    'The list id on partner lec feed, provided by partner.',
  ),
  'regionCode?': type('string').describe('The country code where the listing is located.'),
  'review?': type(ReviewSchema)
    .array()
    .describe(
      'Reviews associated with this listing. Each review proto has a single language attached to it.',
    ),
  'unitAttributes?': type({ '[string]': 'string' }).describe('VR List attribute.'),
}).describe('A parsed listing')

export type ParsedListing = typeof ParsedListingSchema.infer

export const ParticipationResultSchema = type({
  'key?': KeySchema.describe('Key of the result.'),
  'missedParticipationCount?': type('string').describe(
    'The total number of opportunities **not** eligible for the Google Ads auction process. Comprised of the following: * Landing page missing * Price missing * Price problem * Price unavailable * Other',
  ),
  'missedParticipationCountDetails?': MissedParticipationCountDetailsSchema.describe(
    'The reasons that contributed to the missed participation count (for example, no availability) and a total count for each reason.',
  ),
  'opportunityCount?': type('string').describe(
    'For a specific hotel, the total number of opportunities that were available. Opportunities are the total number of instances when a hotel ad could have been displayed to a user.',
  ),
  'participationCount?': type('string').describe(
    'The total number of opportunities for which you were eligible to enter in the Google Ads auction process.',
  ),
  'participationPercent?': type('number').describe(
    'The percentage rate of participation where the number of successfully participated opportunities is divided by the total number of opportunities. For example, if a property was eligible to enter the Google Ads auction 90 times out of 100 opportunities, the participation rate is 90%.',
  ),
  'partnerHotelDisplayName?': type('string').describe(
    "Partner's hotel display name. This field is only populated when the result is aggregated by `partnerHotelId`.",
  ),
}).describe('Represents a result from querying for participation stats for an account.')

export type ParticipationResult = typeof ParticipationResultSchema.infer

export const PriceViewSchema = type({
  'name?': type('string').describe(
    'Resource name in the format `accounts/{account_id}/priceViews/{partner_hotel_id}`.',
  ),
  'perItineraryPrices?': type(HotelPricePerItinerarySchema)
    .array()
    .describe('Price for each itinerary.'),
}).describe('A price view. Covers the Prices functionality in pre-v3.0 API versions.')

export type PriceView = typeof PriceViewSchema.infer

export const PropertyPerformanceResultSchema = type({
  'adsClickCount?': type('string').describe(
    'The total number of ad clicks that were recorded for this result.',
  ),
  'adsClickthroughRate?': type('number').describe(
    'Equal to `ads_click_count` divided by `ads_impression_count`.',
  ),
  'adsImpressionCount?': type('string').describe(
    'The total number of ad impressions that were recorded for this result.',
  ),
  'advanceBookingWindow?': type(
    "'ADVANCE_BOOKING_WINDOW_UNSPECIFIED' | 'ADVANCE_BOOKING_WINDOW_SAME_DAY' | 'ADVANCE_BOOKING_WINDOW_NEXT_DAY' | 'ADVANCE_BOOKING_WINDOW_DAYS_2_TO_7' | 'ADVANCE_BOOKING_WINDOW_DAYS_8_TO_14' | 'ADVANCE_BOOKING_WINDOW_DAYS_15_TO_30' | 'ADVANCE_BOOKING_WINDOW_DAYS_31_TO_60' | 'ADVANCE_BOOKING_WINDOW_DAYS_61_TO_90' | 'ADVANCE_BOOKING_WINDOW_DAYS_91_TO_120' | 'ADVANCE_BOOKING_WINDOW_DAYS_121_TO_150' | 'ADVANCE_BOOKING_WINDOW_DAYS_151_TO_180' | 'ADVANCE_BOOKING_WINDOW_DAYS_OVER_180'",
  ).describe(
    "Difference in days between query date and check-in date in property's local timezone. Only present if `advanceBookingWindow` is specified in `aggregateBy` in the request.",
  ),
  'brand?': type('string').describe(
    'Partner-specified brand for the property. Only present if `brand` is specified in `aggregateBy` in the request.',
  ),
  'clickCount?': type('string').describe(
    'The total number of free booking link clicks that were recorded for this result.',
  ),
  'clickthroughRate?': type('number').describe(
    'Equal to `click_count` divided by `impression_count`.',
  ),
  'date?': DateSchema.describe(
    'A date within the requested date range. Only present if `date` is specified in `aggregateBy` in the request.',
  ),
  'deviceType?': type(
    "'DEVICE_UNSPECIFIED' | 'DEVICE_UNKNOWN' | 'DESKTOP' | 'MOBILE' | 'TABLET'",
  ).describe(
    'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
  ),
  'highIntentUsers?': type('boolean').describe(
    'Whether the user’s query indicated a strong interest in booking. Only present if `highIntentUsers` is specified in `aggregateBy` in the request.',
  ),
  'impressionCount?': type('string').describe(
    'The total number of free booking link impressions that were recorded for this result. This value is rounded to preserve user privacy.',
  ),
  'lengthOfStay?': type(
    "'LENGTH_OF_STAY_UNSPECIFIED' | 'LENGTH_OF_STAY_NIGHTS_1' | 'LENGTH_OF_STAY_NIGHTS_2' | 'LENGTH_OF_STAY_NIGHTS_3' | 'LENGTH_OF_STAY_NIGHTS_4_TO_7' | 'LENGTH_OF_STAY_NIGHTS_8_TO_14' | 'LENGTH_OF_STAY_NIGHTS_15_TO_21' | 'LENGTH_OF_STAY_NIGHTS_22_TO_30' | 'LENGTH_OF_STAY_NIGHTS_OVER_30'",
  ).describe(
    'Number of nights between check-in and check-out dates specified by user. Only present if `lengthOfStay` is specified in `aggregateBy` in the request.',
  ),
  'occupancy?': type(
    "'OCCUPANCY_UNSPECIFIED' | 'OCCUPANCY_1' | 'OCCUPANCY_2' | 'OCCUPANCY_3' | 'OCCUPANCY_4' | 'OCCUPANCY_OVER_4'",
  ).describe(
    'Requested number of people staying at the property. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.',
  ),
  'partnerPropertyDisplayName?': type('string').describe(
    "Partner's property name. Only present if `partnerPropertyDisplayName` is specified in `aggregateBy` in the request.",
  ),
  'partnerPropertyId?': type('string').describe(
    "Partner's property ID. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.",
  ),
  'propertyRegionCode?': type('string').describe(
    'ISO 3116 region code of the country/region of the property. Only present if `propertyRegionCode` is specified in `aggregateBy` in the request',
  ),
  'userRegionCode?': type('string').describe(
    'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
  ),
}).describe('Represents a result from querying for the property performance report for an account.')

export type PropertyPerformanceResult = typeof PropertyPerformanceResultSchema.infer

export const QueryFreeBookingLinksReportResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
  ),
  'results?': type(FreeBookingLinksResultSchema)
    .array()
    .describe('The list of results that match the query.'),
}).describe(
  '**DEPRECATED:** Use `QueryPropertyPerformanceReportResponse` with `PropertyPerformanceReportService` instead. Response message for FreeBookingLinksReportService.QueryFreeBookingLinksReport.',
)

export type QueryFreeBookingLinksReportResponse =
  typeof QueryFreeBookingLinksReportResponseSchema.infer

export const QueryParticipationReportResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Pagination token used to retrieve the next page of results.',
  ),
  'results?': type(ParticipationResultSchema)
    .array()
    .describe('The list of results that matches the query.'),
}).describe('Response message for ParticipationReportService.QueryParticipationReport.')

export type QueryParticipationReportResponse = typeof QueryParticipationReportResponseSchema.infer

export const QueryPropertyPerformanceReportResponseSchema = type({
  'nextPageToken?': type('string').describe(
    'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
  ),
  'results?': type(PropertyPerformanceResultSchema)
    .array()
    .describe('The list of results that match the query.'),
}).describe('Response message for PropertyPerformanceReportService.QueryPropertyPerformanceReport.')

export type QueryPropertyPerformanceReportResponse =
  typeof QueryPropertyPerformanceReportResponseSchema.infer

export const SetLiveOnGoogleRequestSchema = type({
  'liveOnGoogle?': type('boolean').describe(
    'Required. Whether the property will show on Google. When true, Google will show the properties if their integration is complete and the property is available. When false, Google will never show the properties.',
  ),
  'partnerHotelIds?': type('string[]').describe(
    'Required. Identifies the properties to update with the liveOnGoogle setting.',
  ),
}).describe('Request message for HotelService.SetLiveOnGoogle.')

export type SetLiveOnGoogleRequest = typeof SetLiveOnGoogleRequestSchema.infer

export const SetLiveOnGoogleResponseSchema = type({
  'failedHotelIds?': type('string[]').describe(
    'Identifies properties that Google could not update.',
  ),
  'updatedHotelIds?': type('string[]').describe('Identifies the updated properties.'),
}).describe('Response message for HotelService.SetLiveOnGoogle.')

export type SetLiveOnGoogleResponse = typeof SetLiveOnGoogleResponseSchema.infer

export const SummarizeHotelViewsResponseSchema = type({
  'lastFeedSubmissionTime?': type('string').describe(
    'Timestamp of the last hotel feed submission.',
  ),
  'lastManifestUpdateTime?': type('string').describe(
    'Timestamp of the last hotel manifest update.',
  ),
  'liveOnGooglePropertyCount?': type('string').describe(
    'The number of properties that are Live on Google.',
  ),
  'matchedPropertyCount?': type('string').describe(
    "The number of properties that match Google's manifest.",
  ),
  'overclusteredPropertyCount?': type('string').describe(
    'The number of hotels that are considered overclustered.',
  ),
  'overclusteredPropertyWithErrorsCount?': type('string').describe(
    'The number of overclustered properties that have data-related errors.',
  ),
  'unmatchedPropertyCount?': type('string').describe(
    'The number of properties that are considered unmatched.',
  ),
  'unmatchedPropertyWithErrorsCount?': type('string').describe(
    'The number of unmatched properties that have data-related errors.',
  ),
}).describe('Response message for HotelViewService.SummarizeHotelViews.')

export type SummarizeHotelViewsResponse = typeof SummarizeHotelViewsResponseSchema.infer

export const SummarizePriceAccuracyResponseSchema = type({
  'currentBookOnGoogleScore?': type(
    "'PRICE_ACCURACY_STATE_UNSPECIFIED' | 'PRICE_ACCURACY_STATE_UNKNOWN' | 'EXCELLENT' | 'GOOD' | 'POOR' | 'AT_RISK' | 'FAILED'",
  ).describe('The current Book on Google price accuracy score.'),
  'currentOverallScore?': type(
    "'PRICE_ACCURACY_STATE_UNSPECIFIED' | 'PRICE_ACCURACY_STATE_UNKNOWN' | 'EXCELLENT' | 'GOOD' | 'POOR' | 'AT_RISK' | 'FAILED'",
  ).describe('The current price accuracy score combining both website and Book on Google scores.'),
  'currentScore?': type(
    "'PRICE_ACCURACY_STATE_UNSPECIFIED' | 'PRICE_ACCURACY_STATE_UNKNOWN' | 'EXCELLENT' | 'GOOD' | 'POOR' | 'AT_RISK' | 'FAILED'",
  ).describe(
    "The current price accuracy score. Contains the same value as `current_website_score`. For clarity, use either `current_website_score` or 'current_overall_score` depending upon which is needed.",
  ),
  'currentWebsiteScore?': type(
    "'PRICE_ACCURACY_STATE_UNSPECIFIED' | 'PRICE_ACCURACY_STATE_UNKNOWN' | 'EXCELLENT' | 'GOOD' | 'POOR' | 'AT_RISK' | 'FAILED'",
  ).describe('The current website price accuracy score.'),
  'predictedBookOnGoogleScore?': type(
    "'PRICE_ACCURACY_STATE_UNSPECIFIED' | 'PRICE_ACCURACY_STATE_UNKNOWN' | 'EXCELLENT' | 'GOOD' | 'POOR' | 'AT_RISK' | 'FAILED'",
  ).describe('The predicted Book on Google price accuracy score.'),
  'predictedOverallScore?': type(
    "'PRICE_ACCURACY_STATE_UNSPECIFIED' | 'PRICE_ACCURACY_STATE_UNKNOWN' | 'EXCELLENT' | 'GOOD' | 'POOR' | 'AT_RISK' | 'FAILED'",
  ).describe(
    'The predicted price accuracy score combining both website and Book on Google scores.',
  ),
  'predictedScore?': type(
    "'PRICE_ACCURACY_STATE_UNSPECIFIED' | 'PRICE_ACCURACY_STATE_UNKNOWN' | 'EXCELLENT' | 'GOOD' | 'POOR' | 'AT_RISK' | 'FAILED'",
  ).describe(
    "The predicted price accuracy score. Contains the same value as `predicted_website_score`. For clarity, use either `predicted_website_score` or 'predicted_overall_score` depending upon which is needed.",
  ),
  'predictedWebsiteScore?': type(
    "'PRICE_ACCURACY_STATE_UNSPECIFIED' | 'PRICE_ACCURACY_STATE_UNKNOWN' | 'EXCELLENT' | 'GOOD' | 'POOR' | 'AT_RISK' | 'FAILED'",
  ).describe('The predicted website price accuracy score.'),
  'updateTime?': type('string').describe('The update timestamp for the current score.'),
}).describe('Response message for PriceAccuracyViewService.SummarizePriceAccuracy.')

export type SummarizePriceAccuracyResponse = typeof SummarizePriceAccuracyResponseSchema.infer

export const ValidateReconciliationReportResponseSchema = type({
  'issues?': type(ReconciliationReportValidationIssueSchema)
    .array()
    .describe('Issues that were encountered when validating the file.'),
  'successfulRecordCount?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of commission records that were successfully validated.'),
}).describe('Response message for ReconciliationReportService.ValidateReconciliationReport.')

export type ValidateReconciliationReportResponse =
  typeof ValidateReconciliationReportResponseSchema.infer

export const VerifyListingsRequestSchema = type({
  'xmlListing?': type('string').describe(
    'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
  ),
}).describe('Request message for VRPartnerListingVerificationService.VerifyPartnerListings.')

export type VerifyListingsRequest = typeof VerifyListingsRequestSchema.infer

export const VerifyListingsResponseSchema = type({
  'parsedListing?': ParsedListingSchema.describe('The parsed listing output.'),
}).describe('Response message for VRPartnerListingVerificationService.VerifyPartnerListings.')

export type VerifyListingsResponse = typeof VerifyListingsResponseSchema.infer

export const XgafvParamsSchema = type("'1' | '2'")
export const AccessTokenParamsSchema = type('string')
export const AltParamsSchema = type("'json' | 'media' | 'proto'")
export const CallbackParamsSchema = type('string')
export const FieldsParamsSchema = type('string')
export const KeyParamsSchema = type('string')
export const OauthTokenParamsSchema = type('string')
export const PrettyPrintParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const QuotaUserParamsSchema = type('string')
export const UploadTypeParamsSchema = type('string')
export const UploadProtocolParamsSchema = type('string')

export const postV3AccountHotelsSetLiveOnGoogleHandler = defineHandler({
  param: { '~standard': type({ account: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': SetLiveOnGoogleRequestSchema['~standard'] },
  response: { '~standard': SetLiveOnGoogleResponseSchema['~standard'] },
})

export const getV3NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'includeMatchedPrices?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'includeNonScoring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'includePixels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ReconciliationReportSchema['~standard'] },
})

export const deleteV3NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': EmptySchema['~standard'] },
})

export const patchV3NameHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'allowMissing?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'updateMask?': 'string',
    })['~standard'],
  },
  json: { '~standard': BrandSchema['~standard'] },
  response: { '~standard': BrandSchema['~standard'] },
})

export const getV3NameFreeBookingLinksReportViewsQueryHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'aggregateBy?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': QueryFreeBookingLinksReportResponseSchema['~standard'] },
})

export const getV3NameParticipationReportViewsQueryHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'aggregateBy?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': QueryParticipationReportResponseSchema['~standard'] },
})

export const getV3NamePropertyPerformanceReportViewsQueryHandler = defineHandler({
  param: { '~standard': type({ name: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'aggregateBy?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': QueryPropertyPerformanceReportResponseSchema['~standard'] },
})

export const getV3ParentAccountLinksHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListAccountLinksResponseSchema['~standard'] },
})

export const postV3ParentAccountLinksHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': AccountLinkSchema['~standard'] },
  response: { '~standard': AccountLinkSchema['~standard'] },
})

export const getV3ParentBrandsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListBrandsResponseSchema['~standard'] },
})

export const postV3ParentBrandsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'brandId?': 'string',
    })['~standard'],
  },
  json: { '~standard': BrandSchema['~standard'] },
  response: { '~standard': BrandSchema['~standard'] },
})

export const getV3ParentHotelViewsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'filter?': 'string',
      'pageSize?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'pageToken?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListHotelViewsResponseSchema['~standard'] },
})

export const getV3ParentHotelViewsSummarizeHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SummarizeHotelViewsResponseSchema['~standard'] },
})

export const getV3ParentIconsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListIconsResponseSchema['~standard'] },
})

export const postV3ParentIconsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': IconSchema['~standard'] },
  response: { '~standard': IconSchema['~standard'] },
})

export const postV3ParentListingsVerifyHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': VerifyListingsRequestSchema['~standard'] },
  response: { '~standard': VerifyListingsResponseSchema['~standard'] },
})

export const getV3ParentPriceAccuracyViewsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPriceAccuracyViewsResponseSchema['~standard'] },
})

export const getV3ParentPriceAccuracyViewsSummarizeHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': SummarizePriceAccuracyResponseSchema['~standard'] },
})

export const getV3ParentPriceCoverageViewsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListPriceCoverageViewsResponseSchema['~standard'] },
})

export const getV3ParentPriceCoverageViewsLatestHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  response: { '~standard': PriceCoverageViewSchema['~standard'] },
})

export const getV3ParentReconciliationReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
      'endDate?': 'string',
      'startDate?': 'string',
    })['~standard'],
  },
  response: { '~standard': ListReconciliationReportsResponseSchema['~standard'] },
})

export const postV3ParentReconciliationReportsHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReconciliationReportSchema['~standard'] },
  response: { '~standard': CreateReconciliationReportResponseSchema['~standard'] },
})

export const postV3ParentReconciliationReportsValidateHandler = defineHandler({
  param: { '~standard': type({ parent: 'string' })['~standard'] },
  query: {
    '~standard': type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    })['~standard'],
  },
  json: { '~standard': ReconciliationReportSchema['~standard'] },
  response: { '~standard': ValidateReconciliationReportResponseSchema['~standard'] },
})
