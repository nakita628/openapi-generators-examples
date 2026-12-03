import { t, type UnwrapSchema } from 'elysia'

export const WhatsappModel = {
  sendWhatsappMessageBody: t.Union([
    t.Object({
      contactNumbers: t.Array(
        t.String({
          example: 919876543210,
          description: 'WhatsApp Number with country code. Example, 85264318721',
        }),
        { description: 'List of phone numbers of the contacts' },
      ),
      params: t.Optional(
        t.Object(
          {},
          {
            example: { FNAME: 'Joe', LNAME: 'Doe' },
            description:
              'Pass the set of attributes to customize the template. For example, {"FNAME":"Joe", "LNAME":"Doe"}.',
          },
        ),
      ),
      senderNumber: t.String({
        example: 919876543210,
        description: 'WhatsApp Number with country code. Example, 85264318721',
      }),
      templateId: t.Integer({
        maximum: 9007199254740991,
        example: 123,
        description: 'ID of the template to send',
      }),
    }),
    t.Object({
      contactNumbers: t.Array(
        t.String({
          example: 919876543210,
          description: 'WhatsApp Number with country code. Example, 85264318721',
        }),
        { description: 'List of phone numbers of the contacts' },
      ),
      senderNumber: t.String({
        example: 919876543210,
        description: 'WhatsApp Number with country code. Example, 85264318721',
      }),
      text: t.String({
        example: 'Hi! There i am a message',
        description:
          'Text to be sent as message body (will be overridden if templateId is passed in the same request)',
      }),
    }),
  ]),
  sendWhatsappMessageResponse201: t.Object({
    messageId: t.String({
      pattern:
        '^[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}$',
      example: '23befbae-1505-47a8-bd27-e30ef739f32c',
      description: 'messageId of sent message',
    }),
  }),
  sendWhatsappMessageResponse400: t.Object({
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
  getWhatsappEventReportQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 10000, default: 2500 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    days: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    contactNumber: t.Optional(t.String()),
    event: t.Optional(
      t.UnionEnum(['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce'], {
        default: undefined,
      }),
    ),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getWhatsappEventReportResponse200: t.Object({
    events: t.Optional(
      t.Array(
        t.Object({
          body: t.Optional(
            t.String({
              example: 'Hi! I am a reply',
              description:
                'Text of the reply (will be there only in case of `reply` event with text)',
            }),
          ),
          contactNumber: t.String({
            example: 919876543210,
            description: 'WhatsApp Number with country code. Example, 85264318721',
          }),
          date: t.String({
            example: '2017-03-12T12:30:00Z',
            description: 'UTC date-time on which the event has been generated',
          }),
          event: t.UnionEnum(
            ['sent', 'delivered', 'read', 'error', 'unsubscribe', 'reply', 'soft-bounce'],
            { example: 'delivered', description: 'Event which occurred', default: undefined },
          ),
          mediaUrl: t.Optional(
            t.String({
              format: 'url',
              example: 'https://example.com/media.png',
              description:
                'Url of the media reply (will be there only in case of `reply` event with media)',
            }),
          ),
          messageId: t.String({
            example: '23befbae-1505-47a8-bd27-e30ef739f32c',
            description: 'Message ID which generated the event',
          }),
          reason: t.Optional(
            t.String({
              example: '23befbae-1505-47a8-bd27-e30ef739f32c',
              description:
                'Reason for the event (will be there in case of `error` and `soft-bounce` events)',
            }),
          ),
          senderNumber: t.String({
            example: 919876543210,
            description: 'WhatsApp Number with country code. Example, 85264318721',
          }),
        }),
      ),
    ),
  }),
  getWhatsappEventReportResponse400: t.Object({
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

export type WhatsappModel = {
  [k in keyof typeof WhatsappModel]: UnwrapSchema<(typeof WhatsappModel)[k]>
}
