import { t } from 'elysia'

export const AssociationSpecSchema = t.Object(
  {
    associationCategory: t.UnionEnum(
      ['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'],
      {
        example: null,
        description:
          "A string indicating the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        default: undefined,
      },
    ),
    associationTypeId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the unique identifier for the type of association.',
    }),
  },
  {
    example: null,
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
  },
)

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description: 'A string representing the paging cursor token for the next set of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string containing the URL link to the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const PreviousPageSchema = t.Object(
  {
    before: t.String({
      example: null,
      description: 'A string token used to retrieve the previous page of results.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string URL that provides a direct link to the previous page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  },
)

export const PagingSchema = t.Object(
  { next: t.Optional(NextPageSchema), prev: t.Optional(PreviousPageSchema) },
  {
    example: null,
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  },
)

export const ExternalLinkMetadataSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the meeting link was created, in ISO 8601 format.',
    }),
    defaultLink: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this is the default meeting link.',
    }),
    id: t.String({ example: null, description: 'The unique identifier for the meeting link.' }),
    link: t.String({ example: null, description: 'The full URL of the meeting link.' }),
    name: t.Optional(t.String({ example: null, description: 'The name of the meeting link.' })),
    organizerUserId: t.String({
      example: null,
      description: 'The unique identifier of the user who organized the meeting.',
    }),
    paymentLinkId: t.Optional(
      t.String({
        example: null,
        description:
          'An integer representing the identifier for the payment link associated with the meeting.',
      }),
    ),
    slug: t.String({
      example: null,
      description: 'A string representing the unique part of the URL for the meeting link.',
    }),
    type: t.UnionEnum(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR'], {
      example: null,
      description:
        "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
      default: undefined,
    }),
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the meeting link was last updated, in ISO 8601 format.',
      }),
    ),
    userIdsOfLinkMembers: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of user IDs representing the members associated with the meeting link.',
    }),
  },
  { example: null },
)

export const CollectionResponseWithTotalExternalLinkMetadataSchema = t.Object(
  {
    paging: t.Optional(PagingSchema),
    results: t.Array(ExternalLinkMetadataSchema, {
      example: null,
      description:
        'An array of external link metadata objects. Each object contains details about an external meeting link.',
    }),
    total: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The total number of external link metadata entries available. This is an integer value.',
    }),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const PublicObjectIdSchema = t.Object(
  {
    id: t.String({
      example: null,
      description:
        'The unique identifier for the public object. It is a string that serves as a reference to the object within the API.',
    }),
  },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const ExternalAssociationCreateRequestSchema = t.Object(
  {
    to: PublicObjectIdSchema,
    types: t.Array(AssociationSpecSchema, {
      example: null,
      description:
        'An array of association specifications, detailing the types of associations to be created. Each item in the array is an object that defines the association type.',
    }),
  },
  { example: null },
)

export const ExternalBookingFormFieldSchema = t.Object(
  {
    name: t.String({
      example: null,
      description: 'The name of the form field, represented as a string.',
    }),
    value: t.String({
      example: null,
      description: 'The value associated with the form field, represented as a string.',
    }),
  },
  { example: null },
)

export const ExternalTimeRangeSchema = t.Object(
  {
    end: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The end of the time range, represented as an integer in int64 format.',
    }),
    start: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The start of the time range, represented as an integer in int64 format.',
    }),
  },
  { example: null },
)

export const ExternalUserProfileSchema = t.Object(
  {
    email: t.String({
      example: null,
      description: 'The email address of the user. This is a required string property.',
    }),
    firstName: t.Optional(
      t.String({ example: null, description: 'The first name of the user. It is a string.' }),
    ),
    fullName: t.Optional(
      t.String({
        example: null,
        description: 'The full name of the user, combining first and last names. It is a string.',
      }),
    ),
    lastName: t.Optional(
      t.String({ example: null, description: 'The last name of the user. It is a string.' }),
    ),
  },
  { example: null },
)

