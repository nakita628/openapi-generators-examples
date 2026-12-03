import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const AssociationSpecSchema = v.pipe(
  v.pipe(
    v.object({
      associationCategory: v.pipe(
        v.picklist(['HUBSPOT_DEFINED', 'INTEGRATOR_DEFINED', 'USER_DEFINED', 'WORK']),
        v.description(
          "A string indicating the category of the association. Valid values include 'HUBSPOT_DEFINED', 'USER_DEFINED', 'INTEGRATOR_DEFINED', and 'WORK'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      associationTypeId: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the unique identifier for the type of association.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description(
      'Defines the type, direction, and details of the relationship between two CRM objects.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'AssociationSpec' }),
)

export type AssociationSpec = v.InferOutput<typeof AssociationSpecSchema>

export const NextPageSchema = v.pipe(
  v.pipe(
    v.object({
      after: v.pipe(
        v.string(),
        v.description('A string representing the paging cursor token for the next set of results.'),
        v.metadata({ examples: [null] }),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description('A string containing the URL link to the next page of results.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'NextPage' }),
)

export type NextPage = v.InferOutput<typeof NextPageSchema>

export const PreviousPageSchema = v.pipe(
  v.pipe(
    v.object({
      before: v.pipe(
        v.string(),
        v.description('A string token used to retrieve the previous page of results.'),
        v.metadata({ examples: [null] }),
      ),
      link: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string URL that provides a direct link to the previous page of results.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PreviousPage' }),
)

export type PreviousPage = v.InferOutput<typeof PreviousPageSchema>

export const PagingSchema = v.pipe(
  v.pipe(
    v.partial(v.object({ next: NextPageSchema, prev: PreviousPageSchema })),
    v.description(
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'Paging' }),
)

export type Paging = v.InferOutput<typeof PagingSchema>

export const ExternalLinkMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the meeting link was created, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      defaultLink: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether this is the default meeting link.'),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the meeting link.'),
        v.metadata({ examples: [null] }),
      ),
      link: v.pipe(
        v.string(),
        v.description('The full URL of the meeting link.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the meeting link.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      organizerUserId: v.pipe(
        v.string(),
        v.description('The unique identifier of the user who organized the meeting.'),
        v.metadata({ examples: [null] }),
      ),
      paymentLinkId: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'An integer representing the identifier for the payment link associated with the meeting.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      slug: v.pipe(
        v.string(),
        v.description('A string representing the unique part of the URL for the meeting link.'),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.picklist(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR']),
        v.description(
          "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      updatedAt: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'The date and time when the meeting link was last updated, in ISO 8601 format.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      userIdsOfLinkMembers: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of user IDs representing the members associated with the meeting link.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalLinkMetadata' }),
)

export type ExternalLinkMetadata = v.InferOutput<typeof ExternalLinkMetadataSchema>

export const CollectionResponseWithTotalExternalLinkMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      paging: v.optional(PagingSchema),
      results: v.pipe(
        v.array(ExternalLinkMetadataSchema),
        v.description(
          'An array of external link metadata objects. Each object contains details about an external meeting link.',
        ),
        v.metadata({ examples: [null] }),
      ),
      total: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The total number of external link metadata entries available. This is an integer value.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'CollectionResponseWithTotalExternalLinkMetadata' }),
)

export type CollectionResponseWithTotalExternalLinkMetadata = v.InferOutput<
  typeof CollectionResponseWithTotalExternalLinkMetadataSchema
>

export const ErrorDetailSchema = v.pipe(
  v.pipe(
    v.object({
      code: v.optional(
        v.pipe(
          v.string(),
          v.description('The status code associated with the error detail'),
          v.metadata({ examples: [null] }),
        ),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description('Context about the error condition'),
          v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
        ),
      ),
      in: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the field or parameter in which the error was found.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: [null] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ErrorDetail' }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.pipe(
    v.object({
      category: v.pipe(
        v.string(),
        v.description('The error category'),
        v.metadata({ examples: [null] }),
      ),
      context: v.optional(
        v.pipe(
          v.record(
            v.string(),
            v.pipe(
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
              v.metadata({ examples: [null] }),
            ),
          ),
          v.description('Context about the error condition'),
          v.metadata({
            examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
          }),
        ),
      ),
      correlationId: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.description(
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        ),
        v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
      ),
      errors: v.optional(
        v.pipe(
          v.array(ErrorDetailSchema),
          v.description('further information about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
      links: v.optional(
        v.pipe(
          v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      message: v.pipe(
        v.string(),
        v.description(
          'A human readable message describing the error along with remediation steps where appropriate',
        ),
        v.metadata({ examples: ['An error occurred'] }),
      ),
      subCategory: v.optional(
        v.pipe(
          v.string(),
          v.description('A specific category that contains more specific detail about the error'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.description(
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    ),
    v.metadata({
      examples: [
        {
          message: 'Invalid input (details will vary based on the error)',
          correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
          category: 'VALIDATION_ERROR',
          links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
        },
      ],
    }),
  ),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const PublicObjectIdSchema = v.pipe(
  v.pipe(
    v.object({
      id: v.pipe(
        v.string(),
        v.description(
          'The unique identifier for the public object. It is a string that serves as a reference to the object within the API.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.description('Contains the Id of a Public Object'),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'PublicObjectId' }),
)

export type PublicObjectId = v.InferOutput<typeof PublicObjectIdSchema>

export const ExternalAssociationCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      to: PublicObjectIdSchema,
      types: v.pipe(
        v.array(AssociationSpecSchema),
        v.description(
          'An array of association specifications, detailing the types of associations to be created. Each item in the array is an object that defines the association type.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalAssociationCreateRequest' }),
)

export type ExternalAssociationCreateRequest = v.InferOutput<
  typeof ExternalAssociationCreateRequestSchema
>

export const ExternalBookingFormFieldSchema = v.pipe(
  v.pipe(
    v.object({
      name: v.pipe(
        v.string(),
        v.description('The name of the form field, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value associated with the form field, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalBookingFormField' }),
)

export type ExternalBookingFormField = v.InferOutput<typeof ExternalBookingFormFieldSchema>

export const ExternalTimeRangeSchema = v.pipe(
  v.pipe(
    v.object({
      end: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The end of the time range, represented as an integer in int64 format.'),
        v.metadata({ examples: [null] }),
      ),
      start: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The start of the time range, represented as an integer in int64 format.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalTimeRange' }),
)

export type ExternalTimeRange = v.InferOutput<typeof ExternalTimeRangeSchema>

export const ExternalUserProfileSchema = v.pipe(
  v.pipe(
    v.object({
      email: v.pipe(
        v.string(),
        v.description('The email address of the user. This is a required string property.'),
        v.metadata({ examples: [null] }),
      ),
      firstName: v.optional(
        v.pipe(
          v.string(),
          v.description('The first name of the user. It is a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      fullName: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The full name of the user, combining first and last names. It is a string.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      lastName: v.optional(
        v.pipe(
          v.string(),
          v.description('The last name of the user. It is a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalUserProfile' }),
)

export type ExternalUserProfile = v.InferOutput<typeof ExternalUserProfileSchema>

export const ExternalMeetingsUserSchema = v.pipe(
  v.pipe(
    v.object({
      calendarProvider: v.pipe(
        v.picklist(['EXCHANGE', 'GOOGLE', 'OFFICE365', 'UNKNOWN']),
        v.description(
          "The calendar service provider used by the user. Valid values include 'GOOGLE', 'OFFICE365', 'EXCHANGE', and 'UNKNOWN'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the meetings user.'),
        v.metadata({ examples: [null] }),
      ),
      isSalesStarter: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the user is a sales starter.'),
        v.metadata({ examples: [null] }),
      ),
      userId: v.pipe(
        v.string(),
        v.description('The unique identifier for the user associated with the meetings service.'),
        v.metadata({ examples: [null] }),
      ),
      userProfile: ExternalUserProfileSchema,
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalMeetingsUser' }),
)

export type ExternalMeetingsUser = v.InferOutput<typeof ExternalMeetingsUserSchema>

export const ExternalUserBusyTimesSchema = v.pipe(
  v.pipe(
    v.object({
      busyTimes: v.pipe(
        v.array(ExternalTimeRangeSchema),
        v.description(
          'An array of time ranges during which the user is busy. Each time range is represented by an object with start and end times.',
        ),
        v.metadata({ examples: [null] }),
      ),
      isOffline: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the user is currently offline.'),
        v.metadata({ examples: [null] }),
      ),
      meetingsUser: ExternalMeetingsUserSchema,
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalUserBusyTimes' }),
)

export type ExternalUserBusyTimes = v.InferOutput<typeof ExternalUserBusyTimesSchema>

export const ExternalBrandingMetadataSchema = v.pipe(
  v.pipe(
    v.object({
      accent2Color: v.optional(
        v.pipe(
          v.string(),
          v.description('The second accent color used for branding, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      accentColor: v.optional(
        v.pipe(
          v.string(),
          v.description('The accent color used for branding, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      companyAddressLine1: v.optional(
        v.pipe(
          v.string(),
          v.description("The first line of the company's address."),
          v.metadata({ examples: [null] }),
        ),
      ),
      companyAddressLine2: v.optional(
        v.pipe(
          v.string(),
          v.description("The second line of the company's address, if applicable."),
          v.metadata({ examples: [null] }),
        ),
      ),
      companyAvatar: v.optional(
        v.pipe(
          v.string(),
          v.description("The URL of the company's avatar image."),
          v.metadata({ examples: [null] }),
        ),
      ),
      companyCity: v.optional(
        v.pipe(
          v.string(),
          v.description('The city where the company is located.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      companyCountry: v.optional(
        v.pipe(
          v.string(),
          v.description('The country where the company is located.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      companyDomain: v.optional(
        v.pipe(
          v.string(),
          v.description('The domain of the company, typically used in URLs.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      companyName: v.optional(
        v.pipe(
          v.string(),
          v.description('The name of the company.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      companyState: v.optional(
        v.pipe(
          v.string(),
          v.description('The state or region where the company is located.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      companyZip: v.optional(
        v.pipe(
          v.string(),
          v.description("The postal or ZIP code of the company's location."),
          v.metadata({ examples: [null] }),
        ),
      ),
      logoAltText: v.pipe(
        v.string(),
        v.description('The alternative text for the company logo, used for accessibility.'),
        v.metadata({ examples: [null] }),
      ),
      logoHeight: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The height of the company logo in pixels.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      logoUrl: v.optional(
        v.pipe(
          v.string(),
          v.description('The URL of the company logo image.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      logoWidth: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
          v.description('The width of the company logo in pixels.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      primaryColor: v.optional(
        v.pipe(
          v.string(),
          v.description('The primary color used for branding, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      secondaryColor: v.optional(
        v.pipe(
          v.string(),
          v.description('The secondary color used for branding, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      showMarketingAd: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether a marketing advertisement should be displayed. This is a boolean value.',
        ),
        v.metadata({ examples: [null] }),
      ),
      showSalesAd: v.pipe(
        v.boolean(),
        v.description(
          'Indicates whether a sales advertisement should be displayed. This is a boolean value.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalBrandingMetadata' }),
)

export type ExternalBrandingMetadata = v.InferOutput<typeof ExternalBrandingMetadataSchema>

export const ExternalClosedRangeSchema = v.pipe(
  v.pipe(
    v.object({
      end: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The ending point of the range, represented as an integer in int64 format.'),
        v.metadata({ examples: [null] }),
      ),
      start: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The starting point of the range, represented as an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalClosedRange' }),
)

export type ExternalClosedRange = v.InferOutput<typeof ExternalClosedRangeSchema>

export const ExternalLinkDisplayInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        avatar: v.pipe(
          v.string(),
          v.description('A string representing the URL of the avatar image to be displayed.'),
          v.metadata({ examples: [null] }),
        ),
        companyAvatar: v.pipe(
          v.string(),
          v.description(
            'A string representing the URL of the company avatar image to be displayed.',
          ),
          v.metadata({ examples: [null] }),
        ),
        headline: v.pipe(
          v.string(),
          v.description(
            'A string representing the headline text to be displayed with the meeting link.',
          ),
          v.metadata({ examples: [null] }),
        ),
        publicDisplayAvatarOption: v.pipe(
          v.picklist(['COMPANY_LOGO', 'CUSTOM_AVATAR', 'PROFILE_IMAGE']),
          v.description(
            "A string indicating the avatar display option, with valid values including 'PROFILE_IMAGE', 'COMPANY_LOGO', and 'CUSTOM_AVATAR'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalLinkDisplayInfo' }),
)

export type ExternalLinkDisplayInfo = v.InferOutput<typeof ExternalLinkDisplayInfoSchema>

export const ExternalOptionSchema = v.pipe(
  v.pipe(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('A string providing a detailed description of the option.'),
        v.metadata({ examples: [null] }),
      ),
      displayOrder: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer indicating the order in which the option should be displayed relative to other options.',
        ),
        v.metadata({ examples: [null] }),
      ),
      doubleData: v.pipe(
        v.number(),
        v.description('A number that may hold additional data associated with the option.'),
        v.metadata({ examples: [null] }),
      ),
      hidden: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the option is hidden from display.'),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('A string representing the display name of the option.'),
        v.metadata({ examples: [null] }),
      ),
      readOnly: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the option is read-only and cannot be modified.',
        ),
        v.metadata({ examples: [null] }),
      ),
      value: v.pipe(
        v.string(),
        v.description('A string representing the internal value associated with the option.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalOption' }),
)

export type ExternalOption = v.InferOutput<typeof ExternalOptionSchema>

export const ExternalLinkFormFieldSchema = v.pipe(
  v.pipe(
    v.object({
      fieldType: v.pipe(
        v.string(),
        v.description(
          'The type of the form field, represented as a string, indicating the kind of input expected.',
        ),
        v.metadata({ examples: [null] }),
      ),
      isCustom: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the form field is a custom field defined by the user.',
        ),
        v.metadata({ examples: [null] }),
      ),
      isRequired: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the form field is mandatory for the user to fill out.',
        ),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'The display label for the form field, shown to users, represented as a string.',
        ),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The unique name identifier for the form field, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      options: v.pipe(
        v.array(ExternalOptionSchema),
        v.description(
          'An array of options available for the form field, applicable if the field type supports multiple choices.',
        ),
        v.metadata({ examples: [null] }),
      ),
      type: v.pipe(
        v.string(),
        v.description('The specific data type of the form field, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalLinkFormField' }),
)

export type ExternalLinkFormField = v.InferOutput<typeof ExternalLinkFormFieldSchema>

export const ExternalGuestSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      canAddGuests: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether guests can be added to the meeting.'),
        v.metadata({ examples: [null] }),
      ),
      maxGuestCount: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'An integer specifying the maximum number of guests that can be added to the meeting.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalGuestSettings' }),
)

export type ExternalGuestSettings = v.InferOutput<typeof ExternalGuestSettingsSchema>

export const ExternalCommunicationConsentCheckboxSchema = v.pipe(
  v.pipe(
    v.object({
      communicationTypeId: v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier for the type of communication this checkbox pertains to.',
        ),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description(
          'A string that contains the text label displayed next to the checkbox, describing the communication type or purpose.',
        ),
        v.metadata({ examples: [null] }),
      ),
      required: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether this checkbox must be checked by the user to proceed, signifying mandatory consent.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalCommunicationConsentCheckbox' }),
)

export type ExternalCommunicationConsentCheckbox = v.InferOutput<
  typeof ExternalCommunicationConsentCheckboxSchema
>

export const ExternalLegalConsentOptionsSchema = v.pipe(
  v.pipe(
    v.object({
      communicationConsentCheckboxes: v.pipe(
        v.array(ExternalCommunicationConsentCheckboxSchema),
        v.description(
          'An array of communication consent checkboxes, each defined by an ExternalCommunicationConsentCheckbox object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      communicationConsentText: v.pipe(
        v.string(),
        v.description('A string containing the text for communication consent.'),
        v.metadata({ examples: [null] }),
      ),
      isLegitimateInterest: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether legitimate interest is applicable.'),
        v.metadata({ examples: [null] }),
      ),
      legitimateInterestLegalBasis: v.optional(
        v.pipe(
          v.picklist([
            'CONSENT_WITH_NOTICE',
            'LEGITIMATE_INTEREST_CLIENT',
            'LEGITIMATE_INTEREST_OTHER',
            'LEGITIMATE_INTEREST_PQL',
            'NON_GDPR',
            'PERFORMANCE_OF_CONTRACT',
            'PROCESS_AND_STORE',
          ]),
          v.description(
            "A string indicating the legal basis for legitimate interest. Valid values include 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      legitimateInterestSubscriptionTypes: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of integers representing the subscription types that fall under legitimate interest.',
        ),
        v.metadata({ examples: [null] }),
      ),
      privacyPolicyText: v.pipe(
        v.string(),
        v.description('A string containing the text for the privacy policy.'),
        v.metadata({ examples: [null] }),
      ),
      processingConsentCheckboxLabel: v.pipe(
        v.string(),
        v.description('A string representing the label for the processing consent checkbox.'),
        v.metadata({ examples: [null] }),
      ),
      processingConsentFooterText: v.pipe(
        v.string(),
        v.description('A string containing the footer text for processing consent.'),
        v.metadata({ examples: [null] }),
      ),
      processingConsentText: v.pipe(
        v.string(),
        v.description('A string containing the text for processing consent.'),
        v.metadata({ examples: [null] }),
      ),
      processingConsentType: v.pipe(
        v.picklist(['IMPLICIT', 'REQUIRED_CHECKBOX']),
        v.description(
          "A string indicating the type of processing consent. Valid values are 'IMPLICIT' and 'REQUIRED_CHECKBOX'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalLegalConsentOptions' }),
)

export type ExternalLegalConsentOptions = v.InferOutput<typeof ExternalLegalConsentOptionsSchema>

export const ExternalMeetingsWelcomeScreenInfoSchema = v.pipe(
  v.pipe(
    v.partial(
      v.object({
        description: v.pipe(
          v.string(),
          v.description('A descriptive text shown on the welcome screen. It is a string value.'),
          v.metadata({ examples: [null] }),
        ),
        logoUrl: v.pipe(
          v.string(),
          v.description(
            'The URL of the logo image displayed on the welcome screen. It is a string value.',
          ),
          v.metadata({ examples: [null] }),
        ),
        showWelcomeScreen: v.pipe(
          v.boolean(),
          v.description(
            'A boolean indicating whether the welcome screen should be displayed to users.',
          ),
          v.metadata({ examples: [null] }),
        ),
        title: v.pipe(
          v.string(),
          v.description('The title displayed on the welcome screen. It is a string value.'),
          v.metadata({ examples: [null] }),
        ),
        useCompanyLogo: v.pipe(
          v.boolean(),
          v.description(
            "A boolean indicating whether the company's logo should be used on the welcome screen.",
          ),
          v.metadata({ examples: [null] }),
        ),
      }),
    ),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalMeetingsWelcomeScreenInfo' }),
)

export type ExternalMeetingsWelcomeScreenInfo = v.InferOutput<
  typeof ExternalMeetingsWelcomeScreenInfoSchema
>

export const ExternalMeetingsLinkSettingsSchema = v.pipe(
  v.pipe(
    v.object({
      availability: v.pipe(
        v.record(v.string(), ExternalClosedRangeSchema),
        v.description(
          'An object representing the availability settings for the meeting link, with additional properties for closed ranges.',
        ),
        v.metadata({ examples: [null] }),
      ),
      customAvailabilityEndDate: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'An integer representing the custom availability end date as a Unix timestamp in milliseconds.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      customAvailabilityStartDate: v.optional(
        v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description(
            'An integer representing the custom availability start date as a Unix timestamp in milliseconds.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      displayInfo: v.optional(ExternalLinkDisplayInfoSchema),
      durations: v.pipe(
        v.array(
          v.pipe(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An array of integers representing the possible durations for meetings in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
      formFields: v.pipe(
        v.array(ExternalLinkFormFieldSchema),
        v.description('An array of form fields that are included in the meeting link form.'),
        v.metadata({ examples: [null] }),
      ),
      guestSettings: v.optional(ExternalGuestSettingsSchema),
      language: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the language setting for the meeting link.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      legalConsentEnabled: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether legal consent is required for the meeting link.',
        ),
        v.metadata({ examples: [null] }),
      ),
      legalConsentOptions: v.optional(ExternalLegalConsentOptionsSchema),
      locale: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the locale setting for the meeting link.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the location information for the meeting.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      meetingBufferTime: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('An integer representing the buffer time between meetings in milliseconds.'),
        v.metadata({ examples: [null] }),
      ),
      ownerPrioritized: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the meeting owner is prioritized in scheduling.',
        ),
        v.metadata({ examples: [null] }),
      ),
      redirectUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'A string representing the URL to which users are redirected after booking a meeting.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      startTimeIncrementMinutes: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "A string indicating the increment for start times, with valid values including 'MEETING_DURATION', 'FIVE', 'TEN', 'FIFTEEN', 'TWENTY', 'THIRTY', 'FORTY_FIVE', 'SIXTY', 'NINETY', and 'ONE_HUNDRED_TWENTY'.",
        ),
        v.metadata({ examples: [null] }),
      ),
      weeksToAdvertise: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('An integer representing the number of weeks to advertise the meeting link.'),
        v.metadata({ examples: [null] }),
      ),
      welcomeScreenInfo: v.optional(ExternalMeetingsWelcomeScreenInfoSchema),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalMeetingsLinkSettings' }),
)

export type ExternalMeetingsLinkSettings = v.InferOutput<typeof ExternalMeetingsLinkSettingsSchema>

export const ExternalMeetingAvailabilitySchema = v.pipe(
  v.pipe(
    v.object({
      endMillisUtc: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The end time of the meeting availability, represented as a Unix timestamp in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
      startMillisUtc: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The start time of the meeting availability, represented as a Unix timestamp in milliseconds.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalMeetingAvailability' }),
)

export type ExternalMeetingAvailability = v.InferOutput<typeof ExternalMeetingAvailabilitySchema>

export const ExternalLinkAvailabilityForDurationSchema = v.pipe(
  v.pipe(
    v.object({
      availabilities: v.pipe(
        v.array(ExternalMeetingAvailabilitySchema),
        v.description(
          "An array of available time slots for the specified meeting duration. Each item in the array is an object representing a time slot's start and end times.",
        ),
        v.metadata({ examples: [null] }),
      ),
      meetingDurationMillis: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The duration of the meeting in milliseconds. This is an integer value representing the length of the meeting.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalLinkAvailabilityForDuration' }),
)

export type ExternalLinkAvailabilityForDuration = v.InferOutput<
  typeof ExternalLinkAvailabilityForDurationSchema
>

export const ExternalLinkAvailabilitySchema = v.pipe(
  v.pipe(
    v.object({
      hasMore: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether there are more available meeting times beyond those currently provided.',
        ),
        v.metadata({ examples: [null] }),
      ),
      linkAvailabilityByDuration: v.pipe(
        v.record(v.string(), ExternalLinkAvailabilityForDurationSchema),
        v.description(
          'An object where each key is a duration and the value is an availability object for that duration. This provides detailed availability information for each specified meeting duration.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalLinkAvailability' }),
)

export type ExternalLinkAvailability = v.InferOutput<typeof ExternalLinkAvailabilitySchema>

export const ExternalBookingInfoSchema = v.pipe(
  v.pipe(
    v.object({
      allUsersBusyTimes: v.pipe(
        v.array(ExternalUserBusyTimesSchema),
        v.description(
          'An array of objects representing the busy times for all users associated with the meeting link.',
        ),
        v.metadata({ examples: [null] }),
      ),
      brandingMetadata: v.optional(ExternalBrandingMetadataSchema),
      customParams: ExternalMeetingsLinkSettingsSchema,
      isOffline: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the meeting link is offline.'),
        v.metadata({ examples: [null] }),
      ),
      linkAvailability: v.optional(ExternalLinkAvailabilitySchema),
      linkId: v.pipe(
        v.string(),
        v.description('The unique identifier for the meeting link.'),
        v.metadata({ examples: [null] }),
      ),
      linkType: v.pipe(
        v.picklist(['GROUP_CALENDAR', 'PERSONAL_LINK', 'ROUND_ROBIN_CALENDAR']),
        v.description(
          "The type of meeting link. Valid values include 'PERSONAL_LINK', 'GROUP_CALENDAR', and 'ROUND_ROBIN_CALENDAR'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalBookingInfo' }),
)

export type ExternalBookingInfo = v.InferOutput<typeof ExternalBookingInfoSchema>

export const ExternalCalendarMeetingEventCreatePropertiesSchema = v.pipe(
  v.pipe(
    v.object({
      hs_activity_type: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of activity for the meeting. This is a string value.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_attachment_ids: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the IDs of attachments associated with the meeting.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_attendee_owner_ids: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of strings representing the IDs of the owners of the attendees for the meeting.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_internal_meeting_notes: v.optional(
        v.pipe(
          v.string(),
          v.description('Internal notes for the meeting. This is a string value.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_meeting_body: v.optional(
        v.pipe(
          v.string(),
          v.description('The body content or description of the meeting. This is a string value.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_meeting_end_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end time of the meeting, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      hs_meeting_location: v.optional(
        v.pipe(
          v.string(),
          v.description('The location of the meeting. This is a string value.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_meeting_location_type: v.optional(
        v.pipe(
          v.picklist(['ADDRESS', 'CUSTOM', 'PHONE']),
          v.description(
            "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_meeting_outcome: v.pipe(
        v.string(),
        v.description('A string representing the outcome of the meeting.'),
        v.metadata({ examples: [null] }),
      ),
      hs_meeting_start_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start time of the meeting, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      hs_meeting_title: v.pipe(
        v.string(),
        v.description('The title of the meeting. This is a string value.'),
        v.metadata({ examples: [null] }),
      ),
      hs_timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'A timestamp indicating when the meeting event was created, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      hubspot_owner_id: v.pipe(
        v.string(),
        v.description('The unique identifier of the HubSpot owner associated with the meeting.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalCalendarMeetingEventCreateProperties' }),
)

export type ExternalCalendarMeetingEventCreateProperties = v.InferOutput<
  typeof ExternalCalendarMeetingEventCreatePropertiesSchema
>

export const ExternalReminderSchema = v.pipe(
  v.pipe(
    v.object({
      numberOfTimeUnits: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of time units before the meeting when the reminder should be sent. This is an integer value.',
        ),
        v.metadata({ examples: [null] }),
      ),
      timeUnit: v.pipe(
        v.picklist(['DAYS', 'HOURS', 'MINUTES', 'WEEKS']),
        v.description(
          "The unit of time for the reminder. Valid values include 'WEEKS', 'DAYS', 'HOURS', and 'MINUTES'.",
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalReminder' }),
)

export type ExternalReminder = v.InferOutput<typeof ExternalReminderSchema>

export const ExternalEmailReminderScheduleSchema = v.pipe(
  v.pipe(
    v.object({
      reminders: v.pipe(
        v.array(ExternalReminderSchema),
        v.description(
          'An array of ExternalReminder objects that specify the timing and frequency of the email reminders.',
        ),
        v.metadata({ examples: [null] }),
      ),
      shouldIncludeInviteDescription: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the invite description should be included in the email reminder.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalEmailReminderSchedule' }),
)

export type ExternalEmailReminderSchedule = v.InferOutput<
  typeof ExternalEmailReminderScheduleSchema
>

export const ExternalCalendarMeetingEventCreateRequestSchema = v.pipe(
  v.pipe(
    v.object({
      associations: v.pipe(
        v.array(ExternalAssociationCreateRequestSchema),
        v.description(
          'An array of associations related to the meeting event, each represented by an ExternalAssociationCreateRequest object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      emailReminderSchedule: ExternalEmailReminderScheduleSchema,
      properties: ExternalCalendarMeetingEventCreatePropertiesSchema,
      timezone: v.pipe(
        v.string(),
        v.description(
          'A string representing the timezone in which the meeting event is scheduled.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalCalendarMeetingEventCreateRequest' }),
)

export type ExternalCalendarMeetingEventCreateRequest = v.InferOutput<
  typeof ExternalCalendarMeetingEventCreateRequestSchema
>

export const ExternalCalendarMeetingEventResponsePropertiesSchema = v.pipe(
  v.pipe(
    v.object({
      hs_activity_type: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of activity associated with the meeting.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_attachment_ids: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description(
            'An array of unique identifiers for attachments associated with the meeting.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_attendee_owner_ids: v.optional(
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.description('An array of unique identifiers for the owners of the attendees.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_engagement_source: v.pipe(
        v.picklist([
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
        ]),
        v.description(
          "The source of the engagement. Valid values include a wide range of sources such as 'UNKNOWN', 'IMPORT', 'API', 'FORM', and many others.",
        ),
        v.metadata({ examples: [null] }),
      ),
      hs_engagement_source_id: v.pipe(
        v.string(),
        v.description('The unique identifier for the source of the engagement.'),
        v.metadata({ examples: [null] }),
      ),
      hs_include_description_in_reminder: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Indicates whether the meeting description should be included in reminders.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_internal_meeting_notes: v.optional(
        v.pipe(
          v.string(),
          v.description('Internal notes related to the meeting.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_meeting_body: v.optional(
        v.pipe(
          v.string(),
          v.description('The body or description of the meeting.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_meeting_end_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end time of the meeting, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      hs_meeting_external_url: v.optional(
        v.pipe(
          v.string(),
          v.description('The external URL associated with the meeting.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_meeting_location: v.optional(
        v.pipe(
          v.string(),
          v.description('The location where the meeting is held.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_meeting_location_type: v.optional(
        v.pipe(
          v.picklist(['ADDRESS', 'CUSTOM', 'PHONE']),
          v.description(
            "The type of location for the meeting. Valid values include 'PHONE', 'ADDRESS', and 'CUSTOM'.",
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
      hs_meeting_outcome: v.pipe(
        v.string(),
        v.description('The outcome of the meeting.'),
        v.metadata({ examples: [null] }),
      ),
      hs_meeting_start_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start time of the meeting, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      hs_meeting_title: v.pipe(
        v.string(),
        v.description('The title of the meeting.'),
        v.metadata({ examples: [null] }),
      ),
      hs_timestamp: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'A timestamp indicating when the meeting event was recorded, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      hs_unique_id: v.optional(
        v.pipe(
          v.string(),
          v.description('A unique identifier for the meeting event.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      hubspot_owner_id: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier of the HubSpot owner associated with the meeting.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalCalendarMeetingEventResponseProperties' }),
)

export type ExternalCalendarMeetingEventResponseProperties = v.InferOutput<
  typeof ExternalCalendarMeetingEventResponsePropertiesSchema
>

export const ExternalCalenderMeetingEventResponseSchema = v.pipe(
  v.pipe(
    v.object({
      createdAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the calendar meeting event was created, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      id: v.pipe(
        v.string(),
        v.description('The unique identifier for the calendar meeting event.'),
        v.metadata({ examples: [null] }),
      ),
      lastUpdatedAt: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          'The date and time when the calendar meeting event was last updated, in ISO 8601 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
      properties: ExternalCalendarMeetingEventResponsePropertiesSchema,
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalCalenderMeetingEventResponse' }),
)

export type ExternalCalenderMeetingEventResponse = v.InferOutput<
  typeof ExternalCalenderMeetingEventResponseSchema
>

export const ExternalLegalConsentResponseSchema = v.pipe(
  v.pipe(
    v.object({
      communicationTypeId: v.pipe(
        v.string(),
        v.description(
          'A string representing the unique identifier for the type of communication for which consent is being recorded.',
        ),
        v.metadata({ examples: [null] }),
      ),
      consented: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the user has given consent for the communication type. It is true if consent is given, otherwise false.',
        ),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalLegalConsentResponse' }),
)

export type ExternalLegalConsentResponse = v.InferOutput<typeof ExternalLegalConsentResponseSchema>

export const ExternalLinkAvailabilityAndBusyTimesSchema = v.pipe(
  v.pipe(
    v.object({
      allUsersBusyTimes: v.pipe(
        v.array(ExternalUserBusyTimesSchema),
        v.description(
          "An array of objects representing the busy times for all users associated with the meeting link. Each object includes the user's busy time ranges.",
        ),
        v.metadata({ examples: [null] }),
      ),
      linkAvailability: v.optional(ExternalLinkAvailabilitySchema),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalLinkAvailabilityAndBusyTimes' }),
)

export type ExternalLinkAvailabilityAndBusyTimes = v.InferOutput<
  typeof ExternalLinkAvailabilityAndBusyTimesSchema
>

export const ExternalMeetingBookingSchema = v.pipe(
  v.pipe(
    v.object({
      duration: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('An integer representing the duration of the meeting in minutes.'),
        v.metadata({ examples: [null] }),
      ),
      email: v.pipe(
        v.string(),
        v.description('The email address of the person booking the meeting.'),
        v.metadata({ examples: [null] }),
      ),
      firstName: v.pipe(
        v.string(),
        v.description('The first name of the person booking the meeting.'),
        v.metadata({ examples: [null] }),
      ),
      formFields: v.pipe(
        v.array(ExternalBookingFormFieldSchema),
        v.description(
          'An array of form fields filled out by the participant, each containing a name and value.',
        ),
        v.metadata({ examples: [null] }),
      ),
      lastName: v.pipe(
        v.string(),
        v.description('The last name of the person booking the meeting.'),
        v.metadata({ examples: [null] }),
      ),
      legalConsentResponses: v.pipe(
        v.array(ExternalLegalConsentResponseSchema),
        v.description(
          'An array of legal consent responses, each detailing the consent given by the participant.',
        ),
        v.metadata({ examples: [null] }),
      ),
      likelyAvailableUserIds: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'An array of strings representing the user IDs of those likely available for the meeting.',
        ),
        v.metadata({ examples: [null] }),
      ),
      locale: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the locale of the person booking the meeting.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      slug: v.pipe(
        v.string(),
        v.description('A string representing the unique identifier for the meeting link.'),
        v.metadata({ examples: [null] }),
      ),
      startTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start time of the meeting in ISO 8601 date-time format.'),
        v.metadata({ examples: [null] }),
      ),
      timezone: v.optional(
        v.pipe(
          v.string(),
          v.description('A string representing the timezone of the person booking the meeting.'),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalMeetingBooking' }),
)

export type ExternalMeetingBooking = v.InferOutput<typeof ExternalMeetingBookingSchema>

export const ExternalValidatedFormFieldSchema = v.pipe(
  v.pipe(
    v.object({
      fieldType: v.optional(
        v.pipe(
          v.string(),
          v.description('The type of the form field, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      isCustom: v.pipe(
        v.boolean(),
        v.description('A boolean indicating whether the form field is custom-defined.'),
        v.metadata({ examples: [null] }),
      ),
      label: v.pipe(
        v.string(),
        v.description('The display label for the form field, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the form field, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      translatedLabel: v.optional(
        v.pipe(
          v.string(),
          v.description('The translated label for the form field, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      value: v.pipe(
        v.string(),
        v.description('The value assigned to the form field, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      valueLabel: v.optional(
        v.pipe(
          v.string(),
          v.description("A label for the field's value, represented as a string."),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalValidatedFormField' }),
)

export type ExternalValidatedFormField = v.InferOutput<typeof ExternalValidatedFormFieldSchema>

export const ExternalMeetingBookingResponseSchema = v.pipe(
  v.pipe(
    v.object({
      bookingTimezone: v.pipe(
        v.string(),
        v.description('The timezone in which the meeting was booked, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      calendarEventId: v.pipe(
        v.string(),
        v.description('The unique identifier for the calendar event associated with this meeting.'),
        v.metadata({ examples: [null] }),
      ),
      contactId: v.pipe(
        v.string(),
        v.description('The unique identifier for the contact associated with this meeting.'),
        v.metadata({ examples: [null] }),
      ),
      duration: v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The duration of the meeting in minutes, represented as an integer.'),
        v.metadata({ examples: [null] }),
      ),
      end: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The end date and time of the meeting, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      formFields: v.pipe(
        v.array(ExternalValidatedFormFieldSchema),
        v.description(
          'An array of validated form fields submitted during the booking process, each represented by an ExternalValidatedFormField object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      guestEmails: v.pipe(
        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description('An array of email addresses for the guests invited to the meeting.'),
        v.metadata({ examples: [null] }),
      ),
      isOffline: v.pipe(
        v.boolean(),
        v.description(
          'A boolean indicating whether the meeting is offline (true) or online (false).',
        ),
        v.metadata({ examples: [null] }),
      ),
      legalConsentResponses: v.pipe(
        v.array(ExternalLegalConsentResponseSchema),
        v.description(
          'An array of legal consent responses associated with the meeting, each represented by an ExternalLegalConsentResponse object.',
        ),
        v.metadata({ examples: [null] }),
      ),
      locale: v.optional(
        v.pipe(
          v.string(),
          v.description('The locale setting for the meeting, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      location: v.optional(
        v.pipe(
          v.string(),
          v.description('The location of the meeting, represented as a string.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      start: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The start date and time of the meeting, in ISO 8601 format.'),
        v.metadata({ examples: [null] }),
      ),
      subject: v.pipe(
        v.string(),
        v.description('The subject or title of the meeting, represented as a string.'),
        v.metadata({ examples: [null] }),
      ),
      webConferenceMeetingId: v.optional(
        v.pipe(
          v.string(),
          v.description('The unique identifier for the web conference meeting, if applicable.'),
          v.metadata({ examples: [null] }),
        ),
      ),
      webConferenceUrl: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'The URL for the web conference associated with the meeting, if applicable.',
          ),
          v.metadata({ examples: [null] }),
        ),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  v.metadata({ ref: 'ExternalMeetingBookingResponse' }),
)

export type ExternalMeetingBookingResponse = v.InferOutput<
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
  content: { '*/*': { schema: resolver(ErrorSchema), example: null } },
}
