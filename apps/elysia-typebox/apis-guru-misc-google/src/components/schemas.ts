import { t } from 'elysia'

export const HotelListSchema = t.Object(
  { partnerHotelIds: t.Optional(t.Array(t.String(), { description: 'Hotel IDs.' })) },
  {
    description:
      'The properties in the Hotel Center account that can be managed with the Google Ads account.',
  },
)

export const AccountLinkTargetSchema = t.Object(
  {
    allHotels: t.Optional(
      t.Boolean({
        description:
          'True if all properties under the Hotel Center account are made available to the account link. The default is `false`.',
      }),
    ),
    hotelList: t.Optional(HotelListSchema),
  },
  {
    description:
      'Defines whether all properties or a subset of properties in the Hotel Center account can be managed with the linked Google Ads account. If a subset, the specific properties are specified.',
  },
)

export const AccountLinkSchema = t.Object(
  {
    accountLinkTarget: t.Optional(AccountLinkTargetSchema),
    googleAdsCustomerName: t.Optional(
      t.String({
        description:
          'Required for CREATE requests. The value representing the Google Ads customer ID in the format `customers/{google_ads_customer_id}`. For example: `customers/0123456789`. Note that the `googleAdsCustomerName` field is not returned in responses to GET requests.',
      }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The resource name for the account link in the format `accounts/{account_id}/accountLinks/{account_link_id}`.',
      }),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'ACCOUNT_LINK_STATUS_UNSPECIFIED',
          'ACCOUNT_LINK_STATUS_UNKNOWN',
          'REQUESTED_FROM_HOTEL_CENTER',
          'REQUESTED_FROM_GOOGLE_ADS',
          'APPROVED',
        ],
        { description: 'The current status of the account link.', default: undefined },
      ),
    ),
  },
  {
    description:
      'An account link. Represents the link between a Google Ads customer and a Hotel Ads (Hotel Center) account. An account link defines the set of hotels under the Hotel Center account that is linked to the Google Ads customer.',
  },
)

export const LocalizedTextSchema = t.Object(
  {
    languageCode: t.Optional(
      t.String({
        description:
          'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      }),
    ),
    text: t.Optional(
      t.String({
        description: "Localized string in the language corresponding to `language_code' below.",
      }),
    ),
  },
  { description: 'Localized variant of a text in a particular language.' },
)

export const DisplayNameDisapprovalReasonSchema = t.Object(
  {
    disapprovalReason: t.Optional(
      t.UnionEnum(
        [
          'DISAPPROVAL_REASON_UNSPECIFIED',
          'PUNCTUATION',
          'MARKETING_LANGUAGE',
          'LANDING_PAGE_NOT_MATCHED',
        ],
        { description: 'Disapproval reason.', default: undefined },
      ),
    ),
    languageCode: t.Optional(
      t.String({ description: 'Language of the disapproved display name.' }),
    ),
  },
  { description: 'Disapproval reason of the display name in a specific language.' },
)

export const BrandSchema = t.Object(
  {
    activeDisplayNames: t.ReadonlyOptional(
      t.Array(LocalizedTextSchema, {
        description:
          "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
        readOnly: true,
      }),
    ),
    activeIcon: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
        readOnly: true,
      }),
    ),
    activeIconUri: t.ReadonlyOptional(
      t.String({
        description:
          'Output only. URL of the active icon, only present when the icon has been approved.',
        readOnly: true,
      }),
    ),
    displayNameDisapprovalReason: t.ReadonlyOptional(
      t.Array(DisplayNameDisapprovalReasonSchema, {
        description:
          "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
        readOnly: true,
      }),
    ),
    displayNameState: t.ReadonlyOptional(
      t.UnionEnum(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED'], {
        description:
          "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
        readOnly: true,
        default: undefined,
      }),
    ),
    displayNames: t.Optional(
      t.Array(LocalizedTextSchema, {
        description:
          "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
      }),
    ),
    icon: t.Optional(
      t.String({
        description:
          "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
      }),
    ),
    iconDisapprovalReasons: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(
          [
            'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
            'NOT_LIKE_SITE',
            'OFFENSIVE',
            'LOW_QUALITY',
            'ANIMATED',
            'BAD_BACKGROUND',
            'TEXT_TOO_SMALL',
          ],
          { default: undefined },
        ),
        {
          description:
            "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
          readOnly: true,
        },
      ),
    ),
    iconState: t.ReadonlyOptional(
      t.UnionEnum(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED'], {
        description:
          "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
        readOnly: true,
        default: undefined,
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The resource name for the brand in the format `accounts/{account_id}/brands/{brand_id}`. The `brand_id` corresponds to the partner's brand identifier used for landing page matching and the property-level brand identifier. A default brand is applied to properties that do not have a brand. The `brand_id` of the default brand is `NO_BRAND_ID`. It can be fetched and updated like any configured brand.",
        readOnly: true,
      }),
    ),
    propertyCount: t.ReadonlyOptional(
      t.String({
        description: 'Output only. The number of properties with the corresponding brand ID.',
        readOnly: true,
      }),
    ),
    submittedDisplayNames: t.ReadonlyOptional(
      t.Array(LocalizedTextSchema, {
        description:
          "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
        readOnly: true,
      }),
    ),
    submittedIcon: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
        readOnly: true,
      }),
    ),
  },
  {
    description:
      'Brand-level icon and display name configuration. Once approved, the icon and display name appear in the search results for properties that the partner has assigned to this brand.',
  },
)

export const ReconciliationReportValidationIssueSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        description:
          'Text description of the issue, typically including what was seen and why it was invalid.',
      }),
    ),
    fieldName: t.Optional(
      t.String({
        description:
          'Name of the invalid field. If no field name is given, this issue applies to the whole line (or file).',
      }),
    ),
    lineNum: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The line number on which the issue was detected. If this field is 0, the issue applies to the whole file.',
      }),
    ),
  },
  { description: 'Represents an issue encountered when validating a reconciliation report.' },
)

