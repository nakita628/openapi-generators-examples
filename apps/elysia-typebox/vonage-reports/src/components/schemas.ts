import { t } from 'elysia'

export const AccountIdSchema = t.String({
  example: 'abcdef01',
  description:
    'The account ID (API key) you wish to search for. This can differ from the API key in the authorization header because some accounts can request reports for other accounts, e.g. a primary account owner wants to create a report for one of its subaccounts.',
})

export const CallbackUrlSchema = t.String({
  format: 'uri',
  example: 'https://requestb.in/12345',
  description:
    'URL to send a callback upon completion of the report. This POST callback contains the same information as the response to [Get status of report](/api/reports#get-report).',
})

export const DateEndSchema = t.Date({
  example: '2018-01-01T00:00:00+00:00',
  description:
    'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when report should end.  It is exclusive, i.e. the provided value is strictly greater than the value in the field `date_received` in the CDR. <br>If unspecified, defaults to the current time.\n',
})

export const DateStartSchema = t.Date({
  example: '2017-12-01T00:00:00+00:00',
  description:
    'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when reports  should begin. It filters on the time the API call was received by Vonage and corresponds to the field `date_received` (`date_start` for Voice) in the report file. It is inclusive, i.e. the provided value is less than or equal to the value in the field `date_received` (`date_start` for Voice) in the CDR.<br>If unspecified, defaults  to seven days ago.\n',
})

export const IncludeSubaccountsSchema = t.Union([t.Literal(true), t.Literal(false)], {
  example: 'false',
  description: 'Whether to include subaccounts or not.',
  default: false,
})

export const ProductSchema = t.UnionEnum(
  [
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ],
  {
    example: 'SMS',
    description: 'Which product you wish to generate a report for.',
    default: undefined,
  },
)

export const ReportRequestSchema = t.Object({
  account_id: AccountIdSchema,
  callback_url: t.Optional(CallbackUrlSchema),
  date_end: t.Optional(DateEndSchema),
  date_start: t.Optional(DateStartSchema),
  include_subaccounts: t.Optional(IncludeSubaccountsSchema),
  product: ProductSchema,
})

export const DirectionSchema = t.UnionEnum(['inbound', 'outbound'], {
  example: 'outbound',
  description:
    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
  default: undefined,
})

export const FromSchema = t.String({
  example: '441234567890',
  description: 'Request from this number.',
})

export const ProductAsrSchema = t.UnionEnum(
  [
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ],
  {
    example: 'ASR',
    description: 'Which product you wish to generate a report for.',
    default: undefined,
  },
)

export const AsrStatusSchema = t.UnionEnum(['ok', 'error'], {
  example: 'ok',
  description: 'Search only for ASR with corresponding status.',
  default: undefined,
})

export const ToSchema = t.String({
  example: '441234567890',
  description: 'Request to this number.',
})

export const AsrFieldsSchema = t.Object(
  {
    direction: t.Optional(DirectionSchema),
    from: t.Optional(FromSchema),
    product: t.Optional(ProductAsrSchema),
    status: t.Optional(AsrStatusSchema),
    to: t.Optional(ToSchema),
  },
  { description: 'ASR' },
)

export const ASRSchema = t.Intersect([ReportRequestSchema, AsrFieldsSchema], { description: 'ASR' })

export const ConversationIdSchema = t.String({
  example: 'CON-abc123',
  description:
    'Search only for events sent to this particular Conversation. This should include the "CON-" prefix.',
})

export const ProductConversationsSchema = t.UnionEnum(
  [
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ],
  {
    example: 'CONVERSATIONS',
    description: 'Which product you wish to generate a report for.',
    default: undefined,
  },
)

export const StatusSchema = t.String({
  example: '0',
  description: 'Search only for conversation events with the specified event status.',
})

export const ConversationsFieldsSchema = t.Object(
  {
    conversation_id: t.Optional(ConversationIdSchema),
    product: t.Optional(ProductConversationsSchema),
    status: t.Optional(StatusSchema),
  },
  { description: 'Conversations' },
)

export const CONVERSATIONSSchema = t.Intersect([ReportRequestSchema, ConversationsFieldsSchema], {
  description: 'Conversations',
})

export const CallConversationIdSchema = t.String({
  example: 'CON-abc123',
  description:
    'Search only for In App Voive calls attached to this particular Conversation. This should include the "CON-" prefix.',
})

