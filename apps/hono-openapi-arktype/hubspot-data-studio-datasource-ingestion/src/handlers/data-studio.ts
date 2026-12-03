import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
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
                    wildcardSubtype: type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    )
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
                              .describe(
                                'A boolean indicating whether the media type is a wildcard.',
                              ),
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
                    wildcardSubtype: type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    )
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
                    wildcardSubtype: type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    )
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
          'An object representing providers associated with the multipart form data.',
        ),
      }),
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
      type({
        datasourceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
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
      type({
        datasourceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    validator(
      'form',
      type({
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
                    wildcardSubtype: type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    )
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
                              .describe(
                                'A boolean indicating whether the media type is a wildcard.',
                              ),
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
                    wildcardSubtype: type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    )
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
                    wildcardSubtype: type(
                      /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                    )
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
          'An object representing providers associated with the multipart form data.',
        ),
      }),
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
      type({
        datasourceId: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