export const ExternalMeetingsUserSchema = t.Object(
  {
    calendarProvider: t.UnionEnum(['EXCHANGE', 'GOOGLE', 'OFFICE365', 'UNKNOWN'], {
      example: null,
      description:
        "The calendar service provider used by the user. Valid values include 'GOOGLE', 'OFFICE365', 'EXCHANGE', and 'UNKNOWN'.",
      default: undefined,
    }),
    id: t.String({ example: null, description: 'The unique identifier for the meetings user.' }),
    isSalesStarter: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the user is a sales starter.',
    }),
    userId: t.String({
      example: null,
      description: 'The unique identifier for the user associated with the meetings service.',
    }),
    userProfile: ExternalUserProfileSchema,
  },
  { example: null },
)

export const ExternalUserBusyTimesSchema = t.Object(
  {
    busyTimes: t.Array(ExternalTimeRangeSchema, {
      example: null,
      description:
        'An array of time ranges during which the user is busy. Each time range is represented by an object with start and end times.',
    }),
    isOffline: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the user is currently offline.',
    }),
    meetingsUser: ExternalMeetingsUserSchema,
  },
  { example: null },
)

export const ExternalBrandingMetadataSchema = t.Object(
  {
    accent2Color: t.Optional(
      t.String({
        example: null,
        description: 'The second accent color used for branding, represented as a string.',
      }),
    ),
    accentColor: t.Optional(
      t.String({
        example: null,
        description: 'The accent color used for branding, represented as a string.',
      }),
    ),
    companyAddressLine1: t.Optional(
      t.String({ example: null, description: "The first line of the company's address." }),
    ),
    companyAddressLine2: t.Optional(
      t.String({
        example: null,
        description: "The second line of the company's address, if applicable.",
      }),
    ),
    companyAvatar: t.Optional(
      t.String({ example: null, description: "The URL of the company's avatar image." }),
    ),
    companyCity: t.Optional(
      t.String({ example: null, description: 'The city where the company is located.' }),
    ),
    companyCountry: t.Optional(
      t.String({ example: null, description: 'The country where the company is located.' }),
    ),
    companyDomain: t.Optional(
      t.String({
        example: null,
        description: 'The domain of the company, typically used in URLs.',
      }),
    ),
    companyName: t.Optional(t.String({ example: null, description: 'The name of the company.' })),
    companyState: t.Optional(
      t.String({ example: null, description: 'The state or region where the company is located.' }),
    ),
    companyZip: t.Optional(
      t.String({ example: null, description: "The postal or ZIP code of the company's location." }),
    ),
    logoAltText: t.String({
      example: null,
      description: 'The alternative text for the company logo, used for accessibility.',
    }),
    logoHeight: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The height of the company logo in pixels.',
      }),
    ),
    logoUrl: t.Optional(
      t.String({ example: null, description: 'The URL of the company logo image.' }),
    ),
    logoWidth: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The width of the company logo in pixels.',
      }),
    ),
    primaryColor: t.Optional(
      t.String({
        example: null,
        description: 'The primary color used for branding, represented as a string.',
      }),
    ),
    secondaryColor: t.Optional(
      t.String({
        example: null,
        description: 'The secondary color used for branding, represented as a string.',
      }),
    ),
    showMarketingAd: t.Boolean({
      example: null,
      description:
        'Indicates whether a marketing advertisement should be displayed. This is a boolean value.',
    }),
    showSalesAd: t.Boolean({
      example: null,
      description:
        'Indicates whether a sales advertisement should be displayed. This is a boolean value.',
    }),
  },
  { example: null },
)

export const ExternalClosedRangeSchema = t.Object(
  {
    end: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The ending point of the range, represented as an integer in int64 format.',
    }),
    start: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The starting point of the range, represented as an integer in int64 format.',
    }),
  },
  { example: null },
)

export const ExternalLinkDisplayInfoSchema = t.Object(
  {
    avatar: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL of the avatar image to be displayed.',
      }),
    ),
    companyAvatar: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL of the company avatar image to be displayed.',
      }),
    ),
    headline: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the headline text to be displayed with the meeting link.',
      }),
    ),
    publicDisplayAvatarOption: t.Optional(
      t.UnionEnum(['COMPANY_LOGO', 'CUSTOM_AVATAR', 'PROFILE_IMAGE'], {
        example: null,
        description:
          "A string indicating the avatar display option, with valid values including 'PROFILE_IMAGE', 'COMPANY_LOGO', and 'CUSTOM_AVATAR'.",
        default: undefined,
      }),
    ),
  },
  { example: null },
)

