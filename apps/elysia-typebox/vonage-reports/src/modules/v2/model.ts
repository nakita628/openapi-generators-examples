import { t, type UnwrapSchema } from 'elysia'
import {
  ASRSchema,
  CONVERSATIONSSchema,
  INAPPVOICESchema,
  MESSAGESSchema,
  NUMBERINSIGHTSchema,
  SMSSchema,
  VERIFYAPISchema,
  VOICECALLSchema,
  WEBSOCKETCALLSchema,
  AsrResponseCreateReportSchema,
  AsrResponseGetReportSchema,
  ConversationsResponseCreateReportSchema,
  ConversationsResponseGetReportSchema,
  CsvAsrSchema,
  CsvConversationsSchema,
  CsvInAppVoiceSchema,
  CsvMessagesInboundSchema,
  CsvMessagesOutboundSchema,
  CsvNiSchema,
  CsvVerifySchema,
  CsvVoiceSchema,
  CsvWebsocketsSchema,
  DirectionSchema,
  InAppVoiceResponseCreateReportSchema,
  InAppVoiceResponseGetReportSchema,
  InstanceSchema,
  JsonSmsInboundWithBodySchema,
  JsonSmsOutboundWithBodySchema,
  MessagesResponseCreateReportSchema,
  MessagesResponseGetReportSchema,
  NumberInsightResponseCreateReportSchema,
  NumberInsightResponseGetReportSchema,
  ProductAsrSchema,
  ProductConversationsSchema,
  ProductInAppVoiceSchema,
  ProductMessagesSchema,
  ProductNiSchema,
  ProductSmsSchema,
  ProductVerifySchema,
  ProductVoiceSchema,
  ProductWebsocketSchema,
  ReportResponseTopLevelSchema,
  SmsResponseCreateReportSchema,
  SmsResponseGetReportSchema,
  VerifyApiResponseCreateReportSchema,
  VerifyApiResponseGetReportSchema,
  VoiceCallResponseCreateReportSchema,
  VoiceCallResponseGetReportSchema,
  WebsocketCallResponseCreateReportSchema,
  WebsocketCallResponseGetReportSchema,
} from '../../components/schemas'

