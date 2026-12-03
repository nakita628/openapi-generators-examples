import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const AccountIdSchema = type('string').describe(
  'The account ID (API key) you wish to search for. This can differ from the API key in the authorization header because some accounts can request reports for other accounts, e.g. a primary account owner wants to create a report for one of its subaccounts.',
)

export type AccountId = typeof AccountIdSchema.infer

export const CallbackUrlSchema = type('string.url').describe(
  'URL to send a callback upon completion of the report. This POST callback contains the same information as the response to [Get status of report](/api/reports#get-report).',
)

export type CallbackUrl = typeof CallbackUrlSchema.infer

export const DateEndSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when report should end.  It is exclusive, i.e. the provided value is strictly greater than the value in the field `date_received` in the CDR. <br>If unspecified, defaults to the current time.\n',
)

export type DateEnd = typeof DateEndSchema.infer

export const DateStartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when reports  should begin. It filters on the time the API call was received by Vonage and corresponds to the field `date_received` (`date_start` for Voice) in the report file. It is inclusive, i.e. the provided value is less than or equal to the value in the field `date_received` (`date_start` for Voice) in the CDR.<br>If unspecified, defaults  to seven days ago.\n',
)

export type DateStart = typeof DateStartSchema.infer

export const IncludeSubaccountsSchema = type('true | false').describe(
  'Whether to include subaccounts or not.',
)

export type IncludeSubaccounts = typeof IncludeSubaccountsSchema.infer

export const ProductSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type Product = typeof ProductSchema.infer

export const ReportRequestSchema = type({
  account_id: AccountIdSchema,
  'callback_url?': CallbackUrlSchema,
  'date_end?': DateEndSchema,
  'date_start?': DateStartSchema,
  'include_subaccounts?': IncludeSubaccountsSchema,
  product: ProductSchema,
})

export type ReportRequest = typeof ReportRequestSchema.infer

export const DirectionSchema = type("'inbound' | 'outbound'").describe(
  'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
)

export type Direction = typeof DirectionSchema.infer

export const FromSchema = type('string').describe('Request from this number.')

export type From = typeof FromSchema.infer

export const ProductAsrSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductAsr = typeof ProductAsrSchema.infer

export const AsrStatusSchema = type("'ok' | 'error'").describe(
  'Search only for ASR with corresponding status.',
)

export type AsrStatus = typeof AsrStatusSchema.infer

export const ToSchema = type('string').describe('Request to this number.')

export type To = typeof ToSchema.infer

export const AsrFieldsSchema = type({
  'direction?': DirectionSchema,
  'from?': FromSchema,
  'product?': ProductAsrSchema,
  'status?': AsrStatusSchema,
  'to?': ToSchema,
}).describe('ASR')

export type AsrFields = typeof AsrFieldsSchema.infer

export const ASRSchema = type(ReportRequestSchema).and(AsrFieldsSchema).describe('ASR')

export type ASR = typeof ASRSchema.infer

export const ConversationIdSchema = type('string').describe(
  'Search only for events sent to this particular Conversation. This should include the "CON-" prefix.',
)

export type ConversationId = typeof ConversationIdSchema.infer

export const ProductConversationsSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductConversations = typeof ProductConversationsSchema.infer

export const StatusSchema = type('string').describe(
  'Search only for conversation events with the specified event status.',
)

export type Status = typeof StatusSchema.infer

export const ConversationsFieldsSchema = type({
  'conversation_id?': ConversationIdSchema,
  'product?': ProductConversationsSchema,
  'status?': StatusSchema,
}).describe('Conversations')

export type ConversationsFields = typeof ConversationsFieldsSchema.infer

export const CONVERSATIONSSchema = type(ReportRequestSchema)
  .and(ConversationsFieldsSchema)
  .describe('Conversations')

export type CONVERSATIONS = typeof CONVERSATIONSSchema.infer

export const CallConversationIdSchema = type('string').describe(
  'Search only for In App Voive calls attached to this particular Conversation. This should include the "CON-" prefix.',
)

export type CallConversationId = typeof CallConversationIdSchema.infer

export const ProductInAppVoiceSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductInAppVoice = typeof ProductInAppVoiceSchema.infer

export const InAppVoiceFieldsSchema = type({
  'conversation_id?': CallConversationIdSchema,
  'product?': ProductInAppVoiceSchema,
}).describe('In App Voice')

export type InAppVoiceFields = typeof InAppVoiceFieldsSchema.infer

export const INAPPVOICESchema = type(ReportRequestSchema)
  .and(InAppVoiceFieldsSchema)
  .describe('In App Voice')

export type INAPPVOICE = typeof INAPPVOICESchema.infer

export const IdSchema = type('string').describe('Search only messages with the specified uuid.')

export type Id = typeof IdSchema.infer

export const IncludeMessageSchema = type('boolean').describe(
  'Include the text of messages in the report.',
)

export type IncludeMessage = typeof IncludeMessageSchema.infer

export const ProductMessagesSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductMessages = typeof ProductMessagesSchema.infer

export const MessagesFieldsSchema = type({
  direction: DirectionSchema,
  'from?': FromSchema,
  'id?': IdSchema,
  'include_message?': IncludeMessageSchema,
  product: ProductMessagesSchema,
  'to?': ToSchema,
  account_id: 'unknown',
}).describe('Messages')

export type MessagesFields = typeof MessagesFieldsSchema.infer

export const MESSAGESSchema = type(ReportRequestSchema)
  .and(MessagesFieldsSchema)
  .describe('Messages')

export type MESSAGES = typeof MESSAGESSchema.infer

export const NetworkSchema = type('string').describe('Network used to send the request.')

export type Network = typeof NetworkSchema.infer

export const NumberSchema = type('string').describe('Search only request for the target number.')

export type Number = typeof NumberSchema.infer

export const ProductNiSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductNi = typeof ProductNiSchema.infer

export const NumberInsightFieldsSchema = type({
  'network?': NetworkSchema,
  'number?': NumberSchema,
  'product?': ProductNiSchema,
}).describe('Number Insight')

export type NumberInsightFields = typeof NumberInsightFieldsSchema.infer

export const NUMBERINSIGHTSchema = type(ReportRequestSchema)
  .and(NumberInsightFieldsSchema)
  .describe('Number Insight')

export type NUMBERINSIGHT = typeof NUMBERINSIGHTSchema.infer

export const AccountRefSchema = type('string')
  .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'))
  .describe('Search for messages with this `account_ref`.')

export type AccountRef = typeof AccountRefSchema.infer

export const ClientRefSchema = type('string')
  .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'))
  .describe('Search for messages with this `client_ref`.')

export type ClientRef = typeof ClientRefSchema.infer

export const ProductSmsSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductSms = typeof ProductSmsSchema.infer

export const ShowConcatenatedSchema = type('boolean').describe(
  'Indicates whether the SMS was split up into multiple parts (due to its length).',
)