export const ExternalOptionSchema = t.Object(
  {
    description: t.String({
      example: null,
      description: 'A string providing a detailed description of the option.',
    }),
    displayOrder: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer indicating the order in which the option should be displayed relative to other options.',
    }),
    doubleData: t.Number({
      example: null,
      description: 'A number that may hold additional data associated with the option.',
    }),
    hidden: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the option is hidden from display.',
    }),
    label: t.String({
      example: null,
      description: 'A string representing the display name of the option.',
    }),
    readOnly: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the option is read-only and cannot be modified.',
    }),
    value: t.String({
      example: null,
      description: 'A string representing the internal value associated with the option.',
    }),
  },
  { example: null },
)

export const ExternalLinkFormFieldSchema = t.Object(
  {
    fieldType: t.String({
      example: null,
      description:
        'The type of the form field, represented as a string, indicating the kind of input expected.',
    }),
    isCustom: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the form field is a custom field defined by the user.',
    }),
    isRequired: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the form field is mandatory for the user to fill out.',
    }),
    label: t.String({
      example: null,
      description: 'The display label for the form field, shown to users, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The unique name identifier for the form field, represented as a string.',
    }),
    options: t.Array(ExternalOptionSchema, {
      example: null,
      description:
        'An array of options available for the form field, applicable if the field type supports multiple choices.',
    }),
    type: t.String({
      example: null,
      description: 'The specific data type of the form field, represented as a string.',
    }),
  },
  { example: null },
)

export const ExternalGuestSettingsSchema = t.Object(
  {
    canAddGuests: t.Boolean({
      example: null,
      description: 'A boolean indicating whether guests can be added to the meeting.',
    }),
    maxGuestCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'An integer specifying the maximum number of guests that can be added to the meeting.',
    }),
  },
  { example: null },
)

export const ExternalCommunicationConsentCheckboxSchema = t.Object(
  {
    communicationTypeId: t.String({
      example: null,
      description:
        'A string representing the unique identifier for the type of communication this checkbox pertains to.',
    }),
    label: t.String({
      example: null,
      description:
        'A string that contains the text label displayed next to the checkbox, describing the communication type or purpose.',
    }),
    required: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether this checkbox must be checked by the user to proceed, signifying mandatory consent.',
    }),
  },
  { example: null },
)

export const ExternalLegalConsentOptionsSchema = t.Object(
  {
    communicationConsentCheckboxes: t.Array(ExternalCommunicationConsentCheckboxSchema, {
      example: null,
      description:
        'An array of communication consent checkboxes, each defined by an ExternalCommunicationConsentCheckbox object.',
    }),
    communicationConsentText: t.String({
      example: null,
      description: 'A string containing the text for communication consent.',
    }),
    isLegitimateInterest: t.Boolean({
      example: null,
      description: 'A boolean indicating whether legitimate interest is applicable.',
    }),
    legitimateInterestLegalBasis: t.Optional(
      t.UnionEnum(
        [
          'CONSENT_WITH_NOTICE',
          'LEGITIMATE_INTEREST_CLIENT',
          'LEGITIMATE_INTEREST_OTHER',
          'LEGITIMATE_INTEREST_PQL',
          'NON_GDPR',
          'PERFORMANCE_OF_CONTRACT',
          'PROCESS_AND_STORE',
        ],
        {
          example: null,
          description:
            "A string indicating the legal basis for legitimate interest. Valid values include 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
          default: undefined,
        },
      ),
    ),
    legitimateInterestSubscriptionTypes: t.Array(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
      {
        example: null,
        description:
          'An array of integers representing the subscription types that fall under legitimate interest.',
      },
    ),
    privacyPolicyText: t.String({
      example: null,
      description: 'A string containing the text for the privacy policy.',
    }),
    processingConsentCheckboxLabel: t.String({
      example: null,
      description: 'A string representing the label for the processing consent checkbox.',
    }),
    processingConsentFooterText: t.String({
      example: null,
      description: 'A string containing the footer text for processing consent.',
    }),
    processingConsentText: t.String({
      example: null,
      description: 'A string containing the text for processing consent.',
    }),
    processingConsentType: t.UnionEnum(['IMPLICIT', 'REQUIRED_CHECKBOX'], {
      example: null,
      description:
        "A string indicating the type of processing consent. Valid values are 'IMPLICIT' and 'REQUIRED_CHECKBOX'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const ExternalMeetingsWelcomeScreenInfoSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: null,
        description: 'A descriptive text shown on the welcome screen. It is a string value.',
      }),
    ),
    logoUrl: t.Optional(
      t.String({
        example: null,
        description:
          'The URL of the logo image displayed on the welcome screen. It is a string value.',
      }),
    ),
    showWelcomeScreen: t.Optional(
      t.Boolean({
        example: null,
        description:
          'A boolean indicating whether the welcome screen should be displayed to users.',
      }),
    ),
    title: t.Optional(
      t.String({
        example: null,
        description: 'The title displayed on the welcome screen. It is a string value.',
      }),
    ),
    useCompanyLogo: t.Optional(
      t.Boolean({
        example: null,
        description:
          "A boolean indicating whether the company's logo should be used on the welcome screen.",
      }),
    ),
  },
  { example: null },
)

