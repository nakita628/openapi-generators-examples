import { defineHandler } from 'hono/factory'
import { Schema, SchemaTransformation } from 'effect'

export const ContentDispositionSchema = Schema.Struct({
  creationDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was created, formatted as a date-time string.',
    jsonSchemaExamples: [null],
  }),
  fileName: Schema.String.annotate({
    description:
      "The name of the file as a string, indicating the file's name in the content disposition.",
    jsonSchemaExamples: [null],
  }),
  modificationDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time when the file was last modified, formatted as a date-time string.',
    jsonSchemaExamples: [null],
  }),
  parameters: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
    jsonSchemaExamples: [null],
  }),
  readDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was last read, formatted as a date-time string.',
    jsonSchemaExamples: [null],
  }),
  size: Schema.Number.check(Schema.isInt32()).annotate({
    description: "The size of the file as an integer, representing the file's size in bytes.",
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description:
      'The type of content disposition, typically a string indicating how the content should be handled.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ContentDisposition = Schema.Schema.Type<typeof ContentDispositionSchema>

export const MediaTypeSchema = Schema.Struct({
  parameters: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing additional parameters for the media type, where each key-value pair is a string.',
    jsonSchemaExamples: [null],
  }),
  subtype: Schema.String.annotate({
    description: 'The specific subtype of the media, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'The primary type of the media, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  wildcardSubtype: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the media subtype is a wildcard.',
    jsonSchemaExamples: [null],
  }),
  wildcardType: Schema.Boolean.annotate({
    description: 'A boolean indicating whether the media type is a wildcard.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MediaType = Schema.Schema.Type<typeof MediaTypeSchema>

export const ParameterizedHeaderSchema = Schema.Struct({
  parameters: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      "An object containing additional parameters for the header, where each key is a parameter name and each value is a string representing the parameter's value.",
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description: 'A string representing the main value of the header.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ParameterizedHeader = Schema.Schema.Type<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition: Schema.Schema.Type<typeof ContentDispositionSchema>
  entity: { [key: string]: unknown }
  headers: { [key: string]: readonly string[] }
  mediaType: Schema.Schema.Type<typeof MediaTypeSchema>
  messageBodyWorkers: { [key: string]: unknown }
  parameterizedHeaders: {
    [key: string]: readonly Schema.Schema.Type<typeof ParameterizedHeaderSchema>[]
  }
  parent: Schema.Schema.Type<typeof MultiPartSchema>
  providers: { [key: string]: unknown }
}

export const BodyPartSchema: Schema.Codec<BodyPartType, unknown> = Schema.Struct({
  contentDisposition: ContentDispositionSchema,
  entity: Schema.Struct({}).annotate({
    description: 'An object representing the actual content or payload of the body part.',
    jsonSchemaExamples: [null],
  }),
  headers: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing the headers associated with this body part, where each header can have multiple string values.',
    jsonSchemaExamples: [null],
  }),
  mediaType: MediaTypeSchema,
  messageBodyWorkers: Schema.Struct({}).annotate({
    description: 'An object representing workers that handle the processing of the message body.',
    jsonSchemaExamples: [null],
  }),
  parameterizedHeaders: Schema.Record(
    Schema.String,
    Schema.Array(ParameterizedHeaderSchema).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
    jsonSchemaExamples: [null],
  }),
  parent: Schema.suspend(() => MultiPartSchema),
  providers: Schema.Struct({}).annotate({
    description:
      'An object representing providers that supply additional handling or processing for the body part.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type BodyPart = Schema.Schema.Type<typeof BodyPartSchema>

type MultiPartType = {
  bodyParts: readonly Schema.Schema.Type<typeof BodyPartSchema>[]
  contentDisposition: Schema.Schema.Type<typeof ContentDispositionSchema>
  entity: { [key: string]: unknown }
  headers: { [key: string]: readonly string[] }
  mediaType: Schema.Schema.Type<typeof MediaTypeSchema>
  messageBodyWorkers: { [key: string]: unknown }
  parameterizedHeaders: {
    [key: string]: readonly Schema.Schema.Type<typeof ParameterizedHeaderSchema>[]
  }
  parent: MultiPartType
  providers: { [key: string]: unknown }
}

export const MultiPartSchema: Schema.Codec<MultiPartType, unknown> = Schema.Struct({
  bodyParts: Schema.Array(Schema.suspend(() => BodyPartSchema)).annotate({
    description:
      'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
    jsonSchemaExamples: [null],
  }),
  contentDisposition: ContentDispositionSchema,
  entity: Schema.Struct({}).annotate({
    description: 'An object that holds the main content or payload of the multipart entity.',
    jsonSchemaExamples: [null],
  }),
  headers: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing a map of header names to their respective values, where each value is an array of strings.',
    jsonSchemaExamples: [null],
  }),
  mediaType: MediaTypeSchema,
  messageBodyWorkers: Schema.Struct({}).annotate({
    description:
      'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
    jsonSchemaExamples: [null],
  }),
  parameterizedHeaders: Schema.Record(
    Schema.String,
    Schema.Array(ParameterizedHeaderSchema).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
    jsonSchemaExamples: [null],
  }),
  parent: Schema.suspend(() => MultiPartSchema),
  providers: Schema.Struct({}).annotate({
    description:
      'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type MultiPart = Schema.Schema.Type<typeof MultiPartSchema>

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FileColumnSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: 'The name of the column, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'The data type of the column, represented as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type FileColumn = Schema.Schema.Type<typeof FileColumnSchema>

export const DataSourceUpdateResponseSchema = Schema.Struct({
  datasourceId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The unique identifier for the data source. It is an integer formatted as int64.',
      jsonSchemaExamples: [null],
    }),
  datasourceName: Schema.String.annotate({
    description: 'The name of the data source. It is a string.',
    jsonSchemaExamples: [null],
  }),
  previewLink: Schema.String.annotate({
    description: 'A URL string that provides a preview link for the data source.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type DataSourceUpdateResponse = Schema.Schema.Type<typeof DataSourceUpdateResponseSchema>

export const FormDataContentDispositionSchema = Schema.Struct({
  creationDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was created, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  fileName: Schema.String.annotate({
    description:
      'A string indicating the name of the file associated with this content disposition.',
    jsonSchemaExamples: [null],
  }),
  modificationDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was last modified, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'A string representing the name associated with this content disposition.',
    jsonSchemaExamples: [null],
  }),
  parameters: Schema.Record(
    Schema.String,
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
    jsonSchemaExamples: [null],
  }),
  readDate: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description: 'The date and time when the file was last read, in ISO 8601 format.',
    jsonSchemaExamples: [null],
  }),
  size: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'An integer representing the size of the file in bytes.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.String.annotate({
    description: 'A string representing the type of content disposition.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type FormDataContentDisposition = Schema.Schema.Type<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = Schema.Struct({
  contentDisposition: ContentDispositionSchema,
  entity: Schema.Struct({}).annotate({
    description:
      'An object representing the entity of the form data part, which contains the actual data being submitted.',
    jsonSchemaExamples: [null],
  }),
  formDataContentDisposition: FormDataContentDispositionSchema,
  headers: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing the headers associated with this form data part, where each header can have multiple string values.',
    jsonSchemaExamples: [null],
  }),
  mediaType: MediaTypeSchema,
  messageBodyWorkers: Schema.Struct({}).annotate({
    description:
      'An object representing the message body workers, which are responsible for processing the body of the message.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description:
      'The name of the form data part, typically used to identify the part within the multipart request.',
    jsonSchemaExamples: [null],
  }),
  parameterizedHeaders: Schema.Record(
    Schema.String,
    Schema.Array(ParameterizedHeaderSchema).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
    jsonSchemaExamples: [null],
  }),
  parent: MultiPartSchema,
  providers: Schema.Struct({}).annotate({
    description: 'An object representing the providers associated with this form data part.',
    jsonSchemaExamples: [null],
  }),
  simple: Schema.Boolean.annotate({
    description:
      'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
    jsonSchemaExamples: [null],
  }),
  value: Schema.String.annotate({
    description:
      'The string value of the form data part, representing the actual data being submitted as a string.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type FormDataBodyPart = Schema.Schema.Type<typeof FormDataBodyPartSchema>

export const FormDataMultiPartSchema = Schema.Struct({
  bodyParts: Schema.Array(BodyPartSchema).annotate({
    description:
      'An array of BodyPart objects, each representing a part of the multipart form data.',
    jsonSchemaExamples: [null],
  }),
  contentDisposition: ContentDispositionSchema,
  entity: Schema.Struct({}).annotate({
    description:
      'An object representing the entity of the multipart form data, containing the actual data to be processed.',
    jsonSchemaExamples: [null],
  }),
  fields: Schema.Record(
    Schema.String,
    Schema.Array(FormDataBodyPartSchema).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
    jsonSchemaExamples: [null],
  }),
  headers: Schema.Record(
    Schema.String,
    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
    jsonSchemaExamples: [null],
  }),
  mediaType: MediaTypeSchema,
  messageBodyWorkers: Schema.Struct({}).annotate({
    description:
      'An object representing workers that process the message body of the multipart form data.',
    jsonSchemaExamples: [null],
  }),
  parameterizedHeaders: Schema.Record(
    Schema.String,
    Schema.Array(ParameterizedHeaderSchema).annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
    jsonSchemaExamples: [null],
  }),
  parent: MultiPartSchema,
  providers: Schema.Struct({}).annotate({
    description: 'An object representing providers associated with the multipart form data.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type FormDataMultiPart = Schema.Schema.Type<typeof FormDataMultiPartSchema>

export const DataSourceGetResponseSchema = Schema.Struct({
  columns: Schema.Array(FileColumnSchema).annotate({
    description: 'An array of FileColumn objects representing the columns in the data source.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.String.annotate({
    description: 'The creation date and time of the data source, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  datasourceId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The unique identifier for the data source, represented as a 64-bit integer.',
      jsonSchemaExamples: [null],
    }),
  datasourceName: Schema.String.annotate({
    description: 'The name of the data source, represented as a string.',
    jsonSchemaExamples: [null],
  }),
  datasourceType: Schema.Literal('FILE').annotate({
    description: "The type of the data source, which is a string with a valid value of 'FILE'.",
    jsonSchemaExamples: [null],
  }),
  lastIngestionStatus: Schema.Literals(['FAILED', 'IN_PROGRESS', 'SUCCESSFUL']).annotate({
    description:
      "The status of the last data ingestion process, represented as a string. Valid values include 'SUCCESSFUL', 'IN_PROGRESS', and 'FAILED'.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type DataSourceGetResponse = Schema.Schema.Type<typeof DataSourceGetResponseSchema>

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
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      bodyParts: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              contentDisposition: Schema.Struct({
                creationDate: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The date and time when the file was created, formatted as a date-time string.',
                  jsonSchemaExamples: [null],
                }),
                fileName: Schema.String.annotate({
                  description:
                    "The name of the file as a string, indicating the file's name in the content disposition.",
                  jsonSchemaExamples: [null],
                }),
                modificationDate: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The date and time when the file was last modified, formatted as a date-time string.',
                  jsonSchemaExamples: [null],
                }),
                parameters: Schema.Record(
                  Schema.String,
                  Schema.String.annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                  jsonSchemaExamples: [null],
                }),
                readDate: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The date and time when the file was last read, formatted as a date-time string.',
                  jsonSchemaExamples: [null],
                }),
                size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({
                    description:
                      "The size of the file as an integer, representing the file's size in bytes.",
                    jsonSchemaExamples: [null],
                  }),
                type: Schema.String.annotate({
                  description:
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  jsonSchemaExamples: [null],
                }),
              }).annotate({ jsonSchemaExamples: [null] }),
              entity: Schema.Struct({}).annotate({
                description:
                  'An object representing the actual content or payload of the body part.',
                jsonSchemaExamples: [null],
              }),
              headers: Schema.Record(
                Schema.String,
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })),
                  ),
                ).annotate({ jsonSchemaExamples: [null] }),
              ).annotate({
                description:
                  'An object containing the headers associated with this body part, where each header can have multiple string values.',
                jsonSchemaExamples: [null],
              }),
              mediaType: Schema.Struct({
                parameters: Schema.Record(
                  Schema.String,
                  Schema.String.annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing additional parameters for the media type, where each key-value pair is a string.',
                  jsonSchemaExamples: [null],
                }),
                subtype: Schema.String.annotate({
                  description: 'The specific subtype of the media, represented as a string.',
                  jsonSchemaExamples: [null],
                }),
                type: Schema.String.annotate({
                  description: 'The primary type of the media, represented as a string.',
                  jsonSchemaExamples: [null],
                }),
                wildcardSubtype: Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'A boolean indicating whether the media subtype is a wildcard.',
                    jsonSchemaExamples: [null],
                  }),
                wildcardType: Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'A boolean indicating whether the media type is a wildcard.',
                    jsonSchemaExamples: [null],
                  }),
              }).annotate({ jsonSchemaExamples: [null] }),
              messageBodyWorkers: Schema.Struct({}).annotate({
                description:
                  'An object representing workers that handle the processing of the message body.',
                jsonSchemaExamples: [null],
              }),
              parameterizedHeaders: Schema.Record(
                Schema.String,
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                ).annotate({ jsonSchemaExamples: [null] }),
              ).annotate({
                description:
                  'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                jsonSchemaExamples: [null],
              }),
              parent: Schema.Struct({
                bodyParts: Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(BodyPartSchema)),
                ).annotate({
                  description:
                    'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                  jsonSchemaExamples: [null],
                }),
                contentDisposition: Schema.Struct({
                  creationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was created, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  fileName: Schema.String.annotate({
                    description:
                      "The name of the file as a string, indicating the file's name in the content disposition.",
                    jsonSchemaExamples: [null],
                  }),
                  modificationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last modified, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                    jsonSchemaExamples: [null],
                  }),
                  readDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last read, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        "The size of the file as an integer, representing the file's size in bytes.",
                      jsonSchemaExamples: [null],
                    }),
                  type: Schema.String.annotate({
                    description:
                      'The type of content disposition, typically a string indicating how the content should be handled.',
                    jsonSchemaExamples: [null],
                  }),
                }).annotate({ jsonSchemaExamples: [null] }),
                entity: Schema.Struct({}).annotate({
                  description:
                    'An object that holds the main content or payload of the multipart entity.',
                  jsonSchemaExamples: [null],
                }),
                headers: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })),
                    ),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing a map of header names to their respective values, where each value is an array of strings.',
                  jsonSchemaExamples: [null],
                }),
                mediaType: Schema.Struct({
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the media type, where each key-value pair is a string.',
                    jsonSchemaExamples: [null],
                  }),
                  subtype: Schema.String.annotate({
                    description: 'The specific subtype of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  type: Schema.String.annotate({
                    description: 'The primary type of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  wildcardSubtype: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media subtype is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                  wildcardType: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media type is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                }).annotate({ jsonSchemaExamples: [null] }),
                messageBodyWorkers: Schema.Struct({}).annotate({
                  description:
                    'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                  jsonSchemaExamples: [null],
                }),
                parameterizedHeaders: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                  jsonSchemaExamples: [null],
                }),
                parent: MultiPartSchema,
                providers: Schema.Struct({}).annotate({
                  description:
                    'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                  jsonSchemaExamples: [null],
                }),
              }).annotate({ jsonSchemaExamples: [null] }),
              providers: Schema.Struct({}).annotate({
                description:
                  'An object representing providers that supply additional handling or processing for the body part.',
                jsonSchemaExamples: [null],
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
        ),
      ).annotate({
        description:
          'An array of BodyPart objects, each representing a part of the multipart form data.',
        jsonSchemaExamples: [null],
      }),
      contentDisposition: Schema.Struct({
        creationDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time when the file was created, formatted as a date-time string.',
          jsonSchemaExamples: [null],
        }),
        fileName: Schema.String.annotate({
          description:
            "The name of the file as a string, indicating the file's name in the content disposition.",
          jsonSchemaExamples: [null],
        }),
        modificationDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time when the file was last modified, formatted as a date-time string.',
          jsonSchemaExamples: [null],
        }),
        parameters: Schema.Record(
          Schema.String,
          Schema.String.annotate({ jsonSchemaExamples: [null] }),
        ).annotate({
          description:
            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
          jsonSchemaExamples: [null],
        }),
        readDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time when the file was last read, formatted as a date-time string.',
          jsonSchemaExamples: [null],
        }),
        size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              "The size of the file as an integer, representing the file's size in bytes.",
            jsonSchemaExamples: [null],
          }),
        type: Schema.String.annotate({
          description:
            'The type of content disposition, typically a string indicating how the content should be handled.',
          jsonSchemaExamples: [null],
        }),
      }).annotate({ jsonSchemaExamples: [null] }),
      entity: Schema.Struct({}).annotate({
        description:
          'An object representing the entity of the multipart form data, containing the actual data to be processed.',
        jsonSchemaExamples: [null],
      }),
      fields: Schema.Record(
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                contentDisposition: Schema.Struct({
                  creationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was created, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  fileName: Schema.String.annotate({
                    description:
                      "The name of the file as a string, indicating the file's name in the content disposition.",
                    jsonSchemaExamples: [null],
                  }),
                  modificationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last modified, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                    jsonSchemaExamples: [null],
                  }),
                  readDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last read, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        "The size of the file as an integer, representing the file's size in bytes.",
                      jsonSchemaExamples: [null],
                    }),
                  type: Schema.String.annotate({
                    description:
                      'The type of content disposition, typically a string indicating how the content should be handled.',
                    jsonSchemaExamples: [null],
                  }),
                }).annotate({ jsonSchemaExamples: [null] }),
                entity: Schema.Struct({}).annotate({
                  description:
                    'An object representing the entity of the form data part, which contains the actual data being submitted.',
                  jsonSchemaExamples: [null],
                }),
                formDataContentDisposition: Schema.Struct({
                  creationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'The date and time when the file was created, in ISO 8601 format.',
                    jsonSchemaExamples: [null],
                  }),
                  fileName: Schema.String.annotate({
                    description:
                      'A string indicating the name of the file associated with this content disposition.',
                    jsonSchemaExamples: [null],
                  }),
                  modificationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last modified, in ISO 8601 format.',
                    jsonSchemaExamples: [null],
                  }),
                  name: Schema.String.annotate({
                    description:
                      'A string representing the name associated with this content disposition.',
                    jsonSchemaExamples: [null],
                  }),
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  readDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last read, in ISO 8601 format.',
                    jsonSchemaExamples: [null],
                  }),
                  size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description: 'An integer representing the size of the file in bytes.',
                      jsonSchemaExamples: [null],
                    }),
                  type: Schema.String.annotate({
                    description: 'A string representing the type of content disposition.',
                    jsonSchemaExamples: [null],
                  }),
                }).annotate({ jsonSchemaExamples: [null] }),
                headers: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })),
                    ),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing the headers associated with this form data part, where each header can have multiple string values.',
                  jsonSchemaExamples: [null],
                }),
                mediaType: Schema.Struct({
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the media type, where each key-value pair is a string.',
                    jsonSchemaExamples: [null],
                  }),
                  subtype: Schema.String.annotate({
                    description: 'The specific subtype of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  type: Schema.String.annotate({
                    description: 'The primary type of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  wildcardSubtype: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media subtype is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                  wildcardType: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media type is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                }).annotate({ jsonSchemaExamples: [null] }),
                messageBodyWorkers: Schema.Struct({}).annotate({
                  description:
                    'An object representing the message body workers, which are responsible for processing the body of the message.',
                  jsonSchemaExamples: [null],
                }),
                name: Schema.String.annotate({
                  description:
                    'The name of the form data part, typically used to identify the part within the multipart request.',
                  jsonSchemaExamples: [null],
                }),
                parameterizedHeaders: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
                  jsonSchemaExamples: [null],
                }),
                parent: Schema.Struct({
                  bodyParts: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          contentDisposition: Schema.Struct({
                            creationDate: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The date and time when the file was created, formatted as a date-time string.',
                              jsonSchemaExamples: [null],
                            }),
                            fileName: Schema.String.annotate({
                              description:
                                "The name of the file as a string, indicating the file's name in the content disposition.",
                              jsonSchemaExamples: [null],
                            }),
                            modificationDate: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The date and time when the file was last modified, formatted as a date-time string.',
                              jsonSchemaExamples: [null],
                            }),
                            parameters: Schema.Record(
                              Schema.String,
                              Schema.String.annotate({ jsonSchemaExamples: [null] }),
                            ).annotate({
                              description:
                                'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                              jsonSchemaExamples: [null],
                            }),
                            readDate: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The date and time when the file was last read, formatted as a date-time string.',
                              jsonSchemaExamples: [null],
                            }),
                            size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt32())
                              .annotate({
                                description:
                                  "The size of the file as an integer, representing the file's size in bytes.",
                                jsonSchemaExamples: [null],
                              }),
                            type: Schema.String.annotate({
                              description:
                                'The type of content disposition, typically a string indicating how the content should be handled.',
                              jsonSchemaExamples: [null],
                            }),
                          }).annotate({ jsonSchemaExamples: [null] }),
                          entity: Schema.Struct({}).annotate({
                            description:
                              'An object representing the actual content or payload of the body part.',
                            jsonSchemaExamples: [null],
                          }),
                          headers: Schema.Record(
                            Schema.String,
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.annotate({ jsonSchemaExamples: [null] }),
                                ),
                              ),
                            ).annotate({ jsonSchemaExamples: [null] }),
                          ).annotate({
                            description:
                              'An object containing the headers associated with this body part, where each header can have multiple string values.',
                            jsonSchemaExamples: [null],
                          }),
                          mediaType: Schema.Struct({
                            parameters: Schema.Record(
                              Schema.String,
                              Schema.String.annotate({ jsonSchemaExamples: [null] }),
                            ).annotate({
                              description:
                                'An object containing additional parameters for the media type, where each key-value pair is a string.',
                              jsonSchemaExamples: [null],
                            }),
                            subtype: Schema.String.annotate({
                              description:
                                'The specific subtype of the media, represented as a string.',
                              jsonSchemaExamples: [null],
                            }),
                            type: Schema.String.annotate({
                              description:
                                'The primary type of the media, represented as a string.',
                              jsonSchemaExamples: [null],
                            }),
                            wildcardSubtype: Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Boolean,
                                  SchemaTransformation.transform({
                                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    encode: (output) => (output ? 'true' : 'false'),
                                  }),
                                ),
                              )
                              .annotate({
                                description:
                                  'A boolean indicating whether the media subtype is a wildcard.',
                                jsonSchemaExamples: [null],
                              }),
                            wildcardType: Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Boolean,
                                  SchemaTransformation.transform({
                                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    encode: (output) => (output ? 'true' : 'false'),
                                  }),
                                ),
                              )
                              .annotate({
                                description:
                                  'A boolean indicating whether the media type is a wildcard.',
                                jsonSchemaExamples: [null],
                              }),
                          }).annotate({ jsonSchemaExamples: [null] }),
                          messageBodyWorkers: Schema.Struct({}).annotate({
                            description:
                              'An object representing workers that handle the processing of the message body.',
                            jsonSchemaExamples: [null],
                          }),
                          parameterizedHeaders: Schema.Record(
                            Schema.String,
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                            ).annotate({ jsonSchemaExamples: [null] }),
                          ).annotate({
                            description:
                              'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                            jsonSchemaExamples: [null],
                          }),
                          parent: MultiPartSchema,
                          providers: Schema.Struct({}).annotate({
                            description:
                              'An object representing providers that supply additional handling or processing for the body part.',
                            jsonSchemaExamples: [null],
                          }),
                        }).annotate({ jsonSchemaExamples: [null] }),
                      ),
                    ),
                  ).annotate({
                    description:
                      'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                    jsonSchemaExamples: [null],
                  }),
                  contentDisposition: Schema.Struct({
                    creationDate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The date and time when the file was created, formatted as a date-time string.',
                      jsonSchemaExamples: [null],
                    }),
                    fileName: Schema.String.annotate({
                      description:
                        "The name of the file as a string, indicating the file's name in the content disposition.",
                      jsonSchemaExamples: [null],
                    }),
                    modificationDate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The date and time when the file was last modified, formatted as a date-time string.',
                      jsonSchemaExamples: [null],
                    }),
                    parameters: Schema.Record(
                      Schema.String,
                      Schema.String.annotate({ jsonSchemaExamples: [null] }),
                    ).annotate({
                      description:
                        'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                      jsonSchemaExamples: [null],
                    }),
                    readDate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The date and time when the file was last read, formatted as a date-time string.',
                      jsonSchemaExamples: [null],
                    }),
                    size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32())
                      .annotate({
                        description:
                          "The size of the file as an integer, representing the file's size in bytes.",
                        jsonSchemaExamples: [null],
                      }),
                    type: Schema.String.annotate({
                      description:
                        'The type of content disposition, typically a string indicating how the content should be handled.',
                      jsonSchemaExamples: [null],
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                  entity: Schema.Struct({}).annotate({
                    description:
                      'An object that holds the main content or payload of the multipart entity.',
                    jsonSchemaExamples: [null],
                  }),
                  headers: Schema.Record(
                    Schema.String,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })),
                      ),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing a map of header names to their respective values, where each value is an array of strings.',
                    jsonSchemaExamples: [null],
                  }),
                  mediaType: Schema.Struct({
                    parameters: Schema.Record(
                      Schema.String,
                      Schema.String.annotate({ jsonSchemaExamples: [null] }),
                    ).annotate({
                      description:
                        'An object containing additional parameters for the media type, where each key-value pair is a string.',
                      jsonSchemaExamples: [null],
                    }),
                    subtype: Schema.String.annotate({
                      description: 'The specific subtype of the media, represented as a string.',
                      jsonSchemaExamples: [null],
                    }),
                    type: Schema.String.annotate({
                      description: 'The primary type of the media, represented as a string.',
                      jsonSchemaExamples: [null],
                    }),
                    wildcardSubtype: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          'A boolean indicating whether the media subtype is a wildcard.',
                        jsonSchemaExamples: [null],
                      }),
                    wildcardType: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description: 'A boolean indicating whether the media type is a wildcard.',
                        jsonSchemaExamples: [null],
                      }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                  messageBodyWorkers: Schema.Struct({}).annotate({
                    description:
                      'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                    jsonSchemaExamples: [null],
                  }),
                  parameterizedHeaders: Schema.Record(
                    Schema.String,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                    jsonSchemaExamples: [null],
                  }),
                  parent: MultiPartSchema,
                  providers: Schema.Struct({}).annotate({
                    description:
                      'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                    jsonSchemaExamples: [null],
                  }),
                }).annotate({ jsonSchemaExamples: [null] }),
                providers: Schema.Struct({}).annotate({
                  description:
                    'An object representing the providers associated with this form data part.',
                  jsonSchemaExamples: [null],
                }),
                simple: Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
                    jsonSchemaExamples: [null],
                  }),
                value: Schema.String.annotate({
                  description:
                    'The string value of the form data part, representing the actual data being submitted as a string.',
                  jsonSchemaExamples: [null],
                }),
              }).annotate({ jsonSchemaExamples: [null] }),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ).annotate({
        description:
          'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
        jsonSchemaExamples: [null],
      }),
      headers: Schema.Record(
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ).annotate({
        description:
          'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
        jsonSchemaExamples: [null],
      }),
      mediaType: Schema.Struct({
        parameters: Schema.Record(
          Schema.String,
          Schema.String.annotate({ jsonSchemaExamples: [null] }),
        ).annotate({
          description:
            'An object containing additional parameters for the media type, where each key-value pair is a string.',
          jsonSchemaExamples: [null],
        }),
        subtype: Schema.String.annotate({
          description: 'The specific subtype of the media, represented as a string.',
          jsonSchemaExamples: [null],
        }),
        type: Schema.String.annotate({
          description: 'The primary type of the media, represented as a string.',
          jsonSchemaExamples: [null],
        }),
        wildcardSubtype: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'A boolean indicating whether the media subtype is a wildcard.',
            jsonSchemaExamples: [null],
          }),
        wildcardType: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'A boolean indicating whether the media type is a wildcard.',
            jsonSchemaExamples: [null],
          }),
      }).annotate({ jsonSchemaExamples: [null] }),
      messageBodyWorkers: Schema.Struct({}).annotate({
        description:
          'An object representing workers that process the message body of the multipart form data.',
        jsonSchemaExamples: [null],
      }),
      parameterizedHeaders: Schema.Record(
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
        ).annotate({ jsonSchemaExamples: [null] }),
      ).annotate({
        description:
          'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
        jsonSchemaExamples: [null],
      }),
      parent: Schema.Struct({
        bodyParts: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                contentDisposition: Schema.Struct({
                  creationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was created, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  fileName: Schema.String.annotate({
                    description:
                      "The name of the file as a string, indicating the file's name in the content disposition.",
                    jsonSchemaExamples: [null],
                  }),
                  modificationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last modified, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                    jsonSchemaExamples: [null],
                  }),
                  readDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last read, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        "The size of the file as an integer, representing the file's size in bytes.",
                      jsonSchemaExamples: [null],
                    }),
                  type: Schema.String.annotate({
                    description:
                      'The type of content disposition, typically a string indicating how the content should be handled.',
                    jsonSchemaExamples: [null],
                  }),
                }).annotate({ jsonSchemaExamples: [null] }),
                entity: Schema.Struct({}).annotate({
                  description:
                    'An object representing the actual content or payload of the body part.',
                  jsonSchemaExamples: [null],
                }),
                headers: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })),
                    ),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing the headers associated with this body part, where each header can have multiple string values.',
                  jsonSchemaExamples: [null],
                }),
                mediaType: Schema.Struct({
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the media type, where each key-value pair is a string.',
                    jsonSchemaExamples: [null],
                  }),
                  subtype: Schema.String.annotate({
                    description: 'The specific subtype of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  type: Schema.String.annotate({
                    description: 'The primary type of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  wildcardSubtype: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media subtype is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                  wildcardType: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media type is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                }).annotate({ jsonSchemaExamples: [null] }),
                messageBodyWorkers: Schema.Struct({}).annotate({
                  description:
                    'An object representing workers that handle the processing of the message body.',
                  jsonSchemaExamples: [null],
                }),
                parameterizedHeaders: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                  jsonSchemaExamples: [null],
                }),
                parent: MultiPartSchema,
                providers: Schema.Struct({}).annotate({
                  description:
                    'An object representing providers that supply additional handling or processing for the body part.',
                  jsonSchemaExamples: [null],
                }),
              }).annotate({ jsonSchemaExamples: [null] }),
            ),
          ),
        ).annotate({
          description:
            'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
          jsonSchemaExamples: [null],
        }),
        contentDisposition: Schema.Struct({
          creationDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The date and time when the file was created, formatted as a date-time string.',
            jsonSchemaExamples: [null],
          }),
          fileName: Schema.String.annotate({
            description:
              "The name of the file as a string, indicating the file's name in the content disposition.",
            jsonSchemaExamples: [null],
          }),
          modificationDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The date and time when the file was last modified, formatted as a date-time string.',
            jsonSchemaExamples: [null],
          }),
          parameters: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
            jsonSchemaExamples: [null],
          }),
          readDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The date and time when the file was last read, formatted as a date-time string.',
            jsonSchemaExamples: [null],
          }),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                "The size of the file as an integer, representing the file's size in bytes.",
              jsonSchemaExamples: [null],
            }),
          type: Schema.String.annotate({
            description:
              'The type of content disposition, typically a string indicating how the content should be handled.',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
        entity: Schema.Struct({}).annotate({
          description: 'An object that holds the main content or payload of the multipart entity.',
          jsonSchemaExamples: [null],
        }),
        headers: Schema.Record(
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
          ).annotate({ jsonSchemaExamples: [null] }),
        ).annotate({
          description:
            'An object containing a map of header names to their respective values, where each value is an array of strings.',
          jsonSchemaExamples: [null],
        }),
        mediaType: Schema.Struct({
          parameters: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An object containing additional parameters for the media type, where each key-value pair is a string.',
            jsonSchemaExamples: [null],
          }),
          subtype: Schema.String.annotate({
            description: 'The specific subtype of the media, represented as a string.',
            jsonSchemaExamples: [null],
          }),
          type: Schema.String.annotate({
            description: 'The primary type of the media, represented as a string.',
            jsonSchemaExamples: [null],
          }),
          wildcardSubtype: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'A boolean indicating whether the media subtype is a wildcard.',
              jsonSchemaExamples: [null],
            }),
          wildcardType: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'A boolean indicating whether the media type is a wildcard.',
              jsonSchemaExamples: [null],
            }),
        }).annotate({ jsonSchemaExamples: [null] }),
        messageBodyWorkers: Schema.Struct({}).annotate({
          description:
            'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
          jsonSchemaExamples: [null],
        }),
        parameterizedHeaders: Schema.Record(
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
          ).annotate({ jsonSchemaExamples: [null] }),
        ).annotate({
          description:
            'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
          jsonSchemaExamples: [null],
        }),
        parent: MultiPartSchema,
        providers: Schema.Struct({}).annotate({
          description:
            'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
          jsonSchemaExamples: [null],
        }),
      }).annotate({ jsonSchemaExamples: [null] }),
      providers: Schema.Struct({}).annotate({
        description: 'An object representing providers associated with the multipart form data.',
        jsonSchemaExamples: [null],
      }),
    }).annotate({ jsonSchemaExamples: [null] }),
  ),
})

