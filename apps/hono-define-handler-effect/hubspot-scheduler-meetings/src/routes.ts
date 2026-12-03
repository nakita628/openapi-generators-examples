import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const AssociationSpecSchema = Schema.Struct({
  associationCategory: Schema.Literals([
    'HUBSPOT_DEFINED',
    'INTEGRATOR_DEFINED',
    'USER_DEFINED',
    'WORK',
  ]).annotate({
    description:
      "A string indicating the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
    jsonSchemaExamples: [null],
  }),
  associationTypeId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the unique identifier for the type of association.',
    jsonSchemaExamples: [null],
  }),
}).annotate({
  description:
    'Defines the type, direction, and details of the relationship between two CRM objects.',
  jsonSchemaExamples: [null],
})

export type AssociationSpec = Schema.Schema.Type<typeof AssociationSpecSchema>

export const NextPageSchema = Schema.Struct({
  after: Schema.String.annotate({
    description: 'A string representing the paging cursor token for the next set of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string containing the URL link to the next page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type NextPage = Schema.Schema.Type<typeof NextPageSchema>

export const PreviousPageSchema = Schema.Struct({
  before: Schema.String.annotate({
    description: 'A string token used to retrieve the previous page of results.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string URL that provides a direct link to the previous page of results.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
  jsonSchemaExamples: [null],
})

export type PreviousPage = Schema.Schema.Type<typeof PreviousPageSchema>

export const PagingSchema = Schema.Struct({
  next: Schema.optionalKey(NextPageSchema),
  prev: Schema.optionalKey(PreviousPageSchema),
}).annotate({
  description:
    'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
  jsonSchemaExamples: [null],
})

export type Paging = Schema.Schema.Type<typeof PagingSchema>

export const ExternalLinkMetadataSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the meeting link was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  defaultLink: Schema.Boolean.annotate({
    description: 'A boolean indicating whether this is the default meeting link.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the meeting link.',
    jsonSchemaExamples: [null],
  }),
  link: Schema.String.annotate({
    description: 'The full URL of the meeting link.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the meeting link.',
      jsonSchemaExamples: [null],
    }),
  ),
  organizerUserId: Schema.String.annotate({
    description: 'The unique identifier of the user who organized the meeting.',
    jsonSchemaExamples: [null],
  }),
  paymentLinkId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An integer representing the identifier for the payment link associated with the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  slug: Schema.String.annotate({
    description: 'A string representing the unique part of the URL for the meeting link.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literals(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR']).annotate({
    description:
      "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the meeting link was last updated, in ISO 8601 format.',
      jsonSchemaExamples: [null],
    }),
  ),
  userIdsOfLinkMembers: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'An array of user IDs representing the members associated with the meeting link.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalLinkMetadata = Schema.Schema.Type<typeof ExternalLinkMetadataSchema>

export const CollectionResponseWithTotalExternalLinkMetadataSchema = Schema.Struct({
  paging: Schema.optionalKey(PagingSchema),
  results: Schema.Array(ExternalLinkMetadataSchema).annotate({
    description:
      'An array of external link metadata objects. Each object contains details about an external meeting link.',
    jsonSchemaExamples: [null],
  }),
  total: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The total number of external link metadata entries available. This is an integer value.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CollectionResponseWithTotalExternalLinkMetadata = Schema.Schema.Type<
  typeof CollectionResponseWithTotalExternalLinkMetadataSchema
>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const PublicObjectIdSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The unique identifier for the public object. It is a string that serves as a reference to the object within the API.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ description: 'Contains the Id of a Public Object', jsonSchemaExamples: [null] })

export type PublicObjectId = Schema.Schema.Type<typeof PublicObjectIdSchema>

export const ExternalAssociationCreateRequestSchema = Schema.Struct({
  to: PublicObjectIdSchema,
  types: Schema.Array(AssociationSpecSchema).annotate({
    description:
      'An array of association specifications, detailing the types of associations to be created. Each item in the array is an object that defines the association type.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalAssociationCreateRequest = Schema.Schema.Type<
  typeof ExternalAssociationCreateRequestSchema
>

export const ExternalBookingFormFieldSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the form field, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'The value associated with the form field, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalBookingFormField = Schema.Schema.Type<typeof ExternalBookingFormFieldSchema>

export const ExternalTimeRangeSchema = Schema.Struct({
  end: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The end of the time range, represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  start: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The start of the time range, represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalTimeRange = Schema.Schema.Type<typeof ExternalTimeRangeSchema>

export const ExternalUserProfileSchema = Schema.Struct({
  email: Schema.String.annotate({
    description: 'The email address of the user. This is a required string property.',
    jsonSchemaExamples: [null],
  }),
  firstName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The first name of the user. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  fullName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The full name of the user, combining first and last names. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  lastName: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The last name of the user. It is a string.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalUserProfile = Schema.Schema.Type<typeof ExternalUserProfileSchema>

export const ExternalMeetingsUserSchema = Schema.Struct({
  calendarProvider: Schema.Literals(['EXCHANGE', 'GOOGLE', 'OFFICE365', 'UNKNOWN']).annotate({
    description:
      "The calendar service provider used by the user. Valid values include 'GOOGLE', 'OFFICE365', 'EXCHANGE', and 'UNKNOWN'.",
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the meetings user.',
    jsonSchemaExamples: [null],
  }),
  isSalesStarter: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the user is a sales starter.',
    jsonSchemaExamples: [null],
  }),
  userId: Schema.String.annotate({
    description: 'The unique identifier for the user associated with the meetings service.',
    jsonSchemaExamples: [null],
  }),
  userProfile: ExternalUserProfileSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalMeetingsUser = Schema.Schema.Type<typeof ExternalMeetingsUserSchema>

export const ExternalUserBusyTimesSchema = Schema.Struct({
  busyTimes: Schema.Array(ExternalTimeRangeSchema).annotate({
    description:
      'An array of time ranges during which the user is busy. Each time range is represented by an object with start and end times.',
    jsonSchemaExamples: [null],
  }),
  isOffline: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the user is currently offline.',
    jsonSchemaExamples: [null],
  }),
  meetingsUser: ExternalMeetingsUserSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalUserBusyTimes = Schema.Schema.Type<typeof ExternalUserBusyTimesSchema>

export const ExternalBrandingMetadataSchema = Schema.Struct({
  accent2Color: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The second accent color used for branding, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  accentColor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The accent color used for branding, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  companyAddressLine1: Schema.optionalKey(
    Schema.String.annotate({
      description: "The first line of the company's address.",
      jsonSchemaExamples: [null],
    }),
  ),
  companyAddressLine2: Schema.optionalKey(
    Schema.String.annotate({
      description: "The second line of the company's address, if applicable.",
      jsonSchemaExamples: [null],
    }),
  ),
  companyAvatar: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the company's avatar image.",
      jsonSchemaExamples: [null],
    }),
  ),
  companyCity: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The city where the company is located.',
      jsonSchemaExamples: [null],
    }),
  ),
  companyCountry: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The country where the company is located.',
      jsonSchemaExamples: [null],
    }),
  ),
  companyDomain: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The domain of the company, typically used in URLs.',
      jsonSchemaExamples: [null],
    }),
  ),
  companyName: Schema.optionalKey(
    Schema.String.annotate({ description: 'The name of the company.', jsonSchemaExamples: [null] }),
  ),
  companyState: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The state or region where the company is located.',
      jsonSchemaExamples: [null],
    }),
  ),
  companyZip: Schema.optionalKey(
    Schema.String.annotate({
      description: "The postal or ZIP code of the company's location.",
      jsonSchemaExamples: [null],
    }),
  ),
  logoAltText: Schema.String.annotate({
    description: 'The alternative text for the company logo, used for accessibility.',
    jsonSchemaExamples: [null],
  }),
  logoHeight: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The height of the company logo in pixels.',
      jsonSchemaExamples: [null],
    }),
  ),
  logoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL of the company logo image.',
      jsonSchemaExamples: [null],
    }),
  ),
  logoWidth: Schema.optionalKey(
    Schema.Number.check(Schema.isInt32()).annotate({
      description: 'The width of the company logo in pixels.',
      jsonSchemaExamples: [null],
    }),
  ),
  primaryColor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The primary color used for branding, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  secondaryColor: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The secondary color used for branding, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  showMarketingAd: Schema.Boolean.annotate({
    description:
      'Indicates whether a marketing advertisement should be displayed. This is a boolean value.',
    jsonSchemaExamples: [null],
  }),
  showSalesAd: Schema.Boolean.annotate({
    description:
      'Indicates whether a sales advertisement should be displayed. This is a boolean value.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalBrandingMetadata = Schema.Schema.Type<typeof ExternalBrandingMetadataSchema>

export const ExternalClosedRangeSchema = Schema.Struct({
  end: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The ending point of the range, represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  start: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The starting point of the range, represented as an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalClosedRange = Schema.Schema.Type<typeof ExternalClosedRangeSchema>

export const ExternalLinkDisplayInfoSchema = Schema.Struct({
  avatar: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL of the avatar image to be displayed.',
      jsonSchemaExamples: [null],
    }),
  ),
  companyAvatar: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the URL of the company avatar image to be displayed.',
      jsonSchemaExamples: [null],
    }),
  ),
  headline: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the headline text to be displayed with the meeting link.',
      jsonSchemaExamples: [null],
    }),
  ),
  publicDisplayAvatarOption: Schema.optionalKey(
    Schema.Literals(['COMPANY_LOGO', 'CUSTOM_AVATAR', 'PROFILE_IMAGE']).annotate({
      description:
        "A string indicating the avatar display option, with valid values including 'PROFILE_IMAGE', 'COMPANY_LOGO', and 'CUSTOM_AVATAR'.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalLinkDisplayInfo = Schema.Schema.Type<typeof ExternalLinkDisplayInfoSchema>

export const ExternalOptionSchema = Schema.Struct({
  description: Schema.String.annotate({
    description: 'A string providing a detailed description of the option.',
    jsonSchemaExamples: [null],
  }),
  displayOrder: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer indicating the order in which the option should be displayed relative to other options.',
    jsonSchemaExamples: [null],
  }),
  doubleData: Schema.Number.annotate({
    description: 'A number that may hold additional data associated with the option.',
    jsonSchemaExamples: [null],
  }),
  hidden: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the option is hidden from display.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'A string representing the display name of the option.',
    jsonSchemaExamples: [null],
  }),
  readOnly: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the option is read-only and cannot be modified.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'A string representing the internal value associated with the option.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalOption = Schema.Schema.Type<typeof ExternalOptionSchema>

export const ExternalLinkFormFieldSchema = Schema.Struct({
  fieldType: Schema.String.annotate({
    description:
      'The type of the form field, represented as a string, indicating the kind of input expected.',
    jsonSchemaExamples: [null],
  }),
  isCustom: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the form field is a custom field defined by the user.',
    jsonSchemaExamples: [null],
  }),
  isRequired: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the form field is mandatory for the user to fill out.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'The display label for the form field, shown to users, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The unique name identifier for the form field, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  options: Schema.Array(ExternalOptionSchema).annotate({
    description:
      'An array of options available for the form field, applicable if the field type supports multiple choices.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'The specific data type of the form field, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalLinkFormField = Schema.Schema.Type<typeof ExternalLinkFormFieldSchema>

export const ExternalGuestSettingsSchema = Schema.Struct({
  canAddGuests: Schema.Boolean.annotate({
    description: 'A boolean indicating whether guests can be added to the meeting.',
    jsonSchemaExamples: [null],
  }),
  maxGuestCount: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'An integer specifying the maximum number of guests that can be added to the meeting.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalGuestSettings = Schema.Schema.Type<typeof ExternalGuestSettingsSchema>

export const ExternalCommunicationConsentCheckboxSchema = Schema.Struct({
  communicationTypeId: Schema.String.annotate({
    description:
      'A string representing the unique identifier for the type of communication this checkbox pertains to.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description:
      'A string that contains the text label displayed next to the checkbox, describing the communication type or purpose.',
    jsonSchemaExamples: [null],
  }),
  required: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether this checkbox must be checked by the user to proceed, signifying mandatory consent.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalCommunicationConsentCheckbox = Schema.Schema.Type<
  typeof ExternalCommunicationConsentCheckboxSchema
>

export const ExternalLegalConsentOptionsSchema = Schema.Struct({
  communicationConsentCheckboxes: Schema.Array(ExternalCommunicationConsentCheckboxSchema).annotate(
    {
      description:
        'An array of communication consent checkboxes, each defined by an ExternalCommunicationConsentCheckbox object.',
      jsonSchemaExamples: [null],
    },
  ),
  communicationConsentText: Schema.String.annotate({
    description: 'A string containing the text for communication consent.',
    jsonSchemaExamples: [null],
  }),
  isLegitimateInterest: Schema.Boolean.annotate({
    description: 'A boolean indicating whether legitimate interest is applicable.',
    jsonSchemaExamples: [null],
  }),
  legitimateInterestLegalBasis: Schema.optionalKey(
    Schema.Literals([
      'CONSENT_WITH_NOTICE',
      'LEGITIMATE_INTEREST_CLIENT',
      'LEGITIMATE_INTEREST_OTHER',
      'LEGITIMATE_INTEREST_PQL',
      'NON_GDPR',
      'PERFORMANCE_OF_CONTRACT',
      'PROCESS_AND_STORE',
    ]).annotate({
      description:
        "A string indicating the legal basis for legitimate interest. Valid values include 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
      jsonSchemaExamples: [null],
    }),
  ),
  legitimateInterestSubscriptionTypes: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of integers representing the subscription types that fall under legitimate interest.',
    jsonSchemaExamples: [null],
  }),
  privacyPolicyText: Schema.String.annotate({
    description: 'A string containing the text for the privacy policy.',
    jsonSchemaExamples: [null],
  }),
  processingConsentCheckboxLabel: Schema.String.annotate({
    description: 'A string representing the label for the processing consent checkbox.',
    jsonSchemaExamples: [null],
  }),
  processingConsentFooterText: Schema.String.annotate({
    description: 'A string containing the footer text for processing consent.',
    jsonSchemaExamples: [null],
  }),
  processingConsentText: Schema.String.annotate({
    description: 'A string containing the text for processing consent.',
    jsonSchemaExamples: [null],
  }),
  processingConsentType: Schema.Literals(['IMPLICIT', 'REQUIRED_CHECKBOX']).annotate({
    description:
      "A string indicating the type of processing consent. Valid values are 'IMPLICIT' and 'REQUIRED_CHECKBOX'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalLegalConsentOptions = Schema.Schema.Type<
  typeof ExternalLegalConsentOptionsSchema
>

export const ExternalMeetingsWelcomeScreenInfoSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A descriptive text shown on the welcome screen. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  logoUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The URL of the logo image displayed on the welcome screen. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  showWelcomeScreen: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'A boolean indicating whether the welcome screen should be displayed to users.',
      jsonSchemaExamples: [null],
    }),
  ),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The title displayed on the welcome screen. It is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  useCompanyLogo: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A boolean indicating whether the company's logo should be used on the welcome screen.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalMeetingsWelcomeScreenInfo = Schema.Schema.Type<
  typeof ExternalMeetingsWelcomeScreenInfoSchema
>

export const ExternalMeetingsLinkSettingsSchema = Schema.Struct({
  availability: Schema.Record(Schema.String, ExternalClosedRangeSchema).annotate({
    description:
      'An object representing the availability settings for the meeting link, with additional properties for closed ranges.',
    jsonSchemaExamples: [null],
  }),
  customAvailabilityEndDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An integer representing the custom availability end date as a Unix timestamp in milliseconds.',
        jsonSchemaExamples: [null],
      }),
  ),
  customAvailabilityStartDate: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'An integer representing the custom availability start date as a Unix timestamp in milliseconds.',
        jsonSchemaExamples: [null],
      }),
  ),
  displayInfo: Schema.optionalKey(ExternalLinkDisplayInfoSchema),
  durations: Schema.Array(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of integers representing the possible durations for meetings in milliseconds.',
    jsonSchemaExamples: [null],
  }),
  formFields: Schema.Array(ExternalLinkFormFieldSchema).annotate({
    description: 'An array of form fields that are included in the meeting link form.',
    jsonSchemaExamples: [null],
  }),
  guestSettings: Schema.optionalKey(ExternalGuestSettingsSchema),
  language: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the language setting for the meeting link.',
      jsonSchemaExamples: [null],
    }),
  ),
  legalConsentEnabled: Schema.Boolean.annotate({
    description: 'A boolean indicating whether legal consent is required for the meeting link.',
    jsonSchemaExamples: [null],
  }),
  legalConsentOptions: Schema.optionalKey(ExternalLegalConsentOptionsSchema),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the locale setting for the meeting link.',
      jsonSchemaExamples: [null],
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the location information for the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  meetingBufferTime: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'An integer representing the buffer time between meetings in milliseconds.',
      jsonSchemaExamples: [null],
    }),
  ownerPrioritized: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the meeting owner is prioritized in scheduling.',
    jsonSchemaExamples: [null],
  }),
  redirectUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A string representing the URL to which users are redirected after booking a meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  startTimeIncrementMinutes: Schema.Literals([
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
  ]).annotate({
    description:
      "A string indicating the increment for start times, with valid values including 'MEETING_DURATION', 'FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FORTY_FIVE', 'SIXTY', 'NINETY', and 'ONE_HUNDRED_TWENTY'.",
    jsonSchemaExamples: [null],
  }),
  weeksToAdvertise: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the number of weeks to advertise the meeting link.',
    jsonSchemaExamples: [null],
  }),
  welcomeScreenInfo: Schema.optionalKey(ExternalMeetingsWelcomeScreenInfoSchema),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalMeetingsLinkSettings = Schema.Schema.Type<
  typeof ExternalMeetingsLinkSettingsSchema
