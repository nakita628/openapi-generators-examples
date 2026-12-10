import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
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

export const AssociationSpecSchema = Type.Object(
  {
    associationCategory: Type.Union(
      [
        Type.Literal('HUBSPOT_DEFINED'),
        Type.Literal('INTEGRATOR_DEFINED'),
        Type.Literal('USER_DEFINED'),
        Type.Literal('WORK'),
      ],
      {
        description:
          "A string indicating the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      },
    ),
    associationTypeId: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer representing the unique identifier for the type of association.',
      examples: [null],
    }),
  },
  {
    ref: 'AssociationSpec',
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    examples: [null],
  },
)

export type AssociationSpec = Static<typeof AssociationSpecSchema>

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description: 'A string representing the paging cursor token for the next set of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string containing the URL link to the next page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description: 'A string token used to retrieve the previous page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string URL that provides a direct link to the previous page of results.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const ExternalLinkMetadataSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the meeting link was created, in ISO 8601 format.',
      examples: [null],
    }),
    defaultLink: Type.Boolean({
      description: 'A boolean indicating whether this is the default meeting link.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the meeting link.',
      examples: [null],
    }),
    link: Type.String({ description: 'The full URL of the meeting link.', examples: [null] }),
    name: Type.Optional(
      Type.String({ description: 'The name of the meeting link.', examples: [null] }),
    ),
    organizerUserId: Type.String({
      description: 'The unique identifier of the user who organized the meeting.',
      examples: [null],
    }),
    paymentLinkId: Type.Optional(
      Type.String({
        description:
          'An integer representing the identifier for the payment link associated with the meeting.',
        examples: [null],
      }),
    ),
    slug: Type.String({
      description: 'A string representing the unique part of the URL for the meeting link.',
      examples: [null],
    }),
    type: Type.Union(
      [
        Type.Literal('GROUP_CALENDAR'),
        Type.Literal('PERSONAL_LINK'),
        Type.Literal('ROUND_ROBIN_CALENDAR'),
      ],
      {
        description:
          "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
        examples: [null],
      },
    ),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the meeting link was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    userIdsOfLinkMembers: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of user IDs representing the members associated with the meeting link.',
      examples: [null],
    }),
  },
  { ref: 'ExternalLinkMetadata', examples: [null] },
)

export type ExternalLinkMetadata = Static<typeof ExternalLinkMetadataSchema>

export const CollectionResponseWithTotalExternalLinkMetadataSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(ExternalLinkMetadataSchema, {
      description:
        'An array of external link metadata objects. Each object contains details about an external meeting link.',
      examples: [null],
    }),
    total: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The total number of external link metadata entries available. This is an integer value.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseWithTotalExternalLinkMetadata', examples: [null] },
)

export type CollectionResponseWithTotalExternalLinkMetadata = Static<
  typeof CollectionResponseWithTotalExternalLinkMetadataSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const PublicObjectIdSchema = Type.Object(
  {
    id: Type.String({
      description:
        'The unique identifier for the public object. It is a string that serves as a reference to the object within the API.',
      examples: [null],
    }),
  },
  { ref: 'PublicObjectId', description: 'Contains the Id of a Public Object', examples: [null] },
)

export type PublicObjectId = Static<typeof PublicObjectIdSchema>

export const ExternalAssociationCreateRequestSchema = Type.Object(
  {
    to: PublicObjectIdSchema,
    types: Type.Array(AssociationSpecSchema, {
      description:
        'An array of association specifications, detailing the types of associations to be created. Each item in the array is an object that defines the association type.',
      examples: [null],
    }),
  },
  { ref: 'ExternalAssociationCreateRequest', examples: [null] },
)

export type ExternalAssociationCreateRequest = Static<typeof ExternalAssociationCreateRequestSchema>

export const ExternalBookingFormFieldSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the form field, represented as a string.',
      examples: [null],
    }),
    value: Type.String({
      description: 'The value associated with the form field, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'ExternalBookingFormField', examples: [null] },
)

export type ExternalBookingFormField = Static<typeof ExternalBookingFormFieldSchema>

export const ExternalTimeRangeSchema = Type.Object(
  {
    end: Type.Integer({
      description: 'The end of the time range, represented as an integer in int64 format.',
      examples: [null],
    }),
    start: Type.Integer({
      description: 'The start of the time range, represented as an integer in int64 format.',
      examples: [null],
    }),
  },
  { ref: 'ExternalTimeRange', examples: [null] },
)

export type ExternalTimeRange = Static<typeof ExternalTimeRangeSchema>

export const ExternalUserProfileSchema = Type.Object(
  {
    email: Type.String({
      description: 'The email address of the user. This is a required string property.',
      examples: [null],
    }),
    firstName: Type.Optional(
      Type.String({ description: 'The first name of the user. It is a string.', examples: [null] }),
    ),
    fullName: Type.Optional(
      Type.String({
        description: 'The full name of the user, combining first and last names. It is a string.',
        examples: [null],
      }),
    ),
    lastName: Type.Optional(
      Type.String({ description: 'The last name of the user. It is a string.', examples: [null] }),
    ),
  },
  { ref: 'ExternalUserProfile', examples: [null] },
)

export type ExternalUserProfile = Static<typeof ExternalUserProfileSchema>

export const ExternalMeetingsUserSchema = Type.Object(
  {
    calendarProvider: Type.Union(
      [
        Type.Literal('EXCHANGE'),
        Type.Literal('GOOGLE'),
        Type.Literal('OFFICE365'),
        Type.Literal('UNKNOWN'),
      ],
      {
        description:
          "The calendar service provider used by the user. Valid values include 'GOOGLE', 'OFFICE365', 'EXCHANGE', and 'UNKNOWN'.",
        examples: [null],
      },
    ),
    id: Type.String({
      description: 'The unique identifier for the meetings user.',
      examples: [null],
    }),
    isSalesStarter: Type.Boolean({
      description: 'A boolean indicating whether the user is a sales starter.',
      examples: [null],
    }),
    userId: Type.String({
      description: 'The unique identifier for the user associated with the meetings service.',
      examples: [null],
    }),
    userProfile: ExternalUserProfileSchema,
  },
  { ref: 'ExternalMeetingsUser', examples: [null] },
)

export type ExternalMeetingsUser = Static<typeof ExternalMeetingsUserSchema>

export const ExternalUserBusyTimesSchema = Type.Object(
  {
    busyTimes: Type.Array(ExternalTimeRangeSchema, {
      description:
        'An array of time ranges during which the user is busy. Each time range is represented by an object with start and end times.',
      examples: [null],
    }),
    isOffline: Type.Boolean({
      description: 'A boolean indicating whether the user is currently offline.',
      examples: [null],
    }),
    meetingsUser: ExternalMeetingsUserSchema,
  },
  { ref: 'ExternalUserBusyTimes', examples: [null] },
)

export type ExternalUserBusyTimes = Static<typeof ExternalUserBusyTimesSchema>

export const ExternalBrandingMetadataSchema = Type.Object(
  {
    accent2Color: Type.Optional(
      Type.String({
        description: 'The second accent color used for branding, represented as a string.',
        examples: [null],
      }),
    ),
    accentColor: Type.Optional(
      Type.String({
        description: 'The accent color used for branding, represented as a string.',
        examples: [null],
      }),
    ),
    companyAddressLine1: Type.Optional(
      Type.String({ description: "The first line of the company's address.", examples: [null] }),
    ),
    companyAddressLine2: Type.Optional(
      Type.String({
        description: "The second line of the company's address, if applicable.",
        examples: [null],
      }),
    ),
    companyAvatar: Type.Optional(
      Type.String({ description: "The URL of the company's avatar image.", examples: [null] }),
    ),
    companyCity: Type.Optional(
      Type.String({ description: 'The city where the company is located.', examples: [null] }),
    ),
    companyCountry: Type.Optional(
      Type.String({ description: 'The country where the company is located.', examples: [null] }),
    ),
    companyDomain: Type.Optional(
      Type.String({
        description: 'The domain of the company, typically used in URLs.',
        examples: [null],
      }),
    ),
    companyName: Type.Optional(
      Type.String({ description: 'The name of the company.', examples: [null] }),
    ),
    companyState: Type.Optional(
      Type.String({
        description: 'The state or region where the company is located.',
        examples: [null],
      }),
    ),
    companyZip: Type.Optional(
      Type.String({
        description: "The postal or ZIP code of the company's location.",
        examples: [null],
      }),
    ),
    logoAltText: Type.String({
      description: 'The alternative text for the company logo, used for accessibility.',
      examples: [null],
    }),
    logoHeight: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The height of the company logo in pixels.',
        examples: [null],
      }),
    ),
    logoUrl: Type.Optional(
      Type.String({ description: 'The URL of the company logo image.', examples: [null] }),
    ),
    logoWidth: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The width of the company logo in pixels.',
        examples: [null],
      }),
    ),
    primaryColor: Type.Optional(
      Type.String({
        description: 'The primary color used for branding, represented as a string.',
        examples: [null],
      }),
    ),
    secondaryColor: Type.Optional(
      Type.String({
        description: 'The secondary color used for branding, represented as a string.',
        examples: [null],
      }),
    ),
    showMarketingAd: Type.Boolean({
      description:
        'Indicates whether a marketing advertisement should be displayed. This is a boolean value.',
      examples: [null],
    }),
    showSalesAd: Type.Boolean({
      description:
        'Indicates whether a sales advertisement should be displayed. This is a boolean value.',
      examples: [null],
    }),
  },
  { ref: 'ExternalBrandingMetadata', examples: [null] },
)

export type ExternalBrandingMetadata = Static<typeof ExternalBrandingMetadataSchema>

export const ExternalClosedRangeSchema = Type.Object(
  {
    end: Type.Integer({
      description: 'The ending point of the range, represented as an integer in int64 format.',
      examples: [null],
    }),
    start: Type.Integer({
      description: 'The starting point of the range, represented as an integer in int64 format.',
      examples: [null],
    }),
  },
  { ref: 'ExternalClosedRange', examples: [null] },
)

export type ExternalClosedRange = Static<typeof ExternalClosedRangeSchema>