export type ShowConcatenated = typeof ShowConcatenatedSchema.infer

export const SmsStatusSchema = type(
  "'delivered' | 'expired' | 'failed' | 'rejected' | 'accepted' | 'buffered' | 'unknown'",
).describe('Search only for sms with the corresponding status.')

export type SmsStatus = typeof SmsStatusSchema.infer

export const SmsFieldsSchema = type({
  'account_ref?': AccountRefSchema,
  'client_ref?': ClientRefSchema,
  direction: DirectionSchema,
  'from?': FromSchema,
  'include_message?': IncludeMessageSchema,
  'network?': NetworkSchema,
  product: ProductSmsSchema,
  'show_concatenated?': ShowConcatenatedSchema,
  'status?': SmsStatusSchema,
  'to?': ToSchema,
  account_id: 'unknown',
}).describe('SMS')

export type SmsFields = typeof SmsFieldsSchema.infer

export const SMSSchema = type(ReportRequestSchema).and(SmsFieldsSchema).describe('SMS')

export type SMS = typeof SMSSchema.infer

export const ProductVerifySchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductVerify = typeof ProductVerifySchema.infer

export const VerifyApiFieldsSchema = type({
  'network?': NetworkSchema,
  'product?': ProductVerifySchema,
  'to?': ToSchema,
}).describe('Verify')

export type VerifyApiFields = typeof VerifyApiFieldsSchema.infer

export const VERIFYAPISchema = type(ReportRequestSchema)
  .and(VerifyApiFieldsSchema)
  .describe('Verify')

export type VERIFYAPI = typeof VERIFYAPISchema.infer

export const ProductVoiceSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductVoice = typeof ProductVoiceSchema.infer

export const VoiceStatusSchema = type("'answered' | 'machine' | 'error' | 'failed'").describe(
  'Search only for voice call with the corresponding status.',
)

export type VoiceStatus = typeof VoiceStatusSchema.infer

export const VoiceCallFieldsSchema = type({
  'direction?': DirectionSchema,
  'from?': FromSchema,
  'network?': NetworkSchema,
  'product?': ProductVoiceSchema,
  'status?': VoiceStatusSchema,
  'to?': ToSchema,
}).describe('Voice Call')

export type VoiceCallFields = typeof VoiceCallFieldsSchema.infer

export const VOICECALLSchema = type(ReportRequestSchema)
  .and(VoiceCallFieldsSchema)
  .describe('Voice Call')

export type VOICECALL = typeof VOICECALLSchema.infer

export const ProductWebsocketSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductWebsocket = typeof ProductWebsocketSchema.infer

export const WebsocketStatusSchema = type('string').describe(
  'Search only for WebSocket call with corresponding status.',
)

export type WebsocketStatus = typeof WebsocketStatusSchema.infer

export const WebsocketCallFieldsSchema = type({
  'product?': ProductWebsocketSchema,
  'status?': WebsocketStatusSchema,
}).describe('WebSocket Call')

export type WebsocketCallFields = typeof WebsocketCallFieldsSchema.infer

export const WEBSOCKETCALLSchema = type(ReportRequestSchema)
  .and(WebsocketCallFieldsSchema)
  .describe('WebSocket Call')

export type WEBSOCKETCALL = typeof WEBSOCKETCALLSchema.infer

export const LinksSchema = type({
  'download_report?': type({
    'href?': type('string.url').describe('URL pointing to the generated report.'),
  }),
  'self?': type({ 'href?': type('string.url').describe('URI of this document.') }),
})

export type Links = typeof LinksSchema.infer

export const LinksCreateReportSchema = type({
  'self?': type({ 'href?': type('string.url').describe('URI of this document.') }),
})

export type LinksCreateReport = typeof LinksCreateReportSchema.infer

export const ApplicationIdSchema = type('string').describe(
  'Search only for requests attached to a particular Application ID.',
)

export type ApplicationId = typeof ApplicationIdSchema.infer

export const ReceiveTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Time at which the report request was received by the service.')

export type ReceiveTime = typeof ReceiveTimeSchema.infer

export const RequestIdSchema = type('string').describe('UUID of the request.')

export type RequestId = typeof RequestIdSchema.infer

export const RequestStatusCreateReportSchema = type(
  "'PENDING' | 'PROCESSING' | 'SUCCESS' | 'ABORTED' | 'FAILED' | 'TRUNCATED'",
).describe('Status of the request.')

export type RequestStatusCreateReport = typeof RequestStatusCreateReportSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Time at which the report processing of the report has started.')

export type StartTime = typeof StartTimeSchema.infer

export const ReportResponseCreateReportSchema = type({
  '_links?': LinksCreateReportSchema,
  'account_id?': AccountIdSchema,
  'callback_url?': CallbackUrlSchema,
  'date_end?': DateEndSchema,
  'date_start?': DateStartSchema,
  'include_subaccounts?': IncludeSubaccountsSchema,
  'product?': ProductSchema,
  'receive_time?': ReceiveTimeSchema,
  'request_id?': RequestIdSchema,
  'request_status?': RequestStatusCreateReportSchema,
  'start_time?': StartTimeSchema,
})

export type ReportResponseCreateReport = typeof ReportResponseCreateReportSchema.infer

export const AsrResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(AsrFieldsSchema)
  .describe('ASR')

export type AsrResponseCreateReport = typeof AsrResponseCreateReportSchema.infer

export const ItemsCountSchema = type('number.integer').describe(
  'The number of rows in the resulting file (when report has been completed).',
)

export type ItemsCount = typeof ItemsCountSchema.infer

export const RequestStatusSchema = type(
  "'PENDING' | 'PROCESSING' | 'SUCCESS' | 'ABORTED' | 'FAILED' | 'TRUNCATED'",
).describe('Status of the request.')

export type RequestStatus = typeof RequestStatusSchema.infer

export const ReportResponseSchema = type({
  '_links?': LinksSchema,
  'account_id?': AccountIdSchema,
  'callback_url?': CallbackUrlSchema,
  'date_end?': DateEndSchema,
  'date_start?': DateStartSchema,
  'include_subaccounts?': IncludeSubaccountsSchema,
  'items_count?': ItemsCountSchema,
  'product?': ProductSchema,
  'receive_time?': ReceiveTimeSchema,
  'request_id?': RequestIdSchema,
  'request_status?': RequestStatusSchema,
  'start_time?': StartTimeSchema,
})

export type ReportResponse = typeof ReportResponseSchema.infer

export const AsrResponseGetReportSchema = type(ReportResponseSchema)
  .and(AsrFieldsSchema)
  .describe('ASR')

export type AsrResponseGetReport = typeof AsrResponseGetReportSchema.infer

export const AsrStatusDescriptionSchema = type('string').describe('ASR error message.')

export type AsrStatusDescription = typeof AsrStatusDescriptionSchema.infer

