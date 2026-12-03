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

export const TimelineEventIFrameSchema = Type.Object(
  {
    headerLabel: Type.String({
      description: 'The label of the modal window that displays the iframe contents.',
      examples: [null],
    }),
    height: Type.Integer({
      description: 'The height of the modal window in pixels.',
      examples: [null],
    }),
    linkLabel: Type.String({
      description: 'The text displaying the link that will display the iframe.',
      examples: [null],
    }),
    url: Type.String({ description: 'The URI of the iframe contents.', examples: [null] }),
    width: Type.Integer({
      description: 'The width of the modal window in pixels.',
      examples: [null],
    }),
  },
  { ref: 'TimelineEventIFrame', examples: [null] },
)

export type TimelineEventIFrame = Static<typeof TimelineEventIFrameSchema>

export const AppEventOccurrenceSchema = Type.Object(
  {
    domain: Type.Optional(
      Type.String({
        description: 'The domain associated with the event occurrence, represented as a string.',
        examples: [null],
      }),
    ),
    email: Type.Optional(
      Type.String({
        description:
          'The email address associated with the event occurrence, represented as a string.',
        examples: [null],
      }),
    ),
    eventTypeName: Type.String({
      description: 'The name of the event type, represented as a string.',
      examples: [null],
    }),
    extraData: Type.Optional(
      Type.Object(
        {},
        {
          description: 'An object containing additional data related to the event occurrence.',
          examples: [null],
        },
      ),
    ),
    id: Type.String({
      description: 'The unique identifier for this event occurrence, represented as a string.',
      examples: [null],
    }),
    objectId: Type.Optional(
      Type.String({
        description:
          'The unique identifier of the object related to the event, represented as a string.',
        examples: [null],
      }),
    ),
    objectTypeFullyQualifiedName: Type.Optional(
      Type.String({
        description:
          'The fully qualified name of the object type associated with the event, represented as a string.',
        examples: [null],
      }),
    ),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'A map of custom property names to their values, represented as an object with string values.',
      examples: [null],
    }),
    timelineIFrame: Type.Optional(TimelineEventIFrameSchema),
    timestamp: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the event occurred, represented in ISO 8601 format.',
        examples: [null],
      }),
    ),
    utk: Type.Optional(
      Type.String({
        description: 'The user token key (utk) associated with the event, represented as a string.',
        examples: [null],
      }),
    ),
  },
  { ref: 'AppEventOccurrence', examples: [null] },
)

export type AppEventOccurrence = Static<typeof AppEventOccurrenceSchema>

export const DeveloperQualifiedSymbolSchema = Type.Object(
  {
    developerSymbol: Type.String({
      description:
        "A string representing the developer's unique symbol or identifier within the project. This symbol is used in conjunction with the project name to resolve the fully qualified name of an App Event Type.",
      examples: [null],
    }),
    projectName: Type.String({
      description:
        "The name of the project associated with the developer. It is a string that identifies the project within the developer's scope.",
      examples: [null],
    }),
  },
  { ref: 'DeveloperQualifiedSymbol', examples: [null] },
)

export type DeveloperQualifiedSymbol = Static<typeof DeveloperQualifiedSymbolSchema>

export const AppEventResolutionResponseSchema = Type.Object(
  {
    developerQualifiedSymbol: DeveloperQualifiedSymbolSchema,
    fullyQualifiedName: Type.String({
      description: 'A string representing the fully qualified name of the App Event Type.',
      examples: [null],
    }),
  },
  { ref: 'AppEventResolutionResponse', examples: [null] },
)

export type AppEventResolutionResponse = Static<typeof AppEventResolutionResponseSchema>

export const BatchInputAppEventOccurrenceSchema = Type.Object(
  {
    inputs: Type.Array(AppEventOccurrenceSchema, {
      description:
        'An array of AppEventOccurrence objects, each representing an individual app event occurrence to be included in the batch. This property is required.',
      examples: [null],
    }),
  },
  { ref: 'BatchInputAppEventOccurrence', examples: [null] },
)