export const ExternalLinkDisplayInfoSchema = Type.Object(
  {
    avatar: Type.Optional(
      Type.String({
        description: 'A string representing the URL of the avatar image to be displayed.',
        examples: [null],
      }),
    ),
    companyAvatar: Type.Optional(
      Type.String({
        description: 'A string representing the URL of the company avatar image to be displayed.',
        examples: [null],
      }),
    ),
    headline: Type.Optional(
      Type.String({
        description:
          'A string representing the headline text to be displayed with the meeting link.',
        examples: [null],
      }),
    ),
    publicDisplayAvatarOption: Type.Optional(
      Type.Union(
        [
          Type.Literal('COMPANY_LOGO'),
          Type.Literal('CUSTOM_AVATAR'),
          Type.Literal('PROFILE_IMAGE'),
        ],
        {
          description:
            "A string indicating the avatar display option, with valid values including 'PROFILE_IMAGE', 'COMPANY_LOGO', and 'CUSTOM_AVATAR'.",
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'ExternalLinkDisplayInfo', examples: [null] },
)

export type ExternalLinkDisplayInfo = Static<typeof ExternalLinkDisplayInfoSchema>

export const ExternalOptionSchema = Type.Object(
  {
    description: Type.String({
      description: 'A string providing a detailed description of the option.',
      examples: [null],
    }),
    displayOrder: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer indicating the order in which the option should be displayed relative to other options.',
      examples: [null],
    }),
    doubleData: Type.Number({
      description: 'A number that may hold additional data associated with the option.',
      examples: [null],
    }),
    hidden: Type.Boolean({
      description: 'A boolean indicating whether the option is hidden from display.',
      examples: [null],
    }),
    label: Type.String({
      description: 'A string representing the display name of the option.',
      examples: [null],
    }),
    readOnly: Type.Boolean({
      description: 'A boolean indicating whether the option is read-only and cannot be modified.',
      examples: [null],
    }),
    value: Type.String({
      description: 'A string representing the internal value associated with the option.',
      examples: [null],
    }),
  },
  { ref: 'ExternalOption', examples: [null] },
)

export type ExternalOption = Static<typeof ExternalOptionSchema>

export const ExternalLinkFormFieldSchema = Type.Object(
  {
    fieldType: Type.String({
      description:
        'The type of the form field, represented as a string, indicating the kind of input expected.',
      examples: [null],
    }),
    isCustom: Type.Boolean({
      description:
        'A boolean indicating whether the form field is a custom field defined by the user.',
      examples: [null],
    }),
    isRequired: Type.Boolean({
      description:
        'A boolean indicating whether the form field is mandatory for the user to fill out.',
      examples: [null],
    }),
    label: Type.String({
      description: 'The display label for the form field, shown to users, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The unique name identifier for the form field, represented as a string.',
      examples: [null],
    }),
    options: Type.Array(ExternalOptionSchema, {
      description:
        'An array of options available for the form field, applicable if the field type supports multiple choices.',
      examples: [null],
    }),
    type: Type.String({
      description: 'The specific data type of the form field, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'ExternalLinkFormField', examples: [null] },
)

export type ExternalLinkFormField = Static<typeof ExternalLinkFormFieldSchema>

export const ExternalGuestSettingsSchema = Type.Object(
  {
    canAddGuests: Type.Boolean({
      description: 'A boolean indicating whether guests can be added to the meeting.',
      examples: [null],
    }),
    maxGuestCount: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'An integer specifying the maximum number of guests that can be added to the meeting.',
      examples: [null],
    }),
  },
  { ref: 'ExternalGuestSettings', examples: [null] },
)

export type ExternalGuestSettings = Static<typeof ExternalGuestSettingsSchema>

export const ExternalCommunicationConsentCheckboxSchema = Type.Object(
  {
    communicationTypeId: Type.String({
      description:
        'A string representing the unique identifier for the type of communication this checkbox pertains to.',
      examples: [null],
    }),
    label: Type.String({
      description:
        'A string that contains the text label displayed next to the checkbox, describing the communication type or purpose.',
      examples: [null],
    }),
    required: Type.Boolean({
      description:
        'A boolean indicating whether this checkbox must be checked by the user to proceed, signifying mandatory consent.',
      examples: [null],
    }),
  },
  { ref: 'ExternalCommunicationConsentCheckbox', examples: [null] },
)

export type ExternalCommunicationConsentCheckbox = Static<
  typeof ExternalCommunicationConsentCheckboxSchema
>

export const ExternalLegalConsentOptionsSchema = Type.Object(
  {
    communicationConsentCheckboxes: Type.Array(ExternalCommunicationConsentCheckboxSchema, {
      description:
        'An array of communication consent checkboxes, each defined by an ExternalCommunicationConsentCheckbox object.',
      examples: [null],
    }),
    communicationConsentText: Type.String({
      description: 'A string containing the text for communication consent.',
      examples: [null],
    }),
    isLegitimateInterest: Type.Boolean({
      description: 'A boolean indicating whether legitimate interest is applicable.',
      examples: [null],
    }),
    legitimateInterestLegalBasis: Type.Optional(
      Type.Union(
        [
          Type.Literal('CONSENT_WITH_NOTICE'),
          Type.Literal('LEGITIMATE_INTEREST_CLIENT'),
          Type.Literal('LEGITIMATE_INTEREST_OTHER'),
          Type.Literal('LEGITIMATE_INTEREST_PQL'),
          Type.Literal('NON_GDPR'),
          Type.Literal('PERFORMANCE_OF_CONTRACT'),
          Type.Literal('PROCESS_AND_STORE'),
        ],
        {
          description:
            "A string indicating the legal basis for legitimate interest. Valid values include 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
          examples: [null],
        },
      ),
    ),
    legitimateInterestSubscriptionTypes: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the subscription types that fall under legitimate interest.',
      examples: [null],
    }),
    privacyPolicyText: Type.String({
      description: 'A string containing the text for the privacy policy.',
      examples: [null],
    }),
    processingConsentCheckboxLabel: Type.String({
      description: 'A string representing the label for the processing consent checkbox.',
      examples: [null],
    }),
    processingConsentFooterText: Type.String({
      description: 'A string containing the footer text for processing consent.',
      examples: [null],
    }),
    processingConsentText: Type.String({
      description: 'A string containing the text for processing consent.',
      examples: [null],
    }),
    processingConsentType: Type.Union(
      [Type.Literal('IMPLICIT'), Type.Literal('REQUIRED_CHECKBOX')],
      {
        description:
          "A string indicating the type of processing consent. Valid values are 'IMPLICIT' and 'REQUIRED_CHECKBOX'.",
        examples: [null],
      },
    ),
  },
  { ref: 'ExternalLegalConsentOptions', examples: [null] },
)

export type ExternalLegalConsentOptions = Static<typeof ExternalLegalConsentOptionsSchema>

