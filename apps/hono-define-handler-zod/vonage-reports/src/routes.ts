import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const AccountIdSchema = z
  .string()
  .meta({
    description:
      'The account ID (API key) you wish to search for. This can differ from the API key in the authorization header because some accounts can request reports for other accounts, e.g. a primary account owner wants to create a report for one of its subaccounts.',
    examples: ['abcdef01'],
  })

export type AccountId = z.infer<typeof AccountIdSchema>

export const CallbackUrlSchema = z
  .url()
  .meta({
    description:
      'URL to send a callback upon completion of the report. This POST callback contains the same information as the response to [Get status of report](/api/reports#get-report).',
    examples: ['https://requestb.in/12345'],
  })

export type CallbackUrl = z.infer<typeof CallbackUrlSchema>

export const DateEndSchema = z.iso
  .date()
  .meta({
    description:
      'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when report should end.  It is exclusive, i.e. the provided value is strictly greater than the value in the field `date_received` in the CDR. <br>If unspecified, defaults to the current time.\n',
    examples: ['2018-01-01T00:00:00+00:00'],
  })

export type DateEnd = z.infer<typeof DateEndSchema>

export const DateStartSchema = z.iso
  .date()
  .meta({
    description:
      'ISO-8601 extended time zone offset or ISO-8601 UTC zone offset formatted date (format `yyyy-mm-ddThh:mm:ss[.sss]±hh:mm` or `yyyy-mm-ddThh:mm:ss[.sss]Z`) for when reports  should begin. It filters on the time the API call was received by Vonage and corresponds to the field `date_received` (`date_start` for Voice) in the report file. It is inclusive, i.e. the provided value is less than or equal to the value in the field `date_received` (`date_start` for Voice) in the CDR.<br>If unspecified, defaults  to seven days ago.\n',
    examples: ['2017-12-01T00:00:00+00:00'],
  })

export type DateStart = z.infer<typeof DateStartSchema>

export const IncludeSubaccountsSchema = z
  .union([z.literal(true), z.literal(false)])
  .default(false)
  .meta({ description: 'Whether to include subaccounts or not.', examples: ['false'] })

export type IncludeSubaccounts = z.infer<typeof IncludeSubaccountsSchema>

export const ProductSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({ description: 'Which product you wish to generate a report for.', examples: ['SMS'] })

export type Product = z.infer<typeof ProductSchema>

export const ReportRequestSchema = z.object({
  account_id: AccountIdSchema,
  callback_url: CallbackUrlSchema.exactOptional(),
  date_end: DateEndSchema.exactOptional(),
  date_start: DateStartSchema.exactOptional(),
  include_subaccounts: IncludeSubaccountsSchema.exactOptional(),
  product: ProductSchema,
})

export type ReportRequest = z.infer<typeof ReportRequestSchema>

export const DirectionSchema = z
  .enum(['inbound', 'outbound'])
  .meta({
    description:
      'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
    examples: ['outbound'],
  })

export type Direction = z.infer<typeof DirectionSchema>

export const FromSchema = z
  .string()
  .meta({ description: 'Request from this number.', examples: ['441234567890'] })

export type From = z.infer<typeof FromSchema>

export const ProductAsrSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({ description: 'Which product you wish to generate a report for.', examples: ['ASR'] })

export type ProductAsr = z.infer<typeof ProductAsrSchema>

export const AsrStatusSchema = z
  .enum(['ok', 'error'])
  .meta({ description: 'Search only for ASR with corresponding status.', examples: ['ok'] })

export type AsrStatus = z.infer<typeof AsrStatusSchema>

export const ToSchema = z
  .string()
  .meta({ description: 'Request to this number.', examples: ['441234567890'] })

export type To = z.infer<typeof ToSchema>

export const AsrFieldsSchema = z
  .object({
    direction: DirectionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    product: ProductAsrSchema.exactOptional(),
    status: AsrStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
  })
  .meta({ description: 'ASR' })

export type AsrFields = z.infer<typeof AsrFieldsSchema>

export const ASRSchema = z
  .intersection(ReportRequestSchema, AsrFieldsSchema)
  .meta({ description: 'ASR' })

export type ASR = z.infer<typeof ASRSchema>

export const ConversationIdSchema = z
  .string()
  .meta({
    description:
      'Search only for events sent to this particular Conversation. This should include the "CON-" prefix.',
    examples: ['CON-abc123'],
  })

export type ConversationId = z.infer<typeof ConversationIdSchema>

export const ProductConversationsSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['CONVERSATIONS'],
  })

export type ProductConversations = z.infer<typeof ProductConversationsSchema>

export const StatusSchema = z
  .string()
  .meta({
    description: 'Search only for conversation events with the specified event status.',
    examples: ['0'],
  })

export type Status = z.infer<typeof StatusSchema>

export const ConversationsFieldsSchema = z
  .object({
    conversation_id: ConversationIdSchema.exactOptional(),
    product: ProductConversationsSchema.exactOptional(),
    status: StatusSchema.exactOptional(),
  })
  .meta({ description: 'Conversations' })

export type ConversationsFields = z.infer<typeof ConversationsFieldsSchema>

export const CONVERSATIONSSchema = z
  .intersection(ReportRequestSchema, ConversationsFieldsSchema)
  .meta({ description: 'Conversations' })

export type CONVERSATIONS = z.infer<typeof CONVERSATIONSSchema>

export const CallConversationIdSchema = z
  .string()
  .meta({
    description:
      'Search only for In App Voive calls attached to this particular Conversation. This should include the "CON-" prefix.',
    examples: ['CON-abc123'],
  })

export type CallConversationId = z.infer<typeof CallConversationIdSchema>

export const ProductInAppVoiceSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['IN-APP-VOICE'],
  })

export type ProductInAppVoice = z.infer<typeof ProductInAppVoiceSchema>

export const InAppVoiceFieldsSchema = z
  .object({
    conversation_id: CallConversationIdSchema.exactOptional(),
    product: ProductInAppVoiceSchema.exactOptional(),
  })
  .meta({ description: 'In App Voice' })

export type InAppVoiceFields = z.infer<typeof InAppVoiceFieldsSchema>

export const INAPPVOICESchema = z
  .intersection(ReportRequestSchema, InAppVoiceFieldsSchema)
  .meta({ description: 'In App Voice' })

export type INAPPVOICE = z.infer<typeof INAPPVOICESchema>

export const IdSchema = z
  .string()
  .meta({
    description: 'Search only messages with the specified uuid.',
    examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  })

export type Id = z.infer<typeof IdSchema>

export const IncludeMessageSchema = z
  .boolean()
  .default(false)
  .meta({ description: 'Include the text of messages in the report.', examples: ['true'] })

export type IncludeMessage = z.infer<typeof IncludeMessageSchema>

export const ProductMessagesSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({ description: 'Which product you wish to generate a report for.', examples: ['MESSAGES'] })

export type ProductMessages = z.infer<typeof ProductMessagesSchema>

