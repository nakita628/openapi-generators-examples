import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AssociationSpecSchema = type({
  associationCategory: type(
    "'HUBSPOT_DEFINED' | 'INTEGRATOR_DEFINED' | 'USER_DEFINED' | 'WORK'",
  ).describe(
    "A string indicating the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
  ),
  associationTypeId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the unique identifier for the type of association.',
  ),
}).describe('Defines the type, direction, and details of the relationship between two CRM objects.')

export type AssociationSpec = typeof AssociationSpecSchema.infer

export const NextPageSchema = type({
  after: type('string').describe(
    'A string representing the paging cursor token for the next set of results.',
  ),
  'link?': type('string').describe('A string containing the URL link to the next page of results.'),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const PreviousPageSchema = type({
  before: type('string').describe('A string token used to retrieve the previous page of results.'),
  'link?': type('string').describe(
    'A string URL that provides a direct link to the previous page of results.',
  ),
}).describe(
  'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
)

export type PreviousPage = typeof PreviousPageSchema.infer

export const PagingSchema = type({ 'next?': NextPageSchema, 'prev?': PreviousPageSchema }).describe(
  'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
)

export type Paging = typeof PagingSchema.infer

export const ExternalLinkMetadataSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the meeting link was created, in ISO 8601 format.'),
  defaultLink: type('boolean').describe(
    'A boolean indicating whether this is the default meeting link.',
  ),
  id: type('string').describe('The unique identifier for the meeting link.'),
  link: type('string').describe('The full URL of the meeting link.'),
  'name?': type('string').describe('The name of the meeting link.'),
  organizerUserId: type('string').describe(
    'The unique identifier of the user who organized the meeting.',
  ),
  'paymentLinkId?': type('string').describe(
    'An integer representing the identifier for the payment link associated with the meeting.',
  ),
  slug: type('string').describe(
    'A string representing the unique part of the URL for the meeting link.',
  ),
  type: type("'GROUP_CALENDAR' | 'PERSONAL_LINK' | 'ROUND_ROBIN_CALENDAR'").describe(
    "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the meeting link was last updated, in ISO 8601 format.'),
  userIdsOfLinkMembers: type('string[]').describe(
    'An array of user IDs representing the members associated with the meeting link.',
  ),
})

export type ExternalLinkMetadata = typeof ExternalLinkMetadataSchema.infer

export const CollectionResponseWithTotalExternalLinkMetadataSchema = type({
  'paging?': PagingSchema,
  results: type(ExternalLinkMetadataSchema)
    .array()
    .describe(
      'An array of external link metadata objects. Each object contains details about an external meeting link.',
    ),
  total: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of external link metadata entries available. This is an integer value.',
  ),
})

export type CollectionResponseWithTotalExternalLinkMetadata =
  typeof CollectionResponseWithTotalExternalLinkMetadataSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const PublicObjectIdSchema = type({
  id: type('string').describe(
    'The unique identifier for the public object. It is a string that serves as a reference to the object within the API.',
  ),
}).describe('Contains the Id of a Public Object')

export type PublicObjectId = typeof PublicObjectIdSchema.infer

export const ExternalAssociationCreateRequestSchema = type({
  to: PublicObjectIdSchema,
  types: type(AssociationSpecSchema)
    .array()
    .describe(
      'An array of association specifications, detailing the types of associations to be created. Each item in the array is an object that defines the association type.',
    ),
})

export type ExternalAssociationCreateRequest = typeof ExternalAssociationCreateRequestSchema.infer

export const ExternalBookingFormFieldSchema = type({
  name: type('string').describe('The name of the form field, represented as a string.'),
  value: type('string').describe(
    'The value associated with the form field, represented as a string.',
  ),
})

export type ExternalBookingFormField = typeof ExternalBookingFormFieldSchema.infer

export const ExternalTimeRangeSchema = type({
  end: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The end of the time range, represented as an integer in int64 format.'),
  start: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The start of the time range, represented as an integer in int64 format.'),
})

export type ExternalTimeRange = typeof ExternalTimeRangeSchema.infer

export const ExternalUserProfileSchema = type({
  email: type('string').describe(
    'The email address of the user. This is a required string property.',
  ),
  'firstName?': type('string').describe('The first name of the user. It is a string.'),
  'fullName?': type('string').describe(
    'The full name of the user, combining first and last names. It is a string.',
  ),
  'lastName?': type('string').describe('The last name of the user. It is a string.'),
})

export type ExternalUserProfile = typeof ExternalUserProfileSchema.infer