>

export const ExternalMeetingAvailabilitySchema = Schema.Struct({
  endMillisUtc: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The end time of the meeting availability, represented as a Unix timestamp in milliseconds.',
      jsonSchemaExamples: [null],
    }),
  startMillisUtc: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The start time of the meeting availability, represented as a Unix timestamp in milliseconds.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalMeetingAvailability = Schema.Schema.Type<
  typeof ExternalMeetingAvailabilitySchema
>

export const ExternalLinkAvailabilityForDurationSchema = Schema.Struct({
  availabilities: Schema.Array(ExternalMeetingAvailabilitySchema).annotate({
    description:
      "An array of available time slots for the specified meeting duration. Each item in the array is an object representing a time slot's start and end times.",
    jsonSchemaExamples: [null],
  }),
  meetingDurationMillis: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The duration of the meeting in milliseconds. This is an integer value representing the length of the meeting.',
      jsonSchemaExamples: [null],
    }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalLinkAvailabilityForDuration = Schema.Schema.Type<
  typeof ExternalLinkAvailabilityForDurationSchema
>

export const ExternalLinkAvailabilitySchema = Schema.Struct({
  hasMore: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether there are more available meeting times beyond those currently provided.',
    jsonSchemaExamples: [null],
  }),
  linkAvailabilityByDuration: Schema.Record(
    Schema.String,
    ExternalLinkAvailabilityForDurationSchema,
  ).annotate({
    description:
      'An object where each key is a duration and the value is an availability object for that duration. This provides detailed availability information for each specified meeting duration.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalLinkAvailability = Schema.Schema.Type<typeof ExternalLinkAvailabilitySchema>

export const ExternalBookingInfoSchema = Schema.Struct({
  allUsersBusyTimes: Schema.Array(ExternalUserBusyTimesSchema).annotate({
    description:
      'An array of objects representing the busy times for all users associated with the meeting link.',
    jsonSchemaExamples: [null],
  }),
  brandingMetadata: Schema.optionalKey(ExternalBrandingMetadataSchema),
  customParams: ExternalMeetingsLinkSettingsSchema,
  isOffline: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the meeting link is offline.',
    jsonSchemaExamples: [null],
  }),
  linkAvailability: Schema.optionalKey(ExternalLinkAvailabilitySchema),
  linkId: Schema.String.annotate({
    description: 'The unique identifier for the meeting link.',
    jsonSchemaExamples: [null],
  }),
  linkType: Schema.Literals(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR']).annotate({
    description:
      "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalBookingInfo = Schema.Schema.Type<typeof ExternalBookingInfoSchema>

export const ExternalCalendarMeetingEventCreatePropertiesSchema = Schema.Struct({
  hs_activity_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of activity for the meeting. This is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_attachment_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings representing the IDs of attachments associated with the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_attendee_owner_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'An array of strings representing the IDs of the owners of the attendees for the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_internal_meeting_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal notes for the meeting. This is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_meeting_body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body content or description of the meeting. This is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_meeting_end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The end time of the meeting, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  hs_meeting_location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location of the meeting. This is a string value.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_meeting_location_type: Schema.optionalKey(
    Schema.Literals(['ADDRESS', 'CUSTOM', 'PHONE']).annotate({
      description:
        "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
      jsonSchemaExamples: [null],
    }),
  ),
  hs_meeting_outcome: Schema.String.annotate({
    description: 'A string representing the outcome of the meeting.',
    jsonSchemaExamples: [null],
  }),
  hs_meeting_start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start time of the meeting, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  hs_meeting_title: Schema.String.annotate({
    description: 'The title of the meeting. This is a string value.',
    jsonSchemaExamples: [null],
  }),
  hs_timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'A timestamp indicating when the meeting event was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  hubspot_owner_id: Schema.String.annotate({
    description: 'The unique identifier of the HubSpot owner associated with the meeting.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalCalendarMeetingEventCreateProperties = Schema.Schema.Type<
  typeof ExternalCalendarMeetingEventCreatePropertiesSchema
>

export const ExternalReminderSchema = Schema.Struct({
  numberOfTimeUnits: Schema.Number.check(Schema.isInt32()).annotate({
    description:
      'The number of time units before the meeting when the reminder should be sent. This is an integer value.',
    jsonSchemaExamples: [null],
  }),
  timeUnit: Schema.Literals(['DAYS', 'HOURS', 'MINUTES', 'WEEKS']).annotate({
    description:
      "The unit of time for the reminder. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalReminder = Schema.Schema.Type<typeof ExternalReminderSchema>

export const ExternalEmailReminderScheduleSchema = Schema.Struct({
  reminders: Schema.Array(ExternalReminderSchema).annotate({
    description:
      'An array of ExternalReminder objects that specify the timing and frequency of the email reminders.',
    jsonSchemaExamples: [null],
  }),
  shouldIncludeInviteDescription: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the invite description should be included in the email reminder.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalEmailReminderSchedule = Schema.Schema.Type<
  typeof ExternalEmailReminderScheduleSchema
>

export const ExternalCalendarMeetingEventCreateRequestSchema = Schema.Struct({
  associations: Schema.Array(ExternalAssociationCreateRequestSchema).annotate({
    description:
      'An array of associations related to the meeting event, each represented by an ExternalAssociationCreateRequest object.',
    jsonSchemaExamples: [null],
  }),
  emailReminderSchedule: ExternalEmailReminderScheduleSchema,
  properties: ExternalCalendarMeetingEventCreatePropertiesSchema,
  timezone: Schema.String.annotate({
    description: 'A string representing the timezone in which the meeting event is scheduled.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalCalendarMeetingEventCreateRequest = Schema.Schema.Type<
  typeof ExternalCalendarMeetingEventCreateRequestSchema
>

export const ExternalCalendarMeetingEventResponsePropertiesSchema = Schema.Struct({
  hs_activity_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of activity associated with the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_attachment_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An array of unique identifiers for attachments associated with the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_attendee_owner_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description: 'An array of unique identifiers for the owners of the attendees.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_engagement_source: Schema.Literals([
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
  ]).annotate({
    description:
      "The source of the engagement. Valid values include a wide range of sources such as 'UNKNOWN', 'IMPORT', 'API', 'FORM', and many others.",
    jsonSchemaExamples: [null],
  }),
  hs_engagement_source_id: Schema.String.annotate({
    description: 'The unique identifier for the source of the engagement.',
    jsonSchemaExamples: [null],
  }),
  hs_include_description_in_reminder: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Indicates whether the meeting description should be included in reminders.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_internal_meeting_notes: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Internal notes related to the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_meeting_body: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The body or description of the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_meeting_end_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The end time of the meeting, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  hs_meeting_external_url: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The external URL associated with the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_meeting_location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location where the meeting is held.',
      jsonSchemaExamples: [null],
    }),
  ),
  hs_meeting_location_type: Schema.optionalKey(
    Schema.Literals(['ADDRESS', 'CUSTOM', 'PHONE']).annotate({
      description:
        "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
      jsonSchemaExamples: [null],
    }),
  ),
  hs_meeting_outcome: Schema.String.annotate({
    description: 'The outcome of the meeting.',
    jsonSchemaExamples: [null],
  }),
  hs_meeting_start_time: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start time of the meeting, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  hs_meeting_title: Schema.String.annotate({
    description: 'The title of the meeting.',
    jsonSchemaExamples: [null],
  }),
  hs_timestamp: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'A timestamp indicating when the meeting event was recorded, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  hs_unique_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A unique identifier for the meeting event.',
      jsonSchemaExamples: [null],
    }),
  ),
  hubspot_owner_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier of the HubSpot owner associated with the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalCalendarMeetingEventResponseProperties = Schema.Schema.Type<
  typeof ExternalCalendarMeetingEventResponsePropertiesSchema
>

export const ExternalCalenderMeetingEventResponseSchema = Schema.Struct({
  createdAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the calendar meeting event was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the calendar meeting event.',
    jsonSchemaExamples: [null],
  }),
  lastUpdatedAt: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the calendar meeting event was last updated, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  properties: ExternalCalendarMeetingEventResponsePropertiesSchema,
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalCalenderMeetingEventResponse = Schema.Schema.Type<
  typeof ExternalCalenderMeetingEventResponseSchema
>

export const ExternalLegalConsentResponseSchema = Schema.Struct({
  communicationTypeId: Schema.String.annotate({
    description:
      'A string representing the unique identifier for the type of communication for which consent is being recorded.',
    jsonSchemaExamples: [null],
  }),
  consented: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the user has given consent for the communication type. It is true if consent is given, otherwise false.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalLegalConsentResponse = Schema.Schema.Type<
  typeof ExternalLegalConsentResponseSchema
>

export const ExternalLinkAvailabilityAndBusyTimesSchema = Schema.Struct({
  allUsersBusyTimes: Schema.Array(ExternalUserBusyTimesSchema).annotate({
    description:
      "An array of objects representing the busy times for all users associated with the meeting link. Each object includes the user's busy time ranges.",
    jsonSchemaExamples: [null],
  }),
  linkAvailability: Schema.optionalKey(ExternalLinkAvailabilitySchema),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalLinkAvailabilityAndBusyTimes = Schema.Schema.Type<
  typeof ExternalLinkAvailabilityAndBusyTimesSchema
>

export const ExternalMeetingBookingSchema = Schema.Struct({
  duration: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'An integer representing the duration of the meeting in minutes.',
      jsonSchemaExamples: [null],
    }),
  email: Schema.String.annotate({
    description: 'The email address of the person booking the meeting.',
    jsonSchemaExamples: [null],
  }),
  firstName: Schema.String.annotate({
    description: 'The first name of the person booking the meeting.',
    jsonSchemaExamples: [null],
  }),
  formFields: Schema.Array(ExternalBookingFormFieldSchema).annotate({
    description:
      'An array of form fields filled out by the participant, each containing a name and value.',
    jsonSchemaExamples: [null],
  }),
  lastName: Schema.String.annotate({
    description: 'The last name of the person booking the meeting.',
    jsonSchemaExamples: [null],
  }),
  legalConsentResponses: Schema.Array(ExternalLegalConsentResponseSchema).annotate({
    description:
      'An array of legal consent responses, each detailing the consent given by the participant.',
    jsonSchemaExamples: [null],
  }),
  likelyAvailableUserIds: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An array of strings representing the user IDs of those likely available for the meeting.',
    jsonSchemaExamples: [null],
  }),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the locale of the person booking the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
  slug: Schema.String.annotate({
    description: 'A string representing the unique identifier for the meeting link.',
    jsonSchemaExamples: [null],
  }),
  startTime: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start time of the meeting in ISO 8601 date-time format.',
    jsonSchemaExamples: [null],
  }),
  timezone: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A string representing the timezone of the person booking the meeting.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalMeetingBooking = Schema.Schema.Type<typeof ExternalMeetingBookingSchema>

export const ExternalValidatedFormFieldSchema = Schema.Struct({
  fieldType: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the form field, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  isCustom: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the form field is custom-defined.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: 'The display label for the form field, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'The name of the form field, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  translatedLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The translated label for the form field, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.String.annotate({
    description: 'The value assigned to the form field, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  valueLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: "A label for the field's value, represented as a string.",
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalValidatedFormField = Schema.Schema.Type<typeof ExternalValidatedFormFieldSchema>

export const ExternalMeetingBookingResponseSchema = Schema.Struct({
  bookingTimezone: Schema.String.annotate({
    description: 'The timezone in which the meeting was booked, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  calendarEventId: Schema.String.annotate({
    description: 'The unique identifier for the calendar event associated with this meeting.',
    jsonSchemaExamples: [null],
  }),
  contactId: Schema.String.annotate({
    description: 'The unique identifier for the contact associated with this meeting.',
    jsonSchemaExamples: [null],
  }),
  duration: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The duration of the meeting in minutes, represented as an integer.',
      jsonSchemaExamples: [null],
    }),
  end: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The end date and time of the meeting, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  formFields: Schema.Array(ExternalValidatedFormFieldSchema).annotate({
    description:
      'An array of validated form fields submitted during the booking process, each represented by an ExternalValidatedFormField object.',
    jsonSchemaExamples: [null],
  }),
  guestEmails: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description: 'An array of email addresses for the guests invited to the meeting.',
    jsonSchemaExamples: [null],
  }),
  isOffline: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the meeting is offline (true) or online (false).',
    jsonSchemaExamples: [null],
  }),
  legalConsentResponses: Schema.Array(ExternalLegalConsentResponseSchema).annotate({
    description:
      'An array of legal consent responses associated with the meeting, each represented by an ExternalLegalConsentResponse object.',
    jsonSchemaExamples: [null],
  }),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The locale setting for the meeting, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  location: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The location of the meeting, represented as a string.',
      jsonSchemaExamples: [null],
    }),
  ),
  start: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The start date and time of the meeting, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  subject: Schema.String.annotate({
    description: 'The subject or title of the meeting, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  webConferenceMeetingId: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The unique identifier for the web conference meeting, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
  webConferenceUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The URL for the web conference associated with the meeting, if applicable.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ExternalMeetingBookingResponse = Schema.Schema.Type<
  typeof ExternalMeetingBookingResponseSchema
>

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
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ organizerUserId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(ExternalCalendarMeetingEventCreateRequestSchema),
  response: Schema.toStandardSchemaV1(ExternalCalenderMeetingEventResponseSchema),
})

export const getScheduler202609MeetingsMeetingLinksHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      after: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      limit: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      organizerUserId: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
      type: Schema.optionalKey(
        Schema.Literals(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR']).annotate({
          jsonSchemaExamples: [null],
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CollectionResponseWithTotalExternalLinkMetadataSchema),
})

export const postScheduler202609MeetingsMeetingLinksBookHandler = defineHandler({
  json: Schema.toStandardSchemaV1(ExternalMeetingBookingSchema),
  response: Schema.toStandardSchemaV1(ExternalMeetingBookingResponseSchema),
})

export const getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ slug: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      timezone: Schema.String.annotate({ jsonSchemaExamples: [null] }),
      monthOffset: Schema.optionalKey(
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
          .check(Schema.isInt32())
          .annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExternalLinkAvailabilityAndBusyTimesSchema),
})

export const getScheduler202609MeetingsMeetingLinksBookSlugHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ slug: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ timezone: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(ExternalBookingInfoSchema),
})
