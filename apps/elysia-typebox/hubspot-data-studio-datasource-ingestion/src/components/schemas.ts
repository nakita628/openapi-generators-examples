import { t } from 'elysia'

export const ContentDispositionSchema = t.Object(
  {
    creationDate: t.Date({
      example: null,
      description: 'The date and time when the file was created, formatted as a date-time string.',
    }),
    fileName: t.String({
      example: null,
      description:
        "The name of the file as a string, indicating the file's name in the content disposition.",
    }),
    modificationDate: t.Date({
      example: null,
      description:
        'The date and time when the file was last modified, formatted as a date-time string.',
    }),
    parameters: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
    }),
    readDate: t.Date({
      example: null,
      description:
        'The date and time when the file was last read, formatted as a date-time string.',
    }),
    size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: "The size of the file as an integer, representing the file's size in bytes.",
    }),
    type: t.String({
      example: null,
      description:
        'The type of content disposition, typically a string indicating how the content should be handled.',
    }),
  },
  { example: null },
)

export const MediaTypeSchema = t.Object(
  {
    parameters: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing additional parameters for the media type, where each key-value pair is a string.',
    }),
    subtype: t.String({
      example: null,
      description: 'The specific subtype of the media, represented as a string.',
    }),
    type: t.String({
      example: null,
      description: 'The primary type of the media, represented as a string.',
    }),
    wildcardSubtype: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the media subtype is a wildcard.',
    }),
    wildcardType: t.Boolean({
      example: null,
      description: 'A boolean indicating whether the media type is a wildcard.',
    }),
  },
  { example: null },
)

export const ParameterizedHeaderSchema = t.Object(
  {
    parameters: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        "An object containing additional parameters for the header, where each key is a parameter name and each value is a string representing the parameter's value.",
    }),
    value: t.String({
      example: null,
      description: 'A string representing the main value of the header.',
    }),
  },
  { example: null },
)

export const MultiPartSchema = t.Recursive((Self) =>
  t.Object(
    {
      bodyParts: t.Array(
        t.Object(
          {
            contentDisposition: ContentDispositionSchema,
            entity: t.Object(
              {},
              {
                example: null,
                description:
                  'An object representing the actual content or payload of the body part.',
              },
            ),
            headers: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
              example: null,
              description:
                'An object containing the headers associated with this body part, where each header can have multiple string values.',
            }),
            mediaType: MediaTypeSchema,
            messageBodyWorkers: t.Object(
              {},
              {
                example: null,
                description:
                  'An object representing workers that handle the processing of the message body.',
              },
            ),
            parameterizedHeaders: t.Record(
              t.String(),
              t.Array(ParameterizedHeaderSchema, { example: null }),
              {
                example: null,
                description:
                  'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
              },
            ),
            parent: Self,
            providers: t.Object(
              {},
              {
                example: null,
                description:
                  'An object representing providers that supply additional handling or processing for the body part.',
              },
            ),
          },
          { example: null },
        ),
        {
          example: null,
          description:
            'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
        },
      ),
      contentDisposition: ContentDispositionSchema,
      entity: t.Object(
        {},
        {
          example: null,
          description: 'An object that holds the main content or payload of the multipart entity.',
        },
      ),
      headers: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: null,
        description:
          'An object containing a map of header names to their respective values, where each value is an array of strings.',
      }),
      mediaType: MediaTypeSchema,
      messageBodyWorkers: t.Object(
        {},
        {
          example: null,
          description:
            'An object that may contain workers for processing the message body, though its specific properties are not detailed.',
        },
      ),
      parameterizedHeaders: t.Record(
        t.String(),
        t.Array(ParameterizedHeaderSchema, { example: null }),
        {
          example: null,
          description:
            'An object containing a map of header names to arrays of ParameterizedHeader objects, which include additional parameters for each header.',
        },
      ),
      parent: Self,
      providers: t.Object(
        {},
        {
          example: null,
          description:
            'An object that may contain providers related to the multipart entity, though its specific properties are not detailed.',
        },
      ),
    },
    { example: null },
  ),
)

export const BodyPartSchema = t.Object(
  {
    contentDisposition: ContentDispositionSchema,
    entity: t.Object(
      {},
      {
        example: null,
        description: 'An object representing the actual content or payload of the body part.',
      },
    ),
    headers: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing the headers associated with this body part, where each header can have multiple string values.',
    }),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: t.Object(
      {},
      {
        example: null,
        description:
          'An object representing workers that handle the processing of the message body.',
      },
    ),
    parameterizedHeaders: t.Record(
      t.String(),
      t.Array(ParameterizedHeaderSchema, { example: null }),
      {
        example: null,
        description:
          'An object containing headers with parameters, where each header can have multiple ParameterizedHeader objects.',
      },
    ),
    parent: MultiPartSchema,
    providers: t.Object(
      {},
      {
        example: null,
        description:
          'An object representing providers that supply additional handling or processing for the body part.',
      },
    ),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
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
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  { example: null },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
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
  },
)

export const FileColumnSchema = t.Object(
  {
    name: t.String({
      example: null,
      description: 'The name of the column, represented as a string.',
    }),
    type: t.String({
      example: null,
      description: 'The data type of the column, represented as a string.',
    }),
  },
  { example: null },
)