export const CallEndDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the end of the call.')

export type CallEndDate = typeof CallEndDateSchema.infer

export const CallStartDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the start of the call.')

export type CallStartDate = typeof CallStartDateSchema.infer

export const CdrIdSchema = type('string').describe('Id of the related CDR.')

export type CdrId = typeof CdrIdSchema.infer

export const ConcatenatedSchema = type('boolean').describe(
  'Whether the SMS was split up into multiple parts (due to its length).',
)

export type Concatenated = typeof ConcatenatedSchema.infer

export const ConversationUserIdSchema = type('string').describe('User id in the conversation.')

export type ConversationUserId = typeof ConversationUserIdSchema.infer

export const ConversationsResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(ConversationsFieldsSchema)
  .describe('Conversations')

export type ConversationsResponseCreateReport = typeof ConversationsResponseCreateReportSchema.infer

export const ConversationsResponseGetReportSchema = type(ReportResponseSchema)
  .and(ConversationsFieldsSchema)
  .describe('Conversations')

export type ConversationsResponseGetReport = typeof ConversationsResponseGetReportSchema.infer

export const CountrySchema = type('string').describe('Country where the request was sent.')

export type Country = typeof CountrySchema.infer

export const CountryNameSchema = type('string').describe('Country name where the request was sent.')

export type CountryName = typeof CountryNameSchema.infer

export const CreationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date the event was created.')

export type CreationDate = typeof CreationDateSchema.infer

export const CurrencySchema = type('string').describe('Currency of the price of the request.')

export type Currency = typeof CurrencySchema.infer

export const DurationSchema = type('number.integer').describe('Duration of the call in seconds.')

export type Duration = typeof DurationSchema.infer

export const PriceSchema = type('number').describe('Price of the request.')

export type Price = typeof PriceSchema.infer

export const TotalPriceSchema = type('number').describe('Total price of the request.')

export type TotalPrice = typeof TotalPriceSchema.infer

export const CsvAsrSchema = type({
  'account_id?': AccountIdSchema,
  'call_date_start?': CallStartDateSchema,
  'call_id?': RequestIdSchema,
  'currency?': CurrencySchema,
  'date_end?': CallEndDateSchema,
  'date_start?': CallStartDateSchema,
  'direction?': DirectionSchema,
  'duration?': DurationSchema,
  'from?': FromSchema,
  'price?': PriceSchema,
  'status?': AsrStatusSchema,
  'status_description?': AsrStatusDescriptionSchema,
  'to?': ToSchema,
  'total_price?': TotalPriceSchema,
}).describe('ASR')

export type CsvAsr = typeof CsvAsrSchema.infer

export const CsvConversationsSchema = type({
  'account_id?': AccountIdSchema,
  'application_id?': ApplicationIdSchema,
  'client_ref?': ClientRefSchema,
  'conversation_id?': ConversationIdSchema,
  'creation_date?': CreationDateSchema,
  'currency?': CurrencySchema,
  'id?': CdrIdSchema,
  'price?': PriceSchema,
  'request_id?': RequestIdSchema,
  'total_price?': TotalPriceSchema,
  'user_id?': ConversationUserIdSchema,
}).describe('Conversations')

export type CsvConversations = typeof CsvConversationsSchema.infer

export const IpVoiceLegIdSchema = type('string').describe('Id of the call leg.')

export type IpVoiceLegId = typeof IpVoiceLegIdSchema.infer

export const IpVoiceStatusSchema = type('string').describe(
  'Status of the termination of the In-App call.',
)

export type IpVoiceStatus = typeof IpVoiceStatusSchema.infer

export const CsvInAppVoiceSchema = type({
  'account_id?': AccountIdSchema,
  'application_id?': ApplicationIdSchema,
  'client_ref?': ClientRefSchema,
  'conversation_id?': ConversationIdSchema,
  'currency?': CurrencySchema,
  'date_end?': CallEndDateSchema,
  'date_start?': CallStartDateSchema,
  'duration?': DurationSchema,
  'id?': CdrIdSchema,
  'leg_id?': IpVoiceLegIdSchema,
  'price?': PriceSchema,
  'request_id?': RequestIdSchema,
  'status?': IpVoiceStatusSchema,
  'total_price?': TotalPriceSchema,
  'user_id?': ConversationUserIdSchema,
}).describe('In App Voice')

export type CsvInAppVoice = typeof CsvInAppVoiceSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the request.')

export type Date = typeof DateSchema.infer

export const MessageBodySchema = type('string').describe(
  'Body of the message sent. Only present if include_message parameter is set to true.',
)

export type MessageBody = typeof MessageBodySchema.infer

export const MessageIdSchema = type('string').describe('Id of the request.')

export type MessageId = typeof MessageIdSchema.infer

export const MessagesProviderSchema = type('string').describe('Provider of the message.')

export type MessagesProvider = typeof MessagesProviderSchema.infer

export const CsvMessagesInboundSchema = type({
  'account_id?': AccountIdSchema,
  'currency?': CurrencySchema,
  'date_received?': DateSchema,
  'direction?': DirectionSchema,
  'from?': FromSchema,
  'message_body?': MessageBodySchema,
  'message_id?': MessageIdSchema,
  'provider?': MessagesProviderSchema,
  'to?': ToSchema,
  'total_price?': TotalPriceSchema,
}).describe('Inbound Messages')

export type CsvMessagesInbound = typeof CsvMessagesInboundSchema.infer

export const DateFinalizedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date when the request was finalized.')

export type DateFinalized = typeof DateFinalizedSchema.infer

export const MessagesErrorCodeSchema = type('string').describe('Error code of the message.')

export type MessagesErrorCode = typeof MessagesErrorCodeSchema.infer

export const LatencySchema = type('number.integer').describe('Latency of the request in ms.')

export type Latency = typeof LatencySchema.infer

export const MessagesStatusSchema = type('string').describe('Status of the message.')

export type MessagesStatus = typeof MessagesStatusSchema.infer

export const CsvMessagesOutboundSchema = type({
  'account_id?': AccountIdSchema,
  'client_ref?': ClientRefSchema,
  'country?': CountrySchema,
  'country_name?': CountryNameSchema,
  'currency?': CurrencySchema,
  'date_finalized?': DateFinalizedSchema,
  'date_received?': DateSchema,
  'direction?': DirectionSchema,
  'error_code?': MessagesErrorCodeSchema,
  'from?': FromSchema,
  'latency?': LatencySchema,
  'message_body?': MessageBodySchema,
  'message_id?': MessageIdSchema,
  'provider?': MessagesProviderSchema,
  'status?': MessagesStatusSchema,
  'to?': ToSchema,
  'total_price?': TotalPriceSchema,
}).describe('Outbound Messages')

export type CsvMessagesOutbound = typeof CsvMessagesOutboundSchema.infer

export const NiCountrySchema = type('string').describe('Country of the looked up number.')