export const ExternalMeetingsLinkSettingsSchema = t.Object(
  {
    availability: t.Record(t.String(), ExternalClosedRangeSchema, {
      example: null,
      description:
        'An object representing the availability settings for the meeting link, with additional properties for closed ranges.',
    }),
    customAvailabilityEndDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An integer representing the custom availability end date as a Unix timestamp in milliseconds.',
      }),
    ),
    customAvailabilityStartDate: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'An integer representing the custom availability start date as a Unix timestamp in milliseconds.',
      }),
    ),
    displayInfo: t.Optional(ExternalLinkDisplayInfoSchema),
    durations: t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }), {
      example: null,
      description:
        'An array of integers representing the possible durations for meetings in milliseconds.',
    }),
    formFields: t.Array(ExternalLinkFormFieldSchema, {
      example: null,
      description: 'An array of form fields that are included in the meeting link form.',
    }),
    guestSettings: t.Optional(ExternalGuestSettingsSchema),
    language: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the language setting for the meeting link.',
      }),
    ),
    legalConsentEnabled: t.Boolean({
      example: null,
      description: 'A boolean indicating whether legal consent is required for the meeting link.',
    }),
    legalConsentOptions: t.Optional(ExternalLegalConsentOptionsSchema),
    locale: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the locale setting for the meeting link.',
      }),
    ),
    location: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the location information for the meeting.',
      }),
    ),
    meetingBufferTime: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the buffer time between meetings in milliseconds.',
    }),
    ownerPrioritized: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the meeting owner is prioritized in scheduling.',
    }),
    redirectUrl: t.Optional(
      t.String({
        example: null,
        description:
          'A string representing the URL to which users are redirected after booking a meeting.',
      }),
    ),
    startTimeIncrementMinutes: t.UnionEnum(
      [
        'FIFTEEN',
        'FIVE',
        'FORTY_FIVE',
        'MEETING_DURATION',
        'NINETY',
        'ONE_HUNDRED_TWENTY',
        'SIXTY',
        'TEN',
        'THIRTY',
        'TWENTY',
      ],
      {
        example: null,
        description:
          "A string indicating the increment for start times, with valid values including 'MEETING_DURATION', 'FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FORTY_FIVE', 'SIXTY', 'NINETY', and 'ONE_HUNDRED_TWENTY'.",
        default: undefined,
      },
    ),
    weeksToAdvertise: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the number of weeks to advertise the meeting link.',
    }),
    welcomeScreenInfo: t.Optional(ExternalMeetingsWelcomeScreenInfoSchema),
  },
  { example: null },
)

export const ExternalMeetingAvailabilitySchema = t.Object(
  {
    endMillisUtc: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The end time of the meeting availability, represented as a Unix timestamp in milliseconds.',
    }),
    startMillisUtc: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The start time of the meeting availability, represented as a Unix timestamp in milliseconds.',
    }),
  },
  { example: null },
)

export const ExternalLinkAvailabilityForDurationSchema = t.Object(
  {
    availabilities: t.Array(ExternalMeetingAvailabilitySchema, {
      example: null,
      description:
        "An array of available time slots for the specified meeting duration. Each item in the array is an object representing a time slot's start and end times.",
    }),
    meetingDurationMillis: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The duration of the meeting in milliseconds. This is an integer value representing the length of the meeting.',
    }),
  },
  { example: null },
)

