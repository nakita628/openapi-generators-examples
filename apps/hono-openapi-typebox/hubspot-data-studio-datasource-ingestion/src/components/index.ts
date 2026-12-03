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

export const ContentDispositionSchema = Type.Object(
  {
    creationDate: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was created, formatted as a date-time string.',
      examples: [null],
    }),
    fileName: Type.String({
      description:
        "The name of the file as a string, indicating the file's name in the content disposition.",
      examples: [null],
    }),
    modificationDate: Type.String({
      format: 'date-time',
      description:
        'The date and time when the file was last modified, formatted as a date-time string.',
      examples: [null],
    }),
    parameters: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
      examples: [null],
    }),
    readDate: Type.String({
      format: 'date-time',
      description:
        'The date and time when the file was last read, formatted as a date-time string.',
      examples: [null],
    }),
    size: Type.Integer({
      description: "The size of the file as an integer, representing the file's size in bytes.",
      examples: [null],
    }),
    type: Type.String({
      description:
        'The type of content disposition, typically a string indicating how the content should be handled.',
      examples: [null],
    }),
  },
  { ref: 'ContentDisposition', examples: [null] },
)

export type ContentDisposition = Static<typeof ContentDispositionSchema>

export const MediaTypeSchema = Type.Object(
  {
    parameters: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing additional parameters for the media type, where each key-value pair is a string.',
      examples: [null],
    }),
    subtype: Type.String({
      description: 'The specific subtype of the media, represented as a string.',
      examples: [null],
    }),
    type: Type.String({
      description: 'The primary type of the media, represented as a string.',
      examples: [null],
    }),
    wildcardSubtype: Type.Boolean({
      description: 'A boolean indicating whether the media subtype is a wildcard.',
      examples: [null],
    }),
    wildcardType: Type.Boolean({
      description: 'A boolean indicating whether the media type is a wildcard.',
      examples: [null],
    }),
  },
  { ref: 'MediaType', examples: [null] },
)

export type MediaType = Static<typeof MediaTypeSchema>

export const ParameterizedHeaderSchema = Type.Object(
  {
    parameters: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        "An object containing additional parameters for the header, where each key is a parameter name and each value is a string representing the parameter's value.",
      examples: [null],
    }),
    value: Type.String({
      description: 'A string representing the main value of the header.',
      examples: [null],
    }),
  },
  { ref: 'ParameterizedHeader', examples: [null] },
)

export type ParameterizedHeader = Static<typeof ParameterizedHeaderSchema>

export const BodyPartSchema = Type.Cyclic(
  {
    MultiPartSchema: Type.Object(
      {
        bodyParts: Type.Array(Type.Ref('BodyPartSchema'), {
          description:
            'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
          examples: [null],
        }),
        contentDisposition: ContentDispositionSchema,
        entity: Type.Object(
          {},
          {
            description:
              'An object that holds the main content or payload of the multipart entity.',
            examples: [null],
          },
        ),
        headers: Type.Record(
          Type.String(),
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          {
            description:
              'An object containing a map of header names to their respective values, where each value is an array of strings.',
            examples: [null],
          },
        ),
        mediaType: MediaTypeSchema,
        messageBodyWorkers: Type.Object(
          {},
          {
            description:
              'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
            examples: [null],
          },
        ),
        parameterizedHeaders: Type.Record(
          Type.String(),
          Type.Array(ParameterizedHeaderSchema, { examples: [null] }),
          {
            description:
              'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
            examples: [null],
          },
        ),
        parent: Type.Ref('MultiPartSchema'),
        providers: Type.Object(
          {},
          {
            description:
              'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
            examples: [null],
          },
        ),
      },
      { examples: [null] },
    ),
    BodyPartSchema: Type.Object(
      {
        contentDisposition: ContentDispositionSchema,
        entity: Type.Object(
          {},
          {
            description: 'An object representing the actual content or payload of the body part.',
            examples: [null],
          },
        ),
        headers: Type.Record(
          Type.String(),
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          {
            description:
              'An object containing the headers associated with this body part, where each header can have multiple string values.',
            examples: [null],
          },
        ),
        mediaType: MediaTypeSchema,
        messageBodyWorkers: Type.Object(
          {},
          {
            description:
              'An object representing workers that handle the processing of the message body.',
            examples: [null],
          },
        ),
        parameterizedHeaders: Type.Record(
          Type.String(),
          Type.Array(ParameterizedHeaderSchema, { examples: [null] }),
          {
            description:
              'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
            examples: [null],
          },
        ),
        parent: Type.Ref('MultiPartSchema'),
        providers: Type.Object(
          {},
          {
            description:
              'An object representing providers that supply additional handling or processing for the body part.',
            examples: [null],
          },
        ),
      },
      { examples: [null] },
    ),
  },
  'BodyPartSchema',
  { ref: 'BodyPart' },
)