export const DataSourceUpdateResponseSchema = t.Object(
  {
    datasourceId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier for the data source. It is an integer formatted as int64.',
    }),
    datasourceName: t.String({
      example: null,
      description: 'The name of the data source. It is a string.',
    }),
    previewLink: t.String({
      example: null,
      description: 'A URL string that provides a preview link for the data source.',
    }),
  },
  { example: null },
)

export const FormDataContentDispositionSchema = t.Object(
  {
    creationDate: t.Date({
      example: null,
      description: 'The date and time when the file was created, in ISO 8601 format.',
    }),
    fileName: t.String({
      example: null,
      description:
        'A string indicating the name of the file associated with this content disposition.',
    }),
    modificationDate: t.Date({
      example: null,
      description: 'The date and time when the file was last modified, in ISO 8601 format.',
    }),
    name: t.String({
      example: null,
      description: 'A string representing the name associated with this content disposition.',
    }),
    parameters: t.Record(t.String(), t.String({ example: null }), {
      example: null,
      description:
        'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
    }),
    readDate: t.Date({
      example: null,
      description: 'The date and time when the file was last read, in ISO 8601 format.',
    }),
    size: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'An integer representing the size of the file in bytes.',
    }),
    type: t.String({
      example: null,
      description: 'A string representing the type of content disposition.',
    }),
  },
  { example: null },
)

export const FormDataBodyPartSchema = t.Object(
  {
    contentDisposition: ContentDispositionSchema,
    entity: t.Object(
      {},
      {
        example: null,
        description:
          'An object representing the entity of the form data part, which contains the actual data being submitted.',
      },
    ),
    formDataContentDisposition: FormDataContentDispositionSchema,
    headers: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing the headers associated with this form data part, where each header can have multiple string values.',
    }),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: t.Object(
      {},
      {
        example: null,
        description:
          'An object representing the message body workers, which are responsible for processing the body of the message.',
      },
    ),
    name: t.String({
      example: null,
      description:
        'The name of the form data part, typically used to identify the part within the multipart request.',
    }),
    parameterizedHeaders: t.Record(
      t.String(),
      t.Array(ParameterizedHeaderSchema, { example: null }),
      {
        example: null,
        description:
          'An object containing parameterized headers, where each header can have multiple values represented as ParameterizedHeader objects.',
      },
    ),
    parent: MultiPartSchema,
    providers: t.Object(
      {},
      {
        example: null,
        description: 'An object representing the providers associated with this form data part.',
      },
    ),
    simple: t.Boolean({
      example: null,
      description:
        'A boolean indicating whether the form data part is simple, typically meaning it does not contain complex nested structures.',
    }),
    value: t.String({
      example: null,
      description:
        'The string value of the form data part, representing the actual data being submitted as a string.',
    }),
  },
  { example: null },
)

export const FormDataMultiPartSchema = t.Object(
  {
    bodyParts: t.Array(BodyPartSchema, {
      example: null,
      description:
        'An array of BodyPart objects, each representing a part of the multipart form data.',
    }),
    contentDisposition: ContentDispositionSchema,
    entity: t.Object(
      {},
      {
        example: null,
        description:
          'An object representing the entity of the multipart form data, containing the actual data to be processed.',
      },
    ),
    fields: t.Record(t.String(), t.Array(FormDataBodyPartSchema, { example: null }), {
      example: null,
      description:
        'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
    }),
    headers: t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
      example: null,
      description:
        'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
    }),
    mediaType: MediaTypeSchema,
    messageBodyWorkers: t.Object(
      {},
      {
        example: null,
        description:
          'An object representing workers that process the message body of the multipart form data.',
      },
    ),
    parameterizedHeaders: t.Record(
      t.String(),
      t.Array(ParameterizedHeaderSchema, { example: null }),
      {
        example: null,
        description:
          'An object containing parameterized headers, where each header can have multiple ParameterizedHeader items.',
      },
    ),
    parent: MultiPartSchema,
    providers: t.Object(
      {},
      {
        example: null,
        description: 'An object representing providers associated with the multipart form data.',
      },
    ),
  },
  { example: null },
)

export const DataSourceGetResponseSchema = t.Object(
  {
    columns: t.Array(FileColumnSchema, {
      example: null,
      description: 'An array of FileColumn objects representing the columns in the data source.',
    }),
    createdAt: t.String({
      example: null,
      description: 'The creation date and time of the data source, represented as a string.',
    }),
    datasourceId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The unique identifier for the data source, represented as a 64-bit integer.',
    }),
    datasourceName: t.String({
      example: null,
      description: 'The name of the data source, represented as a string.',
    }),
    datasourceType: t.Literal('FILE', {
      example: null,
      description: "The type of the data source, which is a string with a valid value of 'FILE'.",
    }),
    lastIngestionStatus: t.UnionEnum(['FAILED', 'IN_PROGRESS', 'SUCCESSFUL'], {
      example: null,
      description:
        "The status of the last data ingestion process, represented as a string. Valid values include 'SUCCESSFUL', 'IN_PROGRESS', and 'FAILED'.",
      default: undefined,
    }),
  },
  { example: null },
)