export const V2Model = {
  listReportsQuery: t.Object({
    account_id: t.String({ minLength: 8, maxLength: 8 }),
    status: t.String(),
    date_from: t.Optional(t.Date()),
    date_to: t.Optional(t.Date()),
  }),
  listReportsResponse200: t.Object({
    items_count: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'The number of reports in the list.' }),
    ),
    reports: t.Optional(
      t.Array(
        t.Union([
          SmsResponseGetReportSchema,
          VoiceCallResponseGetReportSchema,
          InAppVoiceResponseGetReportSchema,
          WebsocketCallResponseGetReportSchema,
          VerifyApiResponseGetReportSchema,
          NumberInsightResponseGetReportSchema,
          MessagesResponseGetReportSchema,
          ConversationsResponseGetReportSchema,
          AsrResponseGetReportSchema,
        ]),
        { description: 'The list of reports.' },
      ),
    ),
    self_link: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://api.nexmo.com/v2/reports/',
        description: 'URI of this search.',
      }),
    ),
  }),
  listReportsResponse400: t.Object({
    detail: t.Optional(t.String({ example: 'Invalid request parameter.' })),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Invalid request parameter' })),
    type: t.Optional(
      t.String({
        example: 'https://developer.nexmo.com/api-errors/reports#invalid-request-parameters',
      }),
    ),
  }),
  listReportsResponse401: t.Object({
    detail: t.Optional(t.String({ example: 'You did not provide correct credentials.' })),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Unauthorized' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' })),
  }),
  createAsyncReportBody: t.Union([
    SMSSchema,
    VOICECALLSchema,
    INAPPVOICESchema,
    WEBSOCKETCALLSchema,
    VERIFYAPISchema,
    NUMBERINSIGHTSchema,
    MESSAGESSchema,
    CONVERSATIONSSchema,
    ASRSchema,
  ]),
  createAsyncReportResponse200: t.Union([
    SmsResponseCreateReportSchema,
    VoiceCallResponseCreateReportSchema,
    InAppVoiceResponseCreateReportSchema,
    WebsocketCallResponseCreateReportSchema,
    VerifyApiResponseCreateReportSchema,
    NumberInsightResponseCreateReportSchema,
    MessagesResponseCreateReportSchema,
    ConversationsResponseCreateReportSchema,
    AsrResponseCreateReportSchema,
  ]),
  createAsyncReportResponse400: t.Object({
    detail: t.Optional(t.String({ example: 'Malformed JSON payload.' })),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Malformed JSON' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#invalid-json' })),
  }),
  createAsyncReportResponse401: t.Object({
    detail: t.Optional(t.String({ example: 'You did not provide correct credentials.' })),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Unauthorized' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' })),
  }),
  createAsyncReportResponse403: t.Object({
    detail: t.Optional(t.String({ example: 'User not authorized to query the requested data.' })),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Forbidden' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#forbidden' })),
  }),
  createAsyncReportResponse422: t.Object({
    detail: t.Optional(t.String({ example: 'Unprocessable entity.' })),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Unprocessable entity' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#not-found' })),
  }),
  getRecordsQuery: t.Object({
    account_id: t.String({ minLength: 8, maxLength: 8 }),
    product: t.UnionEnum(
      [
        'SMS',
        'VOICE-CALL',
        'VOICE-FAILED',
        'IN-APP-VOICE',
        'WEBSOCKET-CALL',
        'VERIFY-API',
        'NUMBER-INSIGHT',
        'MESSAGES',
        'ASR',
        'CONVERSATIONS',
        'REPORTS-USAGE',
      ],
      { default: undefined },
    ),
    direction: t.Optional(t.UnionEnum(['inbound', 'outbound'], { default: undefined })),
    id: t.Optional(t.String()),
    date_start: t.Optional(t.Date()),
    date_end: t.Optional(t.Date()),
    include_message: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)], { default: false }),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    show_concatenated: t.Optional(
      t
        .Transform(
          t.Union([
            t.Union([t.Literal('true'), t.Literal('false')]),
            t.Union([t.Literal(true), t.Literal(false)], { default: false }),
          ]),
        )
        .Decode((v): true | false => (typeof v === 'string' ? JSON.parse(v) : v))
        .Encode((v) => v),
    ),
    status: t.Optional(
      t.UnionEnum(
        [
          'delivered',
          'expired',
          'failed',
          'rejected',
          'accepted',
          'buffered',
          'unknown',
          'deleted',
        ],
        { default: 'none' },
      ),
    ),
  }),
  getRecordsResponse200: t.Union([
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          direction: t.Optional(
            t.UnionEnum(['inbound', 'outbound'], {
              example: 'outbound',
              description:
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              default: undefined,
            }),
          ),
          include_message: t.Optional(
            t.Boolean({
              example: 'true',
              description: 'Include the text of messages in the report.',
            }),
          ),
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductSmsSchema),
          records: t.Optional(
            t.Array(JsonSmsOutboundWithBodySchema, { description: 'Records in JSON format' }),
          ),
          show_concatenated: t.Optional(
            t.Boolean({
              example: 'false',
              description:
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
            }),
          ),
        },
        { description: 'SMS (Outbound)' },
      ),
    ]),
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          direction: t.Optional(
            t.UnionEnum(['inbound', 'outbound'], {
              example: 'inbound',
              description:
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              default: undefined,
            }),
          ),
          include_message: t.Optional(
            t.Boolean({
              example: 'true',
              description: 'Include the text of messages in the report.',
            }),
          ),
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductSmsSchema),
          records: t.Optional(
            t.Array(JsonSmsInboundWithBodySchema, { description: 'Records in JSON format' }),
          ),
          show_concatenated: t.Optional(
            t.Boolean({
              example: 'false',
              description:
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
            }),
          ),
        },
        { description: 'SMS (Inbound)' },
      ),
    ]),
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          direction: t.Optional(DirectionSchema),
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductVoiceSchema),
          records: t.Optional(t.Array(CsvVoiceSchema, { description: 'Records in JSON format' })),
        },
        { description: 'Voice Call' },
      ),
    ]),
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductInAppVoiceSchema),
          records: t.Optional(
            t.Array(CsvInAppVoiceSchema, { description: 'Records in JSON format' }),
          ),
        },
        { description: 'In App Voice' },
      ),
    ]),
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductWebsocketSchema),
          records: t.Optional(
            t.Array(CsvWebsocketsSchema, { description: 'Records in JSON format' }),
          ),
        },
        { description: 'WebSocket Call' },
      ),
    ]),
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductVerifySchema),
          records: t.Optional(t.Array(CsvVerifySchema, { description: 'Records in JSON format' })),
        },
        { description: 'Verify' },
      ),
    ]),
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductNiSchema),
          records: t.Optional(t.Array(CsvNiSchema, { description: 'Records in JSON format' })),
        },
        { description: 'Number Insight' },
      ),
    ]),
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          direction: t.Optional(
            t.UnionEnum(['inbound', 'outbound'], {
              example: 'outbound',
              description:
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              default: undefined,
            }),
          ),
          include_message: t.Optional(
            t.Boolean({
              example: 'true',
              description: 'Include the text of messages in the report.',
            }),
          ),
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductMessagesSchema),
          records: t.Optional(
            t.Array(CsvMessagesOutboundSchema, { description: 'Records in JSON format' }),
          ),
          show_concatenated: t.Optional(
            t.Boolean({
              example: 'true',
              description:
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
            }),
          ),
        },
        { description: 'Messages (Outbound)' },
      ),
    ]),
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          direction: t.Optional(
            t.UnionEnum(['inbound', 'outbound'], {
              example: 'inbound',
              description:
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              default: undefined,
            }),
          ),
          include_message: t.Optional(
            t.Boolean({
              example: 'true',
              description: 'Include the text of messages in the report.',
            }),
          ),
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductMessagesSchema),
          records: t.Optional(
            t.Array(CsvMessagesInboundSchema, { description: 'Records in JSON format' }),
          ),
          show_concatenated: t.Optional(
            t.Boolean({
              example: 'true',
              description:
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
            }),
          ),
        },
        { description: 'Messages (Inbound)' },
      ),
    ]),
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductAsrSchema),
          records: t.Optional(t.Array(CsvAsrSchema, { description: 'Records in JSON format' })),
        },
        { description: 'ASR' },
      ),
    ]),
    t.Intersect([
      ReportResponseTopLevelSchema,
      t.Object(
        {
          items_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              example: 1,
              description: 'The number of returned records',
            }),
          ),
          product: t.Optional(ProductConversationsSchema),
          records: t.Optional(
            t.Array(CsvConversationsSchema, { description: 'Records in JSON format' }),
          ),
        },
        { description: 'Conversations' },
      ),
    ]),
  ]),
  getRecordsResponse403: t.Object({
    detail: t.Optional(t.String({ example: 'User not authorized to query the requested data' })),
    instance: t.Optional(InstanceSchema),
    title: t.Optional(t.String({ example: 'Forbidden' })),
  }),
  getRecordsResponse422: t.Union([
    t.Object(
      {
        instance: t.Optional(InstanceSchema),
        invalid_parameters: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ example: 'date_end' })),
              reason: t.Optional(t.String({ example: 'Missing required parameter' })),
            }),
          ),
        ),
        title: t.Optional(t.String({ example: 'Unprocessable entity' })),
      },
      { description: 'Missing parameter' },
    ),
    t.Object(
      {
        instance: t.Optional(InstanceSchema),
        invalid_parameters: t.Optional(
          t.Array(
            t.Object({
              name: t.Optional(t.String({ example: 'product' })),
              reason: t.Optional(
                t.String({
                  example:
                    'Could not resolve product name. Please use one of the following values [IN-APP-VOICE, MESSAGES, NUMBER-INSIGHT, SMS, VERIFY-API, VERIFY-SDK, VOICE-CALL, WEBSOCKET-CALL, ASR]',
                }),
              ),
            }),
          ),
        ),
        title: t.Optional(t.String({ example: 'Unprocessable entity' })),
      },
      { description: 'Invalid Product' },
    ),
    t.Object(
      {
        detail: t.Optional(
          t.String({
            example:
              'When using message_id, the following parameters are not supported: [date_start, date_end]',
          }),
        ),
        instance: t.Optional(InstanceSchema),
        title: t.Optional(t.String({ example: 'Invalid filter' })),
        type: t.Optional(
          t.String({ example: 'https://developer.nexmo.com/api-errors/reports#invalid-filter' }),
        ),
      },
      { description: 'Invalid filter' },
    ),
  ]),
  getReportParams: t.Object({
    report_id: t.String({ example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab' }),
  }),
  getReportResponse200: t.Union([
    SmsResponseGetReportSchema,
    VoiceCallResponseGetReportSchema,
    InAppVoiceResponseGetReportSchema,
    WebsocketCallResponseGetReportSchema,
    VerifyApiResponseGetReportSchema,
    NumberInsightResponseGetReportSchema,
    MessagesResponseGetReportSchema,
    ConversationsResponseGetReportSchema,
    AsrResponseGetReportSchema,
  ]),
  getReportResponse401: t.Object({
    detail: t.Optional(t.String({ example: 'You did not provide correct credentials.' })),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Unauthorized' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' })),
  }),
  getReportResponse404: t.Object({
    detail: t.Optional(
      t.String({
        example:
          'Report aaaaaaaa-bbbb-cccc-dddd-0123456789ab does not exist, or you do not have access.',
      }),
    ),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Invalid report ID' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#not-found' })),
  }),
  cancelReportParams: t.Object({
    report_id: t.String({ example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab' }),
  }),
  cancelReportResponse200: t.Union([
    SmsResponseGetReportSchema,
    VoiceCallResponseGetReportSchema,
    InAppVoiceResponseGetReportSchema,
    WebsocketCallResponseGetReportSchema,
    VerifyApiResponseGetReportSchema,
    NumberInsightResponseGetReportSchema,
    MessagesResponseGetReportSchema,
    ConversationsResponseGetReportSchema,
    AsrResponseGetReportSchema,
  ]),
  cancelReportResponse401: t.Object({
    detail: t.Optional(t.String({ example: 'You did not provide correct credentials.' })),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Unauthorized' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' })),
  }),
  cancelReportResponse404: t.Object({
    detail: t.Optional(
      t.String({
        example:
          'Report aaaaaaaa-bbbb-cccc-dddd-0123456789ab does not exist, or you do not have access.',
      }),
    ),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Invalid report ID' })),
    type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#not-found' })),
  }),
  cancelReportResponse409: t.Object({
    detail: t.Optional(
      t.String({
        example:
          'The job is already in a terminated state such as `SUCCESS`, `TRUNCATED`, `FAILED` or `ABORTED`.',
      }),
    ),
    instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
    title: t.Optional(t.String({ example: 'Invalid Abort Operation' })),
    type: t.Optional(
      t.String({
        example: 'https://developer.nexmo.com/api-errors/reports#invalid-abort-operation',
      }),
    ),
  }),
} as const

export type V2Model = { [k in keyof typeof V2Model]: UnwrapSchema<(typeof V2Model)[k]> }