export const MessagesFieldsSchema = z
  .looseObject({
    direction: DirectionSchema,
    from: FromSchema.exactOptional(),
    id: IdSchema.exactOptional(),
    include_message: IncludeMessageSchema.exactOptional(),
    product: ProductMessagesSchema,
    to: ToSchema.exactOptional(),
  })
  .refine((val) => ['account_id'].every((key) => key in val))
  .meta({ description: 'Messages' })

export type MessagesFields = z.infer<typeof MessagesFieldsSchema>

export const MESSAGESSchema = z
  .intersection(ReportRequestSchema, MessagesFieldsSchema)
  .meta({ description: 'Messages' })

export type MESSAGES = z.infer<typeof MESSAGESSchema>

export const NetworkSchema = z
  .string()
  .meta({ description: 'Network used to send the request.', examples: ['23415'] })

export type Network = z.infer<typeof NetworkSchema>

export const NumberSchema = z
  .string()
  .meta({ description: 'Search only request for the target number.', examples: ['441234567890'] })

export type Number = z.infer<typeof NumberSchema>

export const ProductNiSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['NUMBER-INSIGHT'],
  })

export type ProductNi = z.infer<typeof ProductNiSchema>

export const NumberInsightFieldsSchema = z
  .object({
    network: NetworkSchema.exactOptional(),
    number: NumberSchema.exactOptional(),
    product: ProductNiSchema.exactOptional(),
  })
  .meta({ description: 'Number Insight' })

export type NumberInsightFields = z.infer<typeof NumberInsightFieldsSchema>

export const NUMBERINSIGHTSchema = z
  .intersection(ReportRequestSchema, NumberInsightFieldsSchema)
  .meta({ description: 'Number Insight' })

export type NUMBERINSIGHT = z.infer<typeof NUMBERINSIGHTSchema>

export const AccountRefSchema = z
  .string()
  .length(40)
  .meta({ description: 'Search for messages with this `account_ref`.' })

export type AccountRef = z.infer<typeof AccountRefSchema>

export const ClientRefSchema = z
  .string()
  .length(40)
  .meta({ description: 'Search for messages with this `client_ref`.' })

export type ClientRef = z.infer<typeof ClientRefSchema>

export const ProductSmsSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({ description: 'Which product you wish to generate a report for.', examples: ['SMS'] })

export type ProductSms = z.infer<typeof ProductSmsSchema>

export const ShowConcatenatedSchema = z
  .boolean()
  .default(false)
  .meta({
    description: 'Indicates whether the SMS was split up into multiple parts (due to its length).',
    examples: ['false'],
  })

export type ShowConcatenated = z.infer<typeof ShowConcatenatedSchema>

export const SmsStatusSchema = z
  .enum(['delivered', 'expired', 'failed', 'rejected', 'accepted', 'buffered', 'unknown'])
  .meta({
    description: 'Search only for sms with the corresponding status.',
    examples: ['delivered'],
  })

export type SmsStatus = z.infer<typeof SmsStatusSchema>

export const SmsFieldsSchema = z
  .looseObject({
    account_ref: AccountRefSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    direction: DirectionSchema,
    from: FromSchema.exactOptional(),
    include_message: IncludeMessageSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    product: ProductSmsSchema,
    show_concatenated: ShowConcatenatedSchema.exactOptional(),
    status: SmsStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
  })
  .refine((val) => ['account_id'].every((key) => key in val))
  .meta({ description: 'SMS' })

export type SmsFields = z.infer<typeof SmsFieldsSchema>

export const SMSSchema = z
  .intersection(ReportRequestSchema, SmsFieldsSchema)
  .meta({ description: 'SMS' })

export type SMS = z.infer<typeof SMSSchema>

export const ProductVerifySchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['VERIFY-API'],
  })

export type ProductVerify = z.infer<typeof ProductVerifySchema>

export const VerifyApiFieldsSchema = z
  .object({
    network: NetworkSchema.exactOptional(),
    product: ProductVerifySchema.exactOptional(),
    to: ToSchema.exactOptional(),
  })
  .meta({ description: 'Verify' })

export type VerifyApiFields = z.infer<typeof VerifyApiFieldsSchema>

export const VERIFYAPISchema = z
  .intersection(ReportRequestSchema, VerifyApiFieldsSchema)
  .meta({ description: 'Verify' })

export type VERIFYAPI = z.infer<typeof VERIFYAPISchema>

export const ProductVoiceSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['VOICE-CALL'],
  })

export type ProductVoice = z.infer<typeof ProductVoiceSchema>

export const VoiceStatusSchema = z
  .enum(['answered', 'machine', 'error', 'failed'])
  .meta({
    description: 'Search only for voice call with the corresponding status.',
    examples: ['started'],
  })

export type VoiceStatus = z.infer<typeof VoiceStatusSchema>

export const VoiceCallFieldsSchema = z
  .object({
    direction: DirectionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    product: ProductVoiceSchema.exactOptional(),
    status: VoiceStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
  })
  .meta({ description: 'Voice Call' })

export type VoiceCallFields = z.infer<typeof VoiceCallFieldsSchema>

export const VOICECALLSchema = z
  .intersection(ReportRequestSchema, VoiceCallFieldsSchema)
  .meta({ description: 'Voice Call' })

export type VOICECALL = z.infer<typeof VOICECALLSchema>

export const ProductWebsocketSchema = z
  .enum([
    'SMS',
    'VOICE-CALL',
    'IN-APP-VOICE',
    'WEBSOCKET-CALL',
    'VERIFY-API',
    'NUMBER-INSIGHT',
    'MESSAGES',
    'CONVERSATIONS',
    'ASR',
  ])
  .meta({
    description: 'Which product you wish to generate a report for.',
    examples: ['WEBSOCKET-CALL'],
  })

export type ProductWebsocket = z.infer<typeof ProductWebsocketSchema>

export const WebsocketStatusSchema = z
  .string()
  .meta({
    description: 'Search only for WebSocket call with corresponding status.',
    examples: [200],
  })

export type WebsocketStatus = z.infer<typeof WebsocketStatusSchema>

export const WebsocketCallFieldsSchema = z
  .object({
    product: ProductWebsocketSchema.exactOptional(),
    status: WebsocketStatusSchema.exactOptional(),
  })
  .meta({ description: 'WebSocket Call' })

export type WebsocketCallFields = z.infer<typeof WebsocketCallFieldsSchema>

export const WEBSOCKETCALLSchema = z
  .intersection(ReportRequestSchema, WebsocketCallFieldsSchema)
  .meta({ description: 'WebSocket Call' })

export type WEBSOCKETCALL = z.infer<typeof WEBSOCKETCALLSchema>

