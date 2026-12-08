import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const NextPageSchema = type({
  after: type('string').describe(
    'A string that serves as the paging cursor token, indicating the position after the last successfully read resource.',
  ),
  'link?': type('string').describe(
    'A string representing the URL link to the next page of results.',
  ),
}).describe(
  'Specifies the paging information needed to retrieve the next set of results in a paginated API response',
)

export type NextPage = typeof NextPageSchema.infer

export const ForwardPagingSchema = type({ 'next?': NextPageSchema }).describe(
  'Paging information for forward-only pagination. Contains the next page reference when more results are available; omitted or empty on the last page.',
)

export type ForwardPaging = typeof ForwardPagingSchema.infer

export const PublicFolderSchema = type({
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The timestamp indicating when the folder was created, represented as an integer in int64 format.',
    ),
  id: type('string').describe('The unique identifier for the folder, represented as a string.'),
  'name?': type('string').describe('The name of the folder, represented as a string.'),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The timestamp indicating when the folder was last updated, represented as an integer in int64 format.',
    ),
})

export type PublicFolder = typeof PublicFolderSchema.infer

export const CollectionResponsePublicFolderForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PublicFolderSchema)
    .array()
    .describe(
      'An array of PublicFolder objects, each representing a folder containing email templates.',
    ),
})

export type CollectionResponsePublicFolderForwardPaging =
  typeof CollectionResponsePublicFolderForwardPagingSchema.infer

export const PublicTemplateSchema = type({
  'body?': type('string').describe('The content of the email template, represented as a string.'),
  'createdAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The timestamp indicating when the email template was created, represented as an integer in int64 format.',
    ),
  'folderId?': type('string').describe(
    'The identifier of the folder where the email template is stored, represented as a string.',
  ),
  id: type('string').describe(
    'The unique identifier for the email template, represented as a string.',
  ),
  'name?': type('string').describe('The name of the email template, represented as a string.'),
  'ownerId?': type('string').describe(
    'The identifier of the owner of the email template, represented as a string.',
  ),
  'subject?': type('string').describe(
    'The subject line of the email template, represented as a string.',
  ),
  'updatedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The timestamp indicating when the email template was last updated, represented as an integer in int64 format.',
    ),
})

export type PublicTemplate = typeof PublicTemplateSchema.infer

export const CollectionResponsePublicTemplateForwardPagingSchema = type({
  'paging?': ForwardPagingSchema,
  results: type(PublicTemplateSchema)
    .array()
    .describe(
      'An array of public templates. Each item in the array is an object representing a template with properties such as id, name, subject, body, folderId, ownerId, createdAt, and updatedAt.',
    ),
})

export type CollectionResponsePublicTemplateForwardPaging =
  typeof CollectionResponsePublicTemplateForwardPagingSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'Context about the error condition, represented as an object where each key is a context name and the value is an array of strings providing additional details.',
  ),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. This is a required field.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error.',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category, represented as a string.'),
  'context?': type({ '[string]': 'string[]' }).describe(
    'An object providing context about the error condition, with additional properties as arrays of strings.',
  ),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request, formatted as a UUID. Include this value with any error reports or support tickets.',
  ),
  'errors?': type(ErrorDetailSchema)
    .array()
    .describe(
      'An array providing further information about the error, with each item being an ErrorDetail object.',
    ),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps, represented as an object with string properties.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate. It is a string.',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error, represented as a string.',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const PublicTemplateInputSchema = type({
  body: type('string').describe(
    'The main content of the email template. This is a required field and must be a string.',
  ),
  'folderId?': type('string').describe(
    'The identifier of the folder in which the template is stored. This is an optional field and must be a string if provided.',
  ),
  name: type('string').describe(
    'The name of the email template. This is a required field and must be a string.',
  ),
  'subject?': type('string').describe(
    'The subject line of the email template. This is an optional field and must be a string if provided.',
  ),
})

export type PublicTemplateInput = typeof PublicTemplateInputSchema.infer

export const PublicTemplateUpdateSchema = type({
  'body?': type('string').describe(
    'An object representing the body content of the email template.',
  ),
  'folderId?': type('string').describe(
    'An object representing the identifier of the folder where the email template is stored.',
  ),
  'name?': type('string').describe('An object representing the name of the email template.'),
  'subject?': type('string').describe(
    'An object representing the subject line of the email template.',
  ),
})

export type PublicTemplateUpdate = typeof PublicTemplateUpdateSchema.infer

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
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getAutomationEmailTemplates202609Handler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicTemplateForwardPagingSchema['~standard'] },
})

export const postAutomationEmailTemplates202609Handler = defineHandler({
  json: { '~standard': PublicTemplateInputSchema['~standard'] },
  response: { '~standard': PublicTemplateSchema['~standard'] },
})

export const getAutomationEmailTemplates202609FoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'after?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': CollectionResponsePublicFolderForwardPagingSchema['~standard'] },
})

export const getAutomationEmailTemplates202609TemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      templateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': PublicTemplateSchema['~standard'] },
})

export const patchAutomationEmailTemplates202609TemplateIdHandler = defineHandler({
  param: {
    '~standard': type({
      templateId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  json: { '~standard': PublicTemplateUpdateSchema['~standard'] },
  response: { '~standard': PublicTemplateSchema['~standard'] },
})
