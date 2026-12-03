import { Type, type Static } from 'typebox'

export const AccountIdSchema = Type.String({
  description:
    'The account ID (API key) you wish to search for. This can differ from the API key in the authorization header because some accounts can request reports for other accounts, e.g. a primary account owner wants to create a report for one of its subaccounts.',
  examples: ['abcdef01'],
})

export type AccountId = Static<typeof AccountIdSchema>

export const CallbackUrlSchema = Type.String({
  format: 'uri',
  description:
    'URL to send a callback upon completion of the report. This POST callback contains the same information as the response to [Get status of report](/api/reports#get-report).',
  examples: ['https://requestb.in/12345'],
})

export type CallbackUrl = Static<typeof CallbackUrlSchema>

export const DateEndSchema = Type.String({
  format: 'date',
  description:
    'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when report should end.  It is exclusive, i.e. the provided value is strictly greater than the value in the field `date_received` in the CDR. <br>If unspecified, defaults to the current time.\n',
  examples: ['2018-01-01T00:00:00+00:00'],
})

export type DateEnd = Static<typeof DateEndSchema>

export const DateStartSchema = Type.String({
  format: 'date',
  description:
    'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when reports  should begin. It filters on the time the API call was received by Vonage and corresponds to the field `date_received` (`date_start` for Voice) in the report file. It is inclusive, i.e. the provided value is less than or equal to the value in the field `date_received` (`date_start` for Voice) in the CDR.<br>If unspecified, defaults  to seven days ago.\n',
  examples: ['2017-12-01T00:00:00+00:00'],
})

export type DateStart = Static<typeof DateStartSchema>

export const IncludeSubaccountsSchema = Type.Optional(
  Type.Union([Type.Literal(true), Type.Literal(false)], {
    description: 'Whether to include subaccounts or not.',
    examples: ['false'],
    default: false,
  }),
)

export type IncludeSubaccounts = Static<typeof IncludeSubaccountsSchema>

export const ProductSchema = Type.Union(
  [
    Type.Literal('SMS'),
    Type.Literal('VOICE-CALL'),
    Type.Literal('IN-APP-VOICE'),
    Type.Literal('WEBSOCKET-CALL'),
    Type.Literal('VERIFY-API'),
    Type.Literal('NUMBER-INSIGHT'),
    Type.Literal('MESSAGES'),
    Type.Literal('CONVERSATIONS'),
    Type.Literal('ASR'),
  ],
  { description: 'Which product you wish to generate a report for.', examples: ['SMS'] },
)

export type Product = Static<typeof ProductSchema>

export const ReportRequestSchema = Type.Object({
  account_id: AccountIdSchema,
  callback_url: Type.Optional(CallbackUrlSchema),
  date_end: Type.Optional(DateEndSchema),
  date_start: Type.Optional(DateStartSchema),
  include_subaccounts: Type.Optional(IncludeSubaccountsSchema),
  product: ProductSchema,
})

export type ReportRequest = Static<typeof ReportRequestSchema>

export const DirectionSchema = Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
  description:
    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
  examples: ['outbound'],
})

export type Direction = Static<typeof DirectionSchema>

export const FromSchema = Type.String({
  description: 'Request from this number.',
  examples: ['441234567890'],
})

export type From = Static<typeof FromSchema>

export const ProductAsrSchema = Type.Union(
  [
    Type.Literal('SMS'),
    Type.Literal('VOICE-CALL'),
    Type.Literal('IN-APP-VOICE'),
    Type.Literal('WEBSOCKET-CALL'),
    Type.Literal('VERIFY-API'),
    Type.Literal('NUMBER-INSIGHT'),
    Type.Literal('MESSAGES'),
    Type.Literal('CONVERSATIONS'),
    Type.Literal('ASR'),
  ],
  { description: 'Which product you wish to generate a report for.', examples: ['ASR'] },
)

export type ProductAsr = Static<typeof ProductAsrSchema>

export const AsrStatusSchema = Type.Union([Type.Literal('ok'), Type.Literal('error')], {
  description: 'Search only for ASR with corresponding status.',
  examples: ['ok'],
})

export type AsrStatus = Static<typeof AsrStatusSchema>

export const ToSchema = Type.String({
  description: 'Request to this number.',
  examples: ['441234567890'],
})

export type To = Static<typeof ToSchema>

export const AsrFieldsSchema = Type.Object(
  {
    direction: Type.Optional(DirectionSchema),
    from: Type.Optional(FromSchema),
    product: Type.Optional(ProductAsrSchema),
    status: Type.Optional(AsrStatusSchema),
    to: Type.Optional(ToSchema),
  },
  { description: 'ASR' },
)

export type AsrFields = Static<typeof AsrFieldsSchema>

export const ASRSchema = Type.Intersect([ReportRequestSchema, AsrFieldsSchema], {
  description: 'ASR',
})

export type ASR = Static<typeof ASRSchema>

export const ConversationIdSchema = Type.String({
  description:
    'Search only for events sent to this particular Conversation. This should include the "CON-" prefix.',
  examples: ['CON-abc123'],
})

export type ConversationId = Static<typeof ConversationIdSchema>

export const ProductConversationsSchema = Type.Union(
  [
    Type.Literal('SMS'),
    Type.Literal('VOICE-CALL'),
    Type.Literal('IN-APP-VOICE'),
    Type.Literal('WEBSOCKET-CALL'),
    Type.Literal('VERIFY-API'),
    Type.Literal('NUMBER-INSIGHT'),
    Type.Literal('MESSAGES'),
    Type.Literal('CONVERSATIONS'),
    Type.Literal('ASR'),
  ],
  { description: 'Which product you wish to generate a report for.', examples: ['CONVERSATIONS'] },
)

export type ProductConversations = Static<typeof ProductConversationsSchema>

export const StatusSchema = Type.String({
  description: 'Search only for conversation events with the specified event status.',
  examples: ['0'],
})

export type Status = Static<typeof StatusSchema>

export const ConversationsFieldsSchema = Type.Object(
  {
    conversation_id: Type.Optional(ConversationIdSchema),
    product: Type.Optional(ProductConversationsSchema),
    status: Type.Optional(StatusSchema),
  },
  { description: 'Conversations' },
)

export type ConversationsFields = Static<typeof ConversationsFieldsSchema>

export const CONVERSATIONSSchema = Type.Intersect(
  [ReportRequestSchema, ConversationsFieldsSchema],
  { description: 'Conversations' },
)

export type CONVERSATIONS = Static<typeof CONVERSATIONSSchema>

export const CallConversationIdSchema = Type.String({
  description:
    'Search only for In App Voive calls attached to this particular Conversation. This should include the "CON-" prefix.',
  examples: ['CON-abc123'],
})

export type CallConversationId = Static<typeof CallConversationIdSchema>

export const ProductInAppVoiceSchema = Type.Union(
  [
    Type.Literal('SMS'),
    Type.Literal('VOICE-CALL'),
    Type.Literal('IN-APP-VOICE'),
    Type.Literal('WEBSOCKET-CALL'),
    Type.Literal('VERIFY-API'),
    Type.Literal('NUMBER-INSIGHT'),
    Type.Literal('MESSAGES'),
    Type.Literal('CONVERSATIONS'),
    Type.Literal('ASR'),
  ],
  { description: 'Which product you wish to generate a report for.', examples: ['IN-APP-VOICE'] },
)

export type ProductInAppVoice = Static<typeof ProductInAppVoiceSchema>

export const InAppVoiceFieldsSchema = Type.Object(
  {
    conversation_id: Type.Optional(CallConversationIdSchema),
    product: Type.Optional(ProductInAppVoiceSchema),
  },
  { description: 'In App Voice' },
)