export const ReconciliationReportSchema = t.Object(
  {
    contents: t.Optional(
      t.String({
        description:
          'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
      }),
    ),
    fileName: t.Optional(
      t.String({ description: 'Required. Desired filename of the reconciliation report.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
      }),
    ),
  },
  {
    description:
      'Reconciliation report (Hotel Ads only). Covers the Reconciliation Reports functionality in pre-v3.0 API versions. Lets you see the status, validate, and upload your Commissions reconciliation reports. This only applies if you are in the Google Hotel Ads Commissions Program (GHACP). For more information about working with reconciliation reports in Hotel Center, refer to [Reconciliation reports](//support.google.com/hotelprices/answer/7019060#sending).',
  },
)

export const CreateReconciliationReportResponseSchema = t.Object(
  {
    issues: t.Optional(
      t.Array(ReconciliationReportValidationIssueSchema, {
        description: 'Issues that were encountered when validating the file.',
      }),
    ),
    reconciliationReport: t.Optional(ReconciliationReportSchema),
    successfulRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of commission records that were successfully saved.',
      }),
    ),
  },
  { description: 'Response message for ReconciliationReportService.CreateReconciliationReport.' },
)

export const DataIssueDetailSchema = t.Object(
  {
    dataIssueSeverity: t.Optional(
      t.UnionEnum(['DATA_ISSUE_SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'], {
        description: 'The severity of the data issue.',
        default: undefined,
      }),
    ),
    dataIssueType: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'The type of the data issue.', default: undefined },
      ),
    ),
    isSelfResolving: t.Optional(
      t.Boolean({
        description:
          'Whether or not the issue is self-resolving. If true, the issue is expected to resolve itself. If false or not set, action is needed to resolve the issue. Refer to documentation on the data issue’s type for further information.',
      }),
    ),
  },
  { description: 'Details on a data issue in the listing.' },
)

export const DateSchema = t.Object(
  {
    day: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      }),
    ),
    month: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      }),
    ),
    year: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      }),
    ),
  },
  {
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  },
)

export const EmptySchema = t.Object(
  {},
  {
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  },
)

export const FreeBookingLinksResultSchema = t.Object(
  {
    clickCount: t.Optional(
      t.String({ description: 'The total number of clicks that were recorded for this result.' }),
    ),
    date: t.Optional(DateSchema),
    deviceType: t.Optional(
      t.UnionEnum(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET'], {
        description:
          'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
        default: undefined,
      }),
    ),
    partnerHotelDisplayName: t.Optional(
      t.String({
        description:
          "Partner's hotel name. Only present if `partnerHotelDisplayName` is specified in `aggregateBy` in the request.",
      }),
    ),
    partnerHotelId: t.Optional(
      t.String({
        description:
          "Partner's hotel ID. Only present if `partnerHotelId` is specified in `aggregateBy` in the request.",
      }),
    ),
    userRegionCode: t.Optional(
      t.String({
        description:
          'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
      }),
    ),
  },
  {
    description:
      '**DEPRECATED:** Use `PropertyPerformanceResult` with `PropertyPerformanceReportService` instead. Represents a result from querying for free booking link stats for an account.',
  },
)

export const HotelPricePerItinerarySchema = t.Object(
  {
    checkinDate: t.Optional(DateSchema),
    currencyCode: t.Optional(
      t.String({ description: 'Currency for `price`, `taxes`, and `fees`.' }),
    ),
    fees: t.Optional(t.Number({ format: 'float', description: 'Fees for this itinerary.' })),
    lengthOfStayDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Number of nights for the itinerary.',
      }),
    ),
    price: t.Optional(
      t.Number({ format: 'float', description: 'Hotel price for this itinerary.' }),
    ),
    taxes: t.Optional(t.Number({ format: 'float', description: 'Taxes for this itinerary.' })),
    updateTime: t.Optional(t.String({ description: 'Update timestamp for this hotel price.' })),
  },
  { description: 'Hotel price for a given itinerary.' },
)

export const HotelViewSchema = t.Object(
  {
    dataIssueDetail: t.Optional(
      t.Array(DataIssueDetailSchema, {
        description:
          'The type and severity of each data quality issue in the feed. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
      }),
    ),
    dataIssues: t.Optional(
      t.Array(
        t.UnionEnum(
          [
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
          ],
          { default: undefined },
        ),
        {
          description:
            'DEPRECATED. Indicates that the hotel has data quality issues. The value of this field indicates the type of error. This has been replaced with the data_issue_detail field. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
        },
      ),
    ),
    googleClusterId: t.Optional(
      t.String({ description: 'The Google Maps identifier for the hotel.' }),
    ),
    googleHotelDisplayName: t.Optional(t.String({ description: "Google's hotel name." })),
    googleHotelId: t.Optional(t.String({ description: "Google's canonical ID for the hotel." })),
    liveOnGoogle: t.Optional(
      t.Boolean({
        description:
          "Optional. Whether the hotel appears in Google's hotel booking links. Declaration & behavior to get detection of presence/absence in JSON conversion.",
      }),
    ),
    matchStatus: t.Optional(
      t.UnionEnum(
        [
          'MATCH_STATUS_UNSPECIFIED',
          'MATCH_STATUS_UNKNOWN',
          'NOT_MATCHED',
          'MATCHED',
          'MAP_OVERLAP',
        ],
        { description: 'Current matching status of the hotel.', default: undefined },
      ),
    ),
    overclusteredPartnerHotelIds: t.Optional(
      t.Array(t.String(), {
        description:
          'Other hotels with which the hotel is overclustered. If your feed contains overclustered hotels, update the feed and resubmit it. To do this, you can use the manual match tool.',
      }),
    ),
    partnerHotelDisplayName: t.Optional(t.String({ description: "Partner's hotel name." })),
    partnerHotelId: t.Optional(
      t.String({
        description:
          'The unique ID of the hotel that the partner provides in their Hotel List Feed.',
      }),
    ),
    primaryOverclusteredPartnerHotelId: t.Optional(
      t.String({ description: 'The primary hotel in the overclustered set.' }),
    ),
    propertyDetails: t.Optional(
      t.String({
        description:
          'Optional. A URL to the property on Google. Only available for properties that are listed.',
      }),
    ),
  },
  { description: 'A hotel view.' },
)