export const ProductInAppVoiceSchema = t.UnionEnum(
  [
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ],
  {
    example: 'IN-APP-VOICE',
    description: 'Which product you wish to generate a report for.',
    default: undefined,
  },
)

export const InAppVoiceFieldsSchema = t.Object(
  {
    conversation_id: t.Optional(CallConversationIdSchema),
    product: t.Optional(ProductInAppVoiceSchema),
  },
  { description: 'In App Voice' },
)

export const INAPPVOICESchema = t.Intersect([ReportRequestSchema, InAppVoiceFieldsSchema], {
  description: 'In App Voice',
})

export const IdSchema = t.String({
  example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
  description: 'Search only messages with the specified uuid.',
})

export const IncludeMessageSchema = t.Boolean({
  example: 'true',
  description: 'Include the text of messages in the report.',
  default: false,
})

export const ProductMessagesSchema = t.UnionEnum(
  [
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ],
  {
    example: 'MESSAGES',
    description: 'Which product you wish to generate a report for.',
    default: undefined,
  },
)

export const MessagesFieldsSchema = t.Object(
  {
    direction: DirectionSchema,
    from: t.Optional(FromSchema),
    id: t.Optional(IdSchema),
    include_message: t.Optional(IncludeMessageSchema),
    product: ProductMessagesSchema,
    to: t.Optional(ToSchema),
  },
  { description: 'Messages' },
)

export const MESSAGESSchema = t.Intersect([ReportRequestSchema, MessagesFieldsSchema], {
  description: 'Messages',
})

export const NetworkSchema = t.String({
  example: '23415',
  description: 'Network used to send the request.',
})

export const NumberSchema = t.String({
  example: '441234567890',
  description: 'Search only request for the target number.',
})

export const ProductNiSchema = t.UnionEnum(
  [
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ],
  {
    example: 'NUMBER-INSIGHT',
    description: 'Which product you wish to generate a report for.',
    default: undefined,
  },
)

export const NumberInsightFieldsSchema = t.Object(
  {
    network: t.Optional(NetworkSchema),
    number: t.Optional(NumberSchema),
    product: t.Optional(ProductNiSchema),
  },
  { description: 'Number Insight' },
)

export const NUMBERINSIGHTSchema = t.Intersect([ReportRequestSchema, NumberInsightFieldsSchema], {
  description: 'Number Insight',
})

export const AccountRefSchema = t.String({
  minLength: 40,
  maxLength: 40,
  description: 'Search for messages with this `account_ref`.',
})

export const ClientRefSchema = t.String({
  minLength: 40,
  maxLength: 40,
  description: 'Search for messages with this `client_ref`.',
})

export const ProductSmsSchema = t.UnionEnum(
  [
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ],
  {
    example: 'SMS',
    description: 'Which product you wish to generate a report for.',
    default: undefined,
  },
)

export const ShowConcatenatedSchema = t.Boolean({
  example: 'false',
  description: 'Indicates whether the SMS was split up into multiple parts (due to its length).',
  default: false,
})

export const SmsStatusSchema = t.UnionEnum(
  ['delivered', 'expired', 'failed', 'rejected', 'accepted', 'buffered', 'unknown'],
  {
    example: 'delivered',
    description: 'Search only for sms with the corresponding status.',
    default: undefined,
  },
)

export const SmsFieldsSchema = t.Object(
  {
    account_ref: t.Optional(AccountRefSchema),
    client_ref: t.Optional(ClientRefSchema),
    direction: DirectionSchema,
    from: t.Optional(FromSchema),
    include_message: t.Optional(IncludeMessageSchema),
    network: t.Optional(NetworkSchema),
    product: ProductSmsSchema,
    show_concatenated: t.Optional(ShowConcatenatedSchema),
    status: t.Optional(SmsStatusSchema),
    to: t.Optional(ToSchema),
  },
  { description: 'SMS' },
)

export const SMSSchema = t.Intersect([ReportRequestSchema, SmsFieldsSchema], { description: 'SMS' })

export const ProductVerifySchema = t.UnionEnum(
  [
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ],
  {
    example: 'VERIFY-API',
    description: 'Which product you wish to generate a report for.',
    default: undefined,
  },
)

export const VerifyApiFieldsSchema = t.Object(
  {
    network: t.Optional(NetworkSchema),
    product: t.Optional(ProductVerifySchema),
    to: t.Optional(ToSchema),
  },
  { description: 'Verify' },
)

export const VERIFYAPISchema = t.Intersect([ReportRequestSchema, VerifyApiFieldsSchema], {
  description: 'Verify',
})

