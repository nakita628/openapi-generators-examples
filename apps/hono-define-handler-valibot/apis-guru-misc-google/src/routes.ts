import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const HotelListSchema = v.pipe(
  v.partial(
    v.object({ partnerHotelIds: v.pipe(v.array(v.string()), v.description('Hotel IDs.')) }),
  ),
  v.description(
    'The properties in the Hotel Center account that can be managed with the Google Ads account.',
  ),
)

export type HotelList = v.InferOutput<typeof HotelListSchema>

export const AccountLinkTargetSchema = v.pipe(
  v.partial(
    v.object({
      allHotels: v.pipe(
        v.boolean(),
        v.description(
          'True if all properties under the Hotel Center account are made available to the account link. The default is `false`.',
        ),
      ),
      hotelList: v.pipe(
        HotelListSchema,
        v.description('List of properties that is made available to the account link.'),
      ),
    }),
  ),
  v.description(
    'Defines whether all properties or a subset of properties in the Hotel Center account can be managed with the linked Google Ads account. If a subset, the specific properties are specified.',
  ),
)

export type AccountLinkTarget = v.InferOutput<typeof AccountLinkTargetSchema>

export const AccountLinkSchema = v.pipe(
  v.partial(
    v.object({
      accountLinkTarget: v.pipe(
        AccountLinkTargetSchema,
        v.description(
          'Required for CREATE requests. The properties in the Hotel Center account that can be managed using the linked Google Ads account.',
        ),
      ),
      googleAdsCustomerName: v.pipe(
        v.string(),
        v.description(
          'Required for CREATE requests. The value representing the Google Ads customer ID in the format `customers/{google_ads_customer_id}`. For example: `customers/0123456789`. Note that the `googleAdsCustomerName` field is not returned in responses to GET requests.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'The resource name for the account link in the format `accounts/{account_id}/accountLinks/{account_link_id}`.',
        ),
      ),
      status: v.pipe(
        v.picklist([
          'ACCOUNT_LINK_STATUS_UNSPECIFIED',
          'ACCOUNT_LINK_STATUS_UNKNOWN',
          'REQUESTED_FROM_HOTEL_CENTER',
          'REQUESTED_FROM_GOOGLE_ADS',
          'APPROVED',
        ]),
        v.description('The current status of the account link.'),
      ),
    }),
  ),
  v.description(
    'An account link. Represents the link between a Google Ads customer and a Hotel Ads (Hotel Center) account. An account link defines the set of hotels under the Hotel Center account that is linked to the Google Ads customer.',
  ),
)

export type AccountLink = v.InferOutput<typeof AccountLinkSchema>

export const LocalizedTextSchema = v.pipe(
  v.partial(
    v.object({
      languageCode: v.pipe(
        v.string(),
        v.description(
          'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
        ),
      ),
      text: v.pipe(
        v.string(),
        v.description("Localized string in the language corresponding to `language_code' below."),
      ),
    }),
  ),
  v.description('Localized variant of a text in a particular language.'),
)

export type LocalizedText = v.InferOutput<typeof LocalizedTextSchema>

export const DisplayNameDisapprovalReasonSchema = v.pipe(
  v.partial(
    v.object({
      disapprovalReason: v.pipe(
        v.picklist([
          'DISAPPROVAL_REASON_UNSPECIFIED',
          'PUNCTUATION',
          'MARKETING_LANGUAGE',
          'LANDING_PAGE_NOT_MATCHED',
        ]),
        v.description('Disapproval reason.'),
      ),
      languageCode: v.pipe(v.string(), v.description('Language of the disapproved display name.')),
    }),
  ),
  v.description('Disapproval reason of the display name in a specific language.'),
)

export type DisplayNameDisapprovalReason = v.InferOutput<typeof DisplayNameDisapprovalReasonSchema>

export const BrandSchema = v.pipe(
  v.partial(
    v.object({
      activeDisplayNames: v.pipe(
        v.array(LocalizedTextSchema),
        v.description(
          "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
        ),
        v.metadata({ readOnly: true }),
      ),
      activeIcon: v.pipe(
        v.string(),
        v.description(
          "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
        ),
        v.metadata({ readOnly: true }),
      ),
      activeIconUri: v.pipe(
        v.string(),
        v.description(
          'Output only. URL of the active icon, only present when the icon has been approved.',
        ),
        v.metadata({ readOnly: true }),
      ),
      displayNameDisapprovalReason: v.pipe(
        v.array(DisplayNameDisapprovalReasonSchema),
        v.description(
          "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
        ),
        v.metadata({ readOnly: true }),
      ),
      displayNameState: v.pipe(
        v.picklist(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED']),
        v.description(
          "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
        ),
        v.metadata({ readOnly: true }),
      ),
      displayNames: v.pipe(
        v.array(LocalizedTextSchema),
        v.description(
          "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
        ),
      ),
      icon: v.pipe(
        v.string(),
        v.description(
          "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
        ),
      ),
      iconDisapprovalReasons: v.pipe(
        v.array(
          v.picklist([
            'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
            'NOT_LIKE_SITE',
            'OFFENSIVE',
            'LOW_QUALITY',
            'ANIMATED',
            'BAD_BACKGROUND',
            'TEXT_TOO_SMALL',
          ]),
        ),
        v.description(
          "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
        ),
        v.metadata({ readOnly: true }),
      ),
      iconState: v.pipe(
        v.picklist(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED']),
        v.description(
          "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
        ),
        v.metadata({ readOnly: true }),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          "Output only. The resource name for the brand in the format `accounts/{account_id}/brands/{brand_id}`. The `brand_id` corresponds to the partner's brand identifier used for landing page matching and the property-level brand identifier. A default brand is applied to properties that do not have a brand. The `brand_id` of the default brand is `NO_BRAND_ID`. It can be fetched and updated like any configured brand.",
        ),
        v.metadata({ readOnly: true }),
      ),
      propertyCount: v.pipe(
        v.string(),
        v.description('Output only. The number of properties with the corresponding brand ID.'),
        v.metadata({ readOnly: true }),
      ),
      submittedDisplayNames: v.pipe(
        v.array(LocalizedTextSchema),
        v.description(
          "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
        ),
        v.metadata({ readOnly: true }),
      ),
      submittedIcon: v.pipe(
        v.string(),
        v.description(
          "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
        ),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description(
    'Brand-level icon and display name configuration. Once approved, the icon and display name appear in the search results for properties that the partner has assigned to this brand.',
  ),
)

export type Brand = v.InferOutput<typeof BrandSchema>

export const ReconciliationReportValidationIssueSchema = v.pipe(
  v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description(
          'Text description of the issue, typically including what was seen and why it was invalid.',
        ),
      ),
      fieldName: v.pipe(
        v.string(),
        v.description(
          'Name of the invalid field. If no field name is given, this issue applies to the whole line (or file).',
        ),
      ),
      lineNum: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The line number on which the issue was detected. If this field is 0, the issue applies to the whole file.',
        ),
      ),
    }),
  ),
  v.description('Represents an issue encountered when validating a reconciliation report.'),
)

export type ReconciliationReportValidationIssue = v.InferOutput<
  typeof ReconciliationReportValidationIssueSchema
>

