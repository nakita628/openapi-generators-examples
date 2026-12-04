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

export const PublicObjectIdSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the public object.',
      examples: [null],
    }),
  },
  { ref: 'PublicObjectId', description: 'Contains the Id of a Public Object', examples: [null] },
)

export type PublicObjectId = Static<typeof PublicObjectIdSchema>

export const BatchInputPublicObjectIdSchema = Type.Object(
  {
    inputs: Type.Array(PublicObjectIdSchema, {
      description: 'An array of deal split inputs',
      examples: [null],
    }),
  },
  { ref: 'BatchInputPublicObjectId', examples: [null] },
)

export type BatchInputPublicObjectId = Static<typeof BatchInputPublicObjectIdSchema>

export const ValueWithTimestampSchema = Type.Object(
  {
    sourceId: Type.Optional(
      Type.String({
        description: 'A string representing the unique identifier of the source.',
        examples: [null],
      }),
    ),
    sourceLabel: Type.Optional(
      Type.String({
        description: 'A string providing a human-readable label for the source.',
        examples: [null],
      }),
    ),
    sourceType: Type.String({
      description: 'A string indicating the type of source from which the value originated.',
      examples: [null],
    }),
    timestamp: Type.String({
      format: 'date-time',
      description: 'A string in date-time format indicating when the value was recorded.',
      examples: [null],
    }),
    updatedByUserId: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'An integer representing the ID of the user who last updated the value.',
        examples: [null],
      }),
    ),
    value: Type.String({
      description: 'A string representing the main value being tracked.',
      examples: [null],
    }),
  },
  {
    ref: 'ValueWithTimestamp',
    description: 'Property model that includes timestamp.',
    examples: [null],
  },
)

export type ValueWithTimestamp = Static<typeof ValueWithTimestampSchema>

export const SimplePublicObjectSchema = Type.Object(
  {
    archived: Type.Boolean({
      description: 'A boolean indicating whether this object is archived.',
      examples: [null],
    }),
    archivedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when this object was archived, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    createdAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this object was created, in ISO 8601 format.',
      examples: [null],
    }),
    id: Type.String({
      description: 'The unique identifier for this object, represented as a string.',
      examples: [null],
    }),
    objectWriteTraceId: Type.Optional(
      Type.String({
        description: 'A string identifier used for tracing write operations on this object.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'A map of property names to their values, where each value is a string.',
      examples: [null],
    }),
    propertiesWithHistory: Type.Optional(
      Type.Record(Type.String(), Type.Array(ValueWithTimestampSchema, { examples: [null] }), {
        description:
          'A map of property names to arrays of historical values, each containing a value and its associated timestamp.',
        examples: [null],
      }),
    ),
    updatedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when this object was last updated, in ISO 8601 format.',
      examples: [null],
    }),
    url: Type.Optional(
      Type.String({
        description: 'A string representing the URL associated with this object.',
        examples: [null],
      }),
    ),
  },
  { ref: 'SimplePublicObject', description: 'A simple public object.', examples: [null] },
)

export type SimplePublicObject = Static<typeof SimplePublicObjectSchema>

export const DealToDealSplitsSchema = Type.Object(
  {
    id: Type.String({
      description: 'The unique identifier for the deal associated with the deal splits.',
      examples: [null],
    }),
    splits: Type.Array(SimplePublicObjectSchema, {
      description:
        'An array of deal split objects, each representing a portion of the deal assigned to an owner.',
      examples: [null],
    }),
  },
  { ref: 'DealToDealSplits', examples: [null] },
)

export type DealToDealSplits = Static<typeof DealToDealSplitsSchema>

export const BatchResponseDealToDealSplitsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description:
        'The timestamp indicating when the batch operation was completed, in date-time format.',
      examples: [null],
    }),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs for additional resources or documentation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp indicating when the batch operation was requested, in date-time format.',
        examples: [null],
      }),
    ),
    results: Type.Array(DealToDealSplitsSchema, {
      description:
        'An array of deal-to-deal split objects representing the results of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description:
        'The timestamp indicating when the batch operation started, in date-time format.',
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
          'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseDealToDealSplits', examples: [null] },
)

export type BatchResponseDealToDealSplits = Static<typeof BatchResponseDealToDealSplitsSchema>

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
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      { description: 'Context about the error condition', examples: [null] },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description:
        'An array of ErrorDetail objects that provide further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(Type.String({ description: 'The id of the error', examples: [null] })),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      examples: [null],
    }),
    message: Type.String({ description: 'The error message', examples: [null] }),
    status: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object(
        {},
        {
          description: 'A specific category that contains more specific detail about the error',
          examples: [null],
        },
      ),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const BatchResponseDealToDealSplitsWithErrorsSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description:
        'The timestamp indicating when the batch operation was completed, in date-time format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of error objects detailing the errors that occurred during the batch operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs for additional resources or documentation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The total number of errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The timestamp indicating when the batch operation was requested, in date-time format.',
        examples: [null],
      }),
    ),
    results: Type.Array(DealToDealSplitsSchema, {
      description:
        'An array of deal-to-deal split objects representing the results of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description:
        'The timestamp indicating when the batch operation started, in date-time format.',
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
          'The current status of the batch operation, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseDealToDealSplitsWithErrors', examples: [null] },
)

export type BatchResponseDealToDealSplitsWithErrors = Static<
  typeof BatchResponseDealToDealSplitsWithErrorsSchema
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

export const PublicDealSplitInputSchema = Type.Object(
  {
    ownerId: Type.Integer({
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The unique identifier of the owner receiving the deal split.',
      examples: [null],
    }),
    percentage: Type.Number({
      description:
        'The portion of the deal assigned to the owner, expressed as a percentage. The total percentage for all splits in a deal must sum up to 1.0 (100%) and can have up to 8 decimal places.',
      examples: [null],
    }),
  },
  { ref: 'PublicDealSplitInput', examples: [null] },
)

export type PublicDealSplitInput = Static<typeof PublicDealSplitInputSchema>

export const PublicDealSplitsCreateRequestSchema = Type.Object(
  {
    id: Type.Integer({ description: 'The unique identifier for the deal.', examples: [null] }),
    splits: Type.Array(PublicDealSplitInputSchema, {
      description:
        'An array of deal split inputs, each containing an owner ID and a percentage of the deal split.',
      examples: [null],
    }),
  },
  { ref: 'PublicDealSplitsCreateRequest', examples: [null] },
)

export type PublicDealSplitsCreateRequest = Static<typeof PublicDealSplitsCreateRequestSchema>

export const PublicDealSplitsBatchCreateRequestSchema = Type.Object(
  {
    inputs: Type.Array(PublicDealSplitsCreateRequestSchema, {
      description: 'An array of deal split inputs',
      examples: [null],
    }),
  },
  { ref: 'PublicDealSplitsBatchCreateRequest', examples: [null] },
)

export type PublicDealSplitsBatchCreateRequest = Static<
  typeof PublicDealSplitsBatchCreateRequestSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'crm.objects.deal_splits.read': '', 'crm.objects.deal_splits.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'crm.objects.deal_splits.read': { portal: ['public', 'private'], developer: false },
    'crm.objects.deal_splits.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