export const ProductVoiceSchema = t.UnionEnum(
  [
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ],
  {
    example: 'VOICE-CALL',
    description: 'Which product you wish to generate a report for.',
    default: undefined,
  },
)

export const VoiceStatusSchema = t.UnionEnum(['answered', 'machine', 'error', 'failed'], {
  example: 'started',
  description: 'Search only for voice call with the corresponding status.',
  default: undefined,
})

export const VoiceCallFieldsSchema = t.Object(
  {
    direction: t.Optional(DirectionSchema),
    from: t.Optional(FromSchema),
    network: t.Optional(NetworkSchema),
    product: t.Optional(ProductVoiceSchema),
    status: t.Optional(VoiceStatusSchema),
    to: t.Optional(ToSchema),
  },
  { description: 'Voice Call' },
)

export const VOICECALLSchema = t.Intersect([ReportRequestSchema, VoiceCallFieldsSchema], {
  description: 'Voice Call',
})

export const ProductWebsocketSchema = t.UnionEnum(
  [
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ],
  {
    example: 'WEBSOCKET-CALL',
    description: 'Which product you wish to generate a report for.',
    default: undefined,
  },
)

export const WebsocketStatusSchema = t.String({
  example: 200,
  description: 'Search only for WebSocket call with corresponding status.',
})

export const WebsocketCallFieldsSchema = t.Object(
  { product: t.Optional(ProductWebsocketSchema), status: t.Optional(WebsocketStatusSchema) },
  { description: 'WebSocket Call' },
)

export const WEBSOCKETCALLSchema = t.Intersect([ReportRequestSchema, WebsocketCallFieldsSchema], {
  description: 'WebSocket Call',
})

export const LinksSchema = t.Object({
  download_report: t.Optional(
    t.Object({
      href: t.Optional(
        t.String({
          format: 'uri',
          example: 'https://api.nexmo.com/v3/media/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
          description: 'URL pointing to the generated report.',
        }),
      ),
    }),
  ),
  self: t.Optional(
    t.Object({
      href: t.Optional(
        t.String({
          format: 'uri',
          example: 'https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
          description: 'URI of this document.',
        }),
      ),
    }),
  ),
})

export const LinksCreateReportSchema = t.Object({
  self: t.Optional(
    t.Object({
      href: t.Optional(
        t.String({
          format: 'uri',
          example: 'https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
          description: 'URI of this document.',
        }),
      ),
    }),
  ),
})

export const ApplicationIdSchema = t.String({
  description: 'Search only for requests attached to a particular Application ID.',
})

export const ReceiveTimeSchema = t.Date({
  example: '2019-06-28T15:30:00+0000',
  description: 'Time at which the report request was received by the service.',
})

export const RequestIdSchema = t.String({
  example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
  description: 'UUID of the request.',
})

export const RequestStatusCreateReportSchema = t.UnionEnum(
  ['PENDING', 'PROCESSING', 'SUCCESS', 'ABORTED', 'FAILED', 'TRUNCATED'],
  { example: 'PENDING', description: 'Status of the request.', default: undefined },
)

export const StartTimeSchema = t.Date({
  example: '2019-06-28T15:30:00+0000',
  description: 'Time at which the report processing of the report has started.',
})

export const ReportResponseCreateReportSchema = t.Object({
  _links: t.Optional(LinksCreateReportSchema),
  account_id: t.Optional(AccountIdSchema),
  callback_url: t.Optional(CallbackUrlSchema),
  date_end: t.Optional(DateEndSchema),
  date_start: t.Optional(DateStartSchema),
  include_subaccounts: t.Optional(IncludeSubaccountsSchema),
  product: t.Optional(ProductSchema),
  receive_time: t.Optional(ReceiveTimeSchema),
  request_id: t.Optional(RequestIdSchema),
  request_status: t.Optional(RequestStatusCreateReportSchema),
  start_time: t.Optional(StartTimeSchema),
})

export const AsrResponseCreateReportSchema = t.Intersect(
  [ReportResponseCreateReportSchema, AsrFieldsSchema],
  { description: 'ASR' },
)

export const ItemsCountSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The number of rows in the resulting file (when report has been completed).',
})

export const RequestStatusSchema = t.UnionEnum(
  ['PENDING', 'PROCESSING', 'SUCCESS', 'ABORTED', 'FAILED', 'TRUNCATED'],
  { example: 'SUCCESS', description: 'Status of the request.', default: undefined },
)

