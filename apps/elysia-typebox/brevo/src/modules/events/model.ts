import { t, type UnwrapSchema } from 'elysia'

export const EventsModel = {
  getEventsQuery: t.Object({
    contact_id: t.Optional(t.Array(t.Integer({ format: 'int64', maximum: 9007199254740991 }))),
    event_name: t.Optional(t.Array(t.String())),
    object_type: t.Optional(t.Array(t.String())),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ minimum: 1, maximum: 10000, default: 100 })),
    offset: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991, default: 0 })),
  }),
  getEventsResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getEventsResponse401: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  getEventsResponse500: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createEventBody: t.Object({
    contact_properties: t.Optional(
      t.Record(t.String(), t.Union([t.String(), t.Number(), t.Boolean()]), {
        example: { AGE: 32, GENDER: 'FEMALE' },
        description:
          'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
      }),
    ),
    event_date: t.Optional(
      t.Date({
        example: '2024-02-06T20:59:23.383Z',
        description:
          'ISO 8601 timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
      }),
    ),
    event_name: t.String({
      maxLength: 255,
      example: 'video_played',
      description:
        'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters; only alphanumeric characters, hyphens (-), and underscores (_) are allowed.',
    }),
    event_properties: t.Optional(
      t.Record(
        t.String(),
        t.Union([t.String(), t.Number(), t.Boolean(), t.Object({}), t.Array(t.Unknown())]),
        {
          example: {
            autoplayed: false,
            duration: 142,
            upload_date: '2023-11-24T12:09:10+01:00',
            video_description: 'Create your free account today!',
            video_title: 'Brevo — The most approachable CRM suite',
          },
          description:
            'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field types are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50KB.',
        },
      ),
    ),
    identifiers: t.Object(
      {
        contact_id: t.Optional(
          t.Integer({
            format: 'int64',
            maximum: 9007199254740991,
            example: 211,
            description:
              'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
          }),
        ),
        email_id: t.Optional(
          t.String({
            example: 'jane.doe@example.com',
            description: 'Email Id associated with the event',
          }),
        ),
        ext_id: t.Optional(
          t.String({ example: 'abc123', description: 'ext_id associated with the event' }),
        ),
        landline_number_id: t.Optional(
          t.String({
            example: '+91xxxxxxxxxx',
            description: 'landline_number associated with the event',
          }),
        ),
        phone_id: t.Optional(
          t.String({ example: '+91xxxxxxxxxx', description: 'SMS associated with the event' }),
        ),
        whatsapp_id: t.Optional(
          t.String({ example: '+91xxxxxxxxxx', description: 'whatsapp associated with the event' }),
        ),
      },
      {
        minProperties: 1,
        description:
          'Identifies the contact associated with the event. At least one identifier is required.',
      },
    ),
    object: t.Optional(
      t.Object(
        {
          identifiers: t.Optional(
            t.Object(
              {
                ext_id: t.Optional(
                  t.String({ example: 'sub-59374-linwn', description: 'External object ID' }),
                ),
                id: t.Optional(t.String({ example: '178140', description: 'Internal object ID' })),
              },
              { description: 'Identifiers for the object.' },
            ),
          ),
          type: t.Optional(
            t.String({
              example: 'subscription',
              description: 'Type of object (e.g., subscription, vehicle, etc.)',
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
  createEventResponse400: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createEventResponse401: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
  createBatchEventsBody: t.Object({
    events: t.Array(
      t.Object({
        contact_properties: t.Optional(
          t.Record(t.String(), t.Union([t.String(), t.Integer({ maximum: 9007199254740991 })]), {
            example: { AGE: 32, GENDER: 'FEMALE' },
            description:
              'Properties defining the state of the contact associated to this event. Useful to update contact attributes defined in your contacts database while passing the event. For example: **"FIRSTNAME": "Jane" , "AGE": 37**',
          }),
        ),
        event_date: t.Optional(
          t.String({
            example: '2024-02-06T20:59:23.383Z',
            description:
              'Timestamp of when the event occurred (e.g. "2024-01-24T17:39:57+01:00"). If no value is passed, the timestamp of the event creation is used.',
          }),
        ),
        event_name: t.String({
          example: 'order_created',
          description:
            'The name of the event that occurred. This is how you will find your event in Brevo. Limited to 255 characters, alphanumerical characters and - _ only.',
        }),
        event_properties: t.Optional(
          t.Record(
            t.String(),
            t.Union([
              t.String(),
              t.Integer({ maximum: 9007199254740991 }),
              t.Object({}),
              t.Array(t.Unknown()),
            ]),
            {
              example: {
                autoplayed: false,
                duration: 142,
                upload_date: '2023-11-24T12:09:10+01:00',
                video_description: 'Create your free account today!',
                video_title: 'Brevo — The most approachable CRM suite',
              },
              description:
                'Properties of the event. Top level properties and nested properties can be used to better segment contacts and personalise workflow conditions. The following field type are supported: string, number, boolean (true/false), date (Timestamp e.g. "2024-01-24T17:39:57+01:00"). Keys are limited to 255 characters, alphanumerical characters and - _ only. Size is limited to 50Kb.',
            },
          ),
        ),
        identifiers: t.Object(
          {
            contact_id: t.Optional(
              t.Integer({
                format: 'int64',
                maximum: 9007199254740991,
                example: 211,
                description:
                  'Internal unique contact ID. When present, this takes priority over all other identifiers for event attribution and contact resolution.',
              }),
            ),
            email_id: t.Optional(
              t.String({
                example: 'jane.doe@example.com',
                description: 'Email Id associated with the event',
              }),
            ),
            ext_id: t.Optional(
              t.String({ example: 'abc123', description: 'ext_id associated with the event' }),
            ),
            landline_number_id: t.Optional(
              t.String({
                example: '+91xxxxxxxxxx',
                description: 'landline_number associated with the event',
              }),
            ),
            phone_id: t.Optional(
              t.String({ example: '+91xxxxxxxxxx', description: 'SMS associated with the event' }),
            ),
            whatsapp_id: t.Optional(
              t.String({
                example: '+91xxxxxxxxxx',
                description: 'whatsapp associated with the event',
              }),
            ),
          },
          {
            minProperties: 1,
            description:
              'Identifies the contact associated with the event. At least one identifier is required.',
          },
        ),
        object: t.Optional(
          t.Object(
            {
              identifiers: t.Optional(
                t.Object(
                  {
                    ext_id: t.Optional(
                      t.String({ example: 'sub-59374-linwn', description: 'External object ID' }),
                    ),
                    id: t.Optional(
                      t.String({ example: '178140', description: 'Internal object ID' }),
                    ),
                  },
                  { description: 'Identifiers for the object.' },
                ),
              ),
              type: t.Optional(
                t.String({
                  example: 'subscription',
                  description: 'Type of object (e.g., subscription, vehicle, etc.)',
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
  createBatchEventsResponse401: t.Object({
    code: t.UnionEnum(
      [
        'invalid_parameter',
        'missing_parameter',
        'out_of_range',
        'campaign_processing',
        'campaign_sent',
        'document_not_found',
        'not_enough_credits',
        'permission_denied',
        'duplicate_parameter',
        'duplicate_request',
        'method_not_allowed',
        'unauthorized',
        'account_under_validation',
        'not_acceptable',
        'bad_request',
        'unprocessable_entity',
        'Domain does not exist',
        'Contact email not found',
        'Attribute not found',
        'Category id not found',
        'Invalid parameters passed',
        'Record(s) for identifier not found',
        'Returned when query params are invalid',
        'Returned when invalid data posted',
        'Feed not found',
        'Campaign ID not found',
        'api-key not found',
        'DMARC policy requires domain authentication',
        'DNS records not properly configured',
        'Invalid OTP code provided',
        'OTP code has expired',
        'Domain already exists in your account',
        'The sum of all IP weights must equal 100',
        'Authentication failed',
        'Insufficient credits',
        'Request already processed',
      ],
      {
        example: 'method_not_allowed',
        description: 'Error code displayed in case of a failure',
        default: undefined,
      },
    ),
    message: t.String({
      example: 'POST Method is not allowed on this path',
      description: 'Readable message associated to the failure',
    }),
  }),
} as const

export type EventsModel = { [k in keyof typeof EventsModel]: UnwrapSchema<(typeof EventsModel)[k]> }
