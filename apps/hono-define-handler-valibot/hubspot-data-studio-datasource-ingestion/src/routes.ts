import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ContentDispositionSchema = v.pipe(
  v.object({
    creationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the file was created, formatted as a date-time string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    fileName: v.pipe(
      v.string(),
      v.description(
        "The name of the file as a string, indicating the file's name in the content disposition.",
      ),
      v.metadata({ examples: [null] }),
    ),
    modificationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the file was last modified, formatted as a date-time string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    parameters: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
      ),
      v.metadata({ examples: [null] }),
    ),
    readDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description(
        'The date and time when the file was last read, formatted as a date-time string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description("The size of the file as an integer, representing the file's size in bytes."),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.string(),
      v.description(
        'The type of content disposition, typically a string indicating how the content should be handled.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ContentDisposition = v.InferOutput<typeof ContentDispositionSchema>

export const MediaTypeSchema = v.pipe(
  v.object({
    parameters: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing additional parameters for the media type, where each key-value pair is a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    subtype: v.pipe(
      v.string(),
      v.description('The specific subtype of the media, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The primary type of the media, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    wildcardSubtype: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the media subtype is a wildcard.'),
      v.metadata({ examples: [null] }),
    ),
    wildcardType: v.pipe(
      v.boolean(),
      v.description('A boolean indicating whether the media type is a wildcard.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MediaType = v.InferOutput<typeof MediaTypeSchema>

export const ParameterizedHeaderSchema = v.pipe(
  v.object({
    parameters: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "An object containing additional parameters for the header, where each key is a parameter name and each value is a string representing the parameter's value.",
      ),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description('A string representing the main value of the header.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ParameterizedHeader = v.InferOutput<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition: v.InferOutput<typeof ContentDispositionSchema>
  entity: { [key: string]: unknown }
  headers: { [key: string]: string[] }
  mediaType: v.InferOutput<typeof MediaTypeSchema>
  messageBodyWorkers: { [key: string]: unknown }
  parameterizedHeaders: { [key: string]: v.InferOutput<typeof ParameterizedHeaderSchema>[] }
  parent: v.InferOutput<typeof MultiPartSchema>
  providers: { [key: string]: unknown }
}

export const BodyPartSchema: v.GenericSchema<BodyPartType> = v.pipe(
  v.object({
    contentDisposition: ContentDispositionSchema,
    entity: v.pipe(
      v.partial(v.object({})),
      v.description('An object representing the actual content or payload of the body part.'),
      v.metadata({ examples: [null] }),
    ),
    headers: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object containing the headers associated with this body part, where each header can have multiple string values.',
      ),
      v.metadata({ examples: [null] }),
    ),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: v.pipe(
      v.partial(v.object({})),
      v.description(
        'An object representing workers that handle the processing of the message body.',
      ),
      v.metadata({ examples: [null] }),
    ),
    parameterizedHeaders: v.pipe(
      v.record(
        v.string(),
        v.pipe(v.array(ParameterizedHeaderSchema), v.metadata({ examples: [null] })),
      ),
      v.description(
        'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
      ),
      v.metadata({ examples: [null] }),
    ),
    parent: v.lazy(() => MultiPartSchema),
    providers: v.pipe(
      v.partial(v.object({})),
      v.description(
        'An object representing providers that supply additional handling or processing for the body part.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type BodyPart = v.InferOutput<typeof BodyPartSchema>

type MultiPartType = {
  bodyParts: v.InferOutput<typeof BodyPartSchema>[]
  contentDisposition: v.InferOutput<typeof ContentDispositionSchema>
  entity: { [key: string]: unknown }
  headers: { [key: string]: string[] }
  mediaType: v.InferOutput<typeof MediaTypeSchema>
  messageBodyWorkers: { [key: string]: unknown }
  parameterizedHeaders: { [key: string]: v.InferOutput<typeof ParameterizedHeaderSchema>[] }
  parent: MultiPartType
  providers: { [key: string]: unknown }
}

export const MultiPartSchema: v.GenericSchema<MultiPartType> = v.pipe(
  v.object({
    bodyParts: v.pipe(
      v.array(v.lazy(() => BodyPartSchema)),
      v.description(
        'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
      ),
      v.metadata({ examples: [null] }),
    ),
    contentDisposition: ContentDispositionSchema,
    entity: v.pipe(
      v.partial(v.object({})),
      v.description('An object that holds the main content or payload of the multipart entity.'),
      v.metadata({ examples: [null] }),
    ),
    headers: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object containing a map of header names to their respective values, where each value is an array of strings.',
      ),
      v.metadata({ examples: [null] }),
    ),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: v.pipe(
      v.partial(v.object({})),
      v.description(
        'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
      ),
      v.metadata({ examples: [null] }),
    ),
    parameterizedHeaders: v.pipe(
      v.record(
        v.string(),
        v.pipe(v.array(ParameterizedHeaderSchema), v.metadata({ examples: [null] })),
      ),
      v.description(
        'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
      ),
      v.metadata({ examples: [null] }),
    ),
    parent: v.lazy(() => MultiPartSchema),
    providers: v.pipe(
      v.partial(v.object({})),
      v.description(
        'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type MultiPart = v.InferOutput<typeof MultiPartSchema>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const FileColumnSchema = v.pipe(
  v.object({
    name: v.pipe(
      v.string(),
      v.description('The name of the column, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('The data type of the column, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FileColumn = v.InferOutput<typeof FileColumnSchema>

export const DataSourceUpdateResponseSchema = v.pipe(
  v.object({
    datasourceId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The unique identifier for the data source. It is an integer formatted as int64.',
      ),
      v.metadata({ examples: [null] }),
    ),
    datasourceName: v.pipe(
      v.string(),
      v.description('The name of the data source. It is a string.'),
      v.metadata({ examples: [null] }),
    ),
    previewLink: v.pipe(
      v.string(),
      v.description('A URL string that provides a preview link for the data source.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type DataSourceUpdateResponse = v.InferOutput<typeof DataSourceUpdateResponseSchema>

export const FormDataContentDispositionSchema = v.pipe(
  v.object({
    creationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file was created, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    fileName: v.pipe(
      v.string(),
      v.description(
        'A string indicating the name of the file associated with this content disposition.',
      ),
      v.metadata({ examples: [null] }),
    ),
    modificationDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file was last modified, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('A string representing the name associated with this content disposition.'),
      v.metadata({ examples: [null] }),
    ),
    parameters: v.pipe(
      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
    readDate: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.description('The date and time when the file was last read, in ISO 8601 format.'),
      v.metadata({ examples: [null] }),
    ),
    size: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('An integer representing the size of the file in bytes.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.string(),
      v.description('A string representing the type of content disposition.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FormDataContentDisposition = v.InferOutput<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = v.pipe(
  v.object({
    contentDisposition: ContentDispositionSchema,
    entity: v.pipe(
      v.partial(v.object({})),
      v.description(
        'An object representing the entity of the form data part, which contains the actual data being submitted.',
      ),
      v.metadata({ examples: [null] }),
    ),
    formDataContentDisposition: FormDataContentDispositionSchema,
    headers: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object containing the headers associated with this form data part, where each header can have multiple string values.',
      ),
      v.metadata({ examples: [null] }),
    ),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: v.pipe(
      v.partial(v.object({})),
      v.description(
        'An object representing the message body workers, which are responsible for processing the body of the message.',
      ),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description(
        'The name of the form data part, typically used to identify the part within the multipart request.',
      ),
      v.metadata({ examples: [null] }),
    ),
    parameterizedHeaders: v.pipe(
      v.record(
        v.string(),
        v.pipe(v.array(ParameterizedHeaderSchema), v.metadata({ examples: [null] })),
      ),
      v.description(
        'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
      ),
      v.metadata({ examples: [null] }),
    ),
    parent: MultiPartSchema,
    providers: v.pipe(
      v.partial(v.object({})),
      v.description('An object representing the providers associated with this form data part.'),
      v.metadata({ examples: [null] }),
    ),
    simple: v.pipe(
      v.boolean(),
      v.description(
        'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
      ),
      v.metadata({ examples: [null] }),
    ),
    value: v.pipe(
      v.string(),
      v.description(
        'The string value of the form data part, representing the actual data being submitted as a string.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FormDataBodyPart = v.InferOutput<typeof FormDataBodyPartSchema>

export const FormDataMultiPartSchema = v.pipe(
  v.object({
    bodyParts: v.pipe(
      v.array(BodyPartSchema),
      v.description(
        'An array of BodyPart objects, each representing a part of the multipart form data.',
      ),
      v.metadata({ examples: [null] }),
    ),
    contentDisposition: ContentDispositionSchema,
    entity: v.pipe(
      v.partial(v.object({})),
      v.description(
        'An object representing the entity of the multipart form data, containing the actual data to be processed.',
      ),
      v.metadata({ examples: [null] }),
    ),
    fields: v.pipe(
      v.record(
        v.string(),
        v.pipe(v.array(FormDataBodyPartSchema), v.metadata({ examples: [null] })),
      ),
      v.description(
        'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
      ),
      v.metadata({ examples: [null] }),
    ),
    headers: v.pipe(
      v.record(
        v.string(),
        v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
      ),
      v.metadata({ examples: [null] }),
    ),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: v.pipe(
      v.partial(v.object({})),
      v.description(
        'An object representing workers that process the message body of the multipart form data.',
      ),
      v.metadata({ examples: [null] }),
    ),
    parameterizedHeaders: v.pipe(
      v.record(
        v.string(),
        v.pipe(v.array(ParameterizedHeaderSchema), v.metadata({ examples: [null] })),
      ),
      v.description(
        'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
      ),
      v.metadata({ examples: [null] }),
    ),
    parent: MultiPartSchema,
    providers: v.pipe(
      v.partial(v.object({})),
      v.description('An object representing providers associated with the multipart form data.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type FormDataMultiPart = v.InferOutput<typeof FormDataMultiPartSchema>

export const DataSourceGetResponseSchema = v.pipe(
  v.object({
    columns: v.pipe(
      v.array(FileColumnSchema),
      v.description('An array of FileColumn objects representing the columns in the data source.'),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.pipe(
      v.string(),
      v.description('The creation date and time of the data source, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    datasourceId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The unique identifier for the data source, represented as a 64-bit integer.'),
      v.metadata({ examples: [null] }),
    ),
    datasourceName: v.pipe(
      v.string(),
      v.description('The name of the data source, represented as a string.'),
      v.metadata({ examples: [null] }),
    ),
    datasourceType: v.pipe(
      v.literal('FILE'),
      v.description("The type of the data source, which is a string with a valid value of 'FILE'."),
      v.metadata({ examples: [null] }),
    ),
    lastIngestionStatus: v.pipe(
      v.picklist(['FAILED', 'IN_PROGRESS', 'SUCCESSFUL']),
      v.description(
        "The status of the last data ingestion process, represented as a string. Valid values include 'SUCCESSFUL', 'IN_PROGRESS', and 'FAILED'.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type DataSourceGetResponse = v.InferOutput<typeof DataSourceGetResponseSchema>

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
  form: v.pipe(
    v.object({
      bodyParts: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                contentDisposition: v.pipe(
                  v.object({
                    creationDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The date and time when the file was created, formatted as a date-time string.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    fileName: v.pipe(
                      v.string(),
                      v.description(
                        "The name of the file as a string, indicating the file's name in the content disposition.",
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    modificationDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The date and time when the file was last modified, formatted as a date-time string.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parameters: v.pipe(
                      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
                      v.description(
                        'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    readDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The date and time when the file was last read, formatted as a date-time string.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    size: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description(
                        "The size of the file as an integer, representing the file's size in bytes.",
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'The type of content disposition, typically a string indicating how the content should be handled.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
                entity: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'An object representing the actual content or payload of the body part.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                headers: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  ),
                  v.description(
                    'An object containing the headers associated with this body part, where each header can have multiple string values.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                mediaType: v.pipe(
                  v.object({
                    parameters: v.pipe(
                      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
                      v.description(
                        'An object containing additional parameters for the media type, where each key-value pair is a string.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    subtype: v.pipe(
                      v.string(),
                      v.description('The specific subtype of the media, represented as a string.'),
                      v.metadata({ examples: [null] }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('The primary type of the media, represented as a string.'),
                      v.metadata({ examples: [null] }),
                    ),
                    wildcardSubtype: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'A boolean indicating whether the media subtype is a wildcard.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    wildcardType: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('A boolean indicating whether the media type is a wildcard.'),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
                messageBodyWorkers: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'An object representing workers that handle the processing of the message body.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                parameterizedHeaders: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(ParameterizedHeaderSchema),
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  ),
                  v.description(
                    'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                parent: v.pipe(
                  v.object({
                    bodyParts: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(BodyPartSchema),
                      ),
                      v.description(
                        'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    contentDisposition: v.pipe(
                      v.object({
                        creationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was created, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        fileName: v.pipe(
                          v.string(),
                          v.description(
                            "The name of the file as a string, indicating the file's name in the content disposition.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        modificationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last modified, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        readDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last read, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        size: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            "The size of the file as an integer, representing the file's size in bytes.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'The type of content disposition, typically a string indicating how the content should be handled.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    entity: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object that holds the main content or payload of the multipart entity.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    headers: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing a map of header names to their respective values, where each value is an array of strings.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    mediaType: v.pipe(
                      v.object({
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        subtype: v.pipe(
                          v.string(),
                          v.description(
                            'The specific subtype of the media, represented as a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description('The primary type of the media, represented as a string.'),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardSubtype: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media subtype is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardType: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media type is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    messageBodyWorkers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parameterizedHeaders: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(ParameterizedHeaderSchema),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parent: MultiPartSchema,
                    providers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
                providers: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'An object representing providers that supply additional handling or processing for the body part.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.description(
          'An array of BodyPart objects, each representing a part of the multipart form data.',
        ),
        v.metadata({ examples: [null] }),
      ),
      contentDisposition: v.pipe(
        v.object({
          creationDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time when the file was created, formatted as a date-time string.',
            ),
            v.metadata({ examples: [null] }),
          ),
          fileName: v.pipe(
            v.string(),
            v.description(
              "The name of the file as a string, indicating the file's name in the content disposition.",
            ),
            v.metadata({ examples: [null] }),
          ),
          modificationDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time when the file was last modified, formatted as a date-time string.',
            ),
            v.metadata({ examples: [null] }),
          ),
          parameters: v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
            ),
            v.metadata({ examples: [null] }),
          ),
          readDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time when the file was last read, formatted as a date-time string.',
            ),
            v.metadata({ examples: [null] }),
          ),
          size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              "The size of the file as an integer, representing the file's size in bytes.",
            ),
            v.metadata({ examples: [null] }),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'The type of content disposition, typically a string indicating how the content should be handled.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
      entity: v.pipe(
        v.partial(v.object({})),
        v.description(
          'An object representing the entity of the multipart form data, containing the actual data to be processed.',
        ),
        v.metadata({ examples: [null] }),
      ),
      fields: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.object({
                    contentDisposition: v.pipe(
                      v.object({
                        creationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was created, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        fileName: v.pipe(
                          v.string(),
                          v.description(
                            "The name of the file as a string, indicating the file's name in the content disposition.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        modificationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last modified, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        readDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last read, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        size: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            "The size of the file as an integer, representing the file's size in bytes.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'The type of content disposition, typically a string indicating how the content should be handled.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    entity: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing the entity of the form data part, which contains the actual data being submitted.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    formDataContentDisposition: v.pipe(
                      v.object({
                        creationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was created, in ISO 8601 format.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        fileName: v.pipe(
                          v.string(),
                          v.description(
                            'A string indicating the name of the file associated with this content disposition.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        modificationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last modified, in ISO 8601 format.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description(
                            'A string representing the name associated with this content disposition.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        readDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last read, in ISO 8601 format.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        size: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('An integer representing the size of the file in bytes.'),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description('A string representing the type of content disposition.'),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    headers: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing the headers associated with this form data part, where each header can have multiple string values.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    mediaType: v.pipe(
                      v.object({
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        subtype: v.pipe(
                          v.string(),
                          v.description(
                            'The specific subtype of the media, represented as a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description('The primary type of the media, represented as a string.'),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardSubtype: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media subtype is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardType: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media type is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    messageBodyWorkers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing the message body workers, which are responsible for processing the body of the message.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        'The name of the form data part, typically used to identify the part within the multipart request.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parameterizedHeaders: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(ParameterizedHeaderSchema),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parent: v.pipe(
                      v.object({
                        bodyParts: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.object({
                                  contentDisposition: v.pipe(
                                    v.object({
                                      creationDate: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'The date and time when the file was created, formatted as a date-time string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      fileName: v.pipe(
                                        v.string(),
                                        v.description(
                                          "The name of the file as a string, indicating the file's name in the content disposition.",
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      modificationDate: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'The date and time when the file was last modified, formatted as a date-time string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      parameters: v.pipe(
                                        v.record(
                                          v.string(),
                                          v.pipe(v.string(), v.metadata({ examples: [null] })),
                                        ),
                                        v.description(
                                          'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      readDate: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'The date and time when the file was last read, formatted as a date-time string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      size: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            minimum: -2147483648,
                                            maximum: 2147483647,
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.number(),
                                          v.safeInteger(),
                                          v.minValue(-2147483648),
                                          v.maxValue(2147483647),
                                        ),
                                        v.description(
                                          "The size of the file as an integer, representing the file's size in bytes.",
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      type: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The type of content disposition, typically a string indicating how the content should be handled.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                    }),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  entity: v.pipe(
                                    v.partial(v.object({})),
                                    v.description(
                                      'An object representing the actual content or payload of the body part.',
                                    ),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  headers: v.pipe(
                                    v.record(
                                      v.string(),
                                      v.pipe(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                                          ),
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                    ),
                                    v.description(
                                      'An object containing the headers associated with this body part, where each header can have multiple string values.',
                                    ),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  mediaType: v.pipe(
                                    v.object({
                                      parameters: v.pipe(
                                        v.record(
                                          v.string(),
                                          v.pipe(v.string(), v.metadata({ examples: [null] })),
                                        ),
                                        v.description(
                                          'An object containing additional parameters for the media type, where each key-value pair is a string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      subtype: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The specific subtype of the media, represented as a string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      type: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The primary type of the media, represented as a string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      wildcardSubtype: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          'A boolean indicating whether the media subtype is a wildcard.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      wildcardType: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          'A boolean indicating whether the media type is a wildcard.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                    }),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  messageBodyWorkers: v.pipe(
                                    v.partial(v.object({})),
                                    v.description(
                                      'An object representing workers that handle the processing of the message body.',
                                    ),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  parameterizedHeaders: v.pipe(
                                    v.record(
                                      v.string(),
                                      v.pipe(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(ParameterizedHeaderSchema),
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                    ),
                                    v.description(
                                      'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                                    ),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  parent: MultiPartSchema,
                                  providers: v.pipe(
                                    v.partial(v.object({})),
                                    v.description(
                                      'An object representing providers that supply additional handling or processing for the body part.',
                                    ),
                                    v.metadata({ examples: [null] }),
                                  ),
                                }),
                                v.metadata({ examples: [null] }),
                              ),
                            ),
                          ),
                          v.description(
                            'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        contentDisposition: v.pipe(
                          v.object({
                            creationDate: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The date and time when the file was created, formatted as a date-time string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            fileName: v.pipe(
                              v.string(),
                              v.description(
                                "The name of the file as a string, indicating the file's name in the content disposition.",
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            modificationDate: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The date and time when the file was last modified, formatted as a date-time string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            parameters: v.pipe(
                              v.record(
                                v.string(),
                                v.pipe(v.string(), v.metadata({ examples: [null] })),
                              ),
                              v.description(
                                'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            readDate: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The date and time when the file was last read, formatted as a date-time string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            size: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description(
                                "The size of the file as an integer, representing the file's size in bytes.",
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'The type of content disposition, typically a string indicating how the content should be handled.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                          }),
                          v.metadata({ examples: [null] }),
                        ),
                        entity: v.pipe(
                          v.partial(v.object({})),
                          v.description(
                            'An object that holds the main content or payload of the multipart entity.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        headers: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                          ),
                          v.description(
                            'An object containing a map of header names to their respective values, where each value is an array of strings.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        mediaType: v.pipe(
                          v.object({
                            parameters: v.pipe(
                              v.record(
                                v.string(),
                                v.pipe(v.string(), v.metadata({ examples: [null] })),
                              ),
                              v.description(
                                'An object containing additional parameters for the media type, where each key-value pair is a string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            subtype: v.pipe(
                              v.string(),
                              v.description(
                                'The specific subtype of the media, represented as a string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'The primary type of the media, represented as a string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            wildcardSubtype: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description(
                                'A boolean indicating whether the media subtype is a wildcard.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            wildcardType: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description(
                                'A boolean indicating whether the media type is a wildcard.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                          }),
                          v.metadata({ examples: [null] }),
                        ),
                        messageBodyWorkers: v.pipe(
                          v.partial(v.object({})),
                          v.description(
                            'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parameterizedHeaders: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(ParameterizedHeaderSchema),
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                          ),
                          v.description(
                            'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parent: MultiPartSchema,
                        providers: v.pipe(
                          v.partial(v.object({})),
                          v.description(
                            'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    providers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing the providers associated with this form data part.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    simple: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description(
                        'The string value of the form data part, representing the actual data being submitted as a string.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
        ),
        v.metadata({ examples: [null] }),
      ),
      headers: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
        ),
        v.metadata({ examples: [null] }),
      ),
      mediaType: v.pipe(
        v.object({
          parameters: v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An object containing additional parameters for the media type, where each key-value pair is a string.',
            ),
            v.metadata({ examples: [null] }),
          ),
          subtype: v.pipe(
            v.string(),
            v.description('The specific subtype of the media, represented as a string.'),
            v.metadata({ examples: [null] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The primary type of the media, represented as a string.'),
            v.metadata({ examples: [null] }),
          ),
          wildcardSubtype: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('A boolean indicating whether the media subtype is a wildcard.'),
            v.metadata({ examples: [null] }),
          ),
          wildcardType: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('A boolean indicating whether the media type is a wildcard.'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
      messageBodyWorkers: v.pipe(
        v.partial(v.object({})),
        v.description(
          'An object representing workers that process the message body of the multipart form data.',
        ),
        v.metadata({ examples: [null] }),
      ),
      parameterizedHeaders: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ParameterizedHeaderSchema),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
        ),
        v.metadata({ examples: [null] }),
      ),
      parent: v.pipe(
        v.object({
          bodyParts: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.object({
                    contentDisposition: v.pipe(
                      v.object({
                        creationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was created, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        fileName: v.pipe(
                          v.string(),
                          v.description(
                            "The name of the file as a string, indicating the file's name in the content disposition.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        modificationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last modified, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        readDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last read, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        size: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            "The size of the file as an integer, representing the file's size in bytes.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'The type of content disposition, typically a string indicating how the content should be handled.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    entity: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing the actual content or payload of the body part.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    headers: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing the headers associated with this body part, where each header can have multiple string values.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    mediaType: v.pipe(
                      v.object({
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        subtype: v.pipe(
                          v.string(),
                          v.description(
                            'The specific subtype of the media, represented as a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description('The primary type of the media, represented as a string.'),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardSubtype: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media subtype is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardType: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media type is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    messageBodyWorkers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing workers that handle the processing of the message body.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parameterizedHeaders: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(ParameterizedHeaderSchema),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parent: MultiPartSchema,
                    providers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing providers that supply additional handling or processing for the body part.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.description(
              'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
            ),
            v.metadata({ examples: [null] }),
          ),
          contentDisposition: v.pipe(
            v.object({
              creationDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The date and time when the file was created, formatted as a date-time string.',
                ),
                v.metadata({ examples: [null] }),
              ),
              fileName: v.pipe(
                v.string(),
                v.description(
                  "The name of the file as a string, indicating the file's name in the content disposition.",
                ),
                v.metadata({ examples: [null] }),
              ),
              modificationDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The date and time when the file was last modified, formatted as a date-time string.',
                ),
                v.metadata({ examples: [null] }),
              ),
              parameters: v.pipe(
                v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
                v.description(
                  'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                ),
                v.metadata({ examples: [null] }),
              ),
              readDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The date and time when the file was last read, formatted as a date-time string.',
                ),
                v.metadata({ examples: [null] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description(
                  "The size of the file as an integer, representing the file's size in bytes.",
                ),
                v.metadata({ examples: [null] }),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'The type of content disposition, typically a string indicating how the content should be handled.',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
            v.metadata({ examples: [null] }),
          ),
          entity: v.pipe(
            v.partial(v.object({})),
            v.description(
              'An object that holds the main content or payload of the multipart entity.',
            ),
            v.metadata({ examples: [null] }),
          ),
          headers: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                ),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.description(
              'An object containing a map of header names to their respective values, where each value is an array of strings.',
            ),
            v.metadata({ examples: [null] }),
          ),
          mediaType: v.pipe(
            v.object({
              parameters: v.pipe(
                v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
                v.description(
                  'An object containing additional parameters for the media type, where each key-value pair is a string.',
                ),
                v.metadata({ examples: [null] }),
              ),
              subtype: v.pipe(
                v.string(),
                v.description('The specific subtype of the media, represented as a string.'),
                v.metadata({ examples: [null] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('The primary type of the media, represented as a string.'),
                v.metadata({ examples: [null] }),
              ),
              wildcardSubtype: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('A boolean indicating whether the media subtype is a wildcard.'),
                v.metadata({ examples: [null] }),
              ),
              wildcardType: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('A boolean indicating whether the media type is a wildcard.'),
                v.metadata({ examples: [null] }),
              ),
            }),
            v.metadata({ examples: [null] }),
          ),
          messageBodyWorkers: v.pipe(
            v.partial(v.object({})),
            v.description(
              'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
            ),
            v.metadata({ examples: [null] }),
          ),
          parameterizedHeaders: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ParameterizedHeaderSchema),
                ),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.description(
              'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
            ),
            v.metadata({ examples: [null] }),
          ),
          parent: MultiPartSchema,
          providers: v.pipe(
            v.partial(v.object({})),
            v.description(
              'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
      providers: v.pipe(
        v.partial(v.object({})),
        v.description('An object representing providers associated with the multipart form data.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
})

export const getDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: v.object({
    datasourceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: DataSourceGetResponseSchema,
})

export const putDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: v.object({
    datasourceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  form: v.pipe(
    v.object({
      bodyParts: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.pipe(
              v.object({
                contentDisposition: v.pipe(
                  v.object({
                    creationDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The date and time when the file was created, formatted as a date-time string.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    fileName: v.pipe(
                      v.string(),
                      v.description(
                        "The name of the file as a string, indicating the file's name in the content disposition.",
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    modificationDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The date and time when the file was last modified, formatted as a date-time string.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parameters: v.pipe(
                      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
                      v.description(
                        'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    readDate: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.description(
                        'The date and time when the file was last read, formatted as a date-time string.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    size: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?(?:0|[1-9]\d*)$/),
                        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                        v.transform((input) => Number(input)),
                        v.number(),
                        v.safeInteger(),
                        v.minValue(-2147483648),
                        v.maxValue(2147483647),
                      ),
                      v.description(
                        "The size of the file as an integer, representing the file's size in bytes.",
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description(
                        'The type of content disposition, typically a string indicating how the content should be handled.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
                entity: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'An object representing the actual content or payload of the body part.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                headers: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  ),
                  v.description(
                    'An object containing the headers associated with this body part, where each header can have multiple string values.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                mediaType: v.pipe(
                  v.object({
                    parameters: v.pipe(
                      v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
                      v.description(
                        'An object containing additional parameters for the media type, where each key-value pair is a string.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    subtype: v.pipe(
                      v.string(),
                      v.description('The specific subtype of the media, represented as a string.'),
                      v.metadata({ examples: [null] }),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('The primary type of the media, represented as a string.'),
                      v.metadata({ examples: [null] }),
                    ),
                    wildcardSubtype: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'A boolean indicating whether the media subtype is a wildcard.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    wildcardType: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description('A boolean indicating whether the media type is a wildcard.'),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
                messageBodyWorkers: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'An object representing workers that handle the processing of the message body.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                parameterizedHeaders: v.pipe(
                  v.record(
                    v.string(),
                    v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(ParameterizedHeaderSchema),
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  ),
                  v.description(
                    'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                parent: v.pipe(
                  v.object({
                    bodyParts: v.pipe(
                      v.pipe(
                        v.unknown(),
                        v.transform((input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        ),
                        v.array(BodyPartSchema),
                      ),
                      v.description(
                        'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    contentDisposition: v.pipe(
                      v.object({
                        creationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was created, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        fileName: v.pipe(
                          v.string(),
                          v.description(
                            "The name of the file as a string, indicating the file's name in the content disposition.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        modificationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last modified, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        readDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last read, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        size: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            "The size of the file as an integer, representing the file's size in bytes.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'The type of content disposition, typically a string indicating how the content should be handled.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    entity: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object that holds the main content or payload of the multipart entity.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    headers: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing a map of header names to their respective values, where each value is an array of strings.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    mediaType: v.pipe(
                      v.object({
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        subtype: v.pipe(
                          v.string(),
                          v.description(
                            'The specific subtype of the media, represented as a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description('The primary type of the media, represented as a string.'),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardSubtype: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media subtype is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardType: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media type is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    messageBodyWorkers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parameterizedHeaders: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(ParameterizedHeaderSchema),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parent: MultiPartSchema,
                    providers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
                providers: v.pipe(
                  v.partial(v.object({})),
                  v.description(
                    'An object representing providers that supply additional handling or processing for the body part.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
              v.metadata({ examples: [null] }),
            ),
          ),
        ),
        v.description(
          'An array of BodyPart objects, each representing a part of the multipart form data.',
        ),
        v.metadata({ examples: [null] }),
      ),
      contentDisposition: v.pipe(
        v.object({
          creationDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time when the file was created, formatted as a date-time string.',
            ),
            v.metadata({ examples: [null] }),
          ),
          fileName: v.pipe(
            v.string(),
            v.description(
              "The name of the file as a string, indicating the file's name in the content disposition.",
            ),
            v.metadata({ examples: [null] }),
          ),
          modificationDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time when the file was last modified, formatted as a date-time string.',
            ),
            v.metadata({ examples: [null] }),
          ),
          parameters: v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
            ),
            v.metadata({ examples: [null] }),
          ),
          readDate: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'The date and time when the file was last read, formatted as a date-time string.',
            ),
            v.metadata({ examples: [null] }),
          ),
          size: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            v.description(
              "The size of the file as an integer, representing the file's size in bytes.",
            ),
            v.metadata({ examples: [null] }),
          ),
          type: v.pipe(
            v.string(),
            v.description(
              'The type of content disposition, typically a string indicating how the content should be handled.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
      entity: v.pipe(
        v.partial(v.object({})),
        v.description(
          'An object representing the entity of the multipart form data, containing the actual data to be processed.',
        ),
        v.metadata({ examples: [null] }),
      ),
      fields: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.object({
                    contentDisposition: v.pipe(
                      v.object({
                        creationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was created, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        fileName: v.pipe(
                          v.string(),
                          v.description(
                            "The name of the file as a string, indicating the file's name in the content disposition.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        modificationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last modified, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        readDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last read, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        size: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            "The size of the file as an integer, representing the file's size in bytes.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'The type of content disposition, typically a string indicating how the content should be handled.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    entity: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing the entity of the form data part, which contains the actual data being submitted.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    formDataContentDisposition: v.pipe(
                      v.object({
                        creationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was created, in ISO 8601 format.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        fileName: v.pipe(
                          v.string(),
                          v.description(
                            'A string indicating the name of the file associated with this content disposition.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        modificationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last modified, in ISO 8601 format.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        name: v.pipe(
                          v.string(),
                          v.description(
                            'A string representing the name associated with this content disposition.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        readDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last read, in ISO 8601 format.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        size: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description('An integer representing the size of the file in bytes.'),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description('A string representing the type of content disposition.'),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    headers: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing the headers associated with this form data part, where each header can have multiple string values.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    mediaType: v.pipe(
                      v.object({
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        subtype: v.pipe(
                          v.string(),
                          v.description(
                            'The specific subtype of the media, represented as a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description('The primary type of the media, represented as a string.'),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardSubtype: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media subtype is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardType: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media type is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    messageBodyWorkers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing the message body workers, which are responsible for processing the body of the message.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    name: v.pipe(
                      v.string(),
                      v.description(
                        'The name of the form data part, typically used to identify the part within the multipart request.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parameterizedHeaders: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(ParameterizedHeaderSchema),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parent: v.pipe(
                      v.object({
                        bodyParts: v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(
                              v.pipe(
                                v.object({
                                  contentDisposition: v.pipe(
                                    v.object({
                                      creationDate: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'The date and time when the file was created, formatted as a date-time string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      fileName: v.pipe(
                                        v.string(),
                                        v.description(
                                          "The name of the file as a string, indicating the file's name in the content disposition.",
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      modificationDate: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'The date and time when the file was last modified, formatted as a date-time string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      parameters: v.pipe(
                                        v.record(
                                          v.string(),
                                          v.pipe(v.string(), v.metadata({ examples: [null] })),
                                        ),
                                        v.description(
                                          'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      readDate: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                          ),
                                        ),
                                        v.description(
                                          'The date and time when the file was last read, formatted as a date-time string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      size: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(/^-?(?:0|[1-9]\d*)$/),
                                          v.metadata({
                                            type: 'integer',
                                            minimum: -2147483648,
                                            maximum: 2147483647,
                                          }),
                                          v.transform((input) => Number(input)),
                                          v.number(),
                                          v.safeInteger(),
                                          v.minValue(-2147483648),
                                          v.maxValue(2147483647),
                                        ),
                                        v.description(
                                          "The size of the file as an integer, representing the file's size in bytes.",
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      type: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The type of content disposition, typically a string indicating how the content should be handled.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                    }),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  entity: v.pipe(
                                    v.partial(v.object({})),
                                    v.description(
                                      'An object representing the actual content or payload of the body part.',
                                    ),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  headers: v.pipe(
                                    v.record(
                                      v.string(),
                                      v.pipe(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(
                                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                                          ),
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                    ),
                                    v.description(
                                      'An object containing the headers associated with this body part, where each header can have multiple string values.',
                                    ),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  mediaType: v.pipe(
                                    v.object({
                                      parameters: v.pipe(
                                        v.record(
                                          v.string(),
                                          v.pipe(v.string(), v.metadata({ examples: [null] })),
                                        ),
                                        v.description(
                                          'An object containing additional parameters for the media type, where each key-value pair is a string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      subtype: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The specific subtype of the media, represented as a string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      type: v.pipe(
                                        v.string(),
                                        v.description(
                                          'The primary type of the media, represented as a string.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      wildcardSubtype: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          'A boolean indicating whether the media subtype is a wildcard.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                      wildcardType: v.pipe(
                                        v.pipe(
                                          v.string(),
                                          v.regex(
                                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                                          ),
                                          v.transform((input) =>
                                            /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                          ),
                                        ),
                                        v.description(
                                          'A boolean indicating whether the media type is a wildcard.',
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                    }),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  messageBodyWorkers: v.pipe(
                                    v.partial(v.object({})),
                                    v.description(
                                      'An object representing workers that handle the processing of the message body.',
                                    ),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  parameterizedHeaders: v.pipe(
                                    v.record(
                                      v.string(),
                                      v.pipe(
                                        v.pipe(
                                          v.unknown(),
                                          v.transform((input) =>
                                            input === undefined || Array.isArray(input)
                                              ? input
                                              : [input],
                                          ),
                                          v.array(ParameterizedHeaderSchema),
                                        ),
                                        v.metadata({ examples: [null] }),
                                      ),
                                    ),
                                    v.description(
                                      'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                                    ),
                                    v.metadata({ examples: [null] }),
                                  ),
                                  parent: MultiPartSchema,
                                  providers: v.pipe(
                                    v.partial(v.object({})),
                                    v.description(
                                      'An object representing providers that supply additional handling or processing for the body part.',
                                    ),
                                    v.metadata({ examples: [null] }),
                                  ),
                                }),
                                v.metadata({ examples: [null] }),
                              ),
                            ),
                          ),
                          v.description(
                            'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        contentDisposition: v.pipe(
                          v.object({
                            creationDate: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The date and time when the file was created, formatted as a date-time string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            fileName: v.pipe(
                              v.string(),
                              v.description(
                                "The name of the file as a string, indicating the file's name in the content disposition.",
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            modificationDate: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The date and time when the file was last modified, formatted as a date-time string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            parameters: v.pipe(
                              v.record(
                                v.string(),
                                v.pipe(v.string(), v.metadata({ examples: [null] })),
                              ),
                              v.description(
                                'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            readDate: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(
                                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                                ),
                              ),
                              v.description(
                                'The date and time when the file was last read, formatted as a date-time string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            size: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^-?(?:0|[1-9]\d*)$/),
                                v.metadata({
                                  type: 'integer',
                                  minimum: -2147483648,
                                  maximum: 2147483647,
                                }),
                                v.transform((input) => Number(input)),
                                v.number(),
                                v.safeInteger(),
                                v.minValue(-2147483648),
                                v.maxValue(2147483647),
                              ),
                              v.description(
                                "The size of the file as an integer, representing the file's size in bytes.",
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'The type of content disposition, typically a string indicating how the content should be handled.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                          }),
                          v.metadata({ examples: [null] }),
                        ),
                        entity: v.pipe(
                          v.partial(v.object({})),
                          v.description(
                            'An object that holds the main content or payload of the multipart entity.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        headers: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                          ),
                          v.description(
                            'An object containing a map of header names to their respective values, where each value is an array of strings.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        mediaType: v.pipe(
                          v.object({
                            parameters: v.pipe(
                              v.record(
                                v.string(),
                                v.pipe(v.string(), v.metadata({ examples: [null] })),
                              ),
                              v.description(
                                'An object containing additional parameters for the media type, where each key-value pair is a string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            subtype: v.pipe(
                              v.string(),
                              v.description(
                                'The specific subtype of the media, represented as a string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'The primary type of the media, represented as a string.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            wildcardSubtype: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description(
                                'A boolean indicating whether the media subtype is a wildcard.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            wildcardType: v.pipe(
                              v.pipe(
                                v.string(),
                                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                                v.transform((input) =>
                                  /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                ),
                              ),
                              v.description(
                                'A boolean indicating whether the media type is a wildcard.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                          }),
                          v.metadata({ examples: [null] }),
                        ),
                        messageBodyWorkers: v.pipe(
                          v.partial(v.object({})),
                          v.description(
                            'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parameterizedHeaders: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(
                              v.pipe(
                                v.unknown(),
                                v.transform((input) =>
                                  input === undefined || Array.isArray(input) ? input : [input],
                                ),
                                v.array(ParameterizedHeaderSchema),
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                          ),
                          v.description(
                            'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parent: MultiPartSchema,
                        providers: v.pipe(
                          v.partial(v.object({})),
                          v.description(
                            'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    providers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing the providers associated with this form data part.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    simple: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      v.description(
                        'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    value: v.pipe(
                      v.string(),
                      v.description(
                        'The string value of the form data part, representing the actual data being submitted as a string.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
        ),
        v.metadata({ examples: [null] }),
      ),
      headers: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
        ),
        v.metadata({ examples: [null] }),
      ),
      mediaType: v.pipe(
        v.object({
          parameters: v.pipe(
            v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.description(
              'An object containing additional parameters for the media type, where each key-value pair is a string.',
            ),
            v.metadata({ examples: [null] }),
          ),
          subtype: v.pipe(
            v.string(),
            v.description('The specific subtype of the media, represented as a string.'),
            v.metadata({ examples: [null] }),
          ),
          type: v.pipe(
            v.string(),
            v.description('The primary type of the media, represented as a string.'),
            v.metadata({ examples: [null] }),
          ),
          wildcardSubtype: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('A boolean indicating whether the media subtype is a wildcard.'),
            v.metadata({ examples: [null] }),
          ),
          wildcardType: v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
            v.description('A boolean indicating whether the media type is a wildcard.'),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
      messageBodyWorkers: v.pipe(
        v.partial(v.object({})),
        v.description(
          'An object representing workers that process the message body of the multipart form data.',
        ),
        v.metadata({ examples: [null] }),
      ),
      parameterizedHeaders: v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(ParameterizedHeaderSchema),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description(
          'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
        ),
        v.metadata({ examples: [null] }),
      ),
      parent: v.pipe(
        v.object({
          bodyParts: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.object({
                    contentDisposition: v.pipe(
                      v.object({
                        creationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was created, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        fileName: v.pipe(
                          v.string(),
                          v.description(
                            "The name of the file as a string, indicating the file's name in the content disposition.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        modificationDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last modified, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        readDate: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(
                              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                            ),
                          ),
                          v.description(
                            'The date and time when the file was last read, formatted as a date-time string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        size: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^-?(?:0|[1-9]\d*)$/),
                            v.metadata({
                              type: 'integer',
                              minimum: -2147483648,
                              maximum: 2147483647,
                            }),
                            v.transform((input) => Number(input)),
                            v.number(),
                            v.safeInteger(),
                            v.minValue(-2147483648),
                            v.maxValue(2147483647),
                          ),
                          v.description(
                            "The size of the file as an integer, representing the file's size in bytes.",
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description(
                            'The type of content disposition, typically a string indicating how the content should be handled.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    entity: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing the actual content or payload of the body part.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    headers: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing the headers associated with this body part, where each header can have multiple string values.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    mediaType: v.pipe(
                      v.object({
                        parameters: v.pipe(
                          v.record(
                            v.string(),
                            v.pipe(v.string(), v.metadata({ examples: [null] })),
                          ),
                          v.description(
                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        subtype: v.pipe(
                          v.string(),
                          v.description(
                            'The specific subtype of the media, represented as a string.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        type: v.pipe(
                          v.string(),
                          v.description('The primary type of the media, represented as a string.'),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardSubtype: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media subtype is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                        wildcardType: v.pipe(
                          v.pipe(
                            v.string(),
                            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                          ),
                          v.description(
                            'A boolean indicating whether the media type is a wildcard.',
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      }),
                      v.metadata({ examples: [null] }),
                    ),
                    messageBodyWorkers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing workers that handle the processing of the message body.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parameterizedHeaders: v.pipe(
                      v.record(
                        v.string(),
                        v.pipe(
                          v.pipe(
                            v.unknown(),
                            v.transform((input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            ),
                            v.array(ParameterizedHeaderSchema),
                          ),
                          v.metadata({ examples: [null] }),
                        ),
                      ),
                      v.description(
                        'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                    parent: MultiPartSchema,
                    providers: v.pipe(
                      v.partial(v.object({})),
                      v.description(
                        'An object representing providers that supply additional handling or processing for the body part.',
                      ),
                      v.metadata({ examples: [null] }),
                    ),
                  }),
                  v.metadata({ examples: [null] }),
                ),
              ),
            ),
            v.description(
              'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
            ),
            v.metadata({ examples: [null] }),
          ),
          contentDisposition: v.pipe(
            v.object({
              creationDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The date and time when the file was created, formatted as a date-time string.',
                ),
                v.metadata({ examples: [null] }),
              ),
              fileName: v.pipe(
                v.string(),
                v.description(
                  "The name of the file as a string, indicating the file's name in the content disposition.",
                ),
                v.metadata({ examples: [null] }),
              ),
              modificationDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The date and time when the file was last modified, formatted as a date-time string.',
                ),
                v.metadata({ examples: [null] }),
              ),
              parameters: v.pipe(
                v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
                v.description(
                  'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                ),
                v.metadata({ examples: [null] }),
              ),
              readDate: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.description(
                  'The date and time when the file was last read, formatted as a date-time string.',
                ),
                v.metadata({ examples: [null] }),
              ),
              size: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^-?(?:0|[1-9]\d*)$/),
                  v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
                  v.transform((input) => Number(input)),
                  v.number(),
                  v.safeInteger(),
                  v.minValue(-2147483648),
                  v.maxValue(2147483647),
                ),
                v.description(
                  "The size of the file as an integer, representing the file's size in bytes.",
                ),
                v.metadata({ examples: [null] }),
              ),
              type: v.pipe(
                v.string(),
                v.description(
                  'The type of content disposition, typically a string indicating how the content should be handled.',
                ),
                v.metadata({ examples: [null] }),
              ),
            }),
            v.metadata({ examples: [null] }),
          ),
          entity: v.pipe(
            v.partial(v.object({})),
            v.description(
              'An object that holds the main content or payload of the multipart entity.',
            ),
            v.metadata({ examples: [null] }),
          ),
          headers: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
                ),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.description(
              'An object containing a map of header names to their respective values, where each value is an array of strings.',
            ),
            v.metadata({ examples: [null] }),
          ),
          mediaType: v.pipe(
            v.object({
              parameters: v.pipe(
                v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
                v.description(
                  'An object containing additional parameters for the media type, where each key-value pair is a string.',
                ),
                v.metadata({ examples: [null] }),
              ),
              subtype: v.pipe(
                v.string(),
                v.description('The specific subtype of the media, represented as a string.'),
                v.metadata({ examples: [null] }),
              ),
              type: v.pipe(
                v.string(),
                v.description('The primary type of the media, represented as a string.'),
                v.metadata({ examples: [null] }),
              ),
              wildcardSubtype: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('A boolean indicating whether the media subtype is a wildcard.'),
                v.metadata({ examples: [null] }),
              ),
              wildcardType: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.description('A boolean indicating whether the media type is a wildcard.'),
                v.metadata({ examples: [null] }),
              ),
            }),
            v.metadata({ examples: [null] }),
          ),
          messageBodyWorkers: v.pipe(
            v.partial(v.object({})),
            v.description(
              'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
            ),
            v.metadata({ examples: [null] }),
          ),
          parameterizedHeaders: v.pipe(
            v.record(
              v.string(),
              v.pipe(
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(ParameterizedHeaderSchema),
                ),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.description(
              'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
            ),
            v.metadata({ examples: [null] }),
          ),
          parent: MultiPartSchema,
          providers: v.pipe(
            v.partial(v.object({})),
            v.description(
              'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
      providers: v.pipe(
        v.partial(v.object({})),
        v.description('An object representing providers associated with the multipart form data.'),
        v.metadata({ examples: [null] }),
      ),
    }),
    v.metadata({ examples: [null] }),
  ),
  response: DataSourceUpdateResponseSchema,
})

export const deleteDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: v.object({
    datasourceId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
})