export const IconSchema = t.Object(
  {
    disapprovalReasons: t.ReadonlyOptional(
      t.Array(
        t.UnionEnum(
          [
            'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
            'NOT_LIKE_SITE',
            'OFFENSIVE',
            'LOW_QUALITY',
            'ANIMATED',
            'BAD_BACKGROUND',
            'TEXT_TOO_SMALL',
          ],
          { default: undefined },
        ),
        {
          description:
            "Output only. The icon's disapproval reason(s). Only applies to icons with `REJECTED` state.",
          readOnly: true,
        },
      ),
    ),
    iconUri: t.ReadonlyOptional(
      t.String({
        description:
          "Output only. The approved icon's Google-hosted URI. Only applies to icons with `APPROVED` state.",
        readOnly: true,
      }),
    ),
    imageData: t.Optional(
      t.String({
        format: 'byte',
        description:
          'Required. Input only. The icon contents, which must be in PNG format, or convertible to PNG.',
      }),
    ),
    name: t.ReadonlyOptional(
      t.String({
        description:
          'Required. Output only. The resource name for the icon in the format `accounts/{account_id}/icons/{icon_id}`. Google generates the `icon_id` during the `create` operation. Use the `icon_id` to associate the icon with a brand using the [accounts.brands](/hotels/hotel-prices/api-reference/rest/v3/accounts.brands#resource:-brand) API.',
        readOnly: true,
      }),
    ),
    reference: t.Optional(
      t.String({
        description:
          "Optional. Value for tracking the icon. It could be the primary key to your icon in your system, or the icon's filename. Google does not use this value.",
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'NEW', 'APPROVED', 'REJECTED'], {
        description: "Output only. The icon's current state.",
        readOnly: true,
        default: undefined,
      }),
    ),
  },
  { description: "Information about a partner's icon." },
)

export const ImageSchema = t.Object(
  {
    galleryUri: t.Optional(
      t.Array(LocalizedTextSchema, {
        description: 'URL that is deeplink to the image in a gallery (or a webpage).',
      }),
    ),
    title: t.Optional(t.Array(LocalizedTextSchema, { description: 'Title of the image.' })),
    uri: t.Optional(
      t.String({ description: 'URL that points to the binary image content directly.' }),
    ),
  },
  {
    description:
      'A single image in a VR Listing. Title and gallery URL are stored per locale. NEXT ID: 4',
  },
)

export const KeySchema = t.Object(
  {
    advanceBookingWindow: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of days in advance the user wants to book the itinerary. If `advanceBookingWindow` is not a value of the `aggregateBy` parameter in the request call, then the `advanceBookingWindow` field is not returned in the `Key`.',
      }),
    ),
    checkinDate: t.Optional(DateSchema),
    date: t.Optional(DateSchema),
    deviceType: t.Optional(
      t.UnionEnum(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET'], {
        description:
          'The user’s device type. If `deviceType` is not a value of the `aggregateBy` parameter in the request call, then the `deviceType` field is not returned in the `Key`.',
        default: undefined,
      }),
    ),
    hotelRegionCode: t.Optional(
      t.String({
        description:
          'CLDR region code of the country/region of the hotel. If `hotelRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `hotelRegionCode` field is not returned in the `Key`.',
      }),
    ),
    lengthOfStayDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The number of nights for the itinerary. If `lengthOfStayDays` is not a value of the `aggregateBy` parameter in the request call, then the `lengthOfStayDays` field is not returned in the `Key`.',
      }),
    ),
    occupancy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'The total occupancy of the itinerary. If `occupancy` is not a value of the `aggregateBy` parameter in the request call, then the `occupancy` field is not returned in the `Key`.',
      }),
    ),
    partnerHotelId: t.Optional(
      t.String({
        description:
          "Partner's hotel ID. If `partnerHotelId` is not a value of the `aggregateBy` parameter in the request call, then the `partnerHotelId` field is not returned in the `Key`.",
      }),
    ),
    userRegionCode: t.Optional(
      t.String({
        description:
          'ISO 3116 region code of the country/region of the user. If `userRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `userRegionCode` field is not returned in the `Key`.',
      }),
    ),
  },
  { description: 'Key of a result.' },
)

export const LatLngSchema = t.Object(
  {
    latitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].',
      }),
    ),
    longitude: t.Optional(
      t.Number({
        format: 'double',
        description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].',
      }),
    ),
  },
  {
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  },
)

export const ListAccountLinksResponseSchema = t.Object(
  {
    accountLinks: t.Optional(
      t.Array(AccountLinkSchema, {
        description:
          'A list of all account links associated with the Hotel Center account being queried.',
      }),
    ),
  },
  { description: 'Response message for AccountLinkService.ListAccountLinks.' },
)

export const ListBrandsResponseSchema = t.Object(
  {
    brands: t.Optional(
      t.Array(BrandSchema, {
        description: 'A list of all brands associated with the Hotel Center account being queried.',
      }),
    ),
  },
  { description: 'Response message for BrandService.ListBrands.' },
)

export const ListHotelViewsResponseSchema = t.Object(
  {
    hotelViews: t.Optional(
      t.Array(HotelViewSchema, { description: 'The list of rows that match the query.' }),
    ),
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token used to retrieve the next page of results.' }),
    ),
  },
  { description: 'Response message for HotelViewService.ListHotelViews.' },
)