export const LinksSchema = z.object({
  download_report: z
    .object({
      href: z
        .url()
        .meta({
          description: 'URL pointing to the generated report.',
          examples: ['https://api.nexmo.com/v3/media/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        })
        .exactOptional(),
    })
    .exactOptional(),
  self: z
    .object({
      href: z
        .url()
        .meta({
          description: 'URI of this document.',
          examples: ['https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type Links = z.infer<typeof LinksSchema>

export const LinksCreateReportSchema = z.object({
  self: z
    .object({
      href: z
        .url()
        .meta({
          description: 'URI of this document.',
          examples: ['https://api.nexmo.com/v2/reports/aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
        })
        .exactOptional(),
    })
    .exactOptional(),
})

export type LinksCreateReport = z.infer<typeof LinksCreateReportSchema>

export const ApplicationIdSchema = z
  .string()
  .meta({ description: 'Search only for requests attached to a particular Application ID.' })

export type ApplicationId = z.infer<typeof ApplicationIdSchema>

export const ReceiveTimeSchema = z.iso
  .date()
  .meta({
    description: 'Time at which the report request was received by the service.',
    examples: ['2019-06-28T15:30:00+0000'],
  })

export type ReceiveTime = z.infer<typeof ReceiveTimeSchema>

export const RequestIdSchema = z
  .string()
  .meta({ description: 'UUID of the request.', examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] })

export type RequestId = z.infer<typeof RequestIdSchema>

export const RequestStatusCreateReportSchema = z
  .enum(['PENDING', 'PROCESSING', 'SUCCESS', 'ABORTED', 'FAILED', 'TRUNCATED'])
  .meta({ description: 'Status of the request.', examples: ['PENDING'] })

export type RequestStatusCreateReport = z.infer<typeof RequestStatusCreateReportSchema>

export const StartTimeSchema = z.iso
  .date()
  .meta({
    description: 'Time at which the report processing of the report has started.',
    examples: ['2019-06-28T15:30:00+0000'],
  })

export type StartTime = z.infer<typeof StartTimeSchema>

export const ReportResponseCreateReportSchema = z.object({
  _links: LinksCreateReportSchema.exactOptional(),
  account_id: AccountIdSchema.exactOptional(),
  callback_url: CallbackUrlSchema.exactOptional(),
  date_end: DateEndSchema.exactOptional(),
  date_start: DateStartSchema.exactOptional(),
  include_subaccounts: IncludeSubaccountsSchema.exactOptional(),
  product: ProductSchema.exactOptional(),
  receive_time: ReceiveTimeSchema.exactOptional(),
  request_id: RequestIdSchema.exactOptional(),
  request_status: RequestStatusCreateReportSchema.exactOptional(),
  start_time: StartTimeSchema.exactOptional(),
})

export type ReportResponseCreateReport = z.infer<typeof ReportResponseCreateReportSchema>

export const AsrResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, AsrFieldsSchema)
  .meta({ description: 'ASR' })

export type AsrResponseCreateReport = z.infer<typeof AsrResponseCreateReportSchema>

export const ItemsCountSchema = z
  .int()
  .meta({
    description: 'The number of rows in the resulting file (when report has been completed).',
  })

export type ItemsCount = z.infer<typeof ItemsCountSchema>

export const RequestStatusSchema = z
  .enum(['PENDING', 'PROCESSING', 'SUCCESS', 'ABORTED', 'FAILED', 'TRUNCATED'])
  .meta({ description: 'Status of the request.', examples: ['SUCCESS'] })

export type RequestStatus = z.infer<typeof RequestStatusSchema>

export const ReportResponseSchema = z.object({
  _links: LinksSchema.exactOptional(),
  account_id: AccountIdSchema.exactOptional(),
  callback_url: CallbackUrlSchema.exactOptional(),
  date_end: DateEndSchema.exactOptional(),
  date_start: DateStartSchema.exactOptional(),
  include_subaccounts: IncludeSubaccountsSchema.exactOptional(),
  items_count: ItemsCountSchema.exactOptional(),
  product: ProductSchema.exactOptional(),
  receive_time: ReceiveTimeSchema.exactOptional(),
  request_id: RequestIdSchema.exactOptional(),
  request_status: RequestStatusSchema.exactOptional(),
  start_time: StartTimeSchema.exactOptional(),
})

export type ReportResponse = z.infer<typeof ReportResponseSchema>

export const AsrResponseGetReportSchema = z
  .intersection(ReportResponseSchema, AsrFieldsSchema)
  .meta({ description: 'ASR' })

export type AsrResponseGetReport = z.infer<typeof AsrResponseGetReportSchema>

export const AsrStatusDescriptionSchema = z
  .string()
  .meta({ description: 'ASR error message.', examples: [''] })

export type AsrStatusDescription = z.infer<typeof AsrStatusDescriptionSchema>

export const CallEndDateSchema = z.iso
  .date()
  .meta({ description: 'Date of the end of the call.', examples: ['2019-06-28T15:30:00+0000'] })

export type CallEndDate = z.infer<typeof CallEndDateSchema>

export const CallStartDateSchema = z.iso
  .date()
  .meta({ description: 'Date of the start of the call.', examples: ['2019-06-28T15:30:00+0000'] })

export type CallStartDate = z.infer<typeof CallStartDateSchema>

export const CdrIdSchema = z
  .string()
  .meta({
    description: 'Id of the related CDR.',
    examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  })

export type CdrId = z.infer<typeof CdrIdSchema>

export const ConcatenatedSchema = z
  .boolean()
  .default(false)
  .meta({
    description: 'Whether the SMS was split up into multiple parts (due to its length).',
    examples: ['true'],
  })

export type Concatenated = z.infer<typeof ConcatenatedSchema>

export const ConversationUserIdSchema = z
  .string()
  .meta({
    description: 'User id in the conversation.',
    examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  })

export type ConversationUserId = z.infer<typeof ConversationUserIdSchema>

export const ConversationsResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, ConversationsFieldsSchema)
  .meta({ description: 'Conversations' })

export type ConversationsResponseCreateReport = z.infer<
  typeof ConversationsResponseCreateReportSchema
>

export const ConversationsResponseGetReportSchema = z
  .intersection(ReportResponseSchema, ConversationsFieldsSchema)
  .meta({ description: 'Conversations' })

export type ConversationsResponseGetReport = z.infer<typeof ConversationsResponseGetReportSchema>

export const CountrySchema = z
  .string()
  .meta({ description: 'Country where the request was sent.', examples: ['FR'] })

export type Country = z.infer<typeof CountrySchema>

export const CountryNameSchema = z
  .string()
  .meta({ description: 'Country name where the request was sent.', examples: ['France'] })

export type CountryName = z.infer<typeof CountryNameSchema>

export const CreationDateSchema = z.iso
  .date()
  .meta({ description: 'Date the event was created.', examples: ['2021-11-18T18:49:16+00:00'] })

export type CreationDate = z.infer<typeof CreationDateSchema>

export const CurrencySchema = z
  .string()
  .meta({ description: 'Currency of the price of the request.', examples: ['EUR'] })

export type Currency = z.infer<typeof CurrencySchema>

export const DurationSchema = z
  .int()
  .meta({ description: 'Duration of the call in seconds.', examples: ['42'] })

export type Duration = z.infer<typeof DurationSchema>

export const PriceSchema = z
  .number()
  .meta({ description: 'Price of the request.', examples: ['0.042'] })

export type Price = z.infer<typeof PriceSchema>

export const TotalPriceSchema = z
  .number()
  .meta({ description: 'Total price of the request.', examples: ['0.042'] })

export type TotalPrice = z.infer<typeof TotalPriceSchema>

export const CsvAsrSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    call_date_start: CallStartDateSchema.exactOptional(),
    call_id: RequestIdSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_end: CallEndDateSchema.exactOptional(),
    date_start: CallStartDateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    duration: DurationSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    status: AsrStatusSchema.exactOptional(),
    status_description: AsrStatusDescriptionSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
  })
  .meta({ description: 'ASR' })

export type CsvAsr = z.infer<typeof CsvAsrSchema>

export const CsvConversationsSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    application_id: ApplicationIdSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    conversation_id: ConversationIdSchema.exactOptional(),
    creation_date: CreationDateSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    id: CdrIdSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    request_id: RequestIdSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
    user_id: ConversationUserIdSchema.exactOptional(),
  })
  .meta({ description: 'Conversations' })

export type CsvConversations = z.infer<typeof CsvConversationsSchema>

export const IpVoiceLegIdSchema = z
  .string()
  .meta({ description: 'Id of the call leg.', examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] })

export type IpVoiceLegId = z.infer<typeof IpVoiceLegIdSchema>

export const IpVoiceStatusSchema = z
  .string()
  .meta({ description: 'Status of the termination of the In-App call.', examples: ['200'] })

export type IpVoiceStatus = z.infer<typeof IpVoiceStatusSchema>

export const CsvInAppVoiceSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    application_id: ApplicationIdSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    conversation_id: ConversationIdSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_end: CallEndDateSchema.exactOptional(),
    date_start: CallStartDateSchema.exactOptional(),
    duration: DurationSchema.exactOptional(),
    id: CdrIdSchema.exactOptional(),
    leg_id: IpVoiceLegIdSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    request_id: RequestIdSchema.exactOptional(),
    status: IpVoiceStatusSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
    user_id: ConversationUserIdSchema.exactOptional(),
  })
  .meta({ description: 'In App Voice' })

export type CsvInAppVoice = z.infer<typeof CsvInAppVoiceSchema>

export const DateSchema = z.iso
  .date()
  .meta({ description: 'Date of the request.', examples: ['2019-06-28T15:30:00+0000'] })

export type Date = z.infer<typeof DateSchema>

export const MessageBodySchema = z
  .string()
  .meta({
    description:
      'Body of the message sent. Only present if include_message parameter is set to true.',
    examples: ['This is a text message'],
  })

export type MessageBody = z.infer<typeof MessageBodySchema>

export const MessageIdSchema = z
  .string()
  .meta({ description: 'Id of the request.', examples: ['0000000A'] })

export type MessageId = z.infer<typeof MessageIdSchema>

export const MessagesProviderSchema = z
  .string()
  .meta({ description: 'Provider of the message.', examples: ['whatsapp'] })

export type MessagesProvider = z.infer<typeof MessagesProviderSchema>

export const CsvMessagesInboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    message_body: MessageBodySchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    provider: MessagesProviderSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
  })
  .meta({ description: 'Inbound Messages' })

