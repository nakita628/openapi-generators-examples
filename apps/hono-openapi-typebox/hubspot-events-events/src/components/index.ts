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

export const NextPageSchema = Type.Object(
  {
    after: Type.String({
      description:
        'The cursor token to pass as the after query parameter to retrieve the next page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description:
          'The full URL of the next page of results, with the after cursor token included as a query parameter.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'NextPage',
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
    examples: [null],
  },
)

export type NextPage = Static<typeof NextPageSchema>

export const PreviousPageSchema = Type.Object(
  {
    before: Type.String({
      description:
        'The cursor token to pass as the before query parameter to retrieve the previous page of results.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description:
          'The full URL of the previous page of results, with the before cursor token included as a query parameter.',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'PreviousPage',
    description:
      'specifies the paging information needed to retrieve the previous set of results in a paginated API response',
    examples: [null],
  },
)

export type PreviousPage = Static<typeof PreviousPageSchema>

export const PagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema), prev: Type.Optional(PreviousPageSchema) },
  {
    ref: 'Paging',
    description:
      'Represents the pagination information for navigating through a list of results in the API. It provides details on how to access the previous or next set of results.',
    examples: [null],
  },
)

export type Paging = Static<typeof PagingSchema>

export const ExternalUnifiedEventSchema = Type.Object(
  {
    eventType: Type.String({
      description:
        'The format of the `eventType` string is `ae{appId}_{eventTypeLabel}`, `pe{portalId}_{eventTypeLabel}`, or just `e_{eventTypeLabel}` for HubSpot events.',
      examples: [null],
    }),
    id: Type.String({ description: 'A unique identifier for the event.', examples: [null] }),
    objectId: Type.String({
      description: 'The objectId of the object which did the event.',
      examples: [null],
    }),
    objectType: Type.String({
      description: 'The objectType for the object which did the event.',
      examples: [null],
    }),
    occurredAt: Type.String({
      format: 'date-time',
      description: 'An ISO 8601 timestamp when the event occurred.',
      examples: [null],
    }),
    properties: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'A key-value map of event-specific properties. The available properties depend on the event type definition.',
      examples: [null],
    }),
  },
  { ref: 'ExternalUnifiedEvent', examples: [null] },
)

export type ExternalUnifiedEvent = Static<typeof ExternalUnifiedEventSchema>

export const CollectionResponseExternalUnifiedEventSchema = Type.Object(
  {
    paging: Type.Optional(PagingSchema),
    results: Type.Array(ExternalUnifiedEventSchema, {
      description:
        'An array of ExternalUnifiedEvent objects, each representing an individual event with its associated details.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponseExternalUnifiedEvent', examples: [null] },
)

export type CollectionResponseExternalUnifiedEvent = Static<
  typeof CollectionResponseExternalUnifiedEventSchema
>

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

export const VisibleExternalEventTypeNamesSchema = Type.Object(
  {
    eventTypes: Type.Array(Type.String({ examples: [null] }), {
      description: 'List of event type names.',
      examples: [null],
    }),
  },
  { ref: 'VisibleExternalEventTypeNames', examples: [null] },
)

export type VisibleExternalEventTypeNames = Static<typeof VisibleExternalEventTypeNamesSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { oauth: '' },
    },
  },
  'x-hubspot-app-availability': {
    oauth: { portal: ['public', 'private'], user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