export type BodyPart = Static<typeof BodyPartSchema>

export const MultiPartSchema = Type.Cyclic(
  {
    BodyPartSchema: Type.Object(
      {
        contentDisposition: ContentDispositionSchema,
        entity: Type.Object(
          {},
          {
            description: 'An object representing the actual content or payload of the body part.',
            examples: [null],
          },
        ),
        headers: Type.Record(
          Type.String(),
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          {
            description:
              'An object containing the headers associated with this body part, where each header can have multiple string values.',
            examples: [null],
          },
        ),
        mediaType: MediaTypeSchema,
        messageBodyWorkers: Type.Object(
          {},
          {
            description:
              'An object representing workers that handle the processing of the message body.',
            examples: [null],
          },
        ),
        parameterizedHeaders: Type.Record(
          Type.String(),
          Type.Array(ParameterizedHeaderSchema, { examples: [null] }),
          {
            description:
              'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
            examples: [null],
          },
        ),
        parent: Type.Ref('MultiPartSchema'),
        providers: Type.Object(
          {},
          {
            description:
              'An object representing providers that supply additional handling or processing for the body part.',
            examples: [null],
          },
        ),
      },
      { examples: [null] },
    ),
    MultiPartSchema: Type.Object(
      {
        bodyParts: Type.Array(Type.Ref('BodyPartSchema'), {
          description:
            'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
          examples: [null],
        }),
        contentDisposition: ContentDispositionSchema,
        entity: Type.Object(
          {},
          {
            description:
              'An object that holds the main content or payload of the multipart entity.',
            examples: [null],
          },
        ),
        headers: Type.Record(
          Type.String(),
          Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
          {
            description:
              'An object containing a map of header names to their respective values, where each value is an array of strings.',
            examples: [null],
          },
        ),
        mediaType: MediaTypeSchema,
        messageBodyWorkers: Type.Object(
          {},
          {
            description:
              'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
            examples: [null],
          },
        ),
        parameterizedHeaders: Type.Record(
          Type.String(),
          Type.Array(ParameterizedHeaderSchema, { examples: [null] }),
          {
            description:
              'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
            examples: [null],
          },
        ),
        parent: Type.Ref('MultiPartSchema'),
        providers: Type.Object(
          {},
          {
            description:
              'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
            examples: [null],
          },
        ),
      },
      { examples: [null] },
    ),
  },
  'MultiPartSchema',
  { ref: 'MultiPart' },
)

export type MultiPart = Static<typeof MultiPartSchema>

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
  { ref: 'ErrorDetail', examples: [null] },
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

export const FileColumnSchema = Type.Object(
  {
    name: Type.String({
      description: 'The name of the column, represented as a string.',
      examples: [null],
    }),
    type: Type.String({
      description: 'The data type of the column, represented as a string.',
      examples: [null],
    }),
  },
  { ref: 'FileColumn', examples: [null] },
)

export type FileColumn = Static<typeof FileColumnSchema>

export const DataSourceUpdateResponseSchema = Type.Object(
  {
    datasourceId: Type.Integer({
      description:
        'The unique identifier for the data source. It is an integer formatted as int64.',
      examples: [null],
    }),
    datasourceName: Type.String({
      description: 'The name of the data source. It is a string.',
      examples: [null],
    }),
    previewLink: Type.String({
      description: 'A URL string that provides a preview link for the data source.',
      examples: [null],
    }),
  },
  { ref: 'DataSourceUpdateResponse', examples: [null] },
)

export type DataSourceUpdateResponse = Static<typeof DataSourceUpdateResponseSchema>

export const FormDataContentDispositionSchema = Type.Object(
  {
    creationDate: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was created, in ISO 8601 format.',
      examples: [null],
    }),
    fileName: Type.String({
      description:
        'A string indicating the name of the file associated with this content disposition.',
      examples: [null],
    }),
    modificationDate: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was last modified, in ISO 8601 format.',
      examples: [null],
    }),
    name: Type.String({
      description: 'A string representing the name associated with this content disposition.',
      examples: [null],
    }),
    parameters: Type.Record(Type.String(), Type.String({ examples: [null] }), {
      description:
        'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
      examples: [null],
    }),
    readDate: Type.String({
      format: 'date-time',
      description: 'The date and time when the file was last read, in ISO 8601 format.',
      examples: [null],
    }),
    size: Type.Integer({
      description: 'An integer representing the size of the file in bytes.',
      examples: [null],
    }),
    type: Type.String({
      description: 'A string representing the type of content disposition.',
      examples: [null],
    }),
  },
  { ref: 'FormDataContentDisposition', examples: [null] },
)

