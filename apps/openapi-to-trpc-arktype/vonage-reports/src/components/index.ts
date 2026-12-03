import { type } from 'arktype'

export const AccountIdSchema = type('string').describe(
  'The account ID (API key) you wish to search for. This can differ from the API key in the authorization header because some accounts can request reports for other accounts, e.g. a primary account owner wants to create a report for one of its subaccounts.',
)

export type AccountIdSchema = typeof AccountIdSchema.infer

export const CallbackUrlSchema = type('string.url').describe(
  'URL to send a callback upon completion of the report. This POST callback contains the same information as the response to [Get status of report](/api/reports#get-report).',
)

export type CallbackUrlSchema = typeof CallbackUrlSchema.infer

export const DateEndSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when report should end.  It is exclusive, i.e. the provided value is strictly greater than the value in the field `date_received` in the CDR. <br>If unspecified, defaults to the current time.\n',
)

export type DateEndSchema = typeof DateEndSchema.infer

export const DateStartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe(
  'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when reports  should begin. It filters on the time the API call was received by Vonage and corresponds to the field `date_received` (`date_start` for Voice) in the report file. It is inclusive, i.e. the provided value is less than or equal to the value in the field `date_received` (`date_start` for Voice) in the CDR.<br>If unspecified, defaults  to seven days ago.\n',
)

export type DateStartSchema = typeof DateStartSchema.infer

export const IncludeSubaccountsSchema = type('true | false').describe(
  'Whether to include subaccounts or not.',
)

export type IncludeSubaccountsSchema = typeof IncludeSubaccountsSchema.infer

export const ProductSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductSchema = typeof ProductSchema.infer

export const ReportRequestSchema = type({
  account_id: AccountIdSchema,
  'callback_url?': CallbackUrlSchema,
  'date_end?': DateEndSchema,
  'date_start?': DateStartSchema,
  'include_subaccounts?': IncludeSubaccountsSchema,
  product: ProductSchema,
})

export type ReportRequestSchema = typeof ReportRequestSchema.infer

export const DirectionSchema = type("'inbound' | 'outbound'").describe(
  'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
)

export type DirectionSchema = typeof DirectionSchema.infer

export const FromSchema = type('string').describe('Request from this number.')

export type FromSchema = typeof FromSchema.infer

export const ProductAsrSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductAsrSchema = typeof ProductAsrSchema.infer

export const AsrStatusSchema = type("'ok' | 'error'").describe(
  'Search only for ASR with corresponding status.',
)

export type AsrStatusSchema = typeof AsrStatusSchema.infer

export const ToSchema = type('string').describe('Request to this number.')

export type ToSchema = typeof ToSchema.infer

export const AsrFieldsSchema = type({
  'direction?': DirectionSchema,
  'from?': FromSchema,
  'product?': ProductAsrSchema,
  'status?': AsrStatusSchema,
  'to?': ToSchema,
}).describe('ASR')

export type AsrFieldsSchema = typeof AsrFieldsSchema.infer

export const ASRSchema = type(ReportRequestSchema).and(AsrFieldsSchema).describe('ASR')

export type ASRSchema = typeof ASRSchema.infer

export const ConversationIdSchema = type('string').describe(
  'Search only for events sent to this particular Conversation. This should include the "CON-" prefix.',
)

export type ConversationIdSchema = typeof ConversationIdSchema.infer

export const ProductConversationsSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductConversationsSchema = typeof ProductConversationsSchema.infer

export const StatusSchema = type('string').describe(
  'Search only for conversation events with the specified event status.',
)

export type StatusSchema = typeof StatusSchema.infer

export const ConversationsFieldsSchema = type({
  'conversation_id?': ConversationIdSchema,
  'product?': ProductConversationsSchema,
  'status?': StatusSchema,
}).describe('Conversations')

export type ConversationsFieldsSchema = typeof ConversationsFieldsSchema.infer

export const CONVERSATIONSSchema = type(ReportRequestSchema)
  .and(ConversationsFieldsSchema)
  .describe('Conversations')

export type CONVERSATIONSSchema = typeof CONVERSATIONSSchema.infer

export const CallConversationIdSchema = type('string').describe(
  'Search only for In App Voive calls attached to this particular Conversation. This should include the "CON-" prefix.',
)

export type CallConversationIdSchema = typeof CallConversationIdSchema.infer

export const ProductInAppVoiceSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductInAppVoiceSchema = typeof ProductInAppVoiceSchema.infer