export const ReconciliationReportSchema = v.pipe(
  v.partial(
    v.object({
      contents: v.pipe(
        v.string(),
        v.description(
          'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
        ),
      ),
      fileName: v.pipe(
        v.string(),
        v.description('Required. Desired filename of the reconciliation report.'),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
        ),
      ),
    }),
  ),
  v.description(
    'Reconciliation report (Hotel Ads only). Covers the Reconciliation Reports functionality in pre-v3.0 API versions. Lets you see the status, validate, and upload your Commissions reconciliation reports. This only applies if you are in the Google Hotel Ads Commissions Program (GHACP). For more information about working with reconciliation reports in Hotel Center, refer to [Reconciliation reports](//support.google.com/hotelprices/answer/7019060#sending).',
  ),
)

export type ReconciliationReport = v.InferOutput<typeof ReconciliationReportSchema>

export const CreateReconciliationReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.pipe(
        v.array(ReconciliationReportValidationIssueSchema),
        v.description('Issues that were encountered when validating the file.'),
      ),
      reconciliationReport: v.pipe(
        ReconciliationReportSchema,
        v.description(
          'Resource name of the new reconciliation report. The format is `accounts/{account_id}`.',
        ),
      ),
      successfulRecordCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of commission records that were successfully saved.'),
      ),
    }),
  ),
  v.description('Response message for ReconciliationReportService.CreateReconciliationReport.'),
)

export type CreateReconciliationReportResponse = v.InferOutput<
  typeof CreateReconciliationReportResponseSchema
>

export const DataIssueDetailSchema = v.pipe(
  v.partial(
    v.object({
      dataIssueSeverity: v.pipe(
        v.picklist(['DATA_ISSUE_SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO']),
        v.description('The severity of the data issue.'),
      ),
      dataIssueType: v.pipe(
        v.picklist([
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
        v.description('The type of the data issue.'),
      ),
      isSelfResolving: v.pipe(
        v.boolean(),
        v.description(
          'Whether or not the issue is self-resolving. If true, the issue is expected to resolve itself. If false or not set, action is needed to resolve the issue. Refer to documentation on the data issue’s type for further information.',
        ),
      ),
    }),
  ),
  v.description('Details on a data issue in the listing.'),
)

export type DataIssueDetail = v.InferOutput<typeof DataIssueDetailSchema>

export const DateSchema = v.pipe(
  v.partial(
    v.object({
      day: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
        ),
      ),
      month: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
        ),
      ),
      year: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const EmptySchema = v.pipe(
  v.partial(v.object({})),
  v.description(
    'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  ),
)

export type Empty = v.InferOutput<typeof EmptySchema>

export const FreeBookingLinksResultSchema = v.pipe(
  v.partial(
    v.object({
      clickCount: v.pipe(
        v.string(),
        v.description('The total number of clicks that were recorded for this result.'),
      ),
      date: v.pipe(
        DateSchema,
        v.description(
          'A date within the requested date range. Only present if `date` is specified in `aggregateBy` in the request.',
        ),
      ),
      deviceType: v.pipe(
        v.picklist(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET']),
        v.description(
          'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
        ),
      ),
      partnerHotelDisplayName: v.pipe(
        v.string(),
        v.description(
          "Partner's hotel name. Only present if `partnerHotelDisplayName` is specified in `aggregateBy` in the request.",
        ),
      ),
      partnerHotelId: v.pipe(
        v.string(),
        v.description(
          "Partner's hotel ID. Only present if `partnerHotelId` is specified in `aggregateBy` in the request.",
        ),
      ),
      userRegionCode: v.pipe(
        v.string(),
        v.description(
          'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
        ),
      ),
    }),
  ),
  v.description(
    '**DEPRECATED:** Use `PropertyPerformanceResult` with `PropertyPerformanceReportService` instead. Represents a result from querying for free booking link stats for an account.',
  ),
)

export type FreeBookingLinksResult = v.InferOutput<typeof FreeBookingLinksResultSchema>

export const HotelPricePerItinerarySchema = v.pipe(
  v.partial(
    v.object({
      checkinDate: v.pipe(DateSchema, v.description('Check-in date.')),
      currencyCode: v.pipe(v.string(), v.description('Currency for `price`, `taxes`, and `fees`.')),
      fees: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Fees for this itinerary.'),
      ),
      lengthOfStayDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of nights for the itinerary.'),
      ),
      price: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Hotel price for this itinerary.'),
      ),
      taxes: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Taxes for this itinerary.'),
      ),
      updateTime: v.pipe(v.string(), v.description('Update timestamp for this hotel price.')),
    }),
  ),
  v.description('Hotel price for a given itinerary.'),
)

export type HotelPricePerItinerary = v.InferOutput<typeof HotelPricePerItinerarySchema>

export const HotelViewSchema = v.pipe(
  v.partial(
    v.object({
      dataIssueDetail: v.pipe(
        v.array(DataIssueDetailSchema),
        v.description(
          'The type and severity of each data quality issue in the feed. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
        ),
      ),
      dataIssues: v.pipe(
        v.array(
          v.picklist([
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
        ),
        v.description(
          'DEPRECATED. Indicates that the hotel has data quality issues. The value of this field indicates the type of error. This has been replaced with the data_issue_detail field. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
        ),
      ),
      googleClusterId: v.pipe(
        v.string(),
        v.description('The Google Maps identifier for the hotel.'),
      ),
      googleHotelDisplayName: v.pipe(v.string(), v.description("Google's hotel name.")),
      googleHotelId: v.pipe(v.string(), v.description("Google's canonical ID for the hotel.")),
      liveOnGoogle: v.pipe(
        v.boolean(),
        v.description(
          "Optional. Whether the hotel appears in Google's hotel booking links. Declaration & behavior to get detection of presence/absence in JSON conversion.",
        ),
      ),
      matchStatus: v.pipe(
        v.picklist([
          'MATCH_STATUS_UNSPECIFIED',
          'MATCH_STATUS_UNKNOWN',
          'NOT_MATCHED',
          'MATCHED',
          'MAP_OVERLAP',
        ]),
        v.description('Current matching status of the hotel.'),
      ),
      overclusteredPartnerHotelIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Other hotels with which the hotel is overclustered. If your feed contains overclustered hotels, update the feed and resubmit it. To do this, you can use the manual match tool.',
        ),
      ),
      partnerHotelDisplayName: v.pipe(v.string(), v.description("Partner's hotel name.")),
      partnerHotelId: v.pipe(
        v.string(),
        v.description(
          'The unique ID of the hotel that the partner provides in their Hotel List Feed.',
        ),
      ),
      primaryOverclusteredPartnerHotelId: v.pipe(
        v.string(),
        v.description('The primary hotel in the overclustered set.'),
      ),
      propertyDetails: v.pipe(
        v.string(),
        v.description(
          'Optional. A URL to the property on Google. Only available for properties that are listed.',
        ),
      ),
    }),
  ),
  v.description('A hotel view.'),
)

export type HotelView = v.InferOutput<typeof HotelViewSchema>

