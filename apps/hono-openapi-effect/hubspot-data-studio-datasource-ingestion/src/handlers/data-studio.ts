import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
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
      Schema.toStandardSchemaV1(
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
                        'An object representing the entity of the form data part, which contains the actual data being submitted.',
                      jsonSchemaExamples: [null],
                    }),
                    formDataContentDisposition: Schema.Struct({
                      creationDate: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The date and time when the file was created, in ISO 8601 format.',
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
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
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
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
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
                          description:
                            'The specific subtype of the media, represented as a string.',
                          jsonSchemaExamples: [null],
                        }),
                        type: Schema.String.annotate({
                          description: 'The primary type of the media, represented as a string.',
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
              'An object representing providers associated with the multipart form data.',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(DataSourceGetResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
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
              schema: resolver(Schema.toStandardSchemaV1(DataSourceUpdateResponseSchema)),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    validator(
      'form',
      Schema.toStandardSchemaV1(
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
                        'An object representing the entity of the form data part, which contains the actual data being submitted.',
                      jsonSchemaExamples: [null],
                    }),
                    formDataContentDisposition: Schema.Struct({
                      creationDate: Schema.String.check(
                        Schema.isPattern(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ).annotate({
                        description:
                          'The date and time when the file was created, in ISO 8601 format.',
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
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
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
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                        decode: (input) =>
                                          /^(?:true|1|yes|on|y|enabled)$/i.test(input),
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
                                        input === undefined || Array.isArray(input)
                                          ? input
                                          : [input],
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
                          description:
                            'The specific subtype of the media, represented as a string.',
                          jsonSchemaExamples: [null],
                        }),
                        type: Schema.String.annotate({
                          description: 'The primary type of the media, represented as a string.',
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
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
              'An object representing providers associated with the multipart form data.',
            jsonSchemaExamples: [null],
          }),
        }).annotate({ jsonSchemaExamples: [null] }),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          datasourceId: Schema.BigIntFromString.check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ).annotate({ jsonSchemaExamples: [null] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