export const InAppVoiceFieldsSchema = type({
  'conversation_id?': CallConversationIdSchema,
  'product?': ProductInAppVoiceSchema,
}).describe('In App Voice')

export type InAppVoiceFieldsSchema = typeof InAppVoiceFieldsSchema.infer

export const INAPPVOICESchema = type(ReportRequestSchema)
  .and(InAppVoiceFieldsSchema)
  .describe('In App Voice')

export type INAPPVOICESchema = typeof INAPPVOICESchema.infer

export const IdSchema = type('string').describe('Search only messages with the specified uuid.')

export type IdSchema = typeof IdSchema.infer

export const IncludeMessageSchema = type('boolean').describe(
  'Include the text of messages in the report.',
)

export type IncludeMessageSchema = typeof IncludeMessageSchema.infer

export const ProductMessagesSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductMessagesSchema = typeof ProductMessagesSchema.infer

export const MessagesFieldsSchema = type({
  direction: DirectionSchema,
  'from?': FromSchema,
  'id?': IdSchema,
  'include_message?': IncludeMessageSchema,
  product: ProductMessagesSchema,
  'to?': ToSchema,
  account_id: 'unknown',
}).describe('Messages')

export type MessagesFieldsSchema = typeof MessagesFieldsSchema.infer

export const MESSAGESSchema = type(ReportRequestSchema)
  .and(MessagesFieldsSchema)
  .describe('Messages')

export type MESSAGESSchema = typeof MESSAGESSchema.infer

export const NetworkSchema = type('string').describe('Network used to send the request.')

export type NetworkSchema = typeof NetworkSchema.infer

export const NumberSchema = type('string').describe('Search only request for the target number.')

export type NumberSchema = typeof NumberSchema.infer

export const ProductNiSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductNiSchema = typeof ProductNiSchema.infer

export const NumberInsightFieldsSchema = type({
  'network?': NetworkSchema,
  'number?': NumberSchema,
  'product?': ProductNiSchema,
}).describe('Number Insight')

export type NumberInsightFieldsSchema = typeof NumberInsightFieldsSchema.infer

export const NUMBERINSIGHTSchema = type(ReportRequestSchema)
  .and(NumberInsightFieldsSchema)
  .describe('Number Insight')

export type NUMBERINSIGHTSchema = typeof NUMBERINSIGHTSchema.infer

export const AccountRefSchema = type('string')
  .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'))
  .describe('Search for messages with this `account_ref`.')

export type AccountRefSchema = typeof AccountRefSchema.infer

export const ClientRefSchema = type('string')
  .narrow((data, ctx) => [...data].length === 40 || ctx.mustBe('exactly 40 characters'))
  .describe('Search for messages with this `client_ref`.')

export type ClientRefSchema = typeof ClientRefSchema.infer

export const ProductSmsSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductSmsSchema = typeof ProductSmsSchema.infer

export const ShowConcatenatedSchema = type('boolean').describe(
  'Indicates whether the SMS was split up into multiple parts (due to its length).',
)

export type ShowConcatenatedSchema = typeof ShowConcatenatedSchema.infer

export const SmsStatusSchema = type(
  "'delivered' | 'expired' | 'failed' | 'rejected' | 'accepted' | 'buffered' | 'unknown'",
).describe('Search only for sms with the corresponding status.')

export type SmsStatusSchema = typeof SmsStatusSchema.infer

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

export type SmsFieldsSchema = typeof SmsFieldsSchema.infer

export const SMSSchema = type(ReportRequestSchema).and(SmsFieldsSchema).describe('SMS')

export type SMSSchema = typeof SMSSchema.infer

export const ProductVerifySchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductVerifySchema = typeof ProductVerifySchema.infer

export const VerifyApiFieldsSchema = type({
  'network?': NetworkSchema,
  'product?': ProductVerifySchema,
  'to?': ToSchema,
}).describe('Verify')

export type VerifyApiFieldsSchema = typeof VerifyApiFieldsSchema.infer

export const VERIFYAPISchema = type(ReportRequestSchema)
  .and(VerifyApiFieldsSchema)
  .describe('Verify')

export type VERIFYAPISchema = typeof VERIFYAPISchema.infer

export const ProductVoiceSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductVoiceSchema = typeof ProductVoiceSchema.infer

export const VoiceStatusSchema = type("'answered' | 'machine' | 'error' | 'failed'").describe(
  'Search only for voice call with the corresponding status.',
)

