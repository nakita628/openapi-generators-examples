import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActionResponseSchema = type({
  completedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the action was completed.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  'requestedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the action was requested.'),
  startedAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The timestamp indicating when the action was started.'),
  status: type("'CANCELED' | 'COMPLETE' | 'PENDING' | 'PROCESSING'").describe(
    'The current status of the action, with possible values: CANCELED, COMPLETE, PENDING, PROCESSING.',
  ),
})

export type ActionResponse = typeof ActionResponseSchema.infer

export const AssetFileMetadataSchema = type({
  'archivedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of when the object was archived (deleted).'),
  'children?': type('string[]').describe(
    'If the object is a folder, contains the filenames of the files within the folder.',
  ),
  createdAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of when the object was first created.'),
  folder: type('boolean').describe('Determines whether or not this path points to a folder.'),
  'hash?': type('string').describe(
    "A unique identifier for the file's content, used to verify data integrity.",
  ),
  id: type('string').describe('The path of the file in the CMS Developer File System.'),
  name: type('string').describe('The name of the file.'),
  updatedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Timestamp of when the object was last updated.'),
})

export type AssetFileMetadata = typeof AssetFileMetadataSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const FileExtractRequestSchema = type({
  path: type('string').describe('The file system location where the zip file is to be extracted.'),
})

export type FileExtractRequest = typeof FileExtractRequestSchema.infer

export const TaskLocatorSchema = type({
  id: type('string').describe('The unique identifier for the task.'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
})

export type TaskLocator = typeof TaskLocatorSchema.infer

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'cms.source_code.read': '',
        'cms.source_code.write': '',
        content: '',
        marketplace_validation: '',
      },
    },
  },
  'x-hubspot-app-availability': {
    'cms.source_code.read': { developer: true },
    'cms.source_code.write': { developer: true },
    content: { portal: ['public', 'private'], developer: false },
    marketplace_validation: { developer: true },
  },
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postCmsSourceCode202609ExtractAsyncHandler = defineHandler({
  json: { '~standard': FileExtractRequestSchema['~standard'] },
  response: { '~standard': TaskLocatorSchema['~standard'] },
})

export const getCmsSourceCode202609ExtractAsyncTasksTaskIdStatusHandler = defineHandler({
  param: {
    '~standard': type({
      taskId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': ActionResponseSchema['~standard'] },
})

export const getCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: {
    '~standard': type({ environment: 'string', path: type('string').and(/.+/) })['~standard'],
  },
})

export const putCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: {
    '~standard': type({ environment: 'string', path: type('string').and(/.+/) })['~standard'],
  },
  form: { '~standard': type({ 'file?': 'File' })['~standard'] },
  response: { '~standard': AssetFileMetadataSchema['~standard'] },
})

export const postCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: {
    '~standard': type({ environment: 'string', path: type('string').and(/.+/) })['~standard'],
  },
  form: { '~standard': type({ 'file?': 'File' })['~standard'] },
  response: { '~standard': AssetFileMetadataSchema['~standard'] },
})

export const deleteCmsSourceCode202609EnvironmentContentPathHandler = defineHandler({
  param: {
    '~standard': type({ environment: 'string', path: type('string').and(/.+/) })['~standard'],
  },
})

export const getCmsSourceCode202609EnvironmentMetadataPathHandler = defineHandler({
  param: {
    '~standard': type({ environment: 'string', path: type('string').and(/.+/) })['~standard'],
  },
  query: { '~standard': type({ 'properties?': 'string' })['~standard'] },
  response: { '~standard': AssetFileMetadataSchema['~standard'] },
})

export const postCmsSourceCode202609EnvironmentValidatePathHandler = defineHandler({
  param: {
    '~standard': type({ environment: type('string').and(/.+/), path: type('string').and(/.+/) })[
      '~standard'
    ],
  },
  form: { '~standard': type({ 'file?': 'File' })['~standard'] },
})
