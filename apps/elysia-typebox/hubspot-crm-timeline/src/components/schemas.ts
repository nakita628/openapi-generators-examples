import { t } from 'elysia'

export const TimelineEventIFrameSchema = t.Object(
  {
    headerLabel: t.String({
      example: null,
      description: 'The label of the modal window that displays the iframe contents.',
    }),
    height: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The height of the modal window in pixels.',
    }),
    linkLabel: t.String({
      example: null,
      description: 'The text displaying the link that will display the iframe.',
    }),
    url: t.String({ example: null, description: 'The URI of the iframe contents.' }),
    width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The width of the modal window in pixels.',
    }),
  },
  { example: null },
)

export const AppEventOccurrenceSchema = t.Object(
  {
    domain: t.Optional(
      t.String({
        example: null,
        description: 'The domain associated with the event occurrence, represented as a string.',
      }),
    ),
    email: t.Optional(
      t.String({
        example: null,
        description:
          'The email address associated with the event occurrence, represented as a string.',
      }),
    ),
    eventTypeName: t.String({
      example: null,
      description: 'The name of the event type, represented as a string.',
    }),
    extraData: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'An object containing additional data related to the event occurrence.',
        },
      ),
    ),
    id: t.String({
      example: null,
      description: 'The unique identifier for this event occurrence, represented as a string.',
    }),
    objectId: t.Optional(
      t.String({
        example: null,
        description:
          'The unique identifier of the object related to the event, represented as a string.',
      }),
    ),
    objectTypeFullyQualifiedName: t.Optional(
      t.String({
        example: null,
        description:
          'The fully qualified name of the object type associated with the event, represented as a string.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'A map of custom property names to their values, represented as an object with string values.',
    }),
    timelineIFrame: t.Optional(TimelineEventIFrameSchema),
    timestamp: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the event occurred, represented in ISO 8601 format.',
      }),
    ),
    utk: t.Optional(
      t.String({
        example: null,
        description: 'The user token key (utk) associated with the event, represented as a string.',
      }),
    ),
  },
  { example: null },
)

export const DeveloperQualifiedSymbolSchema = t.Object(
  {
    developerSymbol: t.String({
      example: null,
      description:
        "A string representing the developer's unique symbol or identifier within the project. This symbol is used in conjunction with the project name to resolve the fully qualified name of an App Event Type.",
    }),
    projectName: t.String({
      example: null,
      description:
        "The name of the project associated with the developer. It is a string that identifies the project within the developer's scope.",
    }),
  },
  { example: null },
)

export const AppEventResolutionResponseSchema = t.Object(
  {
    developerQualifiedSymbol: DeveloperQualifiedSymbolSchema,
    fullyQualifiedName: t.String({
      example: null,
      description: 'A string representing the fully qualified name of the App Event Type.',
    }),
  },
  { example: null },
)

export const BatchInputAppEventOccurrenceSchema = t.Object(
  {
    inputs: t.Array(AppEventOccurrenceSchema, {
      example: null,
      description:
        'An array of AppEventOccurrence objects, each representing an individual app event occurrence to be included in the batch. This property is required.',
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

export const StandardErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The category of the error.' }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description: 'The context of the error, potentially including occurrence information.',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description: 'An array of ErrorDetail objects providing further information about the error.',
    }),
    id: t.Optional(t.String({ example: null, description: 'The error ID, if any.' })),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'Links to any helpful documentation.',
    }),
    message: t.String({ example: null, description: 'The error message, if any.' }),
    status: t.String({
      example: null,
      description: 'The resulting status of the batch operation.',
    }),
    subCategory: t.Optional(
      t.Object({}, { example: null, description: 'Sub category of the error, if any.' }),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const BatchResponseAppEventOccurrenceSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs that provide additional information about the batch operation.',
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
      t.Date({
        example: null,
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
      }),
    ),
    results: t.Array(AppEventOccurrenceSchema, {
      example: null,
      description:
        'An array of AppEventOccurrence objects representing the results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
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

export const ExternalAppEventResolutionRequestSchema = t.Object(
  {
    developerSymbol: t.String({
      example: null,
      description: 'The developer symbol used to identify the App Event Type. It is a string.',
    }),
    projectName: t.String({
      example: null,
      description: 'The name of the project associated with the App Event Type. It is a string.',
    }),
  },
  { example: null },
)
