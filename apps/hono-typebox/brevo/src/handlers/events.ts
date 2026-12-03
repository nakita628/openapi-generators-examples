import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const eventsHandler = new Hono()
  .get(
    '/events',
    tbValidator(
      'query',
      Type.Object({
        contact_id: Type.Optional(
          Type.Array(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        ),
        event_name: Type.Optional(Type.Array(Type.String())),
        object_type: Type.Optional(Type.Array(Type.String())),
        startDate: Type.Optional(Type.String()),
        endDate: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 10000,
              () => 'must be <= 10000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        offset: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 0,
              () => 'must be >= 0',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events',
    tbValidator(
      'json',
      Type.Object({
        contact_properties: Type.Optional(
          Type.Record(Type.String(), Type.Union([Type.String(), Type.Number(), Type.Boolean()]), {
            description:
              'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
            examples: [{ AGE: 32, GENDER: 'FEMALE' }],
          }),
        ),
        event_date: Type.Optional(
          Type.String({
            format: 'date-time',
            description:
              'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
            examples: ['2024-02-06T20:59:23.383Z'],
          }),
        ),
        event_name: Type.String({
          maxLength: 255,
          description:
            'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
          examples: ['video_played'],
        }),
        event_properties: Type.Optional(
          Type.Record(
            Type.String(),
            Type.Union([
              Type.String(),
              Type.Number(),
              Type.Boolean(),
              Type.Object({}),
              Type.Array(Type.Any()),
            ]),
            {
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
            },
          ),
        ),
        identifiers: Type.Object(
          {
            contact_id: Type.Optional(
              Type.Integer({
                description:
                  'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                examples: [211],
              }),
            ),
            email_id: Type.Optional(
              Type.String({
                description: 'Email Id associated with the event',
                examples: ['jane.doe@example.com'],
              }),
            ),
            ext_id: Type.Optional(
              Type.String({
                description: 'ext_id associated with the event',
                examples: ['abc123'],
              }),
            ),
            landline_number_id: Type.Optional(
              Type.String({
                description: 'landline_number associated with the event',
                examples: ['+91xxxxxxxxxx'],
              }),
            ),
            phone_id: Type.Optional(
              Type.String({
                description: 'SMS associated with the event',
                examples: ['+91xxxxxxxxxx'],
              }),
            ),
            whatsapp_id: Type.Optional(
              Type.String({
                description: 'whatsapp associated with the event',
                examples: ['+91xxxxxxxxxx'],
              }),
            ),
          },
          {
            minProperties: 1,
            description:
              'Identifies the contact associated with the event. At least one identifier is required.',
          },
        ),
        object: Type.Optional(
          Type.Object(
            {
              identifiers: Type.Optional(
                Type.Object(
                  {
                    ext_id: Type.Optional(
                      Type.String({
                        description: 'External object ID',
                        examples: ['sub-59374-linwn'],
                      }),
                    ),
                    id: Type.Optional(
                      Type.String({ description: 'Internal object ID', examples: ['178140'] }),
                    ),
                  },
                  { description: 'Identifiers for the object.' },
                ),
              ),
              type: Type.Optional(
                Type.String({
                  description: 'Type of object (e.g., subscription, vehicle, etc.)',
                  examples: ['subscription'],
                }),
              ),
            },
            {
              description:
                'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
            },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/events/batch',
    tbValidator(
      'json',
      Type.Object({
        events: Type.Array(
          Type.Object({
            contact_properties: Type.Optional(
              Type.Record(Type.String(), Type.Union([Type.String(), Type.Integer()]), {
                description:
                  'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
                examples: [{ AGE: 32, GENDER: 'FEMALE' }],
              }),
            ),
            event_date: Type.Optional(
              Type.String({
                description:
                  'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
                examples: ['2024-02-06T20:59:23.383Z'],
              }),
            ),
            event_name: Type.String({
              description:
                'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
              examples: ['order_created'],
            }),
            event_properties: Type.Optional(
              Type.Record(
                Type.String(),
                Type.Union([
                  Type.String(),
                  Type.Integer(),
                  Type.Object({}),
                  Type.Array(Type.Any()),
                ]),
                {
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
                },
              ),
            ),
            identifiers: Type.Object(
              {
                contact_id: Type.Optional(
                  Type.Integer({
                    description:
                      'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
                    examples: [211],
                  }),
                ),
                email_id: Type.Optional(
                  Type.String({
                    description: 'Email Id associated with the event',
                    examples: ['jane.doe@example.com'],
                  }),
                ),
                ext_id: Type.Optional(
                  Type.String({
                    description: 'ext_id associated with the event',
                    examples: ['abc123'],
                  }),
                ),
                landline_number_id: Type.Optional(
                  Type.String({
                    description: 'landline_number associated with the event',
                    examples: ['+91xxxxxxxxxx'],
                  }),
                ),
                phone_id: Type.Optional(
                  Type.String({
                    description: 'SMS associated with the event',
                    examples: ['+91xxxxxxxxxx'],
                  }),
                ),
                whatsapp_id: Type.Optional(
                  Type.String({
                    description: 'whatsapp associated with the event',
                    examples: ['+91xxxxxxxxxx'],
                  }),
                ),
              },
              {
                minProperties: 1,
                description:
                  'Identifies the contact associated with the event. At least one identifier is required.',
              },
            ),
            object: Type.Optional(
              Type.Object(
                {
                  identifiers: Type.Optional(
                    Type.Object(
                      {
                        ext_id: Type.Optional(
                          Type.String({
                            description: 'External object ID',
                            examples: ['sub-59374-linwn'],
                          }),
                        ),
                        id: Type.Optional(
                          Type.String({ description: 'Internal object ID', examples: ['178140'] }),
                        ),
                      },
                      { description: 'Identifiers for the object.' },
                    ),
                  ),
                  type: Type.Optional(
                    Type.String({
                      description: 'Type of object (e.g., subscription, vehicle, etc.)',
                      examples: ['subscription'],
                    }),
                  ),
                },
                {
                  description:
                    'Identifiers of the object record associated with this event. Ignored if the object type or identifier for this record does not exist on the account.',
                },
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