export type VoiceStatusSchema = typeof VoiceStatusSchema.infer

export const VoiceCallFieldsSchema = type({
  'direction?': DirectionSchema,
  'from?': FromSchema,
  'network?': NetworkSchema,
  'product?': ProductVoiceSchema,
  'status?': VoiceStatusSchema,
  'to?': ToSchema,
}).describe('Voice Call')

export type VoiceCallFieldsSchema = typeof VoiceCallFieldsSchema.infer

export const VOICECALLSchema = type(ReportRequestSchema)
  .and(VoiceCallFieldsSchema)
  .describe('Voice Call')

export type VOICECALLSchema = typeof VOICECALLSchema.infer

export const ProductWebsocketSchema = type(
  "'SMS' | 'VOICE-CALL' | 'IN-APP-VOICE' | 'WEBSOCKET-CALL' | 'VERIFY-API' | 'NUMBER-INSIGHT' | 'MESSAGES' | 'CONVERSATIONS' | 'ASR'",
).describe('Which product you wish to generate a report for.')

export type ProductWebsocketSchema = typeof ProductWebsocketSchema.infer

export const WebsocketStatusSchema = type('string').describe(
  'Search only for WebSocket call with corresponding status.',
)

export type WebsocketStatusSchema = typeof WebsocketStatusSchema.infer

export const WebsocketCallFieldsSchema = type({
  'product?': ProductWebsocketSchema,
  'status?': WebsocketStatusSchema,
}).describe('WebSocket Call')

export type WebsocketCallFieldsSchema = typeof WebsocketCallFieldsSchema.infer

export const WEBSOCKETCALLSchema = type(ReportRequestSchema)
  .and(WebsocketCallFieldsSchema)
  .describe('WebSocket Call')

export type WEBSOCKETCALLSchema = typeof WEBSOCKETCALLSchema.infer

export const LinksSchema = type({
  'download_report?': type({
    'href?': type('string.url').describe('URL pointing to the generated report.'),
  }),
  'self?': type({ 'href?': type('string.url').describe('URI of this document.') }),
})

export type LinksSchema = typeof LinksSchema.infer

export const LinksCreateReportSchema = type({
  'self?': type({ 'href?': type('string.url').describe('URI of this document.') }),
})

export type LinksCreateReportSchema = typeof LinksCreateReportSchema.infer

export const ApplicationIdSchema = type('string').describe(
  'Search only for requests attached to a particular Application ID.',
)

export type ApplicationIdSchema = typeof ApplicationIdSchema.infer

export const ReceiveTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Time at which the report request was received by the service.')

export type ReceiveTimeSchema = typeof ReceiveTimeSchema.infer

export const RequestIdSchema = type('string').describe('UUID of the request.')

export type RequestIdSchema = typeof RequestIdSchema.infer

export const RequestStatusCreateReportSchema = type(
  "'PENDING' | 'PROCESSING' | 'SUCCESS' | 'ABORTED' | 'FAILED' | 'TRUNCATED'",
).describe('Status of the request.')

export type RequestStatusCreateReportSchema = typeof RequestStatusCreateReportSchema.infer

export const StartTimeSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Time at which the report processing of the report has started.')

export type StartTimeSchema = typeof StartTimeSchema.infer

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

export type ReportResponseCreateReportSchema = typeof ReportResponseCreateReportSchema.infer

export const AsrResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(AsrFieldsSchema)
  .describe('ASR')

export type AsrResponseCreateReportSchema = typeof AsrResponseCreateReportSchema.infer

export const ItemsCountSchema = type('number.integer').describe(
  'The number of rows in the resulting file (when report has been completed).',
)

export type ItemsCountSchema = typeof ItemsCountSchema.infer

export const RequestStatusSchema = type(
  "'PENDING' | 'PROCESSING' | 'SUCCESS' | 'ABORTED' | 'FAILED' | 'TRUNCATED'",
).describe('Status of the request.')

export type RequestStatusSchema = typeof RequestStatusSchema.infer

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

export type ReportResponseSchema = typeof ReportResponseSchema.infer

export const AsrResponseGetReportSchema = type(ReportResponseSchema)
  .and(AsrFieldsSchema)
  .describe('ASR')

export type AsrResponseGetReportSchema = typeof AsrResponseGetReportSchema.infer

export const AsrStatusDescriptionSchema = type('string').describe('ASR error message.')

export type AsrStatusDescriptionSchema = typeof AsrStatusDescriptionSchema.infer