export const ExternalMeetingsUserSchema = type({
  calendarProvider: type("'EXCHANGE' | 'GOOGLE' | 'OFFICE365' | 'UNKNOWN'").describe(
    "The calendar service provider used by the user. Valid values include 'GOOGLE', 'OFFICE365', 'EXCHANGE', and 'UNKNOWN'.",
  ),
  id: type('string').describe('The unique identifier for the meetings user.'),
  isSalesStarter: type('boolean').describe(
    'A boolean indicating whether the user is a sales starter.',
  ),
  userId: type('string').describe(
    'The unique identifier for the user associated with the meetings service.',
  ),
  userProfile: ExternalUserProfileSchema,
})

export type ExternalMeetingsUser = typeof ExternalMeetingsUserSchema.infer

export const ExternalUserBusyTimesSchema = type({
  busyTimes: type(ExternalTimeRangeSchema)
    .array()
    .describe(
      'An array of time ranges during which the user is busy. Each time range is represented by an object with start and end times.',
    ),
  isOffline: type('boolean').describe(
    'A boolean indicating whether the user is currently offline.',
  ),
  meetingsUser: ExternalMeetingsUserSchema,
})

export type ExternalUserBusyTimes = typeof ExternalUserBusyTimesSchema.infer

export const ExternalBrandingMetadataSchema = type({
  'accent2Color?': type('string').describe(
    'The second accent color used for branding, represented as a string.',
  ),
  'accentColor?': type('string').describe(
    'The accent color used for branding, represented as a string.',
  ),
  'companyAddressLine1?': type('string').describe("The first line of the company's address."),
  'companyAddressLine2?': type('string').describe(
    "The second line of the company's address, if applicable.",
  ),
  'companyAvatar?': type('string').describe("The URL of the company's avatar image."),
  'companyCity?': type('string').describe('The city where the company is located.'),
  'companyCountry?': type('string').describe('The country where the company is located.'),
  'companyDomain?': type('string').describe('The domain of the company, typically used in URLs.'),
  'companyName?': type('string').describe('The name of the company.'),
  'companyState?': type('string').describe('The state or region where the company is located.'),
  'companyZip?': type('string').describe("The postal or ZIP code of the company's location."),
  logoAltText: type('string').describe(
    'The alternative text for the company logo, used for accessibility.',
  ),
  'logoHeight?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the company logo in pixels.',
  ),
  'logoUrl?': type('string').describe('The URL of the company logo image.'),
  'logoWidth?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the company logo in pixels.',
  ),
  'primaryColor?': type('string').describe(
    'The primary color used for branding, represented as a string.',
  ),
  'secondaryColor?': type('string').describe(
    'The secondary color used for branding, represented as a string.',
  ),
  showMarketingAd: type('boolean').describe(
    'Indicates whether a marketing advertisement should be displayed. This is a boolean value.',
  ),
  showSalesAd: type('boolean').describe(
    'Indicates whether a sales advertisement should be displayed. This is a boolean value.',
  ),
})

export type ExternalBrandingMetadata = typeof ExternalBrandingMetadataSchema.infer

export const ExternalClosedRangeSchema = type({
  end: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ending point of the range, represented as an integer in int64 format.'),
  start: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The starting point of the range, represented as an integer in int64 format.'),
})

export type ExternalClosedRange = typeof ExternalClosedRangeSchema.infer

export const ExternalLinkDisplayInfoSchema = type({
  'avatar?': type('string').describe(
    'A string representing the URL of the avatar image to be displayed.',
  ),
  'companyAvatar?': type('string').describe(
    'A string representing the URL of the company avatar image to be displayed.',
  ),
  'headline?': type('string').describe(
    'A string representing the headline text to be displayed with the meeting link.',
  ),
  'publicDisplayAvatarOption?': type("'COMPANY_LOGO' | 'CUSTOM_AVATAR' | 'PROFILE_IMAGE'").describe(
    "A string indicating the avatar display option, with valid values including 'PROFILE_IMAGE', 'COMPANY_LOGO', and 'CUSTOM_AVATAR'.",
  ),
})

export type ExternalLinkDisplayInfo = typeof ExternalLinkDisplayInfoSchema.infer

export const ExternalOptionSchema = type({
  description: type('string').describe('A string providing a detailed description of the option.'),
  displayOrder: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer indicating the order in which the option should be displayed relative to other options.',
  ),
  doubleData: type('number').describe(
    'A number that may hold additional data associated with the option.',
  ),
  hidden: type('boolean').describe(
    'A boolean indicating whether the option is hidden from display.',
  ),
  label: type('string').describe('A string representing the display name of the option.'),
  readOnly: type('boolean').describe(
    'A boolean indicating whether the option is read-only and cannot be modified.',
  ),
  value: type('string').describe(
    'A string representing the internal value associated with the option.',
  ),
})

