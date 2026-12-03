import { t, type UnwrapSchema } from 'elysia'

export const TransactionalsmsModel = {
  sendAsyncTransactionalSmsResponse201: t.Object({
    messageId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1511882900176220 }),
  }),
  sendAsyncTransactionalSmsResponse400: t.Object({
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
  sendTransacSmsResponse201: t.Object({
    messageId: t.Integer({ format: 'int64', maximum: 9007199254740991, example: 1511882900176220 }),
    reference: t.String({ example: 'ab1cde2fgh3i4jklmno' }),
    remainingCredits: t.Optional(
      t.Number({
        format: 'float',
        example: 82.85,
        description: 'Remaining SMS credits of the user',
      }),
    ),
    smsCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: "Count of SMS's to send multiple text messages",
      }),
    ),
    usedCredits: t.Optional(
      t.Number({ format: 'float', example: 0.7, description: 'SMS credits used per text message' }),
    ),
  }),
  sendTransacSmsResponse400: t.Object({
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
  getTransacAggregatedSmsReportQuery: t.Object({
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    days: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    tag: t.Optional(t.String()),
  }),
  getTransacAggregatedSmsReportResponse200: t.Object({
    accepted: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 252,
        description: 'Number of accepted SMS for the timeframe',
      }),
    ),
    blocked: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 2,
        description: 'Number of blocked contact for the timeframe',
      }),
    ),
    delivered: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 249,
        description: 'Number of delivered SMS for the timeframe',
      }),
    ),
    hardBounces: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Number of hardbounces for the timeframe',
      }),
    ),
    range: t.Optional(
      t.String({ example: '2016-09-08|2017-04-06', description: 'Time frame of the report' }),
    ),
    rejected: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 8,
        description: 'Number of rejected SMS for the timeframe',
      }),
    ),
    replied: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 12,
        description: 'Number of answered SMS for the timeframe',
      }),
    ),
    requests: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 263,
        description: 'Number of requests for the timeframe',
      }),
    ),
    skipped: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Number of skipped SMS for the timeframe',
      }),
    ),
    softBounces: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 4,
        description: 'Number of softbounces for the timeframe',
      }),
    ),
    unsubscribed: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 6,
        description: 'Number of unsubscription for the timeframe',
      }),
    ),
  }),
  getTransacAggregatedSmsReportResponse400: t.Object({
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
  getSmsEventsQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 100, default: 50 })),
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    days: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    phoneNumber: t.Optional(t.String()),
    event: t.Optional(
      t.UnionEnum(
        [
          'bounces',
          'hardBounces',
          'softBounces',
          'delivered',
          'sent',
          'accepted',
          'unsubscription',
          'replies',
          'blocked',
          'rejected',
          'skipped',
        ],
        { default: undefined },
      ),
    ),
    tags: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getSmsEventsResponse200: t.Object({
    events: t.Optional(
      t.Array(
        t.Object({
          date: t.Optional(
            t.String({
              example: '2017-03-12T12:30:00Z',
              description: 'UTC date-time on which the event has been generated',
            }),
          ),
          event: t.Optional(
            t.UnionEnum(
              [
                'bounces',
                'hardBounces',
                'softBounces',
                'delivered',
                'sent',
                'accepted',
                'unsubscription',
                'replies',
                'blocked',
                'rejected',
                'skipped',
              ],
              { example: 'accepted', description: 'Event which occurred', default: undefined },
            ),
          ),
          messageId: t.Optional(
            t.String({
              example: '1472640582425378',
              description: 'Message ID which generated the event',
            }),
          ),
          phoneNumber: t.Optional(
            t.String({
              example: 189001094,
              description: 'Phone number which has generated the event',
            }),
          ),
          reason: t.Optional(
            t.String({
              example:
                'Message is undeliverable due to an incorrect / invalid / blacklisted / permanently barred MSISDN for this operator',
              description:
                'Reason of bounce (only available if the event is hardbounce or softbounce)',
            }),
          ),
          reply: t.Optional(t.String()),
          tag: t.Optional(
            t.String({
              example: 'CabWaiting',
              description: 'Tag of the SMS which generated the event',
            }),
          ),
        }),
      ),
    ),
  }),
  getSmsEventsResponse400: t.Object({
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
  getTransacSmsReportQuery: t.Object({
    startDate: t.Optional(t.String()),
    endDate: t.Optional(t.String()),
    days: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
    tag: t.Optional(t.String()),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getTransacSmsReportResponse200: t.Object({
    reports: t.Optional(
      t.Array(
        t.Object({
          accepted: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 85,
              description: 'Number of accepted SMS for the date',
            }),
          ),
          blocked: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 0,
              description: 'Number of blocked contact for the date',
            }),
          ),
          date: t.Optional(
            t.Date({
              example: '2017-03-17',
              description: 'Date for which statistics are retrieved',
            }),
          ),
          delivered: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 85,
              description: 'Number of delivered SMS for the date',
            }),
          ),
          hardBounces: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'Number of hardbounces for the date',
            }),
          ),
          rejected: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'Number of rejected SMS for the date',
            }),
          ),
          replied: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 2,
              description: 'Number of answered SMS for the date',
            }),
          ),
          requests: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 87,
              description: 'Number of requests for the date',
            }),
          ),
          skipped: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'Number of skipped SMS for the date',
            }),
          ),
          softBounces: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'Number of softbounces for the date',
            }),
          ),
          unsubscribed: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 1,
              description: 'Number of unsubscription for the date',
            }),
          ),
        }),
      ),
    ),
  }),
  getTransacSmsReportResponse400: t.Object({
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
  getSMSTemplatesQuery: t.Object({
    limit: t.Optional(t.Integer({ format: 'int64', minimum: 0, maximum: 100, default: 50 })),
    offset: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991, default: 0 })),
    sort: t.Optional(t.UnionEnum(['asc', 'desc'], { default: 'desc' })),
  }),
  getSMSTemplatesResponse200: t.Object({
    count: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: 1,
        description: 'Count of transactional sms templates',
      }),
    ),
    templates: t.Optional(
      t.Array(
        t.Object({
          id: t.Optional(
            t.Integer({
              format: 'int64',
              maximum: 9007199254740991,
              example: 4,
              description: 'ID of the template',
            }),
          ),
          name: t.Optional(
            t.String({ example: 'Order Confirmation - EN', description: 'Name of the template' }),
          ),
          short_url_enabled: t.Optional(
            t.Boolean({ example: false, description: 'URL shortening is enabled' }),
          ),
          message: t.Optional(
            t.String({
              example: 'Thanks for your order !',
              description: 'message content for the sms',
            }),
          ),
          compliance: t.Optional(
            t.Object(
              {
                compliance_toggle: t.Optional(
                  t.Boolean({ example: true, description: 'US compliance is enabled.' }),
                ),
                organisation_prefix: t.Optional(
                  t.String({
                    example: 'BREVO',
                    description:
                      'A recognizable prefix will ensure your audience knows who you are. Recommended by the U.S. carriers.',
                  }),
                ),
                stop_keyword: t.Optional(
                  t.String({
                    example: 'STOP',
                    description:
                      'Instructions to unsubscribe from future communications. Must include STOP keyword.',
                  }),
                ),
              },
              { description: 'Manage US compliance' },
            ),
          ),
          encryption: t.Optional(t.Boolean({ description: 'Enable Unicode encryption.' })),
          unicode_sms: t.Optional(
            t.Boolean({ example: true, description: 'Support unicode characters in the sms.' }),
          ),
          media_file: t.Optional(
            t.String({ example: 'brv-logo.png', description: 'file name of the media.' }),
          ),
          media_file_size: t.Optional(
            t.String({ example: 39752, description: 'file size in bytes.' }),
          ),
          media_url: t.Optional(
            t.String({
              example:
                'https://img-st2.mailinblue.com/1232/images/content_library/original/69282fe28f55fd22de6e0cf9.png',
              description: 'URL of the image.',
            }),
          ),
          createdAt: t.Optional(
            t.String({
              example: '2025-05-01T12:30:00Z',
              description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            }),
          ),
          updatedAt: t.Optional(
            t.String({
              example: '2025-05-01T12:30:00Z',
              description: 'Creation UTC date-time of the template (YYYY-MM-DDTHH:mm:ss.SSSZ)',
            }),
          ),
        }),
      ),
    ),
  }),
  getSMSTemplatesResponse400: t.Object({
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

export type TransactionalsmsModel = {
  [k in keyof typeof TransactionalsmsModel]: UnwrapSchema<(typeof TransactionalsmsModel)[k]>
}
