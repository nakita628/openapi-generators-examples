import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.object({
        contact_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64())),
          )
          .exactOptional(),
        event_name: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        object_type: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        startDate: z.string().exactOptional(),
        endDate: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(10000),
          )
          .default(100)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0),
          )
          .default(0)
          .exactOptional(),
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
      z.object({
        contact_properties: z
          .record(z.string(), z.union([z.string(), z.number(), z.boolean()]))
          .meta({
            description:
              'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
            examples: [{ AGE: 32, GENDER: 'FEMALE' }],
          })
          .exactOptional(),
        event_date: z.iso
          .datetime({ offset: true })
          .meta({
            description:
              'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
            examples: ['2024-02-06T20:59:23.383Z'],
          })
          .exactOptional(),
        event_name: z
          .string()
          .max(255)
          .meta({
            description:
              'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
            examples: ['video_played'],
          }),
        event_properties: z
          .record(
            z.string(),
            z.union([z.string(), z.number(), z.boolean(), z.object({}), z.array(z.any())]),
          )
          .meta({
            description:
              'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field types are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50KB.',
            examples: [
              {
                autoplayed: false,
                duration: 142,
                upload_date: '2023-11-24T12:09:10+01:00',
                video_description: 'Create your free account today!',
                video_title: 'Brevo — The most approachable CRM suite',
              },
            ],
          })
          .exactOptional(),
        identifiers: z
          .looseObject({
            contact_id: z
              .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
              .transform((val) => BigInt(val))
              .pipe(z.int64())
              .meta({
                description:
                  'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                examples: [211],
              })
              .exactOptional(),
            email_id: z
              .string()
              .meta({
                description: 'Email Id associated with the event',
                examples: ['jane.doe@example.com'],
              })
              .exactOptional(),
            ext_id: z
              .string()
              .meta({ description: 'ext_id associated with the event', examples: ['abc123'] })
              .exactOptional(),
            landline_number_id: z
              .string()
              .meta({
                description: 'landline_number associated with the event',
                examples: ['+91xxxxxxxxxx'],
              })
              .exactOptional(),
            phone_id: z
              .string()
              .meta({ description: 'SMS associated with the event', examples: ['+91xxxxxxxxxx'] })
              .exactOptional(),
            whatsapp_id: z
              .string()
              .meta({
                description: 'whatsapp associated with the event',
                examples: ['+91xxxxxxxxxx'],
              })
              .exactOptional(),
          })
          .refine((val) => Object.keys(val).length >= 1)
          .meta({
            description:
              'Identifies the contact associated with the event. At least one identifier is required.',
          }),
        object: z
          .object({
            identifiers: z
              .object({
                ext_id: z
                  .string()
                  .meta({ description: 'External object ID', examples: ['sub-59374-linwn'] })
                  .exactOptional(),
                id: z
                  .string()
                  .meta({ description: 'Internal object ID', examples: ['178140'] })
                  .exactOptional(),
              })
              .meta({ description: 'Identifiers for the object.' })
              .exactOptional(),
            type: z
              .string()
              .meta({
                description: 'Type of object (e.g., subscription, vehicle, etc.)',
                examples: ['subscription'],
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
          })
          .exactOptional(),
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
      z.object({
        events: z.array(
          z.object({
            contact_properties: z
              .record(z.string(), z.union([z.string(), z.int()]))
              .meta({
                description:
                  'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
                examples: [{ AGE: 32, GENDER: 'FEMALE' }],
              })
              .exactOptional(),
            event_date: z
              .string()
              .meta({
                description:
                  'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
                examples: ['2024-02-06T20:59:23.383Z'],
              })
              .exactOptional(),
            event_name: z
              .string()
              .meta({
                description:
                  'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
                examples: ['order_created'],
              }),
            event_properties: z
              .record(z.string(), z.union([z.string(), z.int(), z.object({}), z.array(z.any())]))
              .meta({
                description:
                  'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field type are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50Kb.',
                examples: [
                  {
                    autoplayed: false,
                    duration: 142,
                    upload_date: '2023-11-24T12:09:10+01:00',
                    video_description: 'Create your free account today!',
                    video_title: 'Brevo — The most approachable CRM suite',
                  },
                ],
              })
              .exactOptional(),
            identifiers: z
              .looseObject({
                contact_id: z
                  .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                  .transform((val) => BigInt(val))
                  .pipe(z.int64())
                  .meta({
                    description:
                      'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                    examples: [211],
                  })
                  .exactOptional(),
                email_id: z
                  .string()
                  .meta({
                    description: 'Email Id associated with the event',
                    examples: ['jane.doe@example.com'],
                  })
                  .exactOptional(),
                ext_id: z
                  .string()
                  .meta({ description: 'ext_id associated with the event', examples: ['abc123'] })
                  .exactOptional(),
                landline_number_id: z
                  .string()
                  .meta({
                    description: 'landline_number associated with the event',
                    examples: ['+91xxxxxxxxxx'],
                  })
                  .exactOptional(),
                phone_id: z
                  .string()
                  .meta({
                    description: 'SMS associated with the event',
                    examples: ['+91xxxxxxxxxx'],
                  })
                  .exactOptional(),
                whatsapp_id: z
                  .string()
                  .meta({
                    description: 'whatsapp associated with the event',
                    examples: ['+91xxxxxxxxxx'],
                  })
                  .exactOptional(),
              })
              .refine((val) => Object.keys(val).length >= 1)
              .meta({
                description:
                  'Identifies the contact associated with the event. At least one identifier is required.',
              }),
            object: z
              .object({
                identifiers: z
                  .object({
                    ext_id: z
                      .string()
                      .meta({ description: 'External object ID', examples: ['sub-59374-linwn'] })
                      .exactOptional(),
                    id: z
                      .string()
                      .meta({ description: 'Internal object ID', examples: ['178140'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Identifiers for the object.' })
                  .exactOptional(),
                type: z
                  .string()
                  .meta({
                    description: 'Type of object (e.g., subscription, vehicle, etc.)',
                    examples: ['subscription'],
                  })
                  .exactOptional(),
              })
              .meta({
                description:
                  'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
              })
              .exactOptional(),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