export type InAppVoiceFields = Static<typeof InAppVoiceFieldsSchema>

export const INAPPVOICESchema = Type.Intersect([ReportRequestSchema, InAppVoiceFieldsSchema], {
  description: 'In App Voice',
})

export type INAPPVOICE = Static<typeof INAPPVOICESchema>

export const IdSchema = Type.String({
  description: 'Search only messages with the specified uuid.',
  examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type Id = Static<typeof IdSchema>

export const IncludeMessageSchema = Type.Optional(
  Type.Boolean({
    description: 'Include the text of messages in the report.',
    examples: ['true'],
    default: false,
  }),
)

export type IncludeMessage = Static<typeof IncludeMessageSchema>

export const ProductMessagesSchema = Type.Union(
  [
    Type.Literal('SMS'),
    Type.Literal('VOICE-CALL'),
    Type.Literal('IN-APP-VOICE'),
    Type.Literal('VERIFY-API'),
    Type.Literal('NUMBER-INSIGHT'),
    Type.Literal('MESSAGES'),
    Type.Literal('CONVERSATIONS'),
    Type.Literal('ASR'),
  ],
  { description: 'Which product you wish to generate a report for.', examples: ['MESSAGES'] },
)

export type ProductMessages = Static<typeof ProductMessagesSchema>

export const MessagesFieldsSchema = Type.Object(
  {
    direction: DirectionSchema,
    from: Type.Optional(FromSchema),
    id: Type.Optional(IdSchema),
    include_message: Type.Optional(IncludeMessageSchema),
    product: ProductMessagesSchema,
    to: Type.Optional(ToSchema),
    account_id: Type.Unknown(),
  },
  { description: 'Messages' },
)

export type MessagesFields = Static<typeof MessagesFieldsSchema>

export const MESSAGESSchema = Type.Intersect([ReportRequestSchema, MessagesFieldsSchema], {
  description: 'Messages',
})

export type MESSAGES = Static<typeof MESSAGESSchema>

export const NetworkSchema = Type.String({
  description: 'Network used to send the request.',
  examples: ['23415'],
})

export type Network = Static<typeof NetworkSchema>

export const NumberSchema = Type.String({
  description: 'Search only request for the target number.',
  examples: ['441234567890'],
})

export type Number = Static<typeof NumberSchema>

export const ProductNiSchema = Type.Union(
  [
    Type.Literal('SMS'),
    Type.Literal('VOICE-CALL'),
    Type.Literal('IN-APP-VOICE'),
    Type.Literal('WEBSOCKET-CALL'),
    Type.Literal('VERIFY-API'),
    Type.Literal('NUMBER-INSIGHT'),
    Type.Literal('MESSAGES'),
    Type.Literal('CONVERSATIONS'),
    Type.Literal('ASR'),
  ],
  { description: 'Which product you wish to generate a report for.', examples: ['NUMBER-INSIGHT'] },
)

export type ProductNi = Static<typeof ProductNiSchema>

export const NumberInsightFieldsSchema = Type.Object(
  {
    network: Type.Optional(NetworkSchema),
    number: Type.Optional(NumberSchema),
    product: Type.Optional(ProductNiSchema),
  },
  { description: 'Number Insight' },
)

export type NumberInsightFields = Static<typeof NumberInsightFieldsSchema>

export const NUMBERINSIGHTSchema = Type.Intersect(
  [ReportRequestSchema, NumberInsightFieldsSchema],
  { description: 'Number Insight' },
)

export type NUMBERINSIGHT = Static<typeof NUMBERINSIGHTSchema>

export const AccountRefSchema = Type.String({
  minLength: 40,
  maxLength: 40,
  description: 'Search for messages with this `account_ref`.',
})

export type AccountRef = Static<typeof AccountRefSchema>

export const ClientRefSchema = Type.String({
  minLength: 40,
  maxLength: 40,
  description: 'Search for messages with this `client_ref`.',
})

export type ClientRef = Static<typeof ClientRefSchema>

export const ProductSmsSchema = Type.Union(
  [
    Type.Literal('SMS'),
    Type.Literal('VOICE-CALL'),
    Type.Literal('IN-APP-VOICE'),
    Type.Literal('WEBSOCKET-CALL'),
    Type.Literal('VERIFY-API'),
    Type.Literal('NUMBER-INSIGHT'),
    Type.Literal('MESSAGES'),
    Type.Literal('CONVERSATIONS'),
    Type.Literal('ASR'),
  ],
  { description: 'Which product you wish to generate a report for.', examples: ['SMS'] },
)

export type ProductSms = Static<typeof ProductSmsSchema>

export const ShowConcatenatedSchema = Type.Optional(
  Type.Boolean({
    description: 'Indicates whether the SMS was split up into multiple parts (due to its length).',
    examples: ['false'],
    default: false,
  }),
)

export type ShowConcatenated = Static<typeof ShowConcatenatedSchema>

export const SmsStatusSchema = Type.Union(
  [
    Type.Literal('delivered'),
    Type.Literal('expired'),
    Type.Literal('failed'),
    Type.Literal('rejected'),
    Type.Literal('accepted'),
    Type.Literal('buffered'),
    Type.Literal('unknown'),
  ],
  { description: 'Search only for sms with the corresponding status.', examples: ['delivered'] },
)

export type SmsStatus = Static<typeof SmsStatusSchema>

export const SmsFieldsSchema = Type.Object(
  {
    account_ref: Type.Optional(AccountRefSchema),
    client_ref: Type.Optional(ClientRefSchema),
    direction: DirectionSchema,
    from: Type.Optional(FromSchema),
    include_message: Type.Optional(IncludeMessageSchema),
    network: Type.Optional(NetworkSchema),
    product: ProductSmsSchema,
    show_concatenated: Type.Optional(ShowConcatenatedSchema),
    status: Type.Optional(SmsStatusSchema),
    to: Type.Optional(ToSchema),
    account_id: Type.Unknown(),
  },
  { description: 'SMS' },
)

export type SmsFields = Static<typeof SmsFieldsSchema>

export const SMSSchema = Type.Intersect([ReportRequestSchema, SmsFieldsSchema], {
  description: 'SMS',
})

export type SMS = Static<typeof SMSSchema>

export const ProductVerifySchema = Type.Union(
  [
    Type.Literal('SMS'),
    Type.Literal('VOICE-CALL'),
    Type.Literal('IN-APP-VOICE'),
    Type.Literal('WEBSOCKET-CALL'),
    Type.Literal('VERIFY-API'),
    Type.Literal('NUMBER-INSIGHT'),
    Type.Literal('MESSAGES'),
    Type.Literal('CONVERSATIONS'),
    Type.Literal('ASR'),
  ],
  { description: 'Which product you wish to generate a report for.', examples: ['VERIFY-API'] },
)

export type ProductVerify = Static<typeof ProductVerifySchema>

export const VerifyApiFieldsSchema = Type.Object(
  {
    network: Type.Optional(NetworkSchema),
    product: Type.Optional(ProductVerifySchema),
    to: Type.Optional(ToSchema),
  },
  { description: 'Verify' },
)

export type VerifyApiFields = Static<typeof VerifyApiFieldsSchema>

export const VERIFYAPISchema = Type.Intersect([ReportRequestSchema, VerifyApiFieldsSchema], {
  description: 'Verify',
})

export type VERIFYAPI = Static<typeof VERIFYAPISchema>

export const ProductVoiceSchema = Type.Union(
  [
    Type.Literal('SMS'),
    Type.Literal('VOICE-CALL'),
    Type.Literal('IN-APP-VOICE'),
    Type.Literal('WEBSOCKET-CALL'),
    Type.Literal('VERIFY-API'),
    Type.Literal('NUMBER-INSIGHT'),
    Type.Literal('MESSAGES'),
    Type.Literal('CONVERSATIONS'),
    Type.Literal('ASR'),
  ],
  { description: 'Which product you wish to generate a report for.', examples: ['VOICE-CALL'] },
)

export type ProductVoice = Static<typeof ProductVoiceSchema>

export const VoiceStatusSchema = Type.Union(
  [
    Type.Literal('answered'),
    Type.Literal('machine'),
    Type.Literal('error'),
    Type.Literal('failed'),
  ],
  {
    description: 'Search only for voice call with the corresponding status.',
    examples: ['started'],
  },
)

export type VoiceStatus = Static<typeof VoiceStatusSchema>

export const VoiceCallFieldsSchema = Type.Object(
  {
    direction: Type.Optional(DirectionSchema),
    from: Type.Optional(FromSchema),
    network: Type.Optional(NetworkSchema),
    product: Type.Optional(ProductVoiceSchema),
    status: Type.Optional(VoiceStatusSchema),
    to: Type.Optional(ToSchema),
  },
  { description: 'Voice Call' },
)

export type VoiceCallFields = Static<typeof VoiceCallFieldsSchema>

export const VOICECALLSchema = Type.Intersect([ReportRequestSchema, VoiceCallFieldsSchema], {
  description: 'Voice Call',
})

export type VOICECALL = Static<typeof VOICECALLSchema>

export const ProductWebsocketSchema = Type.Union(
  [
    Type.Literal('SMS'),
    Type.Literal('VOICE-CALL'),
    Type.Literal('IN-APP-VOICE'),
    Type.Literal('WEBSOCKET-CALL'),
    Type.Literal('VERIFY-API'),
    Type.Literal('NUMBER-INSIGHT'),
    Type.Literal('MESSAGES'),
    Type.Literal('CONVERSATIONS'),
    Type.Literal('ASR'),
  ],
  { description: 'Which product you wish to generate a report for.', examples: ['WEBSOCKET-CALL'] },
)

export type ProductWebsocket = Static<typeof ProductWebsocketSchema>

export const WebsocketStatusSchema = Type.String({
  description: 'Search only for WebSocket call with corresponding status.',
  examples: [200],
})

export type WebsocketStatus = Static<typeof WebsocketStatusSchema>

export const WebsocketCallFieldsSchema = Type.Object(
  { product: Type.Optional(ProductWebsocketSchema), status: Type.Optional(WebsocketStatusSchema) },
  { description: 'WebSocket Call' },
)

export type WebsocketCallFields = Static<typeof WebsocketCallFieldsSchema>

export const WEBSOCKETCALLSchema = Type.Intersect(
  [ReportRequestSchema, WebsocketCallFieldsSchema],
  { description: 'WebSocket Call' },
)

export type WEBSOCKETCALL = Static<typeof WEBSOCKETCALLSchema>

export const LinksSchema = Type.Object({
  download_report: Type.Optional(
    Type.Object({
      href: Type.Optional(
        Type.String({
          format: 'uri',
          description: 'URL pointing to the generated report.',
          examples: ['https://api.nexmo.com/v3/media/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        }),
      ),
    }),
  ),
  self: Type.Optional(
    Type.Object({
      href: Type.Optional(
        Type.String({
          format: 'uri',
          description: 'URI of this document.',
          examples: ['https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        }),
      ),
    }),
  ),
})

export type Links = Static<typeof LinksSchema>

export const LinksCreateReportSchema = Type.Object({
  self: Type.Optional(
    Type.Object({
      href: Type.Optional(
        Type.String({
          format: 'uri',
          description: 'URI of this document.',
          examples: ['https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        }),
      ),
    }),
  ),
})

export type LinksCreateReport = Static<typeof LinksCreateReportSchema>

export const ApplicationIdSchema = Type.String({
  description: 'Search only for requests attached to a particular Application ID.',
})

export type ApplicationId = Static<typeof ApplicationIdSchema>

export const ReceiveTimeSchema = Type.String({
  format: 'date',
  description: 'Time at which the report request was received by the service.',
  examples: ['2019-06-28T15:30:00+0000'],
})

export type ReceiveTime = Static<typeof ReceiveTimeSchema>

export const RequestIdSchema = Type.String({
  description: 'UUID of the request.',
  examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type RequestId = Static<typeof RequestIdSchema>

export const RequestStatusCreateReportSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('PROCESSING'),
    Type.Literal('SUCCESS'),
    Type.Literal('ABORTED'),
    Type.Literal('FAILED'),
    Type.Literal('TRUNCATED'),
  ],
  { description: 'Status of the request.', examples: ['PENDING'] },
)

export type RequestStatusCreateReport = Static<typeof RequestStatusCreateReportSchema>

export const StartTimeSchema = Type.String({
  format: 'date',
  description: 'Time at which the report processing of the report has started.',
  examples: ['2019-06-28T15:30:00+0000'],
})

export type StartTime = Static<typeof StartTimeSchema>

export const ReportResponseCreateReportSchema = Type.Object({
  _links: Type.Optional(LinksCreateReportSchema),
  account_id: Type.Optional(AccountIdSchema),
  callback_url: Type.Optional(CallbackUrlSchema),
  date_end: Type.Optional(DateEndSchema),
  date_start: Type.Optional(DateStartSchema),
  include_subaccounts: Type.Optional(IncludeSubaccountsSchema),
  product: Type.Optional(ProductSchema),
  receive_time: Type.Optional(ReceiveTimeSchema),
  request_id: Type.Optional(RequestIdSchema),
  request_status: Type.Optional(RequestStatusCreateReportSchema),
  start_time: Type.Optional(StartTimeSchema),
})

export type ReportResponseCreateReport = Static<typeof ReportResponseCreateReportSchema>

export const AsrResponseCreateReportSchema = Type.Intersect(
  [ReportResponseCreateReportSchema, AsrFieldsSchema],
  { description: 'ASR' },
)

export type AsrResponseCreateReport = Static<typeof AsrResponseCreateReportSchema>

export const ItemsCountSchema = Type.Integer({
  description: 'The number of rows in the resulting file (when report has been completed).',
})

export type ItemsCount = Static<typeof ItemsCountSchema>

export const RequestStatusSchema = Type.Union(
  [
    Type.Literal('PENDING'),
    Type.Literal('PROCESSING'),
    Type.Literal('SUCCESS'),
    Type.Literal('ABORTED'),
    Type.Literal('FAILED'),
    Type.Literal('TRUNCATED'),
  ],
  { description: 'Status of the request.', examples: ['SUCCESS'] },
)

export type RequestStatus = Static<typeof RequestStatusSchema>

export const ReportResponseSchema = Type.Object({
  _links: Type.Optional(LinksSchema),
  account_id: Type.Optional(AccountIdSchema),
  callback_url: Type.Optional(CallbackUrlSchema),
  date_end: Type.Optional(DateEndSchema),
  date_start: Type.Optional(DateStartSchema),
  include_subaccounts: Type.Optional(IncludeSubaccountsSchema),
  items_count: Type.Optional(ItemsCountSchema),
  product: Type.Optional(ProductSchema),
  receive_time: Type.Optional(ReceiveTimeSchema),
  request_id: Type.Optional(RequestIdSchema),
  request_status: Type.Optional(RequestStatusSchema),
  start_time: Type.Optional(StartTimeSchema),
})

export type ReportResponse = Static<typeof ReportResponseSchema>

export const AsrResponseGetReportSchema = Type.Intersect([ReportResponseSchema, AsrFieldsSchema], {
  description: 'ASR',
})

export type AsrResponseGetReport = Static<typeof AsrResponseGetReportSchema>

export const AsrStatusDescriptionSchema = Type.String({
  description: 'ASR error message.',
  examples: [''],
})

export type AsrStatusDescription = Static<typeof AsrStatusDescriptionSchema>

export const CallEndDateSchema = Type.String({
  format: 'date',
  description: 'Date of the end of the call.',
  examples: ['2019-06-28T15:30:00+0000'],
})

export type CallEndDate = Static<typeof CallEndDateSchema>

export const CallStartDateSchema = Type.String({
  format: 'date',
  description: 'Date of the start of the call.',
  examples: ['2019-06-28T15:30:00+0000'],
})

export type CallStartDate = Static<typeof CallStartDateSchema>

export const CdrIdSchema = Type.String({
  description: 'Id of the related CDR.',
  examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type CdrId = Static<typeof CdrIdSchema>

export const ConcatenatedSchema = Type.Optional(
  Type.Boolean({
    description: 'Whether the SMS was split up into multiple parts (due to its length).',
    examples: ['true'],
    default: false,
  }),
)

export type Concatenated = Static<typeof ConcatenatedSchema>

export const ConversationUserIdSchema = Type.String({
  description: 'User id in the conversation.',
  examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type ConversationUserId = Static<typeof ConversationUserIdSchema>

export const ConversationsResponseCreateReportSchema = Type.Intersect(
  [ReportResponseCreateReportSchema, ConversationsFieldsSchema],
  { description: 'Conversations' },
)

export type ConversationsResponseCreateReport = Static<
  typeof ConversationsResponseCreateReportSchema
>

export const ConversationsResponseGetReportSchema = Type.Intersect(
  [ReportResponseSchema, ConversationsFieldsSchema],
  { description: 'Conversations' },
)

export type ConversationsResponseGetReport = Static<typeof ConversationsResponseGetReportSchema>

export const CountrySchema = Type.String({
  description: 'Country where the request was sent.',
  examples: ['FR'],
})

export type Country = Static<typeof CountrySchema>

export const CountryNameSchema = Type.String({
  description: 'Country name where the request was sent.',
  examples: ['France'],
})

export type CountryName = Static<typeof CountryNameSchema>

export const CreationDateSchema = Type.String({
  format: 'date',
  description: 'Date the event was created.',
  examples: ['2021-11-18T18:49:16+00:00'],
})

export type CreationDate = Static<typeof CreationDateSchema>

export const CurrencySchema = Type.String({
  description: 'Currency of the price of the request.',
  examples: ['EUR'],
})

export type Currency = Static<typeof CurrencySchema>

export const DurationSchema = Type.Integer({
  description: 'Duration of the call in seconds.',
  examples: ['42'],
})

export type Duration = Static<typeof DurationSchema>

export const PriceSchema = Type.Number({
  description: 'Price of the request.',
  examples: ['0.042'],
})

export type Price = Static<typeof PriceSchema>

export const TotalPriceSchema = Type.Number({
  description: 'Total price of the request.',
  examples: ['0.042'],
})

export type TotalPrice = Static<typeof TotalPriceSchema>

export const CsvAsrSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    call_date_start: Type.Optional(CallStartDateSchema),
    call_id: Type.Optional(RequestIdSchema),
    currency: Type.Optional(CurrencySchema),
    date_end: Type.Optional(CallEndDateSchema),
    date_start: Type.Optional(CallStartDateSchema),
    direction: Type.Optional(DirectionSchema),
    duration: Type.Optional(DurationSchema),
    from: Type.Optional(FromSchema),
    price: Type.Optional(PriceSchema),
    status: Type.Optional(AsrStatusSchema),
    status_description: Type.Optional(AsrStatusDescriptionSchema),
    to: Type.Optional(ToSchema),
    total_price: Type.Optional(TotalPriceSchema),
  },
  { description: 'ASR' },
)

export type CsvAsr = Static<typeof CsvAsrSchema>

export const CsvConversationsSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    application_id: Type.Optional(ApplicationIdSchema),
    client_ref: Type.Optional(ClientRefSchema),
    conversation_id: Type.Optional(ConversationIdSchema),
    creation_date: Type.Optional(CreationDateSchema),
    currency: Type.Optional(CurrencySchema),
    id: Type.Optional(CdrIdSchema),
    price: Type.Optional(PriceSchema),
    request_id: Type.Optional(RequestIdSchema),
    total_price: Type.Optional(TotalPriceSchema),
    user_id: Type.Optional(ConversationUserIdSchema),
  },
  { description: 'Conversations' },
)

export type CsvConversations = Static<typeof CsvConversationsSchema>

export const IpVoiceLegIdSchema = Type.String({
  description: 'Id of the call leg.',
  examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type IpVoiceLegId = Static<typeof IpVoiceLegIdSchema>

export const IpVoiceStatusSchema = Type.String({
  description: 'Status of the termination of the In-App call.',
  examples: ['200'],
})

export type IpVoiceStatus = Static<typeof IpVoiceStatusSchema>

export const CsvInAppVoiceSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    application_id: Type.Optional(ApplicationIdSchema),
    client_ref: Type.Optional(ClientRefSchema),
    conversation_id: Type.Optional(ConversationIdSchema),
    currency: Type.Optional(CurrencySchema),
    date_end: Type.Optional(CallEndDateSchema),
    date_start: Type.Optional(CallStartDateSchema),
    duration: Type.Optional(DurationSchema),
    id: Type.Optional(CdrIdSchema),
    leg_id: Type.Optional(IpVoiceLegIdSchema),
    price: Type.Optional(PriceSchema),
    request_id: Type.Optional(RequestIdSchema),
    status: Type.Optional(IpVoiceStatusSchema),
    total_price: Type.Optional(TotalPriceSchema),
    user_id: Type.Optional(ConversationUserIdSchema),
  },
  { description: 'In App Voice' },
)

export type CsvInAppVoice = Static<typeof CsvInAppVoiceSchema>

export const DateSchema = Type.String({
  format: 'date',
  description: 'Date of the request.',
  examples: ['2019-06-28T15:30:00+0000'],
})

export type Date = Static<typeof DateSchema>

export const MessageBodySchema = Type.String({
  description:
    'Body of the message sent. Only present if include_message parameter is set to true.',
  examples: ['This is a text message'],
})

export type MessageBody = Static<typeof MessageBodySchema>

export const MessageIdSchema = Type.String({
  description: 'Id of the request.',
  examples: ['0000000A'],
})

export type MessageId = Static<typeof MessageIdSchema>

export const MessagesProviderSchema = Type.String({
  description: 'Provider of the message.',
  examples: ['whatsapp'],
})

export type MessagesProvider = Static<typeof MessagesProviderSchema>

export const CsvMessagesInboundSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    currency: Type.Optional(CurrencySchema),
    date_received: Type.Optional(DateSchema),
    direction: Type.Optional(DirectionSchema),
    from: Type.Optional(FromSchema),
    message_body: Type.Optional(MessageBodySchema),
    message_id: Type.Optional(MessageIdSchema),
    provider: Type.Optional(MessagesProviderSchema),
    to: Type.Optional(ToSchema),
    total_price: Type.Optional(TotalPriceSchema),
  },
  { description: 'Inbound Messages' },
)

export type CsvMessagesInbound = Static<typeof CsvMessagesInboundSchema>

export const DateFinalizedSchema = Type.String({
  format: 'date',
  description: 'Date when the request was finalized.',
  examples: ['2019-06-28T15:30:00+0000'],
})

export type DateFinalized = Static<typeof DateFinalizedSchema>

export const MessagesErrorCodeSchema = Type.String({
  description: 'Error code of the message.',
  examples: ['1300'],
})

export type MessagesErrorCode = Static<typeof MessagesErrorCodeSchema>

export const LatencySchema = Type.Integer({
  description: 'Latency of the request in ms.',
  examples: ['42'],
})

export type Latency = Static<typeof LatencySchema>

export const MessagesStatusSchema = Type.String({
  description: 'Status of the message.',
  examples: ['submitted'],
})

export type MessagesStatus = Static<typeof MessagesStatusSchema>

export const CsvMessagesOutboundSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    client_ref: Type.Optional(ClientRefSchema),
    country: Type.Optional(CountrySchema),
    country_name: Type.Optional(CountryNameSchema),
    currency: Type.Optional(CurrencySchema),
    date_finalized: Type.Optional(DateFinalizedSchema),
    date_received: Type.Optional(DateSchema),
    direction: Type.Optional(DirectionSchema),
    error_code: Type.Optional(MessagesErrorCodeSchema),
    from: Type.Optional(FromSchema),
    latency: Type.Optional(LatencySchema),
    message_body: Type.Optional(MessageBodySchema),
    message_id: Type.Optional(MessageIdSchema),
    provider: Type.Optional(MessagesProviderSchema),
    status: Type.Optional(MessagesStatusSchema),
    to: Type.Optional(ToSchema),
    total_price: Type.Optional(TotalPriceSchema),
  },
  { description: 'Outbound Messages' },
)

export type CsvMessagesOutbound = Static<typeof CsvMessagesOutboundSchema>

export const NiCountrySchema = Type.String({
  description: 'Country of the looked up number.',
  examples: ['mobile'],
})

export type NiCountry = Static<typeof NiCountrySchema>

export const NiCountryNameSchema = Type.String({
  description: 'Country name of the looked up number.',
  examples: ['mobile'],
})

export type NiCountryName = Static<typeof NiCountryNameSchema>

export const NiFirstNameSchema = Type.String({
  description: 'First name of the owner of the looked up number.',
  examples: ['valid'],
})

export type NiFirstName = Static<typeof NiFirstNameSchema>

export const NiLastNameSchema = Type.String({
  description: 'Last name of the owner of the looked up number.',
  examples: ['valid'],
})

export type NiLastName = Static<typeof NiLastNameSchema>

export const NiNetworkSchema = Type.String({
  description: 'Network of the looked up number.',
  examples: ['23415'],
})

export type NiNetwork = Static<typeof NiNetworkSchema>

export const NiNetworkNameSchema = Type.String({
  description: 'Network name of the looked up number.',
  examples: ['Vodafone Limited'],
})

export type NiNetworkName = Static<typeof NiNetworkNameSchema>

export const NiNetworkTypeSchema = Type.String({
  description: 'Network type of the looked up number.',
  examples: ['mobile'],
})

export type NiNetworkType = Static<typeof NiNetworkTypeSchema>

export const NiNumberSchema = Type.String({
  description: 'Number looked up for this request.',
  examples: ['HLR-LOOKUP'],
})

export type NiNumber = Static<typeof NiNumberSchema>

export const NiPortedSchema = Type.String({
  description: 'Is the looked up number ported.',
  examples: ['ported'],
})

export type NiPorted = Static<typeof NiPortedSchema>

export const NiProductTypeSchema = Type.String({
  description: 'Type of Number Insight request.',
  examples: ['HLR-LOOKUP'],
})

export type NiProductType = Static<typeof NiProductTypeSchema>

export const NiReachableSchema = Type.String({
  description: 'Is the looked up number reachable.',
  examples: ['reachable'],
})

export type NiReachable = Static<typeof NiReachableSchema>

export const NiResponseCodeSchema = Type.String({
  description: 'Response code of the Number Insight request.',
  examples: ['0'],
})

export type NiResponseCode = Static<typeof NiResponseCodeSchema>

export const NiStatusSchema = Type.String({
  description: 'Status of the Number Insight request.',
  examples: ['Success'],
})

export type NiStatus = Static<typeof NiStatusSchema>

export const NiValidSchema = Type.String({
  description: 'Is the looked up number valid.',
  examples: ['valid'],
})

export type NiValid = Static<typeof NiValidSchema>

export const CsvNiSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    country: Type.Optional(NiCountrySchema),
    country_name: Type.Optional(NiCountryNameSchema),
    currency: Type.Optional(CurrencySchema),
    date_received: Type.Optional(DateSchema),
    first_name: Type.Optional(NiFirstNameSchema),
    last_name: Type.Optional(NiLastNameSchema),
    network: Type.Optional(NiNetworkSchema),
    network_name: Type.Optional(NiNetworkNameSchema),
    network_type: Type.Optional(NiNetworkTypeSchema),
    number: Type.Optional(NiNumberSchema),
    ported: Type.Optional(NiPortedSchema),
    product_type: Type.Optional(NiProductTypeSchema),
    reachable: Type.Optional(NiReachableSchema),
    request_id: Type.Optional(RequestIdSchema),
    response_code: Type.Optional(NiResponseCodeSchema),
    status: Type.Optional(NiStatusSchema),
    total_price: Type.Optional(TotalPriceSchema),
    valid: Type.Optional(NiValidSchema),
  },
  { description: 'Number Insight' },
)

export type CsvNi = Static<typeof CsvNiSchema>

export const NetworkNameSchema = Type.String({
  description: 'Name of the network used to send the request.',
  examples: ['Vodafone Limited'],
})

export type NetworkName = Static<typeof NetworkNameSchema>

export const CsvSmsInboundSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    country: Type.Optional(CountrySchema),
    country_name: Type.Optional(CountryNameSchema),
    currency: Type.Optional(CurrencySchema),
    date_received: Type.Optional(DateSchema),
    direction: Type.Optional(DirectionSchema),
    from: Type.Optional(FromSchema),
    message_body: Type.Optional(MessageBodySchema),
    message_id: Type.Optional(MessageIdSchema),
    network: Type.Optional(NetworkSchema),
    network_name: Type.Optional(NetworkNameSchema),
    to: Type.Optional(ToSchema),
    total_price: Type.Optional(PriceSchema),
  },
  { description: 'Inbound SMS' },
)

export type CsvSmsInbound = Static<typeof CsvSmsInboundSchema>

export const ErrorCodeSchema = Type.String({
  description: 'Error code of the request.',
  examples: ['0'],
})

export type ErrorCode = Static<typeof ErrorCodeSchema>

export const ErrorCodeDescriptionSchema = Type.String({
  description: 'Description of the error code of the request.',
  examples: ['Delivered'],
})

export type ErrorCodeDescription = Static<typeof ErrorCodeDescriptionSchema>

export const CsvSmsOutboundSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    client_ref: Type.Optional(ClientRefSchema),
    country: Type.Optional(CountrySchema),
    country_name: Type.Optional(CountryNameSchema),
    currency: Type.Optional(CurrencySchema),
    date_finalized: Type.Optional(DateFinalizedSchema),
    date_received: Type.Optional(DateSchema),
    direction: Type.Optional(DirectionSchema),
    error_code: Type.Optional(ErrorCodeSchema),
    error_code_description: Type.Optional(ErrorCodeDescriptionSchema),
    from: Type.Optional(FromSchema),
    latency: Type.Optional(LatencySchema),
    message_body: Type.Optional(MessageBodySchema),
    message_id: Type.Optional(MessageIdSchema),
    network: Type.Optional(NetworkSchema),
    network_name: Type.Optional(NetworkNameSchema),
    status: Type.Optional(SmsStatusSchema),
    to: Type.Optional(ToSchema),
    total_price: Type.Optional(PriceSchema),
  },
  { description: 'Outbound SMS' },
)

export type CsvSmsOutbound = Static<typeof CsvSmsOutboundSchema>

export const EstimatedPriceSchema = Type.String({
  description: 'Estimated price of the verify request.',
  examples: ['0.042'],
})

export type EstimatedPrice = Static<typeof EstimatedPriceSchema>

export const FirstEventDateSchema = Type.String({
  format: 'date',
  description: 'Date of the first verify event.',
  examples: ['2019-06-28T15:30:00+0000'],
})

export type FirstEventDate = Static<typeof FirstEventDateSchema>

export const LastEventDateSchema = Type.String({
  format: 'date',
  description: 'Date of the last verify event.',
  examples: ['2019-06-28T15:30:00+0000'],
})

export type LastEventDate = Static<typeof LastEventDateSchema>

export const LocaleSchema = Type.String({
  description: 'Locale used for the TTS.',
  examples: ['en-gb'],
})

export type Locale = Static<typeof LocaleSchema>

export const NumberTypeSchema = Type.String({
  description: 'Type of phone number to which requests are sent.',
  examples: ['MOBILE'],
})

export type NumberType = Static<typeof NumberTypeSchema>

export const PricingModelSchema = Type.String({
  description: 'Pricing model used for this request.',
  examples: ['0'],
})

export type PricingModel = Static<typeof PricingModelSchema>

export const SmsEventCountSchema = Type.Integer({
  description: 'Number of sms sent for this verify request.',
  examples: ['1'],
})

export type SmsEventCount = Static<typeof SmsEventCountSchema>

export const TtsEventCountSchema = Type.Integer({
  description: 'Number of tts sent for this verify request.',
  examples: ['1'],
})

export type TtsEventCount = Static<typeof TtsEventCountSchema>

export const VerifyStatusSchema = Type.String({
  description: 'Status of the verify request.',
  examples: ['SUCCESS'],
})

export type VerifyStatus = Static<typeof VerifyStatusSchema>

export const CsvVerifySchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    country: Type.Optional(CountrySchema),
    country_name: Type.Optional(CountryNameSchema),
    currency: Type.Optional(CurrencySchema),
    date_finalized: Type.Optional(DateFinalizedSchema),
    date_received: Type.Optional(DateSchema),
    estimated_price: Type.Optional(EstimatedPriceSchema),
    first_event_date: Type.Optional(FirstEventDateSchema),
    from: Type.Optional(FromSchema),
    last_event_date: Type.Optional(LastEventDateSchema),
    locale: Type.Optional(LocaleSchema),
    network: Type.Optional(NetworkSchema),
    network_name: Type.Optional(NetworkNameSchema),
    number_type: Type.Optional(NumberTypeSchema),
    price: Type.Optional(PriceSchema),
    pricing_model: Type.Optional(PricingModelSchema),
    request_id: Type.Optional(RequestIdSchema),
    sms_event_count: Type.Optional(SmsEventCountSchema),
    to: Type.Optional(ToSchema),
    tts_event_count: Type.Optional(TtsEventCountSchema),
    verify_status: Type.Optional(VerifyStatusSchema),
  },
  { description: 'Verify' },
)