export const ListIconsResponseSchema = t.Object(
  {
    icons: t.Optional(
      t.Array(IconSchema, {
        description: 'A list of all icons associated with the queried partner account.',
      }),
    ),
  },
  { description: 'Response message for IconService.ListIcons.' },
)

export const PriceRecordSchema = t.Object(
  {
    basePrice: t.Optional(t.Number({ format: 'float', description: 'Base price.' })),
    currencyCode: t.Optional(t.String({ description: 'ISO 4217 currency code.' })),
    taxesAndFees: t.Optional(t.Number({ format: 'float', description: 'Taxes and fees.' })),
    time: t.Optional(t.String({ description: 'Timestamp of this price record.' })),
  },
  { description: 'A price record.' },
)

export const PriceAccuracyRowSchema = t.Object(
  {
    adultOccupancy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of adults in the occupancy details of the validation query.',
      }),
    ),
    affectsScore: t.Optional(
      t.Boolean({
        description:
          'True if this row affects the placement of a price. This field has been renamed to “Affects placement” in Hotel Center.',
      }),
    ),
    cachedPriceRecord: t.Optional(PriceRecordSchema),
    checkinDate: t.Optional(DateSchema),
    childOccupancy: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of children in the occupancy details of the validation query.',
      }),
    ),
    correctionTime: t.Optional(
      t.String({ description: 'Time at which an incorrect price is updated to a correct price.' }),
    ),
    deviceType: t.Optional(
      t.UnionEnum(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET'], {
        description: "The user's device type.",
        default: undefined,
      }),
    ),
    fetchedPriceRecord: t.Optional(PriceRecordSchema),
    finalDomain: t.Optional(
      t.String({ description: 'The domain of the final page from which prices are read.' }),
    ),
    hotel: t.Optional(t.String({ description: 'Partner-defined hotel ID.' })),
    hotelCountryCode: t.Optional(
      t.String({ description: 'The country of the hotel (based on address).' }),
    ),
    lengthOfStayDays: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Length of stay.',
      }),
    ),
    mismatchReason: t.Optional(
      t.UnionEnum(
        [
          'MISMATCH_REASON_UNSPECIFIED',
          'MISMATCH_REASON_UNKNOWN',
          'TAX_MISMATCH',
          'ROOM_UNAVAILABLE',
          'SITE_ERROR',
          'PRICE_FEED_DELAYED',
          'DISCOUNT_MISSING',
          'INCORRECT_DISCOUNT_VALUE',
          'WRONG_ITINERARY',
        ],
        {
          description: "The reason why the fetched price didn't match the cached price.",
          default: undefined,
        },
      ),
    ),
    rateRuleId: t.Optional(
      t.String({ description: 'The rate rule of the advertised price for non-public rates.' }),
    ),
    signalSource: t.Optional(
      t.UnionEnum(['SIGNAL_SOURCE_UNSPECIFIED', 'SIGNAL_SOURCE_UNKNOWN', 'FETCHED', 'PIXEL'], {
        description: 'Source of the price accuracy signal.',
        default: undefined,
      }),
    ),
    url: t.Optional(t.String({ description: 'Initial URL visited on the partner website.' })),
    userRegionCode: t.Optional(t.String({ description: "The user's region." })),
  },
  { description: 'A price accuracy row.' },
)

export const PriceAccuracyViewSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Resource name should be in the format `accounts/{account_id}/priceAccuracyViews/{report_date}`.',
      }),
    ),
    results: t.Optional(
      t.Array(PriceAccuracyRowSchema, { description: 'The list of rows that match the query.' }),
    ),
  },
  {
    description:
      'A price accuracy view. Covers the price accuracy reports functionality in pre-v3.0 API versions. For more information, refer to [Price Accuracy report](https://support.google.com/hotelprices/answer/6318506).',
  },
)

export const ListPriceAccuracyViewsResponseSchema = t.Object(
  {
    priceAccuracyViews: t.Optional(
      t.Array(PriceAccuracyViewSchema, { description: 'The list of rows that match the query.' }),
    ),
  },
  { description: 'Response message for PriceAccuracyViewService.ListPriceAccuracyViews.' },
)

export const PriceCoverageBucketSchema = t.Object(
  {
    advanceBookingWindowRange: t.Optional(
      t.UnionEnum(
        [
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
        ],
        { description: 'Advance booking window range.', default: undefined },
      ),
    ),
    availablePriceCount: t.Optional(
      t.String({
        description:
          'Number of prices for this advance booking window bucket and length of stay bucket.',
      }),
    ),
    lengthOfStayRange: t.Optional(
      t.UnionEnum(
        [
          'LENGTH_OF_STAY_RANGE_UNSPECIFIED',
          'LENGTH_OF_STAY_RANGE_UNKNOWN',
          'LENGTH_OF_STAY_1_TO_7',
          'LENGTH_OF_STAY_8_TO_14',
          'LENGTH_OF_STAY_15_TO_30',
        ],
        { description: 'Length of stay range.', default: undefined },
      ),
    ),
    priceCoveragePercent: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The percent of itineraries for which you have coverage for this advance booking window bucket and length of stay bucket.',
      }),
    ),
  },
  {
    description: 'Coverage stats for one combination of advance booking window and length of stay.',
  },
)

export const PriceCoverageViewSchema = t.Object(
  {
    calculationDate: t.Optional(DateSchema),
    matchedPropertyCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of properties that have prices for the given itineraries.',
      }),
    ),
    priceCoverageBinaryPercent: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The ratio between the number of hotels which have at least one price for the calculation period and `matched_property_count`.',
      }),
    ),
    priceCoverageBuckets: t.Optional(
      t.Array(PriceCoverageBucketSchema, {
        description:
          'Price coverage stats for combinations of advance booking window and length of stay ranges.',
      }),
    ),
    priceCoveragePercent: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The overall price coverage for an account. This value is the ratio between the number of hotel prices for the calculation booking window and length of stay range divided by the number of all possible prices, which is `matched_property_count` times 330 (for advance book window) times 30 (for length of stay).',
      }),
    ),
  },
  {
    description:
      'A price coverage view. Covers the `price_coverage_stats` Scorecard functionality in pre-v3.0 API versions. For more information, refer to Price Coverage for Push and Hint partners.',
  },
)

