import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  BodyPartSchema,
  ParameterizedHeaderSchema,
  DataSourceUpdateResponseSchema,
  MultiPartSchema,
  DataSourceGetResponseSchema,
  ErrorResponse,
} from '../components'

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
      z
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
                                description:
                                  'An integer representing the size of the file in bytes.',
                                examples: [null],
                              }),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'A string representing the type of content disposition.',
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
                                            .record(
                                              z.string(),
                                              z.string().meta({ examples: [null] }),
                                            )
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
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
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
                                            .record(
                                              z.string(),
                                              z.string().meta({ examples: [null] }),
                                            )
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
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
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
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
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
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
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
              description:
                'An object representing providers associated with the multipart form data.',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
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
            'application/json': { schema: resolver(DataSourceGetResponseSchema), example: null },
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
      z.object({
        datasourceId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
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
            'application/json': { schema: resolver(DataSourceUpdateResponseSchema), example: null },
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
      z.object({
        datasourceId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    validator(
      'form',
      z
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
                                description:
                                  'An integer representing the size of the file in bytes.',
                                examples: [null],
                              }),
                            type: z
                              .string()
                              .meta({
                                description:
                                  'A string representing the type of content disposition.',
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
                                            .record(
                                              z.string(),
                                              z.string().meta({ examples: [null] }),
                                            )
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
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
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
                                            .record(
                                              z.string(),
                                              z.string().meta({ examples: [null] }),
                                            )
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
                                                val === undefined || Array.isArray(val)
                                                  ? val
                                                  : [val],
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
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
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
                                    (val) =>
                                      val === undefined || Array.isArray(val) ? val : [val],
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
              description:
                'An object representing providers associated with the multipart form data.',
              examples: [null],
            }),
        })
        .meta({ examples: [null] }),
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
      z.object({
        datasourceId: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