export const IconSchema = v.pipe(
  v.partial(
    v.object({
      disapprovalReasons: v.pipe(
        v.array(
          v.picklist([
            'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
            'NOT_LIKE_SITE',
            'OFFENSIVE',
            'LOW_QUALITY',
            'ANIMATED',
            'BAD_BACKGROUND',
            'TEXT_TOO_SMALL',
          ]),
        ),
        v.description(
          "Output only. The icon's disapproval reason(s). Only applies to icons with `REJECTED` state.",
        ),
        v.metadata({ readOnly: true }),
      ),
      iconUri: v.pipe(
        v.string(),
        v.description(
          "Output only. The approved icon's Google-hosted URI. Only applies to icons with `APPROVED` state.",
        ),
        v.metadata({ readOnly: true }),
      ),
      imageData: v.pipe(
        v.string(),
        v.description(
          'Required. Input only. The icon contents, which must be in PNG format, or convertible to PNG.',
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description(
          'Required. Output only. The resource name for the icon in the format `accounts/{account_id}/icons/{icon_id}`. Google generates the `icon_id` during the `create` operation. Use the `icon_id` to associate the icon with a brand using the [accounts.brands](/hotels/hotel-prices/api-reference/rest/v3/accounts.brands#resource:-brand) API.',
        ),
        v.metadata({ readOnly: true }),
      ),
      reference: v.pipe(
        v.string(),
        v.description(
          "Optional. Value for tracking the icon. It could be the primary key to your icon in your system, or the icon's filename. Google does not use this value.",
        ),
      ),
      state: v.pipe(
        v.picklist(['STATE_UNSPECIFIED', 'NEW', 'APPROVED', 'REJECTED']),
        v.description("Output only. The icon's current state."),
        v.metadata({ readOnly: true }),
      ),
    }),
  ),
  v.description("Information about a partner's icon."),
)

export type Icon = v.InferOutput<typeof IconSchema>

export const ImageSchema = v.pipe(
  v.partial(
    v.object({
      galleryUri: v.pipe(
        v.array(LocalizedTextSchema),
        v.description('URL that is deeplink to the image in a gallery (or a webpage).'),
      ),
      title: v.pipe(v.array(LocalizedTextSchema), v.description('Title of the image.')),
      uri: v.pipe(
        v.string(),
        v.description('URL that points to the binary image content directly.'),
      ),
    }),
  ),
  v.description(
    'A single image in a VR Listing. Title and gallery URL are stored per locale. NEXT ID: 4',
  ),
)

export type Image = v.InferOutput<typeof ImageSchema>

export const KeySchema = v.pipe(
  v.partial(
    v.object({
      advanceBookingWindow: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of days in advance the user wants to book the itinerary. If `advanceBookingWindow` is not a value of the `aggregateBy` parameter in the request call, then the `advanceBookingWindow` field is not returned in the `Key`.',
        ),
      ),
      checkinDate: v.pipe(
        DateSchema,
        v.description(
          'The check-in date of the itinerary. If `checkinDate` is not a value of the `aggregateBy` parameter in the request call, then the `checkinDate` field is not returned in the `Key`.',
        ),
      ),
      date: v.pipe(
        DateSchema,
        v.description(
          'The date for which you are requesting metrics. If `date` is not a value of the `aggregateBy` parameter in the request call, then the `date` field is not returned in the `Key`.',
        ),
      ),
      deviceType: v.pipe(
        v.picklist(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET']),
        v.description(
          'The user’s device type. If `deviceType` is not a value of the `aggregateBy` parameter in the request call, then the `deviceType` field is not returned in the `Key`.',
        ),
      ),
      hotelRegionCode: v.pipe(
        v.string(),
        v.description(
          'CLDR region code of the country/region of the hotel. If `hotelRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `hotelRegionCode` field is not returned in the `Key`.',
        ),
      ),
      lengthOfStayDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of nights for the itinerary. If `lengthOfStayDays` is not a value of the `aggregateBy` parameter in the request call, then the `lengthOfStayDays` field is not returned in the `Key`.',
        ),
      ),
      occupancy: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total occupancy of the itinerary. If `occupancy` is not a value of the `aggregateBy` parameter in the request call, then the `occupancy` field is not returned in the `Key`.',
        ),
      ),
      partnerHotelId: v.pipe(
        v.string(),
        v.description(
          "Partner's hotel ID. If `partnerHotelId` is not a value of the `aggregateBy` parameter in the request call, then the `partnerHotelId` field is not returned in the `Key`.",
        ),
      ),
      userRegionCode: v.pipe(
        v.string(),
        v.description(
          'ISO 3116 region code of the country/region of the user. If `userRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `userRegionCode` field is not returned in the `Key`.',
        ),
      ),
    }),
  ),
  v.description('Key of a result.'),
)

export type Key = v.InferOutput<typeof KeySchema>

export const LatLngSchema = v.pipe(
  v.partial(
    v.object({
      latitude: v.pipe(
        v.number(),
        v.description('The latitude in degrees. It must be in the range [-90.0, +90.0].'),
      ),
      longitude: v.pipe(
        v.number(),
        v.description('The longitude in degrees. It must be in the range [-180.0, +180.0].'),
      ),
    }),
  ),
  v.description(
    'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  ),
)

export type LatLng = v.InferOutput<typeof LatLngSchema>

export const ListAccountLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      accountLinks: v.pipe(
        v.array(AccountLinkSchema),
        v.description(
          'A list of all account links associated with the Hotel Center account being queried.',
        ),
      ),
    }),
  ),
  v.description('Response message for AccountLinkService.ListAccountLinks.'),
)

export type ListAccountLinksResponse = v.InferOutput<typeof ListAccountLinksResponseSchema>

export const ListBrandsResponseSchema = v.pipe(
  v.partial(
    v.object({
      brands: v.pipe(
        v.array(BrandSchema),
        v.description(
          'A list of all brands associated with the Hotel Center account being queried.',
        ),
      ),
    }),
  ),
  v.description('Response message for BrandService.ListBrands.'),
)

export type ListBrandsResponse = v.InferOutput<typeof ListBrandsResponseSchema>

export const ListHotelViewsResponseSchema = v.pipe(
  v.partial(
    v.object({
      hotelViews: v.pipe(
        v.array(HotelViewSchema),
        v.description('The list of rows that match the query.'),
      ),
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token used to retrieve the next page of results.'),
      ),
    }),
  ),
  v.description('Response message for HotelViewService.ListHotelViews.'),
)

export type ListHotelViewsResponse = v.InferOutput<typeof ListHotelViewsResponseSchema>

export const ListIconsResponseSchema = v.pipe(
  v.partial(
    v.object({
      icons: v.pipe(
        v.array(IconSchema),
        v.description('A list of all icons associated with the queried partner account.'),
      ),
    }),
  ),
  v.description('Response message for IconService.ListIcons.'),
)

export type ListIconsResponse = v.InferOutput<typeof ListIconsResponseSchema>

export const PriceRecordSchema = v.pipe(
  v.partial(
    v.object({
      basePrice: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Base price.'),
      ),
      currencyCode: v.pipe(v.string(), v.description('ISO 4217 currency code.')),
      taxesAndFees: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('Taxes and fees.'),
      ),
      time: v.pipe(v.string(), v.description('Timestamp of this price record.')),
    }),
  ),
  v.description('A price record.'),
)

export type PriceRecord = v.InferOutput<typeof PriceRecordSchema>