export type CsvMessagesInbound = z.infer<typeof CsvMessagesInboundSchema>

export const DateFinalizedSchema = z.iso
  .date()
  .meta({
    description: 'Date when the request was finalized.',
    examples: ['2019-06-28T15:30:00+0000'],
  })

export type DateFinalized = z.infer<typeof DateFinalizedSchema>

export const MessagesErrorCodeSchema = z
  .string()
  .meta({ description: 'Error code of the message.', examples: ['1300'] })

export type MessagesErrorCode = z.infer<typeof MessagesErrorCodeSchema>

export const LatencySchema = z
  .int()
  .meta({ description: 'Latency of the request in ms.', examples: ['42'] })

export type Latency = z.infer<typeof LatencySchema>

export const MessagesStatusSchema = z
  .string()
  .meta({ description: 'Status of the message.', examples: ['submitted'] })

export type MessagesStatus = z.infer<typeof MessagesStatusSchema>

export const CsvMessagesOutboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_finalized: DateFinalizedSchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    error_code: MessagesErrorCodeSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    latency: LatencySchema.exactOptional(),
    message_body: MessageBodySchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    provider: MessagesProviderSchema.exactOptional(),
    status: MessagesStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
  })
  .meta({ description: 'Outbound Messages' })

export type CsvMessagesOutbound = z.infer<typeof CsvMessagesOutboundSchema>

export const NiCountrySchema = z
  .string()
  .meta({ description: 'Country of the looked up number.', examples: ['mobile'] })

export type NiCountry = z.infer<typeof NiCountrySchema>

export const NiCountryNameSchema = z
  .string()
  .meta({ description: 'Country name of the looked up number.', examples: ['mobile'] })

export type NiCountryName = z.infer<typeof NiCountryNameSchema>

export const NiFirstNameSchema = z
  .string()
  .meta({ description: 'First name of the owner of the looked up number.', examples: ['valid'] })

export type NiFirstName = z.infer<typeof NiFirstNameSchema>

export const NiLastNameSchema = z
  .string()
  .meta({ description: 'Last name of the owner of the looked up number.', examples: ['valid'] })

export type NiLastName = z.infer<typeof NiLastNameSchema>

export const NiNetworkSchema = z
  .string()
  .meta({ description: 'Network of the looked up number.', examples: ['23415'] })

export type NiNetwork = z.infer<typeof NiNetworkSchema>

export const NiNetworkNameSchema = z
  .string()
  .meta({ description: 'Network name of the looked up number.', examples: ['Vodafone Limited'] })

export type NiNetworkName = z.infer<typeof NiNetworkNameSchema>

export const NiNetworkTypeSchema = z
  .string()
  .meta({ description: 'Network type of the looked up number.', examples: ['mobile'] })

export type NiNetworkType = z.infer<typeof NiNetworkTypeSchema>

export const NiNumberSchema = z
  .string()
  .meta({ description: 'Number looked up for this request.', examples: ['HLR-LOOKUP'] })

export type NiNumber = z.infer<typeof NiNumberSchema>

export const NiPortedSchema = z
  .string()
  .meta({ description: 'Is the looked up number ported.', examples: ['ported'] })

export type NiPorted = z.infer<typeof NiPortedSchema>

export const NiProductTypeSchema = z
  .string()
  .meta({ description: 'Type of Number Insight request.', examples: ['HLR-LOOKUP'] })

export type NiProductType = z.infer<typeof NiProductTypeSchema>

export const NiReachableSchema = z
  .string()
  .meta({ description: 'Is the looked up number reachable.', examples: ['reachable'] })

export type NiReachable = z.infer<typeof NiReachableSchema>

export const NiResponseCodeSchema = z
  .string()
  .meta({ description: 'Response code of the Number Insight request.', examples: ['0'] })

export type NiResponseCode = z.infer<typeof NiResponseCodeSchema>

export const NiStatusSchema = z
  .string()
  .meta({ description: 'Status of the Number Insight request.', examples: ['Success'] })