export type CsvVerify = Static<typeof CsvVerifySchema>

export const VoiceStatusDescriptionSchema = Type.String({
  description: 'Description of the status of the call.',
  examples: ['The call was successful.'],
})

export type VoiceStatusDescription = Static<typeof VoiceStatusDescriptionSchema>

export const CsvVoiceSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    call_id: Type.Optional(RequestIdSchema),
    country: Type.Optional(CountrySchema),
    country_name: Type.Optional(CountryNameSchema),
    currency: Type.Optional(CurrencySchema),
    date_end: Type.Optional(CallEndDateSchema),
    date_start: Type.Optional(CallStartDateSchema),
    direction: Type.Optional(DirectionSchema),
    duration: Type.Optional(DurationSchema),
    from: Type.Optional(FromSchema),
    network: Type.Optional(NetworkSchema),
    network_name: Type.Optional(NetworkNameSchema),
    price: Type.Optional(PriceSchema),
    status: Type.Optional(VoiceStatusSchema),
    status_description: Type.Optional(VoiceStatusDescriptionSchema),
    to: Type.Optional(ToSchema),
    total_price: Type.Optional(TotalPriceSchema),
  },
  { description: 'Voice Call' },
)

export type CsvVoice = Static<typeof CsvVoiceSchema>

export const CsvWebsocketsSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    call_id: Type.Optional(RequestIdSchema),
    currency: Type.Optional(CurrencySchema),
    date_end: Type.Optional(CallEndDateSchema),
    date_start: Type.Optional(CallStartDateSchema),
    duration: Type.Optional(DurationSchema),
    price: Type.Optional(PriceSchema),
    status: Type.Optional(WebsocketStatusSchema),
    total_price: Type.Optional(TotalPriceSchema),
  },
  { description: 'WebSocket Call' },
)