export const PriceAccuracyRowSchema = v.pipe(
  v.partial(
    v.object({
      adultOccupancy: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of adults in the occupancy details of the validation query.'),
      ),
      affectsScore: v.pipe(
        v.boolean(),
        v.description(
          'True if this row affects the placement of a price. This field has been renamed to “Affects placement” in Hotel Center.',
        ),
      ),
      cachedPriceRecord: v.pipe(PriceRecordSchema, v.description('Price as advertised.')),
      checkinDate: v.pipe(DateSchema, v.description('Check-in date.')),
      childOccupancy: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of children in the occupancy details of the validation query.'),
      ),
      correctionTime: v.pipe(
        v.string(),
        v.description('Time at which an incorrect price is updated to a correct price.'),
      ),
      deviceType: v.pipe(
        v.picklist(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET']),
        v.description("The user's device type."),
      ),
      fetchedPriceRecord: v.pipe(
        PriceRecordSchema,
        v.description('Price as read from the partner website.'),
      ),
      finalDomain: v.pipe(
        v.string(),
        v.description('The domain of the final page from which prices are read.'),
      ),
      hotel: v.pipe(v.string(), v.description('Partner-defined hotel ID.')),
      hotelCountryCode: v.pipe(
        v.string(),
        v.description('The country of the hotel (based on address).'),
      ),
      lengthOfStayDays: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Length of stay.'),
      ),
      mismatchReason: v.pipe(
        v.picklist([
          'MISMATCH_REASON_UNSPECIFIED',
          'MISMATCH_REASON_UNKNOWN',
          'TAX_MISMATCH',
          'ROOM_UNAVAILABLE',
          'SITE_ERROR',
          'PRICE_FEED_DELAYED',
          'DISCOUNT_MISSING',
          'INCORRECT_DISCOUNT_VALUE',
          'WRONG_ITINERARY',
        ]),
        v.description("The reason why the fetched price didn't match the cached price."),
      ),
      rateRuleId: v.pipe(
        v.string(),
        v.description('The rate rule of the advertised price for non-public rates.'),
      ),
      signalSource: v.pipe(
        v.picklist(['SIGNAL_SOURCE_UNSPECIFIED', 'SIGNAL_SOURCE_UNKNOWN', 'FETCHED', 'PIXEL']),
        v.description('Source of the price accuracy signal.'),
      ),
      url: v.pipe(v.string(), v.description('Initial URL visited on the partner website.')),
      userRegionCode: v.pipe(v.string(), v.description("The user's region.")),
    }),
  ),
  v.description('A price accuracy row.'),
)

export type PriceAccuracyRow = v.InferOutput<typeof PriceAccuracyRowSchema>

export const PriceAccuracyViewSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name should be in the format `accounts/{account_id}/priceAccuracyViews/{report_date}`.',
        ),
      ),
      results: v.pipe(
        v.array(PriceAccuracyRowSchema),
        v.description('The list of rows that match the query.'),
      ),
    }),
  ),
  v.description(
    'A price accuracy view. Covers the price accuracy reports functionality in pre-v3.0 API versions. For more information, refer to [Price Accuracy report](https://support.google.com/hotelprices/answer/6318506).',
  ),
)

export type PriceAccuracyView = v.InferOutput<typeof PriceAccuracyViewSchema>

export const ListPriceAccuracyViewsResponseSchema = v.pipe(
  v.partial(
    v.object({
      priceAccuracyViews: v.pipe(
        v.array(PriceAccuracyViewSchema),
        v.description('The list of rows that match the query.'),
      ),
    }),
  ),
  v.description('Response message for PriceAccuracyViewService.ListPriceAccuracyViews.'),
)

export type ListPriceAccuracyViewsResponse = v.InferOutput<
  typeof ListPriceAccuracyViewsResponseSchema
>

export const PriceCoverageBucketSchema = v.pipe(
  v.partial(
    v.object({
      advanceBookingWindowRange: v.pipe(
        v.picklist([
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
        ]),
        v.description('Advance booking window range.'),
      ),
      availablePriceCount: v.pipe(
        v.string(),
        v.description(
          'Number of prices for this advance booking window bucket and length of stay bucket.',
        ),
      ),
      lengthOfStayRange: v.pipe(
        v.picklist([
          'LENGTH_OF_STAY_RANGE_UNSPECIFIED',
          'LENGTH_OF_STAY_RANGE_UNKNOWN',
          'LENGTH_OF_STAY_1_TO_7',
          'LENGTH_OF_STAY_8_TO_14',
          'LENGTH_OF_STAY_15_TO_30',
        ]),
        v.description('Length of stay range.'),
      ),
      priceCoveragePercent: v.pipe(
        v.number(),
        v.description(
          'The percent of itineraries for which you have coverage for this advance booking window bucket and length of stay bucket.',
        ),
      ),
    }),
  ),
  v.description('Coverage stats for one combination of advance booking window and length of stay.'),
)

export type PriceCoverageBucket = v.InferOutput<typeof PriceCoverageBucketSchema>

export const PriceCoverageViewSchema = v.pipe(
  v.partial(
    v.object({
      calculationDate: v.pipe(
        DateSchema,
        v.description('The date on which the calculations were made.'),
      ),
      matchedPropertyCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The total number of properties that have prices for the given itineraries.'),
      ),
      priceCoverageBinaryPercent: v.pipe(
        v.number(),
        v.description(
          'The ratio between the number of hotels which have at least one price for the calculation period and `matched_property_count`.',
        ),
      ),
      priceCoverageBuckets: v.pipe(
        v.array(PriceCoverageBucketSchema),
        v.description(
          'Price coverage stats for combinations of advance booking window and length of stay ranges.',
        ),
      ),
      priceCoveragePercent: v.pipe(
        v.number(),
        v.description(
          'The overall price coverage for an account. This value is the ratio between the number of hotel prices for the calculation booking window and length of stay range divided by the number of all possible prices, which is `matched_property_count` times 330 (for advance book window) times 30 (for length of stay).',
        ),
      ),
    }),
  ),
  v.description(
    'A price coverage view. Covers the `price_coverage_stats` Scorecard functionality in pre-v3.0 API versions. For more information, refer to Price Coverage for Push and Hint partners.',
  ),
)

export type PriceCoverageView = v.InferOutput<typeof PriceCoverageViewSchema>

export const ListPriceCoverageViewsResponseSchema = v.pipe(
  v.partial(
    v.object({
      priceCoverageViews: v.pipe(
        v.array(PriceCoverageViewSchema),
        v.description('Hotel price coverage stats.'),
      ),
    }),
  ),
  v.description('Response message for PriceCoverageViewService.ListPriceCoverageViews.'),
)

export type ListPriceCoverageViewsResponse = v.InferOutput<
  typeof ListPriceCoverageViewsResponseSchema
>

export const ListReconciliationReportsResponseSchema = v.pipe(
  v.partial(
    v.object({
      reconciliationReports: v.pipe(
        v.array(ReconciliationReportSchema),
        v.description(
          'The list of names of reconciliation reports. Note that the `contents` and `fileName` fields of each `ReconciliationReport` object are not returned by this call.',
        ),
      ),
    }),
  ),
  v.description('Response message for ReconciliationReportService.ListReconciliationReports.'),
)