export type ExternalOption = typeof ExternalOptionSchema.infer

export const ExternalLinkFormFieldSchema = type({
  fieldType: type('string').describe(
    'The type of the form field, represented as a string, indicating the kind of input expected.',
  ),
  isCustom: type('boolean').describe(
    'A boolean indicating whether the form field is a custom field defined by the user.',
  ),
  isRequired: type('boolean').describe(
    'A boolean indicating whether the form field is mandatory for the user to fill out.',
  ),
  label: type('string').describe(
    'The display label for the form field, shown to users, represented as a string.',
  ),
  name: type('string').describe(
    'The unique name identifier for the form field, represented as a string.',
  ),
  options: type(ExternalOptionSchema)
    .array()
    .describe(
      'An array of options available for the form field, applicable if the field type supports multiple choices.',
    ),
  type: type('string').describe(
    'The specific data type of the form field, represented as a string.',
  ),
})

export type ExternalLinkFormField = typeof ExternalLinkFormFieldSchema.infer

export const ExternalGuestSettingsSchema = type({
  canAddGuests: type('boolean').describe(
    'A boolean indicating whether guests can be added to the meeting.',
  ),
  maxGuestCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer specifying the maximum number of guests that can be added to the meeting.',
  ),
})

export type ExternalGuestSettings = typeof ExternalGuestSettingsSchema.infer

export const ExternalCommunicationConsentCheckboxSchema = type({
  communicationTypeId: type('string').describe(
    'A string representing the unique identifier for the type of communication this checkbox pertains to.',
  ),
  label: type('string').describe(
    'A string that contains the text label displayed next to the checkbox, describing the communication type or purpose.',
  ),
  required: type('boolean').describe(
    'A boolean indicating whether this checkbox must be checked by the user to proceed, signifying mandatory consent.',
  ),
})

export type ExternalCommunicationConsentCheckbox =
  typeof ExternalCommunicationConsentCheckboxSchema.infer

export const ExternalLegalConsentOptionsSchema = type({
  communicationConsentCheckboxes: type(ExternalCommunicationConsentCheckboxSchema)
    .array()
    .describe(
      'An array of communication consent checkboxes, each defined by an ExternalCommunicationConsentCheckbox object.',
    ),
  communicationConsentText: type('string').describe(
    'A string containing the text for communication consent.',
  ),
  isLegitimateInterest: type('boolean').describe(
    'A boolean indicating whether legitimate interest is applicable.',
  ),
  'legitimateInterestLegalBasis?': type(
    "'CONSENT_WITH_NOTICE' | 'LEGITIMATE_INTEREST_CLIENT' | 'LEGITIMATE_INTEREST_OTHER' | 'LEGITIMATE_INTEREST_PQL' | 'NON_GDPR' | 'PERFORMANCE_OF_CONTRACT' | 'PROCESS_AND_STORE'",
  ).describe(
    "A string indicating the legal basis for legitimate interest. Valid values include 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
  ),
  legitimateInterestSubscriptionTypes: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'An array of integers representing the subscription types that fall under legitimate interest.',
    ),
  privacyPolicyText: type('string').describe(
    'A string containing the text for the privacy policy.',
  ),
  processingConsentCheckboxLabel: type('string').describe(
    'A string representing the label for the processing consent checkbox.',
  ),
  processingConsentFooterText: type('string').describe(
    'A string containing the footer text for processing consent.',
  ),
  processingConsentText: type('string').describe(
    'A string containing the text for processing consent.',
  ),
  processingConsentType: type("'IMPLICIT' | 'REQUIRED_CHECKBOX'").describe(
    "A string indicating the type of processing consent. Valid values are 'IMPLICIT' and 'REQUIRED_CHECKBOX'.",
  ),
})

export type ExternalLegalConsentOptions = typeof ExternalLegalConsentOptionsSchema.infer

export const ExternalMeetingsWelcomeScreenInfoSchema = type({
  'description?': type('string').describe(
    'A descriptive text shown on the welcome screen. It is a string value.',
  ),
  'logoUrl?': type('string').describe(
    'The URL of the logo image displayed on the welcome screen. It is a string value.',
  ),
  'showWelcomeScreen?': type('boolean').describe(
    'A boolean indicating whether the welcome screen should be displayed to users.',
  ),
  'title?': type('string').describe(
    'The title displayed on the welcome screen. It is a string value.',
  ),
  'useCompanyLogo?': type('boolean').describe(
    "A boolean indicating whether the company's logo should be used on the welcome screen.",
  ),
})

