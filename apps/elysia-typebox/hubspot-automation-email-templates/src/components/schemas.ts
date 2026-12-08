import { t } from 'elysia'

export const NextPageSchema = t.Object(
  {
    after: t.String({
      example: null,
      description:
        'A string that serves as the paging cursor token, indicating the position after the last successfully read resource.',
    }),
    link: t.Optional(
      t.String({
        example: null,
        description: 'A string representing the URL link to the next page of results.',
      }),
    ),
  },
  {
    example: null,
    description:
      'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
  },
)

export const ForwardPagingSchema = t.Object(
  { next: t.Optional(NextPageSchema) },
  {
    example: null,
    description:
      'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
  },
)

export const PublicFolderSchema = t.Object(
  {
    createdAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The timestamp indicating when the folder was created, represented as an integer in int64 format.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'The unique identifier for the folder, represented as a string.',
    }),
    name: t.Optional(
      t.String({ example: null, description: 'The name of the folder, represented as a string.' }),
    ),
    updatedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The timestamp indicating when the folder was last updated, represented as an integer in int64 format.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponsePublicFolderForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicFolderSchema, {
      example: null,
      description:
        'An array of PublicFolder objects, each representing a folder containing email templates.',
    }),
  },
  { example: null },
)

export const PublicTemplateSchema = t.Object(
  {
    body: t.Optional(
      t.String({
        example: null,
        description: 'The content of the email template, represented as a string.',
      }),
    ),
    createdAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The timestamp indicating when the email template was created, represented as an integer in int64 format.',
      }),
    ),
    folderId: t.Optional(
      t.String({
        example: null,
        description:
          'The identifier of the folder where the email template is stored, represented as a string.',
      }),
    ),
    id: t.String({
      example: null,
      description: 'The unique identifier for the email template, represented as a string.',
    }),
    name: t.Optional(
      t.String({
        example: null,
        description: 'The name of the email template, represented as a string.',
      }),
    ),
    ownerId: t.Optional(
      t.String({
        example: null,
        description: 'The identifier of the owner of the email template, represented as a string.',
      }),
    ),
    subject: t.Optional(
      t.String({
        example: null,
        description: 'The subject line of the email template, represented as a string.',
      }),
    ),
    updatedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The timestamp indicating when the email template was last updated, represented as an integer in int64 format.',
      }),
    ),
  },
  { example: null },
)

export const CollectionResponsePublicTemplateForwardPagingSchema = t.Object(
  {
    paging: t.Optional(ForwardPagingSchema),
    results: t.Array(PublicTemplateSchema, {
      example: null,
      description:
        'An array of public templates. Each item in the array is an object representing a template with properties such as id, name, subject, body, folderId, ownerId, createdAt, and updatedAt.',
    }),
  },
  { example: null },
)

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
        'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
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
        'A unique identifier for the request, formatted as a UUID. Include this value with any error reports or support tickets.',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description:
          'An array providing further information about the error, with each item being an ErrorDetail object.',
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
          'A specific category that contains more specific detail about the error, represented as a string.',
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

export const PublicTemplateInputSchema = t.Object(
  {
    body: t.String({
      example: null,
      description:
        'The main content of the email template. This is a required field and must be a string.',
    }),
    folderId: t.Optional(
      t.String({
        example: null,
        description:
          'The identifier of the folder in which the template is stored. This is an optional field and must be a string if provided.',
      }),
    ),
    name: t.String({
      example: null,
      description: 'The name of the email template. This is a required field and must be a string.',
    }),
    subject: t.Optional(
      t.String({
        example: null,
        description:
          'The subject line of the email template. This is an optional field and must be a string if provided.',
      }),
    ),
  },
  { example: null },
)

export const PublicTemplateUpdateSchema = t.Object(
  {
    body: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the body content of the email template.',
      }),
    ),
    folderId: t.Optional(
      t.String({
        example: null,
        description:
          'An object representing the identifier of the folder where the email template is stored.',
      }),
    ),
    name: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the name of the email template.',
      }),
    ),
    subject: t.Optional(
      t.String({
        example: null,
        description: 'An object representing the subject line of the email template.',
      }),
    ),
  },
  { example: null },
)
