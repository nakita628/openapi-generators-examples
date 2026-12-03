import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const AccountIdSchema = v.pipe(
  v.string(),
  v.description(
    'The account ID (API key) you wish to search for. This can differ from the API key in the authorization header because some accounts can request reports for other accounts, e.g. a primary account owner wants to create a report for one of its subaccounts.',
  ),
  v.metadata({ examples: ['abcdef01'] }),
)

export type AccountId = v.InferOutput<typeof AccountIdSchema>

export const CallbackUrlSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description(
    'URL to send a callback upon completion of the report. This POST callback contains the same information as the response to [Get status of report](/api/reports#get-report).',
  ),
  v.metadata({ examples: ['https://requestb.in/12345'] }),
)

export type CallbackUrl = v.InferOutput<typeof CallbackUrlSchema>

export const DateEndSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description(
    'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when report should end.  It is exclusive, i.e. the provided value is strictly greater than the value in the field `date_received` in the CDR. <br>If unspecified, defaults to the current time.\n',
  ),
  v.metadata({ examples: ['2018-01-01T00:00:00+00:00'] }),
)

export type DateEnd = v.InferOutput<typeof DateEndSchema>

export const DateStartSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description(
    'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when reports  should begin. It filters on the time the API call was received by Vonage and corresponds to the field `date_received` (`date_start` for Voice) in the report file. It is inclusive, i.e. the provided value is less than or equal to the value in the field `date_received` (`date_start` for Voice) in the CDR.<br>If unspecified, defaults  to seven days ago.\n',
  ),
  v.metadata({ examples: ['2017-12-01T00:00:00+00:00'] }),
)

export type DateStart = v.InferOutput<typeof DateStartSchema>

export const IncludeSubaccountsSchema = v.pipe(
  v.optional(v.union([v.literal(true), v.literal(false)]), false),
  v.description('Whether to include subaccounts or not.'),
  v.metadata({ examples: ['false'] }),
)

export type IncludeSubaccounts = v.InferOutput<typeof IncludeSubaccountsSchema>

export const ProductSchema = v.pipe(
  v.picklist([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ]),
  v.description('Which product you wish to generate a report for.'),
  v.metadata({ examples: ['SMS'] }),
)

export type Product = v.InferOutput<typeof ProductSchema>

export const ReportRequestSchema = v.object({
  account_id: AccountIdSchema,
  callback_url: v.optional(CallbackUrlSchema),
  date_end: v.optional(DateEndSchema),
  date_start: v.optional(DateStartSchema),
  include_subaccounts: v.optional(IncludeSubaccountsSchema),
  product: ProductSchema,
})

export type ReportRequest = v.InferOutput<typeof ReportRequestSchema>

export const DirectionSchema = v.pipe(
  v.picklist(['inbound', 'outbound']),
  v.description(
    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
  ),
  v.metadata({ examples: ['outbound'] }),
)

export type Direction = v.InferOutput<typeof DirectionSchema>

export const FromSchema = v.pipe(
  v.string(),
  v.description('Request from this number.'),
  v.metadata({ examples: ['441234567890'] }),
)

export type From = v.InferOutput<typeof FromSchema>

export const ProductAsrSchema = v.pipe(
  v.picklist([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ]),
  v.description('Which product you wish to generate a report for.'),
  v.metadata({ examples: ['ASR'] }),
)

export type ProductAsr = v.InferOutput<typeof ProductAsrSchema>

export const AsrStatusSchema = v.pipe(
  v.picklist(['ok', 'error']),
  v.description('Search only for ASR with corresponding status.'),
  v.metadata({ examples: ['ok'] }),
)

export type AsrStatus = v.InferOutput<typeof AsrStatusSchema>

export const ToSchema = v.pipe(
  v.string(),
  v.description('Request to this number.'),
  v.metadata({ examples: ['441234567890'] }),
)

export type To = v.InferOutput<typeof ToSchema>

export const AsrFieldsSchema = v.pipe(
  v.partial(
    v.object({
      direction: DirectionSchema,
      from: FromSchema,
      product: ProductAsrSchema,
      status: AsrStatusSchema,
      to: ToSchema,
    }),
  ),
  v.description('ASR'),
)

export type AsrFields = v.InferOutput<typeof AsrFieldsSchema>

export const ASRSchema = v.pipe(
  v.intersect([ReportRequestSchema, AsrFieldsSchema]),
  v.description('ASR'),
)

export type ASR = v.InferOutput<typeof ASRSchema>

export const ConversationIdSchema = v.pipe(
  v.string(),
  v.description(
    'Search only for events sent to this particular Conversation. This should include the "CON-" prefix.',
  ),
  v.metadata({ examples: ['CON-abc123'] }),
)

export type ConversationId = v.InferOutput<typeof ConversationIdSchema>

export const ProductConversationsSchema = v.pipe(
  v.picklist([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ]),
  v.description('Which product you wish to generate a report for.'),
  v.metadata({ examples: ['CONVERSATIONS'] }),
)

export type ProductConversations = v.InferOutput<typeof ProductConversationsSchema>

export const StatusSchema = v.pipe(
  v.string(),
  v.description('Search only for conversation events with the specified event status.'),
  v.metadata({ examples: ['0'] }),
)

export type Status = v.InferOutput<typeof StatusSchema>

export const ConversationsFieldsSchema = v.pipe(
  v.partial(
    v.object({
      conversation_id: ConversationIdSchema,
      product: ProductConversationsSchema,
      status: StatusSchema,
    }),
  ),
  v.description('Conversations'),
)

export type ConversationsFields = v.InferOutput<typeof ConversationsFieldsSchema>

export const CONVERSATIONSSchema = v.pipe(
  v.intersect([ReportRequestSchema, ConversationsFieldsSchema]),
  v.description('Conversations'),
)

export type CONVERSATIONS = v.InferOutput<typeof CONVERSATIONSSchema>

export const CallConversationIdSchema = v.pipe(
  v.string(),
  v.description(
    'Search only for In App Voive calls attached to this particular Conversation. This should include the "CON-" prefix.',
  ),
  v.metadata({ examples: ['CON-abc123'] }),
)

export type CallConversationId = v.InferOutput<typeof CallConversationIdSchema>

export const ProductInAppVoiceSchema = v.pipe(
  v.picklist([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ]),
  v.description('Which product you wish to generate a report for.'),
  v.metadata({ examples: ['IN-APP-VOICE'] }),
)

export type ProductInAppVoice = v.InferOutput<typeof ProductInAppVoiceSchema>

export const InAppVoiceFieldsSchema = v.pipe(
  v.partial(
    v.object({ conversation_id: CallConversationIdSchema, product: ProductInAppVoiceSchema }),
  ),
  v.description('In App Voice'),
)

export type InAppVoiceFields = v.InferOutput<typeof InAppVoiceFieldsSchema>

export const INAPPVOICESchema = v.pipe(
  v.intersect([ReportRequestSchema, InAppVoiceFieldsSchema]),
  v.description('In App Voice'),
)

export type INAPPVOICE = v.InferOutput<typeof INAPPVOICESchema>

export const IdSchema = v.pipe(
  v.string(),
  v.description('Search only messages with the specified uuid.'),
  v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
)

export type Id = v.InferOutput<typeof IdSchema>

export const IncludeMessageSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Include the text of messages in the report.'),
  v.metadata({ examples: ['true'] }),
)

export type IncludeMessage = v.InferOutput<typeof IncludeMessageSchema>

export const ProductMessagesSchema = v.pipe(
  v.picklist([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ]),
  v.description('Which product you wish to generate a report for.'),
  v.metadata({ examples: ['MESSAGES'] }),
)

export type ProductMessages = v.InferOutput<typeof ProductMessagesSchema>

export const MessagesFieldsSchema = v.pipe(
  v.pipe(
    v.looseObject({
      direction: DirectionSchema,
      from: v.optional(FromSchema),
      id: v.optional(IdSchema),
      include_message: v.optional(IncludeMessageSchema),
      product: ProductMessagesSchema,
      to: v.optional(ToSchema),
    }),
    v.check((input) => ['account_id'].every((key) => key in input)),
  ),
  v.description('Messages'),
)