export type ExternalMeetingsWelcomeScreenInfo = typeof ExternalMeetingsWelcomeScreenInfoSchema.infer

export const ExternalMeetingsLinkSettingsSchema = type({
  availability: type({ '[string]': ExternalClosedRangeSchema }).describe(
    'An object representing the availability settings for the meeting link, with additional properties for closed ranges.',
  ),
  'customAvailabilityEndDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the custom availability end date as a Unix timestamp in milliseconds.',
    ),
  'customAvailabilityStartDate?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'An integer representing the custom availability start date as a Unix timestamp in milliseconds.',
    ),
  'displayInfo?': ExternalLinkDisplayInfoSchema,
  durations: type(
    type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  )
    .array()
    .describe(
      'An array of integers representing the possible durations for meetings in milliseconds.',
    ),
  formFields: type(ExternalLinkFormFieldSchema)
    .array()
    .describe('An array of form fields that are included in the meeting link form.'),
  'guestSettings?': ExternalGuestSettingsSchema,
  'language?': type('string').describe(
    'A string representing the language setting for the meeting link.',
  ),
  legalConsentEnabled: type('boolean').describe(
    'A boolean indicating whether legal consent is required for the meeting link.',
  ),
  'legalConsentOptions?': ExternalLegalConsentOptionsSchema,
  'locale?': type('string').describe(
    'A string representing the locale setting for the meeting link.',
  ),
  'location?': type('string').describe(
    'A string representing the location information for the meeting.',
  ),
  meetingBufferTime: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the buffer time between meetings in milliseconds.'),
  ownerPrioritized: type('boolean').describe(
    'A boolean indicating whether the meeting owner is prioritized in scheduling.',
  ),
  'redirectUrl?': type('string').describe(
    'A string representing the URL to which users are redirected after booking a meeting.',
  ),
  startTimeIncrementMinutes: type(
    "'FIFTEEN' | 'FIVE' | 'FORTY_FIVE' | 'MEETING_DURATION' | 'NINETY' | 'ONE_HUNDRED_TWENTY' | 'SIXTY' | 'TEN' | 'THIRTY' | 'TWENTY'",
  ).describe(
    "A string indicating the increment for start times, with valid values including 'MEETING_DURATION', 'FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FORTY_FIVE', 'SIXTY', 'NINETY', and 'ONE_HUNDRED_TWENTY'.",
  ),
  weeksToAdvertise: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the number of weeks to advertise the meeting link.',
  ),
  'welcomeScreenInfo?': ExternalMeetingsWelcomeScreenInfoSchema,
})

export type ExternalMeetingsLinkSettings = typeof ExternalMeetingsLinkSettingsSchema.infer

export const ExternalMeetingAvailabilitySchema = type({
  endMillisUtc: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The end time of the meeting availability, represented as a Unix timestamp in milliseconds.',
    ),
  startMillisUtc: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The start time of the meeting availability, represented as a Unix timestamp in milliseconds.',
    ),
})

export type ExternalMeetingAvailability = typeof ExternalMeetingAvailabilitySchema.infer

export const ExternalLinkAvailabilityForDurationSchema = type({
  availabilities: type(ExternalMeetingAvailabilitySchema)
    .array()
    .describe(
      "An array of available time slots for the specified meeting duration. Each item in the array is an object representing a time slot's start and end times.",
    ),
  meetingDurationMillis: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The duration of the meeting in milliseconds. This is an integer value representing the length of the meeting.',
    ),
})

export type ExternalLinkAvailabilityForDuration =
  typeof ExternalLinkAvailabilityForDurationSchema.infer

export const ExternalLinkAvailabilitySchema = type({
  hasMore: type('boolean').describe(
    'A boolean indicating whether there are more available meeting times beyond those currently provided.',
  ),
  linkAvailabilityByDuration: type({
    '[string]': ExternalLinkAvailabilityForDurationSchema,
  }).describe(
    'An object where each key is a duration and the value is an availability object for that duration. This provides detailed availability information for each specified meeting duration.',
  ),
})

export type ExternalLinkAvailability = typeof ExternalLinkAvailabilitySchema.infer

export const ExternalBookingInfoSchema = type({
  allUsersBusyTimes: type(ExternalUserBusyTimesSchema)
    .array()
    .describe(
      'An array of objects representing the busy times for all users associated with the meeting link.',
    ),
  'brandingMetadata?': ExternalBrandingMetadataSchema,
  customParams: ExternalMeetingsLinkSettingsSchema,
  isOffline: type('boolean').describe('A boolean indicating whether the meeting link is offline.'),
  'linkAvailability?': ExternalLinkAvailabilitySchema,
  linkId: type('string').describe('The unique identifier for the meeting link.'),
  linkType: type("'GROUP_CALENDAR' | 'PERSONAL_LINK' | 'ROUND_ROBIN_CALENDAR'").describe(
    "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
  ),
})