export const ListPriceCoverageViewsResponseSchema = t.Object(
  {
    priceCoverageViews: t.Optional(
      t.Array(PriceCoverageViewSchema, { description: 'Hotel price coverage stats.' }),
    ),
  },
  { description: 'Response message for PriceCoverageViewService.ListPriceCoverageViews.' },
)

export const ListReconciliationReportsResponseSchema = t.Object(
  {
    reconciliationReports: t.Optional(
      t.Array(ReconciliationReportSchema, {
        description:
          'The list of names of reconciliation reports. Note that the `contents` and `fileName` fields of each `ReconciliationReport` object are not returned by this call.',
      }),
    ),
  },
  { description: 'Response message for ReconciliationReportService.ListReconciliationReports.' },
)

export const NoPriceCountDetailsSchema = t.Object(
  {
    livePricingConfigIssueCount: t.Optional(
      t.String({
        description:
          "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't have live pricing configured for these searches. * You restricted Google from accessing the hotel itinerary in question.",
      }),
    ),
    livePricingNotAvailableCount: t.Optional(
      t.String({
        description:
          'The total number of missed participation due to live pricing being unavailable. Live pricing will not be triggered for certain default itineraries or UIs. In this scenario, partners will need a cached price to participate.',
      }),
    ),
    livePricingNotTriggeredCount: t.Optional(
      t.String({
        description:
          "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't set a bid. * You didn't have a valid landing page. * There weren't enough prices in the cache.",
      }),
    ),
    livePricingOtherReasonCount: t.Optional(
      t.String({
        description: 'The number of missed participations due to other issues with live pricing.',
      }),
    ),
    livePricingTechnicalIssueCount: t.Optional(
      t.String({
        description:
          'The total number of missed participation due to technical issues with live pricing for any of the following reasons: * You didn’t respond quickly enough and exceeded the response deadline (around 4000 milliseconds). * You returned an error. * Your response was malformed.',
      }),
    ),
  },
  {
    description:
      'The reasons that contributed to the no price count and the total count for each reason.',
  },
)

export const PriceMissingCountDetailsSchema = t.Object(
  {
    bandwidthDepletedCount: t.Optional(
      t.String({
        description:
          'No price was cached for this itinerary, and there was no live query quota remaining.',
      }),
    ),
    cacheRateMissingCount: t.Optional(
      t.String({
        description:
          'No price exists in the cache for this itinerary. A live query was not done due to page constraints.',
      }),
    ),
    itineraryBlockedCount: t.Optional(
      t.String({
        description:
          'The itinerary was outside of your basic parameters, so no price was pulled for the itinerary from either live query or cache fill.',
      }),
    ),
    livePricingErrorCount: t.Optional(
      t.String({
        description:
          'No price was cached for this itinerary. A live query did not time out, but your system returned an error.',
      }),
    ),
    livePricingNotSetupCount: t.Optional(
      t.String({
        description:
          'No price was cached for this itinerary, and live query was not configured for this account.',
      }),
    ),
    livePricingTimeoutCount: t.Optional(
      t.String({
        description:
          'No price was cached for this itinerary, and a live query sent to your system timed out.',
      }),
    ),
  },
  {
    description:
      'The reasons that contributed to the price missing count and the total count for each reason.',
  },
)

export const PriceProblemCountDetailsSchema = t.Object(
  {
    hotelSuspendedCount: t.Optional(
      t.String({
        description:
          'The hotel was suspended. This may be due to persistent problems in areas such as incorrect taxes and fees.',
      }),
    ),
    priceUnusuallyHighCount: t.Optional(
      t.String({
        description:
          'The price given for this itinerary seemed oddly high compared to regional trends.',
      }),
    ),
    priceUnusuallyLowCount: t.Optional(
      t.String({
        description:
          'The price given for this itinerary seemed oddly low compared to regional trends.',
      }),
    ),
    taxesAndFeesMissingCount: t.Optional(
      t.String({ description: 'Taxes and fees were missing from pricing.' }),
    ),
  },
  {
    description:
      'The reasons that contributed to the price problem count and the total count for each reason.',
  },
)

export const PriceUnavailableCountDetailsSchema = t.Object(
  {
    participationNotLikelyCount: t.Optional(
      t.String({
        description:
          'No price was cached for this itinerary, and no live query was done because your server usually tells us the hotel is unavailable or sold out.',
      }),
    ),
    priceUnavailableCount: t.Optional(
      t.String({
        description:
          "Hotel did not participate because it wasn't available for the itinerary dates.",
      }),
    ),
  },
  {
    description:
      'The reasons that contributed to the price unavailable count and the total count for each reason.',
  },
)

