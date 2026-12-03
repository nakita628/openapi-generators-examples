import { defineHandler } from 'hono/factory'
import { type, scope } from 'arktype'

export const ContentDispositionSchema = type({
  creationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was created, formatted as a date-time string.'),
  fileName: type('string').describe(
    "The name of the file as a string, indicating the file's name in the content disposition.",
  ),
  modificationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was last modified, formatted as a date-time string.'),
  parameters: type({ '[string]': 'string' }).describe(
    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
  ),
  readDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was last read, formatted as a date-time string.'),
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    "The size of the file as an integer, representing the file's size in bytes.",
  ),
  type: type('string').describe(
    'The type of content disposition, typically a string indicating how the content should be handled.',
  ),
})

export type ContentDisposition = typeof ContentDispositionSchema.infer

export const MediaTypeSchema = type({
  parameters: type({ '[string]': 'string' }).describe(
    'An object containing additional parameters for the media type, where each key-value pair is a string.',
  ),
  subtype: type('string').describe('The specific subtype of the media, represented as a string.'),
  type: type('string').describe('The primary type of the media, represented as a string.'),
  wildcardSubtype: type('boolean').describe(
    'A boolean indicating whether the media subtype is a wildcard.',
  ),
  wildcardType: type('boolean').describe(
    'A boolean indicating whether the media type is a wildcard.',
  ),
})

export type MediaType = typeof MediaTypeSchema.infer

export const ParameterizedHeaderSchema = type({
  parameters: type({ '[string]': 'string' }).describe(
    "An object containing additional parameters for the header, where each key is a parameter name and each value is a string representing the parameter's value.",
  ),
  value: type('string').describe('A string representing the main value of the header.'),
})

export type ParameterizedHeader = typeof ParameterizedHeaderSchema.infer

export const BodyPartSchema = scope({
  ContentDispositionSchema: ContentDispositionSchema,
  MediaTypeSchema: MediaTypeSchema,
  ParameterizedHeaderSchema: ParameterizedHeaderSchema,
  MultiPartSchema: {
    bodyParts: [
      'BodyPartSchema[]',
      '@',
      'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
    ],
    contentDisposition: 'ContentDispositionSchema',
    entity: [{}, '@', 'An object that holds the main content or payload of the multipart entity.'],
    headers: [
      { '[string]': 'string[]' },
      '@',
      'An object containing a map of header names to their respective values, where each value is an array of strings.',
    ],
    mediaType: 'MediaTypeSchema',
    messageBodyWorkers: [
      {},
      '@',
      'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
    ],
    parameterizedHeaders: [
      { '[string]': 'ParameterizedHeaderSchema[]' },
      '@',
      'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
    ],
    parent: 'MultiPartSchema',
    providers: [
      {},
      '@',
      'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
    ],
  },
  BodyPartSchema: {
    contentDisposition: 'ContentDispositionSchema',
    entity: [{}, '@', 'An object representing the actual content or payload of the body part.'],
    headers: [
      { '[string]': 'string[]' },
      '@',
      'An object containing the headers associated with this body part, where each header can have multiple string values.',
    ],
    mediaType: 'MediaTypeSchema',
    messageBodyWorkers: [
      {},
      '@',
      'An object representing workers that handle the processing of the message body.',
    ],
    parameterizedHeaders: [
      { '[string]': 'ParameterizedHeaderSchema[]' },
      '@',
      'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
    ],
    parent: 'MultiPartSchema',
    providers: [
      {},
      '@',
      'An object representing providers that supply additional handling or processing for the body part.',
    ],
  },
}).export().BodyPartSchema

export type BodyPart = typeof BodyPartSchema.infer

export const MultiPartSchema = scope({
  ContentDispositionSchema: ContentDispositionSchema,
  MediaTypeSchema: MediaTypeSchema,
  ParameterizedHeaderSchema: ParameterizedHeaderSchema,
  MultiPartSchema: {
    bodyParts: [
      'BodyPartSchema[]',
      '@',
      'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
    ],
    contentDisposition: 'ContentDispositionSchema',
    entity: [{}, '@', 'An object that holds the main content or payload of the multipart entity.'],
    headers: [
      { '[string]': 'string[]' },
      '@',
      'An object containing a map of header names to their respective values, where each value is an array of strings.',
    ],
    mediaType: 'MediaTypeSchema',
    messageBodyWorkers: [
      {},
      '@',
      'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
    ],
    parameterizedHeaders: [
      { '[string]': 'ParameterizedHeaderSchema[]' },
      '@',
      'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
    ],
    parent: 'MultiPartSchema',
    providers: [
      {},
      '@',
      'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
    ],
  },
  BodyPartSchema: {
    contentDisposition: 'ContentDispositionSchema',
    entity: [{}, '@', 'An object representing the actual content or payload of the body part.'],
    headers: [
      { '[string]': 'string[]' },
      '@',
      'An object containing the headers associated with this body part, where each header can have multiple string values.',
    ],
    mediaType: 'MediaTypeSchema',
    messageBodyWorkers: [
      {},
      '@',
      'An object representing workers that handle the processing of the message body.',
    ],
    parameterizedHeaders: [
      { '[string]': 'ParameterizedHeaderSchema[]' },
      '@',
      'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
    ],
    parent: 'MultiPartSchema',
    providers: [
      {},
      '@',
      'An object representing providers that supply additional handling or processing for the body part.',
    ],
  },
}).export().MultiPartSchema