export type NiCountry = typeof NiCountrySchema.infer

export const NiCountryNameSchema = type('string').describe('Country name of the looked up number.')

export type NiCountryName = typeof NiCountryNameSchema.infer

export const NiFirstNameSchema = type('string').describe(
  'First name of the owner of the looked up number.',
)

export type NiFirstName = typeof NiFirstNameSchema.infer

export const NiLastNameSchema = type('string').describe(
  'Last name of the owner of the looked up number.',
)

export type NiLastName = typeof NiLastNameSchema.infer

export const NiNetworkSchema = type('string').describe('Network of the looked up number.')

export type NiNetwork = typeof NiNetworkSchema.infer

export const NiNetworkNameSchema = type('string').describe('Network name of the looked up number.')

export type NiNetworkName = typeof NiNetworkNameSchema.infer

export const NiNetworkTypeSchema = type('string').describe('Network type of the looked up number.')

export type NiNetworkType = typeof NiNetworkTypeSchema.infer

export const NiNumberSchema = type('string').describe('Number looked up for this request.')

export type NiNumber = typeof NiNumberSchema.infer

export const NiPortedSchema = type('string').describe('Is the looked up number ported.')

export type NiPorted = typeof NiPortedSchema.infer

export const NiProductTypeSchema = type('string').describe('Type of Number Insight request.')

export type NiProductType = typeof NiProductTypeSchema.infer

export const NiReachableSchema = type('string').describe('Is the looked up number reachable.')

export type NiReachable = typeof NiReachableSchema.infer

export const NiResponseCodeSchema = type('string').describe(
  'Response code of the Number Insight request.',
)

export type NiResponseCode = typeof NiResponseCodeSchema.infer

export const NiStatusSchema = type('string').describe('Status of the Number Insight request.')

export type NiStatus = typeof NiStatusSchema.infer

export const NiValidSchema = type('string').describe('Is the looked up number valid.')

export type NiValid = typeof NiValidSchema.infer

export const CsvNiSchema = type({
  'account_id?': AccountIdSchema,
  'country?': NiCountrySchema,
  'country_name?': NiCountryNameSchema,
  'currency?': CurrencySchema,
  'date_received?': DateSchema,
  'first_name?': NiFirstNameSchema,
  'last_name?': NiLastNameSchema,
  'network?': NiNetworkSchema,
  'network_name?': NiNetworkNameSchema,
  'network_type?': NiNetworkTypeSchema,
  'number?': NiNumberSchema,
  'ported?': NiPortedSchema,
  'product_type?': NiProductTypeSchema,
  'reachable?': NiReachableSchema,
  'request_id?': RequestIdSchema,
  'response_code?': NiResponseCodeSchema,
  'status?': NiStatusSchema,
  'total_price?': TotalPriceSchema,
  'valid?': NiValidSchema,
}).describe('Number Insight')

export type CsvNi = typeof CsvNiSchema.infer

export const NetworkNameSchema = type('string').describe(
  'Name of the network used to send the request.',
)

export type NetworkName = typeof NetworkNameSchema.infer

export const CsvSmsInboundSchema = type({
  'account_id?': AccountIdSchema,
  'country?': CountrySchema,
  'country_name?': CountryNameSchema,
  'currency?': CurrencySchema,
  'date_received?': DateSchema,
  'direction?': DirectionSchema,
  'from?': FromSchema,
  'message_body?': MessageBodySchema,
  'message_id?': MessageIdSchema,
  'network?': NetworkSchema,
  'network_name?': NetworkNameSchema,
  'to?': ToSchema,
  'total_price?': PriceSchema,
}).describe('Inbound SMS')

export type CsvSmsInbound = typeof CsvSmsInboundSchema.infer

export const ErrorCodeSchema = type('string').describe('Error code of the request.')

export type ErrorCode = typeof ErrorCodeSchema.infer

export const ErrorCodeDescriptionSchema = type('string').describe(
  'Description of the error code of the request.',
)

export type ErrorCodeDescription = typeof ErrorCodeDescriptionSchema.infer

export const CsvSmsOutboundSchema = type({
  'account_id?': AccountIdSchema,
  'client_ref?': ClientRefSchema,
  'country?': CountrySchema,
  'country_name?': CountryNameSchema,
  'currency?': CurrencySchema,
  'date_finalized?': DateFinalizedSchema,
  'date_received?': DateSchema,
  'direction?': DirectionSchema,
  'error_code?': ErrorCodeSchema,
  'error_code_description?': ErrorCodeDescriptionSchema,
  'from?': FromSchema,
  'latency?': LatencySchema,
  'message_body?': MessageBodySchema,
  'message_id?': MessageIdSchema,
  'network?': NetworkSchema,
  'network_name?': NetworkNameSchema,
  'status?': SmsStatusSchema,
  'to?': ToSchema,
  'total_price?': PriceSchema,
}).describe('Outbound SMS')

export type CsvSmsOutbound = typeof CsvSmsOutboundSchema.infer

export const EstimatedPriceSchema = type('string').describe(
  'Estimated price of the verify request.',
)

export type EstimatedPrice = typeof EstimatedPriceSchema.infer

export const FirstEventDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the first verify event.')

export type FirstEventDate = typeof FirstEventDateSchema.infer

export const LastEventDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the last verify event.')

export type LastEventDate = typeof LastEventDateSchema.infer

export const LocaleSchema = type('string').describe('Locale used for the TTS.')

export type Locale = typeof LocaleSchema.infer

export const NumberTypeSchema = type('string').describe(
  'Type of phone number to which requests are sent.',
)

export type NumberType = typeof NumberTypeSchema.infer

export const PricingModelSchema = type('string').describe('Pricing model used for this request.')

export type PricingModel = typeof PricingModelSchema.infer

export const SmsEventCountSchema = type('number.integer').describe(
  'Number of sms sent for this verify request.',
)

export type SmsEventCount = typeof SmsEventCountSchema.infer

export const TtsEventCountSchema = type('number.integer').describe(
  'Number of tts sent for this verify request.',
)

export type TtsEventCount = typeof TtsEventCountSchema.infer

export const VerifyStatusSchema = type('string').describe('Status of the verify request.')

export type VerifyStatus = typeof VerifyStatusSchema.infer

export const CsvVerifySchema = type({
  'account_id?': AccountIdSchema,
  'country?': CountrySchema,
  'country_name?': CountryNameSchema,
  'currency?': CurrencySchema,
  'date_finalized?': DateFinalizedSchema,
  'date_received?': DateSchema,
  'estimated_price?': EstimatedPriceSchema,
  'first_event_date?': FirstEventDateSchema,
  'from?': FromSchema,
  'last_event_date?': LastEventDateSchema,
  'locale?': LocaleSchema,
  'network?': NetworkSchema,
  'network_name?': NetworkNameSchema,
  'number_type?': NumberTypeSchema,
  'price?': PriceSchema,
  'pricing_model?': PricingModelSchema,
  'request_id?': RequestIdSchema,
  'sms_event_count?': SmsEventCountSchema,
  'to?': ToSchema,
  'tts_event_count?': TtsEventCountSchema,
  'verify_status?': VerifyStatusSchema,
}).describe('Verify')

