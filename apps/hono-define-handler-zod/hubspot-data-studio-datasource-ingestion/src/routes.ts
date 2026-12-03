import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ContentDispositionSchema = z
  .object({
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the file was created, formatted as a date-time string.',
        examples: [null],
      }),
    fileName: z
      .string()
      .meta({
        description:
          "The name of the file as a string, indicating the file's name in the content disposition.",
        examples: [null],
      }),
    modificationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the file was last modified, formatted as a date-time string.',
        examples: [null],
      }),
    parameters: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
        examples: [null],
      }),
    readDate: z.iso
      .datetime({ offset: true })
      .meta({
        description:
          'The date and time when the file was last read, formatted as a date-time string.',
        examples: [null],
      }),
    size: z
      .int32()
      .meta({
        description: "The size of the file as an integer, representing the file's size in bytes.",
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description:
          'The type of content disposition, typically a string indicating how the content should be handled.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ContentDisposition = z.infer<typeof ContentDispositionSchema>

export const MediaTypeSchema = z
  .object({
    parameters: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional parameters for the media type, where each key-value pair is a string.',
        examples: [null],
      }),
    subtype: z
      .string()
      .meta({
        description: 'The specific subtype of the media, represented as a string.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description: 'The primary type of the media, represented as a string.',
        examples: [null],
      }),
    wildcardSubtype: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the media subtype is a wildcard.',
        examples: [null],
      }),
    wildcardType: z
      .boolean()
      .meta({
        description: 'A boolean indicating whether the media type is a wildcard.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MediaType = z.infer<typeof MediaTypeSchema>

export const ParameterizedHeaderSchema = z
  .object({
    parameters: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An object containing additional parameters for the header, where each key is a parameter name and each value is a string representing the parameter's value.",
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description: 'A string representing the main value of the header.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ParameterizedHeader = z.infer<typeof ParameterizedHeaderSchema>

type BodyPartType = {
  contentDisposition: z.infer<typeof ContentDispositionSchema>
  entity: { [key: string]: unknown }
  headers: { [key: string]: string[] }
  mediaType: z.infer<typeof MediaTypeSchema>
  messageBodyWorkers: { [key: string]: unknown }
  parameterizedHeaders: { [key: string]: z.infer<typeof ParameterizedHeaderSchema>[] }
  parent: z.infer<typeof MultiPartSchema>
  providers: { [key: string]: unknown }
}

export const BodyPartSchema: z.ZodType<BodyPartType> = z
  .object({
    contentDisposition: ContentDispositionSchema,
    entity: z
      .object({})
      .meta({
        description: 'An object representing the actual content or payload of the body part.',
        examples: [null],
      }),
    headers: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing the headers associated with this body part, where each header can have multiple string values.',
        examples: [null],
      }),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: z
      .object({})
      .meta({
        description:
          'An object representing workers that handle the processing of the message body.',
        examples: [null],
      }),
    parameterizedHeaders: z
      .record(z.string(), z.array(ParameterizedHeaderSchema).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
        examples: [null],
      }),
    parent: z.lazy(() => MultiPartSchema),
    providers: z
      .object({})
      .meta({
        description:
          'An object representing providers that supply additional handling or processing for the body part.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type BodyPart = z.infer<typeof BodyPartSchema>

type MultiPartType = {
  bodyParts: z.infer<typeof BodyPartSchema>[]
  contentDisposition: z.infer<typeof ContentDispositionSchema>
  entity: { [key: string]: unknown }
  headers: { [key: string]: string[] }
  mediaType: z.infer<typeof MediaTypeSchema>
  messageBodyWorkers: { [key: string]: unknown }
  parameterizedHeaders: { [key: string]: z.infer<typeof ParameterizedHeaderSchema>[] }
  parent: MultiPartType
  providers: { [key: string]: unknown }
}

export const MultiPartSchema: z.ZodType<MultiPartType> = z
  .object({
    bodyParts: z
      .array(z.lazy(() => BodyPartSchema))
      .meta({
        description:
          'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
        examples: [null],
      }),
    contentDisposition: ContentDispositionSchema,
    entity: z
      .object({})
      .meta({
        description: 'An object that holds the main content or payload of the multipart entity.',
        examples: [null],
      }),
    headers: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing a map of header names to their respective values, where each value is an array of strings.',
        examples: [null],
      }),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: z
      .object({})
      .meta({
        description:
          'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
        examples: [null],
      }),
    parameterizedHeaders: z
      .record(z.string(), z.array(ParameterizedHeaderSchema).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
        examples: [null],
      }),
    parent: z.lazy(() => MultiPartSchema),
    providers: z
      .object({})
      .meta({
        description:
          'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type MultiPart = z.infer<typeof MultiPartSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  })

export type Error = z.infer<typeof ErrorSchema>

export const FileColumnSchema = z
  .object({
    name: z
      .string()
      .meta({ description: 'The name of the column, represented as a string.', examples: [null] }),
    type: z
      .string()
      .meta({
        description: 'The data type of the column, represented as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FileColumn = z.infer<typeof FileColumnSchema>

export const DataSourceUpdateResponseSchema = z
  .object({
    datasourceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the data source. It is an integer formatted as int64.',
        examples: [null],
      }),
    datasourceName: z
      .string()
      .meta({ description: 'The name of the data source. It is a string.', examples: [null] }),
    previewLink: z
      .string()
      .meta({
        description: 'A URL string that provides a preview link for the data source.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type DataSourceUpdateResponse = z.infer<typeof DataSourceUpdateResponseSchema>

export const FormDataContentDispositionSchema = z
  .object({
    creationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was created, in ISO 8601 format.',
        examples: [null],
      }),
    fileName: z
      .string()
      .meta({
        description:
          'A string indicating the name of the file associated with this content disposition.',
        examples: [null],
      }),
    modificationDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was last modified, in ISO 8601 format.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'A string representing the name associated with this content disposition.',
        examples: [null],
      }),
    parameters: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
        examples: [null],
      }),
    readDate: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'The date and time when the file was last read, in ISO 8601 format.',
        examples: [null],
      }),
    size: z
      .int32()
      .meta({
        description: 'An integer representing the size of the file in bytes.',
        examples: [null],
      }),
    type: z
      .string()
      .meta({
        description: 'A string representing the type of content disposition.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FormDataContentDisposition = z.infer<typeof FormDataContentDispositionSchema>

export const FormDataBodyPartSchema = z
  .object({
    contentDisposition: ContentDispositionSchema,
    entity: z
      .object({})
      .meta({
        description:
          'An object representing the entity of the form data part, which contains the actual data being submitted.',
        examples: [null],
      }),
    formDataContentDisposition: FormDataContentDispositionSchema,
    headers: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing the headers associated with this form data part, where each header can have multiple string values.',
        examples: [null],
      }),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: z
      .object({})
      .meta({
        description:
          'An object representing the message body workers, which are responsible for processing the body of the message.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description:
          'The name of the form data part, typically used to identify the part within the multipart request.',
        examples: [null],
      }),
    parameterizedHeaders: z
      .record(z.string(), z.array(ParameterizedHeaderSchema).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
        examples: [null],
      }),
    parent: MultiPartSchema,
    providers: z
      .object({})
      .meta({
        description: 'An object representing the providers associated with this form data part.',
        examples: [null],
      }),
    simple: z
      .boolean()
      .meta({
        description:
          'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
        examples: [null],
      }),
    value: z
      .string()
      .meta({
        description:
          'The string value of the form data part, representing the actual data being submitted as a string.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FormDataBodyPart = z.infer<typeof FormDataBodyPartSchema>

export const FormDataMultiPartSchema = z
  .object({
    bodyParts: z
      .array(BodyPartSchema)
      .meta({
        description:
          'An array of BodyPart objects, each representing a part of the multipart form data.',
        examples: [null],
      }),
    contentDisposition: ContentDispositionSchema,
    entity: z
      .object({})
      .meta({
        description:
          'An object representing the entity of the multipart form data, containing the actual data to be processed.',
        examples: [null],
      }),
    fields: z
      .record(z.string(), z.array(FormDataBodyPartSchema).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
        examples: [null],
      }),
    headers: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
        examples: [null],
      }),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: z
      .object({})
      .meta({
        description:
          'An object representing workers that process the message body of the multipart form data.',
        examples: [null],
      }),
    parameterizedHeaders: z
      .record(z.string(), z.array(ParameterizedHeaderSchema).meta({ examples: [null] }))
      .meta({
        description:
          'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
        examples: [null],
      }),
    parent: MultiPartSchema,
    providers: z
      .object({})
      .meta({
        description: 'An object representing providers associated with the multipart form data.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type FormDataMultiPart = z.infer<typeof FormDataMultiPartSchema>

export const DataSourceGetResponseSchema = z
  .object({
    columns: z
      .array(FileColumnSchema)
      .meta({
        description: 'An array of FileColumn objects representing the columns in the data source.',
        examples: [null],
      }),
    createdAt: z
      .string()
      .meta({
        description: 'The creation date and time of the data source, represented as a string.',
        examples: [null],
      }),
    datasourceId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The unique identifier for the data source, represented as a 64-bit integer.',
        examples: [null],
      }),
    datasourceName: z
      .string()
      .meta({
        description: 'The name of the data source, represented as a string.',
        examples: [null],
      }),
    datasourceType: z
      .literal('FILE')
      .meta({
        description: "The type of the data source, which is a string with a valid value of 'FILE'.",
        examples: [null],
      }),
    lastIngestionStatus: z
      .enum(['FAILED', 'IN_PROGRESS', 'SUCCESSFUL'])
      .meta({
        description:
          "The status of the last data ingestion process, represented as a string. Valid values include 'SUCCESSFUL', 'IN_PROGRESS', and 'FAILED'.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type DataSourceGetResponse = z.infer<typeof DataSourceGetResponseSchema>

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
  form: z
    .object({
      bodyParts: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                contentDisposition: z
                  .object({
                    creationDate: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The date and time when the file was created, formatted as a date-time string.',
                        examples: [null],
                      }),
                    fileName: z
                      .string()
                      .meta({
                        description:
                          "The name of the file as a string, indicating the file's name in the content disposition.",
                        examples: [null],
                      }),
                    modificationDate: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The date and time when the file was last modified, formatted as a date-time string.',
                        examples: [null],
                      }),
                    parameters: z
                      .record(z.string(), z.string().meta({ examples: [null] }))
                      .meta({
                        description:
                          'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                        examples: [null],
                      }),
                    readDate: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The date and time when the file was last read, formatted as a date-time string.',
                        examples: [null],
                      }),
                    size: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          "The size of the file as an integer, representing the file's size in bytes.",
                        examples: [null],
                      }),
                    type: z
                      .string()
                      .meta({
                        description:
                          'The type of content disposition, typically a string indicating how the content should be handled.',
                        examples: [null],
                      }),
                  })
                  .meta({ examples: [null] }),
                entity: z
                  .object({})
                  .meta({
                    description:
                      'An object representing the actual content or payload of the body part.',
                    examples: [null],
                  }),
                headers: z
                  .record(
                    z.string(),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ examples: [null] })),
                      )
                      .meta({ examples: [null] }),
                  )
                  .meta({
                    description:
                      'An object containing the headers associated with this body part, where each header can have multiple string values.',
                    examples: [null],
                  }),
                mediaType: z
                  .object({
                    parameters: z
                      .record(z.string(), z.string().meta({ examples: [null] }))
                      .meta({
                        description:
                          'An object containing additional parameters for the media type, where each key-value pair is a string.',
                        examples: [null],
                      }),
                    subtype: z
                      .string()
                      .meta({
                        description: 'The specific subtype of the media, represented as a string.',
                        examples: [null],
                      }),
                    type: z
                      .string()
                      .meta({
                        description: 'The primary type of the media, represented as a string.',
                        examples: [null],
                      }),
                    wildcardSubtype: z
                      .stringbool()
                      .meta({
                        description:
                          'A boolean indicating whether the media subtype is a wildcard.',
                        examples: [null],
                      }),
                    wildcardType: z
                      .stringbool()
                      .meta({
                        description: 'A boolean indicating whether the media type is a wildcard.',
                        examples: [null],
                      }),
                  })
                  .meta({ examples: [null] }),
                messageBodyWorkers: z
                  .object({})
                  .meta({
                    description:
                      'An object representing workers that handle the processing of the message body.',
                    examples: [null],
                  }),
                parameterizedHeaders: z
                  .record(
                    z.string(),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ParameterizedHeaderSchema),
                      )
                      .meta({ examples: [null] }),
                  )
                  .meta({
                    description:
                      'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                    examples: [null],
                  }),
                parent: z
                  .object({
                    bodyParts: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(BodyPartSchema),
                      )
                      .meta({
                        description:
                          'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                        examples: [null],
                      }),
                    contentDisposition: z
                      .object({
                        creationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was created, formatted as a date-time string.',
                            examples: [null],
                          }),
                        fileName: z
                          .string()
                          .meta({
                            description:
                              "The name of the file as a string, indicating the file's name in the content disposition.",
                            examples: [null],
                          }),
                        modificationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last modified, formatted as a date-time string.',
                            examples: [null],
                          }),
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                            examples: [null],
                          }),
                        readDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last read, formatted as a date-time string.',
                            examples: [null],
                          }),
                        size: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              "The size of the file as an integer, representing the file's size in bytes.",
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description:
                              'The type of content disposition, typically a string indicating how the content should be handled.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    entity: z
                      .object({})
                      .meta({
                        description:
                          'An object that holds the main content or payload of the multipart entity.',
                        examples: [null],
                      }),
                    headers: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ examples: [null] })),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing a map of header names to their respective values, where each value is an array of strings.',
                        examples: [null],
                      }),
                    mediaType: z
                      .object({
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the media type, where each key-value pair is a string.',
                            examples: [null],
                          }),
                        subtype: z
                          .string()
                          .meta({
                            description:
                              'The specific subtype of the media, represented as a string.',
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description: 'The primary type of the media, represented as a string.',
                            examples: [null],
                          }),
                        wildcardSubtype: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media subtype is a wildcard.',
                            examples: [null],
                          }),
                        wildcardType: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media type is a wildcard.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    messageBodyWorkers: z
                      .object({})
                      .meta({
                        description:
                          'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                        examples: [null],
                      }),
                    parameterizedHeaders: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(ParameterizedHeaderSchema),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                        examples: [null],
                      }),
                    parent: MultiPartSchema,
                    providers: z
                      .object({})
                      .meta({
                        description:
                          'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                        examples: [null],
                      }),
                  })
                  .meta({ examples: [null] }),
                providers: z
                  .object({})
                  .meta({
                    description:
                      'An object representing providers that supply additional handling or processing for the body part.',
                    examples: [null],
                  }),
              })
              .meta({ examples: [null] }),
          ),
        )
        .meta({
          description:
            'An array of BodyPart objects, each representing a part of the multipart form data.',
          examples: [null],
        }),
      contentDisposition: z
        .object({
          creationDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date and time when the file was created, formatted as a date-time string.',
              examples: [null],
            }),
          fileName: z
            .string()
            .meta({
              description:
                "The name of the file as a string, indicating the file's name in the content disposition.",
              examples: [null],
            }),
          modificationDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date and time when the file was last modified, formatted as a date-time string.',
              examples: [null],
            }),
          parameters: z
            .record(z.string(), z.string().meta({ examples: [null] }))
            .meta({
              description:
                'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
              examples: [null],
            }),
          readDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date and time when the file was last read, formatted as a date-time string.',
              examples: [null],
            }),
          size: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                "The size of the file as an integer, representing the file's size in bytes.",
              examples: [null],
            }),
          type: z
            .string()
            .meta({
              description:
                'The type of content disposition, typically a string indicating how the content should be handled.',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
      entity: z
        .object({})
        .meta({
          description:
            'An object representing the entity of the multipart form data, containing the actual data to be processed.',
          examples: [null],
        }),
      fields: z
        .record(
          z.string(),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    contentDisposition: z
                      .object({
                        creationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was created, formatted as a date-time string.',
                            examples: [null],
                          }),
                        fileName: z
                          .string()
                          .meta({
                            description:
                              "The name of the file as a string, indicating the file's name in the content disposition.",
                            examples: [null],
                          }),
                        modificationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last modified, formatted as a date-time string.',
                            examples: [null],
                          }),
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                            examples: [null],
                          }),
                        readDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last read, formatted as a date-time string.',
                            examples: [null],
                          }),
                        size: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              "The size of the file as an integer, representing the file's size in bytes.",
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description:
                              'The type of content disposition, typically a string indicating how the content should be handled.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    entity: z
                      .object({})
                      .meta({
                        description:
                          'An object representing the entity of the form data part, which contains the actual data being submitted.',
                        examples: [null],
                      }),
                    formDataContentDisposition: z
                      .object({
                        creationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was created, in ISO 8601 format.',
                            examples: [null],
                          }),
                        fileName: z
                          .string()
                          .meta({
                            description:
                              'A string indicating the name of the file associated with this content disposition.',
                            examples: [null],
                          }),
                        modificationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last modified, in ISO 8601 format.',
                            examples: [null],
                          }),
                        name: z
                          .string()
                          .meta({
                            description:
                              'A string representing the name associated with this content disposition.',
                            examples: [null],
                          }),
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
                            examples: [null],
                          }),
                        readDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last read, in ISO 8601 format.',
                            examples: [null],
                          }),
                        size: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description: 'An integer representing the size of the file in bytes.',
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description: 'A string representing the type of content disposition.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    headers: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ examples: [null] })),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing the headers associated with this form data part, where each header can have multiple string values.',
                        examples: [null],
                      }),
                    mediaType: z
                      .object({
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the media type, where each key-value pair is a string.',
                            examples: [null],
                          }),
                        subtype: z
                          .string()
                          .meta({
                            description:
                              'The specific subtype of the media, represented as a string.',
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description: 'The primary type of the media, represented as a string.',
                            examples: [null],
                          }),
                        wildcardSubtype: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media subtype is a wildcard.',
                            examples: [null],
                          }),
                        wildcardType: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media type is a wildcard.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    messageBodyWorkers: z
                      .object({})
                      .meta({
                        description:
                          'An object representing the message body workers, which are responsible for processing the body of the message.',
                        examples: [null],
                      }),
                    name: z
                      .string()
                      .meta({
                        description:
                          'The name of the form data part, typically used to identify the part within the multipart request.',
                        examples: [null],
                      }),
                    parameterizedHeaders: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(ParameterizedHeaderSchema),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
                        examples: [null],
                      }),
                    parent: z
                      .object({
                        bodyParts: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z
                                .object({
                                  contentDisposition: z
                                    .object({
                                      creationDate: z.iso
                                        .datetime({ offset: true })
                                        .meta({
                                          description:
                                            'The date and time when the file was created, formatted as a date-time string.',
                                          examples: [null],
                                        }),
                                      fileName: z
                                        .string()
                                        .meta({
                                          description:
                                            "The name of the file as a string, indicating the file's name in the content disposition.",
                                          examples: [null],
                                        }),
                                      modificationDate: z.iso
                                        .datetime({ offset: true })
                                        .meta({
                                          description:
                                            'The date and time when the file was last modified, formatted as a date-time string.',
                                          examples: [null],
                                        }),
                                      parameters: z
                                        .record(z.string(), z.string().meta({ examples: [null] }))
                                        .meta({
                                          description:
                                            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                                          examples: [null],
                                        }),
                                      readDate: z.iso
                                        .datetime({ offset: true })
                                        .meta({
                                          description:
                                            'The date and time when the file was last read, formatted as a date-time string.',
                                          examples: [null],
                                        }),
                                      size: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.int32(),
                                        )
                                        .meta({
                                          description:
                                            "The size of the file as an integer, representing the file's size in bytes.",
                                          examples: [null],
                                        }),
                                      type: z
                                        .string()
                                        .meta({
                                          description:
                                            'The type of content disposition, typically a string indicating how the content should be handled.',
                                          examples: [null],
                                        }),
                                    })
                                    .meta({ examples: [null] }),
                                  entity: z
                                    .object({})
                                    .meta({
                                      description:
                                        'An object representing the actual content or payload of the body part.',
                                      examples: [null],
                                    }),
                                  headers: z
                                    .record(
                                      z.string(),
                                      z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.string().meta({ examples: [null] })),
                                        )
                                        .meta({ examples: [null] }),
                                    )
                                    .meta({
                                      description:
                                        'An object containing the headers associated with this body part, where each header can have multiple string values.',
                                      examples: [null],
                                    }),
                                  mediaType: z
                                    .object({
                                      parameters: z
                                        .record(z.string(), z.string().meta({ examples: [null] }))
                                        .meta({
                                          description:
                                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                                          examples: [null],
                                        }),
                                      subtype: z
                                        .string()
                                        .meta({
                                          description:
                                            'The specific subtype of the media, represented as a string.',
                                          examples: [null],
                                        }),
                                      type: z
                                        .string()
                                        .meta({
                                          description:
                                            'The primary type of the media, represented as a string.',
                                          examples: [null],
                                        }),
                                      wildcardSubtype: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            'A boolean indicating whether the media subtype is a wildcard.',
                                          examples: [null],
                                        }),
                                      wildcardType: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            'A boolean indicating whether the media type is a wildcard.',
                                          examples: [null],
                                        }),
                                    })
                                    .meta({ examples: [null] }),
                                  messageBodyWorkers: z
                                    .object({})
                                    .meta({
                                      description:
                                        'An object representing workers that handle the processing of the message body.',
                                      examples: [null],
                                    }),
                                  parameterizedHeaders: z
                                    .record(
                                      z.string(),
                                      z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(ParameterizedHeaderSchema),
                                        )
                                        .meta({ examples: [null] }),
                                    )
                                    .meta({
                                      description:
                                        'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                                      examples: [null],
                                    }),
                                  parent: MultiPartSchema,
                                  providers: z
                                    .object({})
                                    .meta({
                                      description:
                                        'An object representing providers that supply additional handling or processing for the body part.',
                                      examples: [null],
                                    }),
                                })
                                .meta({ examples: [null] }),
                            ),
                          )
                          .meta({
                            description:
                              'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                            examples: [null],
                          }),
                        contentDisposition: z
                          .object({
                            creationDate: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'The date and time when the file was created, formatted as a date-time string.',
                                examples: [null],
                              }),
                            fileName: z
                              .string()
                              .meta({
                                description:
                                  "The name of the file as a string, indicating the file's name in the content disposition.",
                                examples: [null],
                              }),
                            modificationDate: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'The date and time when the file was last modified, formatted as a date-time string.',
                                examples: [null],
                              }),
                            parameters: z
                              .record(z.string(), z.string().meta({ examples: [null] }))
                              .meta({
                                description:
                                  'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                                examples: [null],
                              }),
                            readDate: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'The date and time when the file was last read, formatted as a date-time string.',
                                examples: [null],
                              }),
                            size: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.int32(),
                              )
                              .meta({
                                description:
                                  "The size of the file as an integer, representing the file's size in bytes.",
                                examples: [null],
                              }),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'The type of content disposition, typically a string indicating how the content should be handled.',
                                examples: [null],
                              }),
                          })
                          .meta({ examples: [null] }),
                        entity: z
                          .object({})
                          .meta({
                            description:
                              'An object that holds the main content or payload of the multipart entity.',
                            examples: [null],
                          }),
                        headers: z
                          .record(
                            z.string(),
                            z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string().meta({ examples: [null] })),
                              )
                              .meta({ examples: [null] }),
                          )
                          .meta({
                            description:
                              'An object containing a map of header names to their respective values, where each value is an array of strings.',
                            examples: [null],
                          }),
                        mediaType: z
                          .object({
                            parameters: z
                              .record(z.string(), z.string().meta({ examples: [null] }))
                              .meta({
                                description:
                                  'An object containing additional parameters for the media type, where each key-value pair is a string.',
                                examples: [null],
                              }),
                            subtype: z
                              .string()
                              .meta({
                                description:
                                  'The specific subtype of the media, represented as a string.',
                                examples: [null],
                              }),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'The primary type of the media, represented as a string.',
                                examples: [null],
                              }),
                            wildcardSubtype: z
                              .stringbool()
                              .meta({
                                description:
                                  'A boolean indicating whether the media subtype is a wildcard.',
                                examples: [null],
                              }),
                            wildcardType: z
                              .stringbool()
                              .meta({
                                description:
                                  'A boolean indicating whether the media type is a wildcard.',
                                examples: [null],
                              }),
                          })
                          .meta({ examples: [null] }),
                        messageBodyWorkers: z
                          .object({})
                          .meta({
                            description:
                              'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                            examples: [null],
                          }),
                        parameterizedHeaders: z
                          .record(
                            z.string(),
                            z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(ParameterizedHeaderSchema),
                              )
                              .meta({ examples: [null] }),
                          )
                          .meta({
                            description:
                              'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                            examples: [null],
                          }),
                        parent: MultiPartSchema,
                        providers: z
                          .object({})
                          .meta({
                            description:
                              'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    providers: z
                      .object({})
                      .meta({
                        description:
                          'An object representing the providers associated with this form data part.',
                        examples: [null],
                      }),
                    simple: z
                      .stringbool()
                      .meta({
                        description:
                          'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
                        examples: [null],
                      }),
                    value: z
                      .string()
                      .meta({
                        description:
                          'The string value of the form data part, representing the actual data being submitted as a string.',
                        examples: [null],
                      }),
                  })
                  .meta({ examples: [null] }),
              ),
            )
            .meta({ examples: [null] }),
        )
        .meta({
          description:
            'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
          examples: [null],
        }),
      headers: z
        .record(
          z.string(),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ examples: [null] })),
            )
            .meta({ examples: [null] }),
        )
        .meta({
          description:
            'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
          examples: [null],
        }),
      mediaType: z
        .object({
          parameters: z
            .record(z.string(), z.string().meta({ examples: [null] }))
            .meta({
              description:
                'An object containing additional parameters for the media type, where each key-value pair is a string.',
              examples: [null],
            }),
          subtype: z
            .string()
            .meta({
              description: 'The specific subtype of the media, represented as a string.',
              examples: [null],
            }),
          type: z
            .string()
            .meta({
              description: 'The primary type of the media, represented as a string.',
              examples: [null],
            }),
          wildcardSubtype: z
            .stringbool()
            .meta({
              description: 'A boolean indicating whether the media subtype is a wildcard.',
              examples: [null],
            }),
          wildcardType: z
            .stringbool()
            .meta({
              description: 'A boolean indicating whether the media type is a wildcard.',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
      messageBodyWorkers: z
        .object({})
        .meta({
          description:
            'An object representing workers that process the message body of the multipart form data.',
          examples: [null],
        }),
      parameterizedHeaders: z
        .record(
          z.string(),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ParameterizedHeaderSchema),
            )
            .meta({ examples: [null] }),
        )
        .meta({
          description:
            'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
          examples: [null],
        }),
      parent: z
        .object({
          bodyParts: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    contentDisposition: z
                      .object({
                        creationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was created, formatted as a date-time string.',
                            examples: [null],
                          }),
                        fileName: z
                          .string()
                          .meta({
                            description:
                              "The name of the file as a string, indicating the file's name in the content disposition.",
                            examples: [null],
                          }),
                        modificationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last modified, formatted as a date-time string.',
                            examples: [null],
                          }),
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                            examples: [null],
                          }),
                        readDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last read, formatted as a date-time string.',
                            examples: [null],
                          }),
                        size: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              "The size of the file as an integer, representing the file's size in bytes.",
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description:
                              'The type of content disposition, typically a string indicating how the content should be handled.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    entity: z
                      .object({})
                      .meta({
                        description:
                          'An object representing the actual content or payload of the body part.',
                        examples: [null],
                      }),
                    headers: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ examples: [null] })),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing the headers associated with this body part, where each header can have multiple string values.',
                        examples: [null],
                      }),
                    mediaType: z
                      .object({
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the media type, where each key-value pair is a string.',
                            examples: [null],
                          }),
                        subtype: z
                          .string()
                          .meta({
                            description:
                              'The specific subtype of the media, represented as a string.',
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description: 'The primary type of the media, represented as a string.',
                            examples: [null],
                          }),
                        wildcardSubtype: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media subtype is a wildcard.',
                            examples: [null],
                          }),
                        wildcardType: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media type is a wildcard.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    messageBodyWorkers: z
                      .object({})
                      .meta({
                        description:
                          'An object representing workers that handle the processing of the message body.',
                        examples: [null],
                      }),
                    parameterizedHeaders: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(ParameterizedHeaderSchema),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                        examples: [null],
                      }),
                    parent: MultiPartSchema,
                    providers: z
                      .object({})
                      .meta({
                        description:
                          'An object representing providers that supply additional handling or processing for the body part.',
                        examples: [null],
                      }),
                  })
                  .meta({ examples: [null] }),
              ),
            )
            .meta({
              description:
                'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
              examples: [null],
            }),
          contentDisposition: z
            .object({
              creationDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The date and time when the file was created, formatted as a date-time string.',
                  examples: [null],
                }),
              fileName: z
                .string()
                .meta({
                  description:
                    "The name of the file as a string, indicating the file's name in the content disposition.",
                  examples: [null],
                }),
              modificationDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The date and time when the file was last modified, formatted as a date-time string.',
                  examples: [null],
                }),
              parameters: z
                .record(z.string(), z.string().meta({ examples: [null] }))
                .meta({
                  description:
                    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                  examples: [null],
                }),
              readDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The date and time when the file was last read, formatted as a date-time string.',
                  examples: [null],
                }),
              size: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    "The size of the file as an integer, representing the file's size in bytes.",
                  examples: [null],
                }),
              type: z
                .string()
                .meta({
                  description:
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  examples: [null],
                }),
            })
            .meta({ examples: [null] }),
          entity: z
            .object({})
            .meta({
              description:
                'An object that holds the main content or payload of the multipart entity.',
              examples: [null],
            }),
          headers: z
            .record(
              z.string(),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ examples: [null] })),
                )
                .meta({ examples: [null] }),
            )
            .meta({
              description:
                'An object containing a map of header names to their respective values, where each value is an array of strings.',
              examples: [null],
            }),
          mediaType: z
            .object({
              parameters: z
                .record(z.string(), z.string().meta({ examples: [null] }))
                .meta({
                  description:
                    'An object containing additional parameters for the media type, where each key-value pair is a string.',
                  examples: [null],
                }),
              subtype: z
                .string()
                .meta({
                  description: 'The specific subtype of the media, represented as a string.',
                  examples: [null],
                }),
              type: z
                .string()
                .meta({
                  description: 'The primary type of the media, represented as a string.',
                  examples: [null],
                }),
              wildcardSubtype: z
                .stringbool()
                .meta({
                  description: 'A boolean indicating whether the media subtype is a wildcard.',
                  examples: [null],
                }),
              wildcardType: z
                .stringbool()
                .meta({
                  description: 'A boolean indicating whether the media type is a wildcard.',
                  examples: [null],
                }),
            })
            .meta({ examples: [null] }),
          messageBodyWorkers: z
            .object({})
            .meta({
              description:
                'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
              examples: [null],
            }),
          parameterizedHeaders: z
            .record(
              z.string(),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(ParameterizedHeaderSchema),
                )
                .meta({ examples: [null] }),
            )
            .meta({
              description:
                'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
              examples: [null],
            }),
          parent: MultiPartSchema,
          providers: z
            .object({})
            .meta({
              description:
                'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
      providers: z
        .object({})
        .meta({
          description: 'An object representing providers associated with the multipart form data.',
          examples: [null],
        }),
    })
    .meta({ examples: [null] }),
})