export type CsvWebsockets = Static<typeof CsvWebsocketsSchema>

export const FileIdSchema = Type.String({
  description: 'Id of the generated report file.',
  examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
})

export type FileId = Static<typeof FileIdSchema>

export const IdsNotFoundSchema = Type.String({
  description:
    'If you request multiple records using a comma-separated list of UUIDs, then the UUIDs of any records not found are listed in this field.',
  examples: ['7b10a0c2-1a05-11eb-bad9-38f9d331649,7b1091b8-1a05-11eb-bad9-38f9d331493'],
})

export type IdsNotFound = Static<typeof IdsNotFoundSchema>

export const InAppVoiceResponseCreateReportSchema = Type.Intersect(
  [ReportResponseCreateReportSchema, InAppVoiceFieldsSchema],
  { description: 'In App Voice' },
)

export type InAppVoiceResponseCreateReport = Static<typeof InAppVoiceResponseCreateReportSchema>

export const InAppVoiceResponseGetReportSchema = Type.Intersect(
  [ReportResponseSchema, InAppVoiceFieldsSchema],
  { description: 'In App Voice' },
)

export type InAppVoiceResponseGetReport = Static<typeof InAppVoiceResponseGetReportSchema>

export const InstanceSchema = Type.String({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })

export type Instance = Static<typeof InstanceSchema>