export type ListReconciliationReportsResponse = v.InferOutput<
  typeof ListReconciliationReportsResponseSchema
>

export const NoPriceCountDetailsSchema = v.pipe(
  v.partial(
    v.object({
      livePricingConfigIssueCount: v.pipe(
        v.string(),
        v.description(
          "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't have live pricing configured for these searches. * You restricted Google from accessing the hotel itinerary in question.",
        ),
      ),
      livePricingNotAvailableCount: v.pipe(
        v.string(),
        v.description(
          'The total number of missed participation due to live pricing being unavailable. Live pricing will not be triggered for certain default itineraries or UIs. In this scenario, partners will need a cached price to participate.',
        ),
      ),
      livePricingNotTriggeredCount: v.pipe(
        v.string(),
        v.description(
          "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't set a bid. * You didn't have a valid landing page. * There weren't enough prices in the cache.",
        ),
      ),
      livePricingOtherReasonCount: v.pipe(
        v.string(),
        v.description('The number of missed participations due to other issues with live pricing.'),
      ),
      livePricingTechnicalIssueCount: v.pipe(
        v.string(),
        v.description(
          'The total number of missed participation due to technical issues with live pricing for any of the following reasons: * You didn’t respond quickly enough and exceeded the response deadline (around 4000 milliseconds). * You returned an error. * Your response was malformed.',
        ),
      ),
    }),
  ),
  v.description(
    'The reasons that contributed to the no price count and the total count for each reason.',
  ),
)

export type NoPriceCountDetails = v.InferOutput<typeof NoPriceCountDetailsSchema>

export const PriceMissingCountDetailsSchema = v.pipe(
  v.partial(
    v.object({
      bandwidthDepletedCount: v.pipe(
        v.string(),
        v.description(
          'No price was cached for this itinerary, and there was no live query quota remaining.',
        ),
      ),
      cacheRateMissingCount: v.pipe(
        v.string(),
        v.description(
          'No price exists in the cache for this itinerary. A live query was not done due to page constraints.',
        ),
      ),
      itineraryBlockedCount: v.pipe(
        v.string(),
        v.description(
          'The itinerary was outside of your basic parameters, so no price was pulled for the itinerary from either live query or cache fill.',
        ),
      ),
      livePricingErrorCount: v.pipe(
        v.string(),
        v.description(
          'No price was cached for this itinerary. A live query did not time out, but your system returned an error.',
        ),
      ),
      livePricingNotSetupCount: v.pipe(
        v.string(),
        v.description(
          'No price was cached for this itinerary, and live query was not configured for this account.',
        ),
      ),
      livePricingTimeoutCount: v.pipe(
        v.string(),
        v.description(
          'No price was cached for this itinerary, and a live query sent to your system timed out.',
        ),
      ),
    }),
  ),
  v.description(
    'The reasons that contributed to the price missing count and the total count for each reason.',
  ),
)

export type PriceMissingCountDetails = v.InferOutput<typeof PriceMissingCountDetailsSchema>

export const PriceProblemCountDetailsSchema = v.pipe(
  v.partial(
    v.object({
      hotelSuspendedCount: v.pipe(
        v.string(),
        v.description(
          'The hotel was suspended. This may be due to persistent problems in areas such as incorrect taxes and fees.',
        ),
      ),
      priceUnusuallyHighCount: v.pipe(
        v.string(),
        v.description(
          'The price given for this itinerary seemed oddly high compared to regional trends.',
        ),
      ),
      priceUnusuallyLowCount: v.pipe(
        v.string(),
        v.description(
          'The price given for this itinerary seemed oddly low compared to regional trends.',
        ),
      ),
      taxesAndFeesMissingCount: v.pipe(
        v.string(),
        v.description('Taxes and fees were missing from pricing.'),
      ),
    }),
  ),
  v.description(
    'The reasons that contributed to the price problem count and the total count for each reason.',
  ),
)

export type PriceProblemCountDetails = v.InferOutput<typeof PriceProblemCountDetailsSchema>

export const PriceUnavailableCountDetailsSchema = v.pipe(
  v.partial(
    v.object({
      participationNotLikelyCount: v.pipe(
        v.string(),
        v.description(
          'No price was cached for this itinerary, and no live query was done because your server usually tells us the hotel is unavailable or sold out.',
        ),
      ),
      priceUnavailableCount: v.pipe(
        v.string(),
        v.description(
          "Hotel did not participate because it wasn't available for the itinerary dates.",
        ),
      ),
    }),
  ),
  v.description(
    'The reasons that contributed to the price unavailable count and the total count for each reason.',
  ),
)

export type PriceUnavailableCountDetails = v.InferOutput<typeof PriceUnavailableCountDetailsSchema>

export const MissedParticipationCountDetailsSchema = v.pipe(
  v.partial(
    v.object({
      hotelSuspendedCount: v.pipe(
        v.string(),
        v.description(
          'The total number of missed participations due to one or more of your hotels being suspended due to price accuracy violations.',
        ),
      ),
      noAvailabilityCount: v.pipe(
        v.string(),
        v.description(
          'The total number of missed participation due to the hotel/itinerary combination being unavailable, or the traveler was ineligible for the rates. To participate in these auctions, you may need to provide more pricing information.',
        ),
      ),
      noLandingPageCount: v.pipe(v.string(), v.description('No landing page matched the user.')),
      noPriceCount: v.pipe(
        v.string(),
        v.description(
          'The total number of missed participations due to a price not being offered for the requested itinerary.',
        ),
      ),
      noPriceCountDetails: v.pipe(
        NoPriceCountDetailsSchema,
        v.description(
          'The reasons that contributed to the no price count (for example, live pricing not available) and the total count for each reason.',
        ),
      ),
      noTaxBreakdownCount: v.pipe(
        v.string(),
        v.description(
          'The total number of missed participation due to one or more of your hotels not specifying taxes and fees separately.',
        ),
      ),
      otherReasonCount: v.pipe(
        v.string(),
        v.description('Hotel did not participate for an unknown reason.'),
      ),
      priceMissingCount: v.pipe(
        v.string(),
        v.description(
          "The total number of missed participations due to either a price not being present in Google's cache or failing to successfully respond to live pricing. Comprised of the following: * Bandwidth depleted * Cache rate missing * Itinerary blocked * Live pricing not set up * Live pricing timeout * Live pricing error",
        ),
      ),
      priceMissingCountDetails: v.pipe(
        PriceMissingCountDetailsSchema,
        v.description('The reasons that contributed to the price missing count.'),
      ),
      priceProblemCount: v.pipe(
        v.string(),
        v.description(
          'The total number of missed participation due to an issue with the accuracy of the price provided for the itinerary. Comprised of the following: * Hotel suspended * Price unusually high * Price unusually low * Taxes and feeds missing',
        ),
      ),
      priceProblemCountDetails: v.pipe(
        PriceProblemCountDetailsSchema,
        v.description('The reasons that contributed to the price problem count.'),
      ),
      priceUnavailableCount: v.pipe(
        v.string(),
        v.description(
          'The total number of missed participation due to price listed as unavailable (-1) for the requested itinerary. Comprised of the following: * Price unavailable * Participation not likely * Other',
        ),
      ),
      priceUnavailableCountDetails: v.pipe(
        PriceUnavailableCountDetailsSchema,
        v.description('The reasons that contributed to the price unavailable count.'),
      ),
    }),
  ),
  v.description('Missed participation count broken down by reason.'),
)

