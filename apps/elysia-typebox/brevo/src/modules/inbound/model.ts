import { t, type UnwrapSchema } from 'elysia'

export const InboundModel = {
  getInboundEmailEventsQuery: t.Object({
    sender: t.Optional(t.String()),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 500, default: 100 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getInboundEmailEventsResponse200: t.Object({
    events: t.Optional(
      t.Array(
        t.Object({
          date: t.Date({ description: 'Date when email was received on SMTP relay' }),
          recipient: t.String({ format: 'email', description: 'Recipient’s email address' }),
          sender: t.String({ format: 'email', description: 'Sender’s email address' }),
          uuid: t.String({
            format: 'uuid',
            description: 'UUID that can be used to fetch additional data',
          }),
        }),
      ),
    ),
  }),
  getInboundEmailEventsResponse400: t.Object({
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
  getInboundEmailEventsByUuidParams: t.Object({ uuid: t.String() }),
  getInboundEmailEventsByUuidResponse200: t.Object({
    attachments: t.Optional(
      t.Array(
        t.Object({
          contentId: t.Optional(
            t.String({ description: 'value of the Content-ID header of the attachment.' }),
          ),
          contentLength: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'size of the attachment in bytes',
            }),
          ),
          contentType: t.Optional(
            t.String({ description: 'value of the Content-Type header of the attachment' }),
          ),
          name: t.Optional(
            t.String({
              description: 'filename specified in the Content-Disposition header of the attachment',
            }),
          ),
        }),
        {
          description:
            'List of attachments of the email. This will be present only after the processing is done.',
        },
      ),
    ),
    deliveredAt: t.Optional(
      t.Union([
        t.Date({
          description: 'Date when email was delivered successfully to the client’s webhook',
        }),
        t.Null(),
      ]),
    ),
    logs: t.Optional(
      t.Array(
        t.Object({
          date: t.Optional(t.Date({ description: 'Date of the event' })),
          type: t.Optional(
            t.UnionEnum(['received', 'processed', 'webhookFailed', 'webhookDelivered'], {
              description: 'Type of the event',
              default: undefined,
            }),
          ),
        }),
        {
          description:
            'List of events/logs that describe the lifecycle of the email on the Brevo platform',
        },
      ),
    ),
    messageId: t.Optional(
      t.String({
        description:
          'Value of the Message-ID header. This will be present only after the processing is done.',
      }),
    ),
    receivedAt: t.Optional(
      t.Date({
        example: '2019-05-25T11:53:26Z',
        description: 'Date when email was received on SMTP relay',
      }),
    ),
    recipient: t.Optional(t.String({ format: 'email', description: 'Recipient’s email address' })),
    sender: t.Optional(t.String({ format: 'email', description: 'Sender’s email address' })),
    subject: t.Optional(
      t.String({
        description:
          'Value of the Subject header. This will be present only after the processing is done.',
      }),
    ),
  }),
  getInboundEmailEventsByUuidResponse400: t.Object({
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
  getInboundEmailAttachmentParams: t.Object({ downloadToken: t.String() }),
  getInboundEmailAttachmentResponse400: t.Object({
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

export type InboundModel = {
  [k in keyof typeof InboundModel]: UnwrapSchema<(typeof InboundModel)[k]>
}