export type ExternalBookingInfo = typeof ExternalBookingInfoSchema.infer

export const ExternalCalendarMeetingEventCreatePropertiesSchema = type({
  'hs_activity_type?': type('string').describe(
    'The type of activity for the meeting. This is a string value.',
  ),
  'hs_attachment_ids?': type('string[]').describe(
    'An array of strings representing the IDs of attachments associated with the meeting.',
  ),
  'hs_attendee_owner_ids?': type('string[]').describe(
    'An array of strings representing the IDs of the owners of the attendees for the meeting.',
  ),
  'hs_internal_meeting_notes?': type('string').describe(
    'Internal notes for the meeting. This is a string value.',
  ),
  'hs_meeting_body?': type('string').describe(
    'The body content or description of the meeting. This is a string value.',
  ),
  hs_meeting_end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the meeting, in ISO 8601 format.'),
  'hs_meeting_location?': type('string').describe(
    'The location of the meeting. This is a string value.',
  ),
  'hs_meeting_location_type?': type("'ADDRESS' | 'CUSTOM' | 'PHONE'").describe(
    "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
  ),
  hs_meeting_outcome: type('string').describe('A string representing the outcome of the meeting.'),
  hs_meeting_start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the meeting, in ISO 8601 format.'),
  hs_meeting_title: type('string').describe('The title of the meeting. This is a string value.'),
  hs_timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the meeting event was created, in ISO 8601 format.'),
  hubspot_owner_id: type('string').describe(
    'The unique identifier of the HubSpot owner associated with the meeting.',
  ),
})

export type ExternalCalendarMeetingEventCreateProperties =
  typeof ExternalCalendarMeetingEventCreatePropertiesSchema.infer

export const ExternalReminderSchema = type({
  numberOfTimeUnits: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of time units before the meeting when the reminder should be sent. This is an integer value.',
  ),
  timeUnit: type("'DAYS' | 'HOURS' | 'MINUTES' | 'WEEKS'").describe(
    "The unit of time for the reminder. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
  ),
})

export type ExternalReminder = typeof ExternalReminderSchema.infer

export const ExternalEmailReminderScheduleSchema = type({
  reminders: type(ExternalReminderSchema)
    .array()
    .describe(
      'An array of ExternalReminder objects that specify the timing and frequency of the email reminders.',
    ),
  shouldIncludeInviteDescription: type('boolean').describe(
    'A boolean indicating whether the invite description should be included in the email reminder.',
  ),
})

export type ExternalEmailReminderSchedule = typeof ExternalEmailReminderScheduleSchema.infer

export const ExternalCalendarMeetingEventCreateRequestSchema = type({
  associations: type(ExternalAssociationCreateRequestSchema)
    .array()
    .describe(
      'An array of associations related to the meeting event, each represented by an ExternalAssociationCreateRequest object.',
    ),
  emailReminderSchedule: ExternalEmailReminderScheduleSchema,
  properties: ExternalCalendarMeetingEventCreatePropertiesSchema,
  timezone: type('string').describe(
    'A string representing the timezone in which the meeting event is scheduled.',
  ),
})

export type ExternalCalendarMeetingEventCreateRequest =
  typeof ExternalCalendarMeetingEventCreateRequestSchema.infer

