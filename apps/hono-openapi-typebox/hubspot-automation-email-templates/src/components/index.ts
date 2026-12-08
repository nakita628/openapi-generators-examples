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
        'A string that serves as the paging cursor token, indicating the position after the last successfully read resource.',
      examples: [null],
    }),
    link: Type.Optional(
      Type.String({
        description: 'A string representing the URL link to the next page of results.',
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

export const ForwardPagingSchema = Type.Object(
  { next: Type.Optional(NextPageSchema) },
  {
    ref: 'ForwardPaging',
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
    examples: [null],
  },
)

export type ForwardPaging = Static<typeof ForwardPagingSchema>

export const PublicFolderSchema = Type.Object(
  {
    createdAt: Type.Optional(
      Type.Integer({
        description:
          'The timestamp indicating when the folder was created, represented as an integer in int64 format.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier for the folder, represented as a string.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'The name of the folder, represented as a string.',
        examples: [null],
      }),
    ),
    updatedAt: Type.Optional(
      Type.Integer({
        description:
          'The timestamp indicating when the folder was last updated, represented as an integer in int64 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicFolder', examples: [null] },
)

export type PublicFolder = Static<typeof PublicFolderSchema>

export const CollectionResponsePublicFolderForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicFolderSchema, {
      description:
        'An array of PublicFolder objects, each representing a folder containing email templates.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicFolderForwardPaging', examples: [null] },
)

export type CollectionResponsePublicFolderForwardPaging = Static<
  typeof CollectionResponsePublicFolderForwardPagingSchema
>

export const PublicTemplateSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({
        description: 'The content of the email template, represented as a string.',
        examples: [null],
      }),
    ),
    createdAt: Type.Optional(
      Type.Integer({
        description:
          'The timestamp indicating when the email template was created, represented as an integer in int64 format.',
        examples: [null],
      }),
    ),
    folderId: Type.Optional(
      Type.String({
        description:
          'The identifier of the folder where the email template is stored, represented as a string.',
        examples: [null],
      }),
    ),
    id: Type.String({
      description: 'The unique identifier for the email template, represented as a string.',
      examples: [null],
    }),
    name: Type.Optional(
      Type.String({
        description: 'The name of the email template, represented as a string.',
        examples: [null],
      }),
    ),
    ownerId: Type.Optional(
      Type.String({
        description: 'The identifier of the owner of the email template, represented as a string.',
        examples: [null],
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description: 'The subject line of the email template, represented as a string.',
        examples: [null],
      }),
    ),
    updatedAt: Type.Optional(
      Type.Integer({
        description:
          'The timestamp indicating when the email template was last updated, represented as an integer in int64 format.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicTemplate', examples: [null] },
)

export type PublicTemplate = Static<typeof PublicTemplateSchema>

export const CollectionResponsePublicTemplateForwardPagingSchema = Type.Object(
  {
    paging: Type.Optional(ForwardPagingSchema),
    results: Type.Array(PublicTemplateSchema, {
      description:
        'An array of public templates. Each item in the array is an object representing a template with properties such as id, name, subject, body, folderId, ownerId, createdAt, and updatedAt.',
      examples: [null],
    }),
  },
  { ref: 'CollectionResponsePublicTemplateForwardPaging', examples: [null] },
)

export type CollectionResponsePublicTemplateForwardPaging = Static<
  typeof CollectionResponsePublicTemplateForwardPagingSchema
>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail.',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'Context about the error condition, represented as an object where each key is a context name and the value is an array of strings providing additional details.',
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
        'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error.',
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
    category: Type.String({
      description: 'The error category, represented as a string.',
      examples: [null],
    }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description:
            'An object providing context about the error condition, with additional properties as arrays of strings.',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request, formatted as a UUID. Include this value with any error reports or support tickets.',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string properties.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description:
          'A specific category that contains more specific detail about the error, represented as a string.',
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

export const PublicTemplateInputSchema = Type.Object(
  {
    body: Type.String({
      description:
        'The main content of the email template. This is a required field and must be a string.',
      examples: [null],
    }),
    folderId: Type.Optional(
      Type.String({
        description:
          'The identifier of the folder in which the template is stored. This is an optional field and must be a string if provided.',
        examples: [null],
      }),
    ),
    name: Type.String({
      description: 'The name of the email template. This is a required field and must be a string.',
      examples: [null],
    }),
    subject: Type.Optional(
      Type.String({
        description:
          'The subject line of the email template. This is an optional field and must be a string if provided.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicTemplateInput', examples: [null] },
)

export type PublicTemplateInput = Static<typeof PublicTemplateInputSchema>

export const PublicTemplateUpdateSchema = Type.Object(
  {
    body: Type.Optional(
      Type.String({
        description: 'An object representing the body content of the email template.',
        examples: [null],
      }),
    ),
    folderId: Type.Optional(
      Type.String({
        description:
          'An object representing the identifier of the folder where the email template is stored.',
        examples: [null],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'An object representing the name of the email template.',
        examples: [null],
      }),
    ),
    subject: Type.Optional(
      Type.String({
        description: 'An object representing the subject line of the email template.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicTemplateUpdate', examples: [null] },
)

export type PublicTemplateUpdate = Static<typeof PublicTemplateUpdateSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: { 'automation.email_templates.read': '', 'automation.email_templates.write': '' },
    },
  },
  'x-hubspot-app-availability': {
    'automation.email_templates.read': { user: ['public', 'private'], developer: false },
    'automation.email_templates.write': { user: ['public', 'private'], developer: false },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