export type NiStatus = z.infer<typeof NiStatusSchema>

export const NiValidSchema = z
  .string()
  .meta({ description: 'Is the looked up number valid.', examples: ['valid'] })

export type NiValid = z.infer<typeof NiValidSchema>

export const CsvNiSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    country: NiCountrySchema.exactOptional(),
    country_name: NiCountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    first_name: NiFirstNameSchema.exactOptional(),
    last_name: NiLastNameSchema.exactOptional(),
    network: NiNetworkSchema.exactOptional(),
    network_name: NiNetworkNameSchema.exactOptional(),
    network_type: NiNetworkTypeSchema.exactOptional(),
    number: NiNumberSchema.exactOptional(),
    ported: NiPortedSchema.exactOptional(),
    product_type: NiProductTypeSchema.exactOptional(),
    reachable: NiReachableSchema.exactOptional(),
    request_id: RequestIdSchema.exactOptional(),
    response_code: NiResponseCodeSchema.exactOptional(),
    status: NiStatusSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
    valid: NiValidSchema.exactOptional(),
  })
  .meta({ description: 'Number Insight' })

export type CsvNi = z.infer<typeof CsvNiSchema>

export const NetworkNameSchema = z
  .string()
  .meta({
    description: 'Name of the network used to send the request.',
    examples: ['Vodafone Limited'],
  })

export type NetworkName = z.infer<typeof NetworkNameSchema>

export const CsvSmsInboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    message_body: MessageBodySchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: PriceSchema.exactOptional(),
  })
  .meta({ description: 'Inbound SMS' })

export type CsvSmsInbound = z.infer<typeof CsvSmsInboundSchema>

export const ErrorCodeSchema = z
  .string()
  .meta({ description: 'Error code of the request.', examples: ['0'] })

export type ErrorCode = z.infer<typeof ErrorCodeSchema>

export const ErrorCodeDescriptionSchema = z
  .string()
  .meta({ description: 'Description of the error code of the request.', examples: ['Delivered'] })

export type ErrorCodeDescription = z.infer<typeof ErrorCodeDescriptionSchema>

export const CsvSmsOutboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_finalized: DateFinalizedSchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    error_code: ErrorCodeSchema.exactOptional(),
    error_code_description: ErrorCodeDescriptionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    latency: LatencySchema.exactOptional(),
    message_body: MessageBodySchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    status: SmsStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: PriceSchema.exactOptional(),
  })
  .meta({ description: 'Outbound SMS' })

export type CsvSmsOutbound = z.infer<typeof CsvSmsOutboundSchema>

export const EstimatedPriceSchema = z
  .string()
  .meta({ description: 'Estimated price of the verify request.', examples: ['0.042'] })

export type EstimatedPrice = z.infer<typeof EstimatedPriceSchema>

export const FirstEventDateSchema = z.iso
  .date()
  .meta({ description: 'Date of the first verify event.', examples: ['2019-06-28T15:30:00+0000'] })

export type FirstEventDate = z.infer<typeof FirstEventDateSchema>

export const LastEventDateSchema = z.iso
  .date()
  .meta({ description: 'Date of the last verify event.', examples: ['2019-06-28T15:30:00+0000'] })

export type LastEventDate = z.infer<typeof LastEventDateSchema>

export const LocaleSchema = z
  .string()
  .meta({ description: 'Locale used for the TTS.', examples: ['en-gb'] })

export type Locale = z.infer<typeof LocaleSchema>

export const NumberTypeSchema = z
  .string()
  .meta({ description: 'Type of phone number to which requests are sent.', examples: ['MOBILE'] })

export type NumberType = z.infer<typeof NumberTypeSchema>

export const PricingModelSchema = z
  .string()
  .meta({ description: 'Pricing model used for this request.', examples: ['0'] })

export type PricingModel = z.infer<typeof PricingModelSchema>

export const SmsEventCountSchema = z
  .int()
  .meta({ description: 'Number of sms sent for this verify request.', examples: ['1'] })

export type SmsEventCount = z.infer<typeof SmsEventCountSchema>

export const TtsEventCountSchema = z
  .int()
  .meta({ description: 'Number of tts sent for this verify request.', examples: ['1'] })

export type TtsEventCount = z.infer<typeof TtsEventCountSchema>

export const VerifyStatusSchema = z
  .string()
  .meta({ description: 'Status of the verify request.', examples: ['SUCCESS'] })

export type VerifyStatus = z.infer<typeof VerifyStatusSchema>

export const CsvVerifySchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_finalized: DateFinalizedSchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    estimated_price: EstimatedPriceSchema.exactOptional(),
    first_event_date: FirstEventDateSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    last_event_date: LastEventDateSchema.exactOptional(),
    locale: LocaleSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    number_type: NumberTypeSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    pricing_model: PricingModelSchema.exactOptional(),
    request_id: RequestIdSchema.exactOptional(),
    sms_event_count: SmsEventCountSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    tts_event_count: TtsEventCountSchema.exactOptional(),
    verify_status: VerifyStatusSchema.exactOptional(),
  })
  .meta({ description: 'Verify' })

export type CsvVerify = z.infer<typeof CsvVerifySchema>

export const VoiceStatusDescriptionSchema = z
  .string()
  .meta({
    description: 'Description of the status of the call.',
    examples: ['The call was successful.'],
  })

export type VoiceStatusDescription = z.infer<typeof VoiceStatusDescriptionSchema>

export const CsvVoiceSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    call_id: RequestIdSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_end: CallEndDateSchema.exactOptional(),
    date_start: CallStartDateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    duration: DurationSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    status: VoiceStatusSchema.exactOptional(),
    status_description: VoiceStatusDescriptionSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
  })
  .meta({ description: 'Voice Call' })

export type CsvVoice = z.infer<typeof CsvVoiceSchema>

export const CsvWebsocketsSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    call_id: RequestIdSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_end: CallEndDateSchema.exactOptional(),
    date_start: CallStartDateSchema.exactOptional(),
    duration: DurationSchema.exactOptional(),
    price: PriceSchema.exactOptional(),
    status: WebsocketStatusSchema.exactOptional(),
    total_price: TotalPriceSchema.exactOptional(),
  })
  .meta({ description: 'WebSocket Call' })

export type CsvWebsockets = z.infer<typeof CsvWebsocketsSchema>

export const FileIdSchema = z
  .string()
  .meta({
    description: 'Id of the generated report file.',
    examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'],
  })

export type FileId = z.infer<typeof FileIdSchema>

export const IdsNotFoundSchema = z
  .string()
  .meta({
    description:
      'If you request multiple records using a comma-separated list of UUIDs, then the UUIDs of any records not found are listed in this field.',
    examples: ['7b10a0c2-1a05-11eb-bad9-38f9d331649,7b1091b8-1a05-11eb-bad9-38f9d331493'],
  })

export type IdsNotFound = z.infer<typeof IdsNotFoundSchema>

export const InAppVoiceResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, InAppVoiceFieldsSchema)
  .meta({ description: 'In App Voice' })

export type InAppVoiceResponseCreateReport = z.infer<typeof InAppVoiceResponseCreateReportSchema>