export const CallEndDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the end of the call.')

export type CallEndDateSchema = typeof CallEndDateSchema.infer

export const CallStartDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the start of the call.')

export type CallStartDateSchema = typeof CallStartDateSchema.infer

export const CdrIdSchema = type('string').describe('Id of the related CDR.')

export type CdrIdSchema = typeof CdrIdSchema.infer

export const ConcatenatedSchema = type('boolean').describe(
  'Whether the SMS was split up into multiple parts (due to its length).',
)

export type ConcatenatedSchema = typeof ConcatenatedSchema.infer

export const ConversationUserIdSchema = type('string').describe('User id in the conversation.')

export type ConversationUserIdSchema = typeof ConversationUserIdSchema.infer

export const ConversationsResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(ConversationsFieldsSchema)
  .describe('Conversations')

export type ConversationsResponseCreateReportSchema =
  typeof ConversationsResponseCreateReportSchema.infer

export const ConversationsResponseGetReportSchema = type(ReportResponseSchema)
  .and(ConversationsFieldsSchema)
  .describe('Conversations')

export type ConversationsResponseGetReportSchema = typeof ConversationsResponseGetReportSchema.infer

export const CountrySchema = type('string').describe('Country where the request was sent.')

export type CountrySchema = typeof CountrySchema.infer

export const CountryNameSchema = type('string').describe('Country name where the request was sent.')

export type CountryNameSchema = typeof CountryNameSchema.infer

export const CreationDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date the event was created.')

export type CreationDateSchema = typeof CreationDateSchema.infer

export const CurrencySchema = type('string').describe('Currency of the price of the request.')

export type CurrencySchema = typeof CurrencySchema.infer

export const DurationSchema = type('number.integer').describe('Duration of the call in seconds.')

export type DurationSchema = typeof DurationSchema.infer

export const PriceSchema = type('number').describe('Price of the request.')

export type PriceSchema = typeof PriceSchema.infer

export const TotalPriceSchema = type('number').describe('Total price of the request.')

export type TotalPriceSchema = typeof TotalPriceSchema.infer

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

export type CsvAsrSchema = typeof CsvAsrSchema.infer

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

export type CsvConversationsSchema = typeof CsvConversationsSchema.infer

export const IpVoiceLegIdSchema = type('string').describe('Id of the call leg.')

export type IpVoiceLegIdSchema = typeof IpVoiceLegIdSchema.infer

export const IpVoiceStatusSchema = type('string').describe(
  'Status of the termination of the In-App call.',
)

export type IpVoiceStatusSchema = typeof IpVoiceStatusSchema.infer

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

export type CsvInAppVoiceSchema = typeof CsvInAppVoiceSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the request.')

export type DateSchema = typeof DateSchema.infer

export const MessageBodySchema = type('string').describe(
  'Body of the message sent. Only present if include_message parameter is set to true.',
)

export type MessageBodySchema = typeof MessageBodySchema.infer

export const MessageIdSchema = type('string').describe('Id of the request.')

export type MessageIdSchema = typeof MessageIdSchema.infer

export const MessagesProviderSchema = type('string').describe('Provider of the message.')

export type MessagesProviderSchema = typeof MessagesProviderSchema.infer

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

export type CsvMessagesInboundSchema = typeof CsvMessagesInboundSchema.infer

export const DateFinalizedSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date when the request was finalized.')

export type DateFinalizedSchema = typeof DateFinalizedSchema.infer

export const MessagesErrorCodeSchema = type('string').describe('Error code of the message.')

export type MessagesErrorCodeSchema = typeof MessagesErrorCodeSchema.infer

export const LatencySchema = type('number.integer').describe('Latency of the request in ms.')

export type LatencySchema = typeof LatencySchema.infer

export const MessagesStatusSchema = type('string').describe('Status of the message.')

export type MessagesStatusSchema = typeof MessagesStatusSchema.infer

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

export type CsvMessagesOutboundSchema = typeof CsvMessagesOutboundSchema.infer

export const NiCountrySchema = type('string').describe('Country of the looked up number.')

export type NiCountrySchema = typeof NiCountrySchema.infer

export const NiCountryNameSchema = type('string').describe('Country name of the looked up number.')

export type NiCountryNameSchema = typeof NiCountryNameSchema.infer

export const NiFirstNameSchema = type('string').describe(
  'First name of the owner of the looked up number.',
)

export type NiFirstNameSchema = typeof NiFirstNameSchema.infer