export const ReportResponseSchema = t.Object({
  _links: t.Optional(LinksSchema),
  account_id: t.Optional(AccountIdSchema),
  callback_url: t.Optional(CallbackUrlSchema),
  date_end: t.Optional(DateEndSchema),
  date_start: t.Optional(DateStartSchema),
  include_subaccounts: t.Optional(IncludeSubaccountsSchema),
  items_count: t.Optional(ItemsCountSchema),
  product: t.Optional(ProductSchema),
  receive_time: t.Optional(ReceiveTimeSchema),
  request_id: t.Optional(RequestIdSchema),
  request_status: t.Optional(RequestStatusSchema),
  start_time: t.Optional(StartTimeSchema),
})

export const AsrResponseGetReportSchema = t.Intersect([ReportResponseSchema, AsrFieldsSchema], {
  description: 'ASR',
})

export const AsrStatusDescriptionSchema = t.String({
  example: '',
  description: 'ASR error message.',
})

export const CallEndDateSchema = t.Date({
  example: '2019-06-28T15:30:00+0000',
  description: 'Date of the end of the call.',
})

export const CallStartDateSchema = t.Date({
  example: '2019-06-28T15:30:00+0000',
  description: 'Date of the start of the call.',
})

export const CdrIdSchema = t.String({
  example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
  description: 'Id of the related CDR.',
})

export const ConcatenatedSchema = t.Boolean({
  example: 'true',
  description: 'Whether the SMS was split up into multiple parts (due to its length).',
  default: false,
})

export const ConversationUserIdSchema = t.String({
  example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
  description: 'User id in the conversation.',
})

export const ConversationsResponseCreateReportSchema = t.Intersect(
  [ReportResponseCreateReportSchema, ConversationsFieldsSchema],
  { description: 'Conversations' },
)

export const ConversationsResponseGetReportSchema = t.Intersect(
  [ReportResponseSchema, ConversationsFieldsSchema],
  { description: 'Conversations' },
)

export const CountrySchema = t.String({
  example: 'FR',
  description: 'Country where the request was sent.',
})

export const CountryNameSchema = t.String({
  example: 'France',
  description: 'Country name where the request was sent.',
})

export const CreationDateSchema = t.Date({
  example: '2021-11-18T18:49:16+00:00',
  description: 'Date the event was created.',
})

export const CurrencySchema = t.String({
  example: 'EUR',
  description: 'Currency of the price of the request.',
})

export const DurationSchema = t.Integer({
  maximum: 9007199254740991,
  example: '42',
  description: 'Duration of the call in seconds.',
})

export const PriceSchema = t.Number({ example: '0.042', description: 'Price of the request.' })

export const TotalPriceSchema = t.Number({
  example: '0.042',
  description: 'Total price of the request.',
})

export const CsvAsrSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    call_date_start: t.Optional(CallStartDateSchema),
    call_id: t.Optional(RequestIdSchema),
    currency: t.Optional(CurrencySchema),
    date_end: t.Optional(CallEndDateSchema),
    date_start: t.Optional(CallStartDateSchema),
    direction: t.Optional(DirectionSchema),
    duration: t.Optional(DurationSchema),
    from: t.Optional(FromSchema),
    price: t.Optional(PriceSchema),
    status: t.Optional(AsrStatusSchema),
    status_description: t.Optional(AsrStatusDescriptionSchema),
    to: t.Optional(ToSchema),
    total_price: t.Optional(TotalPriceSchema),
  },
  { description: 'ASR' },
)

export const CsvConversationsSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    application_id: t.Optional(ApplicationIdSchema),
    client_ref: t.Optional(ClientRefSchema),
    conversation_id: t.Optional(ConversationIdSchema),
    creation_date: t.Optional(CreationDateSchema),
    currency: t.Optional(CurrencySchema),
    id: t.Optional(CdrIdSchema),
    price: t.Optional(PriceSchema),
    request_id: t.Optional(RequestIdSchema),
    total_price: t.Optional(TotalPriceSchema),
    user_id: t.Optional(ConversationUserIdSchema),
  },
  { description: 'Conversations' },
)

export const IpVoiceLegIdSchema = t.String({
  example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
  description: 'Id of the call leg.',
})

export const IpVoiceStatusSchema = t.String({
  example: '200',
  description: 'Status of the termination of the In-App call.',
})