export const ExternalMeetingsWelcomeScreenInfoSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'A descriptive text shown on the welcome screen. It is a string value.',
        examples: [null],
      }),
    ),
    logoUrl: Type.Optional(
      Type.String({
        description:
          'The URL of the logo image displayed on the welcome screen. It is a string value.',
        examples: [null],
      }),
    ),
    showWelcomeScreen: Type.Optional(
      Type.Boolean({
        description:
          'A boolean indicating whether the welcome screen should be displayed to users.',
        examples: [null],
      }),
    ),
    title: Type.Optional(
      Type.String({
        description: 'The title displayed on the welcome screen. It is a string value.',
        examples: [null],
      }),
    ),
    useCompanyLogo: Type.Optional(
      Type.Boolean({
        description:
          "A boolean indicating whether the company's logo should be used on the welcome screen.",
        examples: [null],
      }),
    ),
  },
  { ref: 'ExternalMeetingsWelcomeScreenInfo', examples: [null] },
)

export type ExternalMeetingsWelcomeScreenInfo = Static<
  typeof ExternalMeetingsWelcomeScreenInfoSchema
>

export const ExternalMeetingsLinkSettingsSchema = Type.Object(
  {
    availability: Type.Record(Type.String(), ExternalClosedRangeSchema, {
      description:
        'An object representing the availability settings for the meeting link, with additional properties for closed ranges.',
      examples: [null],
    }),
    customAvailabilityEndDate: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the custom availability end date as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
    ),
    customAvailabilityStartDate: Type.Optional(
      Type.Integer({
        description:
          'An integer representing the custom availability start date as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
    ),
    displayInfo: Type.Optional(ExternalLinkDisplayInfoSchema),
    durations: Type.Array(Type.Integer({ examples: [null] }), {
      description:
        'An array of integers representing the possible durations for meetings in milliseconds.',
      examples: [null],
    }),
    formFields: Type.Array(ExternalLinkFormFieldSchema, {
      description: 'An array of form fields that are included in the meeting link form.',
      examples: [null],
    }),
    guestSettings: Type.Optional(ExternalGuestSettingsSchema),
    language: Type.Optional(
      Type.String({
        description: 'A string representing the language setting for the meeting link.',
        examples: [null],
      }),
    ),
    legalConsentEnabled: Type.Boolean({
      description: 'A boolean indicating whether legal consent is required for the meeting link.',
      examples: [null],
    }),
    legalConsentOptions: Type.Optional(ExternalLegalConsentOptionsSchema),
    locale: Type.Optional(
      Type.String({
        description: 'A string representing the locale setting for the meeting link.',
        examples: [null],
      }),
    ),
    location: Type.Optional(
      Type.String({
        description: 'A string representing the location information for the meeting.',
        examples: [null],
      }),
    ),
    meetingBufferTime: Type.Integer({
      description: 'An integer representing the buffer time between meetings in milliseconds.',
      examples: [null],
    }),
    ownerPrioritized: Type.Boolean({
      description: 'A boolean indicating whether the meeting owner is prioritized in scheduling.',
      examples: [null],
    }),
    redirectUrl: Type.Optional(
      Type.String({
        description:
          'A string representing the URL to which users are redirected after booking a meeting.',
        examples: [null],
      }),
    ),
    startTimeIncrementMinutes: Type.Union(
      [
        Type.Literal('FIFTEEN'),
        Type.Literal('FIVE'),
        Type.Literal('FORTY_FIVE'),
        Type.Literal('MEETING_DURATION'),
        Type.Literal('NINETY'),
        Type.Literal('ONE_HUNDRED_TWENTY'),
        Type.Literal('SIXTY'),
        Type.Literal('TEN'),
        Type.Literal('THIRTY'),
        Type.Literal('TWENTY'),
      ],
      {
        description:
          "A string indicating the increment for start times, with valid values including 'MEETING_DURATION', 'FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FORTY_FIVE', 'SIXTY', 'NINETY', and 'ONE_HUNDRED_TWENTY'.",
        examples: [null],
      },
    ),
    weeksToAdvertise: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'An integer representing the number of weeks to advertise the meeting link.',
      examples: [null],
    }),
    welcomeScreenInfo: Type.Optional(ExternalMeetingsWelcomeScreenInfoSchema),
  },
  { ref: 'ExternalMeetingsLinkSettings', examples: [null] },
)

export type ExternalMeetingsLinkSettings = Static<typeof ExternalMeetingsLinkSettingsSchema>

export const ExternalMeetingAvailabilitySchema = Type.Object(
  {
    endMillisUtc: Type.Integer({
      description:
        'The end time of the meeting availability, represented as a Unix timestamp in milliseconds.',
      examples: [null],
    }),
    startMillisUtc: Type.Integer({
      description:
        'The start time of the meeting availability, represented as a Unix timestamp in milliseconds.',
      examples: [null],
    }),
  },
  { ref: 'ExternalMeetingAvailability', examples: [null] },
)

export type ExternalMeetingAvailability = Static<typeof ExternalMeetingAvailabilitySchema>

export const ExternalLinkAvailabilityForDurationSchema = Type.Object(
  {
    availabilities: Type.Array(ExternalMeetingAvailabilitySchema, {
      description:
        "An array of available time slots for the specified meeting duration. Each item in the array is an object representing a time slot's start and end times.",
      examples: [null],
    }),
    meetingDurationMillis: Type.Integer({
      description:
        'The duration of the meeting in milliseconds. This is an integer value representing the length of the meeting.',
      examples: [null],
    }),
  },
  { ref: 'ExternalLinkAvailabilityForDuration', examples: [null] },
)

export type ExternalLinkAvailabilityForDuration = Static<
  typeof ExternalLinkAvailabilityForDurationSchema
>

