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

export const StandardErrorSchema = Type.Object(
  {
    category: Type.String({
      description: 'A string that categorizes the type of error.',
      examples: [null],
    }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'An array of ErrorDetail objects providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(
      Type.String({
        description: 'A string representing the unique identifier of the error.',
        examples: [null],
      }),
    ),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
      examples: [null],
    }),
    message: Type.String({
      description: 'A string containing a human-readable message describing the error.',
      examples: [null],
    }),
    status: Type.String({
      description: 'A string indicating the status of the error.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'An object providing more specific categorization of the error.',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const PublicStatusSchema = Type.Object(
  {
    businessUnitId: Type.Optional(
      Type.Integer({
        description: 'The ID of the business unit associated with the subscription.',
        examples: [null],
      }),
    ),
    channel: Type.Literal('EMAIL', {
      description: "The type of communication channel, with 'EMAIL' as the only supported option.",
      examples: [null],
    }),
    legalBasis: Type.Optional(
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
            "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
          examples: [null],
        },
      ),
    ),
    legalBasisExplanation: Type.Optional(
      Type.String({
        description: 'An explanation for the legal basis used for communication.',
        examples: [null],
      }),
    ),
    setStatusSuccessReason: Type.Optional(
      Type.Union(
        [
          Type.Literal('NO_STATUS_CHANGE'),
          Type.Literal('REQUESTED_CHANGE_OCCURRED'),
          Type.Literal('RESUBSCRIBE_OCCURRED'),
          Type.Literal('UNSUBSCRIBE_FROM_ALL_OCCURRED'),
        ],
        {
          description:
            "The reason for the successful change in subscription status, such as 'RESUBSCRIBE_OCCURRED' or 'NO_STATUS_CHANGE'.",
          examples: [null],
        },
      ),
    ),
    source: Type.String({
      description: 'The origin or method through which the subscription status was set.',
      examples: [null],
    }),
    status: Type.Union(
      [Type.Literal('NOT_SPECIFIED'), Type.Literal('SUBSCRIBED'), Type.Literal('UNSUBSCRIBED')],
      {
        description:
          "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
        examples: [null],
      },
    ),
    subscriberIdString: Type.String({
      description: "The contact's email address.",
      examples: [null],
    }),
    subscriptionId: Type.Integer({
      description: 'The unique identifier of the subscription.',
      examples: [null],
    }),
    subscriptionName: Type.Optional(
      Type.String({ description: 'The name of the subscription.', examples: [null] }),
    ),
    timestamp: Type.String({
      format: 'date-time',
      description: 'The date and time when the subscription status was last updated.',
      examples: [null],
    }),
  },
  { ref: 'PublicStatus', examples: [null] },
)

export type PublicStatus = Static<typeof PublicStatusSchema>

export const ActionResponseWithResultsPublicStatusSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the operation was completed.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description: 'A list of errors that occurred during the operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'Contains URLs related to the response, such as documentation or resources.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of errors that occurred during the operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the request was made.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicStatusSchema, {
      description: 'An array of results from the operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the operation started.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'Indicates the current status of the operation, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
        examples: [null],
      },
    ),
  },
  { ref: 'ActionResponseWithResultsPublicStatus', examples: [null] },
)

export type ActionResponseWithResultsPublicStatus = Static<
  typeof ActionResponseWithResultsPublicStatusSchema
>

export const PublicWideStatusSchema = Type.Object(
  {
    businessUnitId: Type.Optional(
      Type.Integer({
        description: 'The ID of the business unit associated with the status.',
        examples: [null],
      }),
    ),
    channel: Type.Literal('EMAIL', {
      description: "The type of communication channel, with 'EMAIL' as the only supported option.",
      examples: [null],
    }),
    status: Type.Union(
      [Type.Literal('NOT_SPECIFIED'), Type.Literal('SUBSCRIBED'), Type.Literal('UNSUBSCRIBED')],
      {
        description:
          "The subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
        examples: [null],
      },
    ),
    subscriberIdString: Type.String({
      description: 'The email address of the contact.',
      examples: [null],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'The date and time when the status was recorded.',
      examples: [null],
    }),
    wideStatusType: Type.Union([Type.Literal('BUSINESS_UNIT_WIDE'), Type.Literal('PORTAL_WIDE')], {
      description: "The type of wide status, which can be 'PORTAL_WIDE' or 'BUSINESS_UNIT_WIDE'.",
      examples: [null],
    }),
  },
  { ref: 'PublicWideStatus', examples: [null] },
)