export type MultiPart = typeof MultiPartSchema.infer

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
})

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
})

export type Error = typeof ErrorSchema.infer

export const FileColumnSchema = type({
  name: type('string').describe('The name of the column, represented as a string.'),
  type: type('string').describe('The data type of the column, represented as a string.'),
})

export type FileColumn = typeof FileColumnSchema.infer

export const DataSourceUpdateResponseSchema = type({
  datasourceId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the data source. It is an integer formatted as int64.'),
  datasourceName: type('string').describe('The name of the data source. It is a string.'),
  previewLink: type('string').describe(
    'A URL string that provides a preview link for the data source.',
  ),
})

export type DataSourceUpdateResponse = typeof DataSourceUpdateResponseSchema.infer

export const FormDataContentDispositionSchema = type({
  creationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was created, in ISO 8601 format.'),
  fileName: type('string').describe(
    'A string indicating the name of the file associated with this content disposition.',
  ),
  modificationDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was last modified, in ISO 8601 format.'),
  name: type('string').describe(
    'A string representing the name associated with this content disposition.',
  ),
  parameters: type({ '[string]': 'string' }).describe(
    'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
  ),
  readDate: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the file was last read, in ISO 8601 format.'),
  size: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'An integer representing the size of the file in bytes.',
  ),
  type: type('string').describe('A string representing the type of content disposition.'),
})

export type FormDataContentDisposition = typeof FormDataContentDispositionSchema.infer

export const FormDataBodyPartSchema = type({
  contentDisposition: ContentDispositionSchema,
  entity: type({}).describe(
    'An object representing the entity of the form data part, which contains the actual data being submitted.',
  ),
  formDataContentDisposition: FormDataContentDispositionSchema,
  headers: type({ '[string]': 'string[]' }).describe(
    'An object containing the headers associated with this form data part, where each header can have multiple string values.',
  ),
  mediaType: MediaTypeSchema,
  messageBodyWorkers: type({}).describe(
    'An object representing the message body workers, which are responsible for processing the body of the message.',
  ),
  name: type('string').describe(
    'The name of the form data part, typically used to identify the part within the multipart request.',
  ),
  parameterizedHeaders: type({ '[string]': type(ParameterizedHeaderSchema).array() }).describe(
    'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
  ),
  parent: MultiPartSchema,
  providers: type({}).describe(
    'An object representing the providers associated with this form data part.',
  ),
  simple: type('boolean').describe(
    'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
  ),
  value: type('string').describe(
    'The string value of the form data part, representing the actual data being submitted as a string.',
  ),
})

export type FormDataBodyPart = typeof FormDataBodyPartSchema.infer

export const FormDataMultiPartSchema = type({
  bodyParts: type(BodyPartSchema)
    .array()
    .describe('An array of BodyPart objects, each representing a part of the multipart form data.'),
  contentDisposition: ContentDispositionSchema,
  entity: type({}).describe(
    'An object representing the entity of the multipart form data, containing the actual data to be processed.',
  ),
  fields: type({ '[string]': type(FormDataBodyPartSchema).array() }).describe(
    'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
  ),
  headers: type({ '[string]': 'string[]' }).describe(
    'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
  ),
  mediaType: MediaTypeSchema,
  messageBodyWorkers: type({}).describe(
    'An object representing workers that process the message body of the multipart form data.',
  ),
  parameterizedHeaders: type({ '[string]': type(ParameterizedHeaderSchema).array() }).describe(
    'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
  ),
  parent: MultiPartSchema,
  providers: type({}).describe(
    'An object representing providers associated with the multipart form data.',
  ),
})

export type FormDataMultiPart = typeof FormDataMultiPartSchema.infer

export const DataSourceGetResponseSchema = type({
  columns: type(FileColumnSchema)
    .array()
    .describe('An array of FileColumn objects representing the columns in the data source.'),
  createdAt: type('string').describe(
    'The creation date and time of the data source, represented as a string.',
  ),
  datasourceId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the data source, represented as a 64-bit integer.'),
  datasourceName: type('string').describe('The name of the data source, represented as a string.'),
  datasourceType: type("'FILE'").describe(
    "The type of the data source, which is a string with a valid value of 'FILE'.",
  ),
  lastIngestionStatus: type("'FAILED' | 'IN_PROGRESS' | 'SUCCESSFUL'").describe(
    "The status of the last data ingestion process, represented as a string. Valid values include 'SUCCESSFUL', 'IN_PROGRESS', and 'FAILED'.",
  ),
})

export type DataSourceGetResponse = typeof DataSourceGetResponseSchema.infer