export type MessagesFields = v.InferOutput<typeof MessagesFieldsSchema>

export const MESSAGESSchema = v.pipe(
  v.intersect([ReportRequestSchema, MessagesFieldsSchema]),
  v.description('Messages'),
)

export type MESSAGES = v.InferOutput<typeof MESSAGESSchema>

export const NetworkSchema = v.pipe(
  v.string(),
  v.description('Network used to send the request.'),
  v.metadata({ examples: ['23415'] }),
)

export type Network = v.InferOutput<typeof NetworkSchema>

export const NumberSchema = v.pipe(
  v.string(),
  v.description('Search only request for the target number.'),
  v.metadata({ examples: ['441234567890'] }),
)

export type Number = v.InferOutput<typeof NumberSchema>

export const ProductNiSchema = v.pipe(
  v.picklist([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ]),
  v.description('Which product you wish to generate a report for.'),
  v.metadata({ examples: ['NUMBER-INSIGHT'] }),
)

export type ProductNi = v.InferOutput<typeof ProductNiSchema>

export const NumberInsightFieldsSchema = v.pipe(
  v.partial(v.object({ network: NetworkSchema, number: NumberSchema, product: ProductNiSchema })),
  v.description('Number Insight'),
)

export type NumberInsightFields = v.InferOutput<typeof NumberInsightFieldsSchema>

export const NUMBERINSIGHTSchema = v.pipe(
  v.intersect([ReportRequestSchema, NumberInsightFieldsSchema]),
  v.description('Number Insight'),
)

export type NUMBERINSIGHT = v.InferOutput<typeof NUMBERINSIGHTSchema>

export const AccountRefSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(40)),
  v.description('Search for messages with this `account_ref`.'),
)

export type AccountRef = v.InferOutput<typeof AccountRefSchema>

export const ClientRefSchema = v.pipe(
  v.pipe(v.string(), v.codePoints(40)),
  v.description('Search for messages with this `client_ref`.'),
)

export type ClientRef = v.InferOutput<typeof ClientRefSchema>

export const ProductSmsSchema = v.pipe(
  v.picklist([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ]),
  v.description('Which product you wish to generate a report for.'),
  v.metadata({ examples: ['SMS'] }),
)

export type ProductSms = v.InferOutput<typeof ProductSmsSchema>

export const ShowConcatenatedSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Indicates whether the SMS was split up into multiple parts (due to its length).'),
  v.metadata({ examples: ['false'] }),
)

export type ShowConcatenated = v.InferOutput<typeof ShowConcatenatedSchema>

export const SmsStatusSchema = v.pipe(
  v.picklist(['delivered', 'expired', 'failed', 'rejected', 'accepted', 'buffered', 'unknown']),
  v.description('Search only for sms with the corresponding status.'),
  v.metadata({ examples: ['delivered'] }),
)

export type SmsStatus = v.InferOutput<typeof SmsStatusSchema>

export const SmsFieldsSchema = v.pipe(
  v.pipe(
    v.looseObject({
      account_ref: v.optional(AccountRefSchema),
      client_ref: v.optional(ClientRefSchema),
      direction: DirectionSchema,
      from: v.optional(FromSchema),
      include_message: v.optional(IncludeMessageSchema),
      network: v.optional(NetworkSchema),
      product: ProductSmsSchema,
      show_concatenated: v.optional(ShowConcatenatedSchema),
      status: v.optional(SmsStatusSchema),
      to: v.optional(ToSchema),
    }),
    v.check((input) => ['account_id'].every((key) => key in input)),
  ),
  v.description('SMS'),
)

export type SmsFields = v.InferOutput<typeof SmsFieldsSchema>

export const SMSSchema = v.pipe(
  v.intersect([ReportRequestSchema, SmsFieldsSchema]),
  v.description('SMS'),
)

export type SMS = v.InferOutput<typeof SMSSchema>

export const ProductVerifySchema = v.pipe(
  v.picklist([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ]),
  v.description('Which product you wish to generate a report for.'),
  v.metadata({ examples: ['VERIFY-API'] }),
)

export type ProductVerify = v.InferOutput<typeof ProductVerifySchema>

export const VerifyApiFieldsSchema = v.pipe(
  v.partial(v.object({ network: NetworkSchema, product: ProductVerifySchema, to: ToSchema })),
  v.description('Verify'),
)

export type VerifyApiFields = v.InferOutput<typeof VerifyApiFieldsSchema>

export const VERIFYAPISchema = v.pipe(
  v.intersect([ReportRequestSchema, VerifyApiFieldsSchema]),
  v.description('Verify'),
)

export type VERIFYAPI = v.InferOutput<typeof VERIFYAPISchema>

export const ProductVoiceSchema = v.pipe(
  v.picklist([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ]),
  v.description('Which product you wish to generate a report for.'),
  v.metadata({ examples: ['VOICE-CALL'] }),
)

export type ProductVoice = v.InferOutput<typeof ProductVoiceSchema>

export const VoiceStatusSchema = v.pipe(
  v.picklist(['answered', 'machine', 'error', 'failed']),
  v.description('Search only for voice call with the corresponding status.'),
  v.metadata({ examples: ['started'] }),
)

export type VoiceStatus = v.InferOutput<typeof VoiceStatusSchema>

export const VoiceCallFieldsSchema = v.pipe(
  v.partial(
    v.object({
      direction: DirectionSchema,
      from: FromSchema,
      network: NetworkSchema,
      product: ProductVoiceSchema,
      status: VoiceStatusSchema,
      to: ToSchema,
    }),
  ),
  v.description('Voice Call'),
)

export type VoiceCallFields = v.InferOutput<typeof VoiceCallFieldsSchema>

export const VOICECALLSchema = v.pipe(
  v.intersect([ReportRequestSchema, VoiceCallFieldsSchema]),
  v.description('Voice Call'),
)

export type VOICECALL = v.InferOutput<typeof VOICECALLSchema>

export const ProductWebsocketSchema = v.pipe(
  v.picklist([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ]),
  v.description('Which product you wish to generate a report for.'),
  v.metadata({ examples: ['WEBSOCKET-CALL'] }),
)

export type ProductWebsocket = v.InferOutput<typeof ProductWebsocketSchema>

export const WebsocketStatusSchema = v.pipe(
  v.string(),
  v.description('Search only for WebSocket call with corresponding status.'),
  v.metadata({ examples: [200] }),
)

export type WebsocketStatus = v.InferOutput<typeof WebsocketStatusSchema>

export const WebsocketCallFieldsSchema = v.pipe(
  v.partial(v.object({ product: ProductWebsocketSchema, status: WebsocketStatusSchema })),
  v.description('WebSocket Call'),
)

export type WebsocketCallFields = v.InferOutput<typeof WebsocketCallFieldsSchema>

export const WEBSOCKETCALLSchema = v.pipe(
  v.intersect([ReportRequestSchema, WebsocketCallFieldsSchema]),
  v.description('WebSocket Call'),
)

export type WEBSOCKETCALL = v.InferOutput<typeof WEBSOCKETCALLSchema>

export const LinksSchema = v.partial(
  v.object({
    download_report: v.partial(
      v.object({
        href: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URL pointing to the generated report.'),
          v.metadata({
            examples: ['https://api.nexmo.com/v3/media/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
          }),
        ),
      }),
    ),
    self: v.partial(
      v.object({
        href: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URI of this document.'),
          v.metadata({
            examples: ['https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
          }),
        ),
      }),
    ),
  }),
)

export type Links = v.InferOutput<typeof LinksSchema>

export const LinksCreateReportSchema = v.partial(
  v.object({
    self: v.partial(
      v.object({
        href: v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('URI of this document.'),
          v.metadata({
            examples: ['https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
          }),
        ),
      }),
    ),
  }),
)