export const ExternalLinkAvailabilitySchema = Type.Object(
  {
    hasMore: Type.Boolean({
      description:
        'A boolean indicating whether there are more available meeting times beyond those currently provided.',
      examples: [null],
    }),
    linkAvailabilityByDuration: Type.Record(
      Type.String(),
      ExternalLinkAvailabilityForDurationSchema,
      {
        description:
          'An object where each key is a duration and the value is an availability object for that duration. This provides detailed availability information for each specified meeting duration.',
        examples: [null],
      },
    ),
  },
  { ref: 'ExternalLinkAvailability', examples: [null] },
)

export type ExternalLinkAvailability = Static<typeof ExternalLinkAvailabilitySchema>

export const ExternalBookingInfoSchema = Type.Object(
  {
    allUsersBusyTimes: Type.Array(ExternalUserBusyTimesSchema, {
      description:
        'An array of objects representing the busy times for all users associated with the meeting link.',
      examples: [null],
    }),
    brandingMetadata: Type.Optional(ExternalBrandingMetadataSchema),
    customParams: ExternalMeetingsLinkSettingsSchema,
    isOffline: Type.Boolean({
      description: 'A boolean indicating whether the meeting link is offline.',
      examples: [null],
    }),
    linkAvailability: Type.Optional(ExternalLinkAvailabilitySchema),
    linkId: Type.String({
      description: 'The unique identifier for the meeting link.',
      examples: [null],
    }),
    linkType: Type.Union(
      [
        Type.Literal('GROUP_CALENDAR'),
        Type.Literal('PERSONAL_LINK'),
        Type.Literal('ROUND_ROBIN_CALENDAR'),
      ],
      {
        description:
          "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
        examples: [null],
      },
    ),
  },
  { ref: 'ExternalBookingInfo', examples: [null] },
)

export type ExternalBookingInfo = Static<typeof ExternalBookingInfoSchema>

export const ExternalCalendarMeetingEventCreatePropertiesSchema = Type.Object(
  {
    hs_activity_type: Type.Optional(
      Type.String({
        description: 'The type of activity for the meeting. This is a string value.',
        examples: [null],
      }),
    ),
    hs_attachment_ids: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the IDs of attachments associated with the meeting.',
        examples: [null],
      }),
    ),
    hs_attendee_owner_ids: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description:
          'An array of strings representing the IDs of the owners of the attendees for the meeting.',
        examples: [null],
      }),
    ),
    hs_internal_meeting_notes: Type.Optional(
      Type.String({
        description: 'Internal notes for the meeting. This is a string value.',
        examples: [null],
      }),
    ),
    hs_meeting_body: Type.Optional(
      Type.String({
        description: 'The body content or description of the meeting. This is a string value.',
        examples: [null],
      }),
    ),
    hs_meeting_end_time: Type.String({
      format: 'date-time',
      description: 'The end time of the meeting, in ISO 8601 format.',
      examples: [null],
    }),
    hs_meeting_location: Type.Optional(
      Type.String({
        description: 'The location of the meeting. This is a string value.',
        examples: [null],
      }),
    ),
    hs_meeting_location_type: Type.Optional(
      Type.Union([Type.Literal('ADDRESS'), Type.Literal('CUSTOM'), Type.Literal('PHONE')], {
        description:
          "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
        examples: [null],
      }),
    ),
    hs_meeting_outcome: Type.String({
      description: 'A string representing the outcome of the meeting.',
      examples: [null],
    }),
    hs_meeting_start_time: Type.String({
      format: 'date-time',
      description: 'The start time of the meeting, in ISO 8601 format.',
      examples: [null],
    }),
    hs_meeting_title: Type.String({
      description: 'The title of the meeting. This is a string value.',
      examples: [null],
    }),
    hs_timestamp: Type.String({
      format: 'date-time',
      description: 'A timestamp indicating when the meeting event was created, in ISO 8601 format.',
      examples: [null],
    }),
    hubspot_owner_id: Type.String({
      description: 'The unique identifier of the HubSpot owner associated with the meeting.',
      examples: [null],
    }),
  },
  { ref: 'ExternalCalendarMeetingEventCreateProperties', examples: [null] },
)

export type ExternalCalendarMeetingEventCreateProperties = Static<
  typeof ExternalCalendarMeetingEventCreatePropertiesSchema
>

export const ExternalReminderSchema = Type.Object(
  {
    numberOfTimeUnits: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'The number of time units before the meeting when the reminder should be sent. This is an integer value.',
      examples: [null],
    }),
    timeUnit: Type.Union(
      [Type.Literal('DAYS'), Type.Literal('HOURS'), Type.Literal('MINUTES'), Type.Literal('WEEKS')],
      {
        description:
          "The unit of time for the reminder. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
        examples: [null],
      },
    ),
  },
  { ref: 'ExternalReminder', examples: [null] },
)

export type ExternalReminder = Static<typeof ExternalReminderSchema>

export const ExternalEmailReminderScheduleSchema = Type.Object(
  {
    reminders: Type.Array(ExternalReminderSchema, {
      description:
        'An array of ExternalReminder objects that specify the timing and frequency of the email reminders.',
      examples: [null],
    }),
    shouldIncludeInviteDescription: Type.Boolean({
      description:
        'A boolean indicating whether the invite description should be included in the email reminder.',
      examples: [null],
    }),
  },
  { ref: 'ExternalEmailReminderSchedule', examples: [null] },
)

export type ExternalEmailReminderSchedule = Static<typeof ExternalEmailReminderScheduleSchema>

export const ExternalCalendarMeetingEventCreateRequestSchema = Type.Object(
  {
    associations: Type.Array(ExternalAssociationCreateRequestSchema, {
      description:
        'An array of associations related to the meeting event, each represented by an ExternalAssociationCreateRequest object.',
      examples: [null],
    }),
    emailReminderSchedule: ExternalEmailReminderScheduleSchema,
    properties: ExternalCalendarMeetingEventCreatePropertiesSchema,
    timezone: Type.String({
      description: 'A string representing the timezone in which the meeting event is scheduled.',
      examples: [null],
    }),
  },
  { ref: 'ExternalCalendarMeetingEventCreateRequest', examples: [null] },
)