export const MissedParticipationCountDetailsSchema = t.Object(
  {
    hotelSuspendedCount: t.Optional(
      t.String({
        description:
          'The total number of missed participations due to one or more of your hotels being suspended due to price accuracy violations.',
      }),
    ),
    noAvailabilityCount: t.Optional(
      t.String({
        description:
          'The total number of missed participation due to the hotel/itinerary combination being unavailable, or the traveler was ineligible for the rates. To participate in these auctions, you may need to provide more pricing information.',
      }),
    ),
    noLandingPageCount: t.Optional(t.String({ description: 'No landing page matched the user.' })),
    noPriceCount: t.Optional(
      t.String({
        description:
          'The total number of missed participations due to a price not being offered for the requested itinerary.',
      }),
    ),
    noPriceCountDetails: t.Optional(NoPriceCountDetailsSchema),
    noTaxBreakdownCount: t.Optional(
      t.String({
        description:
          'The total number of missed participation due to one or more of your hotels not specifying taxes and fees separately.',
      }),
    ),
    otherReasonCount: t.Optional(
      t.String({ description: 'Hotel did not participate for an unknown reason.' }),
    ),
    priceMissingCount: t.Optional(
      t.String({
        description:
          "The total number of missed participations due to either a price not being present in Google's cache or failing to successfully respond to live pricing. Comprised of the following: * Bandwidth depleted * Cache rate missing * Itinerary blocked * Live pricing not set up * Live pricing timeout * Live pricing error",
      }),
    ),
    priceMissingCountDetails: t.Optional(PriceMissingCountDetailsSchema),
    priceProblemCount: t.Optional(
      t.String({
        description:
          'The total number of missed participation due to an issue with the accuracy of the price provided for the itinerary. Comprised of the following: * Hotel suspended * Price unusually high * Price unusually low * Taxes and feeds missing',
      }),
    ),
    priceProblemCountDetails: t.Optional(PriceProblemCountDetailsSchema),
    priceUnavailableCount: t.Optional(
      t.String({
        description:
          'The total number of missed participation due to price listed as unavailable (-1) for the requested itinerary. Comprised of the following: * Price unavailable * Participation not likely * Other',
      }),
    ),
    priceUnavailableCountDetails: t.Optional(PriceUnavailableCountDetailsSchema),
  },
  { description: 'Missed participation count broken down by reason.' },
)

export const RatingSchema = t.Object(
  {
    ratingScale: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'Maximum rating possible.',
      }),
    ),
    score: t.Optional(t.Number({ format: 'float', description: 'The rating score. (e.g. 8.5)' })),
    type: t.Optional(
      t.UnionEnum(['TYPE_UNSPECIFIED', 'OVERALL'], {
        description: 'The type of the rating.',
        default: undefined,
      }),
    ),
  },
  { description: 'A rating within a vacation rentals Listing. NEXT ID: 4' },
)

export const ReviewSchema = t.Object(
  {
    author: t.Optional(t.String({ description: 'The author of the review.' })),
    body: t.Optional(t.String({ description: 'The body of the review.' })),
    languageCode: t.Optional(
      t.String({ description: 'Language of the review, such as "en", "de", etc.' }),
    ),
    link: t.Optional(t.String({ description: 'The url of the review.' })),
    rating: t.Optional(
      t.Array(RatingSchema, {
        description:
          'Any ratings associated with this review. This is repeated because reviews can include ratings on different aspects of a listing, e.g. location, cleanliness, etc.',
      }),
    ),
    reviewTime: t.Optional(
      t.String({ description: 'Unix timestamp (in seconds) of the review, in UTC+0.' }),
    ),
    title: t.Optional(
      t.String({ description: 'The title of the review, for example: Great three bedrooms.' }),
    ),
    type: t.Optional(
      t.UnionEnum(['UNKNOWN', 'EDITORIAL', 'USER'], {
        description: 'The type of the review.',
        default: undefined,
      }),
    ),
    visitTime: t.Optional(
      t.String({ description: 'Unix timestamp (in seconds) of when the stay was, in UTC+0.' }),
    ),
  },
  { description: 'A single review in a VR Listing. NEXT ID: 10' },
)

export const ParsedListingSchema = t.Object(
  {
    brand: t.Optional(
      t.String({
        description: 'If not empty, it indicates that this listing belongs to a brand of the feed.',
      }),
    ),
    category: t.Optional(
      t.Array(LocalizedTextSchema, {
        description: 'The partner provided category (accommodation type) of the property.',
      }),
    ),
    dataIssueDetail: t.Optional(
      t.Array(DataIssueDetailSchema, { description: 'Data issues about this listing' }),
    ),
    description: t.Optional(
      t.Array(LocalizedTextSchema, { description: 'Description of the property.' }),
    ),
    image: t.Optional(
      t.Array(ImageSchema, { description: 'Images associated with this listing, localized.' }),
    ),
    imprecisionRadiusMeters: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description:
          'Represents the accuracy of the location. The listing can be anywhere within the defined circular area.',
      }),
    ),
    isServed: t.Optional(
      t.Boolean({
        description: 'Whether the listing can be served based on non image data alone.',
      }),
    ),
    listingName: t.Optional(
      t.Array(LocalizedTextSchema, { description: 'List of localized names.' }),
    ),
    location: t.Optional(LatLngSchema),
    partnerListId: t.Optional(
      t.String({ description: 'The list id on partner lec feed, provided by partner.' }),
    ),
    regionCode: t.Optional(
      t.String({ description: 'The country code where the listing is located.' }),
    ),
    review: t.Optional(
      t.Array(ReviewSchema, {
        description:
          'Reviews associated with this listing. Each review proto has a single language attached to it.',
      }),
    ),
    unitAttributes: t.Optional(
      t.Record(t.String(), t.String(), { description: 'VR List attribute.' }),
    ),
  },
  { description: 'A parsed listing' },
)

export const ParticipationResultSchema = t.Object(
  {
    key: t.Optional(KeySchema),
    missedParticipationCount: t.Optional(
      t.String({
        description:
          'The total number of opportunities **not** eligible for the Google Ads auction process. Comprised of the following: * Landing page missing * Price missing * Price problem * Price unavailable * Other',
      }),
    ),
    missedParticipationCountDetails: t.Optional(MissedParticipationCountDetailsSchema),
    opportunityCount: t.Optional(
      t.String({
        description:
          'For a specific hotel, the total number of opportunities that were available. Opportunities are the total number of instances when a hotel ad could have been displayed to a user.',
      }),
    ),
    participationCount: t.Optional(
      t.String({
        description:
          'The total number of opportunities for which you were eligible to enter in the Google Ads auction process.',
      }),
    ),
    participationPercent: t.Optional(
      t.Number({
        format: 'double',
        description:
          'The percentage rate of participation where the number of successfully participated opportunities is divided by the total number of opportunities. For example, if a property was eligible to enter the Google Ads auction 90 times out of 100 opportunities, the participation rate is 90%.',
      }),
    ),
    partnerHotelDisplayName: t.Optional(
      t.String({
        description:
          "Partner's hotel display name. This field is only populated when the result is aggregated by `partnerHotelId`.",
      }),
    ),
  },
  { description: 'Represents a result from querying for participation stats for an account.' },
)