export type LinksCreateReport = v.InferOutput<typeof LinksCreateReportSchema>

export const ApplicationIdSchema = v.pipe(
  v.string(),
  v.description('Search only for requests attached to a particular Application ID.'),
)

export type ApplicationId = v.InferOutput<typeof ApplicationIdSchema>

export const ReceiveTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Time at which the report request was received by the service.'),
  v.metadata({ examples: ['2019-06-28T15:30:00+0000'] }),
)

export type ReceiveTime = v.InferOutput<typeof ReceiveTimeSchema>

export const RequestIdSchema = v.pipe(
  v.string(),
  v.description('UUID of the request.'),
  v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
)

export type RequestId = v.InferOutput<typeof RequestIdSchema>

export const RequestStatusCreateReportSchema = v.pipe(
  v.picklist(['PENDING', 'PROCESSING', 'SUCCESS', 'ABORTED', 'FAILED', 'TRUNCATED']),
  v.description('Status of the request.'),
  v.metadata({ examples: ['PENDING'] }),
)

export type RequestStatusCreateReport = v.InferOutput<typeof RequestStatusCreateReportSchema>

export const StartTimeSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Time at which the report processing of the report has started.'),
  v.metadata({ examples: ['2019-06-28T15:30:00+0000'] }),
)

export type StartTime = v.InferOutput<typeof StartTimeSchema>

export const ReportResponseCreateReportSchema = v.partial(
  v.object({
    _links: LinksCreateReportSchema,
    account_id: AccountIdSchema,
    callback_url: CallbackUrlSchema,
    date_end: DateEndSchema,
    date_start: DateStartSchema,
    include_subaccounts: IncludeSubaccountsSchema,
    product: ProductSchema,
    receive_time: ReceiveTimeSchema,
    request_id: RequestIdSchema,
    request_status: RequestStatusCreateReportSchema,
    start_time: StartTimeSchema,
  }),
)

export type ReportResponseCreateReport = v.InferOutput<typeof ReportResponseCreateReportSchema>

export const AsrResponseCreateReportSchema = v.pipe(
  v.intersect([ReportResponseCreateReportSchema, AsrFieldsSchema]),
  v.description('ASR'),
)

export type AsrResponseCreateReport = v.InferOutput<typeof AsrResponseCreateReportSchema>

export const ItemsCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The number of rows in the resulting file (when report has been completed).'),
)

export type ItemsCount = v.InferOutput<typeof ItemsCountSchema>

export const RequestStatusSchema = v.pipe(
  v.picklist(['PENDING', 'PROCESSING', 'SUCCESS', 'ABORTED', 'FAILED', 'TRUNCATED']),
  v.description('Status of the request.'),
  v.metadata({ examples: ['SUCCESS'] }),
)

export type RequestStatus = v.InferOutput<typeof RequestStatusSchema>

export const ReportResponseSchema = v.partial(
  v.object({
    _links: LinksSchema,
    account_id: AccountIdSchema,
    callback_url: CallbackUrlSchema,
    date_end: DateEndSchema,
    date_start: DateStartSchema,
    include_subaccounts: IncludeSubaccountsSchema,
    items_count: ItemsCountSchema,
    product: ProductSchema,
    receive_time: ReceiveTimeSchema,
    request_id: RequestIdSchema,
    request_status: RequestStatusSchema,
    start_time: StartTimeSchema,
  }),
)

export type ReportResponse = v.InferOutput<typeof ReportResponseSchema>

export const AsrResponseGetReportSchema = v.pipe(
  v.intersect([ReportResponseSchema, AsrFieldsSchema]),
  v.description('ASR'),
)

export type AsrResponseGetReport = v.InferOutput<typeof AsrResponseGetReportSchema>

export const AsrStatusDescriptionSchema = v.pipe(
  v.string(),
  v.description('ASR error message.'),
  v.metadata({ examples: [''] }),
)

export type AsrStatusDescription = v.InferOutput<typeof AsrStatusDescriptionSchema>

export const CallEndDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date of the end of the call.'),
  v.metadata({ examples: ['2019-06-28T15:30:00+0000'] }),
)

export type CallEndDate = v.InferOutput<typeof CallEndDateSchema>

export const CallStartDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date of the start of the call.'),
  v.metadata({ examples: ['2019-06-28T15:30:00+0000'] }),
)

export type CallStartDate = v.InferOutput<typeof CallStartDateSchema>

export const CdrIdSchema = v.pipe(
  v.string(),
  v.description('Id of the related CDR.'),
  v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
)

export type CdrId = v.InferOutput<typeof CdrIdSchema>

export const ConcatenatedSchema = v.pipe(
  v.optional(v.boolean(), false),
  v.description('Whether the SMS was split up into multiple parts (due to its length).'),
  v.metadata({ examples: ['true'] }),
)

export type Concatenated = v.InferOutput<typeof ConcatenatedSchema>

export const ConversationUserIdSchema = v.pipe(
  v.string(),
  v.description('User id in the conversation.'),
  v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
)

export type ConversationUserId = v.InferOutput<typeof ConversationUserIdSchema>

export const ConversationsResponseCreateReportSchema = v.pipe(
  v.intersect([ReportResponseCreateReportSchema, ConversationsFieldsSchema]),
  v.description('Conversations'),
)

export type ConversationsResponseCreateReport = v.InferOutput<
  typeof ConversationsResponseCreateReportSchema
>

export const ConversationsResponseGetReportSchema = v.pipe(
  v.intersect([ReportResponseSchema, ConversationsFieldsSchema]),
  v.description('Conversations'),
)

export type ConversationsResponseGetReport = v.InferOutput<
  typeof ConversationsResponseGetReportSchema
>

export const CountrySchema = v.pipe(
  v.string(),
  v.description('Country where the request was sent.'),
  v.metadata({ examples: ['FR'] }),
)

export type Country = v.InferOutput<typeof CountrySchema>

export const CountryNameSchema = v.pipe(
  v.string(),
  v.description('Country name where the request was sent.'),
  v.metadata({ examples: ['France'] }),
)

export type CountryName = v.InferOutput<typeof CountryNameSchema>

export const CreationDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date the event was created.'),
  v.metadata({ examples: ['2021-11-18T18:49:16+00:00'] }),
)

export type CreationDate = v.InferOutput<typeof CreationDateSchema>

export const CurrencySchema = v.pipe(
  v.string(),
  v.description('Currency of the price of the request.'),
  v.metadata({ examples: ['EUR'] }),
)

export type Currency = v.InferOutput<typeof CurrencySchema>

export const DurationSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Duration of the call in seconds.'),
  v.metadata({ examples: ['42'] }),
)

export type Duration = v.InferOutput<typeof DurationSchema>

export const PriceSchema = v.pipe(
  v.number(),
  v.description('Price of the request.'),
  v.metadata({ examples: ['0.042'] }),
)

export type Price = v.InferOutput<typeof PriceSchema>

export const TotalPriceSchema = v.pipe(
  v.number(),
  v.description('Total price of the request.'),
  v.metadata({ examples: ['0.042'] }),
)

export type TotalPrice = v.InferOutput<typeof TotalPriceSchema>

export const CsvAsrSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      call_date_start: CallStartDateSchema,
      call_id: RequestIdSchema,
      currency: CurrencySchema,
      date_end: CallEndDateSchema,
      date_start: CallStartDateSchema,
      direction: DirectionSchema,
      duration: DurationSchema,
      from: FromSchema,
      price: PriceSchema,
      status: AsrStatusSchema,
      status_description: AsrStatusDescriptionSchema,
      to: ToSchema,
      total_price: TotalPriceSchema,
    }),
  ),
  v.description('ASR'),
)

export type CsvAsr = v.InferOutput<typeof CsvAsrSchema>