export const CsvInAppVoiceSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    application_id: t.Optional(ApplicationIdSchema),
    client_ref: t.Optional(ClientRefSchema),
    conversation_id: t.Optional(ConversationIdSchema),
    currency: t.Optional(CurrencySchema),
    date_end: t.Optional(CallEndDateSchema),
    date_start: t.Optional(CallStartDateSchema),
    duration: t.Optional(DurationSchema),
    id: t.Optional(CdrIdSchema),
    leg_id: t.Optional(IpVoiceLegIdSchema),
    price: t.Optional(PriceSchema),
    request_id: t.Optional(RequestIdSchema),
    status: t.Optional(IpVoiceStatusSchema),
    total_price: t.Optional(TotalPriceSchema),
    user_id: t.Optional(ConversationUserIdSchema),
  },
  { description: 'In App Voice' },
)

export const DateSchema = t.Date({
  example: '2019-06-28T15:30:00+0000',
  description: 'Date of the request.',
})

export const MessageBodySchema = t.String({
  example: 'This is a text message',
  description:
    'Body of the message sent. Only present if include_message parameter is set to true.',
})

export const MessageIdSchema = t.String({ example: '0000000A', description: 'Id of the request.' })

export const MessagesProviderSchema = t.String({
  example: 'whatsapp',
  description: 'Provider of the message.',
})

export const CsvMessagesInboundSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    currency: t.Optional(CurrencySchema),
    date_received: t.Optional(DateSchema),
    direction: t.Optional(DirectionSchema),
    from: t.Optional(FromSchema),
    message_body: t.Optional(MessageBodySchema),
    message_id: t.Optional(MessageIdSchema),
    provider: t.Optional(MessagesProviderSchema),
    to: t.Optional(ToSchema),
    total_price: t.Optional(TotalPriceSchema),
  },
  { description: 'Inbound Messages' },
)

export const DateFinalizedSchema = t.Date({
  example: '2019-06-28T15:30:00+0000',
  description: 'Date when the request was finalized.',
})

export const MessagesErrorCodeSchema = t.String({
  example: '1300',
  description: 'Error code of the message.',
})

export const LatencySchema = t.Integer({
  maximum: 9007199254740991,
  example: '42',
  description: 'Latency of the request in ms.',
})

export const MessagesStatusSchema = t.String({
  example: 'submitted',
  description: 'Status of the message.',
})

export const CsvMessagesOutboundSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    client_ref: t.Optional(ClientRefSchema),
    country: t.Optional(CountrySchema),
    country_name: t.Optional(CountryNameSchema),
    currency: t.Optional(CurrencySchema),
    date_finalized: t.Optional(DateFinalizedSchema),
    date_received: t.Optional(DateSchema),
    direction: t.Optional(DirectionSchema),
    error_code: t.Optional(MessagesErrorCodeSchema),
    from: t.Optional(FromSchema),
    latency: t.Optional(LatencySchema),
    message_body: t.Optional(MessageBodySchema),
    message_id: t.Optional(MessageIdSchema),
    provider: t.Optional(MessagesProviderSchema),
    status: t.Optional(MessagesStatusSchema),
    to: t.Optional(ToSchema),
    total_price: t.Optional(TotalPriceSchema),
  },
  { description: 'Outbound Messages' },
)

export const NiCountrySchema = t.String({
  example: 'mobile',
  description: 'Country of the looked up number.',
})

export const NiCountryNameSchema = t.String({
  example: 'mobile',
  description: 'Country name of the looked up number.',
})

export const NiFirstNameSchema = t.String({
  example: 'valid',
  description: 'First name of the owner of the looked up number.',
})

export const NiLastNameSchema = t.String({
  example: 'valid',
  description: 'Last name of the owner of the looked up number.',
})

export const NiNetworkSchema = t.String({
  example: '23415',
  description: 'Network of the looked up number.',
})

export const NiNetworkNameSchema = t.String({
  example: 'Vodafone Limited',
  description: 'Network name of the looked up number.',
})

export const NiNetworkTypeSchema = t.String({
  example: 'mobile',
  description: 'Network type of the looked up number.',
})

export const NiNumberSchema = t.String({
  example: 'HLR-LOOKUP',
  description: 'Number looked up for this request.',
})

export const NiPortedSchema = t.String({
  example: 'ported',
  description: 'Is the looked up number ported.',
})

export const NiProductTypeSchema = t.String({
  example: 'HLR-LOOKUP',
  description: 'Type of Number Insight request.',
})

export const NiReachableSchema = t.String({
  example: 'reachable',
  description: 'Is the looked up number reachable.',
})