export const ExternalLinkAvailabilitySchema = t.Object(
  {
    hasMore: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether there are more available meeting times beyond those currently provided.',
    }),
    linkAvailabilityByDuration: t.Record(t.String(), ExternalLinkAvailabilityForDurationSchema, {
      example: null,
      description:
        'An object where each key is a duration and the value is an availability object for that duration. This provides detailed availability information for each specified meeting duration.',
    }),
  },
  { example: null },
)

export const ExternalBookingInfoSchema = t.Object(
  {
    allUsersBusyTimes: t.Array(ExternalUserBusyTimesSchema, {
      example: null,
      description:
        'An array of objects representing the busy times for all users associated with the meeting link.',
    }),
    brandingMetadata: t.Optional(ExternalBrandingMetadataSchema),
    customParams: ExternalMeetingsLinkSettingsSchema,
    isOffline: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the meeting link is offline.',
    }),
    linkAvailability: t.Optional(ExternalLinkAvailabilitySchema),
    linkId: t.String({ example: null, description: 'The unique identifier for the meeting link.' }),
    linkType: t.UnionEnum(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR'], {
      example: null,
      description:
        "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const ExternalCalendarMeetingEventCreatePropertiesSchema = t.Object(
  {
    hs_activity_type: t.Optional(
      t.String({
        example: null,
        description: 'The type of activity for the meeting. This is a string value.',
      }),
    ),
    hs_attachment_ids: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the IDs of attachments associated with the meeting.',
      }),
    ),
    hs_attendee_owner_ids: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description:
          'An array of strings representing the IDs of the owners of the attendees for the meeting.',
      }),
    ),
    hs_internal_meeting_notes: t.Optional(
      t.String({
        example: null,
        description: 'Internal notes for the meeting. This is a string value.',
      }),
    ),
    hs_meeting_body: t.Optional(
      t.String({
        example: null,
        description: 'The body content or description of the meeting. This is a string value.',
      }),
    ),
    hs_meeting_end_time: t.Date({
      example: null,
      description: 'The end time of the meeting, in ISO 8601 format.',
    }),
    hs_meeting_location: t.Optional(
      t.String({
        example: null,
        description: 'The location of the meeting. This is a string value.',
      }),
    ),
    hs_meeting_location_type: t.Optional(
      t.UnionEnum(['ADDRESS', 'CUSTOM', 'PHONE'], {
        example: null,
        description:
          "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
        default: undefined,
      }),
    ),
    hs_meeting_outcome: t.String({
      example: null,
      description: 'A string representing the outcome of the meeting.',
    }),
    hs_meeting_start_time: t.Date({
      example: null,
      description: 'The start time of the meeting, in ISO 8601 format.',
    }),
    hs_meeting_title: t.String({
      example: null,
      description: 'The title of the meeting. This is a string value.',
    }),
    hs_timestamp: t.Date({
      example: null,
      description: 'A timestamp indicating when the meeting event was created, in ISO 8601 format.',
    }),
    hubspot_owner_id: t.String({
      example: null,
      description: 'The unique identifier of the HubSpot owner associated with the meeting.',
    }),
  },
  { example: null },
)

export const ExternalReminderSchema = t.Object(
  {
    numberOfTimeUnits: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description:
        'The number of time units before the meeting when the reminder should be sent. This is an integer value.',
    }),
    timeUnit: t.UnionEnum(['DAYS', 'HOURS', 'MINUTES', 'WEEKS'], {
      example: null,
      description:
        "The unit of time for the reminder. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const ExternalEmailReminderScheduleSchema = t.Object(
  {
    reminders: t.Array(ExternalReminderSchema, {
      example: null,
      description:
        'An array of ExternalReminder objects that specify the timing and frequency of the email reminders.',
    }),
    shouldIncludeInviteDescription: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the invite description should be included in the email reminder.',
    }),
  },
  { example: null },
)

export const ExternalCalendarMeetingEventCreateRequestSchema = t.Object(
  {
    associations: t.Array(ExternalAssociationCreateRequestSchema, {
      example: null,
      description:
        'An array of associations related to the meeting event, each represented by an ExternalAssociationCreateRequest object.',
    }),
    emailReminderSchedule: ExternalEmailReminderScheduleSchema,
    properties: ExternalCalendarMeetingEventCreatePropertiesSchema,
    timezone: t.String({
      example: null,
      description: 'A string representing the timezone in which the meeting event is scheduled.',
    }),
  },
  { example: null },
)