export type CsvVerify = typeof CsvVerifySchema.infer

export const VoiceStatusDescriptionSchema = type('string').describe(
  'Description of the status of the call.',
)

export type VoiceStatusDescription = typeof VoiceStatusDescriptionSchema.infer

export const CsvVoiceSchema = type({
  'account_id?': AccountIdSchema,
  'call_id?': RequestIdSchema,
  'country?': CountrySchema,
  'country_name?': CountryNameSchema,
  'currency?': CurrencySchema,
  'date_end?': CallEndDateSchema,
  'date_start?': CallStartDateSchema,
  'direction?': DirectionSchema,
  'duration?': DurationSchema,
  'from?': FromSchema,
  'network?': NetworkSchema,
  'network_name?': NetworkNameSchema,
  'price?': PriceSchema,
  'status?': VoiceStatusSchema,
  'status_description?': VoiceStatusDescriptionSchema,
  'to?': ToSchema,
  'total_price?': TotalPriceSchema,
}).describe('Voice Call')

export type CsvVoice = typeof CsvVoiceSchema.infer

export const CsvWebsocketsSchema = type({
  'account_id?': AccountIdSchema,
  'call_id?': RequestIdSchema,
  'currency?': CurrencySchema,
  'date_end?': CallEndDateSchema,
  'date_start?': CallStartDateSchema,
  'duration?': DurationSchema,
  'price?': PriceSchema,
  'status?': WebsocketStatusSchema,
  'total_price?': TotalPriceSchema,
}).describe('WebSocket Call')

export type CsvWebsockets = typeof CsvWebsocketsSchema.infer

export const FileIdSchema = type('string').describe('Id of the generated report file.')

export type FileId = typeof FileIdSchema.infer

export const IdsNotFoundSchema = type('string').describe(
  'If you request multiple records using a comma-separated list of UUIDs, then the UUIDs of any records not found are listed in this field.',
)

export type IdsNotFound = typeof IdsNotFoundSchema.infer

export const InAppVoiceResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(InAppVoiceFieldsSchema)
  .describe('In App Voice')

export type InAppVoiceResponseCreateReport = typeof InAppVoiceResponseCreateReportSchema.infer

export const InAppVoiceResponseGetReportSchema = type(ReportResponseSchema)
  .and(InAppVoiceFieldsSchema)
  .describe('In App Voice')

export type InAppVoiceResponseGetReport = typeof InAppVoiceResponseGetReportSchema.infer

export const InstanceSchema = type('string')

export type Instance = typeof InstanceSchema.infer

export const JsonSmsInboundSchema = type({
  'account_id?': AccountIdSchema,
  'country?': CountrySchema,
  'country_name?': CountryNameSchema,
  'currency?': CurrencySchema,
  'date_received?': DateSchema,
  'direction?': type(DirectionSchema).and('unknown'),
  'from?': FromSchema,
  'message_id?': MessageIdSchema,
  'network?': NetworkSchema,
  'network_name?': NetworkNameSchema,
  'to?': ToSchema,
  'total_price?': PriceSchema,
}).describe('Inbound SMS')

export type JsonSmsInbound = typeof JsonSmsInboundSchema.infer

export const JsonSmsInboundWithBodySchema = type(JsonSmsInboundSchema).and(
  type({ 'message_body?': MessageBodySchema }),
)

export type JsonSmsInboundWithBody = typeof JsonSmsInboundWithBodySchema.infer

export const JsonSmsOutboundSchema = type({
  'account_id?': AccountIdSchema,
  'client_ref?': ClientRefSchema,
  'concatenated?': ConcatenatedSchema,
  'country?': CountrySchema,
  'country_name?': CountryNameSchema,
  'currency?': CurrencySchema,
  'date_finalized?': DateFinalizedSchema,
  'date_received?': DateSchema,
  'direction?': DirectionSchema,
  'error_code?': ErrorCodeSchema,
  'error_code_description?': ErrorCodeDescriptionSchema,
  'from?': FromSchema,
  'latency?': LatencySchema,
  'message_id?': MessageIdSchema,
  'network?': NetworkSchema,
  'network_name?': NetworkNameSchema,
  'status?': SmsStatusSchema,
  'to?': ToSchema,
  'total_price?': PriceSchema,
}).describe('Outbound SMS')

export type JsonSmsOutbound = typeof JsonSmsOutboundSchema.infer

export const JsonSmsOutboundWithBodySchema = type(JsonSmsOutboundSchema).and(
  type({ 'message_body?': MessageBodySchema }),
)

export type JsonSmsOutboundWithBody = typeof JsonSmsOutboundWithBodySchema.infer

export const MessagesResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(MessagesFieldsSchema)
  .describe('Messages')

export type MessagesResponseCreateReport = typeof MessagesResponseCreateReportSchema.infer

export const MessagesResponseGetReportSchema = type(ReportResponseSchema)
  .and(MessagesFieldsSchema)
  .describe('Messages')

export type MessagesResponseGetReport = typeof MessagesResponseGetReportSchema.infer

export const NumberInsightResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(NumberInsightFieldsSchema)
  .describe('Number Insight')

export type NumberInsightResponseCreateReport = typeof NumberInsightResponseCreateReportSchema.infer

export const NumberInsightResponseGetReportSchema = type(ReportResponseSchema)
  .and(NumberInsightFieldsSchema)
  .describe('Number Insight')

export type NumberInsightResponseGetReport = typeof NumberInsightResponseGetReportSchema.infer

export const ReportResponseTopLevelSchema = type({
  '_links?': type({ 'self?': type({ 'href?': 'string' }) }),
  'account_id?': AccountIdSchema,
  'currency?': CurrencySchema,
  'ids_not_found?': IdsNotFoundSchema,
  'price?': PriceSchema,
  'received_at?': ReceiveTimeSchema,
  'request_id?': RequestIdSchema,
  'request_status?': RequestStatusSchema,
})

export type ReportResponseTopLevel = typeof ReportResponseTopLevelSchema.infer

export const SmsResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(SmsFieldsSchema)
  .describe('SMS')

export type SmsResponseCreateReport = typeof SmsResponseCreateReportSchema.infer

export const SmsResponseGetReportSchema = type(ReportResponseSchema)
  .and(SmsFieldsSchema)
  .describe('SMS')

export type SmsResponseGetReport = typeof SmsResponseGetReportSchema.infer

export const VerifyApiResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(VerifyApiFieldsSchema)
  .describe('Verify')

export type VerifyApiResponseCreateReport = typeof VerifyApiResponseCreateReportSchema.infer

