import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
      v.pipe(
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
                              v.description(
                                'An integer representing the size of the file in bytes.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'A string representing the type of content disposition.',
                              ),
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
                                                v.pipe(
                                                  v.string(),
                                                  v.metadata({ examples: [null] }),
                                                ),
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
            v.description(
              'An object representing providers associated with the multipart form data.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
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
      v.object({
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
      v.object({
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
    ),
    validator(
      'form',
      v.pipe(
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
                              v.description(
                                'An integer representing the size of the file in bytes.',
                              ),
                              v.metadata({ examples: [null] }),
                            ),
                            type: v.pipe(
                              v.string(),
                              v.description(
                                'A string representing the type of content disposition.',
                              ),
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
                                                v.pipe(
                                                  v.string(),
                                                  v.metadata({ examples: [null] }),
                                                ),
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
            v.description(
              'An object representing providers associated with the multipart form data.',
            ),
            v.metadata({ examples: [null] }),
          ),
        }),
        v.metadata({ examples: [null] }),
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
      v.object({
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
    ),
    (c) => { throw new Error('Not implemented') },
  )
