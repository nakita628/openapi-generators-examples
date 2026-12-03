import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  BodyPartSchema,
  ParameterizedHeaderSchema,
  DataSourceUpdateResponseSchema,
  MultiPartSchema,
  DataSourceGetResponseSchema,
  ErrorResponse,
} from '../components'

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

export const dataStudioHandler = new Hono()
  .post(
    '/data-studio/data-source/2026-09',
    describeRoute({
      tags: ['Advanced'],
      operationId: 'post-/data-studio/data-source/2026-09_/data-studio/data-source/2026-09',
      responses: { default: ErrorResponse },
      security: [
        { oauth2: ['data_integration.data_source.file.write'] },
        { private_apps: ['data_integration.data_source.file.write'] },
      ],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            bodyParts: Type.Array(
              Type.Object(
                {
                  contentDisposition: Type.Object(
                    {
                      creationDate: Type.String({
                        format: 'date-time',
                        description:
                          'The date and time when the file was created, formatted as a date-time string.',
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
                      size: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      type: Type.String({
                        description:
                          'The type of content disposition, typically a string indicating how the content should be handled.',
                        examples: [null],
                      }),
                    },
                    { examples: [null] },
                  ),
                  entity: Type.Object(
                    {},
                    {
                      description:
                        'An object representing the actual content or payload of the body part.',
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
                  mediaType: Type.Object(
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
                      wildcardSubtype: Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      wildcardType: Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    },
                    { examples: [null] },
                  ),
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
                  parent: Type.Object(
                    {
                      bodyParts: Type.Array(BodyPartSchema, {
                        description:
                          'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                        examples: [null],
                      }),
                      contentDisposition: Type.Object(
                        {
                          creationDate: Type.String({
                            format: 'date-time',
                            description:
                              'The date and time when the file was created, formatted as a date-time string.',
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
                          parameters: Type.Record(
                            Type.String(),
                            Type.String({ examples: [null] }),
                            {
                              description:
                                'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                              examples: [null],
                            },
                          ),
                          readDate: Type.String({
                            format: 'date-time',
                            description:
                              'The date and time when the file was last read, formatted as a date-time string.',
                            examples: [null],
                          }),
                          size: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.String({
                            description:
                              'The type of content disposition, typically a string indicating how the content should be handled.',
                            examples: [null],
                          }),
                        },
                        { examples: [null] },
                      ),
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
                      mediaType: Type.Object(
                        {
                          parameters: Type.Record(
                            Type.String(),
                            Type.String({ examples: [null] }),
                            {
                              description:
                                'An object containing additional parameters for the media type, where each key-value pair is a string.',
                              examples: [null],
                            },
                          ),
                          subtype: Type.String({
                            description:
                              'The specific subtype of the media, represented as a string.',
                            examples: [null],
                          }),
                          type: Type.String({
                            description: 'The primary type of the media, represented as a string.',
                            examples: [null],
                          }),
                          wildcardSubtype: Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                          wildcardType: Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        },
                        { examples: [null] },
                      ),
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
                      parent: MultiPartSchema,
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
              {
                description:
                  'An array of BodyPart objects, each representing a part of the multipart form data.',
                examples: [null],
              },
            ),
            contentDisposition: Type.Object(
              {
                creationDate: Type.String({
                  format: 'date-time',
                  description:
                    'The date and time when the file was created, formatted as a date-time string.',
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
                size: Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                type: Type.String({
                  description:
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  examples: [null],
                }),
              },
              { examples: [null] },
            ),
            entity: Type.Object(
              {},
              {
                description:
                  'An object representing the entity of the multipart form data, containing the actual data to be processed.',
                examples: [null],
              },
            ),
            fields: Type.Record(
              Type.String(),
              Type.Array(
                Type.Object(
                  {
                    contentDisposition: Type.Object(
                      {
                        creationDate: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time when the file was created, formatted as a date-time string.',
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
                        size: Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        type: Type.String({
                          description:
                            'The type of content disposition, typically a string indicating how the content should be handled.',
                          examples: [null],
                        }),
                      },
                      { examples: [null] },
                    ),
                    entity: Type.Object(
                      {},
                      {
                        description:
                          'An object representing the entity of the form data part, which contains the actual data being submitted.',
                        examples: [null],
                      },
                    ),
                    formDataContentDisposition: Type.Object(
                      {
                        creationDate: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time when the file was created, in ISO 8601 format.',
                          examples: [null],
                        }),
                        fileName: Type.String({
                          description:
                            'A string indicating the name of the file associated with this content disposition.',
                          examples: [null],
                        }),
                        modificationDate: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time when the file was last modified, in ISO 8601 format.',
                          examples: [null],
                        }),
                        name: Type.String({
                          description:
                            'A string representing the name associated with this content disposition.',
                          examples: [null],
                        }),
                        parameters: Type.Record(Type.String(), Type.String({ examples: [null] }), {
                          description:
                            'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
                          examples: [null],
                        }),
                        readDate: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time when the file was last read, in ISO 8601 format.',
                          examples: [null],
                        }),
                        size: Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        type: Type.String({
                          description: 'A string representing the type of content disposition.',
                          examples: [null],
                        }),
                      },
                      { examples: [null] },
                    ),
                    headers: Type.Record(
                      Type.String(),
                      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
                      {
                        description:
                          'An object containing the headers associated with this form data part, where each header can have multiple string values.',
                        examples: [null],
                      },
                    ),
                    mediaType: Type.Object(
                      {
                        parameters: Type.Record(Type.String(), Type.String({ examples: [null] }), {
                          description:
                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                          examples: [null],
                        }),
                        subtype: Type.String({
                          description:
                            'The specific subtype of the media, represented as a string.',
                          examples: [null],
                        }),
                        type: Type.String({
                          description: 'The primary type of the media, represented as a string.',
                          examples: [null],
                        }),
                        wildcardSubtype: Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                        wildcardType: Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      },
                      { examples: [null] },
                    ),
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
                    parent: Type.Object(
                      {
                        bodyParts: Type.Array(
                          Type.Object(
                            {
                              contentDisposition: Type.Object(
                                {
                                  creationDate: Type.String({
                                    format: 'date-time',
                                    description:
                                      'The date and time when the file was created, formatted as a date-time string.',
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
                                  parameters: Type.Record(
                                    Type.String(),
                                    Type.String({ examples: [null] }),
                                    {
                                      description:
                                        'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                                      examples: [null],
                                    },
                                  ),
                                  readDate: Type.String({
                                    format: 'date-time',
                                    description:
                                      'The date and time when the file was last read, formatted as a date-time string.',
                                    examples: [null],
                                  }),
                                  size: Codec(
                                    Type.Refine(
                                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                      (value) => Number.isSafeInteger(Number(value)),
                                      () => 'must be a safe integer',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                  type: Type.String({
                                    description:
                                      'The type of content disposition, typically a string indicating how the content should be handled.',
                                    examples: [null],
                                  }),
                                },
                                { examples: [null] },
                              ),
                              entity: Type.Object(
                                {},
                                {
                                  description:
                                    'An object representing the actual content or payload of the body part.',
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
                              mediaType: Type.Object(
                                {
                                  parameters: Type.Record(
                                    Type.String(),
                                    Type.String({ examples: [null] }),
                                    {
                                      description:
                                        'An object containing additional parameters for the media type, where each key-value pair is a string.',
                                      examples: [null],
                                    },
                                  ),
                                  subtype: Type.String({
                                    description:
                                      'The specific subtype of the media, represented as a string.',
                                    examples: [null],
                                  }),
                                  type: Type.String({
                                    description:
                                      'The primary type of the media, represented as a string.',
                                    examples: [null],
                                  }),
                                  wildcardSubtype: Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                  wildcardType: Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                },
                                { examples: [null] },
                              ),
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
                              parent: MultiPartSchema,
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
                          {
                            description:
                              'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                            examples: [null],
                          },
                        ),
                        contentDisposition: Type.Object(
                          {
                            creationDate: Type.String({
                              format: 'date-time',
                              description:
                                'The date and time when the file was created, formatted as a date-time string.',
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
                            parameters: Type.Record(
                              Type.String(),
                              Type.String({ examples: [null] }),
                              {
                                description:
                                  'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                                examples: [null],
                              },
                            ),
                            readDate: Type.String({
                              format: 'date-time',
                              description:
                                'The date and time when the file was last read, formatted as a date-time string.',
                              examples: [null],
                            }),
                            size: Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            type: Type.String({
                              description:
                                'The type of content disposition, typically a string indicating how the content should be handled.',
                              examples: [null],
                            }),
                          },
                          { examples: [null] },
                        ),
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
                        mediaType: Type.Object(
                          {
                            parameters: Type.Record(
                              Type.String(),
                              Type.String({ examples: [null] }),
                              {
                                description:
                                  'An object containing additional parameters for the media type, where each key-value pair is a string.',
                                examples: [null],
                              },
                            ),
                            subtype: Type.String({
                              description:
                                'The specific subtype of the media, represented as a string.',
                              examples: [null],
                            }),
                            type: Type.String({
                              description:
                                'The primary type of the media, represented as a string.',
                              examples: [null],
                            }),
                            wildcardSubtype: Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                            wildcardType: Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          },
                          { examples: [null] },
                        ),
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
                        parent: MultiPartSchema,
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
                    providers: Type.Object(
                      {},
                      {
                        description:
                          'An object representing the providers associated with this form data part.',
                        examples: [null],
                      },
                    ),
                    simple: Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    value: Type.String({
                      description:
                        'The string value of the form data part, representing the actual data being submitted as a string.',
                      examples: [null],
                    }),
                  },
                  { examples: [null] },
                ),
                { examples: [null] },
              ),
              {
                description:
                  'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
                examples: [null],
              },
            ),
            headers: Type.Record(
              Type.String(),
              Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
              {
                description:
                  'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
                examples: [null],
              },
            ),
            mediaType: Type.Object(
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
                wildcardSubtype: Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                wildcardType: Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              },
              { examples: [null] },
            ),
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
            parent: Type.Object(
              {
                bodyParts: Type.Array(
                  Type.Object(
                    {
                      contentDisposition: Type.Object(
                        {
                          creationDate: Type.String({
                            format: 'date-time',
                            description:
                              'The date and time when the file was created, formatted as a date-time string.',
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
                          parameters: Type.Record(
                            Type.String(),
                            Type.String({ examples: [null] }),
                            {
                              description:
                                'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                              examples: [null],
                            },
                          ),
                          readDate: Type.String({
                            format: 'date-time',
                            description:
                              'The date and time when the file was last read, formatted as a date-time string.',
                            examples: [null],
                          }),
                          size: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.String({
                            description:
                              'The type of content disposition, typically a string indicating how the content should be handled.',
                            examples: [null],
                          }),
                        },
                        { examples: [null] },
                      ),
                      entity: Type.Object(
                        {},
                        {
                          description:
                            'An object representing the actual content or payload of the body part.',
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
                      mediaType: Type.Object(
                        {
                          parameters: Type.Record(
                            Type.String(),
                            Type.String({ examples: [null] }),
                            {
                              description:
                                'An object containing additional parameters for the media type, where each key-value pair is a string.',
                              examples: [null],
                            },
                          ),
                          subtype: Type.String({
                            description:
                              'The specific subtype of the media, represented as a string.',
                            examples: [null],
                          }),
                          type: Type.String({
                            description: 'The primary type of the media, represented as a string.',
                            examples: [null],
                          }),
                          wildcardSubtype: Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                          wildcardType: Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        },
                        { examples: [null] },
                      ),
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
                      parent: MultiPartSchema,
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
                  {
                    description:
                      'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                    examples: [null],
                  },
                ),
                contentDisposition: Type.Object(
                  {
                    creationDate: Type.String({
                      format: 'date-time',
                      description:
                        'The date and time when the file was created, formatted as a date-time string.',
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
                    size: Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    type: Type.String({
                      description:
                        'The type of content disposition, typically a string indicating how the content should be handled.',
                      examples: [null],
                    }),
                  },
                  { examples: [null] },
                ),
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
                mediaType: Type.Object(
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
                    wildcardSubtype: Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    wildcardType: Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  },
                  { examples: [null] },
                ),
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
                parent: MultiPartSchema,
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
            providers: Type.Object(
              {},
              {
                description:
                  'An object representing providers associated with the multipart form data.',
                examples: [null],
              },
            ),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/data-studio/data-source/2026-09/:datasourceId',
    describeRoute({
      tags: ['Basic'],
      operationId:
        'get-/data-studio/data-source/2026-09/{datasourceId}_/data-studio/data-source/2026-09/{datasourceId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DataSourceGetResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['data_integration.data_source.file.read'] },
        { private_apps: ['data_integration.data_source.file.read'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          datasourceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/data-studio/data-source/2026-09/:datasourceId',
    describeRoute({
      tags: ['Basic'],
      operationId:
        'put-/data-studio/data-source/2026-09/{datasourceId}_/data-studio/data-source/2026-09/{datasourceId}',
      responses: {
        '200': {
          description: 'successful operation',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(DataSourceUpdateResponseSchema)),
              example: null,
            },
          },
        },
        default: ErrorResponse,
      },
      security: [
        { oauth2: ['data_integration.data_source.file.write'] },
        { private_apps: ['data_integration.data_source.file.write'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          datasourceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object(
          {
            bodyParts: Type.Array(
              Type.Object(
                {
                  contentDisposition: Type.Object(
                    {
                      creationDate: Type.String({
                        format: 'date-time',
                        description:
                          'The date and time when the file was created, formatted as a date-time string.',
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
                      size: Codec(
                        Type.Refine(
                          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                          (value) => Number.isSafeInteger(Number(value)),
                          () => 'must be a safe integer',
                        ),
                      )
                        .Decode((value) => Number(value))
                        .Encode((value) => String(value)),
                      type: Type.String({
                        description:
                          'The type of content disposition, typically a string indicating how the content should be handled.',
                        examples: [null],
                      }),
                    },
                    { examples: [null] },
                  ),
                  entity: Type.Object(
                    {},
                    {
                      description:
                        'An object representing the actual content or payload of the body part.',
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
                  mediaType: Type.Object(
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
                      wildcardSubtype: Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                      wildcardType: Codec(
                        Type.String({
                          pattern:
                            '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                        }),
                      )
                        .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                        .Encode((value) => (value ? 'true' : 'false')),
                    },
                    { examples: [null] },
                  ),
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
                  parent: Type.Object(
                    {
                      bodyParts: Type.Array(BodyPartSchema, {
                        description:
                          'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                        examples: [null],
                      }),
                      contentDisposition: Type.Object(
                        {
                          creationDate: Type.String({
                            format: 'date-time',
                            description:
                              'The date and time when the file was created, formatted as a date-time string.',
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
                          parameters: Type.Record(
                            Type.String(),
                            Type.String({ examples: [null] }),
                            {
                              description:
                                'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                              examples: [null],
                            },
                          ),
                          readDate: Type.String({
                            format: 'date-time',
                            description:
                              'The date and time when the file was last read, formatted as a date-time string.',
                            examples: [null],
                          }),
                          size: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.String({
                            description:
                              'The type of content disposition, typically a string indicating how the content should be handled.',
                            examples: [null],
                          }),
                        },
                        { examples: [null] },
                      ),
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
                      mediaType: Type.Object(
                        {
                          parameters: Type.Record(
                            Type.String(),
                            Type.String({ examples: [null] }),
                            {
                              description:
                                'An object containing additional parameters for the media type, where each key-value pair is a string.',
                              examples: [null],
                            },
                          ),
                          subtype: Type.String({
                            description:
                              'The specific subtype of the media, represented as a string.',
                            examples: [null],
                          }),
                          type: Type.String({
                            description: 'The primary type of the media, represented as a string.',
                            examples: [null],
                          }),
                          wildcardSubtype: Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                          wildcardType: Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        },
                        { examples: [null] },
                      ),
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
                      parent: MultiPartSchema,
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
              {
                description:
                  'An array of BodyPart objects, each representing a part of the multipart form data.',
                examples: [null],
              },
            ),
            contentDisposition: Type.Object(
              {
                creationDate: Type.String({
                  format: 'date-time',
                  description:
                    'The date and time when the file was created, formatted as a date-time string.',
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
                size: Codec(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                )
                  .Decode((value) => Number(value))
                  .Encode((value) => String(value)),
                type: Type.String({
                  description:
                    'The type of content disposition, typically a string indicating how the content should be handled.',
                  examples: [null],
                }),
              },
              { examples: [null] },
            ),
            entity: Type.Object(
              {},
              {
                description:
                  'An object representing the entity of the multipart form data, containing the actual data to be processed.',
                examples: [null],
              },
            ),
            fields: Type.Record(
              Type.String(),
              Type.Array(
                Type.Object(
                  {
                    contentDisposition: Type.Object(
                      {
                        creationDate: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time when the file was created, formatted as a date-time string.',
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
                        size: Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        type: Type.String({
                          description:
                            'The type of content disposition, typically a string indicating how the content should be handled.',
                          examples: [null],
                        }),
                      },
                      { examples: [null] },
                    ),
                    entity: Type.Object(
                      {},
                      {
                        description:
                          'An object representing the entity of the form data part, which contains the actual data being submitted.',
                        examples: [null],
                      },
                    ),
                    formDataContentDisposition: Type.Object(
                      {
                        creationDate: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time when the file was created, in ISO 8601 format.',
                          examples: [null],
                        }),
                        fileName: Type.String({
                          description:
                            'A string indicating the name of the file associated with this content disposition.',
                          examples: [null],
                        }),
                        modificationDate: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time when the file was last modified, in ISO 8601 format.',
                          examples: [null],
                        }),
                        name: Type.String({
                          description:
                            'A string representing the name associated with this content disposition.',
                          examples: [null],
                        }),
                        parameters: Type.Record(Type.String(), Type.String({ examples: [null] }), {
                          description:
                            'An object containing additional parameters for the content disposition, with each parameter represented as a string.',
                          examples: [null],
                        }),
                        readDate: Type.String({
                          format: 'date-time',
                          description:
                            'The date and time when the file was last read, in ISO 8601 format.',
                          examples: [null],
                        }),
                        size: Codec(
                          Type.Refine(
                            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                            (value) => Number.isSafeInteger(Number(value)),
                            () => 'must be a safe integer',
                          ),
                        )
                          .Decode((value) => Number(value))
                          .Encode((value) => String(value)),
                        type: Type.String({
                          description: 'A string representing the type of content disposition.',
                          examples: [null],
                        }),
                      },
                      { examples: [null] },
                    ),
                    headers: Type.Record(
                      Type.String(),
                      Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
                      {
                        description:
                          'An object containing the headers associated with this form data part, where each header can have multiple string values.',
                        examples: [null],
                      },
                    ),
                    mediaType: Type.Object(
                      {
                        parameters: Type.Record(Type.String(), Type.String({ examples: [null] }), {
                          description:
                            'An object containing additional parameters for the media type, where each key-value pair is a string.',
                          examples: [null],
                        }),
                        subtype: Type.String({
                          description:
                            'The specific subtype of the media, represented as a string.',
                          examples: [null],
                        }),
                        type: Type.String({
                          description: 'The primary type of the media, represented as a string.',
                          examples: [null],
                        }),
                        wildcardSubtype: Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                        wildcardType: Codec(
                          Type.String({
                            pattern:
                              '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                          }),
                        )
                          .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                          .Encode((value) => (value ? 'true' : 'false')),
                      },
                      { examples: [null] },
                    ),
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
                    parent: Type.Object(
                      {
                        bodyParts: Type.Array(
                          Type.Object(
                            {
                              contentDisposition: Type.Object(
                                {
                                  creationDate: Type.String({
                                    format: 'date-time',
                                    description:
                                      'The date and time when the file was created, formatted as a date-time string.',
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
                                  parameters: Type.Record(
                                    Type.String(),
                                    Type.String({ examples: [null] }),
                                    {
                                      description:
                                        'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                                      examples: [null],
                                    },
                                  ),
                                  readDate: Type.String({
                                    format: 'date-time',
                                    description:
                                      'The date and time when the file was last read, formatted as a date-time string.',
                                    examples: [null],
                                  }),
                                  size: Codec(
                                    Type.Refine(
                                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                      (value) => Number.isSafeInteger(Number(value)),
                                      () => 'must be a safe integer',
                                    ),
                                  )
                                    .Decode((value) => Number(value))
                                    .Encode((value) => String(value)),
                                  type: Type.String({
                                    description:
                                      'The type of content disposition, typically a string indicating how the content should be handled.',
                                    examples: [null],
                                  }),
                                },
                                { examples: [null] },
                              ),
                              entity: Type.Object(
                                {},
                                {
                                  description:
                                    'An object representing the actual content or payload of the body part.',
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
                              mediaType: Type.Object(
                                {
                                  parameters: Type.Record(
                                    Type.String(),
                                    Type.String({ examples: [null] }),
                                    {
                                      description:
                                        'An object containing additional parameters for the media type, where each key-value pair is a string.',
                                      examples: [null],
                                    },
                                  ),
                                  subtype: Type.String({
                                    description:
                                      'The specific subtype of the media, represented as a string.',
                                    examples: [null],
                                  }),
                                  type: Type.String({
                                    description:
                                      'The primary type of the media, represented as a string.',
                                    examples: [null],
                                  }),
                                  wildcardSubtype: Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                  wildcardType: Codec(
                                    Type.String({
                                      pattern:
                                        '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                                    }),
                                  )
                                    .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                                    .Encode((value) => (value ? 'true' : 'false')),
                                },
                                { examples: [null] },
                              ),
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
                              parent: MultiPartSchema,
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
                          {
                            description:
                              'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                            examples: [null],
                          },
                        ),
                        contentDisposition: Type.Object(
                          {
                            creationDate: Type.String({
                              format: 'date-time',
                              description:
                                'The date and time when the file was created, formatted as a date-time string.',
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
                            parameters: Type.Record(
                              Type.String(),
                              Type.String({ examples: [null] }),
                              {
                                description:
                                  'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                                examples: [null],
                              },
                            ),
                            readDate: Type.String({
                              format: 'date-time',
                              description:
                                'The date and time when the file was last read, formatted as a date-time string.',
                              examples: [null],
                            }),
                            size: Codec(
                              Type.Refine(
                                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                                (value) => Number.isSafeInteger(Number(value)),
                                () => 'must be a safe integer',
                              ),
                            )
                              .Decode((value) => Number(value))
                              .Encode((value) => String(value)),
                            type: Type.String({
                              description:
                                'The type of content disposition, typically a string indicating how the content should be handled.',
                              examples: [null],
                            }),
                          },
                          { examples: [null] },
                        ),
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
                        mediaType: Type.Object(
                          {
                            parameters: Type.Record(
                              Type.String(),
                              Type.String({ examples: [null] }),
                              {
                                description:
                                  'An object containing additional parameters for the media type, where each key-value pair is a string.',
                                examples: [null],
                              },
                            ),
                            subtype: Type.String({
                              description:
                                'The specific subtype of the media, represented as a string.',
                              examples: [null],
                            }),
                            type: Type.String({
                              description:
                                'The primary type of the media, represented as a string.',
                              examples: [null],
                            }),
                            wildcardSubtype: Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                            wildcardType: Codec(
                              Type.String({
                                pattern:
                                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                              }),
                            )
                              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                              .Encode((value) => (value ? 'true' : 'false')),
                          },
                          { examples: [null] },
                        ),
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
                        parent: MultiPartSchema,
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
                    providers: Type.Object(
                      {},
                      {
                        description:
                          'An object representing the providers associated with this form data part.',
                        examples: [null],
                      },
                    ),
                    simple: Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    value: Type.String({
                      description:
                        'The string value of the form data part, representing the actual data being submitted as a string.',
                      examples: [null],
                    }),
                  },
                  { examples: [null] },
                ),
                { examples: [null] },
              ),
              {
                description:
                  'An object containing fields of the multipart form data, where each field can have multiple FormDataBodyPart items.',
                examples: [null],
              },
            ),
            headers: Type.Record(
              Type.String(),
              Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
              {
                description:
                  'An object containing headers associated with the multipart form data, where each header can have multiple string values.',
                examples: [null],
              },
            ),
            mediaType: Type.Object(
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
                wildcardSubtype: Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
                wildcardType: Codec(
                  Type.String({
                    pattern:
                      '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                  }),
                )
                  .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                  .Encode((value) => (value ? 'true' : 'false')),
              },
              { examples: [null] },
            ),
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
            parent: Type.Object(
              {
                bodyParts: Type.Array(
                  Type.Object(
                    {
                      contentDisposition: Type.Object(
                        {
                          creationDate: Type.String({
                            format: 'date-time',
                            description:
                              'The date and time when the file was created, formatted as a date-time string.',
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
                          parameters: Type.Record(
                            Type.String(),
                            Type.String({ examples: [null] }),
                            {
                              description:
                                'An object containing additional parameters for the content disposition, with each parameter represented as a key-value pair of strings.',
                              examples: [null],
                            },
                          ),
                          readDate: Type.String({
                            format: 'date-time',
                            description:
                              'The date and time when the file was last read, formatted as a date-time string.',
                            examples: [null],
                          }),
                          size: Codec(
                            Type.Refine(
                              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                              (value) => Number.isSafeInteger(Number(value)),
                              () => 'must be a safe integer',
                            ),
                          )
                            .Decode((value) => Number(value))
                            .Encode((value) => String(value)),
                          type: Type.String({
                            description:
                              'The type of content disposition, typically a string indicating how the content should be handled.',
                            examples: [null],
                          }),
                        },
                        { examples: [null] },
                      ),
                      entity: Type.Object(
                        {},
                        {
                          description:
                            'An object representing the actual content or payload of the body part.',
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
                      mediaType: Type.Object(
                        {
                          parameters: Type.Record(
                            Type.String(),
                            Type.String({ examples: [null] }),
                            {
                              description:
                                'An object containing additional parameters for the media type, where each key-value pair is a string.',
                              examples: [null],
                            },
                          ),
                          subtype: Type.String({
                            description:
                              'The specific subtype of the media, represented as a string.',
                            examples: [null],
                          }),
                          type: Type.String({
                            description: 'The primary type of the media, represented as a string.',
                            examples: [null],
                          }),
                          wildcardSubtype: Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                          wildcardType: Codec(
                            Type.String({
                              pattern:
                                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                            }),
                          )
                            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                            .Encode((value) => (value ? 'true' : 'false')),
                        },
                        { examples: [null] },
                      ),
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
                      parent: MultiPartSchema,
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
                  {
                    description:
                      'An array of BodyPart objects, each representing a distinct part of the multipart entity.',
                    examples: [null],
                  },
                ),
                contentDisposition: Type.Object(
                  {
                    creationDate: Type.String({
                      format: 'date-time',
                      description:
                        'The date and time when the file was created, formatted as a date-time string.',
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
                    size: Codec(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                    )
                      .Decode((value) => Number(value))
                      .Encode((value) => String(value)),
                    type: Type.String({
                      description:
                        'The type of content disposition, typically a string indicating how the content should be handled.',
                      examples: [null],
                    }),
                  },
                  { examples: [null] },
                ),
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
                mediaType: Type.Object(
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
                    wildcardSubtype: Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                    wildcardType: Codec(
                      Type.String({
                        pattern:
                          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                      }),
                    )
                      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
                      .Encode((value) => (value ? 'true' : 'false')),
                  },
                  { examples: [null] },
                ),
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
                parent: MultiPartSchema,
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
            providers: Type.Object(
              {},
              {
                description:
                  'An object representing providers associated with the multipart form data.',
                examples: [null],
              },
            ),
          },
          { examples: [null] },
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/data-studio/data-source/2026-09/:datasourceId',
    describeRoute({
      tags: ['Basic'],
      operationId:
        'delete-/data-studio/data-source/2026-09/{datasourceId}_/data-studio/data-source/2026-09/{datasourceId}',
      responses: { default: ErrorResponse },
      security: [
        { oauth2: ['data_integration.data_source.file.write'] },
        { private_apps: ['data_integration.data_source.file.write'] },
      ],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          datasourceId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