export type PublicWideStatus = Static<typeof PublicWideStatusSchema>

export const ActionResponseWithResultsPublicWideStatusSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the operation was completed.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of error objects detailing any issues encountered during the operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing related links, where each key is a link name and each value is a URL.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of errors encountered during the operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the request was made.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicWideStatusSchema, {
      description: 'An array containing the results of the operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the operation started.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      },
    ),
  },
  { ref: 'ActionResponseWithResultsPublicWideStatus', examples: [null] },
)

export type ActionResponseWithResultsPublicWideStatus = Static<
  typeof ActionResponseWithResultsPublicWideStatusSchema
>

export const PublicSubscriptionTranslationSchema = Type.Object(
  {
    createdAt: Type.Integer({
      description: 'The timestamp indicating when the subscription translation was created.',
      examples: [null],
    }),
    description: Type.String({
      description: 'A text description of the subscription translation.',
      examples: [null],
    }),
    languageCode: Type.String({
      description: 'The code representing the language of the subscription translation.',
      examples: [null],
    }),
    name: Type.String({
      description: 'The name of the subscription translation.',
      examples: [null],
    }),
    subscriptionId: Type.Integer({
      description: 'The unique identifier for the subscription associated with the translation.',
      examples: [null],
    }),
    updatedAt: Type.Integer({
      description: 'The timestamp indicating when the subscription translation was last updated.',
      examples: [null],
    }),
  },
  { ref: 'PublicSubscriptionTranslation', examples: [null] },
)

export type PublicSubscriptionTranslation = Static<typeof PublicSubscriptionTranslationSchema>

export const SubscriptionDefinitionSchema = Type.Object(
  {
    businessUnitId: Type.Optional(
      Type.Integer({
        description: 'The ID of the business unit associated with the subscription.',
        examples: [null],
      }),
    ),
    communicationMethod: Type.Optional(
      Type.String({
        description: 'The method of communication for the subscription.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the subscription was created.',
      examples: [null],
    }),
    description: Type.String({
      description: 'A description of the subscription.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for the subscription.',
      examples: [null],
    }),
    isActive: Type.Boolean({
      description: 'Indicates whether the subscription is active.',
      examples: [null],
    }),
    isDefault: Type.Boolean({
      description: 'Indicates whether the subscription is the default option.',
      examples: [null],
    }),
    isInternal: Type.Boolean({
      description: 'Indicates whether the subscription is internal.',
      examples: [null],
    }),
    name: Type.String({ description: 'The name of the subscription.', examples: [null] }),
    purpose: Type.Optional(
      Type.String({ description: 'The purpose of the subscription.', examples: [null] }),
    ),
    subscriptionTranslations: Type.Optional(
      Type.Array(PublicSubscriptionTranslationSchema, {
        description: 'A list of translations associated with the subscription.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the subscription was last updated.',
      examples: [null],
    }),
  },
  { ref: 'SubscriptionDefinition', examples: [null] },
)

export type SubscriptionDefinition = Static<typeof SubscriptionDefinitionSchema>

export const ActionResponseWithResultsSubscriptionDefinitionSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the operation was completed.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description: 'An array of errors that occurred during the operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'A collection of related links associated with the operation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of errors encountered during the operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the operation was requested.',
        examples: [null],
      }),
    ),
    results: Type.Array(SubscriptionDefinitionSchema, {
      description: 'An array containing the results of the operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the operation started.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      },
    ),
  },
  { ref: 'ActionResponseWithResultsSubscriptionDefinition', examples: [null] },
)

export type ActionResponseWithResultsSubscriptionDefinition = Static<
  typeof ActionResponseWithResultsSubscriptionDefinitionSchema
>