export const ExternalCalendarMeetingEventResponsePropertiesSchema = type({
  'hs_activity_type?': type('string').describe('The type of activity associated with the meeting.'),
  'hs_attachment_ids?': type('string[]').describe(
    'An array of unique identifiers for attachments associated with the meeting.',
  ),
  'hs_attendee_owner_ids?': type('string[]').describe(
    'An array of unique identifiers for the owners of the attendees.',
  ),
  hs_engagement_source: type
    .enumerated(
      'ACADEMY',
      'ACCEPTANCE_TEST',
      'ACTIVITY_AUTO_ASSOCIATE',
      'ACTIVITY_LOG_REVERT',
      'ADS',
      'AI_GROUP',
      'ANALYTICS',
      'API',
      'APPROVALS',
      'ASSISTS',
      'ASSOCIATIONS',
      'AUTO_ASSOCIATE_BY_DOMAIN',
      'AUTOMATION_JOURNEY',
      'AUTOMATION_PLATFORM',
      'AVATARS_SERVICE',
      'BATCH_UPDATE',
      'BCC_TO_CRM',
      'BEHAVIORAL_EVENTS',
      'BET_ASSIGNMENT',
      'BET_CRM_CONNECTOR',
      'BIDEN',
      'BILLING',
      'BOT',
      'BREEZE_AGENT',
      'CALCULATED',
      'CENTRAL_EXCHANGE_RATES',
      'CHATSPOT',
      'CLONE_OBJECTS',
      'COMMUNICATOR',
      'COMPANIES',
      'COMPANY_FAMILIES',
      'COMPANY_INSIGHTS',
      'CONNECTED_ACCOUNT',
      'CONTACTS',
      'CONTACTS_WEB',
      'CONTENT_MEMBERSHIP',
      'CONVERSATIONAL_ENRICHMENT',
      'CONVERSATIONS',
      'CRM_PROCESSES_PLATFORM',
      'CRM_UI',
      'CRM_UI_BULK_ACTION',
      'CUSTOMER_AGENT',
      'CUSTOMER_PORTAL',
      'DATA_ENRICHMENT',
      'DATA_QUALITY',
      'DATASET',
      'DEALS',
      'DEFAULT',
      'DELETE_OBJECTS',
      'DI_WRITE_TO_CRM',
      'EMAIL',
      'EMAIL_INBOX_IMPORT',
      'EMAIL_INTEGRATION',
      'ENGAGEMENTS',
      'EXTENSION',
      'FILE_MANAGER',
      'FLYWHEEL_PRODUCT_DATA_SYNC',
      'FORECASTING',
      'FORM',
      'FORWARD_TO_CRM',
      'GMAIL_INTEGRATION',
      'GOALS',
      'HEISENBERG',
      'HELP_DESK',
      'HELP_DESK_AI',
      'IMPORT',
      'INTEGRATION',
      'INTEGRATIONS_PLATFORM',
      'INTEGRATIONS_SYNC',
      'INTENT',
      'INTERNAL_PROCESSING',
      'LEADIN',
      'LEGAL_BASIS_REMEDIATION',
      'MARKET_SOURCING',
      'MARKETPLACE',
      'MARKETS',
      'MEETINGS',
      'MERGE_COMPANIES',
      'MERGE_CONTACTS',
      'MERGE_OBJECTS',
      'MERGE_REVERT_OBJECTS',
      'MICROAPPS',
      'MIGRATION',
      'MOBILE_ANDROID',
      'MOBILE_IOS',
      'PAYMENTS',
      'PIPELINE_SETTINGS',
      'PLAYBOOKS',
      'PORTAL_OBJECT_SYNC',
      'PORTAL_USER_ASSOCIATOR',
      'PRESENTATIONS',
      'PRIMARY_AUTOMATION',
      'PROPERTY_DEFAULT_VALUE',
      'PROPERTY_RESTORE',
      'PROPERTY_SETTINGS',
      'PROSPECTING_AGENT',
      'QUOTAS',
      'QUOTES',
      'RECYCLING_BIN',
      'RESTORE_OBJECTS',
      'REVENUE_PLATFORM',
      'SALES',
      'SALES_MESSAGES',
      'SALESFORCE',
      'SEQUENCES',
      'SETTINGS',
      'SIDEKICK',
      'SIGNALS',
      'SLACK_INTEGRATION',
      'SMART_DATA_CAPTURE',
      'SOCIAL',
      'SUCCESS',
      'TALLY',
      'TASK',
      'UNKNOWN',
      'WAL_INCREMENTAL',
      'WORK_UI',
      'WORKFLOW_CONTACT_DELETE_ACTION',
      'WORKFLOWS',
    )
    .describe(
      "The source of the engagement. Valid values include a wide range of sources such as 'UNKNOWN', 'IMPORT', 'API', 'FORM', and many others.",
    ),
  hs_engagement_source_id: type('string').describe(
    'The unique identifier for the source of the engagement.',
  ),
  'hs_include_description_in_reminder?': type('string').describe(
    'Indicates whether the meeting description should be included in reminders.',
  ),
  'hs_internal_meeting_notes?': type('string').describe('Internal notes related to the meeting.'),
  'hs_meeting_body?': type('string').describe('The body or description of the meeting.'),
  hs_meeting_end_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end time of the meeting, in ISO 8601 format.'),
  'hs_meeting_external_url?': type('string').describe(
    'The external URL associated with the meeting.',
  ),
  'hs_meeting_location?': type('string').describe('The location where the meeting is held.'),
  'hs_meeting_location_type?': type("'ADDRESS' | 'CUSTOM' | 'PHONE'").describe(
    "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
  ),
  hs_meeting_outcome: type('string').describe('The outcome of the meeting.'),
  hs_meeting_start_time: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the meeting, in ISO 8601 format.'),
  hs_meeting_title: type('string').describe('The title of the meeting.'),
  hs_timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A timestamp indicating when the meeting event was recorded, in ISO 8601 format.'),
  'hs_unique_id?': type('string').describe('A unique identifier for the meeting event.'),
  'hubspot_owner_id?': type('string').describe(
    'The unique identifier of the HubSpot owner associated with the meeting.',
  ),
})

