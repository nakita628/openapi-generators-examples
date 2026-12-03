import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              schema: resolver(GetEventsListSchema),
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
      v.object({
        contact_id: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?\d+$/),
                v.transform((input) => BigInt(input)),
                v.minValue(-9223372036854775808n),
                v.maxValue(9223372036854775807n),
              ),
            ),
          ),
        ),
        event_name: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        object_type: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        startDate: v.optional(v.string()),
        endDate: v.optional(v.string()),
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 10000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(10000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
        offset: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      }),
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
      v.object({
        contact_properties: v.optional(
          v.pipe(
            v.record(v.string(), v.union([v.string(), v.number(), v.boolean()])),
            v.description(
              'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
            ),
            v.metadata({ examples: [{ AGE: 32, GENDER: 'FEMALE' }] }),
          ),
        ),
        event_date: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description(
              'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
            ),
            v.metadata({ examples: ['2024-02-06T20:59:23.383Z'] }),
          ),
        ),
        event_name: v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description(
            'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
          ),
          v.metadata({ examples: ['video_played'] }),
        ),
        event_properties: v.optional(
          v.pipe(
            v.record(
              v.string(),
              v.union([v.string(), v.number(), v.boolean(), v.object({}), v.array(v.any())]),
            ),
            v.description(
              'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field types are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50KB.',
            ),
            v.metadata({
              examples: [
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
        ),
        identifiers: v.pipe(
          v.pipe(
            v.partial(
              v.looseObject({
                contact_id: v.pipe(
                  v.pipe(
                    v.union([
                      v.bigint(),
                      v.pipe(v.number(), v.integer()),
                      v.pipe(v.string(), v.regex(/^-?\d+$/)),
                    ]),
                    v.transform((input) => BigInt(input)),
                    v.minValue(-9223372036854775808n),
                    v.maxValue(9223372036854775807n),
                  ),
                  v.description(
                    'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                  ),
                  v.metadata({ examples: [211] }),
                ),
                email_id: v.pipe(
                  v.string(),
                  v.description('Email Id associated with the event'),
                  v.metadata({ examples: ['jane.doe@example.com'] }),
                ),
                ext_id: v.pipe(
                  v.string(),
                  v.description('ext_id associated with the event'),
                  v.metadata({ examples: ['abc123'] }),
                ),
                landline_number_id: v.pipe(
                  v.string(),
                  v.description('landline_number associated with the event'),
                  v.metadata({ examples: ['+91xxxxxxxxxx'] }),
                ),
                phone_id: v.pipe(
                  v.string(),
                  v.description('SMS associated with the event'),
                  v.metadata({ examples: ['+91xxxxxxxxxx'] }),
                ),
                whatsapp_id: v.pipe(
                  v.string(),
                  v.description('whatsapp associated with the event'),
                  v.metadata({ examples: ['+91xxxxxxxxxx'] }),
                ),
              }),
            ),
            v.check((input) => Object.keys(input).length >= 1),
          ),
          v.description(
            'Identifies the contact associated with the event. At least one identifier is required.',
          ),
        ),
        object: v.optional(
          v.pipe(
            v.partial(
              v.object({
                identifiers: v.pipe(
                  v.partial(
                    v.object({
                      ext_id: v.pipe(
                        v.string(),
                        v.description('External object ID'),
                        v.metadata({ examples: ['sub-59374-linwn'] }),
                      ),
                      id: v.pipe(
                        v.string(),
                        v.description('Internal object ID'),
                        v.metadata({ examples: ['178140'] }),
                      ),
                    }),
                  ),
                  v.description('Identifiers for the object.'),
                ),
                type: v.pipe(
                  v.string(),
                  v.description('Type of object (e.g., subscription, vehicle, etc.)'),
                  v.metadata({ examples: ['subscription'] }),
                ),
              }),
            ),
            v.description(
              'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
            ),
          ),
        ),
      }),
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
      v.object({
        events: v.array(
          v.object({
            contact_properties: v.optional(
              v.pipe(
                v.record(v.string(), v.union([v.string(), v.pipe(v.number(), v.integer())])),
                v.description(
                  'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
                ),
                v.metadata({ examples: [{ AGE: 32, GENDER: 'FEMALE' }] }),
              ),
            ),
            event_date: v.optional(
              v.pipe(
                v.string(),
                v.description(
                  'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
                ),
                v.metadata({ examples: ['2024-02-06T20:59:23.383Z'] }),
              ),
            ),
            event_name: v.pipe(
              v.string(),
              v.description(
                'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
              ),
              v.metadata({ examples: ['order_created'] }),
            ),
            event_properties: v.optional(
              v.pipe(
                v.record(
                  v.string(),
                  v.union([
                    v.string(),
                    v.pipe(v.number(), v.integer()),
                    v.object({}),
                    v.array(v.any()),
                  ]),
                ),
                v.description(
                  'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field type are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50Kb.',
                ),
                v.metadata({
                  examples: [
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
            ),
            identifiers: v.pipe(
              v.pipe(
                v.partial(
                  v.looseObject({
                    contact_id: v.pipe(
                      v.pipe(
                        v.union([
                          v.bigint(),
                          v.pipe(v.number(), v.integer()),
                          v.pipe(v.string(), v.regex(/^-?\d+$/)),
                        ]),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                      ),
                      v.description(
                        'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                      ),
                      v.metadata({ examples: [211] }),
                    ),
                    email_id: v.pipe(
                      v.string(),
                      v.description('Email Id associated with the event'),
                      v.metadata({ examples: ['jane.doe@example.com'] }),
                    ),
                    ext_id: v.pipe(
                      v.string(),
                      v.description('ext_id associated with the event'),
                      v.metadata({ examples: ['abc123'] }),
                    ),
                    landline_number_id: v.pipe(
                      v.string(),
                      v.description('landline_number associated with the event'),
                      v.metadata({ examples: ['+91xxxxxxxxxx'] }),
                    ),
                    phone_id: v.pipe(
                      v.string(),
                      v.description('SMS associated with the event'),
                      v.metadata({ examples: ['+91xxxxxxxxxx'] }),
                    ),
                    whatsapp_id: v.pipe(
                      v.string(),
                      v.description('whatsapp associated with the event'),
                      v.metadata({ examples: ['+91xxxxxxxxxx'] }),
                    ),
                  }),
                ),
                v.check((input) => Object.keys(input).length >= 1),
              ),
              v.description(
                'Identifies the contact associated with the event. At least one identifier is required.',
              ),
            ),
            object: v.optional(
              v.pipe(
                v.partial(
                  v.object({
                    identifiers: v.pipe(
                      v.partial(
                        v.object({
                          ext_id: v.pipe(
                            v.string(),
                            v.description('External object ID'),
                            v.metadata({ examples: ['sub-59374-linwn'] }),
                          ),
                          id: v.pipe(
                            v.string(),
                            v.description('Internal object ID'),
                            v.metadata({ examples: ['178140'] }),
                          ),
                        }),
                      ),
                      v.description('Identifiers for the object.'),
                    ),
                    type: v.pipe(
                      v.string(),
                      v.description('Type of object (e.g., subscription, vehicle, etc.)'),
                      v.metadata({ examples: ['subscription'] }),
                    ),
                  }),
                ),
                v.description(
                  'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
                ),
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
