import { t } from 'elysia'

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

export const StandardErrorSchema = t.Object(
  {
    category: t.String({
      example: null,
      description: 'A string that categorizes the type of error.',
    }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing additional context about the error condition, with keys as context names and values as arrays of strings.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'An array of ErrorDetail objects providing further information about the error.',
    }),
    id: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique identifier of the error.',
      }),
    ),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object mapping link names to associated URIs that contain documentation about the error or recommended remediation steps.',
    }),
    message: t.String({
      example: null,
      description: 'A string containing a human-readable message describing the error.',
    }),
    status: t.String({
      example: null,
      description: 'A string indicating the status of the error.',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'An object providing more specific categorization of the error.',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const PublicStatusSchema = t.Object(
  {
    businessUnitId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The ID of the business unit associated with the subscription.',
      }),
    ),
    channel: t.Literal('EMAIL', {
      example: null,
      description: "The type of communication channel, with 'EMAIL' as the only supported option.",
    }),
    legalBasis: t.Optional(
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
            "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
          default: undefined,
        },
      ),
    ),
    legalBasisExplanation: t.Optional(
      t.String({
        example: null,
        description: 'An explanation for the legal basis used for communication.',
      }),
    ),
    setStatusSuccessReason: t.Optional(
      t.UnionEnum(
        [
          'NO_STATUS_CHANGE',
          'REQUESTED_CHANGE_OCCURRED',
          'RESUBSCRIBE_OCCURRED',
          'UNSUBSCRIBE_FROM_ALL_OCCURRED',
        ],
        {
          example: null,
          description:
            "The reason for the successful change in subscription status, such as 'RESUBSCRIBE_OCCURRED' or 'NO_STATUS_CHANGE'.",
          default: undefined,
        },
      ),
    ),
    source: t.String({
      example: null,
      description: 'The origin or method through which the subscription status was set.',
    }),
    status: t.UnionEnum(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED'], {
      example: null,
      description:
        "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
      default: undefined,
    }),
    subscriberIdString: t.String({ example: null, description: "The contact's email address." }),
    subscriptionId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier of the subscription.',
    }),
    subscriptionName: t.Optional(
      t.String({ example: null, description: 'The name of the subscription.' }),
    ),
    timestamp: t.Date({
      example: null,
      description: 'The date and time when the subscription status was last updated.',
    }),
  },
  { example: null },
)

export const ActionResponseWithResultsPublicStatusSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the operation was completed.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description: 'A list of errors that occurred during the operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'Contains URLs related to the response, such as documentation or resources.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors that occurred during the operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when the request was made.' }),
    ),
    results: t.Array(PublicStatusSchema, {
      example: null,
      description: 'An array of results from the operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the operation started.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'Indicates the current status of the operation, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicWideStatusSchema = t.Object(
  {
    businessUnitId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The ID of the business unit associated with the status.',
      }),
    ),
    channel: t.Literal('EMAIL', {
      example: null,
      description: "The type of communication channel, with 'EMAIL' as the only supported option.",
    }),
    status: t.UnionEnum(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED'], {
      example: null,
      description:
        "The subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
      default: undefined,
    }),
    subscriberIdString: t.String({
      example: null,
      description: 'The email address of the contact.',
    }),
    timestamp: t.Date({
      example: null,
      description: 'The date and time when the status was recorded.',
    }),
    wideStatusType: t.UnionEnum(['BUSINESS_UNIT_WIDE', 'PORTAL_WIDE'], {
      example: null,
      description: "The type of wide status, which can be 'PORTAL_WIDE' or 'BUSINESS_UNIT_WIDE'.",
      default: undefined,
    }),
  },
  { example: null },
)

export const ActionResponseWithResultsPublicWideStatusSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the operation was completed.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of error objects detailing any issues encountered during the operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing related links, where each key is a link name and each value is a URL.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when the request was made.' }),
    ),
    results: t.Array(PublicWideStatusSchema, {
      example: null,
      description: 'An array containing the results of the operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the operation started.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicSubscriptionTranslationSchema = t.Object(
  {
    createdAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The timestamp indicating when the subscription translation was created.',
    }),
    description: t.String({
      example: null,
      description: 'A text description of the subscription translation.',
    }),
    languageCode: t.String({
      example: null,
      description: 'The code representing the language of the subscription translation.',
    }),
    name: t.String({ example: null, description: 'The name of the subscription translation.' }),
    subscriptionId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the subscription associated with the translation.',
    }),
    updatedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The timestamp indicating when the subscription translation was last updated.',
    }),
  },
  { example: null },
)