export const CsvConversationsSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      application_id: ApplicationIdSchema,
      client_ref: ClientRefSchema,
      conversation_id: ConversationIdSchema,
      creation_date: CreationDateSchema,
      currency: CurrencySchema,
      id: CdrIdSchema,
      price: PriceSchema,
      request_id: RequestIdSchema,
      total_price: TotalPriceSchema,
      user_id: ConversationUserIdSchema,
    }),
  ),
  v.description('Conversations'),
)

export type CsvConversations = v.InferOutput<typeof CsvConversationsSchema>

export const IpVoiceLegIdSchema = v.pipe(
  v.string(),
  v.description('Id of the call leg.'),
  v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
)

export type IpVoiceLegId = v.InferOutput<typeof IpVoiceLegIdSchema>

export const IpVoiceStatusSchema = v.pipe(
  v.string(),
  v.description('Status of the termination of the In-App call.'),
  v.metadata({ examples: ['200'] }),
)

export type IpVoiceStatus = v.InferOutput<typeof IpVoiceStatusSchema>

export const CsvInAppVoiceSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      application_id: ApplicationIdSchema,
      client_ref: ClientRefSchema,
      conversation_id: ConversationIdSchema,
      currency: CurrencySchema,
      date_end: CallEndDateSchema,
      date_start: CallStartDateSchema,
      duration: DurationSchema,
      id: CdrIdSchema,
      leg_id: IpVoiceLegIdSchema,
      price: PriceSchema,
      request_id: RequestIdSchema,
      status: IpVoiceStatusSchema,
      total_price: TotalPriceSchema,
      user_id: ConversationUserIdSchema,
    }),
  ),
  v.description('In App Voice'),
)

export type CsvInAppVoice = v.InferOutput<typeof CsvInAppVoiceSchema>

export const DateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date of the request.'),
  v.metadata({ examples: ['2019-06-28T15:30:00+0000'] }),
)

export type Date = v.InferOutput<typeof DateSchema>

export const MessageBodySchema = v.pipe(
  v.string(),
  v.description(
    'Body of the message sent. Only present if include_message parameter is set to true.',
  ),
  v.metadata({ examples: ['This is a text message'] }),
)

export type MessageBody = v.InferOutput<typeof MessageBodySchema>

export const MessageIdSchema = v.pipe(
  v.string(),
  v.description('Id of the request.'),
  v.metadata({ examples: ['0000000A'] }),
)

export type MessageId = v.InferOutput<typeof MessageIdSchema>

export const MessagesProviderSchema = v.pipe(
  v.string(),
  v.description('Provider of the message.'),
  v.metadata({ examples: ['whatsapp'] }),
)

export type MessagesProvider = v.InferOutput<typeof MessagesProviderSchema>

export const CsvMessagesInboundSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      currency: CurrencySchema,
      date_received: DateSchema,
      direction: DirectionSchema,
      from: FromSchema,
      message_body: MessageBodySchema,
      message_id: MessageIdSchema,
      provider: MessagesProviderSchema,
      to: ToSchema,
      total_price: TotalPriceSchema,
    }),
  ),
  v.description('Inbound Messages'),
)

export type CsvMessagesInbound = v.InferOutput<typeof CsvMessagesInboundSchema>

export const DateFinalizedSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date when the request was finalized.'),
  v.metadata({ examples: ['2019-06-28T15:30:00+0000'] }),
)

export type DateFinalized = v.InferOutput<typeof DateFinalizedSchema>

export const MessagesErrorCodeSchema = v.pipe(
  v.string(),
  v.description('Error code of the message.'),
  v.metadata({ examples: ['1300'] }),
)

export type MessagesErrorCode = v.InferOutput<typeof MessagesErrorCodeSchema>

export const LatencySchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Latency of the request in ms.'),
  v.metadata({ examples: ['42'] }),
)

export type Latency = v.InferOutput<typeof LatencySchema>

export const MessagesStatusSchema = v.pipe(
  v.string(),
  v.description('Status of the message.'),
  v.metadata({ examples: ['submitted'] }),
)

export type MessagesStatus = v.InferOutput<typeof MessagesStatusSchema>

export const CsvMessagesOutboundSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      client_ref: ClientRefSchema,
      country: CountrySchema,
      country_name: CountryNameSchema,
      currency: CurrencySchema,
      date_finalized: DateFinalizedSchema,
      date_received: DateSchema,
      direction: DirectionSchema,
      error_code: MessagesErrorCodeSchema,
      from: FromSchema,
      latency: LatencySchema,
      message_body: MessageBodySchema,
      message_id: MessageIdSchema,
      provider: MessagesProviderSchema,
      status: MessagesStatusSchema,
      to: ToSchema,
      total_price: TotalPriceSchema,
    }),
  ),
  v.description('Outbound Messages'),
)

export type CsvMessagesOutbound = v.InferOutput<typeof CsvMessagesOutboundSchema>

export const NiCountrySchema = v.pipe(
  v.string(),
  v.description('Country of the looked up number.'),
  v.metadata({ examples: ['mobile'] }),
)

export type NiCountry = v.InferOutput<typeof NiCountrySchema>

export const NiCountryNameSchema = v.pipe(
  v.string(),
  v.description('Country name of the looked up number.'),
  v.metadata({ examples: ['mobile'] }),
)

export type NiCountryName = v.InferOutput<typeof NiCountryNameSchema>

export const NiFirstNameSchema = v.pipe(
  v.string(),
  v.description('First name of the owner of the looked up number.'),
  v.metadata({ examples: ['valid'] }),
)

export type NiFirstName = v.InferOutput<typeof NiFirstNameSchema>

export const NiLastNameSchema = v.pipe(
  v.string(),
  v.description('Last name of the owner of the looked up number.'),
  v.metadata({ examples: ['valid'] }),
)

export type NiLastName = v.InferOutput<typeof NiLastNameSchema>

export const NiNetworkSchema = v.pipe(
  v.string(),
  v.description('Network of the looked up number.'),
  v.metadata({ examples: ['23415'] }),
)

export type NiNetwork = v.InferOutput<typeof NiNetworkSchema>

export const NiNetworkNameSchema = v.pipe(
  v.string(),
  v.description('Network name of the looked up number.'),
  v.metadata({ examples: ['Vodafone Limited'] }),
)

export type NiNetworkName = v.InferOutput<typeof NiNetworkNameSchema>

export const NiNetworkTypeSchema = v.pipe(
  v.string(),
  v.description('Network type of the looked up number.'),
  v.metadata({ examples: ['mobile'] }),
)

export type NiNetworkType = v.InferOutput<typeof NiNetworkTypeSchema>

export const NiNumberSchema = v.pipe(
  v.string(),
  v.description('Number looked up for this request.'),
  v.metadata({ examples: ['HLR-LOOKUP'] }),
)

export type NiNumber = v.InferOutput<typeof NiNumberSchema>

export const NiPortedSchema = v.pipe(
  v.string(),
  v.description('Is the looked up number ported.'),
  v.metadata({ examples: ['ported'] }),
)

export type NiPorted = v.InferOutput<typeof NiPortedSchema>

export const NiProductTypeSchema = v.pipe(
  v.string(),
  v.description('Type of Number Insight request.'),
  v.metadata({ examples: ['HLR-LOOKUP'] }),
)

export type NiProductType = v.InferOutput<typeof NiProductTypeSchema>

export const NiReachableSchema = v.pipe(
  v.string(),
  v.description('Is the looked up number reachable.'),
  v.metadata({ examples: ['reachable'] }),
)

export type NiReachable = v.InferOutput<typeof NiReachableSchema>

export const NiResponseCodeSchema = v.pipe(
  v.string(),
  v.description('Response code of the Number Insight request.'),
  v.metadata({ examples: ['0'] }),
)

export type NiResponseCode = v.InferOutput<typeof NiResponseCodeSchema>

export const NiStatusSchema = v.pipe(
  v.string(),
  v.description('Status of the Number Insight request.'),
  v.metadata({ examples: ['Success'] }),
)

export type NiStatus = v.InferOutput<typeof NiStatusSchema>