export const ExternalCalendarMeetingEventResponsePropertiesSchema = t.Object(
  {
    hs_activity_type: t.Optional(
      t.String({ example: null, description: 'The type of activity associated with the meeting.' }),
    ),
    hs_attachment_ids: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'An array of unique identifiers for attachments associated with the meeting.',
      }),
    ),
    hs_attendee_owner_ids: t.Optional(
      t.Array(t.String({ example: null }), {
        example: null,
        description: 'An array of unique identifiers for the owners of the attendees.',
      }),
    ),
    hs_engagement_source: t.UnionEnum(
      [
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
        'CONTACT_WATERFALL',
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
      ],
      {
        example: null,
        description:
          "The source of the engagement. Valid values include a wide range of sources such as 'UNKNOWN', 'IMPORT', 'API', 'FORM', and many others.",
        default: undefined,
      },
    ),
    hs_engagement_source_id: t.String({
      example: null,
      description: 'The unique identifier for the source of the engagement.',
    }),
    hs_include_description_in_reminder: t.Optional(
      t.String({
        example: null,
        description: 'Indicates whether the meeting description should be included in reminders.',
      }),
    ),
    hs_internal_meeting_notes: t.Optional(
      t.String({ example: null, description: 'Internal notes related to the meeting.' }),
    ),
    hs_meeting_body: t.Optional(
      t.String({ example: null, description: 'The body or description of the meeting.' }),
    ),
    hs_meeting_end_time: t.Date({
      example: null,
      description: 'The end time of the meeting, in ISO 8601 format.',
    }),
    hs_meeting_external_url: t.Optional(
      t.String({ example: null, description: 'The external URL associated with the meeting.' }),
    ),
    hs_meeting_location: t.Optional(
      t.String({ example: null, description: 'The location where the meeting is held.' }),
    ),
    hs_meeting_location_type: t.Optional(
      t.UnionEnum(['ADDRESS', 'CUSTOM', 'PHONE'], {
        example: null,
        description:
          "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
        default: undefined,
      }),
    ),
    hs_meeting_outcome: t.String({ example: null, description: 'The outcome of the meeting.' }),
    hs_meeting_start_time: t.Date({
      example: null,
      description: 'The start time of the meeting, in ISO 8601 format.',
    }),
    hs_meeting_title: t.String({ example: null, description: 'The title of the meeting.' }),
    hs_timestamp: t.Date({
      example: null,
      description:
        'A timestamp indicating when the meeting event was recorded, in ISO 8601 format.',
    }),
    hs_unique_id: t.Optional(
      t.String({ example: null, description: 'A unique identifier for the meeting event.' }),
    ),
    hubspot_owner_id: t.Optional(
      t.String({
        example: null,
        description: 'The unique identifier of the HubSpot owner associated with the meeting.',
      }),
    ),
  },
  { example: null },
)

export const ExternalCalenderMeetingEventResponseSchema = t.Object(
  {
    createdAt: t.Date({
      example: null,
      description:
        'The date and time when the calendar meeting event was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for the calendar meeting event.',
    }),
    lastUpdatedAt: t.Date({
      example: null,
      description:
        'The date and time when the calendar meeting event was last updated, in ISO 8601 format.',
    }),
    properties: ExternalCalendarMeetingEventResponsePropertiesSchema,
  },
  { example: null },
)

export const ExternalLegalConsentResponseSchema = t.Object(
  {
    communicationTypeId: t.String({
      example: null,
      description:
        'A string representing the unique identifier for the type of communication for which consent is being recorded.',
    }),
    consented: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the user has given consent for the communication type. It is true if consent is given, otherwise false.',
    }),
  },
  { example: null },
)

export const ExternalLinkAvailabilityAndBusyTimesSchema = t.Object(
  {
    allUsersBusyTimes: t.Array(ExternalUserBusyTimesSchema, {
      example: null,
      description:
        "An array of objects representing the busy times for all users associated with the meeting link. Each object includes the user's busy time ranges.",
    }),
    linkAvailability: t.Optional(ExternalLinkAvailabilitySchema),
  },
  { example: null },
)