export const SubscriptionDefinitionSchema = t.Object(
  {
    businessUnitId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The ID of the business unit associated with the subscription.',
      }),
    ),
    communicationMethod: t.Optional(
      t.String({ example: null, description: 'The method of communication for the subscription.' }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when the subscription was created.',
    }),
    description: t.String({ example: null, description: 'A description of the subscription.' }),
    id: t.String({ example: null, description: 'The unique identifier for the subscription.' }),
    isActive: t.Boolean({
      example: null,
      description: 'Indicates whether the subscription is active.',
    }),
    isDefault: t.Boolean({
      example: null,
      description: 'Indicates whether the subscription is the default option.',
    }),
    isInternal: t.Boolean({
      example: null,
      description: 'Indicates whether the subscription is internal.',
    }),
    name: t.String({ example: null, description: 'The name of the subscription.' }),
    purpose: t.Optional(
      t.String({ example: null, description: 'The purpose of the subscription.' }),
    ),
    subscriptionTranslations: t.Optional(
      t.Array(PublicSubscriptionTranslationSchema, {
        example: null,
        description: 'A list of translations associated with the subscription.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when the subscription was last updated.',
    }),
  },
  { example: null },
)

export const ActionResponseWithResultsSubscriptionDefinitionSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the operation was completed.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description: 'An array of errors that occurred during the operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'A collection of related links associated with the operation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when the operation was requested.' }),
    ),
    results: t.Array(SubscriptionDefinitionSchema, {
      example: null,
      description: 'An array containing the results of the operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the operation started.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicStatusRequestSchema = t.Object(
  {
    channel: t.Literal('EMAIL', {
      example: null,
      description: 'The type of communication channel. Currently, only `EMAIL` is supported.',
    }),
    legalBasis: t.Optional(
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
        { example: null, description: 'The legal basis for communication.', default: undefined },
      ),
    ),
    legalBasisExplanation: t.Optional(
      t.String({ example: null, description: 'The explanation for the legal basis.' }),
    ),
    statusState: t.UnionEnum(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED'], {
      example: null,
      description: "The status of the contact's subscription.",
      default: undefined,
    }),
    subscriberIdString: t.String({ example: null, description: "The contact's email address." }),
    subscriptionId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The ID of the subscription to update.',
    }),
  },
  { example: null },
)

export const BatchInputPublicStatusRequestSchema = t.Object(
  {
    inputs: t.Array(PublicStatusRequestSchema, {
      example: null,
      description:
        'An array of PublicStatusRequest objects, each representing a subscription status update request. This property is required.',
    }),
  },
  { example: null },
)

export const BatchInputStringSchema = t.Object(
  {
    inputs: t.Array(t.String({ example: null }), {
      example: null,
      description: 'A list of strings representing the inputs for batch operations.',
    }),
  },
  { example: null },
)

export const PublicBulkOptOutFromAllResponseSchema = t.Object(
  {
    statuses: t.Optional(
      t.Array(PublicStatusSchema, {
        example: null,
        description: 'An array of subscription status objects for the contact.',
      }),
    ),
    subscriberIdString: t.String({
      example: null,
      description: 'The email address of the contact.',
    }),
  },
  { example: null },
)

export const BatchResponsePublicBulkOptOutFromAllResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the bulk opt-out operation was completed.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of error objects detailing any issues encountered during the bulk opt-out operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'A collection of URLs linking to related resources or documentation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The total number of errors encountered during the bulk opt-out operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the bulk opt-out request was made.',
      }),
    ),
    results: t.Array(PublicBulkOptOutFromAllResponseSchema, {
      example: null,
      description:
        'An array containing the results of the bulk opt-out from all communications operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the bulk opt-out operation began.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the bulk opt-out operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
      default: undefined,
    }),
  },
  { example: null },
)

export const BatchResponsePublicStatusSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description: 'An array of error objects detailing any issues encountered.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'URLs linking to related resources or documentation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when the request was made.' }),
    ),
    results: t.Array(PublicStatusSchema, {
      example: null,
      description: 'An array containing the results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the batch operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicStatusBulkResponseSchema = t.Object(
  {
    statuses: t.Array(PublicStatusSchema, {
      example: null,
      description: 'An array of subscription status objects for the contact.',
    }),
    subscriberIdString: t.String({
      example: null,
      description: 'The email address of the contact.',
    }),
  },
  { example: null },
)

export const BatchResponsePublicStatusBulkResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch process was completed.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'A collection of related links associated with the batch response.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when the batch request was made.' }),
    ),
    results: t.Array(PublicStatusBulkResponseSchema, {
      example: null,
      description:
        'The array of results from the batch process, each containing subscription status information.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch process began.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the batch process, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
      default: undefined,
    }),
  },
  { example: null },
)

export const BatchResponsePublicStatusBulkResponseWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the operation was completed.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of error objects detailing any issues encountered during the operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing related links, where each key is a link name and each value is a URL.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when the request was made.' }),
    ),
    results: t.Array(PublicStatusBulkResponseSchema, {
      example: null,
      description: 'An array containing the results of the operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the operation started.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
      default: undefined,
    }),
  },
  { example: null },
)

export const PublicWideStatusBulkResponseSchema = t.Object(
  {
    subscriberIdString: t.String({ example: null, description: "The contact's email address." }),
    wideStatuses: t.Array(PublicWideStatusSchema, {
      example: null,
      description: 'An array containing the wide status results for the operation.',
    }),
  },
  { example: null },
)

export const BatchResponsePublicWideStatusBulkResponseSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch process was completed.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description: 'A collection of related links associated with the batch response.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when the batch request was made.' }),
    ),
    results: t.Array(PublicWideStatusBulkResponseSchema, {
      example: null,
      description:
        'The array of results from the batch process, each containing subscription status information.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch process began.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the batch process, with possible values: PENDING, PROCESSING, CANCELED, COMPLETE.',
      default: undefined,
    }),
  },
  { example: null },
)

export const BatchResponsePublicWideStatusBulkResponseWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the operation was completed.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of error objects detailing any issues encountered during the operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'An object containing related links, where each key is a link name and each value is a URL.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The number of errors encountered during the operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when the operation was requested.' }),
    ),
    results: t.Array(PublicWideStatusBulkResponseSchema, {
      example: null,
      description: 'An array containing the results of the operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the operation started.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the operation, which can be PENDING, PROCESSING, CANCELED, or COMPLETE.',
      default: undefined,
    }),
  },
  { example: null },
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

export const PartialPublicStatusRequestSchema = t.Object(
  {
    channel: t.Literal('EMAIL', {
      example: null,
      description: "The type of communication channel, with 'EMAIL' as the only supported option.",
    }),
    legalBasis: t.Optional(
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
            "The legal basis for communication, with options including 'LEGITIMATE_INTEREST_PQL', 'LEGITIMATE_INTEREST_CLIENT', 'PERFORMANCE_OF_CONTRACT', 'CONSENT_WITH_NOTICE', 'NON_GDPR', 'PROCESS_AND_STORE', and 'LEGITIMATE_INTEREST_OTHER'.",
          default: undefined,
        },
      ),
    ),
    legalBasisExplanation: t.Optional(
      t.String({
        example: null,
        description: 'An explanation for the legal basis used for communication.',
      }),
    ),
    statusState: t.UnionEnum(['NOT_SPECIFIED', 'SUBSCRIBED', 'UNSUBSCRIBED'], {
      example: null,
      description:
        "The current subscription status of the contact, which can be 'SUBSCRIBED', 'UNSUBSCRIBED', or 'NOT_SPECIFIED'.",
      default: undefined,
    }),
    subscriptionId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier of the subscription to be updated.',
    }),
  },
  { example: null },
)