export const PublicStatusRequestSchema = Type.Object(
  {
    channel: Type.Literal('EMAIL', {
      description: 'The type of communication channel. Currently, only `EMAIL` is supported.',
      examples: [null],
    }),
    legalBasis: Type.Optional(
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
        { description: 'The legal basis for communication.', examples: [null] },
      ),
    ),
    legalBasisExplanation: Type.Optional(
      Type.String({ description: 'The explanation for the legal basis.', examples: [null] }),
    ),
    statusState: Type.Union(
      [Type.Literal('NOT_SPECIFIED'), Type.Literal('SUBSCRIBED'), Type.Literal('UNSUBSCRIBED')],
      { description: "The status of the contact's subscription.", examples: [null] },
    ),
    subscriberIdString: Type.String({
      description: "The contact's email address.",
      examples: [null],
    }),
    subscriptionId: Type.Integer({
      description: 'The ID of the subscription to update.',
      examples: [null],
    }),
  },
  { ref: 'PublicStatusRequest', examples: [null] },
)

export type PublicStatusRequest = Static<typeof PublicStatusRequestSchema>

export const BatchInputPublicStatusRequestSchema = Type.Object(
  {
    inputs: Type.Array(PublicStatusRequestSchema, {
      description:
        'An array of PublicStatusRequest objects, each representing a subscription status update request. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicStatusRequest', examples: [null] },
)

export type BatchInputPublicStatusRequest = Static<typeof BatchInputPublicStatusRequestSchema>

export const BatchInputStringSchema = Type.Object(
  {
    inputs: Type.Array(Type.String({ examples: [null] }), {
      description: 'A list of strings representing the inputs for batch operations.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputString', examples: [null] },
)

export type BatchInputString = Static<typeof BatchInputStringSchema>

export const PublicBulkOptOutFromAllResponseSchema = Type.Object(
  {
    statuses: Type.Optional(
      Type.Array(PublicStatusSchema, {
        description: 'An array of subscription status objects for the contact.',
        examples: [null],
      }),
    ),
    subscriberIdString: Type.String({
      description: 'The email address of the contact.',
      examples: [null],
    }),
  },
  { ref: 'PublicBulkOptOutFromAllResponse', examples: [null] },
)

export type PublicBulkOptOutFromAllResponse = Static<typeof PublicBulkOptOutFromAllResponseSchema>

export const BatchResponsePublicBulkOptOutFromAllResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the bulk opt-out operation was completed.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of error objects detailing any issues encountered during the bulk opt-out operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'A collection of URLs linking to related resources or documentation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of errors encountered during the bulk opt-out operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the bulk opt-out request was made.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicBulkOptOutFromAllResponseSchema, {
      description:
        'An array containing the results of the bulk opt-out from all communications operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the bulk opt-out operation began.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the bulk opt-out operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicBulkOptOutFromAllResponse', examples: [null] },
)

export type BatchResponsePublicBulkOptOutFromAllResponse = Static<
  typeof BatchResponsePublicBulkOptOutFromAllResponseSchema
>

export const BatchResponsePublicStatusSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description: 'An array of error objects detailing any issues encountered.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'URLs linking to related resources or documentation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the request was made.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicStatusSchema, {
      description: 'An array containing the results of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the batch operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicStatus', examples: [null] },
)

export type BatchResponsePublicStatus = Static<typeof BatchResponsePublicStatusSchema>

export const PublicStatusBulkResponseSchema = Type.Object(
  {
    statuses: Type.Array(PublicStatusSchema, {
      description: 'An array of subscription status objects for the contact.',
      examples: [null],
    }),
    subscriberIdString: Type.String({
      description: 'The email address of the contact.',
      examples: [null],
    }),
  },
  { ref: 'PublicStatusBulkResponse', examples: [null] },
)

export type PublicStatusBulkResponse = Static<typeof PublicStatusBulkResponseSchema>

export const BatchResponsePublicStatusBulkResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch process was completed.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'A collection of related links associated with the batch response.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the batch request was made.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicStatusBulkResponseSchema, {
      description:
        'The array of results from the batch process, each containing subscription status information.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch process began.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the batch process, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicStatusBulkResponse', examples: [null] },
)