export const NiResponseCodeSchema = t.String({
  example: '0',
  description: 'Response code of the Number Insight request.',
})

export const NiStatusSchema = t.String({
  example: 'Success',
  description: 'Status of the Number Insight request.',
})

export const NiValidSchema = t.String({
  example: 'valid',
  description: 'Is the looked up number valid.',
})

export const CsvNiSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    country: t.Optional(NiCountrySchema),
    country_name: t.Optional(NiCountryNameSchema),
    currency: t.Optional(CurrencySchema),
    date_received: t.Optional(DateSchema),
    first_name: t.Optional(NiFirstNameSchema),
    last_name: t.Optional(NiLastNameSchema),
    network: t.Optional(NiNetworkSchema),
    network_name: t.Optional(NiNetworkNameSchema),
    network_type: t.Optional(NiNetworkTypeSchema),
    number: t.Optional(NiNumberSchema),
    ported: t.Optional(NiPortedSchema),
    product_type: t.Optional(NiProductTypeSchema),
    reachable: t.Optional(NiReachableSchema),
    request_id: t.Optional(RequestIdSchema),
    response_code: t.Optional(NiResponseCodeSchema),
    status: t.Optional(NiStatusSchema),
    total_price: t.Optional(TotalPriceSchema),
    valid: t.Optional(NiValidSchema),
  },
  { description: 'Number Insight' },
)

export const NetworkNameSchema = t.String({
  example: 'Vodafone Limited',
  description: 'Name of the network used to send the request.',
})

export const CsvSmsInboundSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    country: t.Optional(CountrySchema),
    country_name: t.Optional(CountryNameSchema),
    currency: t.Optional(CurrencySchema),
    date_received: t.Optional(DateSchema),
    direction: t.Optional(DirectionSchema),
    from: t.Optional(FromSchema),
    message_body: t.Optional(MessageBodySchema),
    message_id: t.Optional(MessageIdSchema),
    network: t.Optional(NetworkSchema),
    network_name: t.Optional(NetworkNameSchema),
    to: t.Optional(ToSchema),
    total_price: t.Optional(PriceSchema),
  },
  { description: 'Inbound SMS' },
)

export const ErrorCodeSchema = t.String({ example: '0', description: 'Error code of the request.' })

export const ErrorCodeDescriptionSchema = t.String({
  example: 'Delivered',
  description: 'Description of the error code of the request.',
})

export const CsvSmsOutboundSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    client_ref: t.Optional(ClientRefSchema),
    country: t.Optional(CountrySchema),
    country_name: t.Optional(CountryNameSchema),
    currency: t.Optional(CurrencySchema),
    date_finalized: t.Optional(DateFinalizedSchema),
    date_received: t.Optional(DateSchema),
    direction: t.Optional(DirectionSchema),
    error_code: t.Optional(ErrorCodeSchema),
    error_code_description: t.Optional(ErrorCodeDescriptionSchema),
    from: t.Optional(FromSchema),
    latency: t.Optional(LatencySchema),
    message_body: t.Optional(MessageBodySchema),
    message_id: t.Optional(MessageIdSchema),
    network: t.Optional(NetworkSchema),
    network_name: t.Optional(NetworkNameSchema),
    status: t.Optional(SmsStatusSchema),
    to: t.Optional(ToSchema),
    total_price: t.Optional(PriceSchema),
  },
  { description: 'Outbound SMS' },
)

export const EstimatedPriceSchema = t.String({
  example: '0.042',
  description: 'Estimated price of the verify request.',
})

export const FirstEventDateSchema = t.Date({
  example: '2019-06-28T15:30:00+0000',
  description: 'Date of the first verify event.',
})

export const LastEventDateSchema = t.Date({
  example: '2019-06-28T15:30:00+0000',
  description: 'Date of the last verify event.',
})

export const LocaleSchema = t.String({ example: 'en-gb', description: 'Locale used for the TTS.' })

export const NumberTypeSchema = t.String({
  example: 'MOBILE',
  description: 'Type of phone number to which requests are sent.',
})

export const PricingModelSchema = t.String({
  example: '0',
  description: 'Pricing model used for this request.',
})

export const SmsEventCountSchema = t.Integer({
  maximum: 9007199254740991,
  example: '1',
  description: 'Number of sms sent for this verify request.',
})

export const TtsEventCountSchema = t.Integer({
  maximum: 9007199254740991,
  example: '1',
  description: 'Number of tts sent for this verify request.',
})