export const ExternalMeetingBookingSchema = t.Object(
  {
    duration: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'An integer representing the duration of the meeting in minutes.',
    }),
    email: t.String({
      example: null,
      description: 'The email address of the person booking the meeting.',
    }),
    firstName: t.String({
      example: null,
      description: 'The first name of the person booking the meeting.',
    }),
    formFields: t.Array(ExternalBookingFormFieldSchema, {
      example: null,
      description:
        'An array of form fields filled out by the participant, each containing a name and value.',
    }),
    lastName: t.String({
      example: null,
      description: 'The last name of the person booking the meeting.',
    }),
    legalConsentResponses: t.Array(ExternalLegalConsentResponseSchema, {
      example: null,
      description:
        'An array of legal consent responses, each detailing the consent given by the participant.',
    }),
    likelyAvailableUserIds: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'An array of strings representing the user IDs of those likely available for the meeting.',
    }),
    locale: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the locale of the person booking the meeting.',
      }),
    ),
    slug: t.String({
      example: null,
      description: 'A string representing the unique identifier for the meeting link.',
    }),
    startTime: t.Date({
      example: null,
      description: 'The start time of the meeting in ISO 8601 date-time format.',
    }),
    timezone: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the timezone of the person booking the meeting.',
      }),
    ),
  },
  { example: null },
)

export const ExternalValidatedFormFieldSchema = t.Object(
  {
    fieldType: t.Optional(
      t.String({
        example: null,
        description: 'The type of the form field, represented as a string.',
      }),
    ),
    isCustom: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the form field is custom-defined.',
    }),
    label: t.String({
      example: null,
      description: 'The display label for the form field, represented as a string.',
    }),
    name: t.String({
      example: null,
      description: 'The name of the form field, represented as a string.',
    }),
    translatedLabel: t.Optional(
      t.String({
        example: null,
        description: 'The translated label for the form field, represented as a string.',
      }),
    ),
    value: t.String({
      example: null,
      description: 'The value assigned to the form field, represented as a string.',
    }),
    valueLabel: t.Optional(
      t.String({
        example: null,
        description: "A label for the field's value, represented as a string.",
      }),
    ),
  },
  { example: null },
)

export const ExternalMeetingBookingResponseSchema = t.Object(
  {
    bookingTimezone: t.String({
      example: null,
      description: 'The timezone in which the meeting was booked, represented as a string.',
    }),
    calendarEventId: t.String({
      example: null,
      description: 'The unique identifier for the calendar event associated with this meeting.',
    }),
    contactId: t.String({
      example: null,
      description: 'The unique identifier for the contact associated with this meeting.',
    }),
    duration: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The duration of the meeting in minutes, represented as an integer.',
    }),
    end: t.Date({
      example: null,
      description: 'The end date and time of the meeting, in ISO 8601 format.',
    }),
    formFields: t.Array(ExternalValidatedFormFieldSchema, {
      example: null,
      description:
        'An array of validated form fields submitted during the booking process, each represented by an ExternalValidatedFormField object.',
    }),
    guestEmails: t.Array(t.String({ example: null }), {
      example: null,
      description: 'An array of email addresses for the guests invited to the meeting.',
    }),
    isOffline: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the meeting is offline (true) or online (false).',
    }),
    legalConsentResponses: t.Array(ExternalLegalConsentResponseSchema, {
      example: null,
      description:
        'An array of legal consent responses associated with the meeting, each represented by an ExternalLegalConsentResponse object.',
    }),
    locale: t.Optional(
      t.String({
        example: null,
        description: 'The locale setting for the meeting, represented as a string.',
      }),
    ),
    location: t.Optional(
      t.String({
        example: null,
        description: 'The location of the meeting, represented as a string.',
      }),
    ),
    start: t.Date({
      example: null,
      description: 'The start date and time of the meeting, in ISO 8601 format.',
    }),
    subject: t.String({
      example: null,
      description: 'The subject or title of the meeting, represented as a string.',
    }),
    webConferenceMeetingId: t.Optional(
      t.String({
        example: null,
        description: 'The unique identifier for the web conference meeting, if applicable.',
      }),
    ),
    webConferenceUrl: t.Optional(
      t.String({
        example: null,
        description: 'The URL for the web conference associated with the meeting, if applicable.',
      }),
    ),
  },
  { example: null },
)