export const JsonSmsInboundSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    country: Type.Optional(CountrySchema),
    country_name: Type.Optional(CountryNameSchema),
    currency: Type.Optional(CurrencySchema),
    date_received: Type.Optional(DateSchema),
    direction: Type.Optional(
      Type.Intersect([DirectionSchema, Type.Any({ examples: ['inbound'] })]),
    ),
    from: Type.Optional(FromSchema),
    message_id: Type.Optional(MessageIdSchema),
    network: Type.Optional(NetworkSchema),
    network_name: Type.Optional(NetworkNameSchema),
    to: Type.Optional(ToSchema),
    total_price: Type.Optional(PriceSchema),
  },
  { description: 'Inbound SMS' },
)

export type JsonSmsInbound = Static<typeof JsonSmsInboundSchema>

export const JsonSmsInboundWithBodySchema = Type.Intersect([
  JsonSmsInboundSchema,
  Type.Object({ message_body: Type.Optional(MessageBodySchema) }),
])

export type JsonSmsInboundWithBody = Static<typeof JsonSmsInboundWithBodySchema>

export const JsonSmsOutboundSchema = Type.Object(
  {
    account_id: Type.Optional(AccountIdSchema),
    client_ref: Type.Optional(ClientRefSchema),
    concatenated: Type.Optional(ConcatenatedSchema),
    country: Type.Optional(CountrySchema),
    country_name: Type.Optional(CountryNameSchema),
    currency: Type.Optional(CurrencySchema),
    date_finalized: Type.Optional(DateFinalizedSchema),
    date_received: Type.Optional(DateSchema),
    direction: Type.Optional(DirectionSchema),
    error_code: Type.Optional(ErrorCodeSchema),
    error_code_description: Type.Optional(ErrorCodeDescriptionSchema),
    from: Type.Optional(FromSchema),
    latency: Type.Optional(LatencySchema),
    message_id: Type.Optional(MessageIdSchema),
    network: Type.Optional(NetworkSchema),
    network_name: Type.Optional(NetworkNameSchema),
    status: Type.Optional(SmsStatusSchema),
    to: Type.Optional(ToSchema),
    total_price: Type.Optional(PriceSchema),
  },
  { description: 'Outbound SMS' },
)

