import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const HotelListSchema = z
  .object({
    partnerHotelIds: z.array(z.string()).meta({ description: 'Hotel IDs.' }).exactOptional(),
  })
  .meta({
    description:
      'The properties in the Hotel Center account that can be managed with the Google Ads account.',
  })

export type HotelList = z.infer<typeof HotelListSchema>

export const AccountLinkTargetSchema = z
  .object({
    allHotels: z
      .boolean()
      .meta({
        description:
          'True if all properties under the Hotel Center account are made available to the account link. The default is `false`.',
      })
      .exactOptional(),
    hotelList: HotelListSchema.meta({
      description: 'List of properties that is made available to the account link.',
    }).exactOptional(),
  })
  .meta({
    description:
      'Defines whether all properties or a subset of properties in the Hotel Center account can be managed with the linked Google Ads account. If a subset, the specific properties are specified.',
  })

export type AccountLinkTarget = z.infer<typeof AccountLinkTargetSchema>

export const AccountLinkSchema = z
  .object({
    accountLinkTarget: AccountLinkTargetSchema.meta({
      description:
        'Required for CREATE requests. The properties in the Hotel Center account that can be managed using the linked Google Ads account.',
    }).exactOptional(),
    googleAdsCustomerName: z
      .string()
      .meta({
        description:
          'Required for CREATE requests. The value representing the Google Ads customer ID in the format `customers/{google_ads_customer_id}`. For example: `customers/0123456789`. Note that the `googleAdsCustomerName` field is not returned in responses to GET requests.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'The resource name for the account link in the format `accounts/{account_id}/accountLinks/{account_link_id}`.',
      })
      .exactOptional(),
    status: z
      .enum([
        'ACCOUNT_LINK_STATUS_UNSPECIFIED',
        'ACCOUNT_LINK_STATUS_UNKNOWN',
        'REQUESTED_FROM_HOTEL_CENTER',
        'REQUESTED_FROM_GOOGLE_ADS',
        'APPROVED',
      ])
      .meta({ description: 'The current status of the account link.' })
      .exactOptional(),
  })
  .meta({
    description:
      'An account link. Represents the link between a Google Ads customer and a Hotel Ads (Hotel Center) account. An account link defines the set of hotels under the Hotel Center account that is linked to the Google Ads customer.',
  })

export type AccountLink = z.infer<typeof AccountLinkSchema>

export const LocalizedTextSchema = z
  .object({
    languageCode: z
      .string()
      .meta({
        description:
          'The text\'s BCP-47 language code, such as "en-US" or "sr-Latn". For more information, see http://www.unicode.org/reports/tr35/#Unicode_locale_identifier.',
      })
      .exactOptional(),
    text: z
      .string()
      .meta({
        description: "Localized string in the language corresponding to `language_code' below.",
      })
      .exactOptional(),
  })
  .meta({ description: 'Localized variant of a text in a particular language.' })

export type LocalizedText = z.infer<typeof LocalizedTextSchema>

export const DisplayNameDisapprovalReasonSchema = z
  .object({
    disapprovalReason: z
      .enum([
        'DISAPPROVAL_REASON_UNSPECIFIED',
        'PUNCTUATION',
        'MARKETING_LANGUAGE',
        'LANDING_PAGE_NOT_MATCHED',
      ])
      .meta({ description: 'Disapproval reason.' })
      .exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'Language of the disapproved display name.' })
      .exactOptional(),
  })
  .meta({ description: 'Disapproval reason of the display name in a specific language.' })

export type DisplayNameDisapprovalReason = z.infer<typeof DisplayNameDisapprovalReasonSchema>