export const VerifyApiResponseGetReportSchema = type(ReportResponseSchema)
  .and(VerifyApiFieldsSchema)
  .describe('Verify')

export type VerifyApiResponseGetReport = typeof VerifyApiResponseGetReportSchema.infer

export const VoiceCallResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(VoiceCallFieldsSchema)
  .describe('Voice Call')

export type VoiceCallResponseCreateReport = typeof VoiceCallResponseCreateReportSchema.infer

export const VoiceCallResponseGetReportSchema = type(ReportResponseSchema)
  .and(VoiceCallFieldsSchema)
  .describe('Voice Call')

export type VoiceCallResponseGetReport = typeof VoiceCallResponseGetReportSchema.infer

export const WebsocketCallResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(WebsocketCallFieldsSchema)
  .describe('WebSocket Call')

export type WebsocketCallResponseCreateReport = typeof WebsocketCallResponseCreateReportSchema.infer

export const WebsocketCallResponseGetReportSchema = type(ReportResponseSchema)
  .and(WebsocketCallFieldsSchema)
  .describe('WebSocket Call')

export type WebsocketCallResponseGetReport = typeof WebsocketCallResponseGetReportSchema.infer

export const AccountIdParamsSchema = type('string').narrow(
  (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
)

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const _401Response = {
  content: {
    'application/json': {
      schema: type({
        'detail?': 'string',
        'instance?': 'string',
        'title?': 'string',
        'type?': 'string',
      }),
    },
  },
  description: 'Unauthorized',
}
export const _403Response = {
  content: {
    'application/json': {
      schema: type({
        'detail?': 'string',
        'instance?': 'string',
        'title?': 'string',
        'type?': 'string',
      }),
    },
  },
  description: 'Forbidden',
}
export const _404Response = {
  content: {
    'application/json': {
      schema: type({
        'detail?': 'string',
        'instance?': 'string',
        'title?': 'string',
        'type?': 'string',
      }),
    },
  },
  description: 'Not found',
}
export const _409Response = {
  content: {
    'application/json': {
      schema: type({
        'detail?': 'string',
        'instance?': 'string',
        'title?': 'string',
        'type?': 'string',
      }),
    },
  },
  description: 'Invalid Abort Operation',
}
export const _422Response = {
  content: {
    'application/json': {
      schema: type({
        'detail?': 'string',
        'instance?': 'string',
        'title?': 'string',
        'type?': 'string',
      }),
    },
  },
  description: 'Unprocessable entity',
}
export const _400JsonResponse = {
  content: {
    'application/json': {
      schema: type({
        'detail?': 'string',
        'instance?': 'string',
        'title?': 'string',
        'type?': 'string',
      }),
    },
  },
  description: 'Bad Request',
}
export const _400ParamsResponse = {
  content: {
    'application/json': {
      schema: type({
        'detail?': 'string',
        'instance?': 'string',
        'title?': 'string',
        'type?': 'string',
      }),
    },
  },
  description: 'Bad Request',
}
export const CsvReportResponseResponse = {
  content: {
    'application/octet-stream': {
      schema: type({
        'report?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(type(CsvSmsOutboundSchema).or(CsvSmsInboundSchema)).or(CsvVoiceSchema),
                      ).or(CsvInAppVoiceSchema),
                    ).or(CsvWebsocketsSchema),
                  ).or(CsvVerifySchema),
                ).or(CsvNiSchema),
              ).or(CsvMessagesOutboundSchema),
            ).or(CsvMessagesInboundSchema),
          ).or(CsvAsrSchema),
        )
          .array()
          .describe('The report in CSV format inside the zip archive.'),
      }),
    },
  },
  description: 'Zip file containing CSV files',
}
export const JsonRecordResponseResponse = {
  content: {
    'application/json': {
      schema: type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(
                          type(ReportResponseTopLevelSchema).and(
                            type({
                              'direction?': type("'inbound' | 'outbound'").describe(
                                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                              ),
                              'include_message?': type('boolean').describe(
                                'Include the text of messages in the report.',
                              ),
                              'items_count?': type('number.integer').describe(
                                'The number of returned records',
                              ),
                              'product?': ProductSmsSchema,
                              'records?': type(JsonSmsOutboundWithBodySchema)
                                .array()
                                .describe('Records in JSON format'),
                              'show_concatenated?': type('boolean').describe(
                                'Indicates whether the SMS was split up into multiple parts (due to its length).',
                              ),
                            }).describe('SMS (Outbound)'),
                          ),
                        ).or(
                          type(ReportResponseTopLevelSchema).and(
                            type({
                              'direction?': type("'inbound' | 'outbound'").describe(
                                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                              ),
                              'include_message?': type('boolean').describe(
                                'Include the text of messages in the report.',
                              ),
                              'items_count?': type('number.integer').describe(
                                'The number of returned records',
                              ),
                              'product?': ProductSmsSchema,
                              'records?': type(JsonSmsInboundWithBodySchema)
                                .array()
                                .describe('Records in JSON format'),
                              'show_concatenated?': type('boolean').describe(
                                'Indicates whether the SMS was split up into multiple parts (due to its length).',
                              ),
                            }).describe('SMS (Inbound)'),
                          ),
                        ),
                      ).or(
                        type(ReportResponseTopLevelSchema).and(
                          type({
                            'direction?': DirectionSchema,
                            'items_count?': type('number.integer').describe(
                              'The number of returned records',
                            ),
                            'product?': ProductVoiceSchema,
                            'records?': type(CsvVoiceSchema)
                              .array()
                              .describe('Records in JSON format'),
                          }).describe('Voice Call'),
                        ),
                      ),
                    ).or(
                      type(ReportResponseTopLevelSchema).and(
                        type({
                          'items_count?': type('number.integer').describe(
                            'The number of returned records',
                          ),
                          'product?': ProductInAppVoiceSchema,
                          'records?': type(CsvInAppVoiceSchema)
                            .array()
                            .describe('Records in JSON format'),
                        }).describe('In App Voice'),
                      ),
                    ),
                  ).or(
                    type(ReportResponseTopLevelSchema).and(
                      type({
                        'items_count?': type('number.integer').describe(
                          'The number of returned records',
                        ),
                        'product?': ProductWebsocketSchema,
                        'records?': type(CsvWebsocketsSchema)
                          .array()
                          .describe('Records in JSON format'),
                      }).describe('WebSocket Call'),
                    ),
                  ),
                ).or(
                  type(ReportResponseTopLevelSchema).and(
                    type({
                      'items_count?': type('number.integer').describe(
                        'The number of returned records',
                      ),
                      'product?': ProductVerifySchema,
                      'records?': type(CsvVerifySchema).array().describe('Records in JSON format'),
                    }).describe('Verify'),
                  ),
                ),
              ).or(
                type(ReportResponseTopLevelSchema).and(
                  type({
                    'items_count?': type('number.integer').describe(
                      'The number of returned records',
                    ),
                    'product?': ProductNiSchema,
                    'records?': type(CsvNiSchema).array().describe('Records in JSON format'),
                  }).describe('Number Insight'),
                ),
              ),
            ).or(
              type(ReportResponseTopLevelSchema).and(
                type({
                  'direction?': type("'inbound' | 'outbound'").describe(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  'include_message?': type('boolean').describe(
                    'Include the text of messages in the report.',
                  ),
                  'items_count?': type('number.integer').describe('The number of returned records'),
                  'product?': ProductMessagesSchema,
                  'records?': type(CsvMessagesOutboundSchema)
                    .array()
                    .describe('Records in JSON format'),
                  'show_concatenated?': type('boolean').describe(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                }).describe('Messages (Outbound)'),
              ),
            ),
          ).or(
            type(ReportResponseTopLevelSchema).and(
              type({
                'direction?': type("'inbound' | 'outbound'").describe(
                  'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                ),
                'include_message?': type('boolean').describe(
                  'Include the text of messages in the report.',
                ),
                'items_count?': type('number.integer').describe('The number of returned records'),
                'product?': ProductMessagesSchema,
                'records?': type(CsvMessagesInboundSchema)
                  .array()
                  .describe('Records in JSON format'),
                'show_concatenated?': type('boolean').describe(
                  'Indicates whether the SMS was split up into multiple parts (due to its length).',
                ),
              }).describe('Messages (Inbound)'),
            ),
          ),
        ).or(
          type(ReportResponseTopLevelSchema).and(
            type({
              'items_count?': type('number.integer').describe('The number of returned records'),
              'product?': ProductAsrSchema,
              'records?': type(CsvAsrSchema).array().describe('Records in JSON format'),
            }).describe('ASR'),
          ),
        ),
      ).or(
        type(ReportResponseTopLevelSchema).and(
          type({
            'items_count?': type('number.integer').describe('The number of returned records'),
            'product?': ProductConversationsSchema,
            'records?': type(CsvConversationsSchema).array().describe('Records in JSON format'),
          }).describe('Conversations'),
        ),
      ),
    },
  },
  description: 'OK',
}
export const ListReportResponseResponse = {
  content: {
    'application/json': {
      schema: type({
        'items_count?': type('number.integer').describe('The number of reports in the list.'),
        'reports?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema),
                      ).or(InAppVoiceResponseGetReportSchema),
                    ).or(WebsocketCallResponseGetReportSchema),
                  ).or(VerifyApiResponseGetReportSchema),
                ).or(NumberInsightResponseGetReportSchema),
              ).or(MessagesResponseGetReportSchema),
            ).or(ConversationsResponseGetReportSchema),
          ).or(AsrResponseGetReportSchema),
        )
          .array()
          .describe('The list of reports.'),
        'self_link?': type('string.url').describe('URI of this search.'),
      }),
    },
  },
  description: 'OK',
}
export const ReportResponsesResponse = {
  content: {
    'application/json': {
      schema: type(
        type(
          type(
            type(
              type(
                type(
                  type(type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema)).or(
                    InAppVoiceResponseGetReportSchema,
                  ),
                ).or(WebsocketCallResponseGetReportSchema),
              ).or(VerifyApiResponseGetReportSchema),
            ).or(NumberInsightResponseGetReportSchema),
          ).or(MessagesResponseGetReportSchema),
        ).or(ConversationsResponseGetReportSchema),
      ).or(AsrResponseGetReportSchema),
    },
  },
  description: 'OK',
}
export const ReportResponsesCreateReportResponse = {
  content: {
    'application/json': {
      schema: type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(SmsResponseCreateReportSchema).or(VoiceCallResponseCreateReportSchema),
                  ).or(InAppVoiceResponseCreateReportSchema),
                ).or(WebsocketCallResponseCreateReportSchema),
              ).or(VerifyApiResponseCreateReportSchema),
            ).or(NumberInsightResponseCreateReportSchema),
          ).or(MessagesResponseCreateReportSchema),
        ).or(ConversationsResponseCreateReportSchema),
      ).or(AsrResponseCreateReportSchema),
    },
  },
  description: 'OK',
}