export const VerifyStatusSchema = t.String({
  example: 'SUCCESS',
  description: 'Status of the verify request.',
})

export const CsvVerifySchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    country: t.Optional(CountrySchema),
    country_name: t.Optional(CountryNameSchema),
    currency: t.Optional(CurrencySchema),
    date_finalized: t.Optional(DateFinalizedSchema),
    date_received: t.Optional(DateSchema),
    estimated_price: t.Optional(EstimatedPriceSchema),
    first_event_date: t.Optional(FirstEventDateSchema),
    from: t.Optional(FromSchema),
    last_event_date: t.Optional(LastEventDateSchema),
    locale: t.Optional(LocaleSchema),
    network: t.Optional(NetworkSchema),
    network_name: t.Optional(NetworkNameSchema),
    number_type: t.Optional(NumberTypeSchema),
    price: t.Optional(PriceSchema),
    pricing_model: t.Optional(PricingModelSchema),
    request_id: t.Optional(RequestIdSchema),
    sms_event_count: t.Optional(SmsEventCountSchema),
    to: t.Optional(ToSchema),
    tts_event_count: t.Optional(TtsEventCountSchema),
    verify_status: t.Optional(VerifyStatusSchema),
  },
  { description: 'Verify' },
)

export const VoiceStatusDescriptionSchema = t.String({
  example: 'The call was successful.',
  description: 'Description of the status of the call.',
})

export const CsvVoiceSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    call_id: t.Optional(RequestIdSchema),
    country: t.Optional(CountrySchema),
    country_name: t.Optional(CountryNameSchema),
    currency: t.Optional(CurrencySchema),
    date_end: t.Optional(CallEndDateSchema),
    date_start: t.Optional(CallStartDateSchema),
    direction: t.Optional(DirectionSchema),
    duration: t.Optional(DurationSchema),
    from: t.Optional(FromSchema),
    network: t.Optional(NetworkSchema),
    network_name: t.Optional(NetworkNameSchema),
    price: t.Optional(PriceSchema),
    status: t.Optional(VoiceStatusSchema),
    status_description: t.Optional(VoiceStatusDescriptionSchema),
    to: t.Optional(ToSchema),
    total_price: t.Optional(TotalPriceSchema),
  },
  { description: 'Voice Call' },
)

export const CsvWebsocketsSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    call_id: t.Optional(RequestIdSchema),
    currency: t.Optional(CurrencySchema),
    date_end: t.Optional(CallEndDateSchema),
    date_start: t.Optional(CallStartDateSchema),
    duration: t.Optional(DurationSchema),
    price: t.Optional(PriceSchema),
    status: t.Optional(WebsocketStatusSchema),
    total_price: t.Optional(TotalPriceSchema),
  },
  { description: 'WebSocket Call' },
)

export const FileIdSchema = t.String({
  example: 'aaaaaaaa-bbbb-cccc-dddd-0123456789ab',
  description: 'Id of the generated report file.',
})

export const IdsNotFoundSchema = t.String({
  example: '7b10a0c2-1a05-11eb-bad9-38f9d331649,7b1091b8-1a05-11eb-bad9-38f9d331493',
  description:
    'If you request multiple records using a comma-separated list of UUIDs, then the UUIDs of any records not found are listed in this field.',
})

export const InAppVoiceResponseCreateReportSchema = t.Intersect(
  [ReportResponseCreateReportSchema, InAppVoiceFieldsSchema],
  { description: 'In App Voice' },
)

export const InAppVoiceResponseGetReportSchema = t.Intersect(
  [ReportResponseSchema, InAppVoiceFieldsSchema],
  { description: 'In App Voice' },
)

export const InstanceSchema = t.String({ example: 'f94b4e56604e07e5e5ad5a7228618f81' })

export const JsonSmsInboundSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    country: t.Optional(CountrySchema),
    country_name: t.Optional(CountryNameSchema),
    currency: t.Optional(CurrencySchema),
    date_received: t.Optional(DateSchema),
    direction: t.Optional(t.Intersect([DirectionSchema, t.Unknown()])),
    from: t.Optional(FromSchema),
    message_id: t.Optional(MessageIdSchema),
    network: t.Optional(NetworkSchema),
    network_name: t.Optional(NetworkNameSchema),
    to: t.Optional(ToSchema),
    total_price: t.Optional(PriceSchema),
  },
  { description: 'Inbound SMS' },
)