export const PriceViewSchema = t.Object(
  {
    name: t.Optional(
      t.String({
        description:
          'Resource name in the format `accounts/{account_id}/priceViews/{partner_hotel_id}`.',
      }),
    ),
    perItineraryPrices: t.Optional(
      t.Array(HotelPricePerItinerarySchema, { description: 'Price for each itinerary.' }),
    ),
  },
  { description: 'A price view. Covers the Prices functionality in pre-v3.0 API versions.' },
)

export const PropertyPerformanceResultSchema = t.Object(
  {
    adsClickCount: t.Optional(
      t.String({
        description: 'The total number of ad clicks that were recorded for this result.',
      }),
    ),
    adsClickthroughRate: t.Optional(
      t.Number({
        format: 'double',
        description: 'Equal to `ads_click_count` divided by `ads_impression_count`.',
      }),
    ),
    adsImpressionCount: t.Optional(
      t.String({
        description: 'The total number of ad impressions that were recorded for this result.',
      }),
    ),
    advanceBookingWindow: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            "Difference in days between query date and check-in date in property's local timezone. Only present if `advanceBookingWindow` is specified in `aggregateBy` in the request.",
          default: undefined,
        },
      ),
    ),
    brand: t.Optional(
      t.String({
        description:
          'Partner-specified brand for the property. Only present if `brand` is specified in `aggregateBy` in the request.',
      }),
    ),
    clickCount: t.Optional(
      t.String({
        description:
          'The total number of free booking link clicks that were recorded for this result.',
      }),
    ),
    clickthroughRate: t.Optional(
      t.Number({
        format: 'double',
        description: 'Equal to `click_count` divided by `impression_count`.',
      }),
    ),
    date: t.Optional(DateSchema),
    deviceType: t.Optional(
      t.UnionEnum(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET'], {
        description:
          'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
        default: undefined,
      }),
    ),
    highIntentUsers: t.Optional(
      t.Boolean({
        description:
          'Whether the user’s query indicated a strong interest in booking. Only present if `highIntentUsers` is specified in `aggregateBy` in the request.',
      }),
    ),
    impressionCount: t.Optional(
      t.String({
        description:
          'The total number of free booking link impressions that were recorded for this result. This value is rounded to preserve user privacy.',
      }),
    ),
    lengthOfStay: t.Optional(
      t.UnionEnum(
        [
          'LENGTH_OF_STAY_UNSPECIFIED',
          'LENGTH_OF_STAY_NIGHTS_1',
          'LENGTH_OF_STAY_NIGHTS_2',
          'LENGTH_OF_STAY_NIGHTS_3',
          'LENGTH_OF_STAY_NIGHTS_4_TO_7',
          'LENGTH_OF_STAY_NIGHTS_8_TO_14',
          'LENGTH_OF_STAY_NIGHTS_15_TO_21',
          'LENGTH_OF_STAY_NIGHTS_22_TO_30',
          'LENGTH_OF_STAY_NIGHTS_OVER_30',
        ],
        {
          description:
            'Number of nights between check-in and check-out dates specified by user. Only present if `lengthOfStay` is specified in `aggregateBy` in the request.',
          default: undefined,
        },
      ),
    ),
    occupancy: t.Optional(
      t.UnionEnum(
        [
          'OCCUPANCY_UNSPECIFIED',
          'OCCUPANCY_1',
          'OCCUPANCY_2',
          'OCCUPANCY_3',
          'OCCUPANCY_4',
          'OCCUPANCY_OVER_4',
        ],
        {
          description:
            'Requested number of people staying at the property. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.',
          default: undefined,
        },
      ),
    ),
    partnerPropertyDisplayName: t.Optional(
      t.String({
        description:
          "Partner's property name. Only present if `partnerPropertyDisplayName` is specified in `aggregateBy` in the request.",
      }),
    ),
    partnerPropertyId: t.Optional(
      t.String({
        description:
          "Partner's property ID. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.",
      }),
    ),
    propertyRegionCode: t.Optional(
      t.String({
        description:
          'ISO 3116 region code of the country/region of the property. Only present if `propertyRegionCode` is specified in `aggregateBy` in the request',
      }),
    ),
    userRegionCode: t.Optional(
      t.String({
        description:
          'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
      }),
    ),
  },
  {
    description:
      'Represents a result from querying for the property performance report for an account.',
  },
)

export const QueryFreeBookingLinksReportResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    results: t.Optional(
      t.Array(FreeBookingLinksResultSchema, {
        description: 'The list of results that match the query.',
      }),
    ),
  },
  {
    description:
      '**DEPRECATED:** Use `QueryPropertyPerformanceReportResponse` with `PropertyPerformanceReportService` instead. Response message for FreeBookingLinksReportService.QueryFreeBookingLinksReport.',
  },
)

export const QueryParticipationReportResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({ description: 'Pagination token used to retrieve the next page of results.' }),
    ),
    results: t.Optional(
      t.Array(ParticipationResultSchema, {
        description: 'The list of results that matches the query.',
      }),
    ),
  },
  { description: 'Response message for ParticipationReportService.QueryParticipationReport.' },
)