export type BatchResponsePublicStatusBulkResponse = Static<
  typeof BatchResponsePublicStatusBulkResponseSchema
>

export const BatchResponsePublicStatusBulkResponseWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the operation was completed.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of error objects detailing any issues encountered during the operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing related links, where each key is a link name and each value is a URL.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of errors encountered during the operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the request was made.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicStatusBulkResponseSchema, {
      description: 'An array containing the results of the operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the operation started.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicStatusBulkResponseWithErrors', examples: [null] },
)

export type BatchResponsePublicStatusBulkResponseWithErrors = Static<
  typeof BatchResponsePublicStatusBulkResponseWithErrorsSchema
>

export const PublicWideStatusBulkResponseSchema = Type.Object(
  {
    subscriberIdString: Type.String({
      description: "The contact's email address.",
      examples: [null],
    }),
    wideStatuses: Type.Array(PublicWideStatusSchema, {
      description: 'An array containing the wide status results for the operation.',
      examples: [null],
    }),
  },
  { ref: 'PublicWideStatusBulkResponse', examples: [null] },
)

export type PublicWideStatusBulkResponse = Static<typeof PublicWideStatusBulkResponseSchema>

export const BatchResponsePublicWideStatusBulkResponseSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch process was completed.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description: 'A collection of related links associated with the batch response.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the batch request was made.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicWideStatusBulkResponseSchema, {
      description:
        'The array of results from the batch process, each containing subscription status information.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch process began.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the batch process, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicWideStatusBulkResponse', examples: [null] },
)

export type BatchResponsePublicWideStatusBulkResponse = Static<
  typeof BatchResponsePublicWideStatusBulkResponseSchema
>

export const BatchResponsePublicWideStatusBulkResponseWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the operation was completed.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of error objects detailing any issues encountered during the operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'An object containing related links, where each key is a link name and each value is a URL.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The number of errors encountered during the operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the operation was requested.',
        examples: [null],
      }),
    ),
    results: Type.Array(PublicWideStatusBulkResponseSchema, {
      description: 'An array containing the results of the operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the operation started.',
      examples: [null],
    }),
    status: Type.Union(
      [
        Type.Literal('CANCELED'),
        Type.Literal('COMPLETE'),
        Type.Literal('PENDING'),
        Type.Literal('PROCESSING'),
      ],
      {
        description:
          'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponsePublicWideStatusBulkResponseWithErrors', examples: [null] },
)

export type BatchResponsePublicWideStatusBulkResponseWithErrors = Static<
  typeof BatchResponsePublicWideStatusBulkResponseWithErrorsSchema
>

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

export const PartialPublicStatusRequestSchema = Type.Object(
  {
    channel: Type.Literal('EMAIL', {
      description: "The type of communication channel, with 'EMAIL' as the only supported option.",
      examples: [null],
    }),
    legalBasis: Type.Optional(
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
            "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
          examples: [null],
        },
      ),
    ),
    legalBasisExplanation: Type.Optional(
      Type.String({
        description: 'An explanation for the legal basis used for communication.',
        examples: [null],
      }),
    ),
    statusState: Type.Union(
      [Type.Literal('NOT_SPECIFIED'), Type.Literal('SUBSCRIBED'), Type.Literal('UNSUBSCRIBED')],
      {
        description:
          "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
        examples: [null],
      },
    ),
    subscriptionId: Type.Integer({
      description: 'The unique identifier of the subscription to be updated.',
      examples: [null],
    }),
  },
  { ref: 'PartialPublicStatusRequest', examples: [null] },
)

export type PartialPublicStatusRequest = Static<typeof PartialPublicStatusRequestSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'communication_preferences.read': '',
        'communication_preferences.statuses.batch.read': '',
        'communication_preferences.statuses.batch.write': '',
        'communication_preferences.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'communication_preferences.read': { portal: ['public', 'private'], developer: false },
    'communication_preferences.statuses.batch.read': {
      portal: ['public', 'private'],
      developer: false,
    },
    'communication_preferences.statuses.batch.write': {
      portal: ['public', 'private'],
      developer: false,
    },
    'communication_preferences.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