export const getV2ReportsHandler = defineHandler({
  query: {
    '~standard': type({
      account_id: type('string').narrow(
        (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
      ),
      status: 'string',
      'date_from?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_to?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    })['~standard'],
  },
  response: {
    '~standard': type({
      'items_count?': type('number.integer').describe('The number of reports in the list.'),
      'reports?': type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema)).or(
                      InAppVoiceResponseGetReportSchema,
                    ),
                  ).or(WebsocketCallResponseGetReportSchema),
                ).or(VerifyApiResponseGetReportSchema),
              ).or(NumberInsightResponseGetReportSchema),
            ).or(MessagesResponseGetReportSchema),
          ).or(ConversationsResponseGetReportSchema),
        ).or(AsrResponseGetReportSchema),
      )
        .array()
        .describe('The list of reports.'),
      'self_link?': type('string.url').describe('URI of this search.'),
    })['~standard'],
  },
})

export const postV2ReportsHandler = defineHandler({
  json: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(SMSSchema).and({ product: "'SMS'" })).or(
                    type(VOICECALLSchema).and({ product: "'VOICE-CALL'" }),
                  ),
                ).or(type(INAPPVOICESchema).and({ product: "'IN-APP-VOICE'" })),
              ).or(type(WEBSOCKETCALLSchema).and({ product: "'WEBSOCKET-CALL'" })),
            ).or(type(VERIFYAPISchema).and({ product: "'VERIFY-API'" })),
          ).or(type(NUMBERINSIGHTSchema).and({ product: "'NUMBER-INSIGHT'" })),
        ).or(type(MESSAGESSchema).and({ product: "'MESSAGES'" })),
      ).or(type(CONVERSATIONSSchema).and({ product: "'CONVERSATIONS'" })),
    ).or(type(ASRSchema).and({ product: "'ASR'" }))['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(SmsResponseCreateReportSchema).or(VoiceCallResponseCreateReportSchema),
                ).or(InAppVoiceResponseCreateReportSchema),
              ).or(WebsocketCallResponseCreateReportSchema),
            ).or(VerifyApiResponseCreateReportSchema),
          ).or(NumberInsightResponseCreateReportSchema),
        ).or(MessagesResponseCreateReportSchema),
      ).or(ConversationsResponseCreateReportSchema),
    ).or(AsrResponseCreateReportSchema)['~standard'],
  },
})