export type JsonSmsOutbound = Static<typeof JsonSmsOutboundSchema>

export const JsonSmsOutboundWithBodySchema = Type.Intersect([
  JsonSmsOutboundSchema,
  Type.Object({ message_body: Type.Optional(MessageBodySchema) }),
])

export type JsonSmsOutboundWithBody = Static<typeof JsonSmsOutboundWithBodySchema>

export const MessagesResponseCreateReportSchema = Type.Intersect(
  [ReportResponseCreateReportSchema, MessagesFieldsSchema],
  { description: 'Messages' },
)

export type MessagesResponseCreateReport = Static<typeof MessagesResponseCreateReportSchema>

export const MessagesResponseGetReportSchema = Type.Intersect(
  [ReportResponseSchema, MessagesFieldsSchema],
  { description: 'Messages' },
)

export type MessagesResponseGetReport = Static<typeof MessagesResponseGetReportSchema>

export const NumberInsightResponseCreateReportSchema = Type.Intersect(
  [ReportResponseCreateReportSchema, NumberInsightFieldsSchema],
  { description: 'Number Insight' },
)

export type NumberInsightResponseCreateReport = Static<
  typeof NumberInsightResponseCreateReportSchema
>

export const NumberInsightResponseGetReportSchema = Type.Intersect(
  [ReportResponseSchema, NumberInsightFieldsSchema],
  { description: 'Number Insight' },
)