export type ExternalCalendarMeetingEventResponseProperties =
  typeof ExternalCalendarMeetingEventResponsePropertiesSchema.infer

export const ExternalCalenderMeetingEventResponseSchema = type({
  createdAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the calendar meeting event was created, in ISO 8601 format.'),
  id: type('string').describe('The unique identifier for the calendar meeting event.'),
  lastUpdatedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time when the calendar meeting event was last updated, in ISO 8601 format.',
  ),
  properties: ExternalCalendarMeetingEventResponsePropertiesSchema,
})

export type ExternalCalenderMeetingEventResponse =
  typeof ExternalCalenderMeetingEventResponseSchema.infer

export const ExternalLegalConsentResponseSchema = type({
  communicationTypeId: type('string').describe(
    'A string representing the unique identifier for the type of communication for which consent is being recorded.',
  ),
  consented: type('boolean').describe(
    'A boolean indicating whether the user has given consent for the communication type. It is true if consent is given, otherwise false.',
  ),
})

export type ExternalLegalConsentResponse = typeof ExternalLegalConsentResponseSchema.infer

export const ExternalLinkAvailabilityAndBusyTimesSchema = type({
  allUsersBusyTimes: type(ExternalUserBusyTimesSchema)
    .array()
    .describe(
      "An array of objects representing the busy times for all users associated with the meeting link. Each object includes the user's busy time ranges.",
    ),
  'linkAvailability?': ExternalLinkAvailabilitySchema,
})

export type ExternalLinkAvailabilityAndBusyTimes =
  typeof ExternalLinkAvailabilityAndBusyTimesSchema.infer

export const ExternalMeetingBookingSchema = type({
  duration: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('An integer representing the duration of the meeting in minutes.'),
  email: type('string').describe('The email address of the person booking the meeting.'),
  firstName: type('string').describe('The first name of the person booking the meeting.'),
  formFields: type(ExternalBookingFormFieldSchema)
    .array()
    .describe(
      'An array of form fields filled out by the participant, each containing a name and value.',
    ),
  lastName: type('string').describe('The last name of the person booking the meeting.'),
  legalConsentResponses: type(ExternalLegalConsentResponseSchema)
    .array()
    .describe(
      'An array of legal consent responses, each detailing the consent given by the participant.',
    ),
  likelyAvailableUserIds: type('string[]').describe(
    'An array of strings representing the user IDs of those likely available for the meeting.',
  ),
  'locale?': type('string').describe(
    'A string representing the locale of the person booking the meeting.',
  ),
  slug: type('string').describe(
    'A string representing the unique identifier for the meeting link.',
  ),
  startTime: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start time of the meeting in ISO 8601 date-time format.'),
  'timezone?': type('string').describe(
    'A string representing the timezone of the person booking the meeting.',
  ),
})

export type ExternalMeetingBooking = typeof ExternalMeetingBookingSchema.infer

export const ExternalValidatedFormFieldSchema = type({
  'fieldType?': type('string').describe('The type of the form field, represented as a string.'),
  isCustom: type('boolean').describe(
    'A boolean indicating whether the form field is custom-defined.',
  ),
  label: type('string').describe('The display label for the form field, represented as a string.'),
  name: type('string').describe('The name of the form field, represented as a string.'),
  'translatedLabel?': type('string').describe(
    'The translated label for the form field, represented as a string.',
  ),
  value: type('string').describe('The value assigned to the form field, represented as a string.'),
  'valueLabel?': type('string').describe("A label for the field's value, represented as a string."),
})

export type ExternalValidatedFormField = typeof ExternalValidatedFormFieldSchema.infer

