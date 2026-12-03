import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AssociationSpecSchema = z
  .object({
    associationCategory: z
      .enum(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK'])
      .meta({
        description:
          "A string indicating the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        examples: [null],
      }),
    associationTypeId: z
      .int32()
      .meta({
        description: 'An integer representing the unique identifier for the type of association.',
        examples: [null],
      }),
  })
  .meta({
    description:
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    examples: [null],
  })

export type AssociationSpec = z.infer<typeof AssociationSpecSchema>

export const NextPageSchema = z
  .object({
    after: z
      .string()
      .meta({
        description: 'A string representing the paging cursor token for the next set of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string containing the URL link to the next page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  })

export type NextPage = z.infer<typeof NextPageSchema>

export const PreviousPageSchema = z
  .object({
    before: z
      .string()
      .meta({
        description: 'A string token used to retrieve the previous page of results.',
        examples: [null],
      }),
    link: z
      .string()
      .meta({
        description: 'A string URL that provides a direct link to the previous page of results.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  })

export type PreviousPage = z.infer<typeof PreviousPageSchema>

export const PagingSchema = z
  .object({ next: NextPageSchema.exactOptional(), prev: PreviousPageSchema.exactOptional() })
  .meta({
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  })

export type Paging = z.infer<typeof PagingSchema>

export const ExternalLinkMetadataSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the meeting link was created, in ISO 8601 format.',
        examples: [null],
      }),
    defaultLink: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether this is the default meeting link.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the meeting link.', examples: [null] }),
    link: z.string().meta({ description: 'The full URL of the meeting link.', examples: [null] }),
    name: z
      .string()
      .meta({ description: 'The name of the meeting link.', examples: [null] })
      .exactOptional(),
    organizerUserId: z
      .string()
      .meta({
        description: 'The unique identifier of the user who organized the meeting.',
        examples: [null],
      }),
    paymentLinkId: z
      .string()
      .meta({
        description:
          'An integer representing the identifier for the payment link associated with the meeting.',
        examples: [null],
      })
      .exactOptional(),
    slug: z
      .string()
      .meta({
        description: 'A string representing the unique part of the URL for the meeting link.',
        examples: [null],
      }),
    type: z
      .enum(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR'])
      .meta({
        description:
          "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the meeting link was last updated, in ISO 8601 format.',
        examples: [null],
      })
      .exactOptional(),
    userIdsOfLinkMembers: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of user IDs representing the members associated with the meeting link.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalLinkMetadata = z.infer<typeof ExternalLinkMetadataSchema>

export const CollectionResponseWithTotalExternalLinkMetadataSchema = z
  .object({
    paging: PagingSchema.exactOptional(),
    results: z
      .array(ExternalLinkMetadataSchema)
      .meta({
        description:
          'An array of external link metadata objects. Each object contains details about an external meeting link.',
        examples: [null],
      }),
    total: z
      .int32()
      .meta({
        description:
          'The total number of external link metadata entries available. This is an integer value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CollectionResponseWithTotalExternalLinkMetadata = z.infer<
  typeof CollectionResponseWithTotalExternalLinkMetadataSchema
>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const PublicObjectIdSchema = z
  .object({
    id: z
      .string()
      .meta({
        description:
          'The unique identifier for the public object. It is a string that serves as a reference to the object within the API.',
        examples: [null],
      }),
  })
  .meta({ description: 'Contains the Id of a Public Object', examples: [null] })

export type PublicObjectId = z.infer<typeof PublicObjectIdSchema>

export const ExternalAssociationCreateRequestSchema = z
  .object({
    to: PublicObjectIdSchema,
    types: z
      .array(AssociationSpecSchema)
      .meta({
        description:
          'An array of association specifications, detailing the types of associations to be created. Each item in the array is an object that defines the association type.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalAssociationCreateRequest = z.infer<
  typeof ExternalAssociationCreateRequestSchema
>

export const ExternalBookingFormFieldSchema = z
  .object({
    name: z
      .string()
      .meta({
        description: 'The name of the form field, represented as a string.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'The value associated with the form field, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalBookingFormField = z.infer<typeof ExternalBookingFormFieldSchema>

export const ExternalTimeRangeSchema = z
  .object({
    end: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The end of the time range, represented as an integer in int64 format.',
        examples: [null],
      }),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The start of the time range, represented as an integer in int64 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalTimeRange = z.infer<typeof ExternalTimeRangeSchema>

export const ExternalUserProfileSchema = z
  .object({
    email: z
      .string()
      .meta({
        description: 'The email address of the user. This is a required string property.',
        examples: [null],
      }),
    firstName: z
      .string()
      .meta({ description: 'The first name of the user. It is a string.', examples: [null] })
      .exactOptional(),
    fullName: z
      .string()
      .meta({
        description: 'The full name of the user, combining first and last names. It is a string.',
        examples: [null],
      })
      .exactOptional(),
    lastName: z
      .string()
      .meta({ description: 'The last name of the user. It is a string.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ExternalUserProfile = z.infer<typeof ExternalUserProfileSchema>

export const ExternalMeetingsUserSchema = z
  .object({
    calendarProvider: z
      .enum(['EXCHANGE', 'GOOGLE', 'OFFICE365', 'UNKNOWN'])
      .meta({
        description:
          "The calendar service provider used by the user. Valid values include 'GOOGLE', 'OFFICE365', 'EXCHANGE', and 'UNKNOWN'.",
        examples: [null],
      }),
    id: z
      .string()
      .meta({ description: 'The unique identifier for the meetings user.', examples: [null] }),
    isSalesStarter: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the user is a sales starter.',
        examples: [null],
      }),
    userId: z
      .string()
      .meta({
        description: 'The unique identifier for the user associated with the meetings service.',
        examples: [null],
      }),
    userProfile: ExternalUserProfileSchema,
  })
  .meta({ examples: [null] })

export type ExternalMeetingsUser = z.infer<typeof ExternalMeetingsUserSchema>

export const ExternalUserBusyTimesSchema = z
  .object({
    busyTimes: z
      .array(ExternalTimeRangeSchema)
      .meta({
        description:
          'An array of time ranges during which the user is busy. Each time range is represented by an object with start and end times.',
        examples: [null],
      }),
    isOffline: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the user is currently offline.',
        examples: [null],
      }),
    meetingsUser: ExternalMeetingsUserSchema,
  })
  .meta({ examples: [null] })

export type ExternalUserBusyTimes = z.infer<typeof ExternalUserBusyTimesSchema>

export const ExternalBrandingMetadataSchema = z
  .object({
    accent2Color: z
      .string()
      .meta({
        description: 'The second accent color used for branding, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    accentColor: z
      .string()
      .meta({
        description: 'The accent color used for branding, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    companyAddressLine1: z
      .string()
      .meta({ description: "The first line of the company's address.", examples: [null] })
      .exactOptional(),
    companyAddressLine2: z
      .string()
      .meta({
        description: "The second line of the company's address, if applicable.",
        examples: [null],
      })
      .exactOptional(),
    companyAvatar: z
      .string()
      .meta({ description: "The URL of the company's avatar image.", examples: [null] })
      .exactOptional(),
    companyCity: z
      .string()
      .meta({ description: 'The city where the company is located.', examples: [null] })
      .exactOptional(),
    companyCountry: z
      .string()
      .meta({ description: 'The country where the company is located.', examples: [null] })
      .exactOptional(),
    companyDomain: z
      .string()
      .meta({ description: 'The domain of the company, typically used in URLs.', examples: [null] })
      .exactOptional(),
    companyName: z
      .string()
      .meta({ description: 'The name of the company.', examples: [null] })
      .exactOptional(),
    companyState: z
      .string()
      .meta({ description: 'The state or region where the company is located.', examples: [null] })
      .exactOptional(),
    companyZip: z
      .string()
      .meta({ description: "The postal or ZIP code of the company's location.", examples: [null] })
      .exactOptional(),
    logoAltText: z
      .string()
      .meta({
        description: 'The alternative text for the company logo, used for accessibility.',
        examples: [null],
      }),
    logoHeight: z
      .int32()
      .meta({ description: 'The height of the company logo in pixels.', examples: [null] })
      .exactOptional(),
    logoUrl: z
      .string()
      .meta({ description: 'The URL of the company logo image.', examples: [null] })
      .exactOptional(),
    logoWidth: z
      .int32()
      .meta({ description: 'The width of the company logo in pixels.', examples: [null] })
      .exactOptional(),
    primaryColor: z
      .string()
      .meta({
        description: 'The primary color used for branding, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    secondaryColor: z
      .string()
      .meta({
        description: 'The secondary color used for branding, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    showMarketingAd: z
      .boolean()
      .meta({
        description:
          'Indicates whether a marketing advertisement should be displayed. This is a boolean value.',
        examples: [null],
      }),
    showSalesAd: z
      .boolean()
      .meta({
        description:
          'Indicates whether a sales advertisement should be displayed. This is a boolean value.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalBrandingMetadata = z.infer<typeof ExternalBrandingMetadataSchema>

export const ExternalClosedRangeSchema = z
  .object({
    end: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The ending point of the range, represented as an integer in int64 format.',
        examples: [null],
      }),
    start: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The starting point of the range, represented as an integer in int64 format.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalClosedRange = z.infer<typeof ExternalClosedRangeSchema>

export const ExternalLinkDisplayInfoSchema = z
  .object({
    avatar: z
      .string()
      .meta({
        description: 'A string representing the URL of the avatar image to be displayed.',
        examples: [null],
      })
      .exactOptional(),
    companyAvatar: z
      .string()
      .meta({
        description: 'A string representing the URL of the company avatar image to be displayed.',
        examples: [null],
      })
      .exactOptional(),
    headline: z
      .string()
      .meta({
        description:
          'A string representing the headline text to be displayed with the meeting link.',
        examples: [null],
      })
      .exactOptional(),
    publicDisplayAvatarOption: z
      .enum(['COMPANY_LOGO', 'CUSTOM_AVATAR', 'PROFILE_IMAGE'])
      .meta({
        description:
          "A string indicating the avatar display option, with valid values including 'PROFILE_IMAGE', 'COMPANY_LOGO', and 'CUSTOM_AVATAR'.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ExternalLinkDisplayInfo = z.infer<typeof ExternalLinkDisplayInfoSchema>

export const ExternalOptionSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A string providing a detailed description of the option.',
        examples: [null],
      }),
    displayOrder: z
      .int32()
      .meta({
        description:
          'An integer indicating the order in which the option should be displayed relative to other options.',
        examples: [null],
      }),
    doubleData: z
      .number()
      .meta({
        description: 'A number that may hold additional data associated with the option.',
        examples: [null],
      }),
    hidden: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the option is hidden from display.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description: 'A string representing the display name of the option.',
        examples: [null],
      }),
    readOnly: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the option is read-only and cannot be modified.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'A string representing the internal value associated with the option.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalOption = z.infer<typeof ExternalOptionSchema>

export const ExternalLinkFormFieldSchema = z
  .object({
    fieldType: z
      .string()
      .meta({
        description:
          'The type of the form field, represented as a string, indicating the kind of input expected.',
        examples: [null],
      }),
    isCustom: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the form field is a custom field defined by the user.',
        examples: [null],
      }),
    isRequired: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the form field is mandatory for the user to fill out.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description:
          'The display label for the form field, shown to users, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The unique name identifier for the form field, represented as a string.',
        examples: [null],
      }),
    options: z
      .array(ExternalOptionSchema)
      .meta({
        description:
          'An array of options available for the form field, applicable if the field type supports multiple choices.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description: 'The specific data type of the form field, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalLinkFormField = z.infer<typeof ExternalLinkFormFieldSchema>

export const ExternalGuestSettingsSchema = z
  .object({
    canAddGuests: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether guests can be added to the meeting.',
        examples: [null],
      }),
    maxGuestCount: z
      .int32()
      .meta({
        description:
          'An integer specifying the maximum number of guests that can be added to the meeting.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalGuestSettings = z.infer<typeof ExternalGuestSettingsSchema>

export const ExternalCommunicationConsentCheckboxSchema = z
  .object({
    communicationTypeId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier for the type of communication this checkbox pertains to.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description:
          'A string that contains the text label displayed next to the checkbox, describing the communication type or purpose.',
        examples: [null],
      }),
    required: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether this checkbox must be checked by the user to proceed, signifying mandatory consent.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalCommunicationConsentCheckbox = z.infer<
  typeof ExternalCommunicationConsentCheckboxSchema
>

export const ExternalLegalConsentOptionsSchema = z
  .object({
    communicationConsentCheckboxes: z
      .array(ExternalCommunicationConsentCheckboxSchema)
      .meta({
        description:
          'An array of communication consent checkboxes, each defined by an ExternalCommunicationConsentCheckbox object.',
        examples: [null],
      }),
    communicationConsentText: z
      .string()
      .meta({
        description: 'A string containing the text for communication consent.',
        examples: [null],
      }),
    isLegitimateInterest: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether legitimate interest is applicable.',
        examples: [null],
      }),
    legitimateInterestLegalBasis: z
      .enum([
        'CONSENT_WITH_NOTICE',
        'LEGITIMATE_INTEREST_CLIENT',
        'LEGITIMATE_INTEREST_OTHER',
        'LEGITIMATE_INTEREST_PQL',
        'NON_GDPR',
        'PERFORMANCE_OF_CONTRACT',
        'PROCESS_AND_STORE',
      ])
      .meta({
        description:
          "A string indicating the legal basis for legitimate interest. Valid values include 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
        examples: [null],
      })
      .exactOptional(),
    legitimateInterestSubscriptionTypes: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of integers representing the subscription types that fall under legitimate interest.',
        examples: [null],
      }),
    privacyPolicyText: z
      .string()
      .meta({
        description: 'A string containing the text for the privacy policy.',
        examples: [null],
      }),
    processingConsentCheckboxLabel: z
      .string()
      .meta({
        description: 'A string representing the label for the processing consent checkbox.',
        examples: [null],
      }),
    processingConsentFooterText: z
      .string()
      .meta({
        description: 'A string containing the footer text for processing consent.',
        examples: [null],
      }),
    processingConsentText: z
      .string()
      .meta({
        description: 'A string containing the text for processing consent.',
        examples: [null],
      }),
    processingConsentType: z
      .enum(['IMPLICIT', 'REQUIRED_CHECKBOX'])
      .meta({
        description:
          "A string indicating the type of processing consent. Valid values are 'IMPLICIT' and 'REQUIRED_CHECKBOX'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalLegalConsentOptions = z.infer<typeof ExternalLegalConsentOptionsSchema>

export const ExternalMeetingsWelcomeScreenInfoSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'A descriptive text shown on the welcome screen. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
    logoUrl: z
      .string()
      .meta({
        description:
          'The URL of the logo image displayed on the welcome screen. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
    showWelcomeScreen: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the welcome screen should be displayed to users.',
        examples: [null],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The title displayed on the welcome screen. It is a string value.',
        examples: [null],
      })
      .exactOptional(),
    useCompanyLogo: z
      .boolean()
      .meta({
        description:
          "A boolean indicating whether the company's logo should be used on the welcome screen.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ExternalMeetingsWelcomeScreenInfo = z.infer<
  typeof ExternalMeetingsWelcomeScreenInfoSchema
>

export const ExternalMeetingsLinkSettingsSchema = z
  .object({
    availability: z
      .record(z.string(), ExternalClosedRangeSchema)
      .meta({
        description:
          'An object representing the availability settings for the meeting link, with additional properties for closed ranges.',
        examples: [null],
      }),
    customAvailabilityEndDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the custom availability end date as a Unix timestamp in milliseconds.',
        examples: [null],
      })
      .exactOptional(),
    customAvailabilityStartDate: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'An integer representing the custom availability start date as a Unix timestamp in milliseconds.',
        examples: [null],
      })
      .exactOptional(),
    displayInfo: ExternalLinkDisplayInfoSchema.exactOptional(),
    durations: z
      .array(
        z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ examples: [null] }),
      )
      .meta({
        description:
          'An array of integers representing the possible durations for meetings in milliseconds.',
        examples: [null],
      }),
    formFields: z
      .array(ExternalLinkFormFieldSchema)
      .meta({
        description: 'An array of form fields that are included in the meeting link form.',
        examples: [null],
      }),
    guestSettings: ExternalGuestSettingsSchema.exactOptional(),
    language: z
      .string()
      .meta({
        description: 'A string representing the language setting for the meeting link.',
        examples: [null],
      })
      .exactOptional(),
    legalConsentEnabled: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether legal consent is required for the meeting link.',
        examples: [null],
      }),
    legalConsentOptions: ExternalLegalConsentOptionsSchema.exactOptional(),
    locale: z
      .string()
      .meta({
        description: 'A string representing the locale setting for the meeting link.',
        examples: [null],
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description: 'A string representing the location information for the meeting.',
        examples: [null],
      })
      .exactOptional(),
    meetingBufferTime: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the buffer time between meetings in milliseconds.',
        examples: [null],
      }),
    ownerPrioritized: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the meeting owner is prioritized in scheduling.',
        examples: [null],
      }),
    redirectUrl: z
      .string()
      .meta({
        description:
          'A string representing the URL to which users are redirected after booking a meeting.',
        examples: [null],
      })
      .exactOptional(),
    startTimeIncrementMinutes: z
      .enum([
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
      ])
      .meta({
        description:
          "A string indicating the increment for start times, with valid values including 'MEETING_DURATION', 'FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FORTY_FIVE', 'SIXTY', 'NINETY', and 'ONE_HUNDRED_TWENTY'.",
        examples: [null],
      }),
    weeksToAdvertise: z
      .int32()
      .meta({
        description: 'An integer representing the number of weeks to advertise the meeting link.',
        examples: [null],
      }),
    welcomeScreenInfo: ExternalMeetingsWelcomeScreenInfoSchema.exactOptional(),
  })
  .meta({ examples: [null] })

export type ExternalMeetingsLinkSettings = z.infer<typeof ExternalMeetingsLinkSettingsSchema>

export const ExternalMeetingAvailabilitySchema = z
  .object({
    endMillisUtc: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The end time of the meeting availability, represented as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
    startMillisUtc: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The start time of the meeting availability, represented as a Unix timestamp in milliseconds.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalMeetingAvailability = z.infer<typeof ExternalMeetingAvailabilitySchema>

export const ExternalLinkAvailabilityForDurationSchema = z
  .object({
    availabilities: z
      .array(ExternalMeetingAvailabilitySchema)
      .meta({
        description:
          "An array of available time slots for the specified meeting duration. Each item in the array is an object representing a time slot's start and end times.",
        examples: [null],
      }),
    meetingDurationMillis: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The duration of the meeting in milliseconds. This is an integer value representing the length of the meeting.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalLinkAvailabilityForDuration = z.infer<
  typeof ExternalLinkAvailabilityForDurationSchema
>

export const ExternalLinkAvailabilitySchema = z
  .object({
    hasMore: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether there are more available meeting times beyond those currently provided.',
        examples: [null],
      }),
    linkAvailabilityByDuration: z
      .record(z.string(), ExternalLinkAvailabilityForDurationSchema)
      .meta({
        description:
          'An object where each key is a duration and the value is an availability object for that duration. This provides detailed availability information for each specified meeting duration.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalLinkAvailability = z.infer<typeof ExternalLinkAvailabilitySchema>

export const ExternalBookingInfoSchema = z
  .object({
    allUsersBusyTimes: z
      .array(ExternalUserBusyTimesSchema)
      .meta({
        description:
          'An array of objects representing the busy times for all users associated with the meeting link.',
        examples: [null],
      }),
    brandingMetadata: ExternalBrandingMetadataSchema.exactOptional(),
    customParams: ExternalMeetingsLinkSettingsSchema,
    isOffline: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the meeting link is offline.',
        examples: [null],
      }),
    linkAvailability: ExternalLinkAvailabilitySchema.exactOptional(),
    linkId: z
      .string()
      .meta({ description: 'The unique identifier for the meeting link.', examples: [null] }),
    linkType: z
      .enum(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR'])
      .meta({
        description:
          "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalBookingInfo = z.infer<typeof ExternalBookingInfoSchema>

export const ExternalCalendarMeetingEventCreatePropertiesSchema = z
  .object({
    hs_activity_type: z
      .string()
      .meta({
        description: 'The type of activity for the meeting. This is a string value.',
        examples: [null],
      })
      .exactOptional(),
    hs_attachment_ids: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of attachments associated with the meeting.',
        examples: [null],
      })
      .exactOptional(),
    hs_attendee_owner_ids: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the IDs of the owners of the attendees for the meeting.',
        examples: [null],
      })
      .exactOptional(),
    hs_internal_meeting_notes: z
      .string()
      .meta({
        description: 'Internal notes for the meeting. This is a string value.',
        examples: [null],
      })
      .exactOptional(),
    hs_meeting_body: z
      .string()
      .meta({
        description: 'The body content or description of the meeting. This is a string value.',
        examples: [null],
      })
      .exactOptional(),
    hs_meeting_end_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end time of the meeting, in ISO 8601 format.', examples: [null] }),
    hs_meeting_location: z
      .string()
      .meta({
        description: 'The location of the meeting. This is a string value.',
        examples: [null],
      })
      .exactOptional(),
    hs_meeting_location_type: z
      .enum(['ADDRESS', 'CUSTOM', 'PHONE'])
      .meta({
        description:
          "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
        examples: [null],
      })
      .exactOptional(),
    hs_meeting_outcome: z
      .string()
      .meta({ description: 'A string representing the outcome of the meeting.', examples: [null] }),
    hs_meeting_start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start time of the meeting, in ISO 8601 format.',
        examples: [null],
      }),
    hs_meeting_title: z
      .string()
      .meta({ description: 'The title of the meeting. This is a string value.', examples: [null] }),
    hs_timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A timestamp indicating when the meeting event was created, in ISO 8601 format.',
        examples: [null],
      }),
    hubspot_owner_id: z
      .string()
      .meta({
        description: 'The unique identifier of the HubSpot owner associated with the meeting.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalCalendarMeetingEventCreateProperties = z.infer<
  typeof ExternalCalendarMeetingEventCreatePropertiesSchema
>

export const ExternalReminderSchema = z
  .object({
    numberOfTimeUnits: z
      .int32()
      .meta({
        description:
          'The number of time units before the meeting when the reminder should be sent. This is an integer value.',
        examples: [null],
      }),
    timeUnit: z
      .enum(['DAYS', 'HOURS', 'MINUTES', 'WEEKS'])
      .meta({
        description:
          "The unit of time for the reminder. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalReminder = z.infer<typeof ExternalReminderSchema>

export const ExternalEmailReminderScheduleSchema = z
  .object({
    reminders: z
      .array(ExternalReminderSchema)
      .meta({
        description:
          'An array of ExternalReminder objects that specify the timing and frequency of the email reminders.',
        examples: [null],
      }),
    shouldIncludeInviteDescription: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the invite description should be included in the email reminder.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalEmailReminderSchedule = z.infer<typeof ExternalEmailReminderScheduleSchema>

export const ExternalCalendarMeetingEventCreateRequestSchema = z
  .object({
    associations: z
      .array(ExternalAssociationCreateRequestSchema)
      .meta({
        description:
          'An array of associations related to the meeting event, each represented by an ExternalAssociationCreateRequest object.',
        examples: [null],
      }),
    emailReminderSchedule: ExternalEmailReminderScheduleSchema,
    properties: ExternalCalendarMeetingEventCreatePropertiesSchema,
    timezone: z
      .string()
      .meta({
        description: 'A string representing the timezone in which the meeting event is scheduled.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalCalendarMeetingEventCreateRequest = z.infer<
  typeof ExternalCalendarMeetingEventCreateRequestSchema
>

export const ExternalCalendarMeetingEventResponsePropertiesSchema = z
  .object({
    hs_activity_type: z
      .string()
      .meta({ description: 'The type of activity associated with the meeting.', examples: [null] })
      .exactOptional(),
    hs_attachment_ids: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of unique identifiers for attachments associated with the meeting.',
        examples: [null],
      })
      .exactOptional(),
    hs_attendee_owner_ids: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of unique identifiers for the owners of the attendees.',
        examples: [null],
      })
      .exactOptional(),
    hs_engagement_source: z
      .enum([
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
      ])
      .meta({
        description:
          "The source of the engagement. Valid values include a wide range of sources such as 'UNKNOWN', 'IMPORT', 'API', 'FORM', and many others.",
        examples: [null],
      }),
    hs_engagement_source_id: z
      .string()
      .meta({
        description: 'The unique identifier for the source of the engagement.',
        examples: [null],
      }),
    hs_include_description_in_reminder: z
      .string()
      .meta({
        description: 'Indicates whether the meeting description should be included in reminders.',
        examples: [null],
      })
      .exactOptional(),
    hs_internal_meeting_notes: z
      .string()
      .meta({ description: 'Internal notes related to the meeting.', examples: [null] })
      .exactOptional(),
    hs_meeting_body: z
      .string()
      .meta({ description: 'The body or description of the meeting.', examples: [null] })
      .exactOptional(),
    hs_meeting_end_time: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The end time of the meeting, in ISO 8601 format.', examples: [null] }),
    hs_meeting_external_url: z
      .string()
      .meta({ description: 'The external URL associated with the meeting.', examples: [null] })
      .exactOptional(),
    hs_meeting_location: z
      .string()
      .meta({ description: 'The location where the meeting is held.', examples: [null] })
      .exactOptional(),
    hs_meeting_location_type: z
      .enum(['ADDRESS', 'CUSTOM', 'PHONE'])
      .meta({
        description:
          "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
        examples: [null],
      })
      .exactOptional(),
    hs_meeting_outcome: z
      .string()
      .meta({ description: 'The outcome of the meeting.', examples: [null] }),
    hs_meeting_start_time: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start time of the meeting, in ISO 8601 format.',
        examples: [null],
      }),
    hs_meeting_title: z
      .string()
      .meta({ description: 'The title of the meeting.', examples: [null] }),
    hs_timestamp: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'A timestamp indicating when the meeting event was recorded, in ISO 8601 format.',
        examples: [null],
      }),
    hs_unique_id: z
      .string()
      .meta({ description: 'A unique identifier for the meeting event.', examples: [null] })
      .exactOptional(),
    hubspot_owner_id: z
      .string()
      .meta({
        description: 'The unique identifier of the HubSpot owner associated with the meeting.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ExternalCalendarMeetingEventResponseProperties = z.infer<
  typeof ExternalCalendarMeetingEventResponsePropertiesSchema
>

export const ExternalCalenderMeetingEventResponseSchema = z
  .object({
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the calendar meeting event was created, in ISO 8601 format.',
        examples: [null],
      }),
    id: z
      .string()
      .meta({
        description: 'The unique identifier for the calendar meeting event.',
        examples: [null],
      }),
    lastUpdatedAt: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the calendar meeting event was last updated, in ISO 8601 format.',
        examples: [null],
      }),
    properties: ExternalCalendarMeetingEventResponsePropertiesSchema,
  })
  .meta({ examples: [null] })

export type ExternalCalenderMeetingEventResponse = z.infer<
  typeof ExternalCalenderMeetingEventResponseSchema
>

export const ExternalLegalConsentResponseSchema = z
  .object({
    communicationTypeId: z
      .string()
      .meta({
        description:
          'A string representing the unique identifier for the type of communication for which consent is being recorded.',
        examples: [null],
      }),
    consented: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the user has given consent for the communication type. It is true if consent is given, otherwise false.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ExternalLegalConsentResponse = z.infer<typeof ExternalLegalConsentResponseSchema>

export const ExternalLinkAvailabilityAndBusyTimesSchema = z
  .object({
    allUsersBusyTimes: z
      .array(ExternalUserBusyTimesSchema)
      .meta({
        description:
          "An array of objects representing the busy times for all users associated with the meeting link. Each object includes the user's busy time ranges.",
        examples: [null],
      }),
    linkAvailability: ExternalLinkAvailabilitySchema.exactOptional(),
  })
  .meta({ examples: [null] })

export type ExternalLinkAvailabilityAndBusyTimes = z.infer<
  typeof ExternalLinkAvailabilityAndBusyTimesSchema
>

export const ExternalMeetingBookingSchema = z
  .object({
    duration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'An integer representing the duration of the meeting in minutes.',
        examples: [null],
      }),
    email: z
      .string()
      .meta({
        description: 'The email address of the person booking the meeting.',
        examples: [null],
      }),
    firstName: z
      .string()
      .meta({ description: 'The first name of the person booking the meeting.', examples: [null] }),
    formFields: z
      .array(ExternalBookingFormFieldSchema)
      .meta({
        description:
          'An array of form fields filled out by the participant, each containing a name and value.',
        examples: [null],
      }),
    lastName: z
      .string()
      .meta({ description: 'The last name of the person booking the meeting.', examples: [null] }),
    legalConsentResponses: z
      .array(ExternalLegalConsentResponseSchema)
      .meta({
        description:
          'An array of legal consent responses, each detailing the consent given by the participant.',
        examples: [null],
      }),
    likelyAvailableUserIds: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An array of strings representing the user IDs of those likely available for the meeting.',
        examples: [null],
      }),
    locale: z
      .string()
      .meta({
        description: 'A string representing the locale of the person booking the meeting.',
        examples: [null],
      })
      .exactOptional(),
    slug: z
      .string()
      .meta({
        description: 'A string representing the unique identifier for the meeting link.',
        examples: [null],
      }),
    startTime: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start time of the meeting in ISO 8601 date-time format.',
        examples: [null],
      }),
    timezone: z
      .string()
      .meta({
        description: 'A string representing the timezone of the person booking the meeting.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ExternalMeetingBooking = z.infer<typeof ExternalMeetingBookingSchema>

export const ExternalValidatedFormFieldSchema = z
  .object({
    fieldType: z
      .string()
      .meta({
        description: 'The type of the form field, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    isCustom: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the form field is custom-defined.',
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description: 'The display label for the form field, represented as a string.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'The name of the form field, represented as a string.',
        examples: [null],
      }),
    translatedLabel: z
      .string()
      .meta({
        description: 'The translated label for the form field, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    value: z
      .string()
      .meta({
        description: 'The value assigned to the form field, represented as a string.',
        examples: [null],
      }),
    valueLabel: z
      .string()
      .meta({
        description: "A label for the field's value, represented as a string.",
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ExternalValidatedFormField = z.infer<typeof ExternalValidatedFormFieldSchema>

export const ExternalMeetingBookingResponseSchema = z
  .object({
    bookingTimezone: z
      .string()
      .meta({
        description: 'The timezone in which the meeting was booked, represented as a string.',
        examples: [null],
      }),
    calendarEventId: z
      .string()
      .meta({
        description: 'The unique identifier for the calendar event associated with this meeting.',
        examples: [null],
      }),
    contactId: z
      .string()
      .meta({
        description: 'The unique identifier for the contact associated with this meeting.',
        examples: [null],
      }),
    duration: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The duration of the meeting in minutes, represented as an integer.',
        examples: [null],
      }),
    end: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The end date and time of the meeting, in ISO 8601 format.',
        examples: [null],
      }),
    formFields: z
      .array(ExternalValidatedFormFieldSchema)
      .meta({
        description:
          'An array of validated form fields submitted during the booking process, each represented by an ExternalValidatedFormField object.',
        examples: [null],
      }),
    guestEmails: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'An array of email addresses for the guests invited to the meeting.',
        examples: [null],
      }),
    isOffline: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the meeting is offline (true) or online (false).',
        examples: [null],
      }),
    legalConsentResponses: z
      .array(ExternalLegalConsentResponseSchema)
      .meta({
        description:
          'An array of legal consent responses associated with the meeting, each represented by an ExternalLegalConsentResponse object.',
        examples: [null],
      }),
    locale: z
      .string()
      .meta({
        description: 'The locale setting for the meeting, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    location: z
      .string()
      .meta({
        description: 'The location of the meeting, represented as a string.',
        examples: [null],
      })
      .exactOptional(),
    start: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The start date and time of the meeting, in ISO 8601 format.',
        examples: [null],
      }),
    subject: z
      .string()
      .meta({
        description: 'The subject or title of the meeting, represented as a string.',
        examples: [null],
      }),
    webConferenceMeetingId: z
      .string()
      .meta({
        description: 'The unique identifier for the web conference meeting, if applicable.',
        examples: [null],
      })
      .exactOptional(),
    webConferenceUrl: z
      .string()
      .meta({
        description: 'The URL for the web conference associated with the meeting, if applicable.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ExternalMeetingBookingResponse = z.infer<typeof ExternalMeetingBookingResponseSchema>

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
  query: z.object({ organizerUserId: z.string().meta({ examples: [null] }) }),
  json: ExternalCalendarMeetingEventCreateRequestSchema,
  response: ExternalCalenderMeetingEventResponseSchema,
})

export const getScheduler202609MeetingsMeetingLinksHandler = defineHandler({
  query: z.object({
    after: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    organizerUserId: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    type: z
      .enum(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR'])
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: CollectionResponseWithTotalExternalLinkMetadataSchema,
})

export const postScheduler202609MeetingsMeetingLinksBookHandler = defineHandler({
  json: ExternalMeetingBookingSchema,
  response: ExternalMeetingBookingResponseSchema,
})

export const getScheduler202609MeetingsMeetingLinksBookAvailabilityPageSlugHandler = defineHandler({
  param: z.object({ slug: z.string().meta({ examples: [null] }) }),
  query: z.object({
    timezone: z.string().meta({ examples: [null] }),
    monthOffset: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] })
      .exactOptional(),
  }),
  response: ExternalLinkAvailabilityAndBusyTimesSchema,
})

export const getScheduler202609MeetingsMeetingLinksBookSlugHandler = defineHandler({
  param: z.object({ slug: z.string().meta({ examples: [null] }) }),
  query: z.object({ timezone: z.string().meta({ examples: [null] }) }),
  response: ExternalBookingInfoSchema,
})