export const QueryPropertyPerformanceReportResponseSchema = t.Object(
  {
    nextPageToken: t.Optional(
      t.String({
        description:
          'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      }),
    ),
    results: t.Optional(
      t.Array(PropertyPerformanceResultSchema, {
        description: 'The list of results that match the query.',
      }),
    ),
  },
  {
    description:
      'Response message for PropertyPerformanceReportService.QueryPropertyPerformanceReport.',
  },
)

export const SetLiveOnGoogleRequestSchema = t.Object(
  {
    liveOnGoogle: t.Optional(
      t.Boolean({
        description:
          'Required. Whether the property will show on Google. When true, Google will show the properties if their integration is complete and the property is available. When false, Google will never show the properties.',
      }),
    ),
    partnerHotelIds: t.Optional(
      t.Array(t.String(), {
        description: 'Required. Identifies the properties to update with the liveOnGoogle setting.',
      }),
    ),
  },
  { description: 'Request message for HotelService.SetLiveOnGoogle.' },
)

export const SetLiveOnGoogleResponseSchema = t.Object(
  {
    failedHotelIds: t.Optional(
      t.Array(t.String(), { description: 'Identifies properties that Google could not update.' }),
    ),
    updatedHotelIds: t.Optional(
      t.Array(t.String(), { description: 'Identifies the updated properties.' }),
    ),
  },
  { description: 'Response message for HotelService.SetLiveOnGoogle.' },
)

export const SummarizeHotelViewsResponseSchema = t.Object(
  {
    lastFeedSubmissionTime: t.Optional(
      t.String({ description: 'Timestamp of the last hotel feed submission.' }),
    ),
    lastManifestUpdateTime: t.Optional(
      t.String({ description: 'Timestamp of the last hotel manifest update.' }),
    ),
    liveOnGooglePropertyCount: t.Optional(
      t.String({ description: 'The number of properties that are Live on Google.' }),
    ),
    matchedPropertyCount: t.Optional(
      t.String({ description: "The number of properties that match Google's manifest." }),
    ),
    overclusteredPropertyCount: t.Optional(
      t.String({ description: 'The number of hotels that are considered overclustered.' }),
    ),
    overclusteredPropertyWithErrorsCount: t.Optional(
      t.String({
        description: 'The number of overclustered properties that have data-related errors.',
      }),
    ),
    unmatchedPropertyCount: t.Optional(
      t.String({ description: 'The number of properties that are considered unmatched.' }),
    ),
    unmatchedPropertyWithErrorsCount: t.Optional(
      t.String({
        description: 'The number of unmatched properties that have data-related errors.',
      }),
    ),
  },
  { description: 'Response message for HotelViewService.SummarizeHotelViews.' },
)

export const SummarizePriceAccuracyResponseSchema = t.Object(
  {
    currentBookOnGoogleScore: t.Optional(
      t.UnionEnum(
        [
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ],
        { description: 'The current Book on Google price accuracy score.', default: undefined },
      ),
    ),
    currentOverallScore: t.Optional(
      t.UnionEnum(
        [
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ],
        {
          description:
            'The current price accuracy score combining both website and Book on Google scores.',
          default: undefined,
        },
      ),
    ),
    currentScore: t.Optional(
      t.UnionEnum(
        [
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ],
        {
          description:
            "The current price accuracy score. Contains the same value as `current_website_score`. For clarity, use either `current_website_score` or 'current_overall_score` depending upon which is needed.",
          default: undefined,
        },
      ),
    ),
    currentWebsiteScore: t.Optional(
      t.UnionEnum(
        [
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ],
        { description: 'The current website price accuracy score.', default: undefined },
      ),
    ),
    predictedBookOnGoogleScore: t.Optional(
      t.UnionEnum(
        [
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ],
        { description: 'The predicted Book on Google price accuracy score.', default: undefined },
      ),
    ),
    predictedOverallScore: t.Optional(
      t.UnionEnum(
        [
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ],
        {
          description:
            'The predicted price accuracy score combining both website and Book on Google scores.',
          default: undefined,
        },
      ),
    ),
    predictedScore: t.Optional(
      t.UnionEnum(
        [
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ],
        {
          description:
            "The predicted price accuracy score. Contains the same value as `predicted_website_score`. For clarity, use either `predicted_website_score` or 'predicted_overall_score` depending upon which is needed.",
          default: undefined,
        },
      ),
    ),
    predictedWebsiteScore: t.Optional(
      t.UnionEnum(
        [
          'PRICE_ACCURACY_STATE_UNSPECIFIED',
          'PRICE_ACCURACY_STATE_UNKNOWN',
          'EXCELLENT',
          'GOOD',
          'POOR',
          'AT_RISK',
          'FAILED',
        ],
        { description: 'The predicted website price accuracy score.', default: undefined },
      ),
    ),
    updateTime: t.Optional(
      t.String({ description: 'The update timestamp for the current score.' }),
    ),
  },
  { description: 'Response message for PriceAccuracyViewService.SummarizePriceAccuracy.' },
)

export const ValidateReconciliationReportResponseSchema = t.Object(
  {
    issues: t.Optional(
      t.Array(ReconciliationReportValidationIssueSchema, {
        description: 'Issues that were encountered when validating the file.',
      }),
    ),
    successfulRecordCount: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of commission records that were successfully validated.',
      }),
    ),
  },
  { description: 'Response message for ReconciliationReportService.ValidateReconciliationReport.' },
)

export const VerifyListingsRequestSchema = t.Object(
  {
    xmlListing: t.Optional(
      t.String({
        description:
          'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
      }),
    ),
  },
  { description: 'Request message for VRPartnerListingVerificationService.VerifyPartnerListings.' },
)

export const VerifyListingsResponseSchema = t.Object(
  { parsedListing: t.Optional(ParsedListingSchema) },
  {
    description: 'Response message for VRPartnerListingVerificationService.VerifyPartnerListings.',
  },
)
