import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  GetEventsListSchema,
  ErrorModelResponse,
  BatchEventsAcceptedResponse,
  BatchEventsPartialSuccessResponse,
  BatchEventsBadRequestResponse,
} from '../components'

export const eventsHandler = new Hono()
  .get(
    '/events',
    describeRoute({
      description: 'Retrieve a list of events filtered by various criteria.',
      operationId: 'getEvents',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetEventsListSchema)),
              example: {
                count: 2,
                events: [
                  {
                    contact_id: 211,
                    event_date: '2024-02-06T20:59:23.383Z',
                    event_name: 'order_created',
                    event_filter_id: 'abc123',
                    object_type: 'subscription',
                    event_properties: {
                      duration: 142,
                      video_title: 'Brevo — The most approachable CRM suite',
                    },
                    contact_properties: { AGE: 32, GENDER: 'FEMALE' },
                  },
                ],
              },
            },
          },
          description: 'List of events and total count for pagination',
        },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
        '500': ErrorModelResponse,
      },
      summary: 'Get events',
      tags: ['Event'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_id: Schema.optionalKey(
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
                  Schema.BigIntFromString.check(
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  ),
                ),
              ),
            ),
          ),
          event_name: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          object_type: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(Schema.String)),
            ),
          ),
          startDate: Schema.optionalKey(Schema.String),
          endDate: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(10000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events',
    describeRoute({
      description: "Create an event to track a contact's interaction.",
      operationId: 'createEvent',
      responses: {
        '204': { content: {}, description: 'Event posted' },
        '400': ErrorModelResponse,
        '401': ErrorModelResponse,
      },
      summary: 'Create an event',
      tags: ['Event'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          contact_properties: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
            ).annotate({
              description:
                'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
              jsonSchemaExamples: [{ AGE: 32, GENDER: 'FEMALE' }],
            }),
          ),
          event_date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description:
                'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
              jsonSchemaExamples: ['2024-02-06T20:59:23.383Z'],
            }),
          ),
          event_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 255, {
              expected: 'a string of at most 255 characters',
            }),
          ).annotate({
            description:
              'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
            jsonSchemaExamples: ['video_played'],
          }),
          event_properties: Schema.optionalKey(
            Schema.Record(
              Schema.String,
              Schema.Union([
                Schema.String,
                Schema.Number,
                Schema.Boolean,
                Schema.Struct({}),
                Schema.Array(Schema.Unknown),
              ]),
            ).annotate({
              description:
                'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field types are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50KB.',
              jsonSchemaExamples: [
                {
                  autoplayed: false,
                  duration: 142,
                  upload_date: '2023-11-24T12:09:10+01:00',
                  video_description: 'Create your free account today!',
                  video_title: 'Brevo — The most approachable CRM suite',
                },
              ],
            }),
          ),
          identifiers: Schema.StructWithRest(
            Schema.Struct({
              contact_id: Schema.optionalKey(
                Schema.Union([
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
                    Schema.isBetweenBigInt({
                      minimum: -9223372036854775808n,
                      maximum: 9223372036854775807n,
                    }),
                  )
                  .annotate({
                    description:
                      'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                    jsonSchemaExamples: [211],
                  }),
              ),
              email_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Email Id associated with the event',
                  jsonSchemaExamples: ['jane.doe@example.com'],
                }),
              ),
              ext_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'ext_id associated with the event',
                  jsonSchemaExamples: ['abc123'],
                }),
              ),
              landline_number_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'landline_number associated with the event',
                  jsonSchemaExamples: ['+91xxxxxxxxxx'],
                }),
              ),
              phone_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'SMS associated with the event',
                  jsonSchemaExamples: ['+91xxxxxxxxxx'],
                }),
              ),
              whatsapp_id: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'whatsapp associated with the event',
                  jsonSchemaExamples: ['+91xxxxxxxxxx'],
                }),
              ),
            }),
            [Schema.Record(Schema.String, Schema.Unknown)],
          )
            .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
            .annotate({
              description:
                'Identifies the contact associated with the event. At least one identifier is required.',
            }),
          object: Schema.optionalKey(
            Schema.Struct({
              identifiers: Schema.optionalKey(
                Schema.Struct({
                  ext_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'External object ID',
                      jsonSchemaExamples: ['sub-59374-linwn'],
                    }),
                  ),
                  id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Internal object ID',
                      jsonSchemaExamples: ['178140'],
                    }),
                  ),
                }).annotate({ description: 'Identifiers for the object.' }),
              ),
              type: Schema.optionalKey(
                Schema.String.annotate({
                  description: 'Type of object (e.g., subscription, vehicle, etc.)',
                  jsonSchemaExamples: ['subscription'],
                }),
              ),
            }).annotate({
              description:
                'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/batch',
    describeRoute({
      description: "Create multiple events to track contacts' interactions in a single request.",
      operationId: 'createBatchEvents',
      responses: {
        '202': BatchEventsAcceptedResponse,
        '207': BatchEventsPartialSuccessResponse,
        '400': BatchEventsBadRequestResponse,
        '401': ErrorModelResponse,
      },
      summary: 'Create events in batch',
      tags: ['Event'],
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          events: Schema.Array(
            Schema.Struct({
              contact_properties: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([Schema.String, Schema.Number.check(Schema.isInt())]),
                ).annotate({
                  description:
                    'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
                  jsonSchemaExamples: [{ AGE: 32, GENDER: 'FEMALE' }],
                }),
              ),
              event_date: Schema.optionalKey(
                Schema.String.annotate({
                  description:
                    'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
                  jsonSchemaExamples: ['2024-02-06T20:59:23.383Z'],
                }),
              ),
              event_name: Schema.String.annotate({
                description:
                  'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
                jsonSchemaExamples: ['order_created'],
              }),
              event_properties: Schema.optionalKey(
                Schema.Record(
                  Schema.String,
                  Schema.Union([
                    Schema.String,
                    Schema.Number.check(Schema.isInt()),
                    Schema.Struct({}),
                    Schema.Array(Schema.Unknown),
                  ]),
                ).annotate({
                  description:
                    'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field type are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50Kb.',
                  jsonSchemaExamples: [
                    {
                      autoplayed: false,
                      duration: 142,
                      upload_date: '2023-11-24T12:09:10+01:00',
                      video_description: 'Create your free account today!',
                      video_title: 'Brevo — The most approachable CRM suite',
                    },
                  ],
                }),
              ),
              identifiers: Schema.StructWithRest(
                Schema.Struct({
                  contact_id: Schema.optionalKey(
                    Schema.Union([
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
                        Schema.isBetweenBigInt({
                          minimum: -9223372036854775808n,
                          maximum: 9223372036854775807n,
                        }),
                      )
                      .annotate({
                        description:
                          'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                        jsonSchemaExamples: [211],
                      }),
                  ),
                  email_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Email Id associated with the event',
                      jsonSchemaExamples: ['jane.doe@example.com'],
                    }),
                  ),
                  ext_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'ext_id associated with the event',
                      jsonSchemaExamples: ['abc123'],
                    }),
                  ),
                  landline_number_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'landline_number associated with the event',
                      jsonSchemaExamples: ['+91xxxxxxxxxx'],
                    }),
                  ),
                  phone_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'SMS associated with the event',
                      jsonSchemaExamples: ['+91xxxxxxxxxx'],
                    }),
                  ),
                  whatsapp_id: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'whatsapp associated with the event',
                      jsonSchemaExamples: ['+91xxxxxxxxxx'],
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              )
                .check(Schema.makeFilter((input) => Object.keys(input).length >= 1))
                .annotate({
                  description:
                    'Identifies the contact associated with the event. At least one identifier is required.',
                }),
              object: Schema.optionalKey(
                Schema.Struct({
                  identifiers: Schema.optionalKey(
                    Schema.Struct({
                      ext_id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'External object ID',
                          jsonSchemaExamples: ['sub-59374-linwn'],
                        }),
                      ),
                      id: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'Internal object ID',
                          jsonSchemaExamples: ['178140'],
                        }),
                      ),
                    }).annotate({ description: 'Identifiers for the object.' }),
                  ),
                  type: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Type of object (e.g., subscription, vehicle, etc.)',
                      jsonSchemaExamples: ['subscription'],
                    }),
                  ),
                }).annotate({
                  description:
                    'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
                }),
              ),
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