export type FormDataContentDisposition = Static<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = Type.Object(
  {
    contentDisposition: ContentDispositionSchema,
    entity: Type.Object(
      {},
      {
        description:
          'An object representing the entity of the form data part, which contains the actual data being submitted.',
        examples: [null],
      },
    ),
    formDataContentDisposition: FormDataContentDispositionSchema,
    headers: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing the headers associated with this form data part, where each header can have multiple string values.',
        examples: [null],
      },
    ),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: Type.Object(
      {},
      {
        description:
          'An object representing the message body workers, which are responsible for processing the body of the message.',
        examples: [null],
      },
    ),
    name: Type.String({
      description:
        'The name of the form data part, typically used to identify the part within the multipart request.',
      examples: [null],
    }),
    parameterizedHeaders: Type.Record(
      Type.String(),
      Type.Array(ParameterizedHeaderSchema, { examples: [null] }),
      {
        description:
          'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
        examples: [null],
      },
    ),
    parent: MultiPartSchema,
    providers: Type.Object(
      {},
      {
        description: 'An object representing the providers associated with this form data part.',
        examples: [null],
      },
    ),
    simple: Type.Boolean({
      description:
        'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
      examples: [null],
    }),
    value: Type.String({
      description:
        'The string value of the form data part, representing the actual data being submitted as a string.',
      examples: [null],
    }),
  },
  { ref: 'FormDataBodyPart', examples: [null] },
)

export type FormDataBodyPart = Static<typeof FormDataBodyPartSchema>

export const FormDataMultiPartSchema = Type.Object(
  {
    bodyParts: Type.Array(BodyPartSchema, {
      description:
        'An array of BodyPart objects, each representing a part of the multipart form data.',
      examples: [null],
    }),
    contentDisposition: ContentDispositionSchema,
    entity: Type.Object(
      {},
      {
        description:
          'An object representing the entity of the multipart form data, containing the actual data to be processed.',
        examples: [null],
      },
    ),
    fields: Type.Record(Type.String(), Type.Array(FormDataBodyPartSchema, { examples: [null] }), {
      description:
        'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
      examples: [null],
    }),
    headers: Type.Record(
      Type.String(),
      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
      {
        description:
          'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
        examples: [null],
      },
    ),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: Type.Object(
      {},
      {
        description:
          'An object representing workers that process the message body of the multipart form data.',
        examples: [null],
      },
    ),
    parameterizedHeaders: Type.Record(
      Type.String(),
      Type.Array(ParameterizedHeaderSchema, { examples: [null] }),
      {
        description:
          'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
        examples: [null],
      },
    ),
    parent: MultiPartSchema,
    providers: Type.Object(
      {},
      {
        description: 'An object representing providers associated with the multipart form data.',
        examples: [null],
      },
    ),
  },
  { ref: 'FormDataMultiPart', examples: [null] },
)

export type FormDataMultiPart = Static<typeof FormDataMultiPartSchema>

export const DataSourceGetResponseSchema = Type.Object(
  {
    columns: Type.Array(FileColumnSchema, {
      description: 'An array of FileColumn objects representing the columns in the data source.',
      examples: [null],
    }),
    createdAt: Type.String({
      description: 'The creation date and time of the data source, represented as a string.',
      examples: [null],
    }),
    datasourceId: Type.Integer({
      description: 'The unique identifier for the data source, represented as a 64-bit integer.',
      examples: [null],
    }),
    datasourceName: Type.String({
      description: 'The name of the data source, represented as a string.',
      examples: [null],
    }),
    datasourceType: Type.Literal('FILE', {
      description: "The type of the data source, which is a string with a valid value of 'FILE'.",
      examples: [null],
    }),
    lastIngestionStatus: Type.Union(
      [Type.Literal('FAILED'), Type.Literal('IN_PROGRESS'), Type.Literal('SUCCESSFUL')],
      {
        description:
          "The status of the last data ingestion process, represented as a string. Valid values include 'SUCCESSFUL', 'IN_PROGRESS', and 'FAILED'.",
        examples: [null],
      },
    ),
  },
  { ref: 'DataSourceGetResponse', examples: [null] },
)

export type DataSourceGetResponse = Static<typeof DataSourceGetResponseSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