export const NiLastNameSchema = type('string').describe(
  'Last name of the owner of the looked up number.',
)

export type NiLastNameSchema = typeof NiLastNameSchema.infer

export const NiNetworkSchema = type('string').describe('Network of the looked up number.')

export type NiNetworkSchema = typeof NiNetworkSchema.infer

export const NiNetworkNameSchema = type('string').describe('Network name of the looked up number.')

export type NiNetworkNameSchema = typeof NiNetworkNameSchema.infer

export const NiNetworkTypeSchema = type('string').describe('Network type of the looked up number.')

export type NiNetworkTypeSchema = typeof NiNetworkTypeSchema.infer

export const NiNumberSchema = type('string').describe('Number looked up for this request.')

export type NiNumberSchema = typeof NiNumberSchema.infer

export const NiPortedSchema = type('string').describe('Is the looked up number ported.')

export type NiPortedSchema = typeof NiPortedSchema.infer

export const NiProductTypeSchema = type('string').describe('Type of Number Insight request.')

export type NiProductTypeSchema = typeof NiProductTypeSchema.infer

export const NiReachableSchema = type('string').describe('Is the looked up number reachable.')

export type NiReachableSchema = typeof NiReachableSchema.infer

export const NiResponseCodeSchema = type('string').describe(
  'Response code of the Number Insight request.',
)

export type NiResponseCodeSchema = typeof NiResponseCodeSchema.infer

export const NiStatusSchema = type('string').describe('Status of the Number Insight request.')

export type NiStatusSchema = typeof NiStatusSchema.infer

export const NiValidSchema = type('string').describe('Is the looked up number valid.')

export type NiValidSchema = typeof NiValidSchema.infer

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

export type CsvNiSchema = typeof CsvNiSchema.infer

export const NetworkNameSchema = type('string').describe(
  'Name of the network used to send the request.',
)

export type NetworkNameSchema = typeof NetworkNameSchema.infer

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

export type CsvSmsInboundSchema = typeof CsvSmsInboundSchema.infer

export const ErrorCodeSchema = type('string').describe('Error code of the request.')

export type ErrorCodeSchema = typeof ErrorCodeSchema.infer

export const ErrorCodeDescriptionSchema = type('string').describe(
  'Description of the error code of the request.',
)

export type ErrorCodeDescriptionSchema = typeof ErrorCodeDescriptionSchema.infer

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

export type CsvSmsOutboundSchema = typeof CsvSmsOutboundSchema.infer

export const EstimatedPriceSchema = type('string').describe(
  'Estimated price of the verify request.',
)

export type EstimatedPriceSchema = typeof EstimatedPriceSchema.infer

export const FirstEventDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the first verify event.')

export type FirstEventDateSchema = typeof FirstEventDateSchema.infer

export const LastEventDateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
).describe('Date of the last verify event.')

export type LastEventDateSchema = typeof LastEventDateSchema.infer

export const LocaleSchema = type('string').describe('Locale used for the TTS.')

export type LocaleSchema = typeof LocaleSchema.infer

export const NumberTypeSchema = type('string').describe(
  'Type of phone number to which requests are sent.',
)

export type NumberTypeSchema = typeof NumberTypeSchema.infer

export const PricingModelSchema = type('string').describe('Pricing model used for this request.')

export type PricingModelSchema = typeof PricingModelSchema.infer

export const SmsEventCountSchema = type('number.integer').describe(
  'Number of sms sent for this verify request.',
)

export type SmsEventCountSchema = typeof SmsEventCountSchema.infer

export const TtsEventCountSchema = type('number.integer').describe(
  'Number of tts sent for this verify request.',
)

export type TtsEventCountSchema = typeof TtsEventCountSchema.infer

export const VerifyStatusSchema = type('string').describe('Status of the verify request.')

export type VerifyStatusSchema = typeof VerifyStatusSchema.infer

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

export type CsvVerifySchema = typeof CsvVerifySchema.infer

export const VoiceStatusDescriptionSchema = type('string').describe(
  'Description of the status of the call.',
)

export type VoiceStatusDescriptionSchema = typeof VoiceStatusDescriptionSchema.infer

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

export type CsvVoiceSchema = typeof CsvVoiceSchema.infer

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

export type CsvWebsocketsSchema = typeof CsvWebsocketsSchema.infer

export const FileIdSchema = type('string').describe('Id of the generated report file.')

export type FileIdSchema = typeof FileIdSchema.infer