export const BrandSchema = z
  .object({
    activeDisplayNames: z
      .array(LocalizedTextSchema)
      .meta({
        description:
          "Output only. The brand's active display names in all provided languages, only present if the display name is approved for all provided languages.",
        readOnly: true,
      })
      .exactOptional(),
    activeIcon: z
      .string()
      .meta({
        description:
          "Output only. The brand's active [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. An active icon is one that has been approved.",
        readOnly: true,
      })
      .exactOptional(),
    activeIconUri: z
      .string()
      .meta({
        description:
          'Output only. URL of the active icon, only present when the icon has been approved.',
        readOnly: true,
      })
      .exactOptional(),
    displayNameDisapprovalReason: z
      .array(DisplayNameDisapprovalReasonSchema)
      .meta({
        description:
          "Output only. Display name's disapproval reason. Only applies to display names with the review state 'REJECTED'.",
        readOnly: true,
      })
      .exactOptional(),
    displayNameState: z
      .enum(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED'])
      .meta({
        description:
          "Output only. The brand's display names review state, which applies to all display name language entries. If there are both submitted and active display names, this refers to the submitted display names.",
        readOnly: true,
      })
      .exactOptional(),
    displayNames: z
      .array(LocalizedTextSchema)
      .meta({
        description:
          "Input only. The name Google displays for the brand's properties. Setting the display names is only necessary if you want to override the landing page display name or account-level display name for the brand. Google reviews the display names for appropriate content. When there are multiple languages, Google will only show the display names once Google approves all the languages.",
      })
      .exactOptional(),
    icon: z
      .string()
      .meta({
        description:
          "Input only. The brand's [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource) identifying the brand's icon. The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`.",
      })
      .exactOptional(),
    iconDisapprovalReasons: z
      .array(
        z.enum([
          'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
          'NOT_LIKE_SITE',
          'OFFENSIVE',
          'LOW_QUALITY',
          'ANIMATED',
          'BAD_BACKGROUND',
          'TEXT_TOO_SMALL',
        ]),
      )
      .meta({
        description:
          "Output only. The icon's disapproval reason(s). Only applies to submitted icons with `REJECTED` state.",
        readOnly: true,
      })
      .exactOptional(),
    iconState: z
      .enum(['REVIEW_STATE_UNSPECIFIED', 'REVIEW_STATE_NEW', 'APPROVED', 'REJECTED'])
      .meta({
        description:
          "Output only. The brand's icon's review state. If there are both submitted and active icons, this refers to the submitted icon.",
        readOnly: true,
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          "Output only. The resource name for the brand in the format `accounts/{account_id}/brands/{brand_id}`. The `brand_id` corresponds to the partner's brand identifier used for landing page matching and the property-level brand identifier. A default brand is applied to properties that do not have a brand. The `brand_id` of the default brand is `NO_BRAND_ID`. It can be fetched and updated like any configured brand.",
        readOnly: true,
      })
      .exactOptional(),
    propertyCount: z
      .string()
      .meta({
        description: 'Output only. The number of properties with the corresponding brand ID.',
        readOnly: true,
      })
      .exactOptional(),
    submittedDisplayNames: z
      .array(LocalizedTextSchema)
      .meta({
        description:
          "Output only. The brand's submitted display names in all provided languages, only present if the display name is new or rejected for any language.",
        readOnly: true,
      })
      .exactOptional(),
    submittedIcon: z
      .string()
      .meta({
        description:
          "Output only. The brand's submitted [accounts.icon](/hotels/hotel-prices/api-reference/rest/v3/accounts.icons#resource:-iconresource). The value refers to the icons's resource name in the format `accounts/{account_id}/icons/{icon_id}`. A submitted icon is one that is new or rejected.",
        readOnly: true,
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Brand-level icon and display name configuration. Once approved, the icon and display name appear in the search results for properties that the partner has assigned to this brand.',
  })

export type Brand = z.infer<typeof BrandSchema>

export const ReconciliationReportValidationIssueSchema = z
  .object({
    description: z
      .string()
      .meta({
        description:
          'Text description of the issue, typically including what was seen and why it was invalid.',
      })
      .exactOptional(),
    fieldName: z
      .string()
      .meta({
        description:
          'Name of the invalid field. If no field name is given, this issue applies to the whole line (or file).',
      })
      .exactOptional(),
    lineNum: z
      .int32()
      .meta({
        description:
          'The line number on which the issue was detected. If this field is 0, the issue applies to the whole file.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Represents an issue encountered when validating a reconciliation report.' })

export type ReconciliationReportValidationIssue = z.infer<
  typeof ReconciliationReportValidationIssueSchema
>

export const ReconciliationReportSchema = z
  .object({
    contents: z
      .string()
      .meta({
        description:
          'Required. The contents of the commission report. Report contents must conform to the requirements specified in [Reconciliation reports] (//support.google.com/hotelprices/answer/7019060#creating).',
      })
      .exactOptional(),
    fileName: z
      .string()
      .meta({ description: 'Required. Desired filename of the reconciliation report.' })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Resource name in the format `accounts/{account_id}/reconciliationReports/{datetime}~{filename}`. The value for `{datetime}` must be from 0001-01-01T00:00:00 to 9999-12-31T23:59:59 inclusive.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Reconciliation report (Hotel Ads only). Covers the Reconciliation Reports functionality in pre-v3.0 API versions. Lets you see the status, validate, and upload your Commissions reconciliation reports. This only applies if you are in the Google Hotel Ads Commissions Program (GHACP). For more information about working with reconciliation reports in Hotel Center, refer to [Reconciliation reports](//support.google.com/hotelprices/answer/7019060#sending).',
  })

export type ReconciliationReport = z.infer<typeof ReconciliationReportSchema>

export const CreateReconciliationReportResponseSchema = z
  .object({
    issues: z
      .array(ReconciliationReportValidationIssueSchema)
      .meta({ description: 'Issues that were encountered when validating the file.' })
      .exactOptional(),
    reconciliationReport: ReconciliationReportSchema.meta({
      description:
        'Resource name of the new reconciliation report. The format is `accounts/{account_id}`.',
    }).exactOptional(),
    successfulRecordCount: z
      .int32()
      .meta({ description: 'The number of commission records that were successfully saved.' })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for ReconciliationReportService.CreateReconciliationReport.',
  })

export type CreateReconciliationReportResponse = z.infer<
  typeof CreateReconciliationReportResponseSchema
>

export const DataIssueDetailSchema = z
  .object({
    dataIssueSeverity: z
      .enum(['DATA_ISSUE_SEVERITY_UNSPECIFIED', 'ERROR', 'WARNING', 'INFO'])
      .meta({ description: 'The severity of the data issue.' })
      .exactOptional(),
    dataIssueType: z
      .enum([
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
      ])
      .meta({ description: 'The type of the data issue.' })
      .exactOptional(),
    isSelfResolving: z
      .boolean()
      .meta({
        description:
          'Whether or not the issue is self-resolving. If true, the issue is expected to resolve itself. If false or not set, action is needed to resolve the issue. Refer to documentation on the data issue’s type for further information.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Details on a data issue in the listing.' })

export type DataIssueDetail = z.infer<typeof DataIssueDetailSchema>

export const DateSchema = z
  .object({
    day: z
      .int32()
      .meta({
        description:
          "Day of a month. Must be from 1 to 31 and valid for the year and month, or 0 to specify a year by itself or a year and month where the day isn't significant.",
      })
      .exactOptional(),
    month: z
      .int32()
      .meta({
        description:
          'Month of a year. Must be from 1 to 12, or 0 to specify a year without a month and day.',
      })
      .exactOptional(),
    year: z
      .int32()
      .meta({
        description:
          'Year of the date. Must be from 1 to 9999, or 0 to specify a date without a year.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a whole or partial calendar date, such as a birthday. The time of day and time zone are either specified elsewhere or are insignificant. The date is relative to the Gregorian Calendar. This can represent one of the following: * A full date, with non-zero year, month, and day values. * A month and day, with a zero year (for example, an anniversary). * A year on its own, with a zero month and a zero day. * A year and month, with a zero day (for example, a credit card expiration date). Related types: * google.type.TimeOfDay * google.type.DateTime * google.protobuf.Timestamp',
  })

export type Date = z.infer<typeof DateSchema>

export const EmptySchema = z
  .object({})
  .meta({
    description:
      'A generic empty message that you can re-use to avoid defining duplicated empty messages in your APIs. A typical example is to use it as the request or the response type of an API method. For instance: service Foo { rpc Bar(google.protobuf.Empty) returns (google.protobuf.Empty); }',
  })

export type Empty = z.infer<typeof EmptySchema>

export const FreeBookingLinksResultSchema = z
  .object({
    clickCount: z
      .string()
      .meta({ description: 'The total number of clicks that were recorded for this result.' })
      .exactOptional(),
    date: DateSchema.meta({
      description:
        'A date within the requested date range. Only present if `date` is specified in `aggregateBy` in the request.',
    }).exactOptional(),
    deviceType: z
      .enum(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET'])
      .meta({
        description:
          'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
      })
      .exactOptional(),
    partnerHotelDisplayName: z
      .string()
      .meta({
        description:
          "Partner's hotel name. Only present if `partnerHotelDisplayName` is specified in `aggregateBy` in the request.",
      })
      .exactOptional(),
    partnerHotelId: z
      .string()
      .meta({
        description:
          "Partner's hotel ID. Only present if `partnerHotelId` is specified in `aggregateBy` in the request.",
      })
      .exactOptional(),
    userRegionCode: z
      .string()
      .meta({
        description:
          'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
      })
      .exactOptional(),
  })
  .meta({
    description:
      '**DEPRECATED:** Use `PropertyPerformanceResult` with `PropertyPerformanceReportService` instead. Represents a result from querying for free booking link stats for an account.',
  })

export type FreeBookingLinksResult = z.infer<typeof FreeBookingLinksResultSchema>

export const HotelPricePerItinerarySchema = z
  .object({
    checkinDate: DateSchema.meta({ description: 'Check-in date.' }).exactOptional(),
    currencyCode: z
      .string()
      .meta({ description: 'Currency for `price`, `taxes`, and `fees`.' })
      .exactOptional(),
    fees: z.float32().meta({ description: 'Fees for this itinerary.' }).exactOptional(),
    lengthOfStayDays: z
      .int32()
      .meta({ description: 'Number of nights for the itinerary.' })
      .exactOptional(),
    price: z.float32().meta({ description: 'Hotel price for this itinerary.' }).exactOptional(),
    taxes: z.float32().meta({ description: 'Taxes for this itinerary.' }).exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'Update timestamp for this hotel price.' })
      .exactOptional(),
  })
  .meta({ description: 'Hotel price for a given itinerary.' })

export type HotelPricePerItinerary = z.infer<typeof HotelPricePerItinerarySchema>

export const HotelViewSchema = z
  .object({
    dataIssueDetail: z
      .array(DataIssueDetailSchema)
      .meta({
        description:
          'The type and severity of each data quality issue in the feed. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
      })
      .exactOptional(),
    dataIssues: z
      .array(
        z.enum([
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
      )
      .meta({
        description:
          'DEPRECATED. Indicates that the hotel has data quality issues. The value of this field indicates the type of error. This has been replaced with the data_issue_detail field. If your feed contains data issues, update the feed and resubmit it. For more information, refer to this article.',
      })
      .exactOptional(),
    googleClusterId: z
      .string()
      .meta({ description: 'The Google Maps identifier for the hotel.' })
      .exactOptional(),
    googleHotelDisplayName: z
      .string()
      .meta({ description: "Google's hotel name." })
      .exactOptional(),
    googleHotelId: z
      .string()
      .meta({ description: "Google's canonical ID for the hotel." })
      .exactOptional(),
    liveOnGoogle: z
      .boolean()
      .meta({
        description:
          "Optional. Whether the hotel appears in Google's hotel booking links. Declaration & behavior to get detection of presence/absence in JSON conversion.",
      })
      .exactOptional(),
    matchStatus: z
      .enum([
        'MATCH_STATUS_UNSPECIFIED',
        'MATCH_STATUS_UNKNOWN',
        'NOT_MATCHED',
        'MATCHED',
        'MAP_OVERLAP',
      ])
      .meta({ description: 'Current matching status of the hotel.' })
      .exactOptional(),
    overclusteredPartnerHotelIds: z
      .array(z.string())
      .meta({
        description:
          'Other hotels with which the hotel is overclustered. If your feed contains overclustered hotels, update the feed and resubmit it. To do this, you can use the manual match tool.',
      })
      .exactOptional(),
    partnerHotelDisplayName: z
      .string()
      .meta({ description: "Partner's hotel name." })
      .exactOptional(),
    partnerHotelId: z
      .string()
      .meta({
        description:
          'The unique ID of the hotel that the partner provides in their Hotel List Feed.',
      })
      .exactOptional(),
    primaryOverclusteredPartnerHotelId: z
      .string()
      .meta({ description: 'The primary hotel in the overclustered set.' })
      .exactOptional(),
    propertyDetails: z
      .string()
      .meta({
        description:
          'Optional. A URL to the property on Google. Only available for properties that are listed.',
      })
      .exactOptional(),
  })
  .meta({ description: 'A hotel view.' })

export type HotelView = z.infer<typeof HotelViewSchema>

export const IconSchema = z
  .object({
    disapprovalReasons: z
      .array(
        z.enum([
          'IMAGE_DISAPPROVAL_REASON_UNSPECIFIED',
          'NOT_LIKE_SITE',
          'OFFENSIVE',
          'LOW_QUALITY',
          'ANIMATED',
          'BAD_BACKGROUND',
          'TEXT_TOO_SMALL',
        ]),
      )
      .meta({
        description:
          "Output only. The icon's disapproval reason(s). Only applies to icons with `REJECTED` state.",
        readOnly: true,
      })
      .exactOptional(),
    iconUri: z
      .string()
      .meta({
        description:
          "Output only. The approved icon's Google-hosted URI. Only applies to icons with `APPROVED` state.",
        readOnly: true,
      })
      .exactOptional(),
    imageData: z
      .string()
      .meta({
        description:
          'Required. Input only. The icon contents, which must be in PNG format, or convertible to PNG.',
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description:
          'Required. Output only. The resource name for the icon in the format `accounts/{account_id}/icons/{icon_id}`. Google generates the `icon_id` during the `create` operation. Use the `icon_id` to associate the icon with a brand using the [accounts.brands](/hotels/hotel-prices/api-reference/rest/v3/accounts.brands#resource:-brand) API.',
        readOnly: true,
      })
      .exactOptional(),
    reference: z
      .string()
      .meta({
        description:
          "Optional. Value for tracking the icon. It could be the primary key to your icon in your system, or the icon's filename. Google does not use this value.",
      })
      .exactOptional(),
    state: z
      .enum(['STATE_UNSPECIFIED', 'NEW', 'APPROVED', 'REJECTED'])
      .meta({ description: "Output only. The icon's current state.", readOnly: true })
      .exactOptional(),
  })
  .meta({ description: "Information about a partner's icon." })

export type Icon = z.infer<typeof IconSchema>

export const ImageSchema = z
  .object({
    galleryUri: z
      .array(LocalizedTextSchema)
      .meta({ description: 'URL that is deeplink to the image in a gallery (or a webpage).' })
      .exactOptional(),
    title: z
      .array(LocalizedTextSchema)
      .meta({ description: 'Title of the image.' })
      .exactOptional(),
    uri: z
      .string()
      .meta({ description: 'URL that points to the binary image content directly.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A single image in a VR Listing. Title and gallery URL are stored per locale. NEXT ID: 4',
  })

export type Image = z.infer<typeof ImageSchema>

export const KeySchema = z
  .object({
    advanceBookingWindow: z
      .int32()
      .meta({
        description:
          'The number of days in advance the user wants to book the itinerary. If `advanceBookingWindow` is not a value of the `aggregateBy` parameter in the request call, then the `advanceBookingWindow` field is not returned in the `Key`.',
      })
      .exactOptional(),
    checkinDate: DateSchema.meta({
      description:
        'The check-in date of the itinerary. If `checkinDate` is not a value of the `aggregateBy` parameter in the request call, then the `checkinDate` field is not returned in the `Key`.',
    }).exactOptional(),
    date: DateSchema.meta({
      description:
        'The date for which you are requesting metrics. If `date` is not a value of the `aggregateBy` parameter in the request call, then the `date` field is not returned in the `Key`.',
    }).exactOptional(),
    deviceType: z
      .enum(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET'])
      .meta({
        description:
          'The user’s device type. If `deviceType` is not a value of the `aggregateBy` parameter in the request call, then the `deviceType` field is not returned in the `Key`.',
      })
      .exactOptional(),
    hotelRegionCode: z
      .string()
      .meta({
        description:
          'CLDR region code of the country/region of the hotel. If `hotelRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `hotelRegionCode` field is not returned in the `Key`.',
      })
      .exactOptional(),
    lengthOfStayDays: z
      .int32()
      .meta({
        description:
          'The number of nights for the itinerary. If `lengthOfStayDays` is not a value of the `aggregateBy` parameter in the request call, then the `lengthOfStayDays` field is not returned in the `Key`.',
      })
      .exactOptional(),
    occupancy: z
      .int32()
      .meta({
        description:
          'The total occupancy of the itinerary. If `occupancy` is not a value of the `aggregateBy` parameter in the request call, then the `occupancy` field is not returned in the `Key`.',
      })
      .exactOptional(),
    partnerHotelId: z
      .string()
      .meta({
        description:
          "Partner's hotel ID. If `partnerHotelId` is not a value of the `aggregateBy` parameter in the request call, then the `partnerHotelId` field is not returned in the `Key`.",
      })
      .exactOptional(),
    userRegionCode: z
      .string()
      .meta({
        description:
          'ISO 3116 region code of the country/region of the user. If `userRegionCode` is not a value of the `aggregateBy` parameter in the request call, then the `userRegionCode` field is not returned in the `Key`.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Key of a result.' })

export type Key = z.infer<typeof KeySchema>

export const LatLngSchema = z
  .object({
    latitude: z
      .number()
      .meta({ description: 'The latitude in degrees. It must be in the range [-90.0, +90.0].' })
      .exactOptional(),
    longitude: z
      .number()
      .meta({ description: 'The longitude in degrees. It must be in the range [-180.0, +180.0].' })
      .exactOptional(),
  })
  .meta({
    description:
      'An object that represents a latitude/longitude pair. This is expressed as a pair of doubles to represent degrees latitude and degrees longitude. Unless specified otherwise, this object must conform to the WGS84 standard. Values must be within normalized ranges.',
  })

export type LatLng = z.infer<typeof LatLngSchema>

export const ListAccountLinksResponseSchema = z
  .object({
    accountLinks: z
      .array(AccountLinkSchema)
      .meta({
        description:
          'A list of all account links associated with the Hotel Center account being queried.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for AccountLinkService.ListAccountLinks.' })

export type ListAccountLinksResponse = z.infer<typeof ListAccountLinksResponseSchema>

export const ListBrandsResponseSchema = z
  .object({
    brands: z
      .array(BrandSchema)
      .meta({
        description: 'A list of all brands associated with the Hotel Center account being queried.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Response message for BrandService.ListBrands.' })

export type ListBrandsResponse = z.infer<typeof ListBrandsResponseSchema>

export const ListHotelViewsResponseSchema = z
  .object({
    hotelViews: z
      .array(HotelViewSchema)
      .meta({ description: 'The list of rows that match the query.' })
      .exactOptional(),
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token used to retrieve the next page of results.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for HotelViewService.ListHotelViews.' })

export type ListHotelViewsResponse = z.infer<typeof ListHotelViewsResponseSchema>

export const ListIconsResponseSchema = z
  .object({
    icons: z
      .array(IconSchema)
      .meta({ description: 'A list of all icons associated with the queried partner account.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for IconService.ListIcons.' })

export type ListIconsResponse = z.infer<typeof ListIconsResponseSchema>

export const PriceRecordSchema = z
  .object({
    basePrice: z.float32().meta({ description: 'Base price.' }).exactOptional(),
    currencyCode: z.string().meta({ description: 'ISO 4217 currency code.' }).exactOptional(),
    taxesAndFees: z.float32().meta({ description: 'Taxes and fees.' }).exactOptional(),
    time: z.string().meta({ description: 'Timestamp of this price record.' }).exactOptional(),
  })
  .meta({ description: 'A price record.' })

export type PriceRecord = z.infer<typeof PriceRecordSchema>

export const PriceAccuracyRowSchema = z
  .object({
    adultOccupancy: z
      .int32()
      .meta({
        description: 'The number of adults in the occupancy details of the validation query.',
      })
      .exactOptional(),
    affectsScore: z
      .boolean()
      .meta({
        description:
          'True if this row affects the placement of a price. This field has been renamed to “Affects placement” in Hotel Center.',
      })
      .exactOptional(),
    cachedPriceRecord: PriceRecordSchema.meta({
      description: 'Price as advertised.',
    }).exactOptional(),
    checkinDate: DateSchema.meta({ description: 'Check-in date.' }).exactOptional(),
    childOccupancy: z
      .int32()
      .meta({
        description: 'The number of children in the occupancy details of the validation query.',
      })
      .exactOptional(),
    correctionTime: z
      .string()
      .meta({ description: 'Time at which an incorrect price is updated to a correct price.' })
      .exactOptional(),
    deviceType: z
      .enum(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET'])
      .meta({ description: "The user's device type." })
      .exactOptional(),
    fetchedPriceRecord: PriceRecordSchema.meta({
      description: 'Price as read from the partner website.',
    }).exactOptional(),
    finalDomain: z
      .string()
      .meta({ description: 'The domain of the final page from which prices are read.' })
      .exactOptional(),
    hotel: z.string().meta({ description: 'Partner-defined hotel ID.' }).exactOptional(),
    hotelCountryCode: z
      .string()
      .meta({ description: 'The country of the hotel (based on address).' })
      .exactOptional(),
    lengthOfStayDays: z.int32().meta({ description: 'Length of stay.' }).exactOptional(),
    mismatchReason: z
      .enum([
        'MISMATCH_REASON_UNSPECIFIED',
        'MISMATCH_REASON_UNKNOWN',
        'TAX_MISMATCH',
        'ROOM_UNAVAILABLE',
        'SITE_ERROR',
        'PRICE_FEED_DELAYED',
        'DISCOUNT_MISSING',
        'INCORRECT_DISCOUNT_VALUE',
        'WRONG_ITINERARY',
      ])
      .meta({ description: "The reason why the fetched price didn't match the cached price." })
      .exactOptional(),
    rateRuleId: z
      .string()
      .meta({ description: 'The rate rule of the advertised price for non-public rates.' })
      .exactOptional(),
    signalSource: z
      .enum(['SIGNAL_SOURCE_UNSPECIFIED', 'SIGNAL_SOURCE_UNKNOWN', 'FETCHED', 'PIXEL'])
      .meta({ description: 'Source of the price accuracy signal.' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: 'Initial URL visited on the partner website.' })
      .exactOptional(),
    userRegionCode: z.string().meta({ description: "The user's region." }).exactOptional(),
  })
  .meta({ description: 'A price accuracy row.' })

export type PriceAccuracyRow = z.infer<typeof PriceAccuracyRowSchema>

export const PriceAccuracyViewSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Resource name should be in the format `accounts/{account_id}/priceAccuracyViews/{report_date}`.',
      })
      .exactOptional(),
    results: z
      .array(PriceAccuracyRowSchema)
      .meta({ description: 'The list of rows that match the query.' })
      .exactOptional(),
  })
  .meta({
    description:
      'A price accuracy view. Covers the price accuracy reports functionality in pre-v3.0 API versions. For more information, refer to [Price Accuracy report](https://support.google.com/hotelprices/answer/6318506).',
  })

export type PriceAccuracyView = z.infer<typeof PriceAccuracyViewSchema>

export const ListPriceAccuracyViewsResponseSchema = z
  .object({
    priceAccuracyViews: z
      .array(PriceAccuracyViewSchema)
      .meta({ description: 'The list of rows that match the query.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for PriceAccuracyViewService.ListPriceAccuracyViews.' })

export type ListPriceAccuracyViewsResponse = z.infer<typeof ListPriceAccuracyViewsResponseSchema>

export const PriceCoverageBucketSchema = z
  .object({
    advanceBookingWindowRange: z
      .enum([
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
      ])
      .meta({ description: 'Advance booking window range.' })
      .exactOptional(),
    availablePriceCount: z
      .string()
      .meta({
        description:
          'Number of prices for this advance booking window bucket and length of stay bucket.',
      })
      .exactOptional(),
    lengthOfStayRange: z
      .enum([
        'LENGTH_OF_STAY_RANGE_UNSPECIFIED',
        'LENGTH_OF_STAY_RANGE_UNKNOWN',
        'LENGTH_OF_STAY_1_TO_7',
        'LENGTH_OF_STAY_8_TO_14',
        'LENGTH_OF_STAY_15_TO_30',
      ])
      .meta({ description: 'Length of stay range.' })
      .exactOptional(),
    priceCoveragePercent: z
      .number()
      .meta({
        description:
          'The percent of itineraries for which you have coverage for this advance booking window bucket and length of stay bucket.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Coverage stats for one combination of advance booking window and length of stay.',
  })

export type PriceCoverageBucket = z.infer<typeof PriceCoverageBucketSchema>

export const PriceCoverageViewSchema = z
  .object({
    calculationDate: DateSchema.meta({
      description: 'The date on which the calculations were made.',
    }).exactOptional(),
    matchedPropertyCount: z
      .int32()
      .meta({
        description: 'The total number of properties that have prices for the given itineraries.',
      })
      .exactOptional(),
    priceCoverageBinaryPercent: z
      .number()
      .meta({
        description:
          'The ratio between the number of hotels which have at least one price for the calculation period and `matched_property_count`.',
      })
      .exactOptional(),
    priceCoverageBuckets: z
      .array(PriceCoverageBucketSchema)
      .meta({
        description:
          'Price coverage stats for combinations of advance booking window and length of stay ranges.',
      })
      .exactOptional(),
    priceCoveragePercent: z
      .number()
      .meta({
        description:
          'The overall price coverage for an account. This value is the ratio between the number of hotel prices for the calculation booking window and length of stay range divided by the number of all possible prices, which is `matched_property_count` times 330 (for advance book window) times 30 (for length of stay).',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'A price coverage view. Covers the `price_coverage_stats` Scorecard functionality in pre-v3.0 API versions. For more information, refer to Price Coverage for Push and Hint partners.',
  })

export type PriceCoverageView = z.infer<typeof PriceCoverageViewSchema>

export const ListPriceCoverageViewsResponseSchema = z
  .object({
    priceCoverageViews: z
      .array(PriceCoverageViewSchema)
      .meta({ description: 'Hotel price coverage stats.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for PriceCoverageViewService.ListPriceCoverageViews.' })

export type ListPriceCoverageViewsResponse = z.infer<typeof ListPriceCoverageViewsResponseSchema>

export const ListReconciliationReportsResponseSchema = z
  .object({
    reconciliationReports: z
      .array(ReconciliationReportSchema)
      .meta({
        description:
          'The list of names of reconciliation reports. Note that the `contents` and `fileName` fields of each `ReconciliationReport` object are not returned by this call.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for ReconciliationReportService.ListReconciliationReports.',
  })

export type ListReconciliationReportsResponse = z.infer<
  typeof ListReconciliationReportsResponseSchema
>

export const NoPriceCountDetailsSchema = z
  .object({
    livePricingConfigIssueCount: z
      .string()
      .meta({
        description:
          "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't have live pricing configured for these searches. * You restricted Google from accessing the hotel itinerary in question.",
      })
      .exactOptional(),
    livePricingNotAvailableCount: z
      .string()
      .meta({
        description:
          'The total number of missed participation due to live pricing being unavailable. Live pricing will not be triggered for certain default itineraries or UIs. In this scenario, partners will need a cached price to participate.',
      })
      .exactOptional(),
    livePricingNotTriggeredCount: z
      .string()
      .meta({
        description:
          "The total number of missed participation due to live pricing not being triggered for any of the following reasons: * You didn't set a bid. * You didn't have a valid landing page. * There weren't enough prices in the cache.",
      })
      .exactOptional(),
    livePricingOtherReasonCount: z
      .string()
      .meta({
        description: 'The number of missed participations due to other issues with live pricing.',
      })
      .exactOptional(),
    livePricingTechnicalIssueCount: z
      .string()
      .meta({
        description:
          'The total number of missed participation due to technical issues with live pricing for any of the following reasons: * You didn’t respond quickly enough and exceeded the response deadline (around 4000 milliseconds). * You returned an error. * Your response was malformed.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The reasons that contributed to the no price count and the total count for each reason.',
  })

export type NoPriceCountDetails = z.infer<typeof NoPriceCountDetailsSchema>

export const PriceMissingCountDetailsSchema = z
  .object({
    bandwidthDepletedCount: z
      .string()
      .meta({
        description:
          'No price was cached for this itinerary, and there was no live query quota remaining.',
      })
      .exactOptional(),
    cacheRateMissingCount: z
      .string()
      .meta({
        description:
          'No price exists in the cache for this itinerary. A live query was not done due to page constraints.',
      })
      .exactOptional(),
    itineraryBlockedCount: z
      .string()
      .meta({
        description:
          'The itinerary was outside of your basic parameters, so no price was pulled for the itinerary from either live query or cache fill.',
      })
      .exactOptional(),
    livePricingErrorCount: z
      .string()
      .meta({
        description:
          'No price was cached for this itinerary. A live query did not time out, but your system returned an error.',
      })
      .exactOptional(),
    livePricingNotSetupCount: z
      .string()
      .meta({
        description:
          'No price was cached for this itinerary, and live query was not configured for this account.',
      })
      .exactOptional(),
    livePricingTimeoutCount: z
      .string()
      .meta({
        description:
          'No price was cached for this itinerary, and a live query sent to your system timed out.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The reasons that contributed to the price missing count and the total count for each reason.',
  })

export type PriceMissingCountDetails = z.infer<typeof PriceMissingCountDetailsSchema>

export const PriceProblemCountDetailsSchema = z
  .object({
    hotelSuspendedCount: z
      .string()
      .meta({
        description:
          'The hotel was suspended. This may be due to persistent problems in areas such as incorrect taxes and fees.',
      })
      .exactOptional(),
    priceUnusuallyHighCount: z
      .string()
      .meta({
        description:
          'The price given for this itinerary seemed oddly high compared to regional trends.',
      })
      .exactOptional(),
    priceUnusuallyLowCount: z
      .string()
      .meta({
        description:
          'The price given for this itinerary seemed oddly low compared to regional trends.',
      })
      .exactOptional(),
    taxesAndFeesMissingCount: z
      .string()
      .meta({ description: 'Taxes and fees were missing from pricing.' })
      .exactOptional(),
  })
  .meta({
    description:
      'The reasons that contributed to the price problem count and the total count for each reason.',
  })

export type PriceProblemCountDetails = z.infer<typeof PriceProblemCountDetailsSchema>

export const PriceUnavailableCountDetailsSchema = z
  .object({
    participationNotLikelyCount: z
      .string()
      .meta({
        description:
          'No price was cached for this itinerary, and no live query was done because your server usually tells us the hotel is unavailable or sold out.',
      })
      .exactOptional(),
    priceUnavailableCount: z
      .string()
      .meta({
        description:
          "Hotel did not participate because it wasn't available for the itinerary dates.",
      })
      .exactOptional(),
  })
  .meta({
    description:
      'The reasons that contributed to the price unavailable count and the total count for each reason.',
  })

export type PriceUnavailableCountDetails = z.infer<typeof PriceUnavailableCountDetailsSchema>

export const MissedParticipationCountDetailsSchema = z
  .object({
    hotelSuspendedCount: z
      .string()
      .meta({
        description:
          'The total number of missed participations due to one or more of your hotels being suspended due to price accuracy violations.',
      })
      .exactOptional(),
    noAvailabilityCount: z
      .string()
      .meta({
        description:
          'The total number of missed participation due to the hotel/itinerary combination being unavailable, or the traveler was ineligible for the rates. To participate in these auctions, you may need to provide more pricing information.',
      })
      .exactOptional(),
    noLandingPageCount: z
      .string()
      .meta({ description: 'No landing page matched the user.' })
      .exactOptional(),
    noPriceCount: z
      .string()
      .meta({
        description:
          'The total number of missed participations due to a price not being offered for the requested itinerary.',
      })
      .exactOptional(),
    noPriceCountDetails: NoPriceCountDetailsSchema.meta({
      description:
        'The reasons that contributed to the no price count (for example, live pricing not available) and the total count for each reason.',
    }).exactOptional(),
    noTaxBreakdownCount: z
      .string()
      .meta({
        description:
          'The total number of missed participation due to one or more of your hotels not specifying taxes and fees separately.',
      })
      .exactOptional(),
    otherReasonCount: z
      .string()
      .meta({ description: 'Hotel did not participate for an unknown reason.' })
      .exactOptional(),
    priceMissingCount: z
      .string()
      .meta({
        description:
          "The total number of missed participations due to either a price not being present in Google's cache or failing to successfully respond to live pricing. Comprised of the following: * Bandwidth depleted * Cache rate missing * Itinerary blocked * Live pricing not set up * Live pricing timeout * Live pricing error",
      })
      .exactOptional(),
    priceMissingCountDetails: PriceMissingCountDetailsSchema.meta({
      description: 'The reasons that contributed to the price missing count.',
    }).exactOptional(),
    priceProblemCount: z
      .string()
      .meta({
        description:
          'The total number of missed participation due to an issue with the accuracy of the price provided for the itinerary. Comprised of the following: * Hotel suspended * Price unusually high * Price unusually low * Taxes and feeds missing',
      })
      .exactOptional(),
    priceProblemCountDetails: PriceProblemCountDetailsSchema.meta({
      description: 'The reasons that contributed to the price problem count.',
    }).exactOptional(),
    priceUnavailableCount: z
      .string()
      .meta({
        description:
          'The total number of missed participation due to price listed as unavailable (-1) for the requested itinerary. Comprised of the following: * Price unavailable * Participation not likely * Other',
      })
      .exactOptional(),
    priceUnavailableCountDetails: PriceUnavailableCountDetailsSchema.meta({
      description: 'The reasons that contributed to the price unavailable count.',
    }).exactOptional(),
  })
  .meta({ description: 'Missed participation count broken down by reason.' })

export type MissedParticipationCountDetails = z.infer<typeof MissedParticipationCountDetailsSchema>

export const RatingSchema = z
  .object({
    ratingScale: z.int32().meta({ description: 'Maximum rating possible.' }).exactOptional(),
    score: z.float32().meta({ description: 'The rating score. (e.g. 8.5)' }).exactOptional(),
    type: z
      .enum(['TYPE_UNSPECIFIED', 'OVERALL'])
      .meta({ description: 'The type of the rating.' })
      .exactOptional(),
  })
  .meta({ description: 'A rating within a vacation rentals Listing. NEXT ID: 4' })

export type Rating = z.infer<typeof RatingSchema>

export const ReviewSchema = z
  .object({
    author: z.string().meta({ description: 'The author of the review.' }).exactOptional(),
    body: z.string().meta({ description: 'The body of the review.' }).exactOptional(),
    languageCode: z
      .string()
      .meta({ description: 'Language of the review, such as "en", "de", etc.' })
      .exactOptional(),
    link: z.string().meta({ description: 'The url of the review.' }).exactOptional(),
    rating: z
      .array(RatingSchema)
      .meta({
        description:
          'Any ratings associated with this review. This is repeated because reviews can include ratings on different aspects of a listing, e.g. location, cleanliness, etc.',
      })
      .exactOptional(),
    reviewTime: z
      .string()
      .meta({ description: 'Unix timestamp (in seconds) of the review, in UTC+0.' })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the review, for example: Great three bedrooms.' })
      .exactOptional(),
    type: z
      .enum(['UNKNOWN', 'EDITORIAL', 'USER'])
      .meta({ description: 'The type of the review.' })
      .exactOptional(),
    visitTime: z
      .string()
      .meta({ description: 'Unix timestamp (in seconds) of when the stay was, in UTC+0.' })
      .exactOptional(),
  })
  .meta({ description: 'A single review in a VR Listing. NEXT ID: 10' })

export type Review = z.infer<typeof ReviewSchema>

export const ParsedListingSchema = z
  .object({
    brand: z
      .string()
      .meta({
        description: 'If not empty, it indicates that this listing belongs to a brand of the feed.',
      })
      .exactOptional(),
    category: z
      .array(LocalizedTextSchema)
      .meta({ description: 'The partner provided category (accommodation type) of the property.' })
      .exactOptional(),
    dataIssueDetail: z
      .array(DataIssueDetailSchema)
      .meta({ description: 'Data issues about this listing' })
      .exactOptional(),
    description: z
      .array(LocalizedTextSchema)
      .meta({ description: 'Description of the property.' })
      .exactOptional(),
    image: z
      .array(ImageSchema)
      .meta({ description: 'Images associated with this listing, localized.' })
      .exactOptional(),
    imprecisionRadiusMeters: z
      .int32()
      .meta({
        description:
          'Represents the accuracy of the location. The listing can be anywhere within the defined circular area.',
      })
      .exactOptional(),
    isServed: z
      .boolean()
      .meta({ description: 'Whether the listing can be served based on non image data alone.' })
      .exactOptional(),
    listingName: z
      .array(LocalizedTextSchema)
      .meta({ description: 'List of localized names.' })
      .exactOptional(),
    location: LatLngSchema.meta({
      description: 'Location of listing in lat/lng (degrees).',
    }).exactOptional(),
    partnerListId: z
      .string()
      .meta({ description: 'The list id on partner lec feed, provided by partner.' })
      .exactOptional(),
    regionCode: z
      .string()
      .meta({ description: 'The country code where the listing is located.' })
      .exactOptional(),
    review: z
      .array(ReviewSchema)
      .meta({
        description:
          'Reviews associated with this listing. Each review proto has a single language attached to it.',
      })
      .exactOptional(),
    unitAttributes: z
      .record(z.string(), z.string())
      .meta({ description: 'VR List attribute.' })
      .exactOptional(),
  })
  .meta({ description: 'A parsed listing' })

export type ParsedListing = z.infer<typeof ParsedListingSchema>

export const ParticipationResultSchema = z
  .object({
    key: KeySchema.meta({ description: 'Key of the result.' }).exactOptional(),
    missedParticipationCount: z
      .string()
      .meta({
        description:
          'The total number of opportunities **not** eligible for the Google Ads auction process. Comprised of the following: * Landing page missing * Price missing * Price problem * Price unavailable * Other',
      })
      .exactOptional(),
    missedParticipationCountDetails: MissedParticipationCountDetailsSchema.meta({
      description:
        'The reasons that contributed to the missed participation count (for example, no availability) and a total count for each reason.',
    }).exactOptional(),
    opportunityCount: z
      .string()
      .meta({
        description:
          'For a specific hotel, the total number of opportunities that were available. Opportunities are the total number of instances when a hotel ad could have been displayed to a user.',
      })
      .exactOptional(),
    participationCount: z
      .string()
      .meta({
        description:
          'The total number of opportunities for which you were eligible to enter in the Google Ads auction process.',
      })
      .exactOptional(),
    participationPercent: z
      .number()
      .meta({
        description:
          'The percentage rate of participation where the number of successfully participated opportunities is divided by the total number of opportunities. For example, if a property was eligible to enter the Google Ads auction 90 times out of 100 opportunities, the participation rate is 90%.',
      })
      .exactOptional(),
    partnerHotelDisplayName: z
      .string()
      .meta({
        description:
          "Partner's hotel display name. This field is only populated when the result is aggregated by `partnerHotelId`.",
      })
      .exactOptional(),
  })
  .meta({
    description: 'Represents a result from querying for participation stats for an account.',
  })

export type ParticipationResult = z.infer<typeof ParticipationResultSchema>

export const PriceViewSchema = z
  .object({
    name: z
      .string()
      .meta({
        description:
          'Resource name in the format `accounts/{account_id}/priceViews/{partner_hotel_id}`.',
      })
      .exactOptional(),
    perItineraryPrices: z
      .array(HotelPricePerItinerarySchema)
      .meta({ description: 'Price for each itinerary.' })
      .exactOptional(),
  })
  .meta({ description: 'A price view. Covers the Prices functionality in pre-v3.0 API versions.' })

export type PriceView = z.infer<typeof PriceViewSchema>

export const PropertyPerformanceResultSchema = z
  .object({
    adsClickCount: z
      .string()
      .meta({ description: 'The total number of ad clicks that were recorded for this result.' })
      .exactOptional(),
    adsClickthroughRate: z
      .number()
      .meta({ description: 'Equal to `ads_click_count` divided by `ads_impression_count`.' })
      .exactOptional(),
    adsImpressionCount: z
      .string()
      .meta({
        description: 'The total number of ad impressions that were recorded for this result.',
      })
      .exactOptional(),
    advanceBookingWindow: z
      .enum([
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
      ])
      .meta({
        description:
          "Difference in days between query date and check-in date in property's local timezone. Only present if `advanceBookingWindow` is specified in `aggregateBy` in the request.",
      })
      .exactOptional(),
    brand: z
      .string()
      .meta({
        description:
          'Partner-specified brand for the property. Only present if `brand` is specified in `aggregateBy` in the request.',
      })
      .exactOptional(),
    clickCount: z
      .string()
      .meta({
        description:
          'The total number of free booking link clicks that were recorded for this result.',
      })
      .exactOptional(),
    clickthroughRate: z
      .number()
      .meta({ description: 'Equal to `click_count` divided by `impression_count`.' })
      .exactOptional(),
    date: DateSchema.meta({
      description:
        'A date within the requested date range. Only present if `date` is specified in `aggregateBy` in the request.',
    }).exactOptional(),
    deviceType: z
      .enum(['DEVICE_UNSPECIFIED', 'DEVICE_UNKNOWN', 'DESKTOP', 'MOBILE', 'TABLET'])
      .meta({
        description:
          'The user’s device type. Only present if `deviceType` is specified in `aggregateBy` in the request.',
      })
      .exactOptional(),
    highIntentUsers: z
      .boolean()
      .meta({
        description:
          'Whether the user’s query indicated a strong interest in booking. Only present if `highIntentUsers` is specified in `aggregateBy` in the request.',
      })
      .exactOptional(),
    impressionCount: z
      .string()
      .meta({
        description:
          'The total number of free booking link impressions that were recorded for this result. This value is rounded to preserve user privacy.',
      })
      .exactOptional(),
    lengthOfStay: z
      .enum([
        'LENGTH_OF_STAY_UNSPECIFIED',
        'LENGTH_OF_STAY_NIGHTS_1',
        'LENGTH_OF_STAY_NIGHTS_2',
        'LENGTH_OF_STAY_NIGHTS_3',
        'LENGTH_OF_STAY_NIGHTS_4_TO_7',
        'LENGTH_OF_STAY_NIGHTS_8_TO_14',
        'LENGTH_OF_STAY_NIGHTS_15_TO_21',
        'LENGTH_OF_STAY_NIGHTS_22_TO_30',
        'LENGTH_OF_STAY_NIGHTS_OVER_30',
      ])
      .meta({
        description:
          'Number of nights between check-in and check-out dates specified by user. Only present if `lengthOfStay` is specified in `aggregateBy` in the request.',
      })
      .exactOptional(),
    occupancy: z
      .enum([
        'OCCUPANCY_UNSPECIFIED',
        'OCCUPANCY_1',
        'OCCUPANCY_2',
        'OCCUPANCY_3',
        'OCCUPANCY_4',
        'OCCUPANCY_OVER_4',
      ])
      .meta({
        description:
          'Requested number of people staying at the property. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.',
      })
      .exactOptional(),
    partnerPropertyDisplayName: z
      .string()
      .meta({
        description:
          "Partner's property name. Only present if `partnerPropertyDisplayName` is specified in `aggregateBy` in the request.",
      })
      .exactOptional(),
    partnerPropertyId: z
      .string()
      .meta({
        description:
          "Partner's property ID. Only present if `partnerPropertyId` is specified in `aggregateBy` in the request.",
      })
      .exactOptional(),
    propertyRegionCode: z
      .string()
      .meta({
        description:
          'ISO 3116 region code of the country/region of the property. Only present if `propertyRegionCode` is specified in `aggregateBy` in the request',
      })
      .exactOptional(),
    userRegionCode: z
      .string()
      .meta({
        description:
          'ISO 3116 region code of the country/region of the user. Only present if `userRegionCode` is specified in `aggregateBy` in the request',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents a result from querying for the property performance report for an account.',
  })

export type PropertyPerformanceResult = z.infer<typeof PropertyPerformanceResultSchema>

export const QueryFreeBookingLinksReportResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    results: z
      .array(FreeBookingLinksResultSchema)
      .meta({ description: 'The list of results that match the query.' })
      .exactOptional(),
  })
  .meta({
    description:
      '**DEPRECATED:** Use `QueryPropertyPerformanceReportResponse` with `PropertyPerformanceReportService` instead. Response message for FreeBookingLinksReportService.QueryFreeBookingLinksReport.',
  })

export type QueryFreeBookingLinksReportResponse = z.infer<
  typeof QueryFreeBookingLinksReportResponseSchema
>

export const QueryParticipationReportResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({ description: 'Pagination token used to retrieve the next page of results.' })
      .exactOptional(),
    results: z
      .array(ParticipationResultSchema)
      .meta({ description: 'The list of results that matches the query.' })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for ParticipationReportService.QueryParticipationReport.',
  })

export type QueryParticipationReportResponse = z.infer<
  typeof QueryParticipationReportResponseSchema
>

export const QueryPropertyPerformanceReportResponseSchema = z
  .object({
    nextPageToken: z
      .string()
      .meta({
        description:
          'Pagination token used to retrieve the next page of results. If this field is omitted, there are no subsequent pages.',
      })
      .exactOptional(),
    results: z
      .array(PropertyPerformanceResultSchema)
      .meta({ description: 'The list of results that match the query.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Response message for PropertyPerformanceReportService.QueryPropertyPerformanceReport.',
  })

export type QueryPropertyPerformanceReportResponse = z.infer<
  typeof QueryPropertyPerformanceReportResponseSchema
>

export const SetLiveOnGoogleRequestSchema = z
  .object({
    liveOnGoogle: z
      .boolean()
      .meta({
        description:
          'Required. Whether the property will show on Google. When true, Google will show the properties if their integration is complete and the property is available. When false, Google will never show the properties.',
      })
      .exactOptional(),
    partnerHotelIds: z
      .array(z.string())
      .meta({
        description: 'Required. Identifies the properties to update with the liveOnGoogle setting.',
      })
      .exactOptional(),
  })
  .meta({ description: 'Request message for HotelService.SetLiveOnGoogle.' })

export type SetLiveOnGoogleRequest = z.infer<typeof SetLiveOnGoogleRequestSchema>

export const SetLiveOnGoogleResponseSchema = z
  .object({
    failedHotelIds: z
      .array(z.string())
      .meta({ description: 'Identifies properties that Google could not update.' })
      .exactOptional(),
    updatedHotelIds: z
      .array(z.string())
      .meta({ description: 'Identifies the updated properties.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for HotelService.SetLiveOnGoogle.' })

export type SetLiveOnGoogleResponse = z.infer<typeof SetLiveOnGoogleResponseSchema>

export const SummarizeHotelViewsResponseSchema = z
  .object({
    lastFeedSubmissionTime: z
      .string()
      .meta({ description: 'Timestamp of the last hotel feed submission.' })
      .exactOptional(),
    lastManifestUpdateTime: z
      .string()
      .meta({ description: 'Timestamp of the last hotel manifest update.' })
      .exactOptional(),
    liveOnGooglePropertyCount: z
      .string()
      .meta({ description: 'The number of properties that are Live on Google.' })
      .exactOptional(),
    matchedPropertyCount: z
      .string()
      .meta({ description: "The number of properties that match Google's manifest." })
      .exactOptional(),
    overclusteredPropertyCount: z
      .string()
      .meta({ description: 'The number of hotels that are considered overclustered.' })
      .exactOptional(),
    overclusteredPropertyWithErrorsCount: z
      .string()
      .meta({
        description: 'The number of overclustered properties that have data-related errors.',
      })
      .exactOptional(),
    unmatchedPropertyCount: z
      .string()
      .meta({ description: 'The number of properties that are considered unmatched.' })
      .exactOptional(),
    unmatchedPropertyWithErrorsCount: z
      .string()
      .meta({ description: 'The number of unmatched properties that have data-related errors.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for HotelViewService.SummarizeHotelViews.' })

export type SummarizeHotelViewsResponse = z.infer<typeof SummarizeHotelViewsResponseSchema>

export const SummarizePriceAccuracyResponseSchema = z
  .object({
    currentBookOnGoogleScore: z
      .enum([
        'PRICE_ACCURACY_STATE_UNSPECIFIED',
        'PRICE_ACCURACY_STATE_UNKNOWN',
        'EXCELLENT',
        'GOOD',
        'POOR',
        'AT_RISK',
        'FAILED',
      ])
      .meta({ description: 'The current Book on Google price accuracy score.' })
      .exactOptional(),
    currentOverallScore: z
      .enum([
        'PRICE_ACCURACY_STATE_UNSPECIFIED',
        'PRICE_ACCURACY_STATE_UNKNOWN',
        'EXCELLENT',
        'GOOD',
        'POOR',
        'AT_RISK',
        'FAILED',
      ])
      .meta({
        description:
          'The current price accuracy score combining both website and Book on Google scores.',
      })
      .exactOptional(),
    currentScore: z
      .enum([
        'PRICE_ACCURACY_STATE_UNSPECIFIED',
        'PRICE_ACCURACY_STATE_UNKNOWN',
        'EXCELLENT',
        'GOOD',
        'POOR',
        'AT_RISK',
        'FAILED',
      ])
      .meta({
        description:
          "The current price accuracy score. Contains the same value as `current_website_score`. For clarity, use either `current_website_score` or 'current_overall_score` depending upon which is needed.",
      })
      .exactOptional(),
    currentWebsiteScore: z
      .enum([
        'PRICE_ACCURACY_STATE_UNSPECIFIED',
        'PRICE_ACCURACY_STATE_UNKNOWN',
        'EXCELLENT',
        'GOOD',
        'POOR',
        'AT_RISK',
        'FAILED',
      ])
      .meta({ description: 'The current website price accuracy score.' })
      .exactOptional(),
    predictedBookOnGoogleScore: z
      .enum([
        'PRICE_ACCURACY_STATE_UNSPECIFIED',
        'PRICE_ACCURACY_STATE_UNKNOWN',
        'EXCELLENT',
        'GOOD',
        'POOR',
        'AT_RISK',
        'FAILED',
      ])
      .meta({ description: 'The predicted Book on Google price accuracy score.' })
      .exactOptional(),
    predictedOverallScore: z
      .enum([
        'PRICE_ACCURACY_STATE_UNSPECIFIED',
        'PRICE_ACCURACY_STATE_UNKNOWN',
        'EXCELLENT',
        'GOOD',
        'POOR',
        'AT_RISK',
        'FAILED',
      ])
      .meta({
        description:
          'The predicted price accuracy score combining both website and Book on Google scores.',
      })
      .exactOptional(),
    predictedScore: z
      .enum([
        'PRICE_ACCURACY_STATE_UNSPECIFIED',
        'PRICE_ACCURACY_STATE_UNKNOWN',
        'EXCELLENT',
        'GOOD',
        'POOR',
        'AT_RISK',
        'FAILED',
      ])
      .meta({
        description:
          "The predicted price accuracy score. Contains the same value as `predicted_website_score`. For clarity, use either `predicted_website_score` or 'predicted_overall_score` depending upon which is needed.",
      })
      .exactOptional(),
    predictedWebsiteScore: z
      .enum([
        'PRICE_ACCURACY_STATE_UNSPECIFIED',
        'PRICE_ACCURACY_STATE_UNKNOWN',
        'EXCELLENT',
        'GOOD',
        'POOR',
        'AT_RISK',
        'FAILED',
      ])
      .meta({ description: 'The predicted website price accuracy score.' })
      .exactOptional(),
    updateTime: z
      .string()
      .meta({ description: 'The update timestamp for the current score.' })
      .exactOptional(),
  })
  .meta({ description: 'Response message for PriceAccuracyViewService.SummarizePriceAccuracy.' })

export type SummarizePriceAccuracyResponse = z.infer<typeof SummarizePriceAccuracyResponseSchema>

export const ValidateReconciliationReportResponseSchema = z
  .object({
    issues: z
      .array(ReconciliationReportValidationIssueSchema)
      .meta({ description: 'Issues that were encountered when validating the file.' })
      .exactOptional(),
    successfulRecordCount: z
      .int32()
      .meta({ description: 'The number of commission records that were successfully validated.' })
      .exactOptional(),
  })
  .meta({
    description: 'Response message for ReconciliationReportService.ValidateReconciliationReport.',
  })

export type ValidateReconciliationReportResponse = z.infer<
  typeof ValidateReconciliationReportResponseSchema
>

export const VerifyListingsRequestSchema = z
  .object({
    xmlListing: z
      .string()
      .meta({
        description:
          'A listing that follows the XML format specified in https://developers.google.com/hotels/hotel-prices/xml-reference/hotel-list-feed.',
      })
      .exactOptional(),
  })
  .meta({
    description: 'Request message for VRPartnerListingVerificationService.VerifyPartnerListings.',
  })

export type VerifyListingsRequest = z.infer<typeof VerifyListingsRequestSchema>

export const VerifyListingsResponseSchema = z
  .object({
    parsedListing: ParsedListingSchema.meta({
      description: 'The parsed listing output.',
    }).exactOptional(),
  })
  .meta({
    description: 'Response message for VRPartnerListingVerificationService.VerifyPartnerListings.',
  })

export type VerifyListingsResponse = z.infer<typeof VerifyListingsResponseSchema>

export const XgafvParamsSchema = z.enum(['1', '2'])
export const AccessTokenParamsSchema = z.string()
export const AltParamsSchema = z.enum(['json', 'media', 'proto'])
export const CallbackParamsSchema = z.string()
export const FieldsParamsSchema = z.string()
export const KeyParamsSchema = z.string()
export const OauthTokenParamsSchema = z.string()
export const PrettyPrintParamsSchema = z.stringbool()
export const QuotaUserParamsSchema = z.string()
export const UploadTypeParamsSchema = z.string()
export const UploadProtocolParamsSchema = z.string()

export const postV3AccountHotelsSetLiveOnGoogleHandler = defineHandler({
  param: z.object({ account: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: SetLiveOnGoogleRequestSchema,
  response: SetLiveOnGoogleResponseSchema,
})

export const getV3NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    includeMatchedPrices: z.stringbool().exactOptional(),
    includeNonScoring: z.stringbool().exactOptional(),
    includePixels: z.stringbool().exactOptional(),
  }),
  response: ReconciliationReportSchema,
})

export const deleteV3NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: EmptySchema,
})

export const patchV3NameHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    allowMissing: z.stringbool().exactOptional(),
    updateMask: z.string().exactOptional(),
  }),
  json: BrandSchema,
  response: BrandSchema,
})

export const getV3NameFreeBookingLinksReportViewsQueryHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    aggregateBy: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: QueryFreeBookingLinksReportResponseSchema,
})

export const getV3NameParticipationReportViewsQueryHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    aggregateBy: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: QueryParticipationReportResponseSchema,
})

export const getV3NamePropertyPerformanceReportViewsQueryHandler = defineHandler({
  param: z.object({ name: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    aggregateBy: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: QueryPropertyPerformanceReportResponseSchema,
})

export const getV3ParentAccountLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListAccountLinksResponseSchema,
})

export const postV3ParentAccountLinksHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: AccountLinkSchema,
  response: AccountLinkSchema,
})

export const getV3ParentBrandsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListBrandsResponseSchema,
})

export const postV3ParentBrandsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    brandId: z.string().exactOptional(),
  }),
  json: BrandSchema,
  response: BrandSchema,
})

export const getV3ParentHotelViewsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    filter: z.string().exactOptional(),
    pageSize: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    pageToken: z.string().exactOptional(),
  }),
  response: ListHotelViewsResponseSchema,
})

export const getV3ParentHotelViewsSummarizeHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SummarizeHotelViewsResponseSchema,
})

export const getV3ParentIconsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListIconsResponseSchema,
})

export const postV3ParentIconsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: IconSchema,
  response: IconSchema,
})

export const postV3ParentListingsVerifyHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: VerifyListingsRequestSchema,
  response: VerifyListingsResponseSchema,
})

export const getV3ParentPriceAccuracyViewsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListPriceAccuracyViewsResponseSchema,
})

export const getV3ParentPriceAccuracyViewsSummarizeHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: SummarizePriceAccuracyResponseSchema,
})

export const getV3ParentPriceCoverageViewsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: ListPriceCoverageViewsResponseSchema,
})

export const getV3ParentPriceCoverageViewsLatestHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  response: PriceCoverageViewSchema,
})

export const getV3ParentReconciliationReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
    endDate: z.string().exactOptional(),
    startDate: z.string().exactOptional(),
  }),
  response: ListReconciliationReportsResponseSchema,
})

export const postV3ParentReconciliationReportsHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReconciliationReportSchema,
  response: CreateReconciliationReportResponseSchema,
})

export const postV3ParentReconciliationReportsValidateHandler = defineHandler({
  param: z.object({ parent: z.string() }),
  query: z.object({
    '$.xgafv': z.enum(['1', '2']).exactOptional(),
    access_token: z.string().exactOptional(),
    alt: z.enum(['json', 'media', 'proto']).exactOptional(),
    callback: z.string().exactOptional(),
    fields: z.string().exactOptional(),
    key: z.string().exactOptional(),
    oauth_token: z.string().exactOptional(),
    prettyPrint: z.stringbool().exactOptional(),
    quotaUser: z.string().exactOptional(),
    upload_protocol: z.string().exactOptional(),
    uploadType: z.string().exactOptional(),
  }),
  json: ReconciliationReportSchema,
  response: ValidateReconciliationReportResponseSchema,
})