export type NumberInsightResponseGetReport = Static<typeof NumberInsightResponseGetReportSchema>

export const ReportResponseTopLevelSchema = Type.Object({
  _links: Type.Optional(
    Type.Object({
      self: Type.Optional(
        Type.Object({
          href: Type.Optional(
            Type.String({
              examples: [
                'https://api.nexmo.com/v2/reports/records?product=SMS&direction=outbound&date_start=2020-03-05T13%3A00%3A00Z&date_end=2020-03-05T14%0A00%3A00Z&account_id=abcdef01',
              ],
            }),
          ),
        }),
      ),
    }),
  ),
  account_id: Type.Optional(AccountIdSchema),
  currency: Type.Optional(CurrencySchema),
  ids_not_found: Type.Optional(IdsNotFoundSchema),
  price: Type.Optional(PriceSchema),
  received_at: Type.Optional(ReceiveTimeSchema),
  request_id: Type.Optional(RequestIdSchema),
  request_status: Type.Optional(RequestStatusSchema),
})

export type ReportResponseTopLevel = Static<typeof ReportResponseTopLevelSchema>

export const SmsResponseCreateReportSchema = Type.Intersect(
  [ReportResponseCreateReportSchema, SmsFieldsSchema],
  { description: 'SMS' },
)

export type SmsResponseCreateReport = Static<typeof SmsResponseCreateReportSchema>

export const SmsResponseGetReportSchema = Type.Intersect([ReportResponseSchema, SmsFieldsSchema], {
  description: 'SMS',
})

export type SmsResponseGetReport = Static<typeof SmsResponseGetReportSchema>

export const VerifyApiResponseCreateReportSchema = Type.Intersect(
  [ReportResponseCreateReportSchema, VerifyApiFieldsSchema],
  { description: 'Verify' },
)

export type VerifyApiResponseCreateReport = Static<typeof VerifyApiResponseCreateReportSchema>

export const VerifyApiResponseGetReportSchema = Type.Intersect(
  [ReportResponseSchema, VerifyApiFieldsSchema],
  { description: 'Verify' },
)

export type VerifyApiResponseGetReport = Static<typeof VerifyApiResponseGetReportSchema>

export const VoiceCallResponseCreateReportSchema = Type.Intersect(
  [ReportResponseCreateReportSchema, VoiceCallFieldsSchema],
  { description: 'Voice Call' },
)

export type VoiceCallResponseCreateReport = Static<typeof VoiceCallResponseCreateReportSchema>

export const VoiceCallResponseGetReportSchema = Type.Intersect(
  [ReportResponseSchema, VoiceCallFieldsSchema],
  { description: 'Voice Call' },
)

export type VoiceCallResponseGetReport = Static<typeof VoiceCallResponseGetReportSchema>

export const WebsocketCallResponseCreateReportSchema = Type.Intersect(
  [ReportResponseCreateReportSchema, WebsocketCallFieldsSchema],
  { description: 'WebSocket Call' },
)

export type WebsocketCallResponseCreateReport = Static<
  typeof WebsocketCallResponseCreateReportSchema
>

export const WebsocketCallResponseGetReportSchema = Type.Intersect(
  [ReportResponseSchema, WebsocketCallFieldsSchema],
  { description: 'WebSocket Call' },
)

export type WebsocketCallResponseGetReport = Static<typeof WebsocketCallResponseGetReportSchema>