export type MissedParticipationCountDetails = v.InferOutput<
  typeof MissedParticipationCountDetailsSchema
>

export const RatingSchema = v.pipe(
  v.partial(
    v.object({
      ratingScale: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Maximum rating possible.'),
      ),
      score: v.pipe(
        v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        v.description('The rating score. (e.g. 8.5)'),
      ),
      type: v.pipe(
        v.picklist(['TYPE_UNSPECIFIED', 'OVERALL']),
        v.description('The type of the rating.'),
      ),
    }),
  ),
  v.description('A rating within a vacation rentals Listing. NEXT ID: 4'),
)

export type Rating = v.InferOutput<typeof RatingSchema>

export const ReviewSchema = v.pipe(
  v.partial(
    v.object({
      author: v.pipe(v.string(), v.description('The author of the review.')),
      body: v.pipe(v.string(), v.description('The body of the review.')),
      languageCode: v.pipe(
        v.string(),
        v.description('Language of the review, such as "en", "de", etc.'),
      ),
      link: v.pipe(v.string(), v.description('The url of the review.')),
      rating: v.pipe(
        v.array(RatingSchema),
        v.description(
          'Any ratings associated with this review. This is repeated because reviews can include ratings on different aspects of a listing, e.g. location, cleanliness, etc.',
        ),
      ),
      reviewTime: v.pipe(
        v.string(),
        v.description('Unix timestamp (in seconds) of the review, in UTC+0.'),
      ),
      title: v.pipe(
        v.string(),
        v.description('The title of the review, for example: Great three bedrooms.'),
      ),
      type: v.pipe(
        v.picklist(['UNKNOWN', 'EDITORIAL', 'USER']),
        v.description('The type of the review.'),
      ),
      visitTime: v.pipe(
        v.string(),
        v.description('Unix timestamp (in seconds) of when the stay was, in UTC+0.'),
      ),
    }),
  ),
  v.description('A single review in a VR Listing. NEXT ID: 10'),
)

export type Review = v.InferOutput<typeof ReviewSchema>

export const ParsedListingSchema = v.pipe(
  v.partial(
    v.object({
      brand: v.pipe(
        v.string(),
        v.description(
          'If not empty, it indicates that this listing belongs to a brand of the feed.',
        ),
      ),
      category: v.pipe(
        v.array(LocalizedTextSchema),
        v.description('The partner provided category (accommodation type) of the property.'),
      ),
      dataIssueDetail: v.pipe(
        v.array(DataIssueDetailSchema),
        v.description('Data issues about this listing'),
      ),
      description: v.pipe(
        v.array(LocalizedTextSchema),
        v.description('Description of the property.'),
      ),
      image: v.pipe(
        v.array(ImageSchema),
        v.description('Images associated with this listing, localized.'),
      ),
      imprecisionRadiusMeters: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'Represents the accuracy of the location. The listing can be anywhere within the defined circular area.',
        ),
      ),
      isServed: v.pipe(
        v.boolean(),
        v.description('Whether the listing can be served based on non image data alone.'),
      ),
      listingName: v.pipe(v.array(LocalizedTextSchema), v.description('List of localized names.')),
      location: v.pipe(LatLngSchema, v.description('Location of listing in lat/lng (degrees).')),
      partnerListId: v.pipe(
        v.string(),
        v.description('The list id on partner lec feed, provided by partner.'),
      ),
      regionCode: v.pipe(
        v.string(),
        v.description('The country code where the listing is located.'),
      ),
      review: v.pipe(
        v.array(ReviewSchema),
        v.description(
          'Reviews associated with this listing. Each review proto has a single language attached to it.',
        ),
      ),
      unitAttributes: v.pipe(v.record(v.string(), v.string()), v.description('VR List attribute.')),
    }),
  ),
  v.description('A parsed listing'),
)

export type ParsedListing = v.InferOutput<typeof ParsedListingSchema>

export const ParticipationResultSchema = v.pipe(
  v.partial(
    v.object({
      key: v.pipe(KeySchema, v.description('Key of the result.')),
      missedParticipationCount: v.pipe(
        v.string(),
        v.description(
          'The total number of opportunities **not** eligible for the Google Ads auction process. Comprised of the following: * Landing page missing * Price missing * Price problem * Price unavailable * Other',
        ),
      ),
      missedParticipationCountDetails: v.pipe(
        MissedParticipationCountDetailsSchema,
        v.description(
          'The reasons that contributed to the missed participation count (for example, no availability) and a total count for each reason.',
        ),
      ),
      opportunityCount: v.pipe(
        v.string(),
        v.description(
          'For a specific hotel, the total number of opportunities that were available. Opportunities are the total number of instances when a hotel ad could have been displayed to a user.',
        ),
      ),
      participationCount: v.pipe(
        v.string(),
        v.description(
          'The total number of opportunities for which you were eligible to enter in the Google Ads auction process.',
        ),
      ),
      participationPercent: v.pipe(
        v.number(),
        v.description(
          'The percentage rate of participation where the number of successfully participated opportunities is divided by the total number of opportunities. For example, if a property was eligible to enter the Google Ads auction 90 times out of 100 opportunities, the participation rate is 90%.',
        ),
      ),
      partnerHotelDisplayName: v.pipe(
        v.string(),
        v.description(
          "Partner's hotel display name. This field is only populated when the result is aggregated by `partnerHotelId`.",
        ),
      ),
    }),
  ),
  v.description('Represents a result from querying for participation stats for an account.'),
)

export type ParticipationResult = v.InferOutput<typeof ParticipationResultSchema>

export const PriceViewSchema = v.pipe(
  v.partial(
    v.object({
      name: v.pipe(
        v.string(),
        v.description(
          'Resource name in the format `accounts/{account_id}/priceViews/{partner_hotel_id}`.',
        ),
      ),
      perItineraryPrices: v.pipe(
        v.array(HotelPricePerItinerarySchema),
        v.description('Price for each itinerary.'),
      ),
    }),
  ),
  v.description('A price view. Covers the Prices functionality in pre-v3.0 API versions.'),
)

export type PriceView = v.InferOutput<typeof PriceViewSchema>