export const JsonSmsInboundWithBodySchema = t.Intersect([
  JsonSmsInboundSchema,
  t.Object({ message_body: t.Optional(MessageBodySchema) }),
])

export const JsonSmsOutboundSchema = t.Object(
  {
    account_id: t.Optional(AccountIdSchema),
    client_ref: t.Optional(ClientRefSchema),
    concatenated: t.Optional(ConcatenatedSchema),
    country: t.Optional(CountrySchema),
    country_name: t.Optional(CountryNameSchema),
    currency: t.Optional(CurrencySchema),
    date_finalized: t.Optional(DateFinalizedSchema),
    date_received: t.Optional(DateSchema),
    direction: t.Optional(DirectionSchema),
    error_code: t.Optional(ErrorCodeSchema),
    error_code_description: t.Optional(ErrorCodeDescriptionSchema),
    from: t.Optional(FromSchema),
    latency: t.Optional(LatencySchema),
    message_id: t.Optional(MessageIdSchema),
    network: t.Optional(NetworkSchema),
    network_name: t.Optional(NetworkNameSchema),
    status: t.Optional(SmsStatusSchema),
    to: t.Optional(ToSchema),
    total_price: t.Optional(PriceSchema),
  },
  { description: 'Outbound SMS' },
)

export const JsonSmsOutboundWithBodySchema = t.Intersect([
  JsonSmsOutboundSchema,
  t.Object({ message_body: t.Optional(MessageBodySchema) }),
])

export const MessagesResponseCreateReportSchema = t.Intersect(
  [ReportResponseCreateReportSchema, MessagesFieldsSchema],
  { description: 'Messages' },
)

export const MessagesResponseGetReportSchema = t.Intersect(
  [ReportResponseSchema, MessagesFieldsSchema],
  { description: 'Messages' },
)

export const NumberInsightResponseCreateReportSchema = t.Intersect(
  [ReportResponseCreateReportSchema, NumberInsightFieldsSchema],
  { description: 'Number Insight' },
)

export const NumberInsightResponseGetReportSchema = t.Intersect(
  [ReportResponseSchema, NumberInsightFieldsSchema],
  { description: 'Number Insight' },
)

export const ReportResponseTopLevelSchema = t.Object({
  _links: t.Optional(
    t.Object({
      self: t.Optional(
        t.Object({
          href: t.Optional(
            t.String({
              example:
                'https://api.nexmo.com/v2/reports/records?product=SMS&direction=outbound&date_start=2020-03-05T13%3A00%3A00Z&date_end=2020-03-05T14%0A00%3A00Z&account_id=abcdef01',
            }),
          ),
        }),
      ),
    }),
  ),
  account_id: t.Optional(AccountIdSchema),
  currency: t.Optional(CurrencySchema),
  ids_not_found: t.Optional(IdsNotFoundSchema),
  price: t.Optional(PriceSchema),
  received_at: t.Optional(ReceiveTimeSchema),
  request_id: t.Optional(RequestIdSchema),
  request_status: t.Optional(RequestStatusSchema),
})

export const SmsResponseCreateReportSchema = t.Intersect(
  [ReportResponseCreateReportSchema, SmsFieldsSchema],
  { description: 'SMS' },
)

export const SmsResponseGetReportSchema = t.Intersect([ReportResponseSchema, SmsFieldsSchema], {
  description: 'SMS',
})

export const VerifyApiResponseCreateReportSchema = t.Intersect(
  [ReportResponseCreateReportSchema, VerifyApiFieldsSchema],
  { description: 'Verify' },
)

export const VerifyApiResponseGetReportSchema = t.Intersect(
  [ReportResponseSchema, VerifyApiFieldsSchema],
  { description: 'Verify' },
)

export const VoiceCallResponseCreateReportSchema = t.Intersect(
  [ReportResponseCreateReportSchema, VoiceCallFieldsSchema],
  { description: 'Voice Call' },
)

export const VoiceCallResponseGetReportSchema = t.Intersect(
  [ReportResponseSchema, VoiceCallFieldsSchema],
  { description: 'Voice Call' },
)

export const WebsocketCallResponseCreateReportSchema = t.Intersect(
  [ReportResponseCreateReportSchema, WebsocketCallFieldsSchema],
  { description: 'WebSocket Call' },
)

export const WebsocketCallResponseGetReportSchema = t.Intersect(
  [ReportResponseSchema, WebsocketCallFieldsSchema],
  { description: 'WebSocket Call' },
)