export type ExternalCalendarMeetingEventCreateRequest = Static<
  typeof ExternalCalendarMeetingEventCreateRequestSchema
>

export const ExternalCalendarMeetingEventResponsePropertiesSchema = Type.Object(
  {
    hs_activity_type: Type.Optional(
      Type.String({
        description: 'The type of activity associated with the meeting.',
        examples: [null],
      }),
    ),
    hs_attachment_ids: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'An array of unique identifiers for attachments associated with the meeting.',
        examples: [null],
      }),
    ),
    hs_attendee_owner_ids: Type.Optional(
      Type.Array(Type.String({ examples: [null] }), {
        description: 'An array of unique identifiers for the owners of the attendees.',
        examples: [null],
      }),
    ),
    hs_engagement_source: Type.Union(
      [
        Type.Literal('ACADEMY'),
        Type.Literal('ACCEPTANCE_TEST'),
        Type.Literal('ACTIVITY_AUTO_ASSOCIATE'),
        Type.Literal('ACTIVITY_LOG_REVERT'),
        Type.Literal('ADS'),
        Type.Literal('AI_GROUP'),
        Type.Literal('ANALYTICS'),
        Type.Literal('API'),
        Type.Literal('APPROVALS'),
        Type.Literal('ASSISTS'),
        Type.Literal('ASSOCIATIONS'),
        Type.Literal('AUTO_ASSOCIATE_BY_DOMAIN'),
        Type.Literal('AUTOMATION_JOURNEY'),
        Type.Literal('AUTOMATION_PLATFORM'),
        Type.Literal('AVATARS_SERVICE'),
        Type.Literal('BATCH_UPDATE'),
        Type.Literal('BCC_TO_CRM'),
        Type.Literal('BEHAVIORAL_EVENTS'),
        Type.Literal('BET_ASSIGNMENT'),
        Type.Literal('BET_CRM_CONNECTOR'),
        Type.Literal('BIDEN'),
        Type.Literal('BILLING'),
        Type.Literal('BOT'),
        Type.Literal('BREEZE_AGENT'),
        Type.Literal('CALCULATED'),
        Type.Literal('CENTRAL_EXCHANGE_RATES'),
        Type.Literal('CHATSPOT'),
        Type.Literal('CLONE_OBJECTS'),
        Type.Literal('COMMUNICATOR'),
        Type.Literal('COMPANIES'),
        Type.Literal('COMPANY_FAMILIES'),
        Type.Literal('COMPANY_INSIGHTS'),
        Type.Literal('CONNECTED_ACCOUNT'),
        Type.Literal('CONTACT_WATERFALL'),
        Type.Literal('CONTACTS'),
        Type.Literal('CONTACTS_WEB'),
        Type.Literal('CONTENT_MEMBERSHIP'),
        Type.Literal('CONVERSATIONAL_ENRICHMENT'),
        Type.Literal('CONVERSATIONS'),
        Type.Literal('CRM_PROCESSES_PLATFORM'),
        Type.Literal('CRM_UI'),
        Type.Literal('CRM_UI_BULK_ACTION'),
        Type.Literal('CUSTOMER_AGENT'),
        Type.Literal('CUSTOMER_PORTAL'),
        Type.Literal('DATA_ENRICHMENT'),
        Type.Literal('DATA_QUALITY'),
        Type.Literal('DATASET'),
        Type.Literal('DEALS'),
        Type.Literal('DEFAULT'),
        Type.Literal('DELETE_OBJECTS'),
        Type.Literal('DI_WRITE_TO_CRM'),
        Type.Literal('EMAIL'),
        Type.Literal('EMAIL_INBOX_IMPORT'),
        Type.Literal('EMAIL_INTEGRATION'),
        Type.Literal('ENGAGEMENTS'),
        Type.Literal('EXTENSION'),
        Type.Literal('FILE_MANAGER'),
        Type.Literal('FLYWHEEL_PRODUCT_DATA_SYNC'),
        Type.Literal('FORECASTING'),
        Type.Literal('FORM'),
        Type.Literal('FORWARD_TO_CRM'),
        Type.Literal('GMAIL_INTEGRATION'),
        Type.Literal('GOALS'),
        Type.Literal('HEISENBERG'),
        Type.Literal('HELP_DESK'),
        Type.Literal('HELP_DESK_AI'),
        Type.Literal('IMPORT'),
        Type.Literal('INTEGRATION'),
        Type.Literal('INTEGRATIONS_PLATFORM'),
        Type.Literal('INTEGRATIONS_SYNC'),
        Type.Literal('INTENT'),
        Type.Literal('INTERNAL_PROCESSING'),
        Type.Literal('LEADIN'),
        Type.Literal('LEGAL_BASIS_REMEDIATION'),
        Type.Literal('MARKET_SOURCING'),
        Type.Literal('MARKETPLACE'),
        Type.Literal('MARKETS'),
        Type.Literal('MEETINGS'),
        Type.Literal('MERGE_COMPANIES'),
        Type.Literal('MERGE_CONTACTS'),
        Type.Literal('MERGE_OBJECTS'),
        Type.Literal('MERGE_REVERT_OBJECTS'),
        Type.Literal('MICROAPPS'),
        Type.Literal('MIGRATION'),
        Type.Literal('MOBILE_ANDROID'),
        Type.Literal('MOBILE_IOS'),
        Type.Literal('PAYMENTS'),
        Type.Literal('PIPELINE_SETTINGS'),
        Type.Literal('PLAYBOOKS'),
        Type.Literal('PORTAL_OBJECT_SYNC'),
        Type.Literal('PORTAL_USER_ASSOCIATOR'),
        Type.Literal('PRESENTATIONS'),
        Type.Literal('PRIMARY_AUTOMATION'),
        Type.Literal('PROPERTY_DEFAULT_VALUE'),
        Type.Literal('PROPERTY_RESTORE'),
        Type.Literal('PROPERTY_SETTINGS'),
        Type.Literal('PROSPECTING_AGENT'),
        Type.Literal('QUOTAS'),
        Type.Literal('QUOTES'),
        Type.Literal('RECYCLING_BIN'),
        Type.Literal('RESTORE_OBJECTS'),
        Type.Literal('REVENUE_PLATFORM'),
        Type.Literal('SALES'),
        Type.Literal('SALES_MESSAGES'),
        Type.Literal('SALESFORCE'),
        Type.Literal('SEQUENCES'),
        Type.Literal('SETTINGS'),
        Type.Literal('SIDEKICK'),
        Type.Literal('SIGNALS'),
        Type.Literal('SLACK_INTEGRATION'),
        Type.Literal('SMART_DATA_CAPTURE'),
        Type.Literal('SOCIAL'),
        Type.Literal('SUCCESS'),
        Type.Literal('TALLY'),
        Type.Literal('TASK'),
        Type.Literal('UNKNOWN'),
        Type.Literal('WAL_INCREMENTAL'),
        Type.Literal('WORK_UI'),
        Type.Literal('WORKFLOW_CONTACT_DELETE_ACTION'),
        Type.Literal('WORKFLOWS'),
      ],
      {
        description:
          "The source of the engagement. Valid values include a wide range of sources such as 'UNKNOWN', 'IMPORT', 'API', 'FORM', and many others.",
        examples: [null],
      },
    ),
    hs_engagement_source_id: Type.String({
      description: 'The unique identifier for the source of the engagement.',
      examples: [null],
    }),
    hs_include_description_in_reminder: Type.Optional(
      Type.String({
        description: 'Indicates whether the meeting description should be included in reminders.',
        examples: [null],
      }),
    ),
    hs_internal_meeting_notes: Type.Optional(
      Type.String({ description: 'Internal notes related to the meeting.', examples: [null] }),
    ),
    hs_meeting_body: Type.Optional(
      Type.String({ description: 'The body or description of the meeting.', examples: [null] }),
    ),
    hs_meeting_end_time: Type.String({
      format: 'date-time',
      description: 'The end time of the meeting, in ISO 8601 format.',
      examples: [null],
    }),
    hs_meeting_external_url: Type.Optional(
      Type.String({
        description: 'The external URL associated with the meeting.',
        examples: [null],
      }),
    ),
    hs_meeting_location: Type.Optional(
      Type.String({ description: 'The location where the meeting is held.', examples: [null] }),
    ),
    hs_meeting_location_type: Type.Optional(
      Type.Union([Type.Literal('ADDRESS'), Type.Literal('CUSTOM'), Type.Literal('PHONE')], {
        description:
          "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
        examples: [null],
      }),
    ),
    hs_meeting_outcome: Type.String({
      description: 'The outcome of the meeting.',
      examples: [null],
    }),
    hs_meeting_start_time: Type.String({
      format: 'date-time',
      description: 'The start time of the meeting, in ISO 8601 format.',
      examples: [null],
    }),
    hs_meeting_title: Type.String({ description: 'The title of the meeting.', examples: [null] }),
    hs_timestamp: Type.String({
      format: 'date-time',
      description:
        'A timestamp indicating when the meeting event was recorded, in ISO 8601 format.',
      examples: [null],
    }),
    hs_unique_id: Type.Optional(
      Type.String({ description: 'A unique identifier for the meeting event.', examples: [null] }),
    ),
    hubspot_owner_id: Type.Optional(
      Type.String({
        description: 'The unique identifier of the HubSpot owner associated with the meeting.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ExternalCalendarMeetingEventResponseProperties', examples: [null] },
)

export type ExternalCalendarMeetingEventResponseProperties = Static<
  typeof ExternalCalendarMeetingEventResponsePropertiesSchema
>

export const ExternalCalenderMeetingEventResponseSchema = Type.Object(
  {
    createdAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when the calendar meeting event was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the calendar meeting event.',
      examples: [null],
    }),
    lastUpdatedAt: Type.String({
      format: 'date-time',
      description:
        'The date and time when the calendar meeting event was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    properties: ExternalCalendarMeetingEventResponsePropertiesSchema,
  },
  { ref: 'ExternalCalenderMeetingEventResponse', examples: [null] },
)

export type ExternalCalenderMeetingEventResponse = Static<
  typeof ExternalCalenderMeetingEventResponseSchema
>

export const ExternalLegalConsentResponseSchema = Type.Object(
  {
    communicationTypeId: Type.String({
      description:
        'A string representing the unique identifier for the type of communication for which consent is being recorded.',
      examples: [null],
    }),
    consented: Type.Boolean({
      description:
        'A boolean indicating whether the user has given consent for the communication type. It is true if consent is given, otherwise false.',
      examples: [null],
    }),
  },
  { ref: 'ExternalLegalConsentResponse', examples: [null] },
)

export type ExternalLegalConsentResponse = Static<typeof ExternalLegalConsentResponseSchema>

export const ExternalLinkAvailabilityAndBusyTimesSchema = Type.Object(
  {
    allUsersBusyTimes: Type.Array(ExternalUserBusyTimesSchema, {
      description:
        "An array of objects representing the busy times for all users associated with the meeting link. Each object includes the user's busy time ranges.",
      examples: [null],
    }),
    linkAvailability: Type.Optional(ExternalLinkAvailabilitySchema),
  },
  { ref: 'ExternalLinkAvailabilityAndBusyTimes', examples: [null] },
)

export type ExternalLinkAvailabilityAndBusyTimes = Static<
  typeof ExternalLinkAvailabilityAndBusyTimesSchema
>

export const ExternalMeetingBookingSchema = Type.Object(
  {
    duration: Type.Integer({
      description: 'An integer representing the duration of the meeting in minutes.',
      examples: [null],
    }),
    email: Type.String({
      description: 'The email address of the person booking the meeting.',
      examples: [null],
    }),
    firstName: Type.String({
      description: 'The first name of the person booking the meeting.',
      examples: [null],
    }),
    formFields: Type.Array(ExternalBookingFormFieldSchema, {
      description:
        'An array of form fields filled out by the participant, each containing a name and value.',
      examples: [null],
    }),
    lastName: Type.String({
      description: 'The last name of the person booking the meeting.',
      examples: [null],
    }),
    legalConsentResponses: Type.Array(ExternalLegalConsentResponseSchema, {
      description:
        'An array of legal consent responses, each detailing the consent given by the participant.',
      examples: [null],
    }),
    likelyAvailableUserIds: Type.Array(Type.String({ examples: [null] }), {
      description:
        'An array of strings representing the user IDs of those likely available for the meeting.',
      examples: [null],
    }),
    locale: Type.Optional(
      Type.String({
        description: 'A string representing the locale of the person booking the meeting.',
        examples: [null],
      }),
    ),
    slug: Type.String({
      description: 'A string representing the unique identifier for the meeting link.',
      examples: [null],
    }),
    startTime: Type.String({
      format: 'date-time',
      description: 'The start time of the meeting in ISO 8601 date-time format.',
      examples: [null],
    }),
    timezone: Type.Optional(
      Type.String({
        description: 'A string representing the timezone of the person booking the meeting.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ExternalMeetingBooking', examples: [null] },
)

export type ExternalMeetingBooking = Static<typeof ExternalMeetingBookingSchema>

export const ExternalValidatedFormFieldSchema = Type.Object(
  {
    fieldType: Type.Optional(
      Type.String({
        description: 'The type of the form field, represented as a string.',
        examples: [null],
      }),
    ),
    isCustom: Type.Boolean({
      description: 'A boolean indicating whether the form field is custom-defined.',
      examples: [null],
    }),
    label: Type.String({
      description: 'The display label for the form field, represented as a string.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the form field, represented as a string.',
      examples: [null],
    }),
    translatedLabel: Type.Optional(
      Type.String({
        description: 'The translated label for the form field, represented as a string.',
        examples: [null],
      }),
    ),
    value: Type.String({
      description: 'The value assigned to the form field, represented as a string.',
      examples: [null],
    }),
    valueLabel: Type.Optional(
      Type.String({
        description: "A label for the field's value, represented as a string.",
        examples: [null],
      }),
    ),
  },
  { ref: 'ExternalValidatedFormField', examples: [null] },
)

export type ExternalValidatedFormField = Static<typeof ExternalValidatedFormFieldSchema>

export const ExternalMeetingBookingResponseSchema = Type.Object(
  {
    bookingTimezone: Type.String({
      description: 'The timezone in which the meeting was booked, represented as a string.',
      examples: [null],
    }),
    calendarEventId: Type.String({
      description: 'The unique identifier for the calendar event associated with this meeting.',
      examples: [null],
    }),
    contactId: Type.String({
      description: 'The unique identifier for the contact associated with this meeting.',
      examples: [null],
    }),
    duration: Type.Integer({
      description: 'The duration of the meeting in minutes, represented as an integer.',
      examples: [null],
    }),
    end: Type.String({
      format: 'date-time',
      description: 'The end date and time of the meeting, in ISO 8601 format.',
      examples: [null],
    }),
    formFields: Type.Array(ExternalValidatedFormFieldSchema, {
      description:
        'An array of validated form fields submitted during the booking process, each represented by an ExternalValidatedFormField object.',
      examples: [null],
    }),
    guestEmails: Type.Array(Type.String({ examples: [null] }), {
      description: 'An array of email addresses for the guests invited to the meeting.',
      examples: [null],
    }),
    isOffline: Type.Boolean({
      description: 'A boolean indicating whether the meeting is offline (true) or online (false).',
      examples: [null],
    }),
    legalConsentResponses: Type.Array(ExternalLegalConsentResponseSchema, {
      description:
        'An array of legal consent responses associated with the meeting, each represented by an ExternalLegalConsentResponse object.',
      examples: [null],
    }),
    locale: Type.Optional(
      Type.String({
        description: 'The locale setting for the meeting, represented as a string.',
        examples: [null],
      }),
    ),
    location: Type.Optional(
      Type.String({
        description: 'The location of the meeting, represented as a string.',
        examples: [null],
      }),
    ),
    start: Type.String({
      format: 'date-time',
      description: 'The start date and time of the meeting, in ISO 8601 format.',
      examples: [null],
    }),
    subject: Type.String({
      description: 'The subject or title of the meeting, represented as a string.',
      examples: [null],
    }),
    webConferenceMeetingId: Type.Optional(
      Type.String({
        description: 'The unique identifier for the web conference meeting, if applicable.',
        examples: [null],
      }),
    ),
    webConferenceUrl: Type.Optional(
      Type.String({
        description: 'The URL for the web conference associated with the meeting, if applicable.',
        examples: [null],
      }),
    ),
  },
  { ref: 'ExternalMeetingBookingResponse', examples: [null] },
)

export type ExternalMeetingBookingResponse = Static<typeof ExternalMeetingBookingResponseSchema>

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
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