export const IdsNotFoundSchema = type('string').describe(
  'If you request multiple records using a comma-separated list of UUIDs, then the UUIDs of any records not found are listed in this field.',
)

export type IdsNotFoundSchema = typeof IdsNotFoundSchema.infer

export const InAppVoiceResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(InAppVoiceFieldsSchema)
  .describe('In App Voice')

export type InAppVoiceResponseCreateReportSchema = typeof InAppVoiceResponseCreateReportSchema.infer

export const InAppVoiceResponseGetReportSchema = type(ReportResponseSchema)
  .and(InAppVoiceFieldsSchema)
  .describe('In App Voice')

export type InAppVoiceResponseGetReportSchema = typeof InAppVoiceResponseGetReportSchema.infer

export const InstanceSchema = type('string')

export type InstanceSchema = typeof InstanceSchema.infer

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

export type JsonSmsInboundSchema = typeof JsonSmsInboundSchema.infer

export const JsonSmsInboundWithBodySchema = type(JsonSmsInboundSchema).and(
  type({ 'message_body?': MessageBodySchema }),
)

export type JsonSmsInboundWithBodySchema = typeof JsonSmsInboundWithBodySchema.infer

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

export type JsonSmsOutboundSchema = typeof JsonSmsOutboundSchema.infer

export const JsonSmsOutboundWithBodySchema = type(JsonSmsOutboundSchema).and(
  type({ 'message_body?': MessageBodySchema }),
)

export type JsonSmsOutboundWithBodySchema = typeof JsonSmsOutboundWithBodySchema.infer

export const MessagesResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(MessagesFieldsSchema)
  .describe('Messages')

export type MessagesResponseCreateReportSchema = typeof MessagesResponseCreateReportSchema.infer

export const MessagesResponseGetReportSchema = type(ReportResponseSchema)
  .and(MessagesFieldsSchema)
  .describe('Messages')

export type MessagesResponseGetReportSchema = typeof MessagesResponseGetReportSchema.infer

export const NumberInsightResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(NumberInsightFieldsSchema)
  .describe('Number Insight')

export type NumberInsightResponseCreateReportSchema =
  typeof NumberInsightResponseCreateReportSchema.infer

export const NumberInsightResponseGetReportSchema = type(ReportResponseSchema)
  .and(NumberInsightFieldsSchema)
  .describe('Number Insight')

export type NumberInsightResponseGetReportSchema = typeof NumberInsightResponseGetReportSchema.infer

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

export type ReportResponseTopLevelSchema = typeof ReportResponseTopLevelSchema.infer

export const SmsResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(SmsFieldsSchema)
  .describe('SMS')

export type SmsResponseCreateReportSchema = typeof SmsResponseCreateReportSchema.infer

export const SmsResponseGetReportSchema = type(ReportResponseSchema)
  .and(SmsFieldsSchema)
  .describe('SMS')

export type SmsResponseGetReportSchema = typeof SmsResponseGetReportSchema.infer

export const VerifyApiResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(VerifyApiFieldsSchema)
  .describe('Verify')

export type VerifyApiResponseCreateReportSchema = typeof VerifyApiResponseCreateReportSchema.infer

export const VerifyApiResponseGetReportSchema = type(ReportResponseSchema)
  .and(VerifyApiFieldsSchema)
  .describe('Verify')

export type VerifyApiResponseGetReportSchema = typeof VerifyApiResponseGetReportSchema.infer

export const VoiceCallResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(VoiceCallFieldsSchema)
  .describe('Voice Call')

export type VoiceCallResponseCreateReportSchema = typeof VoiceCallResponseCreateReportSchema.infer

export const VoiceCallResponseGetReportSchema = type(ReportResponseSchema)
  .and(VoiceCallFieldsSchema)
  .describe('Voice Call')

export type VoiceCallResponseGetReportSchema = typeof VoiceCallResponseGetReportSchema.infer

export const WebsocketCallResponseCreateReportSchema = type(ReportResponseCreateReportSchema)
  .and(WebsocketCallFieldsSchema)
  .describe('WebSocket Call')

export type WebsocketCallResponseCreateReportSchema =
  typeof WebsocketCallResponseCreateReportSchema.infer

export const WebsocketCallResponseGetReportSchema = type(ReportResponseSchema)
  .and(WebsocketCallFieldsSchema)
  .describe('WebSocket Call')

export type WebsocketCallResponseGetReportSchema = typeof WebsocketCallResponseGetReportSchema.infer