export const PropertyPerformanceResultSchema = v.pipe(
  v.partial(
    v.object({
      adsClickCount: v.pipe(
        v.string(),
        v.description('The total number of ad clicks that were recorded for this result.'),
      ),
      adsClickthroughRate: v.pipe(
        v.number(),
        v.description('Equal to `ads_click_count` divided by `ads_impression_count`.'),
      ),
      adsImpressionCount: v.pipe(
        v.string(),
        v.description('The total number of ad impressions that were recorded for this result.'),
      ),
      advanceBookingWindow: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "Difference in days between query date and check-in date in property's local timezone. Only present if `advanceBookingWindow` is specified in `aggregateBy` in the request.",
        ),
      ),
      brand: v.pipe(
        v.string(),
        v.description(
          'Partner-specified brand for the property. Only present if `brand` is specified in `aggregateBy` in the request.',
        ),
      ),
      clickCount: v.pipe(
        v.string(),
        v.description(
          'The total number of free booking link clicks that were recorded for this result.',
        ),
      ),
      clickthroughRate: v.pipe(
        v.number(),
        v.description('Equal to `click_count` divided by `impression_count`.'),
      ),
      date: v.pipe(
        DateSchema,
        v.description(
          'A date within the requested date range. Only present if `date` is specified in `aggregateBy` in the request.',
        ),
      ),
      deviceType: v.pipe(
        v.picklist(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET']),
        v.description(
          'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
        ),
      ),
      highIntentUsers: v.pipe(
        v.boolean(),
        v.description(
          'Whether the user’s query indicated a strong interest in booking. Only present if `highIntentUsers` is specified in `aggregateBy` in the request.',
        ),
      ),
      impressionCount: v.pipe(
        v.string(),
        v.description(
          'The total number of free booking link impressions that were recorded for this result. This value is rounded to preserve user privacy.',
        ),
      ),
      lengthOfStay: v.pipe(
        v.picklist([
          'LENGTH_OF_STAY_UNSPECIFIED',
          'LENGTH_OF_STAY_NIGHTS_1',
          'LENGTH_OF_STAY_NIGHTS_2',
          'LENGTH_OF_STAY_NIGHTS_3',
          'LENGTH_OF_STAY_NIGHTS_4_TO_7',
          'LENGTH_OF_STAY_NIGHTS_8_TO_14',
          'LENGTH_OF_STAY_NIGHTS_15_TO_21',
          'LENGTH_OF_STAY_NIGHTS_22_TO_30',
          'LENGTH_OF_STAY_NIGHTS_OVER_30',
        ]),
        v.description(
          'Number of nights between check-in and check-out dates specified by user. Only present if `lengthOfStay` is specified in `aggregateBy` in the request.',
        ),
      ),
      occupancy: v.pipe(
        v.picklist([
          'OCCUPANCY_UNSPECIFIED',
          'OCCUPANCY_1',
          'OCCUPANCY_2',
          'OCCUPANCY_3',
          'OCCUPANCY_4',
          'OCCUPANCY_OVER_4',
        ]),
        v.description(
          'Requested number of people staying at the property. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.',
        ),
      ),
      partnerPropertyDisplayName: v.pipe(
        v.string(),
        v.description(
          "Partner's property name. Only present if `partnerPropertyDisplayName` is specified in `aggregateBy` in the request.",
        ),
      ),
      partnerPropertyId: v.pipe(
        v.string(),
        v.description(
          "Partner's property ID. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.",
        ),
      ),
      propertyRegionCode: v.pipe(
        v.string(),
        v.description(
          'ISO 3116 region code of the country/region of the property. Only present if `propertyRegionCode` is specified in `aggregateBy` in the request',
        ),
      ),
      userRegionCode: v.pipe(
        v.string(),
        v.description(
          'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
        ),
      ),
    }),
  ),
  v.description(
    'Represents a result from querying for the property performance report for an account.',
  ),
)

export type PropertyPerformanceResult = v.InferOutput<typeof PropertyPerformanceResultSchema>

export const QueryFreeBookingLinksReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      results: v.pipe(
        v.array(FreeBookingLinksResultSchema),
        v.description('The list of results that match the query.'),
      ),
    }),
  ),
  v.description(
    '**DEPRECATED:** Use `QueryPropertyPerformanceReportResponse` with `PropertyPerformanceReportService` instead. Response message for FreeBookingLinksReportService.QueryFreeBookingLinksReport.',
  ),
)

export type QueryFreeBookingLinksReportResponse = v.InferOutput<
  typeof QueryFreeBookingLinksReportResponseSchema
>

export const QueryParticipationReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description('Pagination token used to retrieve the next page of results.'),
      ),
      results: v.pipe(
        v.array(ParticipationResultSchema),
        v.description('The list of results that matches the query.'),
      ),
    }),
  ),
  v.description('Response message for ParticipationReportService.QueryParticipationReport.'),
)

export type QueryParticipationReportResponse = v.InferOutput<
  typeof QueryParticipationReportResponseSchema
>

export const QueryPropertyPerformanceReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      nextPageToken: v.pipe(
        v.string(),
        v.description(
          'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
        ),
      ),
      results: v.pipe(
        v.array(PropertyPerformanceResultSchema),
        v.description('The list of results that match the query.'),
      ),
    }),
  ),
  v.description(
    'Response message for PropertyPerformanceReportService.QueryPropertyPerformanceReport.',
  ),
)

export type QueryPropertyPerformanceReportResponse = v.InferOutput<
  typeof QueryPropertyPerformanceReportResponseSchema
>

export const SetLiveOnGoogleRequestSchema = v.pipe(
  v.partial(
    v.object({
      liveOnGoogle: v.pipe(
        v.boolean(),
        v.description(
          'Required. Whether the property will show on Google. When true, Google will show the properties if their integration is complete and the property is available. When false, Google will never show the properties.',
        ),
      ),
      partnerHotelIds: v.pipe(
        v.array(v.string()),
        v.description(
          'Required. Identifies the properties to update with the liveOnGoogle setting.',
        ),
      ),
    }),
  ),
  v.description('Request message for HotelService.SetLiveOnGoogle.'),
)

export type SetLiveOnGoogleRequest = v.InferOutput<typeof SetLiveOnGoogleRequestSchema>

export const SetLiveOnGoogleResponseSchema = v.pipe(
  v.partial(
    v.object({
      failedHotelIds: v.pipe(
        v.array(v.string()),
        v.description('Identifies properties that Google could not update.'),
      ),
      updatedHotelIds: v.pipe(
        v.array(v.string()),
        v.description('Identifies the updated properties.'),
      ),
    }),
  ),
  v.description('Response message for HotelService.SetLiveOnGoogle.'),
)

export type SetLiveOnGoogleResponse = v.InferOutput<typeof SetLiveOnGoogleResponseSchema>

export const SummarizeHotelViewsResponseSchema = v.pipe(
  v.partial(
    v.object({
      lastFeedSubmissionTime: v.pipe(
        v.string(),
        v.description('Timestamp of the last hotel feed submission.'),
      ),
      lastManifestUpdateTime: v.pipe(
        v.string(),
        v.description('Timestamp of the last hotel manifest update.'),
      ),
      liveOnGooglePropertyCount: v.pipe(
        v.string(),
        v.description('The number of properties that are Live on Google.'),
      ),
      matchedPropertyCount: v.pipe(
        v.string(),
        v.description("The number of properties that match Google's manifest."),
      ),
      overclusteredPropertyCount: v.pipe(
        v.string(),
        v.description('The number of hotels that are considered overclustered.'),
      ),
      overclusteredPropertyWithErrorsCount: v.pipe(
        v.string(),
        v.description('The number of overclustered properties that have data-related errors.'),
      ),
      unmatchedPropertyCount: v.pipe(
        v.string(),
        v.description('The number of properties that are considered unmatched.'),
      ),
      unmatchedPropertyWithErrorsCount: v.pipe(
        v.string(),
        v.description('The number of unmatched properties that have data-related errors.'),
      ),
    }),
  ),
  v.description('Response message for HotelViewService.SummarizeHotelViews.'),
)