export const getDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: z.object({
    datasourceId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  response: DataSourceGetResponseSchema,
})

export const putDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: z.object({
    datasourceId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
  form: z
    .object({
      bodyParts: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(
            z
              .object({
                contentDisposition: z
                  .object({
                    creationDate: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The date and time when the file was created, formatted as a date-time string.',
                        examples: [null],
                      }),
                    fileName: z
                      .string()
                      .meta({
                        description:
                          "The name of the file as a string, indicating the file's name in the content disposition.",
                        examples: [null],
                      }),
                    modificationDate: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The date and time when the file was last modified, formatted as a date-time string.',
                        examples: [null],
                      }),
                    parameters: z
                      .record(z.string(), z.string().meta({ examples: [null] }))
                      .meta({
                        description:
                          'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                        examples: [null],
                      }),
                    readDate: z.iso
                      .datetime({ offset: true })
                      .meta({
                        description:
                          'The date and time when the file was last read, formatted as a date-time string.',
                        examples: [null],
                      }),
                    size: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                            ? Number(val)
                            : val,
                        z.int32(),
                      )
                      .meta({
                        description:
                          "The size of the file as an integer, representing the file's size in bytes.",
                        examples: [null],
                      }),
                    type: z
                      .string()
                      .meta({
                        description:
                          'The type of content disposition, typically a string indicating how the content should be handled.',
                        examples: [null],
                      }),
                  })
                  .meta({ examples: [null] }),
                entity: z
                  .object({})
                  .meta({
                    description:
                      'An object representing the actual content or payload of the body part.',
                    examples: [null],
                  }),
                headers: z
                  .record(
                    z.string(),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(z.string().meta({ examples: [null] })),
                      )
                      .meta({ examples: [null] }),
                  )
                  .meta({
                    description:
                      'An object containing the headers associated with this body part, where each header can have multiple string values.',
                    examples: [null],
                  }),
                mediaType: z
                  .object({
                    parameters: z
                      .record(z.string(), z.string().meta({ examples: [null] }))
                      .meta({
                        description:
                          'An object containing additional parameters for the media type, where each key-value pair is a string.',
                        examples: [null],
                      }),
                    subtype: z
                      .string()
                      .meta({
                        description: 'The specific subtype of the media, represented as a string.',
                        examples: [null],
                      }),
                    type: z
                      .string()
                      .meta({
                        description: 'The primary type of the media, represented as a string.',
                        examples: [null],
                      }),
                    wildcardSubtype: z
                      .stringbool()
                      .meta({
                        description:
                          'A boolean indicating whether the media subtype is a wildcard.',
                        examples: [null],
                      }),
                    wildcardType: z
                      .stringbool()
                      .meta({
                        description: 'A boolean indicating whether the media type is a wildcard.',
                        examples: [null],
                      }),
                  })
                  .meta({ examples: [null] }),
                messageBodyWorkers: z
                  .object({})
                  .meta({
                    description:
                      'An object representing workers that handle the processing of the message body.',
                    examples: [null],
                  }),
                parameterizedHeaders: z
                  .record(
                    z.string(),
                    z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(ParameterizedHeaderSchema),
                      )
                      .meta({ examples: [null] }),
                  )
                  .meta({
                    description:
                      'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                    examples: [null],
                  }),
                parent: z
                  .object({
                    bodyParts: z
                      .preprocess(
                        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                        z.array(BodyPartSchema),
                      )
                      .meta({
                        description:
                          'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                        examples: [null],
                      }),
                    contentDisposition: z
                      .object({
                        creationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was created, formatted as a date-time string.',
                            examples: [null],
                          }),
                        fileName: z
                          .string()
                          .meta({
                            description:
                              "The name of the file as a string, indicating the file's name in the content disposition.",
                            examples: [null],
                          }),
                        modificationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last modified, formatted as a date-time string.',
                            examples: [null],
                          }),
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                            examples: [null],
                          }),
                        readDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last read, formatted as a date-time string.',
                            examples: [null],
                          }),
                        size: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              "The size of the file as an integer, representing the file's size in bytes.",
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description:
                              'The type of content disposition, typically a string indicating how the content should be handled.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    entity: z
                      .object({})
                      .meta({
                        description:
                          'An object that holds the main content or payload of the multipart entity.',
                        examples: [null],
                      }),
                    headers: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ examples: [null] })),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing a map of header names to their respective values, where each value is an array of strings.',
                        examples: [null],
                      }),
                    mediaType: z
                      .object({
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the media type, where each key-value pair is a string.',
                            examples: [null],
                          }),
                        subtype: z
                          .string()
                          .meta({
                            description:
                              'The specific subtype of the media, represented as a string.',
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description: 'The primary type of the media, represented as a string.',
                            examples: [null],
                          }),
                        wildcardSubtype: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media subtype is a wildcard.',
                            examples: [null],
                          }),
                        wildcardType: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media type is a wildcard.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    messageBodyWorkers: z
                      .object({})
                      .meta({
                        description:
                          'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                        examples: [null],
                      }),
                    parameterizedHeaders: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(ParameterizedHeaderSchema),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                        examples: [null],
                      }),
                    parent: MultiPartSchema,
                    providers: z
                      .object({})
                      .meta({
                        description:
                          'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                        examples: [null],
                      }),
                  })
                  .meta({ examples: [null] }),
                providers: z
                  .object({})
                  .meta({
                    description:
                      'An object representing providers that supply additional handling or processing for the body part.',
                    examples: [null],
                  }),
              })
              .meta({ examples: [null] }),
          ),
        )
        .meta({
          description:
            'An array of BodyPart objects, each representing a part of the multipart form data.',
          examples: [null],
        }),
      contentDisposition: z
        .object({
          creationDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date and time when the file was created, formatted as a date-time string.',
              examples: [null],
            }),
          fileName: z
            .string()
            .meta({
              description:
                "The name of the file as a string, indicating the file's name in the content disposition.",
              examples: [null],
            }),
          modificationDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date and time when the file was last modified, formatted as a date-time string.',
              examples: [null],
            }),
          parameters: z
            .record(z.string(), z.string().meta({ examples: [null] }))
            .meta({
              description:
                'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
              examples: [null],
            }),
          readDate: z.iso
            .datetime({ offset: true })
            .meta({
              description:
                'The date and time when the file was last read, formatted as a date-time string.',
              examples: [null],
            }),
          size: z
            .preprocess(
              (val) =>
                typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
              z.int32(),
            )
            .meta({
              description:
                "The size of the file as an integer, representing the file's size in bytes.",
              examples: [null],
            }),
          type: z
            .string()
            .meta({
              description:
                'The type of content disposition, typically a string indicating how the content should be handled.',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
      entity: z
        .object({})
        .meta({
          description:
            'An object representing the entity of the multipart form data, containing the actual data to be processed.',
          examples: [null],
        }),
      fields: z
        .record(
          z.string(),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    contentDisposition: z
                      .object({
                        creationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was created, formatted as a date-time string.',
                            examples: [null],
                          }),
                        fileName: z
                          .string()
                          .meta({
                            description:
                              "The name of the file as a string, indicating the file's name in the content disposition.",
                            examples: [null],
                          }),
                        modificationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last modified, formatted as a date-time string.',
                            examples: [null],
                          }),
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                            examples: [null],
                          }),
                        readDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last read, formatted as a date-time string.',
                            examples: [null],
                          }),
                        size: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              "The size of the file as an integer, representing the file's size in bytes.",
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description:
                              'The type of content disposition, typically a string indicating how the content should be handled.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    entity: z
                      .object({})
                      .meta({
                        description:
                          'An object representing the entity of the form data part, which contains the actual data being submitted.',
                        examples: [null],
                      }),
                    formDataContentDisposition: z
                      .object({
                        creationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was created, in ISO 8601 format.',
                            examples: [null],
                          }),
                        fileName: z
                          .string()
                          .meta({
                            description:
                              'A string indicating the name of the file associated with this content disposition.',
                            examples: [null],
                          }),
                        modificationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last modified, in ISO 8601 format.',
                            examples: [null],
                          }),
                        name: z
                          .string()
                          .meta({
                            description:
                              'A string representing the name associated with this content disposition.',
                            examples: [null],
                          }),
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
                            examples: [null],
                          }),
                        readDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last read, in ISO 8601 format.',
                            examples: [null],
                          }),
                        size: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description: 'An integer representing the size of the file in bytes.',
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description: 'A string representing the type of content disposition.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    headers: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ examples: [null] })),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing the headers associated with this form data part, where each header can have multiple string values.',
                        examples: [null],
                      }),
                    mediaType: z
                      .object({
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the media type, where each key-value pair is a string.',
                            examples: [null],
                          }),
                        subtype: z
                          .string()
                          .meta({
                            description:
                              'The specific subtype of the media, represented as a string.',
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description: 'The primary type of the media, represented as a string.',
                            examples: [null],
                          }),
                        wildcardSubtype: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media subtype is a wildcard.',
                            examples: [null],
                          }),
                        wildcardType: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media type is a wildcard.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    messageBodyWorkers: z
                      .object({})
                      .meta({
                        description:
                          'An object representing the message body workers, which are responsible for processing the body of the message.',
                        examples: [null],
                      }),
                    name: z
                      .string()
                      .meta({
                        description:
                          'The name of the form data part, typically used to identify the part within the multipart request.',
                        examples: [null],
                      }),
                    parameterizedHeaders: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(ParameterizedHeaderSchema),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
                        examples: [null],
                      }),
                    parent: z
                      .object({
                        bodyParts: z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(
                              z
                                .object({
                                  contentDisposition: z
                                    .object({
                                      creationDate: z.iso
                                        .datetime({ offset: true })
                                        .meta({
                                          description:
                                            'The date and time when the file was created, formatted as a date-time string.',
                                          examples: [null],
                                        }),
                                      fileName: z
                                        .string()
                                        .meta({
                                          description:
                                            "The name of the file as a string, indicating the file's name in the content disposition.",
                                          examples: [null],
                                        }),
                                      modificationDate: z.iso
                                        .datetime({ offset: true })
                                        .meta({
                                          description:
                                            'The date and time when the file was last modified, formatted as a date-time string.',
                                          examples: [null],
                                        }),
                                      parameters: z
                                        .record(z.string(), z.string().meta({ examples: [null] }))
                                        .meta({
                                          description:
                                            'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                                          examples: [null],
                                        }),
                                      readDate: z.iso
                                        .datetime({ offset: true })
                                        .meta({
                                          description:
                                            'The date and time when the file was last read, formatted as a date-time string.',
                                          examples: [null],
                                        }),
                                      size: z
                                        .preprocess(
                                          (val) =>
                                            typeof val === 'string' &&
                                            /^-?(?:0|[1-9]\d*)$/.test(val)
                                              ? Number(val)
                                              : val,
                                          z.int32(),
                                        )
                                        .meta({
                                          description:
                                            "The size of the file as an integer, representing the file's size in bytes.",
                                          examples: [null],
                                        }),
                                      type: z
                                        .string()
                                        .meta({
                                          description:
                                            'The type of content disposition, typically a string indicating how the content should be handled.',
                                          examples: [null],
                                        }),
                                    })
                                    .meta({ examples: [null] }),
                                  entity: z
                                    .object({})
                                    .meta({
                                      description:
                                        'An object representing the actual content or payload of the body part.',
                                      examples: [null],
                                    }),
                                  headers: z
                                    .record(
                                      z.string(),
                                      z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(z.string().meta({ examples: [null] })),
                                        )
                                        .meta({ examples: [null] }),
                                    )
                                    .meta({
                                      description:
                                        'An object containing the headers associated with this body part, where each header can have multiple string values.',
                                      examples: [null],
                                    }),
                                  mediaType: z
                                    .object({
                                      parameters: z
                                        .record(z.string(), z.string().meta({ examples: [null] }))
                                        .meta({
                                          description:
                                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                                          examples: [null],
                                        }),
                                      subtype: z
                                        .string()
                                        .meta({
                                          description:
                                            'The specific subtype of the media, represented as a string.',
                                          examples: [null],
                                        }),
                                      type: z
                                        .string()
                                        .meta({
                                          description:
                                            'The primary type of the media, represented as a string.',
                                          examples: [null],
                                        }),
                                      wildcardSubtype: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            'A boolean indicating whether the media subtype is a wildcard.',
                                          examples: [null],
                                        }),
                                      wildcardType: z
                                        .stringbool()
                                        .meta({
                                          description:
                                            'A boolean indicating whether the media type is a wildcard.',
                                          examples: [null],
                                        }),
                                    })
                                    .meta({ examples: [null] }),
                                  messageBodyWorkers: z
                                    .object({})
                                    .meta({
                                      description:
                                        'An object representing workers that handle the processing of the message body.',
                                      examples: [null],
                                    }),
                                  parameterizedHeaders: z
                                    .record(
                                      z.string(),
                                      z
                                        .preprocess(
                                          (val) =>
                                            val === undefined || Array.isArray(val) ? val : [val],
                                          z.array(ParameterizedHeaderSchema),
                                        )
                                        .meta({ examples: [null] }),
                                    )
                                    .meta({
                                      description:
                                        'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                                      examples: [null],
                                    }),
                                  parent: MultiPartSchema,
                                  providers: z
                                    .object({})
                                    .meta({
                                      description:
                                        'An object representing providers that supply additional handling or processing for the body part.',
                                      examples: [null],
                                    }),
                                })
                                .meta({ examples: [null] }),
                            ),
                          )
                          .meta({
                            description:
                              'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                            examples: [null],
                          }),
                        contentDisposition: z
                          .object({
                            creationDate: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'The date and time when the file was created, formatted as a date-time string.',
                                examples: [null],
                              }),
                            fileName: z
                              .string()
                              .meta({
                                description:
                                  "The name of the file as a string, indicating the file's name in the content disposition.",
                                examples: [null],
                              }),
                            modificationDate: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'The date and time when the file was last modified, formatted as a date-time string.',
                                examples: [null],
                              }),
                            parameters: z
                              .record(z.string(), z.string().meta({ examples: [null] }))
                              .meta({
                                description:
                                  'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                                examples: [null],
                              }),
                            readDate: z.iso
                              .datetime({ offset: true })
                              .meta({
                                description:
                                  'The date and time when the file was last read, formatted as a date-time string.',
                                examples: [null],
                              }),
                            size: z
                              .preprocess(
                                (val) =>
                                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                    ? Number(val)
                                    : val,
                                z.int32(),
                              )
                              .meta({
                                description:
                                  "The size of the file as an integer, representing the file's size in bytes.",
                                examples: [null],
                              }),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'The type of content disposition, typically a string indicating how the content should be handled.',
                                examples: [null],
                              }),
                          })
                          .meta({ examples: [null] }),
                        entity: z
                          .object({})
                          .meta({
                            description:
                              'An object that holds the main content or payload of the multipart entity.',
                            examples: [null],
                          }),
                        headers: z
                          .record(
                            z.string(),
                            z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(z.string().meta({ examples: [null] })),
                              )
                              .meta({ examples: [null] }),
                          )
                          .meta({
                            description:
                              'An object containing a map of header names to their respective values, where each value is an array of strings.',
                            examples: [null],
                          }),
                        mediaType: z
                          .object({
                            parameters: z
                              .record(z.string(), z.string().meta({ examples: [null] }))
                              .meta({
                                description:
                                  'An object containing additional parameters for the media type, where each key-value pair is a string.',
                                examples: [null],
                              }),
                            subtype: z
                              .string()
                              .meta({
                                description:
                                  'The specific subtype of the media, represented as a string.',
                                examples: [null],
                              }),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'The primary type of the media, represented as a string.',
                                examples: [null],
                              }),
                            wildcardSubtype: z
                              .stringbool()
                              .meta({
                                description:
                                  'A boolean indicating whether the media subtype is a wildcard.',
                                examples: [null],
                              }),
                            wildcardType: z
                              .stringbool()
                              .meta({
                                description:
                                  'A boolean indicating whether the media type is a wildcard.',
                                examples: [null],
                              }),
                          })
                          .meta({ examples: [null] }),
                        messageBodyWorkers: z
                          .object({})
                          .meta({
                            description:
                              'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
                            examples: [null],
                          }),
                        parameterizedHeaders: z
                          .record(
                            z.string(),
                            z
                              .preprocess(
                                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                                z.array(ParameterizedHeaderSchema),
                              )
                              .meta({ examples: [null] }),
                          )
                          .meta({
                            description:
                              'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
                            examples: [null],
                          }),
                        parent: MultiPartSchema,
                        providers: z
                          .object({})
                          .meta({
                            description:
                              'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    providers: z
                      .object({})
                      .meta({
                        description:
                          'An object representing the providers associated with this form data part.',
                        examples: [null],
                      }),
                    simple: z
                      .stringbool()
                      .meta({
                        description:
                          'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
                        examples: [null],
                      }),
                    value: z
                      .string()
                      .meta({
                        description:
                          'The string value of the form data part, representing the actual data being submitted as a string.',
                        examples: [null],
                      }),
                  })
                  .meta({ examples: [null] }),
              ),
            )
            .meta({ examples: [null] }),
        )
        .meta({
          description:
            'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
          examples: [null],
        }),
      headers: z
        .record(
          z.string(),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(z.string().meta({ examples: [null] })),
            )
            .meta({ examples: [null] }),
        )
        .meta({
          description:
            'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
          examples: [null],
        }),
      mediaType: z
        .object({
          parameters: z
            .record(z.string(), z.string().meta({ examples: [null] }))
            .meta({
              description:
                'An object containing additional parameters for the media type, where each key-value pair is a string.',
              examples: [null],
            }),
          subtype: z
            .string()
            .meta({
              description: 'The specific subtype of the media, represented as a string.',
              examples: [null],
            }),
          type: z
            .string()
            .meta({
              description: 'The primary type of the media, represented as a string.',
              examples: [null],
            }),
          wildcardSubtype: z
            .stringbool()
            .meta({
              description: 'A boolean indicating whether the media subtype is a wildcard.',
              examples: [null],
            }),
          wildcardType: z
            .stringbool()
            .meta({
              description: 'A boolean indicating whether the media type is a wildcard.',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
      messageBodyWorkers: z
        .object({})
        .meta({
          description:
            'An object representing workers that process the message body of the multipart form data.',
          examples: [null],
        }),
      parameterizedHeaders: z
        .record(
          z.string(),
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(ParameterizedHeaderSchema),
            )
            .meta({ examples: [null] }),
        )
        .meta({
          description:
            'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
          examples: [null],
        }),
      parent: z
        .object({
          bodyParts: z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(
                z
                  .object({
                    contentDisposition: z
                      .object({
                        creationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was created, formatted as a date-time string.',
                            examples: [null],
                          }),
                        fileName: z
                          .string()
                          .meta({
                            description:
                              "The name of the file as a string, indicating the file's name in the content disposition.",
                            examples: [null],
                          }),
                        modificationDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last modified, formatted as a date-time string.',
                            examples: [null],
                          }),
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                            examples: [null],
                          }),
                        readDate: z.iso
                          .datetime({ offset: true })
                          .meta({
                            description:
                              'The date and time when the file was last read, formatted as a date-time string.',
                            examples: [null],
                          }),
                        size: z
                          .preprocess(
                            (val) =>
                              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val)
                                ? Number(val)
                                : val,
                            z.int32(),
                          )
                          .meta({
                            description:
                              "The size of the file as an integer, representing the file's size in bytes.",
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description:
                              'The type of content disposition, typically a string indicating how the content should be handled.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    entity: z
                      .object({})
                      .meta({
                        description:
                          'An object representing the actual content or payload of the body part.',
                        examples: [null],
                      }),
                    headers: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(z.string().meta({ examples: [null] })),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing the headers associated with this body part, where each header can have multiple string values.',
                        examples: [null],
                      }),
                    mediaType: z
                      .object({
                        parameters: z
                          .record(z.string(), z.string().meta({ examples: [null] }))
                          .meta({
                            description:
                              'An object containing additional parameters for the media type, where each key-value pair is a string.',
                            examples: [null],
                          }),
                        subtype: z
                          .string()
                          .meta({
                            description:
                              'The specific subtype of the media, represented as a string.',
                            examples: [null],
                          }),
                        type: z
                          .string()
                          .meta({
                            description: 'The primary type of the media, represented as a string.',
                            examples: [null],
                          }),
                        wildcardSubtype: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media subtype is a wildcard.',
                            examples: [null],
                          }),
                        wildcardType: z
                          .stringbool()
                          .meta({
                            description:
                              'A boolean indicating whether the media type is a wildcard.',
                            examples: [null],
                          }),
                      })
                      .meta({ examples: [null] }),
                    messageBodyWorkers: z
                      .object({})
                      .meta({
                        description:
                          'An object representing workers that handle the processing of the message body.',
                        examples: [null],
                      }),
                    parameterizedHeaders: z
                      .record(
                        z.string(),
                        z
                          .preprocess(
                            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                            z.array(ParameterizedHeaderSchema),
                          )
                          .meta({ examples: [null] }),
                      )
                      .meta({
                        description:
                          'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
                        examples: [null],
                      }),
                    parent: MultiPartSchema,
                    providers: z
                      .object({})
                      .meta({
                        description:
                          'An object representing providers that supply additional handling or processing for the body part.',
                        examples: [null],
                      }),
                  })
                  .meta({ examples: [null] }),
              ),
            )
            .meta({
              description:
                'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
              examples: [null],
            }),
          contentDisposition: z
            .object({
              creationDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The date and time when the file was created, formatted as a date-time string.',
                  examples: [null],
                }),
              fileName: z
                .string()
                .meta({
                  description:
                    "The name of the file as a string, indicating the file's name in the content disposition.",
                  examples: [null],
                }),
              modificationDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The date and time when the file was last modified, formatted as a date-time string.',
                  examples: [null],
                }),
              parameters: z
                .record(z.string(), z.string().meta({ examples: [null] }))
                .meta({
                  description:
                    'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                  examples: [null],
                }),
              readDate: z.iso
                .datetime({ offset: true })
                .meta({
                  description:
                    'The date and time when the file was last read, formatted as a date-time string.',
                  examples: [null],
                }),
              size: z
                .preprocess(
                  (val) =>
                    typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                  z.int32(),
                )
                .meta({
                  description:
                    "The size of the file as an integer, representing the file's size in bytes.",
                  examples: [null],
                }),
              type: z
                .string()
                .meta({
                  description:
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  examples: [null],
                }),
            })
            .meta({ examples: [null] }),
          entity: z
            .object({})
            .meta({
              description:
                'An object that holds the main content or payload of the multipart entity.',
              examples: [null],
            }),
          headers: z
            .record(
              z.string(),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(z.string().meta({ examples: [null] })),
                )
                .meta({ examples: [null] }),
            )
            .meta({
              description:
                'An object containing a map of header names to their respective values, where each value is an array of strings.',
              examples: [null],
            }),
          mediaType: z
            .object({
              parameters: z
                .record(z.string(), z.string().meta({ examples: [null] }))
                .meta({
                  description:
                    'An object containing additional parameters for the media type, where each key-value pair is a string.',
                  examples: [null],
                }),
              subtype: z
                .string()
                .meta({
                  description: 'The specific subtype of the media, represented as a string.',
                  examples: [null],
                }),
              type: z
                .string()
                .meta({
                  description: 'The primary type of the media, represented as a string.',
                  examples: [null],
                }),
              wildcardSubtype: z
                .stringbool()
                .meta({
                  description: 'A boolean indicating whether the media subtype is a wildcard.',
                  examples: [null],
                }),
              wildcardType: z
                .stringbool()
                .meta({
                  description: 'A boolean indicating whether the media type is a wildcard.',
                  examples: [null],
                }),
            })
            .meta({ examples: [null] }),
          messageBodyWorkers: z
            .object({})
            .meta({
              description:
                'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
              examples: [null],
            }),
          parameterizedHeaders: z
            .record(
              z.string(),
              z
                .preprocess(
                  (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                  z.array(ParameterizedHeaderSchema),
                )
                .meta({ examples: [null] }),
            )
            .meta({
              description:
                'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
              examples: [null],
            }),
          parent: MultiPartSchema,
          providers: z
            .object({})
            .meta({
              description:
                'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
      providers: z
        .object({})
        .meta({
          description: 'An object representing providers associated with the multipart form data.',
          examples: [null],
        }),
    })
    .meta({ examples: [null] }),
  response: DataSourceUpdateResponseSchema,
})

export const deleteDataStudioDataSource202609DatasourceIdHandler = defineHandler({
  param: z.object({
    datasourceId: z.coerce
      .bigint()
      .pipe(z.int64())
      .meta({ examples: [null] }),
  }),
})