export const ExternalMeetingBookingResponseSchema = type({
  bookingTimezone: type('string').describe(
    'The timezone in which the meeting was booked, represented as a string.',
  ),
  calendarEventId: type('string').describe(
    'The unique identifier for the calendar event associated with this meeting.',
  ),
  contactId: type('string').describe(
    'The unique identifier for the contact associated with this meeting.',
  ),
  duration: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The duration of the meeting in minutes, represented as an integer.'),
  end: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The end date and time of the meeting, in ISO 8601 format.'),
  formFields: type(ExternalValidatedFormFieldSchema)
    .array()
    .describe(
      'An array of validated form fields submitted during the booking process, each represented by an ExternalValidatedFormField object.',
    ),
  guestEmails: type('string[]').describe(
    'An array of email addresses for the guests invited to the meeting.',
  ),
  isOffline: type('boolean').describe(
    'A boolean indicating whether the meeting is offline (true) or online (false).',
  ),
  legalConsentResponses: type(ExternalLegalConsentResponseSchema)
    .array()
    .describe(
      'An array of legal consent responses associated with the meeting, each represented by an ExternalLegalConsentResponse object.',
    ),
  'locale?': type('string').describe(
    'The locale setting for the meeting, represented as a string.',
  ),
  'location?': type('string').describe('The location of the meeting, represented as a string.'),
  start: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The start date and time of the meeting, in ISO 8601 format.'),
  subject: type('string').describe('The subject or title of the meeting, represented as a string.'),
  'webConferenceMeetingId?': type('string').describe(
    'The unique identifier for the web conference meeting, if applicable.',
  ),
  'webConferenceUrl?': type('string').describe(
    'The URL for the web conference associated with the meeting, if applicable.',
  ),
})

export type ExternalMeetingBookingResponse = typeof ExternalMeetingBookingResponseSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.objects.appointments.sensitive.write.v2': '',
        'crm.objects.appointments.write': '',
        'crm.objects.commercepayments.write': '',
        'crm.objects.companies.highly_sensitive.write.v2': '',
        'crm.objects.companies.sensitive.write.v2': '',
        'crm.objects.companies.write': '',
        'crm.objects.contacts.highly_sensitive.write.v2': '',
        'crm.objects.contacts.sensitive.write.v2': '',
        'crm.objects.contacts.write': '',
        'crm.objects.courses.write': '',
        'crm.objects.deals.highly_sensitive.write.v2': '',
        'crm.objects.deals.sensitive.write.v2': '',
        'crm.objects.deals.write': '',
        'crm.objects.goals.write': '',
        'crm.objects.line_items.write': '',
        'crm.objects.listings.write': '',
        'crm.objects.meetings.write': '',
        'crm.objects.products.write': '',
        'crm.objects.projects.highly_sensitive.write': '',
        'crm.objects.projects.sensitive.write': '',
        'crm.objects.projects.write': '',
        'crm.objects.services.write': '',
        'crm.objects.tickets.write': '',
        'crm.schemas.meetings.write': '',
        'scheduler.meetings.meeting-link.read': '',
        'tickets.highly_sensitive.v2': '',
        'tickets.sensitive.v2': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.appointments.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.appointments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.commercepayments.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.companies.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.companies.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.contacts.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.courses.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.deals.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.goals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.line_items.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.listings.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.meetings.write': { user: ['public', 'private'], developer: false },
    'crm.objects.products.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.projects.highly_sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.sensitive.write': { portal: ['private'], developer: false },
    'crm.objects.projects.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.services.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.meetings.write': { user: ['public', 'private'], developer: false },
    'scheduler.meetings.meeting-link.read': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'tickets.highly_sensitive.v2': { portal: ['private'], developer: false },
    'tickets.sensitive.v2': { portal: ['private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postScheduler202609MeetingsCalendarHandler = defineHandler({
  query: { '~standard': type({ organizerUserId: 'string' })['~standard'] },
  json: { '~standard': ExternalCalendarMeetingEventCreateRequestSchema['~standard'] },
  response: { '~standard': ExternalCalenderMeetingEventResponseSchema['~standard'] },
})

export const getScheduler202609MeetingsMeetingLinksHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'name?': 'string',
      'organizerUserId?': 'string',
      'type?': "'GROUP_CALENDAR' | 'PERSONAL_LINK' | 'ROUND_ROBIN_CALENDAR'",
    })['~standard'],
  },
  response: { '~standard': CollectionResponseWithTotalExternalLinkMetadataSchema['~standard'] },
})

export const postScheduler202609MeetingsMeetingLinksBookHandler = defineHandler({
  json: { '~standard': ExternalMeetingBookingSchema['~standard'] },
  response: { '~standard': ExternalMeetingBookingResponseSchema['~standard'] },
})

export const getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  query: {
    '~standard': type({
      timezone: 'string',
      'monthOffset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ExternalLinkAvailabilityAndBusyTimesSchema['~standard'] },
})

export const getScheduler202609MeetingsMeetingLinksBookSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  query: { '~standard': type({ timezone: 'string' })['~standard'] },
  response: { '~standard': ExternalBookingInfoSchema['~standard'] },
})