export const getV2ReportsRecordsHandler = defineHandler({
  query: {
    '~standard': type({
      account_id: type('string').narrow(
        (data, ctx) => [...data].length === 8 || ctx.mustBe('exactly 8 characters'),
      ),
      product:
        "'SMS' | 'VOICE-CALL' | 'VOICE-FAILED' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'ASR' | 'CONVERSATIONS' | 'REPORTS-USAGE'",
      'direction?': "'inbound' | 'outbound'",
      'id?': 'string',
      'date_start?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'date_end?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'include_message?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'show_concatenated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
        .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
        .to('true | false'),
      'status?':
        "'delivered' | 'expired' | 'failed' | 'rejected' | 'accepted' | 'buffered' | 'unknown' | 'deleted'",
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(
                        type(ReportResponseTopLevelSchema).and(
                          type({
                            'direction?': type("'inbound' | 'outbound'").describe(
                              'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                            ),
                            'include_message?': type('boolean').describe(
                              'Include the text of messages in the report.',
                            ),
                            'items_count?': type('number.integer').describe(
                              'The number of returned records',
                            ),
                            'product?': ProductSmsSchema,
                            'records?': type(JsonSmsOutboundWithBodySchema)
                              .array()
                              .describe('Records in JSON format'),
                            'show_concatenated?': type('boolean').describe(
                              'Indicates whether the SMS was split up into multiple parts (due to its length).',
                            ),
                          }).describe('SMS (Outbound)'),
                        ),
                      ).or(
                        type(ReportResponseTopLevelSchema).and(
                          type({
                            'direction?': type("'inbound' | 'outbound'").describe(
                              'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                            ),
                            'include_message?': type('boolean').describe(
                              'Include the text of messages in the report.',
                            ),
                            'items_count?': type('number.integer').describe(
                              'The number of returned records',
                            ),
                            'product?': ProductSmsSchema,
                            'records?': type(JsonSmsInboundWithBodySchema)
                              .array()
                              .describe('Records in JSON format'),
                            'show_concatenated?': type('boolean').describe(
                              'Indicates whether the SMS was split up into multiple parts (due to its length).',
                            ),
                          }).describe('SMS (Inbound)'),
                        ),
                      ),
                    ).or(
                      type(ReportResponseTopLevelSchema).and(
                        type({
                          'direction?': DirectionSchema,
                          'items_count?': type('number.integer').describe(
                            'The number of returned records',
                          ),
                          'product?': ProductVoiceSchema,
                          'records?': type(CsvVoiceSchema)
                            .array()
                            .describe('Records in JSON format'),
                        }).describe('Voice Call'),
                      ),
                    ),
                  ).or(
                    type(ReportResponseTopLevelSchema).and(
                      type({
                        'items_count?': type('number.integer').describe(
                          'The number of returned records',
                        ),
                        'product?': ProductInAppVoiceSchema,
                        'records?': type(CsvInAppVoiceSchema)
                          .array()
                          .describe('Records in JSON format'),
                      }).describe('In App Voice'),
                    ),
                  ),
                ).or(
                  type(ReportResponseTopLevelSchema).and(
                    type({
                      'items_count?': type('number.integer').describe(
                        'The number of returned records',
                      ),
                      'product?': ProductWebsocketSchema,
                      'records?': type(CsvWebsocketsSchema)
                        .array()
                        .describe('Records in JSON format'),
                    }).describe('WebSocket Call'),
                  ),
                ),
              ).or(
                type(ReportResponseTopLevelSchema).and(
                  type({
                    'items_count?': type('number.integer').describe(
                      'The number of returned records',
                    ),
                    'product?': ProductVerifySchema,
                    'records?': type(CsvVerifySchema).array().describe('Records in JSON format'),
                  }).describe('Verify'),
                ),
              ),
            ).or(
              type(ReportResponseTopLevelSchema).and(
                type({
                  'items_count?': type('number.integer').describe('The number of returned records'),
                  'product?': ProductNiSchema,
                  'records?': type(CsvNiSchema).array().describe('Records in JSON format'),
                }).describe('Number Insight'),
              ),
            ),
          ).or(
            type(ReportResponseTopLevelSchema).and(
              type({
                'direction?': type("'inbound' | 'outbound'").describe(
                  'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                ),
                'include_message?': type('boolean').describe(
                  'Include the text of messages in the report.',
                ),
                'items_count?': type('number.integer').describe('The number of returned records'),
                'product?': ProductMessagesSchema,
                'records?': type(CsvMessagesOutboundSchema)
                  .array()
                  .describe('Records in JSON format'),
                'show_concatenated?': type('boolean').describe(
                  'Indicates whether the SMS was split up into multiple parts (due to its length).',
                ),
              }).describe('Messages (Outbound)'),
            ),
          ),
        ).or(
          type(ReportResponseTopLevelSchema).and(
            type({
              'direction?': type("'inbound' | 'outbound'").describe(
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              ),
              'include_message?': type('boolean').describe(
                'Include the text of messages in the report.',
              ),
              'items_count?': type('number.integer').describe('The number of returned records'),
              'product?': ProductMessagesSchema,
              'records?': type(CsvMessagesInboundSchema).array().describe('Records in JSON format'),
              'show_concatenated?': type('boolean').describe(
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
              ),
            }).describe('Messages (Inbound)'),
          ),
        ),
      ).or(
        type(ReportResponseTopLevelSchema).and(
          type({
            'items_count?': type('number.integer').describe('The number of returned records'),
            'product?': ProductAsrSchema,
            'records?': type(CsvAsrSchema).array().describe('Records in JSON format'),
          }).describe('ASR'),
        ),
      ),
    ).or(
      type(ReportResponseTopLevelSchema).and(
        type({
          'items_count?': type('number.integer').describe('The number of returned records'),
          'product?': ProductConversationsSchema,
          'records?': type(CsvConversationsSchema).array().describe('Records in JSON format'),
        }).describe('Conversations'),
      ),
    )['~standard'],
  },
})

export const getV2ReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ report_id: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema)).or(
                  InAppVoiceResponseGetReportSchema,
                ),
              ).or(WebsocketCallResponseGetReportSchema),
            ).or(VerifyApiResponseGetReportSchema),
          ).or(NumberInsightResponseGetReportSchema),
        ).or(MessagesResponseGetReportSchema),
      ).or(ConversationsResponseGetReportSchema),
    ).or(AsrResponseGetReportSchema)['~standard'],
  },
})

export const deleteV2ReportsReportIdHandler = defineHandler({
  param: { '~standard': type({ report_id: 'string' })['~standard'] },
  response: {
    '~standard': type(
      type(
        type(
          type(
            type(
              type(
                type(type(SmsResponseGetReportSchema).or(VoiceCallResponseGetReportSchema)).or(
                  InAppVoiceResponseGetReportSchema,
                ),
              ).or(WebsocketCallResponseGetReportSchema),
            ).or(VerifyApiResponseGetReportSchema),
          ).or(NumberInsightResponseGetReportSchema),
        ).or(MessagesResponseGetReportSchema),
      ).or(ConversationsResponseGetReportSchema),
    ).or(AsrResponseGetReportSchema)['~standard'],
  },
})

export const getV3MediaFileIdHandler = defineHandler({
  param: { '~standard': type({ file_id: 'string' })['~standard'] },
})