export const getDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      datasourceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DataSourceGetResponseSchema),
})

export const putDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      datasourceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  form: Schema.toStandardSchemaV1(
    Schema.Struct({
      bodyParts: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Struct({
              contentDisposition: Schema.Struct({
                creationDate: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The date and time when the file was created, formatted as a date-time string.',
                  jsonSchemaExamples: [null],
                }),
                fileName: Schema.String.annotate({
                  description:
                    "The name of the file as a string, indicating the file's name in the content disposition.",
                  jsonSchemaExamples: [null],
                }),
                modificationDate: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The date and time when the file was last modified, formatted as a date-time string.',
                  jsonSchemaExamples: [null],
                }),
                parameters: Schema.Record(
                  Schema.String,
                  Schema.String.annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                  jsonSchemaExamples: [null],
                }),
                readDate: Schema.String.check(
                  Schema.isPattern(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ).annotate({
                  description:
                    'The date and time when the file was last read, formatted as a date-time string.',
                  jsonSchemaExamples: [null],
                }),
                size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                  .pipe(
                    Schema.decodeTo(
                      Schema.Finite,
                      SchemaTransformation.transform({
                        decode: (input) => Number(input),
                        encode: (output) => String(output),
                      }),
                    ),
                  )
                  .check(Schema.isInt32())
                  .annotate({
                    description:
                      "The size of the file as an integer, representing the file's size in bytes.",
                    jsonSchemaExamples: [null],
                  }),
                type: Schema.String.annotate({
                  description:
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  jsonSchemaExamples: [null],
                }),
              }).annotate({ jsonSchemaExamples: [null] }),
              entity: Schema.Struct({}).annotate({
                description:
                  'An object representing the actual content or payload of the body part.',
                jsonSchemaExamples: [null],
              }),
              headers: Schema.Record(
                Schema.String,
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(
                    Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })),
                  ),
                ).annotate({ jsonSchemaExamples: [null] }),
              ).annotate({
                description:
                  'An object containing the headers associated with this body part, where each header can have multiple string values.',
                jsonSchemaExamples: [null],
              }),
              mediaType: Schema.Struct({
                parameters: Schema.Record(
                  Schema.String,
                  Schema.String.annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing additional parameters for the media type, where each key-value pair is a string.',
                  jsonSchemaExamples: [null],
                }),
                subtype: Schema.String.annotate({
                  description: 'The specific subtype of the media, represented as a string.',
                  jsonSchemaExamples: [null],
                }),
                type: Schema.String.annotate({
                  description: 'The primary type of the media, represented as a string.',
                  jsonSchemaExamples: [null],
                }),
                wildcardSubtype: Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'A boolean indicating whether the media subtype is a wildcard.',
                    jsonSchemaExamples: [null],
                  }),
                wildcardType: Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description: 'A boolean indicating whether the media type is a wildcard.',
                    jsonSchemaExamples: [null],
                  }),
              }).annotate({ jsonSchemaExamples: [null] }),
              messageBodyWorkers: Schema.Struct({}).annotate({
                description:
                  'An object representing workers that handle the processing of the message body.',
                jsonSchemaExamples: [null],
              }),
              parameterizedHeaders: Schema.Record(
                Schema.String,
                Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                ).annotate({ jsonSchemaExamples: [null] }),
              ).annotate({
                description:
                  'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                jsonSchemaExamples: [null],
              }),
              parent: Schema.Struct({
                bodyParts: Schema.Unknown.pipe(
                  Schema.decodeTo(
                    Schema.Unknown,
                    SchemaTransformation.transform<unknown, unknown>({
                      decode: (input) =>
                        input === undefined || Array.isArray(input) ? input : [input],
                      encode: (output) => output,
                    }),
                  ),
                  Schema.decodeTo(Schema.Array(BodyPartSchema)),
                ).annotate({
                  description:
                    'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                  jsonSchemaExamples: [null],
                }),
                contentDisposition: Schema.Struct({
                  creationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was created, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  fileName: Schema.String.annotate({
                    description:
                      "The name of the file as a string, indicating the file's name in the content disposition.",
                    jsonSchemaExamples: [null],
                  }),
                  modificationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last modified, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                    jsonSchemaExamples: [null],
                  }),
                  readDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last read, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        "The size of the file as an integer, representing the file's size in bytes.",
                      jsonSchemaExamples: [null],
                    }),
                  type: Schema.String.annotate({
                    description:
                      'The type of content disposition, typically a string indicating how the content should be handled.',
                    jsonSchemaExamples: [null],
                  }),
                }).annotate({ jsonSchemaExamples: [null] }),
                entity: Schema.Struct({}).annotate({
                  description:
                    'An object that holds the main content or payload of the multipart entity.',
                  jsonSchemaExamples: [null],
                }),
                headers: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })),
                    ),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing a map of header names to their respective values, where each value is an array of strings.',
                  jsonSchemaExamples: [null],
                }),
                mediaType: Schema.Struct({
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the media type, where each key-value pair is a string.',
                    jsonSchemaExamples: [null],
                  }),
                  subtype: Schema.String.annotate({
                    description: 'The specific subtype of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  type: Schema.String.annotate({
                    description: 'The primary type of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  wildcardSubtype: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media subtype is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                  wildcardType: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media type is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                }).annotate({ jsonSchemaExamples: [null] }),
                messageBodyWorkers: Schema.Struct({}).annotate({
                  description:
                    'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                  jsonSchemaExamples: [null],
                }),
                parameterizedHeaders: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                  jsonSchemaExamples: [null],
                }),
                parent: MultiPartSchema,
                providers: Schema.Struct({}).annotate({
                  description:
                    'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                  jsonSchemaExamples: [null],
                }),
              }).annotate({ jsonSchemaExamples: [null] }),
              providers: Schema.Struct({}).annotate({
                description:
                  'An object representing providers that supply additional handling or processing for the body part.',
                jsonSchemaExamples: [null],
              }),
            }).annotate({ jsonSchemaExamples: [null] }),
          ),
        ),
      ).annotate({
        description:
          'An array of BodyPart objects, each representing a part of the multipart form data.',
        jsonSchemaExamples: [null],
      }),
      contentDisposition: Schema.Struct({
        creationDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time when the file was created, formatted as a date-time string.',
          jsonSchemaExamples: [null],
        }),
        fileName: Schema.String.annotate({
          description:
            "The name of the file as a string, indicating the file's name in the content disposition.",
          jsonSchemaExamples: [null],
        }),
        modificationDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time when the file was last modified, formatted as a date-time string.',
          jsonSchemaExamples: [null],
        }),
        parameters: Schema.Record(
          Schema.String,
          Schema.String.annotate({ jsonSchemaExamples: [null] }),
        ).annotate({
          description:
            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
          jsonSchemaExamples: [null],
        }),
        readDate: Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({
          description:
            'The date and time when the file was last read, formatted as a date-time string.',
          jsonSchemaExamples: [null],
        }),
        size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({
            description:
              "The size of the file as an integer, representing the file's size in bytes.",
            jsonSchemaExamples: [null],
          }),
        type: Schema.String.annotate({
          description:
            'The type of content disposition, typically a string indicating how the content should be handled.',
          jsonSchemaExamples: [null],
        }),
      }).annotate({ jsonSchemaExamples: [null] }),
      entity: Schema.Struct({}).annotate({
        description:
          'An object representing the entity of the multipart form data, containing the actual data to be processed.',
        jsonSchemaExamples: [null],
      }),
      fields: Schema.Record(
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                contentDisposition: Schema.Struct({
                  creationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was created, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  fileName: Schema.String.annotate({
                    description:
                      "The name of the file as a string, indicating the file's name in the content disposition.",
                    jsonSchemaExamples: [null],
                  }),
                  modificationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last modified, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                    jsonSchemaExamples: [null],
                  }),
                  readDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last read, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        "The size of the file as an integer, representing the file's size in bytes.",
                      jsonSchemaExamples: [null],
                    }),
                  type: Schema.String.annotate({
                    description:
                      'The type of content disposition, typically a string indicating how the content should be handled.',
                    jsonSchemaExamples: [null],
                  }),
                }).annotate({ jsonSchemaExamples: [null] }),
                entity: Schema.Struct({}).annotate({
                  description:
                    'An object representing the entity of the form data part, which contains the actual data being submitted.',
                  jsonSchemaExamples: [null],
                }),
                formDataContentDisposition: Schema.Struct({
                  creationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description: 'The date and time when the file was created, in ISO 8601 format.',
                    jsonSchemaExamples: [null],
                  }),
                  fileName: Schema.String.annotate({
                    description:
                      'A string indicating the name of the file associated with this content disposition.',
                    jsonSchemaExamples: [null],
                  }),
                  modificationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last modified, in ISO 8601 format.',
                    jsonSchemaExamples: [null],
                  }),
                  name: Schema.String.annotate({
                    description:
                      'A string representing the name associated with this content disposition.',
                    jsonSchemaExamples: [null],
                  }),
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  readDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last read, in ISO 8601 format.',
                    jsonSchemaExamples: [null],
                  }),
                  size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description: 'An integer representing the size of the file in bytes.',
                      jsonSchemaExamples: [null],
                    }),
                  type: Schema.String.annotate({
                    description: 'A string representing the type of content disposition.',
                    jsonSchemaExamples: [null],
                  }),
                }).annotate({ jsonSchemaExamples: [null] }),
                headers: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })),
                    ),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing the headers associated with this form data part, where each header can have multiple string values.',
                  jsonSchemaExamples: [null],
                }),
                mediaType: Schema.Struct({
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the media type, where each key-value pair is a string.',
                    jsonSchemaExamples: [null],
                  }),
                  subtype: Schema.String.annotate({
                    description: 'The specific subtype of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  type: Schema.String.annotate({
                    description: 'The primary type of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  wildcardSubtype: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media subtype is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                  wildcardType: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media type is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                }).annotate({ jsonSchemaExamples: [null] }),
                messageBodyWorkers: Schema.Struct({}).annotate({
                  description:
                    'An object representing the message body workers, which are responsible for processing the body of the message.',
                  jsonSchemaExamples: [null],
                }),
                name: Schema.String.annotate({
                  description:
                    'The name of the form data part, typically used to identify the part within the multipart request.',
                  jsonSchemaExamples: [null],
                }),
                parameterizedHeaders: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
                  jsonSchemaExamples: [null],
                }),
                parent: Schema.Struct({
                  bodyParts: Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(
                        Schema.Struct({
                          contentDisposition: Schema.Struct({
                            creationDate: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The date and time when the file was created, formatted as a date-time string.',
                              jsonSchemaExamples: [null],
                            }),
                            fileName: Schema.String.annotate({
                              description:
                                "The name of the file as a string, indicating the file's name in the content disposition.",
                              jsonSchemaExamples: [null],
                            }),
                            modificationDate: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The date and time when the file was last modified, formatted as a date-time string.',
                              jsonSchemaExamples: [null],
                            }),
                            parameters: Schema.Record(
                              Schema.String,
                              Schema.String.annotate({ jsonSchemaExamples: [null] }),
                            ).annotate({
                              description:
                                'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                              jsonSchemaExamples: [null],
                            }),
                            readDate: Schema.String.check(
                              Schema.isPattern(
                                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                              ),
                            ).annotate({
                              description:
                                'The date and time when the file was last read, formatted as a date-time string.',
                              jsonSchemaExamples: [null],
                            }),
                            size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Finite,
                                  SchemaTransformation.transform({
                                    decode: (input) => Number(input),
                                    encode: (output) => String(output),
                                  }),
                                ),
                              )
                              .check(Schema.isInt32())
                              .annotate({
                                description:
                                  "The size of the file as an integer, representing the file's size in bytes.",
                                jsonSchemaExamples: [null],
                              }),
                            type: Schema.String.annotate({
                              description:
                                'The type of content disposition, typically a string indicating how the content should be handled.',
                              jsonSchemaExamples: [null],
                            }),
                          }).annotate({ jsonSchemaExamples: [null] }),
                          entity: Schema.Struct({}).annotate({
                            description:
                              'An object representing the actual content or payload of the body part.',
                            jsonSchemaExamples: [null],
                          }),
                          headers: Schema.Record(
                            Schema.String,
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(
                                Schema.Array(
                                  Schema.String.annotate({ jsonSchemaExamples: [null] }),
                                ),
                              ),
                            ).annotate({ jsonSchemaExamples: [null] }),
                          ).annotate({
                            description:
                              'An object containing the headers associated with this body part, where each header can have multiple string values.',
                            jsonSchemaExamples: [null],
                          }),
                          mediaType: Schema.Struct({
                            parameters: Schema.Record(
                              Schema.String,
                              Schema.String.annotate({ jsonSchemaExamples: [null] }),
                            ).annotate({
                              description:
                                'An object containing additional parameters for the media type, where each key-value pair is a string.',
                              jsonSchemaExamples: [null],
                            }),
                            subtype: Schema.String.annotate({
                              description:
                                'The specific subtype of the media, represented as a string.',
                              jsonSchemaExamples: [null],
                            }),
                            type: Schema.String.annotate({
                              description:
                                'The primary type of the media, represented as a string.',
                              jsonSchemaExamples: [null],
                            }),
                            wildcardSubtype: Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Boolean,
                                  SchemaTransformation.transform({
                                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    encode: (output) => (output ? 'true' : 'false'),
                                  }),
                                ),
                              )
                              .annotate({
                                description:
                                  'A boolean indicating whether the media subtype is a wildcard.',
                                jsonSchemaExamples: [null],
                              }),
                            wildcardType: Schema.String.check(
                              Schema.isPattern(
                                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                              ),
                            )
                              .pipe(
                                Schema.decodeTo(
                                  Schema.Boolean,
                                  SchemaTransformation.transform({
                                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                                    encode: (output) => (output ? 'true' : 'false'),
                                  }),
                                ),
                              )
                              .annotate({
                                description:
                                  'A boolean indicating whether the media type is a wildcard.',
                                jsonSchemaExamples: [null],
                              }),
                          }).annotate({ jsonSchemaExamples: [null] }),
                          messageBodyWorkers: Schema.Struct({}).annotate({
                            description:
                              'An object representing workers that handle the processing of the message body.',
                            jsonSchemaExamples: [null],
                          }),
                          parameterizedHeaders: Schema.Record(
                            Schema.String,
                            Schema.Unknown.pipe(
                              Schema.decodeTo(
                                Schema.Unknown,
                                SchemaTransformation.transform<unknown, unknown>({
                                  decode: (input) =>
                                    input === undefined || Array.isArray(input) ? input : [input],
                                  encode: (output) => output,
                                }),
                              ),
                              Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                            ).annotate({ jsonSchemaExamples: [null] }),
                          ).annotate({
                            description:
                              'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                            jsonSchemaExamples: [null],
                          }),
                          parent: MultiPartSchema,
                          providers: Schema.Struct({}).annotate({
                            description:
                              'An object representing providers that supply additional handling or processing for the body part.',
                            jsonSchemaExamples: [null],
                          }),
                        }).annotate({ jsonSchemaExamples: [null] }),
                      ),
                    ),
                  ).annotate({
                    description:
                      'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                    jsonSchemaExamples: [null],
                  }),
                  contentDisposition: Schema.Struct({
                    creationDate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The date and time when the file was created, formatted as a date-time string.',
                      jsonSchemaExamples: [null],
                    }),
                    fileName: Schema.String.annotate({
                      description:
                        "The name of the file as a string, indicating the file's name in the content disposition.",
                      jsonSchemaExamples: [null],
                    }),
                    modificationDate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The date and time when the file was last modified, formatted as a date-time string.',
                      jsonSchemaExamples: [null],
                    }),
                    parameters: Schema.Record(
                      Schema.String,
                      Schema.String.annotate({ jsonSchemaExamples: [null] }),
                    ).annotate({
                      description:
                        'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                      jsonSchemaExamples: [null],
                    }),
                    readDate: Schema.String.check(
                      Schema.isPattern(
                        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                      ),
                    ).annotate({
                      description:
                        'The date and time when the file was last read, formatted as a date-time string.',
                      jsonSchemaExamples: [null],
                    }),
                    size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt32())
                      .annotate({
                        description:
                          "The size of the file as an integer, representing the file's size in bytes.",
                        jsonSchemaExamples: [null],
                      }),
                    type: Schema.String.annotate({
                      description:
                        'The type of content disposition, typically a string indicating how the content should be handled.',
                      jsonSchemaExamples: [null],
                    }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                  entity: Schema.Struct({}).annotate({
                    description:
                      'An object that holds the main content or payload of the multipart entity.',
                    jsonSchemaExamples: [null],
                  }),
                  headers: Schema.Record(
                    Schema.String,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(
                        Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })),
                      ),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing a map of header names to their respective values, where each value is an array of strings.',
                    jsonSchemaExamples: [null],
                  }),
                  mediaType: Schema.Struct({
                    parameters: Schema.Record(
                      Schema.String,
                      Schema.String.annotate({ jsonSchemaExamples: [null] }),
                    ).annotate({
                      description:
                        'An object containing additional parameters for the media type, where each key-value pair is a string.',
                      jsonSchemaExamples: [null],
                    }),
                    subtype: Schema.String.annotate({
                      description: 'The specific subtype of the media, represented as a string.',
                      jsonSchemaExamples: [null],
                    }),
                    type: Schema.String.annotate({
                      description: 'The primary type of the media, represented as a string.',
                      jsonSchemaExamples: [null],
                    }),
                    wildcardSubtype: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description:
                          'A boolean indicating whether the media subtype is a wildcard.',
                        jsonSchemaExamples: [null],
                      }),
                    wildcardType: Schema.String.check(
                      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                    )
                      .pipe(
                        Schema.decodeTo(
                          Schema.Boolean,
                          SchemaTransformation.transform({
                            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                            encode: (output) => (output ? 'true' : 'false'),
                          }),
                        ),
                      )
                      .annotate({
                        description: 'A boolean indicating whether the media type is a wildcard.',
                        jsonSchemaExamples: [null],
                      }),
                  }).annotate({ jsonSchemaExamples: [null] }),
                  messageBodyWorkers: Schema.Struct({}).annotate({
                    description:
                      'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                    jsonSchemaExamples: [null],
                  }),
                  parameterizedHeaders: Schema.Record(
                    Schema.String,
                    Schema.Unknown.pipe(
                      Schema.decodeTo(
                        Schema.Unknown,
                        SchemaTransformation.transform<unknown, unknown>({
                          decode: (input) =>
                            input === undefined || Array.isArray(input) ? input : [input],
                          encode: (output) => output,
                        }),
                      ),
                      Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                    ).annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                    jsonSchemaExamples: [null],
                  }),
                  parent: MultiPartSchema,
                  providers: Schema.Struct({}).annotate({
                    description:
                      'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                    jsonSchemaExamples: [null],
                  }),
                }).annotate({ jsonSchemaExamples: [null] }),
                providers: Schema.Struct({}).annotate({
                  description:
                    'An object representing the providers associated with this form data part.',
                  jsonSchemaExamples: [null],
                }),
                simple: Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({
                    description:
                      'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
                    jsonSchemaExamples: [null],
                  }),
                value: Schema.String.annotate({
                  description:
                    'The string value of the form data part, representing the actual data being submitted as a string.',
                  jsonSchemaExamples: [null],
                }),
              }).annotate({ jsonSchemaExamples: [null] }),
            ),
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ).annotate({
        description:
          'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
        jsonSchemaExamples: [null],
      }),
      headers: Schema.Record(
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ).annotate({
        description:
          'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
        jsonSchemaExamples: [null],
      }),
      mediaType: Schema.Struct({
        parameters: Schema.Record(
          Schema.String,
          Schema.String.annotate({ jsonSchemaExamples: [null] }),
        ).annotate({
          description:
            'An object containing additional parameters for the media type, where each key-value pair is a string.',
          jsonSchemaExamples: [null],
        }),
        subtype: Schema.String.annotate({
          description: 'The specific subtype of the media, represented as a string.',
          jsonSchemaExamples: [null],
        }),
        type: Schema.String.annotate({
          description: 'The primary type of the media, represented as a string.',
          jsonSchemaExamples: [null],
        }),
        wildcardSubtype: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'A boolean indicating whether the media subtype is a wildcard.',
            jsonSchemaExamples: [null],
          }),
        wildcardType: Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        )
          .pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          )
          .annotate({
            description: 'A boolean indicating whether the media type is a wildcard.',
            jsonSchemaExamples: [null],
          }),
      }).annotate({ jsonSchemaExamples: [null] }),
      messageBodyWorkers: Schema.Struct({}).annotate({
        description:
          'An object representing workers that process the message body of the multipart form data.',
        jsonSchemaExamples: [null],
      }),
      parameterizedHeaders: Schema.Record(
        Schema.String,
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
        ).annotate({ jsonSchemaExamples: [null] }),
      ).annotate({
        description:
          'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
        jsonSchemaExamples: [null],
      }),
      parent: Schema.Struct({
        bodyParts: Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.Array(
              Schema.Struct({
                contentDisposition: Schema.Struct({
                  creationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was created, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  fileName: Schema.String.annotate({
                    description:
                      "The name of the file as a string, indicating the file's name in the content disposition.",
                    jsonSchemaExamples: [null],
                  }),
                  modificationDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last modified, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                    jsonSchemaExamples: [null],
                  }),
                  readDate: Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({
                    description:
                      'The date and time when the file was last read, formatted as a date-time string.',
                    jsonSchemaExamples: [null],
                  }),
                  size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                    .pipe(
                      Schema.decodeTo(
                        Schema.Finite,
                        SchemaTransformation.transform({
                          decode: (input) => Number(input),
                          encode: (output) => String(output),
                        }),
                      ),
                    )
                    .check(Schema.isInt32())
                    .annotate({
                      description:
                        "The size of the file as an integer, representing the file's size in bytes.",
                      jsonSchemaExamples: [null],
                    }),
                  type: Schema.String.annotate({
                    description:
                      'The type of content disposition, typically a string indicating how the content should be handled.',
                    jsonSchemaExamples: [null],
                  }),
                }).annotate({ jsonSchemaExamples: [null] }),
                entity: Schema.Struct({}).annotate({
                  description:
                    'An object representing the actual content or payload of the body part.',
                  jsonSchemaExamples: [null],
                }),
                headers: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(
                      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })),
                    ),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing the headers associated with this body part, where each header can have multiple string values.',
                  jsonSchemaExamples: [null],
                }),
                mediaType: Schema.Struct({
                  parameters: Schema.Record(
                    Schema.String,
                    Schema.String.annotate({ jsonSchemaExamples: [null] }),
                  ).annotate({
                    description:
                      'An object containing additional parameters for the media type, where each key-value pair is a string.',
                    jsonSchemaExamples: [null],
                  }),
                  subtype: Schema.String.annotate({
                    description: 'The specific subtype of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  type: Schema.String.annotate({
                    description: 'The primary type of the media, represented as a string.',
                    jsonSchemaExamples: [null],
                  }),
                  wildcardSubtype: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media subtype is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                  wildcardType: Schema.String.check(
                    Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  )
                    .pipe(
                      Schema.decodeTo(
                        Schema.Boolean,
                        SchemaTransformation.transform({
                          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                          encode: (output) => (output ? 'true' : 'false'),
                        }),
                      ),
                    )
                    .annotate({
                      description: 'A boolean indicating whether the media type is a wildcard.',
                      jsonSchemaExamples: [null],
                    }),
                }).annotate({ jsonSchemaExamples: [null] }),
                messageBodyWorkers: Schema.Struct({}).annotate({
                  description:
                    'An object representing workers that handle the processing of the message body.',
                  jsonSchemaExamples: [null],
                }),
                parameterizedHeaders: Schema.Record(
                  Schema.String,
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
                  ).annotate({ jsonSchemaExamples: [null] }),
                ).annotate({
                  description:
                    'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                  jsonSchemaExamples: [null],
                }),
                parent: MultiPartSchema,
                providers: Schema.Struct({}).annotate({
                  description:
                    'An object representing providers that supply additional handling or processing for the body part.',
                  jsonSchemaExamples: [null],
                }),
              }).annotate({ jsonSchemaExamples: [null] }),
            ),
          ),
        ).annotate({
          description:
            'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
          jsonSchemaExamples: [null],
        }),
        contentDisposition: Schema.Struct({
          creationDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The date and time when the file was created, formatted as a date-time string.',
            jsonSchemaExamples: [null],
          }),
          fileName: Schema.String.annotate({
            description:
              "The name of the file as a string, indicating the file's name in the content disposition.",
            jsonSchemaExamples: [null],
          }),
          modificationDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The date and time when the file was last modified, formatted as a date-time string.',
            jsonSchemaExamples: [null],
          }),
          parameters: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
            jsonSchemaExamples: [null],
          }),
          readDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).annotate({
            description:
              'The date and time when the file was last read, formatted as a date-time string.',
            jsonSchemaExamples: [null],
          }),
          size: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .annotate({
              description:
                "The size of the file as an integer, representing the file's size in bytes.",
              jsonSchemaExamples: [null],
            }),
          type: Schema.String.annotate({
            description:
              'The type of content disposition, typically a string indicating how the content should be handled.',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
        entity: Schema.Struct({}).annotate({
          description: 'An object that holds the main content or payload of the multipart entity.',
          jsonSchemaExamples: [null],
        }),
        headers: Schema.Record(
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] }))),
          ).annotate({ jsonSchemaExamples: [null] }),
        ).annotate({
          description:
            'An object containing a map of header names to their respective values, where each value is an array of strings.',
          jsonSchemaExamples: [null],
        }),
        mediaType: Schema.Struct({
          parameters: Schema.Record(
            Schema.String,
            Schema.String.annotate({ jsonSchemaExamples: [null] }),
          ).annotate({
            description:
              'An object containing additional parameters for the media type, where each key-value pair is a string.',
            jsonSchemaExamples: [null],
          }),
          subtype: Schema.String.annotate({
            description: 'The specific subtype of the media, represented as a string.',
            jsonSchemaExamples: [null],
          }),
          type: Schema.String.annotate({
            description: 'The primary type of the media, represented as a string.',
            jsonSchemaExamples: [null],
          }),
          wildcardSubtype: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'A boolean indicating whether the media subtype is a wildcard.',
              jsonSchemaExamples: [null],
            }),
          wildcardType: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .annotate({
              description: 'A boolean indicating whether the media type is a wildcard.',
              jsonSchemaExamples: [null],
            }),
        }).annotate({ jsonSchemaExamples: [null] }),
        messageBodyWorkers: Schema.Struct({}).annotate({
          description:
            'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
          jsonSchemaExamples: [null],
        }),
        parameterizedHeaders: Schema.Record(
          Schema.String,
          Schema.Unknown.pipe(
            Schema.decodeTo(
              Schema.Unknown,
              SchemaTransformation.transform<unknown, unknown>({
                decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
                encode: (output) => output,
              }),
            ),
            Schema.decodeTo(Schema.Array(ParameterizedHeaderSchema)),
          ).annotate({ jsonSchemaExamples: [null] }),
        ).annotate({
          description:
            'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
          jsonSchemaExamples: [null],
        }),
        parent: MultiPartSchema,
        providers: Schema.Struct({}).annotate({
          description:
            'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
          jsonSchemaExamples: [null],
        }),
      }).annotate({ jsonSchemaExamples: [null] }),
      providers: Schema.Struct({}).annotate({
        description: 'An object representing providers associated with the multipart form data.',
        jsonSchemaExamples: [null],
      }),
    }).annotate({ jsonSchemaExamples: [null] }),
  ),
  response: Schema.toStandardSchemaV1(DataSourceUpdateResponseSchema),
})

export const deleteDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      datasourceId: Schema.BigIntFromString.check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ).annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})