export const AccountIdParamsSchema = Type.String({ minLength: 8, maxLength: 8 })

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const _401Response = {
  content: {
    'application/json': {
      schema: Type.Object({
        detail: Type.Optional(
          Type.String({ examples: ['You did not provide correct credentials.'] }),
        ),
        instance: Type.Optional(Type.String({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })),
        title: Type.Optional(Type.String({ examples: ['Unauthorized'] })),
        type: Type.Optional(
          Type.String({ examples: ['https://developer.nexmo.com/api-errors#unauthorized'] }),
        ),
      }),
    },
  },
  description: 'Unauthorized',
}
export const _403Response = {
  content: {
    'application/json': {
      schema: Type.Object({
        detail: Type.Optional(
          Type.String({ examples: ['User not authorized to query the requested data.'] }),
        ),
        instance: Type.Optional(Type.String({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })),
        title: Type.Optional(Type.String({ examples: ['Forbidden'] })),
        type: Type.Optional(
          Type.String({ examples: ['https://developer.nexmo.com/api-errors#forbidden'] }),
        ),
      }),
    },
  },
  description: 'Forbidden',
}
export const _404Response = {
  content: {
    'application/json': {
      schema: Type.Object({
        detail: Type.Optional(
          Type.String({
            examples: [
              'Report aaaaaaaa-bbbb-cccc-dddd-0123456789ab does not exist, or you do not have access.',
            ],
          }),
        ),
        instance: Type.Optional(Type.String({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })),
        title: Type.Optional(Type.String({ examples: ['Invalid report ID'] })),
        type: Type.Optional(
          Type.String({ examples: ['https://developer.nexmo.com/api-errors#not-found'] }),
        ),
      }),
    },
  },
  description: 'Not found',
}
export const _409Response = {
  content: {
    'application/json': {
      schema: Type.Object({
        detail: Type.Optional(
          Type.String({
            examples: [
              'The job is already in a terminated state such as `SUCCESS`, `TRUNCATED`, `FAILED` or `ABORTED`.',
            ],
          }),
        ),
        instance: Type.Optional(Type.String({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })),
        title: Type.Optional(Type.String({ examples: ['Invalid Abort Operation'] })),
        type: Type.Optional(
          Type.String({
            examples: ['https://developer.nexmo.com/api-errors/reports#invalid-abort-operation'],
          }),
        ),
      }),
    },
  },
  description: 'Invalid Abort Operation',
}
export const _422Response = {
  content: {
    'application/json': {
      schema: Type.Object({
        detail: Type.Optional(Type.String({ examples: ['Unprocessable entity.'] })),
        instance: Type.Optional(Type.String({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })),
        title: Type.Optional(Type.String({ examples: ['Unprocessable entity'] })),
        type: Type.Optional(
          Type.String({ examples: ['https://developer.nexmo.com/api-errors#not-found'] }),
        ),
      }),
    },
  },
  description: 'Unprocessable entity',
}
export const _400JsonResponse = {
  content: {
    'application/json': {
      schema: Type.Object({
        detail: Type.Optional(Type.String({ examples: ['Malformed JSON payload.'] })),
        instance: Type.Optional(Type.String({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })),
        title: Type.Optional(Type.String({ examples: ['Malformed JSON'] })),
        type: Type.Optional(
          Type.String({ examples: ['https://developer.nexmo.com/api-errors#invalid-json'] }),
        ),
      }),
    },
  },
  description: 'Bad Request',
}
export const _400ParamsResponse = {
  content: {
    'application/json': {
      schema: Type.Object({
        detail: Type.Optional(Type.String({ examples: ['Invalid request parameter.'] })),
        instance: Type.Optional(Type.String({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })),
        title: Type.Optional(Type.String({ examples: ['Invalid request parameter'] })),
        type: Type.Optional(
          Type.String({
            examples: ['https://developer.nexmo.com/api-errors/reports#invalid-request-parameters'],
          }),
        ),
      }),
    },
  },
  description: 'Bad Request',
}
export const CsvReportResponseResponse = {
  content: {
    'application/octet-stream': {
      schema: Type.Object({
        report: Type.Optional(
          Type.Array(
            Type.Union([
              CsvSmsOutboundSchema,
              CsvSmsInboundSchema,
              CsvVoiceSchema,
              CsvInAppVoiceSchema,
              CsvWebsocketsSchema,
              CsvVerifySchema,
              CsvNiSchema,
              CsvMessagesOutboundSchema,
              CsvMessagesInboundSchema,
              CsvAsrSchema,
            ]),
            { description: 'The report in CSV format inside the zip archive.' },
          ),
        ),
      }),
    },
  },
  description: 'Zip file containing CSV files',
}
export const JsonRecordResponseResponse = {
  content: {
    'application/json': {
      schema: Type.Union([
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              direction: Type.Optional(
                Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['outbound'],
                }),
              ),
              include_message: Type.Optional(
                Type.Boolean({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                }),
              ),
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductSmsSchema),
              records: Type.Optional(
                Type.Array(JsonSmsOutboundWithBodySchema, {
                  description: 'Records in JSON format',
                }),
              ),
              show_concatenated: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['false'],
                }),
              ),
            },
            { description: 'SMS (Outbound)' },
          ),
        ]),
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              direction: Type.Optional(
                Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['inbound'],
                }),
              ),
              include_message: Type.Optional(
                Type.Boolean({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                }),
              ),
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductSmsSchema),
              records: Type.Optional(
                Type.Array(JsonSmsInboundWithBodySchema, { description: 'Records in JSON format' }),
              ),
              show_concatenated: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['false'],
                }),
              ),
            },
            { description: 'SMS (Inbound)' },
          ),
        ]),
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              direction: Type.Optional(DirectionSchema),
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductVoiceSchema),
              records: Type.Optional(
                Type.Array(CsvVoiceSchema, { description: 'Records in JSON format' }),
              ),
            },
            { description: 'Voice Call' },
          ),
        ]),
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductInAppVoiceSchema),
              records: Type.Optional(
                Type.Array(CsvInAppVoiceSchema, { description: 'Records in JSON format' }),
              ),
            },
            { description: 'In App Voice' },
          ),
        ]),
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductWebsocketSchema),
              records: Type.Optional(
                Type.Array(CsvWebsocketsSchema, { description: 'Records in JSON format' }),
              ),
            },
            { description: 'WebSocket Call' },
          ),
        ]),
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductVerifySchema),
              records: Type.Optional(
                Type.Array(CsvVerifySchema, { description: 'Records in JSON format' }),
              ),
            },
            { description: 'Verify' },
          ),
        ]),
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductNiSchema),
              records: Type.Optional(
                Type.Array(CsvNiSchema, { description: 'Records in JSON format' }),
              ),
            },
            { description: 'Number Insight' },
          ),
        ]),
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              direction: Type.Optional(
                Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['outbound'],
                }),
              ),
              include_message: Type.Optional(
                Type.Boolean({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                }),
              ),
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductMessagesSchema),
              records: Type.Optional(
                Type.Array(CsvMessagesOutboundSchema, { description: 'Records in JSON format' }),
              ),
              show_concatenated: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['true'],
                }),
              ),
            },
            { description: 'Messages (Outbound)' },
          ),
        ]),
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              direction: Type.Optional(
                Type.Union([Type.Literal('inbound'), Type.Literal('outbound')], {
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['inbound'],
                }),
              ),
              include_message: Type.Optional(
                Type.Boolean({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                }),
              ),
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductMessagesSchema),
              records: Type.Optional(
                Type.Array(CsvMessagesInboundSchema, { description: 'Records in JSON format' }),
              ),
              show_concatenated: Type.Optional(
                Type.Boolean({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['true'],
                }),
              ),
            },
            { description: 'Messages (Inbound)' },
          ),
        ]),
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductAsrSchema),
              records: Type.Optional(
                Type.Array(CsvAsrSchema, { description: 'Records in JSON format' }),
              ),
            },
            { description: 'ASR' },
          ),
        ]),
        Type.Intersect([
          ReportResponseTopLevelSchema,
          Type.Object(
            {
              items_count: Type.Optional(
                Type.Integer({ description: 'The number of returned records', examples: [1] }),
              ),
              product: Type.Optional(ProductConversationsSchema),
              records: Type.Optional(
                Type.Array(CsvConversationsSchema, { description: 'Records in JSON format' }),
              ),
            },
            { description: 'Conversations' },
          ),
        ]),
      ]),
    },
  },
  description: 'OK',
}
export const ListReportResponseResponse = {
  content: {
    'application/json': {
      schema: Type.Object({
        items_count: Type.Optional(
          Type.Integer({ description: 'The number of reports in the list.' }),
        ),
        reports: Type.Optional(
          Type.Array(
            Type.Union([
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
        self_link: Type.Optional(
          Type.String({
            format: 'uri',
            description: 'URI of this search.',
            examples: ['https://api.nexmo.com/v2/reports/'],
          }),
        ),
      }),
    },
  },
  description: 'OK',
}
export const ReportResponsesResponse = {
  content: {
    'application/json': {
      schema: Type.Union([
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
    },
  },
  description: 'OK',
}
export const ReportResponsesCreateReportResponse = {
  content: {
    'application/json': {
      schema: Type.Union([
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
    },
  },
  description: 'OK',
}