export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {
        'data_integration.data_source.file.read':
          'Read access to data_integration file data sources.',
        'data_integration.data_source.file.write':
          'Write access to data_integration file data sources.',
      },
    },
  },
}
export const PrivateAppsSecurityScheme = { type: 'apiKey', name: 'private-app', in: 'header' }

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const postDataStudioDataSource202609Handler = defineHandler({
  form: {
    '~standard': type({
      bodyParts: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              contentDisposition: type({
                creationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was created, formatted as a date-time string.',
                ),
                fileName: type('string').describe(
                  "The name of the file as a string, indicating the file's name in the content disposition.",
                ),
                modificationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was last modified, formatted as a date-time string.',
                ),
                parameters: type({ '[string]': 'string' }).describe(
                  'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                ),
                readDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was last read, formatted as a date-time string.',
                ),
                size: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    "The size of the file as an integer, representing the file's size in bytes.",
                  ),
                type: type('string').describe(
                  'The type of content disposition, typically a string indicating how the content should be handled.',
                ),
              }),
              entity: type({}).describe(
                'An object representing the actual content or payload of the body part.',
              ),
              headers: type({
                '[string]': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
              }).describe(
                'An object containing the headers associated with this body part, where each header can have multiple string values.',
              ),
              mediaType: type({
                parameters: type({ '[string]': 'string' }).describe(
                  'An object containing additional parameters for the media type, where each key-value pair is a string.',
                ),
                subtype: type('string').describe(
                  'The specific subtype of the media, represented as a string.',
                ),
                type: type('string').describe(
                  'The primary type of the media, represented as a string.',
                ),
                wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('A boolean indicating whether the media subtype is a wildcard.'),
                wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('A boolean indicating whether the media type is a wildcard.'),
              }),
              messageBodyWorkers: type({}).describe(
                'An object representing workers that handle the processing of the message body.',
              ),
              parameterizedHeaders: type({
                '[string]': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ParameterizedHeaderSchema).array(),
                ),
              }).describe(
                'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
              ),
              parent: type({
                bodyParts: type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(BodyPartSchema).array(),
                  )
                  .describe(
                    'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                  ),
                contentDisposition: type({
                  creationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was created, formatted as a date-time string.',
                  ),
                  fileName: type('string').describe(
                    "The name of the file as a string, indicating the file's name in the content disposition.",
                  ),
                  modificationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last modified, formatted as a date-time string.',
                  ),
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                  ),
                  readDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last read, formatted as a date-time string.',
                  ),
                  size: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe(
                      "The size of the file as an integer, representing the file's size in bytes.",
                    ),
                  type: type('string').describe(
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  ),
                }),
                entity: type({}).describe(
                  'An object that holds the main content or payload of the multipart entity.',
                ),
                headers: type({
                  '[string]': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                }).describe(
                  'An object containing a map of header names to their respective values, where each value is an array of strings.',
                ),
                mediaType: type({
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the media type, where each key-value pair is a string.',
                  ),
                  subtype: type('string').describe(
                    'The specific subtype of the media, represented as a string.',
                  ),
                  type: type('string').describe(
                    'The primary type of the media, represented as a string.',
                  ),
                  wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media subtype is a wildcard.'),
                  wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media type is a wildcard.'),
                }),
                messageBodyWorkers: type({}).describe(
                  'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                ),
                parameterizedHeaders: type({
                  '[string]': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ParameterizedHeaderSchema).array(),
                  ),
                }).describe(
                  'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                ),
                parent: MultiPartSchema,
                providers: type({}).describe(
                  'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                ),
              }),
              providers: type({}).describe(
                'An object representing providers that supply additional handling or processing for the body part.',
              ),
            }),
          ).array(),
        )
        .describe(
          'An array of BodyPart objects, each representing a part of the multipart form data.',
        ),
      contentDisposition: type({
        creationDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the file was created, formatted as a date-time string.'),
        fileName: type('string').describe(
          "The name of the file as a string, indicating the file's name in the content disposition.",
        ),
        modificationDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time when the file was last modified, formatted as a date-time string.',
        ),
        parameters: type({ '[string]': 'string' }).describe(
          'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
        ),
        readDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time when the file was last read, formatted as a date-time string.',
        ),
        size: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("The size of the file as an integer, representing the file's size in bytes."),
        type: type('string').describe(
          'The type of content disposition, typically a string indicating how the content should be handled.',
        ),
      }),
      entity: type({}).describe(
        'An object representing the entity of the multipart form data, containing the actual data to be processed.',
      ),
      fields: type({
        '[string]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              contentDisposition: type({
                creationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was created, formatted as a date-time string.',
                ),
                fileName: type('string').describe(
                  "The name of the file as a string, indicating the file's name in the content disposition.",
                ),
                modificationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was last modified, formatted as a date-time string.',
                ),
                parameters: type({ '[string]': 'string' }).describe(
                  'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                ),
                readDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was last read, formatted as a date-time string.',
                ),
                size: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    "The size of the file as an integer, representing the file's size in bytes.",
                  ),
                type: type('string').describe(
                  'The type of content disposition, typically a string indicating how the content should be handled.',
                ),
              }),
              entity: type({}).describe(
                'An object representing the entity of the form data part, which contains the actual data being submitted.',
              ),
              formDataContentDisposition: type({
                creationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('The date and time when the file was created, in ISO 8601 format.'),
                fileName: type('string').describe(
                  'A string indicating the name of the file associated with this content disposition.',
                ),
                modificationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was last modified, in ISO 8601 format.',
                ),
                name: type('string').describe(
                  'A string representing the name associated with this content disposition.',
                ),
                parameters: type({ '[string]': 'string' }).describe(
                  'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
                ),
                readDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('The date and time when the file was last read, in ISO 8601 format.'),
                size: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('An integer representing the size of the file in bytes.'),
                type: type('string').describe(
                  'A string representing the type of content disposition.',
                ),
              }),
              headers: type({
                '[string]': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
              }).describe(
                'An object containing the headers associated with this form data part, where each header can have multiple string values.',
              ),
              mediaType: type({
                parameters: type({ '[string]': 'string' }).describe(
                  'An object containing additional parameters for the media type, where each key-value pair is a string.',
                ),
                subtype: type('string').describe(
                  'The specific subtype of the media, represented as a string.',
                ),
                type: type('string').describe(
                  'The primary type of the media, represented as a string.',
                ),
                wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('A boolean indicating whether the media subtype is a wildcard.'),
                wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('A boolean indicating whether the media type is a wildcard.'),
              }),
              messageBodyWorkers: type({}).describe(
                'An object representing the message body workers, which are responsible for processing the body of the message.',
              ),
              name: type('string').describe(
                'The name of the form data part, typically used to identify the part within the multipart request.',
              ),
              parameterizedHeaders: type({
                '[string]': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ParameterizedHeaderSchema).array(),
                ),
              }).describe(
                'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
              ),
              parent: type({
                bodyParts: type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        contentDisposition: type({
                          creationDate: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'The date and time when the file was created, formatted as a date-time string.',
                          ),
                          fileName: type('string').describe(
                            "The name of the file as a string, indicating the file's name in the content disposition.",
                          ),
                          modificationDate: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'The date and time when the file was last modified, formatted as a date-time string.',
                          ),
                          parameters: type({ '[string]': 'string' }).describe(
                            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                          ),
                          readDate: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'The date and time when the file was last read, formatted as a date-time string.',
                          ),
                          size: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                            .describe(
                              "The size of the file as an integer, representing the file's size in bytes.",
                            ),
                          type: type('string').describe(
                            'The type of content disposition, typically a string indicating how the content should be handled.',
                          ),
                        }),
                        entity: type({}).describe(
                          'An object representing the actual content or payload of the body part.',
                        ),
                        headers: type({
                          '[string]': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                        }).describe(
                          'An object containing the headers associated with this body part, where each header can have multiple string values.',
                        ),
                        mediaType: type({
                          parameters: type({ '[string]': 'string' }).describe(
                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                          ),
                          subtype: type('string').describe(
                            'The specific subtype of the media, represented as a string.',
                          ),
                          type: type('string').describe(
                            'The primary type of the media, represented as a string.',
                          ),
                          wildcardSubtype: type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          )
                            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                            .describe(
                              'A boolean indicating whether the media subtype is a wildcard.',
                            ),
                          wildcardType: type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          )
                            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                            .describe('A boolean indicating whether the media type is a wildcard.'),
                        }),
                        messageBodyWorkers: type({}).describe(
                          'An object representing workers that handle the processing of the message body.',
                        ),
                        parameterizedHeaders: type({
                          '[string]': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(ParameterizedHeaderSchema).array(),
                          ),
                        }).describe(
                          'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                        ),
                        parent: MultiPartSchema,
                        providers: type({}).describe(
                          'An object representing providers that supply additional handling or processing for the body part.',
                        ),
                      }),
                    ).array(),
                  )
                  .describe(
                    'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                  ),
                contentDisposition: type({
                  creationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was created, formatted as a date-time string.',
                  ),
                  fileName: type('string').describe(
                    "The name of the file as a string, indicating the file's name in the content disposition.",
                  ),
                  modificationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last modified, formatted as a date-time string.',
                  ),
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                  ),
                  readDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last read, formatted as a date-time string.',
                  ),
                  size: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe(
                      "The size of the file as an integer, representing the file's size in bytes.",
                    ),
                  type: type('string').describe(
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  ),
                }),
                entity: type({}).describe(
                  'An object that holds the main content or payload of the multipart entity.',
                ),
                headers: type({
                  '[string]': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                }).describe(
                  'An object containing a map of header names to their respective values, where each value is an array of strings.',
                ),
                mediaType: type({
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the media type, where each key-value pair is a string.',
                  ),
                  subtype: type('string').describe(
                    'The specific subtype of the media, represented as a string.',
                  ),
                  type: type('string').describe(
                    'The primary type of the media, represented as a string.',
                  ),
                  wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media subtype is a wildcard.'),
                  wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media type is a wildcard.'),
                }),
                messageBodyWorkers: type({}).describe(
                  'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                ),
                parameterizedHeaders: type({
                  '[string]': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ParameterizedHeaderSchema).array(),
                  ),
                }).describe(
                  'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                ),
                parent: MultiPartSchema,
                providers: type({}).describe(
                  'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                ),
              }),
              providers: type({}).describe(
                'An object representing the providers associated with this form data part.',
              ),
              simple: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
                ),
              value: type('string').describe(
                'The string value of the form data part, representing the actual data being submitted as a string.',
              ),
            }),
          ).array(),
        ),
      }).describe(
        'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
      ),
      headers: type({
        '[string]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }).describe(
        'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
      ),
      mediaType: type({
        parameters: type({ '[string]': 'string' }).describe(
          'An object containing additional parameters for the media type, where each key-value pair is a string.',
        ),
        subtype: type('string').describe(
          'The specific subtype of the media, represented as a string.',
        ),
        type: type('string').describe('The primary type of the media, represented as a string.'),
        wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('A boolean indicating whether the media subtype is a wildcard.'),
        wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('A boolean indicating whether the media type is a wildcard.'),
      }),
      messageBodyWorkers: type({}).describe(
        'An object representing workers that process the message body of the multipart form data.',
      ),
      parameterizedHeaders: type({
        '[string]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ParameterizedHeaderSchema).array(),
        ),
      }).describe(
        'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
      ),
      parent: type({
        bodyParts: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                contentDisposition: type({
                  creationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was created, formatted as a date-time string.',
                  ),
                  fileName: type('string').describe(
                    "The name of the file as a string, indicating the file's name in the content disposition.",
                  ),
                  modificationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last modified, formatted as a date-time string.',
                  ),
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                  ),
                  readDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last read, formatted as a date-time string.',
                  ),
                  size: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe(
                      "The size of the file as an integer, representing the file's size in bytes.",
                    ),
                  type: type('string').describe(
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  ),
                }),
                entity: type({}).describe(
                  'An object representing the actual content or payload of the body part.',
                ),
                headers: type({
                  '[string]': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                }).describe(
                  'An object containing the headers associated with this body part, where each header can have multiple string values.',
                ),
                mediaType: type({
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the media type, where each key-value pair is a string.',
                  ),
                  subtype: type('string').describe(
                    'The specific subtype of the media, represented as a string.',
                  ),
                  type: type('string').describe(
                    'The primary type of the media, represented as a string.',
                  ),
                  wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media subtype is a wildcard.'),
                  wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media type is a wildcard.'),
                }),
                messageBodyWorkers: type({}).describe(
                  'An object representing workers that handle the processing of the message body.',
                ),
                parameterizedHeaders: type({
                  '[string]': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ParameterizedHeaderSchema).array(),
                  ),
                }).describe(
                  'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                ),
                parent: MultiPartSchema,
                providers: type({}).describe(
                  'An object representing providers that supply additional handling or processing for the body part.',
                ),
              }),
            ).array(),
          )
          .describe(
            'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
          ),
        contentDisposition: type({
          creationDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The date and time when the file was created, formatted as a date-time string.',
          ),
          fileName: type('string').describe(
            "The name of the file as a string, indicating the file's name in the content disposition.",
          ),
          modificationDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The date and time when the file was last modified, formatted as a date-time string.',
          ),
          parameters: type({ '[string]': 'string' }).describe(
            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
          ),
          readDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The date and time when the file was last read, formatted as a date-time string.',
          ),
          size: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe("The size of the file as an integer, representing the file's size in bytes."),
          type: type('string').describe(
            'The type of content disposition, typically a string indicating how the content should be handled.',
          ),
        }),
        entity: type({}).describe(
          'An object that holds the main content or payload of the multipart entity.',
        ),
        headers: type({
          '[string]': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        }).describe(
          'An object containing a map of header names to their respective values, where each value is an array of strings.',
        ),
        mediaType: type({
          parameters: type({ '[string]': 'string' }).describe(
            'An object containing additional parameters for the media type, where each key-value pair is a string.',
          ),
          subtype: type('string').describe(
            'The specific subtype of the media, represented as a string.',
          ),
          type: type('string').describe('The primary type of the media, represented as a string.'),
          wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('A boolean indicating whether the media subtype is a wildcard.'),
          wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('A boolean indicating whether the media type is a wildcard.'),
        }),
        messageBodyWorkers: type({}).describe(
          'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
        ),
        parameterizedHeaders: type({
          '[string]': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ParameterizedHeaderSchema).array(),
          ),
        }).describe(
          'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
        ),
        parent: MultiPartSchema,
        providers: type({}).describe(
          'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
        ),
      }),
      providers: type({}).describe(
        'An object representing providers associated with the multipart form data.',
      ),
    })['~standard'],
  },
})

