import { t } from 'elysia'

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail.' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description:
          'Context about the error condition, represented as an object where each key is a context name and the value is an array of strings providing additional details.',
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
        'A human readable message describing the error along with remediation steps where appropriate. This is a required property.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error.',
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
    category: t.String({
      example: null,
      description: 'The error category, represented as a string.',
    }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description:
          'An object providing context about the error condition, with additional properties as arrays of strings.',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request, represented as a UUID. This should be included with any error reports or support tickets.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'An array providing further information about the error, where each item is an ErrorDetail object.',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string properties.',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description:
          'A specific category that contains more detailed information about the error, represented as a string.',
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

export const PublicTaskSeriesSchema = t.Object(
  {
    repeatInterval: t.Optional(
      t.String({
        example: 'RRULE:FREQ=WEEKLY;BYDAY=MO,WE,FR',
        description: 'The recurrence schedule as a standards-compliant RFC-5545 RRULE string.',
      }),
    ),
    repeatStatus: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the current status of the task series repetition.',
      }),
    ),
    startsAt: t.Optional(
      t.Date({
        example: null,
        description:
          'The date and time when the task series is scheduled to start, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)

export const PublicTaskSeriesResponseSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the task series was created, in ISO 8601 format.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'The unique identifier for the task series, represented as a string.',
    }),
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description: 'A map of custom property names to their values, where each value is a string.',
    }),
    series: PublicTaskSeriesSchema,
    updatedAt: t.Optional(
      t.Date({
        example: null,
        description: 'The date and time when the task series was last updated, in ISO 8601 format.',
      }),
    ),
  },
  { example: null },
)

export const StartTaskSeriesBodySchema = t.Object(
  {
    properties: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'A map of additional property names to their values, represented as a string-to-string object.',
    }),
    series: PublicTaskSeriesSchema,
    taskId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the task, represented as an integer in int64 format.',
    }),
  },
  { example: null },
)

export const UpdateTaskSeriesBodySchema = t.Object(
  {
    properties: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of additional property names to their values, represented as key-value pairs where both keys and values are strings.',
      }),
    ),
    series: t.Optional(PublicTaskSeriesSchema),
  },
  { example: null },
)