export type BatchInputAppEventOccurrence = Static<typeof BatchInputAppEventOccurrenceSchema>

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
    category: Type.String({ description: 'The category of the error.', examples: [null] }),
    context: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description: 'The context of the error, potentially including occurrence information.',
        examples: [null],
      },
    ),
    errors: Type.Array(ErrorDetailSchema, {
      description: 'An array of ErrorDetail objects providing further information about the error.',
      examples: [null],
    }),
    id: Type.Optional(Type.String({ description: 'The error ID, if any.', examples: [null] })),
    links: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description: 'Links to any helpful documentation.',
      examples: [null],
    }),
    message: Type.String({ description: 'The error message, if any.', examples: [null] }),
    status: Type.String({
      description: 'The resulting status of the batch operation.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.Object({}, { description: 'Sub category of the error, if any.', examples: [null] }),
    ),
  },
  { ref: 'StandardError', description: 'Ye olde error', examples: [null] },
)

export type StandardError = Static<typeof StandardErrorSchema>

export const BatchResponseAppEventOccurrenceSchema = Type.Object(
  {
    completedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation was completed, in ISO 8601 format.',
      examples: [null],
    }),
    errors: Type.Optional(
      Type.Array(StandardErrorSchema, {
        description:
          'An array of StandardError objects detailing any errors that occurred during the batch operation.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs that provide additional information about the batch operation.',
        examples: [null],
      }),
    ),
    numErrors: Type.Optional(
      Type.Integer({
        description: 'The number of errors encountered during the batch operation.',
        examples: [null],
      }),
    ),
    requestedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'The date and time when the batch operation was requested, in ISO 8601 format.',
        examples: [null],
      }),
    ),
    results: Type.Array(AppEventOccurrenceSchema, {
      description:
        'An array of AppEventOccurrence objects representing the results of the batch operation.',
      examples: [null],
    }),
    startedAt: Type.String({
      format: 'date-time',
      description: 'The date and time when the batch operation started, in ISO 8601 format.',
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
          "The current status of the batch operation. Valid values include 'PENDING', 'PROCESSING', 'CANCELED', and 'COMPLETE'.",
        examples: [null],
      },
    ),
  },
  { ref: 'BatchResponseAppEventOccurrence', examples: [null] },
)

export type BatchResponseAppEventOccurrence = Static<typeof BatchResponseAppEventOccurrenceSchema>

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

export const ExternalAppEventResolutionRequestSchema = Type.Object(
  {
    developerSymbol: Type.String({
      description: 'The developer symbol used to identify the App Event Type. It is a string.',
      examples: [null],
    }),
    projectName: Type.String({
      description: 'The name of the project associated with the App Event Type. It is a string.',
      examples: [null],
    }),
  },
  { ref: 'ExternalAppEventResolutionRequest', examples: [null] },
)

export type ExternalAppEventResolutionRequest = Static<
  typeof ExternalAppEventResolutionRequestSchema
>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'crm.objects.companies.highly_sensitive.write.v2': '',
        'crm.objects.companies.sensitive.write.v2': '',
        'crm.objects.companies.write': '',
        'crm.objects.contacts.highly_sensitive.write.v2': '',
        'crm.objects.contacts.sensitive.write.v2': '',
        'crm.objects.contacts.write': '',
        'crm.objects.deals.highly_sensitive.write.v2': '',
        'crm.objects.deals.sensitive.write.v2': '',
        'crm.objects.deals.write': '',
        'crm.objects.tickets.highly_sensitive.write': '',
        'crm.objects.tickets.sensitive.write': '',
        'crm.objects.tickets.write': '',
        'crm.schemas.companies.write': '',
        'crm.schemas.contacts.write': '',
        'crm.schemas.deals.write': '',
        'crm.schemas.tickets.write': '',
        'tickets.highly_sensitive.v2': '',
        'tickets.sensitive.v2': '',
        'timeline.write': '',
      },
    },
  },
  'x-hubspot-app-availability': {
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
    'crm.objects.deals.highly_sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.sensitive.write.v2': { portal: ['private'], developer: false },
    'crm.objects.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.objects.tickets.highly_sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.sensitive.write': { user: ['public', 'private'], developer: false },
    'crm.objects.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.companies.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.contacts.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.deals.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'crm.schemas.tickets.write': {
      portal: ['public', 'private'],
      user: ['public', 'private'],
      developer: false,
    },
    'tickets.highly_sensitive.v2': { portal: ['private'], developer: false },
    'tickets.sensitive.v2': { portal: ['private'], developer: false },
    'timeline.write': { portal: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