export const NiValidSchema = v.pipe(
  v.string(),
  v.description('Is the looked up number valid.'),
  v.metadata({ examples: ['valid'] }),
)

export type NiValid = v.InferOutput<typeof NiValidSchema>

export const CsvNiSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      country: NiCountrySchema,
      country_name: NiCountryNameSchema,
      currency: CurrencySchema,
      date_received: DateSchema,
      first_name: NiFirstNameSchema,
      last_name: NiLastNameSchema,
      network: NiNetworkSchema,
      network_name: NiNetworkNameSchema,
      network_type: NiNetworkTypeSchema,
      number: NiNumberSchema,
      ported: NiPortedSchema,
      product_type: NiProductTypeSchema,
      reachable: NiReachableSchema,
      request_id: RequestIdSchema,
      response_code: NiResponseCodeSchema,
      status: NiStatusSchema,
      total_price: TotalPriceSchema,
      valid: NiValidSchema,
    }),
  ),
  v.description('Number Insight'),
)

export type CsvNi = v.InferOutput<typeof CsvNiSchema>

export const NetworkNameSchema = v.pipe(
  v.string(),
  v.description('Name of the network used to send the request.'),
  v.metadata({ examples: ['Vodafone Limited'] }),
)

export type NetworkName = v.InferOutput<typeof NetworkNameSchema>

export const CsvSmsInboundSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      country: CountrySchema,
      country_name: CountryNameSchema,
      currency: CurrencySchema,
      date_received: DateSchema,
      direction: DirectionSchema,
      from: FromSchema,
      message_body: MessageBodySchema,
      message_id: MessageIdSchema,
      network: NetworkSchema,
      network_name: NetworkNameSchema,
      to: ToSchema,
      total_price: PriceSchema,
    }),
  ),
  v.description('Inbound SMS'),
)

export type CsvSmsInbound = v.InferOutput<typeof CsvSmsInboundSchema>

export const ErrorCodeSchema = v.pipe(
  v.string(),
  v.description('Error code of the request.'),
  v.metadata({ examples: ['0'] }),
)

export type ErrorCode = v.InferOutput<typeof ErrorCodeSchema>

export const ErrorCodeDescriptionSchema = v.pipe(
  v.string(),
  v.description('Description of the error code of the request.'),
  v.metadata({ examples: ['Delivered'] }),
)

export type ErrorCodeDescription = v.InferOutput<typeof ErrorCodeDescriptionSchema>

export const CsvSmsOutboundSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      client_ref: ClientRefSchema,
      country: CountrySchema,
      country_name: CountryNameSchema,
      currency: CurrencySchema,
      date_finalized: DateFinalizedSchema,
      date_received: DateSchema,
      direction: DirectionSchema,
      error_code: ErrorCodeSchema,
      error_code_description: ErrorCodeDescriptionSchema,
      from: FromSchema,
      latency: LatencySchema,
      message_body: MessageBodySchema,
      message_id: MessageIdSchema,
      network: NetworkSchema,
      network_name: NetworkNameSchema,
      status: SmsStatusSchema,
      to: ToSchema,
      total_price: PriceSchema,
    }),
  ),
  v.description('Outbound SMS'),
)

export type CsvSmsOutbound = v.InferOutput<typeof CsvSmsOutboundSchema>

export const EstimatedPriceSchema = v.pipe(
  v.string(),
  v.description('Estimated price of the verify request.'),
  v.metadata({ examples: ['0.042'] }),
)

export type EstimatedPrice = v.InferOutput<typeof EstimatedPriceSchema>

export const FirstEventDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date of the first verify event.'),
  v.metadata({ examples: ['2019-06-28T15:30:00+0000'] }),
)

export type FirstEventDate = v.InferOutput<typeof FirstEventDateSchema>

export const LastEventDateSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ),
  v.description('Date of the last verify event.'),
  v.metadata({ examples: ['2019-06-28T15:30:00+0000'] }),
)

export type LastEventDate = v.InferOutput<typeof LastEventDateSchema>

export const LocaleSchema = v.pipe(
  v.string(),
  v.description('Locale used for the TTS.'),
  v.metadata({ examples: ['en-gb'] }),
)

export type Locale = v.InferOutput<typeof LocaleSchema>

export const NumberTypeSchema = v.pipe(
  v.string(),
  v.description('Type of phone number to which requests are sent.'),
  v.metadata({ examples: ['MOBILE'] }),
)

export type NumberType = v.InferOutput<typeof NumberTypeSchema>

export const PricingModelSchema = v.pipe(
  v.string(),
  v.description('Pricing model used for this request.'),
  v.metadata({ examples: ['0'] }),
)

export type PricingModel = v.InferOutput<typeof PricingModelSchema>

export const SmsEventCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Number of sms sent for this verify request.'),
  v.metadata({ examples: ['1'] }),
)

export type SmsEventCount = v.InferOutput<typeof SmsEventCountSchema>

export const TtsEventCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('Number of tts sent for this verify request.'),
  v.metadata({ examples: ['1'] }),
)

export type TtsEventCount = v.InferOutput<typeof TtsEventCountSchema>

export const VerifyStatusSchema = v.pipe(
  v.string(),
  v.description('Status of the verify request.'),
  v.metadata({ examples: ['SUCCESS'] }),
)

export type VerifyStatus = v.InferOutput<typeof VerifyStatusSchema>

export const CsvVerifySchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      country: CountrySchema,
      country_name: CountryNameSchema,
      currency: CurrencySchema,
      date_finalized: DateFinalizedSchema,
      date_received: DateSchema,
      estimated_price: EstimatedPriceSchema,
      first_event_date: FirstEventDateSchema,
      from: FromSchema,
      last_event_date: LastEventDateSchema,
      locale: LocaleSchema,
      network: NetworkSchema,
      network_name: NetworkNameSchema,
      number_type: NumberTypeSchema,
      price: PriceSchema,
      pricing_model: PricingModelSchema,
      request_id: RequestIdSchema,
      sms_event_count: SmsEventCountSchema,
      to: ToSchema,
      tts_event_count: TtsEventCountSchema,
      verify_status: VerifyStatusSchema,
    }),
  ),
  v.description('Verify'),
)

export type CsvVerify = v.InferOutput<typeof CsvVerifySchema>

export const VoiceStatusDescriptionSchema = v.pipe(
  v.string(),
  v.description('Description of the status of the call.'),
  v.metadata({ examples: ['The call was successful.'] }),
)

export type VoiceStatusDescription = v.InferOutput<typeof VoiceStatusDescriptionSchema>

export const CsvVoiceSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      call_id: RequestIdSchema,
      country: CountrySchema,
      country_name: CountryNameSchema,
      currency: CurrencySchema,
      date_end: CallEndDateSchema,
      date_start: CallStartDateSchema,
      direction: DirectionSchema,
      duration: DurationSchema,
      from: FromSchema,
      network: NetworkSchema,
      network_name: NetworkNameSchema,
      price: PriceSchema,
      status: VoiceStatusSchema,
      status_description: VoiceStatusDescriptionSchema,
      to: ToSchema,
      total_price: TotalPriceSchema,
    }),
  ),
  v.description('Voice Call'),
)

export type CsvVoice = v.InferOutput<typeof CsvVoiceSchema>

export const CsvWebsocketsSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      call_id: RequestIdSchema,
      currency: CurrencySchema,
      date_end: CallEndDateSchema,
      date_start: CallStartDateSchema,
      duration: DurationSchema,
      price: PriceSchema,
      status: WebsocketStatusSchema,
      total_price: TotalPriceSchema,
    }),
  ),
  v.description('WebSocket Call'),
)

export type CsvWebsockets = v.InferOutput<typeof CsvWebsocketsSchema>

export const FileIdSchema = v.pipe(
  v.string(),
  v.description('Id of the generated report file.'),
  v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
)

export type FileId = v.InferOutput<typeof FileIdSchema>