export const InAppVoiceResponseGetReportSchema = z
  .intersection(ReportResponseSchema, InAppVoiceFieldsSchema)
  .meta({ description: 'In App Voice' })

export type InAppVoiceResponseGetReport = z.infer<typeof InAppVoiceResponseGetReportSchema>

export const InstanceSchema = z.string().meta({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })

export type Instance = z.infer<typeof InstanceSchema>

export const JsonSmsInboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: z
      .intersection(DirectionSchema, z.any().meta({ examples: ['inbound'] }))
      .exactOptional(),
    from: FromSchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: PriceSchema.exactOptional(),
  })
  .meta({ description: 'Inbound SMS' })

export type JsonSmsInbound = z.infer<typeof JsonSmsInboundSchema>

export const JsonSmsInboundWithBodySchema = z.intersection(
  JsonSmsInboundSchema,
  z.object({ message_body: MessageBodySchema.exactOptional() }),
)

export type JsonSmsInboundWithBody = z.infer<typeof JsonSmsInboundWithBodySchema>

export const JsonSmsOutboundSchema = z
  .object({
    account_id: AccountIdSchema.exactOptional(),
    client_ref: ClientRefSchema.exactOptional(),
    concatenated: ConcatenatedSchema.exactOptional(),
    country: CountrySchema.exactOptional(),
    country_name: CountryNameSchema.exactOptional(),
    currency: CurrencySchema.exactOptional(),
    date_finalized: DateFinalizedSchema.exactOptional(),
    date_received: DateSchema.exactOptional(),
    direction: DirectionSchema.exactOptional(),
    error_code: ErrorCodeSchema.exactOptional(),
    error_code_description: ErrorCodeDescriptionSchema.exactOptional(),
    from: FromSchema.exactOptional(),
    latency: LatencySchema.exactOptional(),
    message_id: MessageIdSchema.exactOptional(),
    network: NetworkSchema.exactOptional(),
    network_name: NetworkNameSchema.exactOptional(),
    status: SmsStatusSchema.exactOptional(),
    to: ToSchema.exactOptional(),
    total_price: PriceSchema.exactOptional(),
  })
  .meta({ description: 'Outbound SMS' })

export type JsonSmsOutbound = z.infer<typeof JsonSmsOutboundSchema>

export const JsonSmsOutboundWithBodySchema = z.intersection(
  JsonSmsOutboundSchema,
  z.object({ message_body: MessageBodySchema.exactOptional() }),
)

export type JsonSmsOutboundWithBody = z.infer<typeof JsonSmsOutboundWithBodySchema>

export const MessagesResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, MessagesFieldsSchema)
  .meta({ description: 'Messages' })

export type MessagesResponseCreateReport = z.infer<typeof MessagesResponseCreateReportSchema>

export const MessagesResponseGetReportSchema = z
  .intersection(ReportResponseSchema, MessagesFieldsSchema)
  .meta({ description: 'Messages' })

export type MessagesResponseGetReport = z.infer<typeof MessagesResponseGetReportSchema>

export const NumberInsightResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, NumberInsightFieldsSchema)
  .meta({ description: 'Number Insight' })

export type NumberInsightResponseCreateReport = z.infer<
  typeof NumberInsightResponseCreateReportSchema
>

export const NumberInsightResponseGetReportSchema = z
  .intersection(ReportResponseSchema, NumberInsightFieldsSchema)
  .meta({ description: 'Number Insight' })

export type NumberInsightResponseGetReport = z.infer<typeof NumberInsightResponseGetReportSchema>

export const ReportResponseTopLevelSchema = z.object({
  _links: z
    .object({
      self: z
        .object({
          href: z
            .string()
            .meta({
              examples: [
                'https://api.nexmo.com/v2/reports/records?product=SMS&direction=outbound&date_start=2020-03-05T13%3A00%3A00Z&date_end=2020-03-05T14%0A00%3A00Z&account_id=abcdef01',
              ],
            })
            .exactOptional(),
        })
        .exactOptional(),
    })
    .exactOptional(),
  account_id: AccountIdSchema.exactOptional(),
  currency: CurrencySchema.exactOptional(),
  ids_not_found: IdsNotFoundSchema.exactOptional(),
  price: PriceSchema.exactOptional(),
  received_at: ReceiveTimeSchema.exactOptional(),
  request_id: RequestIdSchema.exactOptional(),
  request_status: RequestStatusSchema.exactOptional(),
})

export type ReportResponseTopLevel = z.infer<typeof ReportResponseTopLevelSchema>

export const SmsResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, SmsFieldsSchema)
  .meta({ description: 'SMS' })

export type SmsResponseCreateReport = z.infer<typeof SmsResponseCreateReportSchema>

export const SmsResponseGetReportSchema = z
  .intersection(ReportResponseSchema, SmsFieldsSchema)
  .meta({ description: 'SMS' })

export type SmsResponseGetReport = z.infer<typeof SmsResponseGetReportSchema>

export const VerifyApiResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, VerifyApiFieldsSchema)
  .meta({ description: 'Verify' })

export type VerifyApiResponseCreateReport = z.infer<typeof VerifyApiResponseCreateReportSchema>

export const VerifyApiResponseGetReportSchema = z
  .intersection(ReportResponseSchema, VerifyApiFieldsSchema)
  .meta({ description: 'Verify' })

export type VerifyApiResponseGetReport = z.infer<typeof VerifyApiResponseGetReportSchema>

export const VoiceCallResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, VoiceCallFieldsSchema)
  .meta({ description: 'Voice Call' })

export type VoiceCallResponseCreateReport = z.infer<typeof VoiceCallResponseCreateReportSchema>

export const VoiceCallResponseGetReportSchema = z
  .intersection(ReportResponseSchema, VoiceCallFieldsSchema)
  .meta({ description: 'Voice Call' })

export type VoiceCallResponseGetReport = z.infer<typeof VoiceCallResponseGetReportSchema>

export const WebsocketCallResponseCreateReportSchema = z
  .intersection(ReportResponseCreateReportSchema, WebsocketCallFieldsSchema)
  .meta({ description: 'WebSocket Call' })

export type WebsocketCallResponseCreateReport = z.infer<
  typeof WebsocketCallResponseCreateReportSchema
>

export const WebsocketCallResponseGetReportSchema = z
  .intersection(ReportResponseSchema, WebsocketCallFieldsSchema)
  .meta({ description: 'WebSocket Call' })

export type WebsocketCallResponseGetReport = z.infer<typeof WebsocketCallResponseGetReportSchema>