export type SummarizeHotelViewsResponse = v.InferOutput<typeof SummarizeHotelViewsResponseSchema>

export const SummarizePriceAccuracyResponseSchema = v.pipe(
  v.partial(
    v.object({
      currentBookOnGoogleScore: v.pipe(
        v.picklist([
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ]),
        v.description('The current Book on Google price accuracy score.'),
      ),
      currentOverallScore: v.pipe(
        v.picklist([
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ]),
        v.description(
          'The current price accuracy score combining both website and Book on Google scores.',
        ),
      ),
      currentScore: v.pipe(
        v.picklist([
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ]),
        v.description(
          "The current price accuracy score. Contains the same value as `current_website_score`. For clarity, use either `current_website_score` or 'current_overall_score` depending upon which is needed.",
        ),
      ),
      currentWebsiteScore: v.pipe(
        v.picklist([
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ]),
        v.description('The current website price accuracy score.'),
      ),
      predictedBookOnGoogleScore: v.pipe(
        v.picklist([
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ]),
        v.description('The predicted Book on Google price accuracy score.'),
      ),
      predictedOverallScore: v.pipe(
        v.picklist([
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ]),
        v.description(
          'The predicted price accuracy score combining both website and Book on Google scores.',
        ),
      ),
      predictedScore: v.pipe(
        v.picklist([
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ]),
        v.description(
          "The predicted price accuracy score. Contains the same value as `predicted_website_score`. For clarity, use either `predicted_website_score` or 'predicted_overall_score` depending upon which is needed.",
        ),
      ),
      predictedWebsiteScore: v.pipe(
        v.picklist([
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ]),
        v.description('The predicted website price accuracy score.'),
      ),
      updateTime: v.pipe(v.string(), v.description('The update timestamp for the current score.')),
    }),
  ),
  v.description('Response message for PriceAccuracyViewService.SummarizePriceAccuracy.'),
)

export type SummarizePriceAccuracyResponse = v.InferOutput<
  typeof SummarizePriceAccuracyResponseSchema
>

export const ValidateReconciliationReportResponseSchema = v.pipe(
  v.partial(
    v.object({
      issues: v.pipe(
        v.array(ReconciliationReportValidationIssueSchema),
        v.description('Issues that were encountered when validating the file.'),
      ),
      successfulRecordCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of commission records that were successfully validated.'),
      ),
    }),
  ),
  v.description('Response message for ReconciliationReportService.ValidateReconciliationReport.'),
)

export type ValidateReconciliationReportResponse = v.InferOutput<
  typeof ValidateReconciliationReportResponseSchema
>

export const VerifyListingsRequestSchema = v.pipe(
  v.partial(
    v.object({
      xmlListing: v.pipe(
        v.string(),
        v.description(
          'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
        ),
      ),
    }),
  ),
  v.description('Request message for VRPartnerListingVerificationService.VerifyPartnerListings.'),
)

export type VerifyListingsRequest = v.InferOutput<typeof VerifyListingsRequestSchema>

export const VerifyListingsResponseSchema = v.pipe(
  v.partial(
    v.object({
      parsedListing: v.pipe(ParsedListingSchema, v.description('The parsed listing output.')),
    }),
  ),
  v.description('Response message for VRPartnerListingVerificationService.VerifyPartnerListings.'),
)

export type VerifyListingsResponse = v.InferOutput<typeof VerifyListingsResponseSchema>

export const XgafvParamsSchema = v.picklist(['1', '2'])
export const AccessTokenParamsSchema = v.string()
export const AltParamsSchema = v.picklist(['json', 'media', 'proto'])
export const CallbackParamsSchema = v.string()
export const FieldsParamsSchema = v.string()
export const KeyParamsSchema = v.string()
export const OauthTokenParamsSchema = v.string()
export const PrettyPrintParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const QuotaUserParamsSchema = v.string()
export const UploadTypeParamsSchema = v.string()
export const UploadProtocolParamsSchema = v.string()

export const postV3AccountHotelsSetLiveOnGoogleHandler = defineHandler({
  param: v.object({ account: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: SetLiveOnGoogleRequestSchema,
  response: SetLiveOnGoogleResponseSchema,
})

export const getV3NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      includeMatchedPrices: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includeNonScoring: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      includePixels: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: ReconciliationReportSchema,
})

export const deleteV3NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: EmptySchema,
})

export const patchV3NameHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      allowMissing: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      updateMask: v.string(),
    }),
  ),
  json: BrandSchema,
  response: BrandSchema,
})

export const getV3NameFreeBookingLinksReportViewsQueryHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      aggregateBy: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: QueryFreeBookingLinksReportResponseSchema,
})

export const getV3NameParticipationReportViewsQueryHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      aggregateBy: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: QueryParticipationReportResponseSchema,
})

export const getV3NamePropertyPerformanceReportViewsQueryHandler = defineHandler({
  param: v.object({ name: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      aggregateBy: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: QueryPropertyPerformanceReportResponseSchema,
})

export const getV3ParentAccountLinksHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListAccountLinksResponseSchema,
})

export const postV3ParentAccountLinksHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: AccountLinkSchema,
  response: AccountLinkSchema,
})

export const getV3ParentBrandsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListBrandsResponseSchema,
})

export const postV3ParentBrandsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      brandId: v.string(),
    }),
  ),
  json: BrandSchema,
  response: BrandSchema,
})

export const getV3ParentHotelViewsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      filter: v.string(),
      pageSize: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      pageToken: v.string(),
    }),
  ),
  response: ListHotelViewsResponseSchema,
})

export const getV3ParentHotelViewsSummarizeHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SummarizeHotelViewsResponseSchema,
})

export const getV3ParentIconsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListIconsResponseSchema,
})

export const postV3ParentIconsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: IconSchema,
  response: IconSchema,
})

export const postV3ParentListingsVerifyHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: VerifyListingsRequestSchema,
  response: VerifyListingsResponseSchema,
})

export const getV3ParentPriceAccuracyViewsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListPriceAccuracyViewsResponseSchema,
})

export const getV3ParentPriceAccuracyViewsSummarizeHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: SummarizePriceAccuracyResponseSchema,
})

export const getV3ParentPriceCoverageViewsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: ListPriceCoverageViewsResponseSchema,
})

export const getV3ParentPriceCoverageViewsLatestHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  response: PriceCoverageViewSchema,
})

export const getV3ParentReconciliationReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
      endDate: v.string(),
      startDate: v.string(),
    }),
  ),
  response: ListReconciliationReportsResponseSchema,
})

export const postV3ParentReconciliationReportsHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReconciliationReportSchema,
  response: CreateReconciliationReportResponseSchema,
})

export const postV3ParentReconciliationReportsValidateHandler = defineHandler({
  param: v.object({ parent: v.string() }),
  query: v.partial(
    v.object({
      '$.xgafv': v.picklist(['1', '2']),
      access_token: v.string(),
      alt: v.picklist(['json', 'media', 'proto']),
      callback: v.string(),
      fields: v.string(),
      key: v.string(),
      oauth_token: v.string(),
      prettyPrint: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      quotaUser: v.string(),
      upload_protocol: v.string(),
      uploadType: v.string(),
    }),
  ),
  json: ReconciliationReportSchema,
  response: ValidateReconciliationReportResponseSchema,
})