export const IdsNotFoundSchema = v.pipe(
  v.string(),
  v.description(
    'If you request multiple records using a comma-separated list of UUIDs, then the UUIDs of any records not found are listed in this field.',
  ),
  v.metadata({
    examples: ['7b10a0c2-1a05-11eb-bad9-38f9d331649,7b1091b8-1a05-11eb-bad9-38f9d331493'],
  }),
)

export type IdsNotFound = v.InferOutput<typeof IdsNotFoundSchema>

export const InAppVoiceResponseCreateReportSchema = v.pipe(
  v.intersect([ReportResponseCreateReportSchema, InAppVoiceFieldsSchema]),
  v.description('In App Voice'),
)

export type InAppVoiceResponseCreateReport = v.InferOutput<
  typeof InAppVoiceResponseCreateReportSchema
>

export const InAppVoiceResponseGetReportSchema = v.pipe(
  v.intersect([ReportResponseSchema, InAppVoiceFieldsSchema]),
  v.description('In App Voice'),
)

export type InAppVoiceResponseGetReport = v.InferOutput<typeof InAppVoiceResponseGetReportSchema>

export const InstanceSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] }),
)

export type Instance = v.InferOutput<typeof InstanceSchema>

export const JsonSmsInboundSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      country: CountrySchema,
      country_name: CountryNameSchema,
      currency: CurrencySchema,
      date_received: DateSchema,
      direction: v.intersect([
        DirectionSchema,
        v.pipe(v.any(), v.metadata({ examples: ['inbound'] })),
      ]),
      from: FromSchema,
      message_id: MessageIdSchema,
      network: NetworkSchema,
      network_name: NetworkNameSchema,
      to: ToSchema,
      total_price: PriceSchema,
    }),
  ),
  v.description('Inbound SMS'),
)

export type JsonSmsInbound = v.InferOutput<typeof JsonSmsInboundSchema>

export const JsonSmsInboundWithBodySchema = v.intersect([
  JsonSmsInboundSchema,
  v.partial(v.object({ message_body: MessageBodySchema })),
])

export type JsonSmsInboundWithBody = v.InferOutput<typeof JsonSmsInboundWithBodySchema>

export const JsonSmsOutboundSchema = v.pipe(
  v.partial(
    v.object({
      account_id: AccountIdSchema,
      client_ref: ClientRefSchema,
      concatenated: ConcatenatedSchema,
      country: CountrySchema,
      country_name: CountryNameSchema,
      currency: CurrencySchema,
      date_finalized: DateFinalizedSchema,
      date_received: DateSchema,
      direction: DirectionSchema,
      error_code: ErrorCodeSchema,
      error_code_description: ErrorCodeDescriptionSchema,
      from: FromSchema,
      latency: LatencySchema,
      message_id: MessageIdSchema,
      network: NetworkSchema,
      network_name: NetworkNameSchema,
      status: SmsStatusSchema,
      to: ToSchema,
      total_price: PriceSchema,
    }),
  ),
  v.description('Outbound SMS'),
)

export type JsonSmsOutbound = v.InferOutput<typeof JsonSmsOutboundSchema>

export const JsonSmsOutboundWithBodySchema = v.intersect([
  JsonSmsOutboundSchema,
  v.partial(v.object({ message_body: MessageBodySchema })),
])

export type JsonSmsOutboundWithBody = v.InferOutput<typeof JsonSmsOutboundWithBodySchema>

export const MessagesResponseCreateReportSchema = v.pipe(
  v.intersect([ReportResponseCreateReportSchema, MessagesFieldsSchema]),
  v.description('Messages'),
)

export type MessagesResponseCreateReport = v.InferOutput<typeof MessagesResponseCreateReportSchema>

export const MessagesResponseGetReportSchema = v.pipe(
  v.intersect([ReportResponseSchema, MessagesFieldsSchema]),
  v.description('Messages'),
)

export type MessagesResponseGetReport = v.InferOutput<typeof MessagesResponseGetReportSchema>

export const NumberInsightResponseCreateReportSchema = v.pipe(
  v.intersect([ReportResponseCreateReportSchema, NumberInsightFieldsSchema]),
  v.description('Number Insight'),
)

export type NumberInsightResponseCreateReport = v.InferOutput<
  typeof NumberInsightResponseCreateReportSchema
>

export const NumberInsightResponseGetReportSchema = v.pipe(
  v.intersect([ReportResponseSchema, NumberInsightFieldsSchema]),
  v.description('Number Insight'),
)

export type NumberInsightResponseGetReport = v.InferOutput<
  typeof NumberInsightResponseGetReportSchema
>

export const ReportResponseTopLevelSchema = v.partial(
  v.object({
    _links: v.partial(
      v.object({
        self: v.partial(
          v.object({
            href: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'https://api.nexmo.com/v2/reports/records?product=SMS&direction=outbound&date_start=2020-03-05T13%3A00%3A00Z&date_end=2020-03-05T14%0A00%3A00Z&account_id=abcdef01',
                ],
              }),
            ),
          }),
        ),
      }),
    ),
    account_id: AccountIdSchema,
    currency: CurrencySchema,
    ids_not_found: IdsNotFoundSchema,
    price: PriceSchema,
    received_at: ReceiveTimeSchema,
    request_id: RequestIdSchema,
    request_status: RequestStatusSchema,
  }),
)

export type ReportResponseTopLevel = v.InferOutput<typeof ReportResponseTopLevelSchema>

export const SmsResponseCreateReportSchema = v.pipe(
  v.intersect([ReportResponseCreateReportSchema, SmsFieldsSchema]),
  v.description('SMS'),
)

export type SmsResponseCreateReport = v.InferOutput<typeof SmsResponseCreateReportSchema>

export const SmsResponseGetReportSchema = v.pipe(
  v.intersect([ReportResponseSchema, SmsFieldsSchema]),
  v.description('SMS'),
)

export type SmsResponseGetReport = v.InferOutput<typeof SmsResponseGetReportSchema>

export const VerifyApiResponseCreateReportSchema = v.pipe(
  v.intersect([ReportResponseCreateReportSchema, VerifyApiFieldsSchema]),
  v.description('Verify'),
)

export type VerifyApiResponseCreateReport = v.InferOutput<
  typeof VerifyApiResponseCreateReportSchema
>

export const VerifyApiResponseGetReportSchema = v.pipe(
  v.intersect([ReportResponseSchema, VerifyApiFieldsSchema]),
  v.description('Verify'),
)

export type VerifyApiResponseGetReport = v.InferOutput<typeof VerifyApiResponseGetReportSchema>

export const VoiceCallResponseCreateReportSchema = v.pipe(
  v.intersect([ReportResponseCreateReportSchema, VoiceCallFieldsSchema]),
  v.description('Voice Call'),
)

export type VoiceCallResponseCreateReport = v.InferOutput<
  typeof VoiceCallResponseCreateReportSchema
>

export const VoiceCallResponseGetReportSchema = v.pipe(
  v.intersect([ReportResponseSchema, VoiceCallFieldsSchema]),
  v.description('Voice Call'),
)

export type VoiceCallResponseGetReport = v.InferOutput<typeof VoiceCallResponseGetReportSchema>

export const WebsocketCallResponseCreateReportSchema = v.pipe(
  v.intersect([ReportResponseCreateReportSchema, WebsocketCallFieldsSchema]),
  v.description('WebSocket Call'),
)

export type WebsocketCallResponseCreateReport = v.InferOutput<
  typeof WebsocketCallResponseCreateReportSchema
>

export const WebsocketCallResponseGetReportSchema = v.pipe(
  v.intersect([ReportResponseSchema, WebsocketCallFieldsSchema]),
  v.description('WebSocket Call'),
)

export type WebsocketCallResponseGetReport = v.InferOutput<
  typeof WebsocketCallResponseGetReportSchema
>