export const AccountIdParamsSchema = z.string().length(8)

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const _401Response = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z
          .string()
          .meta({ examples: ['You did not provide correct credentials.'] })
          .exactOptional(),
        instance: z
          .string()
          .meta({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Unauthorized'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['https://developer.nexmo.com/api-errors#unauthorized'] })
          .exactOptional(),
      }),
    },
  },
  description: 'Unauthorized',
}
export const _403Response = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z
          .string()
          .meta({ examples: ['User not authorized to query the requested data.'] })
          .exactOptional(),
        instance: z
          .string()
          .meta({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Forbidden'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['https://developer.nexmo.com/api-errors#forbidden'] })
          .exactOptional(),
      }),
    },
  },
  description: 'Forbidden',
}
export const _404Response = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z
          .string()
          .meta({
            examples: [
              'Report aaaaaaaa-bbbb-cccc-dddd-0123456789ab does not exist, or you do not have access.',
            ],
          })
          .exactOptional(),
        instance: z
          .string()
          .meta({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Invalid report ID'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['https://developer.nexmo.com/api-errors#not-found'] })
          .exactOptional(),
      }),
    },
  },
  description: 'Not found',
}
export const _409Response = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z
          .string()
          .meta({
            examples: [
              'The job is already in a terminated state such as `SUCCESS`, `TRUNCATED`, `FAILED` or `ABORTED`.',
            ],
          })
          .exactOptional(),
        instance: z
          .string()
          .meta({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Invalid Abort Operation'] })
          .exactOptional(),
        type: z
          .string()
          .meta({
            examples: ['https://developer.nexmo.com/api-errors/reports#invalid-abort-operation'],
          })
          .exactOptional(),
      }),
    },
  },
  description: 'Invalid Abort Operation',
}
export const _422Response = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z
          .string()
          .meta({ examples: ['Unprocessable entity.'] })
          .exactOptional(),
        instance: z
          .string()
          .meta({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Unprocessable entity'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['https://developer.nexmo.com/api-errors#not-found'] })
          .exactOptional(),
      }),
    },
  },
  description: 'Unprocessable entity',
}
export const _400JsonResponse = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z
          .string()
          .meta({ examples: ['Malformed JSON payload.'] })
          .exactOptional(),
        instance: z
          .string()
          .meta({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Malformed JSON'] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: ['https://developer.nexmo.com/api-errors#invalid-json'] })
          .exactOptional(),
      }),
    },
  },
  description: 'Bad Request',
}
export const _400ParamsResponse = {
  content: {
    'application/json': {
      schema: z.object({
        detail: z
          .string()
          .meta({ examples: ['Invalid request parameter.'] })
          .exactOptional(),
        instance: z
          .string()
          .meta({ examples: ['f94b4e56604e07e5e5ad5a7228618f81'] })
          .exactOptional(),
        title: z
          .string()
          .meta({ examples: ['Invalid request parameter'] })
          .exactOptional(),
        type: z
          .string()
          .meta({
            examples: ['https://developer.nexmo.com/api-errors/reports#invalid-request-parameters'],
          })
          .exactOptional(),
      }),
    },
  },
  description: 'Bad Request',
}
export const CsvReportResponseResponse = {
  content: {
    'application/octet-stream': {
      schema: z.object({
        report: z
          .array(
            z.union([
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
          )
          .meta({ description: 'The report in CSV format inside the zip archive.' })
          .exactOptional(),
      }),
    },
  },
  description: 'Zip file containing CSV files',
}
export const JsonRecordResponseResponse = {
  content: {
    'application/json': {
      schema: z.xor([
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              direction: z
                .enum(['inbound', 'outbound'])
                .meta({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['outbound'],
                })
                .exactOptional(),
              include_message: z
                .boolean()
                .meta({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                })
                .exactOptional(),
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductSmsSchema.exactOptional(),
              records: z
                .array(JsonSmsOutboundWithBodySchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
              show_concatenated: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['false'],
                })
                .exactOptional(),
            })
            .meta({ description: 'SMS (Outbound)' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              direction: z
                .enum(['inbound', 'outbound'])
                .meta({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['inbound'],
                })
                .exactOptional(),
              include_message: z
                .boolean()
                .meta({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                })
                .exactOptional(),
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductSmsSchema.exactOptional(),
              records: z
                .array(JsonSmsInboundWithBodySchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
              show_concatenated: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['false'],
                })
                .exactOptional(),
            })
            .meta({ description: 'SMS (Inbound)' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              direction: DirectionSchema.exactOptional(),
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductVoiceSchema.exactOptional(),
              records: z
                .array(CsvVoiceSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'Voice Call' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductInAppVoiceSchema.exactOptional(),
              records: z
                .array(CsvInAppVoiceSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'In App Voice' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductWebsocketSchema.exactOptional(),
              records: z
                .array(CsvWebsocketsSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'WebSocket Call' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductVerifySchema.exactOptional(),
              records: z
                .array(CsvVerifySchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'Verify' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductNiSchema.exactOptional(),
              records: z
                .array(CsvNiSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'Number Insight' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              direction: z
                .enum(['inbound', 'outbound'])
                .meta({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['outbound'],
                })
                .exactOptional(),
              include_message: z
                .boolean()
                .meta({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                })
                .exactOptional(),
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductMessagesSchema.exactOptional(),
              records: z
                .array(CsvMessagesOutboundSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
              show_concatenated: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['true'],
                })
                .exactOptional(),
            })
            .meta({ description: 'Messages (Outbound)' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              direction: z
                .enum(['inbound', 'outbound'])
                .meta({
                  description:
                    'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
                  examples: ['inbound'],
                })
                .exactOptional(),
              include_message: z
                .boolean()
                .meta({
                  description: 'Include the text of messages in the report.',
                  examples: ['true'],
                })
                .exactOptional(),
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductMessagesSchema.exactOptional(),
              records: z
                .array(CsvMessagesInboundSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
              show_concatenated: z
                .boolean()
                .meta({
                  description:
                    'Indicates whether the SMS was split up into multiple parts (due to its length).',
                  examples: ['true'],
                })
                .exactOptional(),
            })
            .meta({ description: 'Messages (Inbound)' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductAsrSchema.exactOptional(),
              records: z
                .array(CsvAsrSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'ASR' }),
        ),
        z.intersection(
          ReportResponseTopLevelSchema,
          z
            .object({
              items_count: z
                .int()
                .meta({ description: 'The number of returned records', examples: [1] })
                .exactOptional(),
              product: ProductConversationsSchema.exactOptional(),
              records: z
                .array(CsvConversationsSchema)
                .meta({ description: 'Records in JSON format' })
                .exactOptional(),
            })
            .meta({ description: 'Conversations' }),
        ),
      ]),
    },
  },
  description: 'OK',
}
export const ListReportResponseResponse = {
  content: {
    'application/json': {
      schema: z.object({
        items_count: z
          .int()
          .meta({ description: 'The number of reports in the list.' })
          .exactOptional(),
        reports: z
          .array(
            z.union([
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
          )
          .meta({ description: 'The list of reports.' })
          .exactOptional(),
        self_link: z
          .url()
          .meta({
            description: 'URI of this search.',
            examples: ['https://api.nexmo.com/v2/reports/'],
          })
          .exactOptional(),
      }),
    },
  },
  description: 'OK',
}
export const ReportResponsesResponse = {
  content: {
    'application/json': {
      schema: z.xor([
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
      schema: z.xor([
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
  query: z.object({
    account_id: z.string().length(8),
    status: z.string(),
    date_from: z.iso.date().exactOptional(),
    date_to: z.iso.date().exactOptional(),
  }),
  response: z.object({
    items_count: z
      .int()
      .meta({ description: 'The number of reports in the list.' })
      .exactOptional(),
    reports: z
      .array(
        z.union([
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
      )
      .meta({ description: 'The list of reports.' })
      .exactOptional(),
    self_link: z
      .url()
      .meta({ description: 'URI of this search.', examples: ['https://api.nexmo.com/v2/reports/'] })
      .exactOptional(),
  }),
})

export const postV2ReportsHandler = defineHandler({
  json: z.xor([
    z.intersection(SMSSchema, z.object({ product: z.literal('SMS') })),
    z.intersection(VOICECALLSchema, z.object({ product: z.literal('VOICE-CALL') })),
    z.intersection(INAPPVOICESchema, z.object({ product: z.literal('IN-APP-VOICE') })),
    z.intersection(WEBSOCKETCALLSchema, z.object({ product: z.literal('WEBSOCKET-CALL') })),
    z.intersection(VERIFYAPISchema, z.object({ product: z.literal('VERIFY-API') })),
    z.intersection(NUMBERINSIGHTSchema, z.object({ product: z.literal('NUMBER-INSIGHT') })),
    z.intersection(MESSAGESSchema, z.object({ product: z.literal('MESSAGES') })),
    z.intersection(CONVERSATIONSSchema, z.object({ product: z.literal('CONVERSATIONS') })),
    z.intersection(ASRSchema, z.object({ product: z.literal('ASR') })),
  ]),
  response: z.xor([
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
  query: z.object({
    account_id: z.string().length(8),
    product: z.enum([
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
    direction: z.enum(['inbound', 'outbound']).exactOptional(),
    id: z.string().exactOptional(),
    date_start: z.iso.date().exactOptional(),
    date_end: z.iso.date().exactOptional(),
    include_message: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .default(false)
      .exactOptional(),
    show_concatenated: z
      .stringbool()
      .pipe(z.union([z.literal(true), z.literal(false)]))
      .default(false)
      .exactOptional(),
    status: z
      .enum([
        'delivered',
        'expired',
        'failed',
        'rejected',
        'accepted',
        'buffered',
        'unknown',
        'deleted',
      ])
      .exactOptional(),
  }),
  response: z.xor([
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          direction: z
            .enum(['inbound', 'outbound'])
            .meta({
              description:
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              examples: ['outbound'],
            })
            .exactOptional(),
          include_message: z
            .boolean()
            .meta({
              description: 'Include the text of messages in the report.',
              examples: ['true'],
            })
            .exactOptional(),
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductSmsSchema.exactOptional(),
          records: z
            .array(JsonSmsOutboundWithBodySchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
          show_concatenated: z
            .boolean()
            .meta({
              description:
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
              examples: ['false'],
            })
            .exactOptional(),
        })
        .meta({ description: 'SMS (Outbound)' }),
    ),
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          direction: z
            .enum(['inbound', 'outbound'])
            .meta({
              description:
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              examples: ['inbound'],
            })
            .exactOptional(),
          include_message: z
            .boolean()
            .meta({
              description: 'Include the text of messages in the report.',
              examples: ['true'],
            })
            .exactOptional(),
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductSmsSchema.exactOptional(),
          records: z
            .array(JsonSmsInboundWithBodySchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
          show_concatenated: z
            .boolean()
            .meta({
              description:
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
              examples: ['false'],
            })
            .exactOptional(),
        })
        .meta({ description: 'SMS (Inbound)' }),
    ),
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          direction: DirectionSchema.exactOptional(),
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductVoiceSchema.exactOptional(),
          records: z
            .array(CsvVoiceSchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
        })
        .meta({ description: 'Voice Call' }),
    ),
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductInAppVoiceSchema.exactOptional(),
          records: z
            .array(CsvInAppVoiceSchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
        })
        .meta({ description: 'In App Voice' }),
    ),
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductWebsocketSchema.exactOptional(),
          records: z
            .array(CsvWebsocketsSchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
        })
        .meta({ description: 'WebSocket Call' }),
    ),
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductVerifySchema.exactOptional(),
          records: z
            .array(CsvVerifySchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
        })
        .meta({ description: 'Verify' }),
    ),
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductNiSchema.exactOptional(),
          records: z
            .array(CsvNiSchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
        })
        .meta({ description: 'Number Insight' }),
    ),
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          direction: z
            .enum(['inbound', 'outbound'])
            .meta({
              description:
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              examples: ['outbound'],
            })
            .exactOptional(),
          include_message: z
            .boolean()
            .meta({
              description: 'Include the text of messages in the report.',
              examples: ['true'],
            })
            .exactOptional(),
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductMessagesSchema.exactOptional(),
          records: z
            .array(CsvMessagesOutboundSchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
          show_concatenated: z
            .boolean()
            .meta({
              description:
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
              examples: ['true'],
            })
            .exactOptional(),
        })
        .meta({ description: 'Messages (Outbound)' }),
    ),
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          direction: z
            .enum(['inbound', 'outbound'])
            .meta({
              description:
                'Direction of the communication, either `inbound` (received by our services), or `outbound` (originated from our services). Required for products `SMS` and `MESSAGES`. Optional for `VOICE-CALL`. Invalid for `IN-APP-VOICE`, `CONVERSATIONS`, `NUMBER-INSIGHT`, `VERIFY-API`.',
              examples: ['inbound'],
            })
            .exactOptional(),
          include_message: z
            .boolean()
            .meta({
              description: 'Include the text of messages in the report.',
              examples: ['true'],
            })
            .exactOptional(),
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductMessagesSchema.exactOptional(),
          records: z
            .array(CsvMessagesInboundSchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
          show_concatenated: z
            .boolean()
            .meta({
              description:
                'Indicates whether the SMS was split up into multiple parts (due to its length).',
              examples: ['true'],
            })
            .exactOptional(),
        })
        .meta({ description: 'Messages (Inbound)' }),
    ),
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductAsrSchema.exactOptional(),
          records: z
            .array(CsvAsrSchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
        })
        .meta({ description: 'ASR' }),
    ),
    z.intersection(
      ReportResponseTopLevelSchema,
      z
        .object({
          items_count: z
            .int()
            .meta({ description: 'The number of returned records', examples: [1] })
            .exactOptional(),
          product: ProductConversationsSchema.exactOptional(),
          records: z
            .array(CsvConversationsSchema)
            .meta({ description: 'Records in JSON format' })
            .exactOptional(),
        })
        .meta({ description: 'Conversations' }),
    ),
  ]),
})

export const getV2ReportsReportIdHandler = defineHandler({
  param: z.object({
    report_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
  }),
  response: z.xor([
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
  param: z.object({
    report_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
  }),
  response: z.xor([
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
  param: z.object({
    file_id: z.string().meta({ examples: ['aaaaaaaa-bbbb-cccc-dddd-0123456789ab'] }),
  }),
})
