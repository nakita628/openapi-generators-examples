import { t } from 'elysia'

export const PublicObjectIdSchema = t.Object(
  { id: t.String({ example: null, description: 'The unique identifier for the public object.' }) },
  { example: null, description: 'Contains the Id of a Public Object' },
)

export const BatchInputPublicObjectIdSchema = t.Object(
  {
    inputs: t.Array(PublicObjectIdSchema, {
      example: null,
      description: 'An array of deal split inputs',
    }),
  },
  { example: null },
)

export const ValueWithTimestampSchema = t.Object(
  {
    sourceId: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the unique identifier of the source.',
      }),
    ),
    sourceLabel: t.Optional(
      t.String({
        example: null,
        description: 'A string providing a human-readable label for the source.',
      }),
    ),
    sourceType: t.String({
      example: null,
      description: 'A string indicating the type of source from which the value originated.',
    }),
    timestamp: t.Date({
      example: null,
      description: 'A string in date-time format indicating when the value was recorded.',
    }),
    updatedByUserId: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'An integer representing the ID of the user who last updated the value.',
      }),
    ),
    value: t.String({
      example: null,
      description: 'A string representing the main value being tracked.',
    }),
  },
  { example: null, description: 'Property model that includes timestamp.' },
)

export const SimplePublicObjectSchema = t.Object(
  {
    archived: t.Boolean({
      example: null,
      description: 'A boolean indicating whether this object is archived.',
    }),
    archivedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when this object was archived, in ISO 8601 format.',
      }),
    ),
    createdAt: t.Date({
      example: null,
      description: 'The date and time when this object was created, in ISO 8601 format.',
    }),
    id: t.String({
      example: null,
      description: 'The unique identifier for this object, represented as a string.',
    }),
    objectWriteTraceId: t.Optional(
      t.String({
        example: null,
        description: 'A string identifier used for tracing write operations on this object.',
      }),
    ),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'A map of property names to their values, where each value is a string.',
    }),
    propertiesWithHistory: t.Optional(
      t.Record(t.String(), t.Array(ValueWithTimestampSchema, { example: null }), {
        example: null,
        description:
          'A map of property names to arrays of historical values, each containing a value and its associated timestamp.',
      }),
    ),
    updatedAt: t.Date({
      example: null,
      description: 'The date and time when this object was last updated, in ISO 8601 format.',
    }),
    url: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL associated with this object.',
      }),
    ),
  },
  { example: null, description: 'A simple public object.' },
)

export const DealToDealSplitsSchema = t.Object(
  {
    id: t.String({
      example: null,
      description: 'The unique identifier for the deal associated with the deal splits.',
    }),
    splits: t.Array(SimplePublicObjectSchema, {
      example: null,
      description:
        'An array of deal split objects, each representing a portion of the deal assigned to an owner.',
    }),
  },
  { example: null },
)

export const BatchResponseDealToDealSplitsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description:
        'The timestamp indicating when the batch operation was completed, in date-time format.',
    }),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs for additional resources or documentation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The timestamp indicating when the batch operation was requested, in date-time format.',
      }),
    ),
    results: t.Array(DealToDealSplitsSchema, {
      example: null,
      description:
        'An array of deal-to-deal split objects representing the results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description:
        'The timestamp indicating when the batch operation started, in date-time format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
      default: undefined,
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
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description: 'Context about the error condition',
    }),
    errors: t.Array(ErrorDetailSchema, {
      example: null,
      description:
        'An array of ErrorDetail objects that provide further information about the error.',
    }),
    id: t.Optional(t.String({ example: null, description: 'The id of the error' })),
    links: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
    }),
    message: t.String({ example: null, description: 'The error message' }),
    status: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.Object(
        {},
        {
          example: null,
          description: 'A specific category that contains more specific detail about the error',
        },
      ),
    ),
  },
  { example: null, description: 'Ye olde error' },
)

export const BatchResponseDealToDealSplitsWithErrorsSchema = t.Object(
  {
    completedAt: t.Date({
      example: null,
      description:
        'The timestamp indicating when the batch operation was completed, in date-time format.',
    }),
    errors: t.Optional(
      t.Array(StandardErrorSchema, {
        example: null,
        description:
          'An array of error objects detailing the errors that occurred during the batch operation.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs for additional resources or documentation.',
      }),
    ),
    numErrors: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: null,
        description: 'The total number of errors encountered during the batch operation.',
      }),
    ),
    requestedAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The timestamp indicating when the batch operation was requested, in date-time format.',
      }),
    ),
    results: t.Array(DealToDealSplitsSchema, {
      example: null,
      description:
        'An array of deal-to-deal split objects representing the results of the batch operation.',
    }),
    startedAt: t.Date({
      example: null,
      description:
        'The timestamp indicating when the batch operation started, in date-time format.',
    }),
    status: t.UnionEnum(['CANCELED', 'COMPLETE', 'PENDING', 'PROCESSING'], {
      example: null,
      description:
        'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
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

export const PublicDealSplitInputSchema = t.Object(
  {
    ownerId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The unique identifier of the owner receiving the deal split.',
    }),
    percentage: t.Number({
      example: null,
      description:
        'The portion of the deal assigned to the owner, expressed as a percentage. The total percentage for all splits in a deal must sum up to 1.0 (100%) and can have up to 8 decimal places.',
    }),
  },
  { example: null },
)

export const PublicDealSplitsCreateRequestSchema = t.Object(
  {
    id: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the deal.',
    }),
    splits: t.Array(PublicDealSplitInputSchema, {
      example: null,
      description:
        'An array of deal split inputs, each containing an owner ID and a percentage of the deal split.',
    }),
  },
  { example: null },
)

export const PublicDealSplitsBatchCreateRequestSchema = t.Object(
  {
    inputs: t.Array(PublicDealSplitsCreateRequestSchema, {
      example: null,
      description: 'An array of deal split inputs',
    }),
  },
  { example: null },
)
