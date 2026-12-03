import { t } from 'elysia'
import {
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
} from './schemas'

export const _401ResponseSchema = t.Object({
  detail: t.Optional(t.String({ example: 'You did not provide correct credentials.' })),
  instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
  title: t.Optional(t.String({ example: 'Unauthorized' })),
  type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' })),
})

export const _403ResponseSchema = t.Object({
  detail: t.Optional(t.String({ example: 'User not authorized to query the requested data.' })),
  instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
  title: t.Optional(t.String({ example: 'Forbidden' })),
  type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#forbidden' })),
})

export const _404ResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example:
        'Report aaaaaaaa-bbbb-cccc-dddd-0123456789ab does not exist, or you do not have access.',
    }),
  ),
  instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
  title: t.Optional(t.String({ example: 'Invalid report ID' })),
  type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#not-found' })),
})

export const _409ResponseSchema = t.Object({
  detail: t.Optional(
    t.String({
      example:
        'The job is already in a terminated state such as `SUCCESS`, `TRUNCATED`, `FAILED` or `ABORTED`.',
    }),
  ),
  instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
  title: t.Optional(t.String({ example: 'Invalid Abort Operation' })),
  type: t.Optional(
    t.String({ example: 'https://developer.nexmo.com/api-errors/reports#invalid-abort-operation' }),
  ),
})

export const _422ResponseSchema = t.Object({
  detail: t.Optional(t.String({ example: 'Unprocessable entity.' })),
  instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
  title: t.Optional(t.String({ example: 'Unprocessable entity' })),
  type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#not-found' })),
})

export const _400JsonResponseSchema = t.Object({
  detail: t.Optional(t.String({ example: 'Malformed JSON payload.' })),
  instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
  title: t.Optional(t.String({ example: 'Malformed JSON' })),
  type: t.Optional(t.String({ example: 'https://developer.nexmo.com/api-errors#invalid-json' })),
})

export const _400ParamsResponseSchema = t.Object({
  detail: t.Optional(t.String({ example: 'Invalid request parameter.' })),
  instance: t.Optional(t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })),
  title: t.Optional(t.String({ example: 'Invalid request parameter' })),
  type: t.Optional(
    t.String({
      example: 'https://developer.nexmo.com/api-errors/reports#invalid-request-parameters',
    }),
  ),
})

export const CsvReportResponseResponseSchema = t.Void()

export const JsonRecordResponseResponseSchema = t.Union([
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
])

export const ListReportResponseResponseSchema = t.Object({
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
})

export const ReportResponsesResponseSchema = t.Union([
  SmsResponseGetReportSchema,
  VoiceCallResponseGetReportSchema,
  InAppVoiceResponseGetReportSchema,
  WebsocketCallResponseGetReportSchema,
  VerifyApiResponseGetReportSchema,
  NumberInsightResponseGetReportSchema,
  MessagesResponseGetReportSchema,
  ConversationsResponseGetReportSchema,
  AsrResponseGetReportSchema,
])

export const ReportResponsesCreateReportResponseSchema = t.Union([
  SmsResponseCreateReportSchema,
  VoiceCallResponseCreateReportSchema,
  InAppVoiceResponseCreateReportSchema,
  WebsocketCallResponseCreateReportSchema,
  VerifyApiResponseCreateReportSchema,
  NumberInsightResponseCreateReportSchema,
  MessagesResponseCreateReportSchema,
  ConversationsResponseCreateReportSchema,
  AsrResponseCreateReportSchema,
])