export const getDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: {
    '~standard': type({
      datasourceId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  response: { '~standard': DataSourceGetResponseSchema['~standard'] },
})

export const putDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: {
    '~standard': type({
      datasourceId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
  form: {
    '~standard': type({
      bodyParts: type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              contentDisposition: type({
                creationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was created, formatted as a date-time string.',
                ),
                fileName: type('string').describe(
                  "The name of the file as a string, indicating the file's name in the content disposition.",
                ),
                modificationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was last modified, formatted as a date-time string.',
                ),
                parameters: type({ '[string]': 'string' }).describe(
                  'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                ),
                readDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was last read, formatted as a date-time string.',
                ),
                size: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    "The size of the file as an integer, representing the file's size in bytes.",
                  ),
                type: type('string').describe(
                  'The type of content disposition, typically a string indicating how the content should be handled.',
                ),
              }),
              entity: type({}).describe(
                'An object representing the actual content or payload of the body part.',
              ),
              headers: type({
                '[string]': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
              }).describe(
                'An object containing the headers associated with this body part, where each header can have multiple string values.',
              ),
              mediaType: type({
                parameters: type({ '[string]': 'string' }).describe(
                  'An object containing additional parameters for the media type, where each key-value pair is a string.',
                ),
                subtype: type('string').describe(
                  'The specific subtype of the media, represented as a string.',
                ),
                type: type('string').describe(
                  'The primary type of the media, represented as a string.',
                ),
                wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('A boolean indicating whether the media subtype is a wildcard.'),
                wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('A boolean indicating whether the media type is a wildcard.'),
              }),
              messageBodyWorkers: type({}).describe(
                'An object representing workers that handle the processing of the message body.',
              ),
              parameterizedHeaders: type({
                '[string]': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ParameterizedHeaderSchema).array(),
                ),
              }).describe(
                'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
              ),
              parent: type({
                bodyParts: type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(BodyPartSchema).array(),
                  )
                  .describe(
                    'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                  ),
                contentDisposition: type({
                  creationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was created, formatted as a date-time string.',
                  ),
                  fileName: type('string').describe(
                    "The name of the file as a string, indicating the file's name in the content disposition.",
                  ),
                  modificationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last modified, formatted as a date-time string.',
                  ),
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                  ),
                  readDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last read, formatted as a date-time string.',
                  ),
                  size: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe(
                      "The size of the file as an integer, representing the file's size in bytes.",
                    ),
                  type: type('string').describe(
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  ),
                }),
                entity: type({}).describe(
                  'An object that holds the main content or payload of the multipart entity.',
                ),
                headers: type({
                  '[string]': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                }).describe(
                  'An object containing a map of header names to their respective values, where each value is an array of strings.',
                ),
                mediaType: type({
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the media type, where each key-value pair is a string.',
                  ),
                  subtype: type('string').describe(
                    'The specific subtype of the media, represented as a string.',
                  ),
                  type: type('string').describe(
                    'The primary type of the media, represented as a string.',
                  ),
                  wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media subtype is a wildcard.'),
                  wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media type is a wildcard.'),
                }),
                messageBodyWorkers: type({}).describe(
                  'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                ),
                parameterizedHeaders: type({
                  '[string]': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ParameterizedHeaderSchema).array(),
                  ),
                }).describe(
                  'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                ),
                parent: MultiPartSchema,
                providers: type({}).describe(
                  'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                ),
              }),
              providers: type({}).describe(
                'An object representing providers that supply additional handling or processing for the body part.',
              ),
            }),
          ).array(),
        )
        .describe(
          'An array of BodyPart objects, each representing a part of the multipart form data.',
        ),
      contentDisposition: type({
        creationDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('The date and time when the file was created, formatted as a date-time string.'),
        fileName: type('string').describe(
          "The name of the file as a string, indicating the file's name in the content disposition.",
        ),
        modificationDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time when the file was last modified, formatted as a date-time string.',
        ),
        parameters: type({ '[string]': 'string' }).describe(
          'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
        ),
        readDate: type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe(
          'The date and time when the file was last read, formatted as a date-time string.',
        ),
        size: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647')
          .describe("The size of the file as an integer, representing the file's size in bytes."),
        type: type('string').describe(
          'The type of content disposition, typically a string indicating how the content should be handled.',
        ),
      }),
      entity: type({}).describe(
        'An object representing the entity of the multipart form data, containing the actual data to be processed.',
      ),
      fields: type({
        '[string]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type({
              contentDisposition: type({
                creationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was created, formatted as a date-time string.',
                ),
                fileName: type('string').describe(
                  "The name of the file as a string, indicating the file's name in the content disposition.",
                ),
                modificationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was last modified, formatted as a date-time string.',
                ),
                parameters: type({ '[string]': 'string' }).describe(
                  'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                ),
                readDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was last read, formatted as a date-time string.',
                ),
                size: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe(
                    "The size of the file as an integer, representing the file's size in bytes.",
                  ),
                type: type('string').describe(
                  'The type of content disposition, typically a string indicating how the content should be handled.',
                ),
              }),
              entity: type({}).describe(
                'An object representing the entity of the form data part, which contains the actual data being submitted.',
              ),
              formDataContentDisposition: type({
                creationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('The date and time when the file was created, in ISO 8601 format.'),
                fileName: type('string').describe(
                  'A string indicating the name of the file associated with this content disposition.',
                ),
                modificationDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe(
                  'The date and time when the file was last modified, in ISO 8601 format.',
                ),
                name: type('string').describe(
                  'A string representing the name associated with this content disposition.',
                ),
                parameters: type({ '[string]': 'string' }).describe(
                  'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
                ),
                readDate: type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ).describe('The date and time when the file was last read, in ISO 8601 format.'),
                size: type('string')
                  .pipe((data, ctx) => {
                    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                  })
                  .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                  .describe('An integer representing the size of the file in bytes.'),
                type: type('string').describe(
                  'A string representing the type of content disposition.',
                ),
              }),
              headers: type({
                '[string]': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
              }).describe(
                'An object containing the headers associated with this form data part, where each header can have multiple string values.',
              ),
              mediaType: type({
                parameters: type({ '[string]': 'string' }).describe(
                  'An object containing additional parameters for the media type, where each key-value pair is a string.',
                ),
                subtype: type('string').describe(
                  'The specific subtype of the media, represented as a string.',
                ),
                type: type('string').describe(
                  'The primary type of the media, represented as a string.',
                ),
                wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('A boolean indicating whether the media subtype is a wildcard.'),
                wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                  .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                  .describe('A boolean indicating whether the media type is a wildcard.'),
              }),
              messageBodyWorkers: type({}).describe(
                'An object representing the message body workers, which are responsible for processing the body of the message.',
              ),
              name: type('string').describe(
                'The name of the form data part, typically used to identify the part within the multipart request.',
              ),
              parameterizedHeaders: type({
                '[string]': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(ParameterizedHeaderSchema).array(),
                ),
              }).describe(
                'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
              ),
              parent: type({
                bodyParts: type('unknown')
                  .pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      type({
                        contentDisposition: type({
                          creationDate: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'The date and time when the file was created, formatted as a date-time string.',
                          ),
                          fileName: type('string').describe(
                            "The name of the file as a string, indicating the file's name in the content disposition.",
                          ),
                          modificationDate: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'The date and time when the file was last modified, formatted as a date-time string.',
                          ),
                          parameters: type({ '[string]': 'string' }).describe(
                            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                          ),
                          readDate: type(
                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                          ).describe(
                            'The date and time when the file was last read, formatted as a date-time string.',
                          ),
                          size: type('string')
                            .pipe((data, ctx) => {
                              const value = /^-?(?:0|[1-9]\d*)$/.test(data)
                                ? Number(data)
                                : Number.NaN
                              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                            })
                            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                            .describe(
                              "The size of the file as an integer, representing the file's size in bytes.",
                            ),
                          type: type('string').describe(
                            'The type of content disposition, typically a string indicating how the content should be handled.',
                          ),
                        }),
                        entity: type({}).describe(
                          'An object representing the actual content or payload of the body part.',
                        ),
                        headers: type({
                          '[string]': type('unknown')
                            .pipe((data) =>
                              data === undefined || Array.isArray(data) ? data : [data],
                            )
                            .to('string[]'),
                        }).describe(
                          'An object containing the headers associated with this body part, where each header can have multiple string values.',
                        ),
                        mediaType: type({
                          parameters: type({ '[string]': 'string' }).describe(
                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                          ),
                          subtype: type('string').describe(
                            'The specific subtype of the media, represented as a string.',
                          ),
                          type: type('string').describe(
                            'The primary type of the media, represented as a string.',
                          ),
                          wildcardSubtype: type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          )
                            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                            .describe(
                              'A boolean indicating whether the media subtype is a wildcard.',
                            ),
                          wildcardType: type(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          )
                            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                            .describe('A boolean indicating whether the media type is a wildcard.'),
                        }),
                        messageBodyWorkers: type({}).describe(
                          'An object representing workers that handle the processing of the message body.',
                        ),
                        parameterizedHeaders: type({
                          '[string]': type('unknown').pipe(
                            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                            type(ParameterizedHeaderSchema).array(),
                          ),
                        }).describe(
                          'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                        ),
                        parent: MultiPartSchema,
                        providers: type({}).describe(
                          'An object representing providers that supply additional handling or processing for the body part.',
                        ),
                      }),
                    ).array(),
                  )
                  .describe(
                    'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                  ),
                contentDisposition: type({
                  creationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was created, formatted as a date-time string.',
                  ),
                  fileName: type('string').describe(
                    "The name of the file as a string, indicating the file's name in the content disposition.",
                  ),
                  modificationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last modified, formatted as a date-time string.',
                  ),
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                  ),
                  readDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last read, formatted as a date-time string.',
                  ),
                  size: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe(
                      "The size of the file as an integer, representing the file's size in bytes.",
                    ),
                  type: type('string').describe(
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  ),
                }),
                entity: type({}).describe(
                  'An object that holds the main content or payload of the multipart entity.',
                ),
                headers: type({
                  '[string]': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                }).describe(
                  'An object containing a map of header names to their respective values, where each value is an array of strings.',
                ),
                mediaType: type({
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the media type, where each key-value pair is a string.',
                  ),
                  subtype: type('string').describe(
                    'The specific subtype of the media, represented as a string.',
                  ),
                  type: type('string').describe(
                    'The primary type of the media, represented as a string.',
                  ),
                  wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media subtype is a wildcard.'),
                  wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media type is a wildcard.'),
                }),
                messageBodyWorkers: type({}).describe(
                  'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                ),
                parameterizedHeaders: type({
                  '[string]': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ParameterizedHeaderSchema).array(),
                  ),
                }).describe(
                  'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                ),
                parent: MultiPartSchema,
                providers: type({}).describe(
                  'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                ),
              }),
              providers: type({}).describe(
                'An object representing the providers associated with this form data part.',
              ),
              simple: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                .describe(
                  'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
                ),
              value: type('string').describe(
                'The string value of the form data part, representing the actual data being submitted as a string.',
              ),
            }),
          ).array(),
        ),
      }).describe(
        'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
      ),
      headers: type({
        '[string]': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }).describe(
        'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
      ),
      mediaType: type({
        parameters: type({ '[string]': 'string' }).describe(
          'An object containing additional parameters for the media type, where each key-value pair is a string.',
        ),
        subtype: type('string').describe(
          'The specific subtype of the media, represented as a string.',
        ),
        type: type('string').describe('The primary type of the media, represented as a string.'),
        wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('A boolean indicating whether the media subtype is a wildcard.'),
        wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .describe('A boolean indicating whether the media type is a wildcard.'),
      }),
      messageBodyWorkers: type({}).describe(
        'An object representing workers that process the message body of the multipart form data.',
      ),
      parameterizedHeaders: type({
        '[string]': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(ParameterizedHeaderSchema).array(),
        ),
      }).describe(
        'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
      ),
      parent: type({
        bodyParts: type('unknown')
          .pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(
              type({
                contentDisposition: type({
                  creationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was created, formatted as a date-time string.',
                  ),
                  fileName: type('string').describe(
                    "The name of the file as a string, indicating the file's name in the content disposition.",
                  ),
                  modificationDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last modified, formatted as a date-time string.',
                  ),
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                  ),
                  readDate: type(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ).describe(
                    'The date and time when the file was last read, formatted as a date-time string.',
                  ),
                  size: type('string')
                    .pipe((data, ctx) => {
                      const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                      return Number.isSafeInteger(value) ? value : ctx.error('an integer')
                    })
                    .to('number.integer >= -2147483648 & number.integer <= 2147483647')
                    .describe(
                      "The size of the file as an integer, representing the file's size in bytes.",
                    ),
                  type: type('string').describe(
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  ),
                }),
                entity: type({}).describe(
                  'An object representing the actual content or payload of the body part.',
                ),
                headers: type({
                  '[string]': type('unknown')
                    .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                    .to('string[]'),
                }).describe(
                  'An object containing the headers associated with this body part, where each header can have multiple string values.',
                ),
                mediaType: type({
                  parameters: type({ '[string]': 'string' }).describe(
                    'An object containing additional parameters for the media type, where each key-value pair is a string.',
                  ),
                  subtype: type('string').describe(
                    'The specific subtype of the media, represented as a string.',
                  ),
                  type: type('string').describe(
                    'The primary type of the media, represented as a string.',
                  ),
                  wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media subtype is a wildcard.'),
                  wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
                    .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
                    .describe('A boolean indicating whether the media type is a wildcard.'),
                }),
                messageBodyWorkers: type({}).describe(
                  'An object representing workers that handle the processing of the message body.',
                ),
                parameterizedHeaders: type({
                  '[string]': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(ParameterizedHeaderSchema).array(),
                  ),
                }).describe(
                  'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                ),
                parent: MultiPartSchema,
                providers: type({}).describe(
                  'An object representing providers that supply additional handling or processing for the body part.',
                ),
              }),
            ).array(),
          )
          .describe(
            'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
          ),
        contentDisposition: type({
          creationDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The date and time when the file was created, formatted as a date-time string.',
          ),
          fileName: type('string').describe(
            "The name of the file as a string, indicating the file's name in the content disposition.",
          ),
          modificationDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The date and time when the file was last modified, formatted as a date-time string.',
          ),
          parameters: type({ '[string]': 'string' }).describe(
            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
          ),
          readDate: type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ).describe(
            'The date and time when the file was last read, formatted as a date-time string.',
          ),
          size: type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            })
            .to('number.integer >= -2147483648 & number.integer <= 2147483647')
            .describe("The size of the file as an integer, representing the file's size in bytes."),
          type: type('string').describe(
            'The type of content disposition, typically a string indicating how the content should be handled.',
          ),
        }),
        entity: type({}).describe(
          'An object that holds the main content or payload of the multipart entity.',
        ),
        headers: type({
          '[string]': type('unknown')
            .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
            .to('string[]'),
        }).describe(
          'An object containing a map of header names to their respective values, where each value is an array of strings.',
        ),
        mediaType: type({
          parameters: type({ '[string]': 'string' }).describe(
            'An object containing additional parameters for the media type, where each key-value pair is a string.',
          ),
          subtype: type('string').describe(
            'The specific subtype of the media, represented as a string.',
          ),
          type: type('string').describe('The primary type of the media, represented as a string.'),
          wildcardSubtype: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('A boolean indicating whether the media subtype is a wildcard.'),
          wildcardType: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
            .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
            .describe('A boolean indicating whether the media type is a wildcard.'),
        }),
        messageBodyWorkers: type({}).describe(
          'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
        ),
        parameterizedHeaders: type({
          '[string]': type('unknown').pipe(
            (data) => (data === undefined || Array.isArray(data) ? data : [data]),
            type(ParameterizedHeaderSchema).array(),
          ),
        }).describe(
          'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
        ),
        parent: MultiPartSchema,
        providers: type({}).describe(
          'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
        ),
      }),
      providers: type({}).describe(
        'An object representing providers associated with the multipart form data.',
      ),
    })['~standard'],
  },
  response: { '~standard': DataSourceUpdateResponseSchema['~standard'] },
})

export const deleteDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: {
    '~standard': type({
      datasourceId: type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    })['~standard'],
  },
})