export const AccountIdParamsSchema = v.pipe(v.string(), v.codePoints(8))

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const _401Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.metadata({ examples: ['You did not provide correct credentials.'] }),
          ),
          instance: v.pipe(
            v.string(),
            v.metadata({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] }),
          ),
          title: v.pipe(v.string(), v.metadata({ examples: ['Unauthorized'] })),
          type: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://developer.nexmo.com/api-errors#unauthorized'] }),
          ),
        }),
      ),
    },
  },
  description: 'Unauthorized',
}
export const _403Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.metadata({ examples: ['User not authorized to query the requested data.'] }),
          ),
          instance: v.pipe(
            v.string(),
            v.metadata({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] }),
          ),
          title: v.pipe(v.string(), v.metadata({ examples: ['Forbidden'] })),
          type: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://developer.nexmo.com/api-errors#forbidden'] }),
          ),
        }),
      ),
    },
  },
  description: 'Forbidden',
}
export const _404Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'Report aaaaaaaa-bbbb-cccc-dddd-0123456789ab does not exist, or you do not have access.',
              ],
            }),
          ),
          instance: v.pipe(
            v.string(),
            v.metadata({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] }),
          ),
          title: v.pipe(v.string(), v.metadata({ examples: ['Invalid report ID'] })),
          type: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://developer.nexmo.com/api-errors#not-found'] }),
          ),
        }),
      ),
    },
  },
  description: 'Not found',
}
export const _409Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          detail: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'The job is already in a terminated state such as `SUCCESS`, `TRUNCATED`, `FAILED` or `ABORTED`.',
              ],
            }),
          ),
          instance: v.pipe(
            v.string(),
            v.metadata({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] }),
          ),
          title: v.pipe(v.string(), v.metadata({ examples: ['Invalid Abort Operation'] })),
          type: v.pipe(
            v.string(),
            v.metadata({
              examples: ['https://developer.nexmo.com/api-errors/reports#invalid-abort-operation'],
            }),
          ),
        }),
      ),
    },
  },
  description: 'Invalid Abort Operation',
}
export const _422Response = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          detail: v.pipe(v.string(), v.metadata({ examples: ['Unprocessable entity.'] })),
          instance: v.pipe(
            v.string(),
            v.metadata({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] }),
          ),
          title: v.pipe(v.string(), v.metadata({ examples: ['Unprocessable entity'] })),
          type: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://developer.nexmo.com/api-errors#not-found'] }),
          ),
        }),
      ),
    },
  },
  description: 'Unprocessable entity',
}
export const _400JsonResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          detail: v.pipe(v.string(), v.metadata({ examples: ['Malformed JSON payload.'] })),
          instance: v.pipe(
            v.string(),
            v.metadata({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] }),
          ),
          title: v.pipe(v.string(), v.metadata({ examples: ['Malformed JSON'] })),
          type: v.pipe(
            v.string(),
            v.metadata({ examples: ['https://developer.nexmo.com/api-errors#invalid-json'] }),
          ),
        }),
      ),
    },
  },
  description: 'Bad Request',
}
export const _400ParamsResponse = {
  content: {
    'application/json': {
      schema: v.partial(
        v.object({
          detail: v.pipe(v.string(), v.metadata({ examples: ['Invalid request parameter.'] })),
          instance: v.pipe(
            v.string(),
            v.metadata({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] }),
          ),
          title: v.pipe(v.string(), v.metadata({ examples: ['Invalid request parameter'] })),
          type: v.pipe(
            v.string(),
            v.metadata({
              examples: [
                'https://developer.nexmo.com/api-errors/reports#invalid-request-parameters',
              ],
            }),
          ),
        }),
      ),
    },
  },
  description: 'Bad Request',
}
export const CsvReportResponseResponse = {
  content: {
    'application/octet-stream': {
      schema: v.partial(
        v.object({
          report: v.pipe(
            v.array(
              v.union([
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
            ),
            v.description('The report in CSV format inside the zip archive.'),
          ),
        }),
      ),
    },
  },
  description: 'Zip file containing CSV files',
}
export const JsonRecordResponseResponse = {
  content: {
    'application/json': {
      schema: v.union([
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                direction: v.pipe(
                  v.picklist(['inbound', 'outbound']),
                  v.description(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  v.metadata({ examples: ['outbound'] }),
                ),
                include_message: v.pipe(
                  v.boolean(),
                  v.description('Include the text of messages in the report.'),
                  v.metadata({ examples: ['true'] }),
                ),
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductSmsSchema,
                records: v.pipe(
                  v.array(JsonSmsOutboundWithBodySchema),
                  v.description('Records in JSON format'),
                ),
                show_concatenated: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                  v.metadata({ examples: ['false'] }),
                ),
              }),
            ),
            v.description('SMS (Outbound)'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                direction: v.pipe(
                  v.picklist(['inbound', 'outbound']),
                  v.description(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  v.metadata({ examples: ['inbound'] }),
                ),
                include_message: v.pipe(
                  v.boolean(),
                  v.description('Include the text of messages in the report.'),
                  v.metadata({ examples: ['true'] }),
                ),
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductSmsSchema,
                records: v.pipe(
                  v.array(JsonSmsInboundWithBodySchema),
                  v.description('Records in JSON format'),
                ),
                show_concatenated: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                  v.metadata({ examples: ['false'] }),
                ),
              }),
            ),
            v.description('SMS (Inbound)'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                direction: DirectionSchema,
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductVoiceSchema,
                records: v.pipe(v.array(CsvVoiceSchema), v.description('Records in JSON format')),
              }),
            ),
            v.description('Voice Call'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductInAppVoiceSchema,
                records: v.pipe(
                  v.array(CsvInAppVoiceSchema),
                  v.description('Records in JSON format'),
                ),
              }),
            ),
            v.description('In App Voice'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductWebsocketSchema,
                records: v.pipe(
                  v.array(CsvWebsocketsSchema),
                  v.description('Records in JSON format'),
                ),
              }),
            ),
            v.description('WebSocket Call'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductVerifySchema,
                records: v.pipe(v.array(CsvVerifySchema), v.description('Records in JSON format')),
              }),
            ),
            v.description('Verify'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductNiSchema,
                records: v.pipe(v.array(CsvNiSchema), v.description('Records in JSON format')),
              }),
            ),
            v.description('Number Insight'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                direction: v.pipe(
                  v.picklist(['inbound', 'outbound']),
                  v.description(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  v.metadata({ examples: ['outbound'] }),
                ),
                include_message: v.pipe(
                  v.boolean(),
                  v.description('Include the text of messages in the report.'),
                  v.metadata({ examples: ['true'] }),
                ),
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductMessagesSchema,
                records: v.pipe(
                  v.array(CsvMessagesOutboundSchema),
                  v.description('Records in JSON format'),
                ),
                show_concatenated: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                  v.metadata({ examples: ['true'] }),
                ),
              }),
            ),
            v.description('Messages (Outbound)'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                direction: v.pipe(
                  v.picklist(['inbound', 'outbound']),
                  v.description(
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  ),
                  v.metadata({ examples: ['inbound'] }),
                ),
                include_message: v.pipe(
                  v.boolean(),
                  v.description('Include the text of messages in the report.'),
                  v.metadata({ examples: ['true'] }),
                ),
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductMessagesSchema,
                records: v.pipe(
                  v.array(CsvMessagesInboundSchema),
                  v.description('Records in JSON format'),
                ),
                show_concatenated: v.pipe(
                  v.boolean(),
                  v.description(
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  ),
                  v.metadata({ examples: ['true'] }),
                ),
              }),
            ),
            v.description('Messages (Inbound)'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductAsrSchema,
                records: v.pipe(v.array(CsvAsrSchema), v.description('Records in JSON format')),
              }),
            ),
            v.description('ASR'),
          ),
        ]),
        v.intersect([
          ReportResponseTopLevelSchema,
          v.pipe(
            v.partial(
              v.object({
                items_count: v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description('The number of returned records'),
                  v.metadata({ examples: [1] }),
                ),
                product: ProductConversationsSchema,
                records: v.pipe(
                  v.array(CsvConversationsSchema),
                  v.description('Records in JSON format'),
                ),
              }),
            ),
            v.description('Conversations'),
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
      schema: v.partial(
        v.object({
          items_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of reports in the list.'),
          ),
          reports: v.pipe(
            v.array(
              v.union([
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
            ),
            v.description('The list of reports.'),
          ),
          self_link: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('URI of this search.'),
            v.metadata({ examples: ['https://api.nexmo.com/v2/reports/'] }),
          ),
        }),
      ),
    },
  },
  description: 'OK',
}
export const ReportResponsesResponse = {
  content: {
    'application/json': {
      schema: v.union([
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
      schema: v.union([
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

export const getV2ReportsHandler = defineHandler({
  query: v.object({
    account_id: v.pipe(v.string(), v.codePoints(8)),
    status: v.string(),
    date_from: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    date_to: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  }),
  response: v.partial(
    v.object({
      items_count: v.pipe(
        v.pipe(v.number(), v.integer()),
        v.description('The number of reports in the list.'),
      ),
      reports: v.pipe(
        v.array(
          v.union([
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
        ),
        v.description('The list of reports.'),
      ),
      self_link: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('URI of this search.'),
        v.metadata({ examples: ['https://api.nexmo.com/v2/reports/'] }),
      ),
    }),
  ),
})

export const postV2ReportsHandler = defineHandler({
  json: v.union([
    v.intersect([SMSSchema, v.object({ product: v.literal('SMS') })]),
    v.intersect([VOICECALLSchema, v.object({ product: v.literal('VOICE-CALL') })]),
    v.intersect([INAPPVOICESchema, v.object({ product: v.literal('IN-APP-VOICE') })]),
    v.intersect([WEBSOCKETCALLSchema, v.object({ product: v.literal('WEBSOCKET-CALL') })]),
    v.intersect([VERIFYAPISchema, v.object({ product: v.literal('VERIFY-API') })]),
    v.intersect([NUMBERINSIGHTSchema, v.object({ product: v.literal('NUMBER-INSIGHT') })]),
    v.intersect([MESSAGESSchema, v.object({ product: v.literal('MESSAGES') })]),
    v.intersect([CONVERSATIONSSchema, v.object({ product: v.literal('CONVERSATIONS') })]),
    v.intersect([ASRSchema, v.object({ product: v.literal('ASR') })]),
  ]),
  response: v.union([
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
})

export const getV2ReportsRecordsHandler = defineHandler({
  query: v.object({
    account_id: v.pipe(v.string(), v.codePoints(8)),
    product: v.picklist([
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
    ]),
    direction: v.optional(v.picklist(['inbound', 'outbound'])),
    id: v.optional(v.string()),
    date_start: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    date_end: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    include_message: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
      'false',
    ),
    show_concatenated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        v.union([v.literal(true), v.literal(false)]),
      ),
      'false',
    ),
    status: v.optional(
      v.picklist([
        'delivered',
        'expired',
        'failed',
        'rejected',
        'accepted',
        'buffered',
        'unknown',
        'deleted',
      ]),
    ),
  }),
  response: v.union([
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            direction: v.pipe(
              v.picklist(['inbound', 'outbound']),
              v.description(
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              ),
              v.metadata({ examples: ['outbound'] }),
            ),
            include_message: v.pipe(
              v.boolean(),
              v.description('Include the text of messages in the report.'),
              v.metadata({ examples: ['true'] }),
            ),
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductSmsSchema,
            records: v.pipe(
              v.array(JsonSmsOutboundWithBodySchema),
              v.description('Records in JSON format'),
            ),
            show_concatenated: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
              ),
              v.metadata({ examples: ['false'] }),
            ),
          }),
        ),
        v.description('SMS (Outbound)'),
      ),
    ]),
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            direction: v.pipe(
              v.picklist(['inbound', 'outbound']),
              v.description(
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              ),
              v.metadata({ examples: ['inbound'] }),
            ),
            include_message: v.pipe(
              v.boolean(),
              v.description('Include the text of messages in the report.'),
              v.metadata({ examples: ['true'] }),
            ),
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductSmsSchema,
            records: v.pipe(
              v.array(JsonSmsInboundWithBodySchema),
              v.description('Records in JSON format'),
            ),
            show_concatenated: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
              ),
              v.metadata({ examples: ['false'] }),
            ),
          }),
        ),
        v.description('SMS (Inbound)'),
      ),
    ]),
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            direction: DirectionSchema,
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductVoiceSchema,
            records: v.pipe(v.array(CsvVoiceSchema), v.description('Records in JSON format')),
          }),
        ),
        v.description('Voice Call'),
      ),
    ]),
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductInAppVoiceSchema,
            records: v.pipe(v.array(CsvInAppVoiceSchema), v.description('Records in JSON format')),
          }),
        ),
        v.description('In App Voice'),
      ),
    ]),
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductWebsocketSchema,
            records: v.pipe(v.array(CsvWebsocketsSchema), v.description('Records in JSON format')),
          }),
        ),
        v.description('WebSocket Call'),
      ),
    ]),
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductVerifySchema,
            records: v.pipe(v.array(CsvVerifySchema), v.description('Records in JSON format')),
          }),
        ),
        v.description('Verify'),
      ),
    ]),
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductNiSchema,
            records: v.pipe(v.array(CsvNiSchema), v.description('Records in JSON format')),
          }),
        ),
        v.description('Number Insight'),
      ),
    ]),
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            direction: v.pipe(
              v.picklist(['inbound', 'outbound']),
              v.description(
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              ),
              v.metadata({ examples: ['outbound'] }),
            ),
            include_message: v.pipe(
              v.boolean(),
              v.description('Include the text of messages in the report.'),
              v.metadata({ examples: ['true'] }),
            ),
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductMessagesSchema,
            records: v.pipe(
              v.array(CsvMessagesOutboundSchema),
              v.description('Records in JSON format'),
            ),
            show_concatenated: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
              ),
              v.metadata({ examples: ['true'] }),
            ),
          }),
        ),
        v.description('Messages (Outbound)'),
      ),
    ]),
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            direction: v.pipe(
              v.picklist(['inbound', 'outbound']),
              v.description(
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              ),
              v.metadata({ examples: ['inbound'] }),
            ),
            include_message: v.pipe(
              v.boolean(),
              v.description('Include the text of messages in the report.'),
              v.metadata({ examples: ['true'] }),
            ),
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductMessagesSchema,
            records: v.pipe(
              v.array(CsvMessagesInboundSchema),
              v.description('Records in JSON format'),
            ),
            show_concatenated: v.pipe(
              v.boolean(),
              v.description(
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
              ),
              v.metadata({ examples: ['true'] }),
            ),
          }),
        ),
        v.description('Messages (Inbound)'),
      ),
    ]),
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductAsrSchema,
            records: v.pipe(v.array(CsvAsrSchema), v.description('Records in JSON format')),
          }),
        ),
        v.description('ASR'),
      ),
    ]),
    v.intersect([
      ReportResponseTopLevelSchema,
      v.pipe(
        v.partial(
          v.object({
            items_count: v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('The number of returned records'),
              v.metadata({ examples: [1] }),
            ),
            product: ProductConversationsSchema,
            records: v.pipe(
              v.array(CsvConversationsSchema),
              v.description('Records in JSON format'),
            ),
          }),
        ),
        v.description('Conversations'),
      ),
    ]),
  ]),
})

export const getV2ReportsReportIdHandler = defineHandler({
  param: v.object({
    report_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
    ),
  }),
  response: v.union([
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
})

export const deleteV2ReportsReportIdHandler = defineHandler({
  param: v.object({
    report_id: v.pipe(
      v.string(),
      v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
    ),
  }),
  response: v.union([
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
})

export const getV3MediaFileIdHandler = defineHandler({
  param: v.object({
    file_id: v.pipe(v.string(), v.metadata({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] })),
  }),
})
