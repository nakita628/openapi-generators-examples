import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const FieldErrorSchema = z
  .object({ field: z.string().exactOptional(), message: z.string().exactOptional() })
  .meta({ ref: 'FieldError' })

export type FieldError = z.infer<typeof FieldErrorSchema>

export const ErrorSchema = z
  .object({
    type: z.string().meta({ examples: ['https://api.homer/errors/invalid_argument'] }),
    title: z.string().meta({ examples: ['Invalid argument'] }),
    status: z.int().meta({ examples: [400] }),
    detail: z
      .string()
      .meta({ examples: ['Field `from` must be <= `to`'] })
      .exactOptional(),
    errors: z.array(FieldErrorSchema).exactOptional(),
  })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const ErrorResponseSchema = z.object({ error: ErrorSchema }).meta({ ref: 'ErrorResponse' })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const PaginationSchema = z
  .object({
    limit: z.int().exactOptional(),
    next_cursor: z.string().exactOptional(),
    prev_cursor: z.string().exactOptional(),
    total: z.int().exactOptional(),
    has_more: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Pagination' })

export type Pagination = z.infer<typeof PaginationSchema>

export const MetaSchema = z
  .object({
    request_id: z.string().exactOptional(),
    trace_id: z.string().exactOptional(),
    pagination: PaginationSchema.exactOptional(),
    message: z.string().exactOptional(),
  })
  .meta({ ref: 'Meta' })

export type Meta = z.infer<typeof MetaSchema>

export const IdResponseSchema = z
  .object({ data: z.string().exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'IdResponse' })

export type IdResponse = z.infer<typeof IdResponseSchema>

export const LoginRequestSchema = z
  .object({
    username: z.string().meta({ examples: ['admin'] }),
    password: z
      .string()
      .meta({
        description:
          'User password (not the default bootstrap password unless configured explicitly)',
        examples: ['your-password'],
      }),
  })
  .meta({ ref: 'LoginRequest' })

export type LoginRequest = z.infer<typeof LoginRequestSchema>

export const LoginResponseSchema = z
  .object({
    data: z
      .object({
        token: z.string().meta({ description: 'JWT token' }).exactOptional(),
        scope: z
          .string()
          .meta({ examples: ['b9f6q23a-0bde-41ce-cd36-da3dbc17ea12'] })
          .exactOptional(),
        user: z.object({ admin: z.boolean().exactOptional() }).exactOptional(),
      })
      .exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'LoginResponse' })

export type LoginResponse = z.infer<typeof LoginResponseSchema>

export const OAuth2TokenExchangeSchema = z
  .object({ token: z.string().meta({ examples: ['token'] }) })
  .meta({ ref: 'OAuth2TokenExchange' })

export type OAuth2TokenExchange = z.infer<typeof OAuth2TokenExchangeSchema>

export const AuthProvidersResponseSchema = z
  .object({
    data: z
      .object({
        internal: z
          .object({
            enable: z.boolean().exactOptional(),
            name: z.string().exactOptional(),
            position: z.int().exactOptional(),
            type: z.string().exactOptional(),
          })
          .exactOptional(),
        oauth2: z
          .array(
            z.object({
              enable: z.boolean().exactOptional(),
              name: z.string().exactOptional(),
              position: z.int().exactOptional(),
              provider_image: z.string().exactOptional(),
              provider_name: z.string().exactOptional(),
              type: z.string().exactOptional(),
              url: z.string().exactOptional(),
              auto_redirect: z.boolean().exactOptional(),
            }),
          )
          .max(1)
          .meta({
            description:
              'At most one OAuth2 provider; coordinator config uses a single oauth2_provider object.',
          })
          .exactOptional(),
      })
      .exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'AuthProvidersResponse' })

export type AuthProvidersResponse = z.infer<typeof AuthProvidersResponseSchema>

export const UserCreateSchema = z
  .object({
    username: z.string(),
    partid: z.int().meta({ examples: [10] }),
    email: z.string(),
    password: z.string().exactOptional(),
    name: z
      .string()
      .meta({ description: 'Display name (stored as users.full_name)' })
      .exactOptional(),
    enabled: z.boolean().exactOptional(),
    firstname: z.string(),
    lastname: z.string(),
    department: z.string(),
    user_group: z.string(),
  })
  .meta({ ref: 'UserCreate' })

export type UserCreate = z.infer<typeof UserCreateSchema>

export const UserPatchSchema = z
  .object({
    partid: z.int().exactOptional(),
    email: z.string().exactOptional(),
    password: z.string().exactOptional(),
    name: z.string().meta({ description: 'Display name (users.full_name)' }).exactOptional(),
    enabled: z.boolean().exactOptional(),
    firstname: z.string().exactOptional(),
    lastname: z.string().exactOptional(),
    department: z.string().exactOptional(),
    user_group: z.string().exactOptional(),
  })
  .meta({ ref: 'UserPatch' })

export type UserPatch = z.infer<typeof UserPatchSchema>

export const UserSchema = z
  .object({
    guid: z
      .string()
      .meta({ examples: ['e71771a2-1ea0-498f-8d27-391713e10664'] })
      .exactOptional(),
    username: z.string().exactOptional(),
    name: z.string().meta({ description: 'Display name' }).exactOptional(),
    partid: z.int().exactOptional(),
    email: z.string().exactOptional(),
    enabled: z.boolean().exactOptional(),
    firstname: z.string().exactOptional(),
    lastname: z.string().exactOptional(),
    department: z.string().exactOptional(),
    user_group: z.string().exactOptional(),
  })
  .meta({ ref: 'User' })

export type User = z.infer<typeof UserSchema>

export const UserResponseSchema = z
  .object({ data: UserSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'UserResponse' })

export type UserResponse = z.infer<typeof UserResponseSchema>

export const UserListResponseSchema = z
  .object({
    data: z.object({ items: z.array(UserSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'UserListResponse' })

export type UserListResponse = z.infer<typeof UserListResponseSchema>

export const UserProfileSchema = z
  .object({
    guid: z.string().exactOptional(),
    username: z.string().exactOptional(),
    display_name: z.string().exactOptional(),
    avatar: z.string().exactOptional(),
    group: z.string().exactOptional(),
    admin: z.boolean().exactOptional(),
    external_auth: z.boolean().exactOptional(),
    external_profile: z.string().exactOptional(),
  })
  .meta({ ref: 'UserProfile' })

export type UserProfile = z.infer<typeof UserProfileSchema>

export const UserProfileResponseSchema = z
  .object({ data: UserProfileSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'UserProfileResponse' })

export type UserProfileResponse = z.infer<typeof UserProfileResponseSchema>

export const DashboardElementSchema = z
  .object({
    cssclass: z.string().exactOptional(),
    href: z.string().exactOptional(),
    id: z.string().exactOptional(),
    owner: z.string().exactOptional(),
    name: z.string().exactOptional(),
    param: z.string().exactOptional(),
    shared: z.boolean().exactOptional(),
    type: z.int().exactOptional(),
    weight: z.number().exactOptional(),
  })
  .meta({ ref: 'DashboardElement' })

export type DashboardElement = z.infer<typeof DashboardElementSchema>

export const UserSettingSchema = z
  .object({
    category: z.string().exactOptional(),
    data: DashboardElementSchema.exactOptional(),
    guid: z.string().exactOptional(),
    id: z.int().exactOptional(),
    param: z.string().exactOptional(),
    partid: z.int().exactOptional(),
    user_name: z.string().exactOptional(),
  })
  .meta({ ref: 'UserSetting' })

export type UserSetting = z.infer<typeof UserSettingSchema>

export const UserSettingUpsertSchema = z
  .object({ category: z.string().exactOptional(), param: z.string(), data: z.object({}) })
  .meta({ ref: 'UserSettingUpsert' })

export type UserSettingUpsert = z.infer<typeof UserSettingUpsertSchema>

export const UserSettingListResponseSchema = z
  .object({
    data: z.object({ items: z.array(UserSettingSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'UserSettingListResponse' })

export type UserSettingListResponse = z.infer<typeof UserSettingListResponseSchema>

export const SearchObjectSchema = z
  .object({
    filter: z
      .object({
        proto_type: z.int().meta({ description: 'Protocol type (e.g. 1 for SIP)' }).exactOptional(),
        event_type: z
          .enum(['call', 'registration', 'rtp', 'rtcp', 'log'])
          .meta({ description: 'Transaction/event type' })
          .exactOptional(),
        method: z.string().exactOptional(),
        call_id: z.string().exactOptional(),
        ruri_user: z.string().exactOptional(),
        from_user: z.string().exactOptional(),
        to_user: z.string().exactOptional(),
        user_agent: z.string().exactOptional(),
        src_ip: z.string().exactOptional(),
        dst_ip: z.string().exactOptional(),
        src_port: z.int().exactOptional(),
        dst_port: z.int().exactOptional(),
        capture_id: z.int().exactOptional(),
        node: z.string().exactOptional(),
      })
      .exactOptional(),
    param: z
      .object({
        transaction: z.object({}).exactOptional(),
        limit: z
          .int()
          .meta({ examples: [200] })
          .exactOptional(),
        search: z.any().exactOptional(),
        orlogic: z.boolean().exactOptional(),
        whitelist: z.array(z.string()).exactOptional(),
        location: z.object({ node: z.array(z.string()).exactOptional() }).exactOptional(),
        timezone: z
          .object({ value: z.int().exactOptional(), name: z.string().exactOptional() })
          .exactOptional(),
      })
      .exactOptional(),
    timestamp: z
      .object({
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix epoch milliseconds (UTC).' })
          .exactOptional(),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix epoch milliseconds (UTC).' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'SearchObject' })

export type SearchObject = z.infer<typeof SearchObjectSchema>

export const CallSearchRequestSchema = SearchObjectSchema

export type CallSearchRequest = z.infer<typeof CallSearchRequestSchema>

export const TransactionSessionRequestSchema = z
  .object({
    session_id: z
      .string()
      .meta({ description: 'Session identifier to lookup messages/logs/QoS.' })
      .exactOptional(),
    session_ids: z
      .array(z.string())
      .max(50)
      .meta({ description: 'Multiple Call-IDs (OR filter; B2B leg matching where applicable).' })
      .exactOptional(),
    proto_type: z.int().meta({ description: 'HEP protocol type (default 1).' }).exactOptional(),
    event_type: z
      .string()
      .meta({ description: 'Event type (call, registration, default).' })
      .exactOptional(),
    timestamp: z
      .object({
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .exactOptional(),
      })
      .meta({ description: 'Optional millisecond UTC window (from/to).' })
      .exactOptional(),
    whitelist: z
      .array(z.string())
      .meta({
        description:
          'IPs to exclude from PCAP/text export only (legacy Homer 7 field name; not an allow-list). A row is omitted when src_ip or dst_ip equals any listed address. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
        examples: [['10.0.0.1', '192.168.0.1']],
      })
      .exactOptional(),
    correlate: z
      .boolean()
      .default(false)
      .meta({
        description:
          'PCAP/text export only. When true, also export the call legs that the call flow correlates with the requested session id(s) (B2BUA / X-CID, via the enabled correlation script for the proto_type/event_type), instead of only the requested ids. Skipped for event_type "all"; falls back to the requested ids if correlation is unavailable or fails. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Use session_id for one Call-ID, or session_ids (non-empty, max 50) for an OR filter across sessions. When session_ids is set it takes precedence over session_id. Supported on messages, qos, logs, callinfo, events, sub, hepsub, and export endpoints; responses include session_id on rows for grouping. For SIP call (proto_type=1, event_type=call), POST /transactions/callinfo returns one summary object per Call-ID (ringing_seconds, call_duration_seconds, codecs, UAC/UAS, setup delays, status, from_party, ruri_party, methods_distribution for the legacy methods chart, etc.).\n',
  })
  .meta({ ref: 'TransactionSessionRequest' })

export type TransactionSessionRequest = z.infer<typeof TransactionSessionRequestSchema>

export const ProtocolHeaderSchema = z
  .object({
    dst_ip: z.string().exactOptional(),
    src_ip: z.string().exactOptional(),
    dst_port: z.int().exactOptional(),
    src_port: z.int().exactOptional(),
    protocol: z.int().exactOptional(),
    capture_id: z.int().exactOptional(),
    capture_pass: z.string().exactOptional(),
    payload_type: z.int().exactOptional(),
    time_seconds: z.int().exactOptional(),
    time_useconds: z.int().exactOptional(),
    protocol_family: z.int().exactOptional(),
  })
  .meta({ ref: 'ProtocolHeader' })

export type ProtocolHeader = z.infer<typeof ProtocolHeaderSchema>

export const DataHeaderSchema = z
  .object({
    call_id: z.string().exactOptional(),
    method: z.string().exactOptional(),
    to_tag: z.string().exactOptional(),
    to_user: z.string().exactOptional(),
    from_tag: z.string().exactOptional(),
    pid_user: z.string().exactOptional(),
    auth_user: z.string().exactOptional(),
    from_user: z.string().exactOptional(),
    ruri_user: z.string().exactOptional(),
    user_agent: z.string().exactOptional(),
    ruri_domain: z.string().exactOptional(),
  })
  .meta({ ref: 'DataHeader' })

export type DataHeader = z.infer<typeof DataHeaderSchema>

export const MessageSchema = z
  .object({
    id: z.int().exactOptional(),
    sid: z.string().exactOptional(),
    protocol_header: ProtocolHeaderSchema.exactOptional(),
    data_header: DataHeaderSchema.exactOptional(),
    raw: z.string().exactOptional(),
  })
  .meta({ ref: 'Message' })

export type Message = z.infer<typeof MessageSchema>

export const CallElementSchema = z
  .object({
    id: z.number().exactOptional(),
    sid: z.string().exactOptional(),
    dst_host: z.string().exactOptional(),
    src_host: z.string().exactOptional(),
    dst_id: z.string().exactOptional(),
    src_id: z.string().exactOptional(),
    src_ip: z.string().exactOptional(),
    dst_ip: z.string().exactOptional(),
    src_port: z.number().exactOptional(),
    dst_port: z.number().exactOptional(),
    alias_src: z.string().exactOptional(),
    alias_dst: z.string().exactOptional(),
    method: z.string().exactOptional(),
    method_text: z.string().exactOptional(),
    create_date: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    protocol: z.number().exactOptional(),
    msg_color: z.string().exactOptional(),
    table: z.string().exactOptional(),
    ruri_user: z.string().exactOptional(),
    destination: z.int().exactOptional(),
    micro_ts: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
    storage_lake: z.string().exactOptional(),
    storage_volume: z.string().exactOptional(),
  })
  .meta({ ref: 'CallElement' })

export type CallElement = z.infer<typeof CallElementSchema>

export const CallListResponseSchema = z
  .object({
    data: z
      .object({
        items: z.array(CallElementSchema).exactOptional(),
        keys: z.array(z.string()).exactOptional(),
      })
      .exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'CallListResponse' })

export type CallListResponse = z.infer<typeof CallListResponseSchema>

export const MessageResponseSchema = z
  .object({ data: MessageSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'MessageResponse' })

export type MessageResponse = z.infer<typeof MessageResponseSchema>

export const MessageListResponseSchema = z
  .object({
    data: z.object({ items: z.array(MessageSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'MessageListResponse' })

export type MessageListResponse = z.infer<typeof MessageListResponseSchema>

export const MessageDecodedSchema = z
  .object({
    data: z.array(z.object({})).exactOptional(),
    isup: z
      .object({})
      .meta({
        description:
          'ITU-T Q.763 decode of an application/isup SIP body, when the message is SIP-I.',
      })
      .exactOptional(),
    shark: z
      .any()
      .meta({
        description: 'tshark -T json dissection when coordinator.decoder_shark.active is true.',
      })
      .exactOptional(),
    shark_error: z
      .string()
      .meta({ description: 'tshark failure. The rest of the decode is still returned.' })
      .exactOptional(),
  })
  .meta({ ref: 'MessageDecoded' })

export type MessageDecoded = z.infer<typeof MessageDecodedSchema>

export const MessageDecodedResponseSchema = z
  .object({ data: MessageDecodedSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'MessageDecodedResponse' })

export type MessageDecodedResponse = z.infer<typeof MessageDecodedResponseSchema>

export const SearchTransactionRtpSchema = z
  .object({
    id: z.number().exactOptional(),
    sid: z.string().exactOptional(),
    dst_ip: z.string().exactOptional(),
    src_ip: z.string().exactOptional(),
    dst_port: z.number().exactOptional(),
    src_port: z.number().exactOptional(),
    payload_type: z.int().exactOptional(),
    micro_ts: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'SearchTransactionRtp' })

export type SearchTransactionRtp = z.infer<typeof SearchTransactionRtpSchema>

export const SearchTransactionRtcpSchema = z
  .object({
    id: z.number().exactOptional(),
    sid: z.string().exactOptional(),
    dst_ip: z.string().exactOptional(),
    src_ip: z.string().exactOptional(),
    dst_port: z.number().exactOptional(),
    src_port: z.number().exactOptional(),
    payload_type: z.int().exactOptional(),
    micro_ts: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .exactOptional(),
  })
  .meta({ ref: 'SearchTransactionRtcp' })

export type SearchTransactionRtcp = z.infer<typeof SearchTransactionRtcpSchema>

export const SearchTransactionRtpListSchema = z
  .object({ data: z.array(SearchTransactionRtpSchema).exactOptional() })
  .meta({ ref: 'SearchTransactionRtpList' })

export type SearchTransactionRtpList = z.infer<typeof SearchTransactionRtpListSchema>

export const SearchTransactionRtcpListSchema = z
  .object({ data: z.array(SearchTransactionRtcpSchema).exactOptional() })
  .meta({ ref: 'SearchTransactionRtcpList' })

export type SearchTransactionRtcpList = z.infer<typeof SearchTransactionRtcpListSchema>

export const SearchTransactionQosSchema = z
  .object({
    rtcp: SearchTransactionRtcpListSchema.exactOptional(),
    rtp: SearchTransactionRtpListSchema.exactOptional(),
    vqrtcp: z.object({ data: z.array(z.any()).exactOptional() }).exactOptional(),
  })
  .meta({ ref: 'SearchTransactionQos' })

export type SearchTransactionQos = z.infer<typeof SearchTransactionQosSchema>

export const SearchTransactionLogSchema = z
  .object({
    capture_id: z.string().exactOptional(),
    capture_pass: z.string().exactOptional(),
    correlation_id: z.string().exactOptional(),
    create_date: z.string().exactOptional(),
    dbnode: z.string().exactOptional(),
    dst_ip: z.string().exactOptional(),
    src_ip: z.string().exactOptional(),
    dst_port: z.number().exactOptional(),
    src_port: z.number().exactOptional(),
    id: z.number().exactOptional(),
    payload_type: z.int().exactOptional(),
    profile: z.string().exactOptional(),
    proto: z.string().exactOptional(),
    protocol: z.int().exactOptional(),
    protocol_family: z.int().exactOptional(),
    raw: z.string().exactOptional(),
    sid: z.string().exactOptional(),
    time_seconds: z.int().exactOptional(),
    time_useconds: z.int().exactOptional(),
    node: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'SearchTransactionLog' })

export type SearchTransactionLog = z.infer<typeof SearchTransactionLogSchema>

export const QosResponseSchema = z
  .object({ data: SearchTransactionQosSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'QosResponse' })

export type QosResponse = z.infer<typeof QosResponseSchema>

export const LogListResponseSchema = z
  .object({
    data: z.object({ items: z.array(SearchTransactionLogSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'LogListResponse' })

export type LogListResponse = z.infer<typeof LogListResponseSchema>

export const ExportRequestSchema = z
  .object({ type: z.enum(['pcap', 'text']), query: z.object({}) })
  .meta({ ref: 'ExportRequest' })

export type ExportRequest = z.infer<typeof ExportRequestSchema>

export const ExportResponseSchema = z
  .object({
    data: z
      .object({ export_id: z.string().exactOptional(), status: z.string().exactOptional() })
      .exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'ExportResponse' })

export type ExportResponse = z.infer<typeof ExportResponseSchema>

export const ExportStatusResponseSchema = z
  .object({
    data: z
      .object({
        export_id: z.string().exactOptional(),
        status: z.string().exactOptional(),
        download_url: z.string().exactOptional(),
      })
      .exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'ExportStatusResponse' })

export type ExportStatusResponse = z.infer<typeof ExportStatusResponseSchema>

export const ImportResponseSchema = z
  .object({
    data: z
      .object({ inserted: z.int().exactOptional(), rejected: z.int().exactOptional() })
      .exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'ImportResponse' })

export type ImportResponse = z.infer<typeof ImportResponseSchema>

export const DashboardUpsertSchema = DashboardElementSchema

export type DashboardUpsert = z.infer<typeof DashboardUpsertSchema>

export const DashboardResponseSchema = z
  .object({ data: DashboardElementSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'DashboardResponse' })

export type DashboardResponse = z.infer<typeof DashboardResponseSchema>

export const DashboardListResponseSchema = z
  .object({
    data: z.object({ items: z.array(DashboardElementSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'DashboardListResponse' })

export type DashboardListResponse = z.infer<typeof DashboardListResponseSchema>

export const MappingSchemaSchema = z
  .object({
    guid: z.string().exactOptional(),
    profile: z.string().exactOptional(),
    hepid: z.int().exactOptional(),
    hep_alias: z.string().exactOptional(),
    partid: z.int().exactOptional(),
    version: z.int().exactOptional(),
    retention: z.int().exactOptional(),
    partition_step: z.int().exactOptional(),
    create_index: z.object({}).exactOptional(),
    create_table: z.string().exactOptional(),
    correlation_mapping: z.object({}).exactOptional(),
    fields_mapping: z.object({}).exactOptional(),
    fields_settings: z.object({}).exactOptional(),
    schema_mapping: z.object({}).exactOptional(),
    schema_settings: z.object({}).exactOptional(),
  })
  .meta({ ref: 'MappingSchema' })

export type MappingSchema = z.infer<typeof MappingSchemaSchema>

export const MappingUpsertSchema = MappingSchemaSchema

export type MappingUpsert = z.infer<typeof MappingUpsertSchema>

export const MappingResponseSchema = z
  .object({ data: MappingSchemaSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'MappingResponse' })

export type MappingResponse = z.infer<typeof MappingResponseSchema>

export const MappingListResponseSchema = z
  .object({
    data: z.object({ items: z.array(MappingSchemaSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'MappingListResponse' })

export type MappingListResponse = z.infer<typeof MappingListResponseSchema>

export const SmartSearchFieldSchema = z
  .object({
    category: z.string().exactOptional(),
    name: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'SmartSearchField' })

export type SmartSearchField = z.infer<typeof SmartSearchFieldSchema>

export const MappingFieldsResponseSchema = z
  .object({
    data: z.object({ items: z.array(SmartSearchFieldSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'MappingFieldsResponse' })

export type MappingFieldsResponse = z.infer<typeof MappingFieldsResponseSchema>

export const HepsubSchemaSchema = z
  .object({
    guid: z.string().exactOptional(),
    profile: z.string().exactOptional(),
    hepid: z.int().exactOptional(),
    hep_alias: z.string().exactOptional(),
    version: z.int().exactOptional(),
    mapping: z.object({}).exactOptional(),
  })
  .meta({ ref: 'HepsubSchema' })

export type HepsubSchema = z.infer<typeof HepsubSchemaSchema>

export const HepsubUpsertSchema = HepsubSchemaSchema

export type HepsubUpsert = z.infer<typeof HepsubUpsertSchema>

export const HepsubResponseSchema = z
  .object({ data: HepsubSchemaSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'HepsubResponse' })

export type HepsubResponse = z.infer<typeof HepsubResponseSchema>

export const HepsubListResponseSchema = z
  .object({
    data: z.object({ items: z.array(HepsubSchemaSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'HepsubListResponse' })

export type HepsubListResponse = z.infer<typeof HepsubListResponseSchema>

export const AliasStructSchema = z
  .object({
    id: z.int().exactOptional(),
    guid: z.string().exactOptional(),
    alias: z.string().exactOptional(),
    ip: z.string().exactOptional(),
    port: z.int().exactOptional(),
    mask: z.int().exactOptional(),
    capture_id: z.string().exactOptional(),
    status: z.boolean().exactOptional(),
    custom_image: z
      .string()
      .meta({ description: 'Optional image URL shown with this alias in the UI / enriched rows' })
      .exactOptional(),
    tag1: z.string().meta({ description: 'Free-form tag (e.g. device type)' }).exactOptional(),
    tag2: z.string().meta({ description: 'Free-form tag (e.g. OS)' }).exactOptional(),
    tag3: z.string().exactOptional(),
    tag4: z.string().exactOptional(),
  })
  .meta({ ref: 'AliasStruct' })

export type AliasStruct = z.infer<typeof AliasStructSchema>

export const AliasUpsertSchema = AliasStructSchema

export type AliasUpsert = z.infer<typeof AliasUpsertSchema>

export const AliasListResponseSchema = z
  .object({
    data: z.object({ items: z.array(AliasStructSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'AliasListResponse' })

export type AliasListResponse = z.infer<typeof AliasListResponseSchema>

export const AuthTokenItemSchema = z
  .object({
    guid: z.string().exactOptional(),
    creator_guid: z.string().exactOptional(),
    name: z.string().exactOptional(),
    user_object: z
      .object({
        username: z.string().exactOptional(),
        firstname: z.string().exactOptional(),
        lastname: z.string().exactOptional(),
        email: z.string().exactOptional(),
        user_group: z.string().exactOptional(),
        id: z.int().exactOptional(),
        partid: z.int().exactOptional(),
      })
      .exactOptional(),
    ip_address: z.string().exactOptional(),
    create_date: z.string().exactOptional(),
    lastusage_date: z.string().exactOptional(),
    expire_date: z.string().exactOptional(),
    usage_calls: z.int().exactOptional(),
    limit_calls: z.int().exactOptional(),
    active: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AuthTokenItem' })

export type AuthTokenItem = z.infer<typeof AuthTokenItemSchema>

export const AuthTokenCreateSchema = z
  .object({
    name: z.string().exactOptional(),
    expire_date: z.iso.datetime({ offset: true }).exactOptional(),
    limit_calls: z.int().exactOptional(),
    active: z.boolean().exactOptional(),
  })
  .meta({ ref: 'AuthTokenCreate' })

export type AuthTokenCreate = z.infer<typeof AuthTokenCreateSchema>

export const AuthTokenUpdateSchema = AuthTokenCreateSchema

export type AuthTokenUpdate = z.infer<typeof AuthTokenUpdateSchema>

export const AuthTokenCreateResponseSchema = z
  .object({
    data: z.object({ token: z.string().exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'AuthTokenCreateResponse' })

export type AuthTokenCreateResponse = z.infer<typeof AuthTokenCreateResponseSchema>

export const AuthTokenResponseSchema = z
  .object({ data: AuthTokenItemSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'AuthTokenResponse' })

export type AuthTokenResponse = z.infer<typeof AuthTokenResponseSchema>

export const AuthTokenListResponseSchema = z
  .object({
    data: z.object({ items: z.array(AuthTokenItemSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'AuthTokenListResponse' })

export type AuthTokenListResponse = z.infer<typeof AuthTokenListResponseSchema>

export const AgentSubSchema = z
  .object({
    uuid: z.string().exactOptional(),
    gid: z.int().exactOptional(),
    host: z.string().exactOptional(),
    port: z.int().exactOptional(),
    protocol: z.string().exactOptional(),
    path: z.string().exactOptional(),
    node: z.string().exactOptional(),
    type: z.string().exactOptional(),
    ttl: z.int().exactOptional(),
    create_date: z.string().exactOptional(),
    expire_date: z.string().exactOptional(),
    active: z.int().exactOptional(),
  })
  .meta({ ref: 'AgentSub' })

export type AgentSub = z.infer<typeof AgentSubSchema>

export const AgentSubUpsertSchema = AgentSubSchema

export type AgentSubUpsert = z.infer<typeof AgentSubUpsertSchema>

export const AgentSubResponseSchema = z
  .object({ data: AgentSubSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'AgentSubResponse' })

export type AgentSubResponse = z.infer<typeof AgentSubResponseSchema>

export const AgentSubListResponseSchema = z
  .object({
    data: z.object({ items: z.array(AgentSubSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'AgentSubListResponse' })

export type AgentSubListResponse = z.infer<typeof AgentSubListResponseSchema>

export const AgentTypeListResponseSchema = z
  .object({
    data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'AgentTypeListResponse' })

export type AgentTypeListResponse = z.infer<typeof AgentTypeListResponseSchema>

export const AgentSearchRequestSchema = z
  .object({ guid: z.string().exactOptional(), type: z.string().exactOptional() })
  .meta({ ref: 'AgentSearchRequest' })

export type AgentSearchRequest = z.infer<typeof AgentSearchRequestSchema>

export const NodeSchema = z
  .object({
    arhive: z.boolean().exactOptional(),
    db_archive: z.string().exactOptional(),
    db_name: z.string().exactOptional(),
    host: z.string().exactOptional(),
    name: z.string().exactOptional(),
    node: z.string().exactOptional(),
    online: z.boolean().exactOptional(),
    primary: z.boolean().exactOptional(),
    table_prefix: z.string().exactOptional(),
    value: z.string().exactOptional(),
  })
  .meta({ ref: 'Node' })

export type Node = z.infer<typeof NodeSchema>

export const NodeListResponseSchema = z
  .object({
    data: z.object({ items: z.array(NodeSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'NodeListResponse' })

export type NodeListResponse = z.infer<typeof NodeListResponseSchema>

export const ModulesStatusResponseSchema = z
  .object({
    data: z
      .object({
        loki: z
          .object({
            enable: z.boolean().exactOptional(),
            template: z.string().exactOptional(),
            external_url: z.string().exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'ModulesStatusResponse' })

export type ModulesStatusResponse = z.infer<typeof ModulesStatusResponseSchema>

export const StatisticQuerySchema = z
  .object({
    param: z
      .object({
        limit: z.int().exactOptional(),
        precision: z.int().exactOptional(),
        query: z
          .array(
            z.object({
              main: z.string().exactOptional(),
              database: z.string().exactOptional(),
              retention: z.string().exactOptional(),
              rawquery: z.string().exactOptional(),
              type: z.array(z.string()).exactOptional(),
              tag: z.array(z.string()).exactOptional(),
            }),
          )
          .exactOptional(),
        bfrom: z.int().exactOptional(),
        total: z.boolean().exactOptional(),
      })
      .exactOptional(),
    timestamp: z
      .object({
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix epoch milliseconds (UTC).' })
          .exactOptional(),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix epoch milliseconds (UTC).' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'StatisticQuery' })

export type StatisticQuery = z.infer<typeof StatisticQuerySchema>

export const StatisticResponseSchema = z
  .object({
    data: z.object({}).exactOptional(),
    total: z.int().exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'StatisticResponse' })

export type StatisticResponse = z.infer<typeof StatisticResponseSchema>

export const StatisticDbResponseSchema = z
  .object({
    data: z.object({}).exactOptional(),
    status: z.string().exactOptional(),
    total: z.int().exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'StatisticDbResponse' })

export type StatisticDbResponse = z.infer<typeof StatisticDbResponseSchema>

export const StatisticMeasurementsResponseSchema = z
  .object({
    data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'StatisticMeasurementsResponse' })

export type StatisticMeasurementsResponse = z.infer<typeof StatisticMeasurementsResponseSchema>

export const StatisticMetricsResponseSchema = z
  .object({
    data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'StatisticMetricsResponse' })

export type StatisticMetricsResponse = z.infer<typeof StatisticMetricsResponseSchema>

export const StatisticTagsResponseSchema = z
  .object({
    data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'StatisticTagsResponse' })

export type StatisticTagsResponse = z.infer<typeof StatisticTagsResponseSchema>

export const LokiLabelsResponseSchema = z
  .object({
    data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'LokiLabelsResponse' })

export type LokiLabelsResponse = z.infer<typeof LokiLabelsResponseSchema>

export const LokiValuesResponseSchema = z
  .object({
    data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'LokiValuesResponse' })

export type LokiValuesResponse = z.infer<typeof LokiValuesResponseSchema>

export const LokiQuerySchema = z
  .object({
    param: z
      .object({
        limit: z.int().exactOptional(),
        search: z.string().exactOptional(),
        server: z.string().exactOptional(),
        timezone: z.object({}).exactOptional(),
      })
      .exactOptional(),
    timestamp: z
      .object({
        from: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix epoch milliseconds (UTC).' })
          .exactOptional(),
        to: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .meta({ description: 'Unix epoch milliseconds (UTC).' })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'LokiQuery' })

export type LokiQuery = z.infer<typeof LokiQuerySchema>

export const LokiQueryResponseSchema = z
  .object({
    data: z
      .array(
        z.object({
          custom_1: z.string().exactOptional(),
          custom_2: z.string().exactOptional(),
          id: z.int().exactOptional(),
          micro_ts: z
            .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
            .transform((val) => BigInt(val))
            .pipe(z.int64())
            .exactOptional(),
        }),
      )
      .exactOptional(),
    total: z.int().exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'LokiQueryResponse' })

export type LokiQueryResponse = z.infer<typeof LokiQueryResponseSchema>

export const GrafanaStatusResponseSchema = z
  .object({ data: z.object({}).exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'GrafanaStatusResponse' })

export type GrafanaStatusResponse = z.infer<typeof GrafanaStatusResponseSchema>

export const GrafanaFoldersResponseSchema = z
  .object({
    data: z.object({ items: z.array(z.object({})).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'GrafanaFoldersResponse' })

export type GrafanaFoldersResponse = z.infer<typeof GrafanaFoldersResponseSchema>

export const GrafanaDashboardResponseSchema = z
  .object({ data: z.object({}).exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'GrafanaDashboardResponse' })

export type GrafanaDashboardResponse = z.infer<typeof GrafanaDashboardResponseSchema>

export const GlobalSettingUpsertSchema = z
  .object({
    guid: z.string().exactOptional(),
    partid: z.int().exactOptional(),
    category: z.string(),
    param: z.string().exactOptional(),
    data: z.object({}).exactOptional(),
  })
  .meta({ ref: 'GlobalSettingUpsert' })

export type GlobalSettingUpsert = z.infer<typeof GlobalSettingUpsertSchema>

export const GlobalSettingSchema = z
  .object({
    id: z.int().exactOptional(),
    guid: z.string().exactOptional(),
    partid: z.int().exactOptional(),
    category: z.string().exactOptional(),
    param: z.string().exactOptional(),
    data: z.object({}).exactOptional(),
  })
  .meta({ ref: 'GlobalSetting' })

export type GlobalSetting = z.infer<typeof GlobalSettingSchema>

export const GlobalSettingListResponseSchema = z
  .object({
    data: z.object({ items: z.array(GlobalSettingSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'GlobalSettingListResponse' })

export type GlobalSettingListResponse = z.infer<typeof GlobalSettingListResponseSchema>

export const GlobalSettingResponseSchema = z
  .object({ data: GlobalSettingSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'GlobalSettingResponse' })

export type GlobalSettingResponse = z.infer<typeof GlobalSettingResponseSchema>

export const HepScriptUpsertSchema = z
  .object({
    guid: z.string().exactOptional(),
    profile: z.string().exactOptional(),
    hep_alias: z.string().exactOptional(),
    type: z.string().exactOptional(),
    hepid: z.int().exactOptional(),
    status: z.boolean().exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ ref: 'HepScriptUpsert' })

export type HepScriptUpsert = z.infer<typeof HepScriptUpsertSchema>

export const HepScriptSchema = z
  .object({
    id: z.int().exactOptional(),
    guid: z.string().exactOptional(),
    profile: z.string().exactOptional(),
    hep_alias: z.string().exactOptional(),
    type: z.string().exactOptional(),
    hepid: z.int().exactOptional(),
    status: z.boolean().exactOptional(),
    script: z.string().exactOptional(),
  })
  .meta({ ref: 'HepScript' })

export type HepScript = z.infer<typeof HepScriptSchema>

export const HepScriptListResponseSchema = z
  .object({
    data: z.object({ items: z.array(HepScriptSchema).exactOptional() }).exactOptional(),
    meta: MetaSchema.exactOptional(),
  })
  .meta({ ref: 'HepScriptListResponse' })

export type HepScriptListResponse = z.infer<typeof HepScriptListResponseSchema>

export const HepScriptResponseSchema = z
  .object({ data: HepScriptSchema.exactOptional(), meta: MetaSchema.exactOptional() })
  .meta({ ref: 'HepScriptResponse' })

export type HepScriptResponse = z.infer<typeof HepScriptResponseSchema>

export const UserIdParamsSchema = resolver(z.uuid())
export const SessionIdParamsSchema = resolver(z.string())
export const ProviderParamsSchema = resolver(z.string())
export const MessageIdParamsSchema = resolver(z.string())
export const ExportIdParamsSchema = resolver(z.string())
export const DashboardIdParamsSchema = resolver(z.string())
export const MappingIdParamsSchema = resolver(z.string())
export const HepsubIdParamsSchema = resolver(z.string())
export const AliasIdParamsSchema = resolver(z.string())
export const AuthTokenIdParamsSchema = resolver(z.string())
export const AgentSubIdParamsSchema = resolver(z.string())
export const CategoryParamsSchema = resolver(z.string())
export const FromParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const ToParamsSchema = resolver(z.coerce.bigint().pipe(z.int64()))
export const PageLimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(1000),
  ),
)
export const PageCursorParamsSchema = resolver(z.string())
export const SortParamsSchema = resolver(z.string())
export const SearchParamsSchema = resolver(z.string())
export const FilterTransactionIdParamsSchema = resolver(z.string())
export const FilterSrcIpParamsSchema = resolver(z.string())
export const FilterDstIpParamsSchema = resolver(z.string())
export const FilterProtocolParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const FilterMethodParamsSchema = resolver(z.string())
export const FilterUsernameParamsSchema = resolver(z.string())
export const FilterEmailParamsSchema = resolver(z.string())
export const FilterUserGroupParamsSchema = resolver(z.string())
export const FilterEnabledParamsSchema = resolver(z.stringbool())
export const FilterAliasParamsSchema = resolver(z.string())
export const FilterIpParamsSchema = resolver(z.string())
export const FilterCaptureIdParamsSchema = resolver(z.string())
export const FilterMappingProfileParamsSchema = resolver(z.string())
export const FilterHepIdParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int(),
  ),
)
export const FilterHepAliasParamsSchema = resolver(z.string())
export const FilterTokenNameParamsSchema = resolver(z.string())
export const FilterTokenActiveParamsSchema = resolver(z.stringbool())
export const FilterAgentTypeParamsSchema = resolver(z.string())
export const FilterAgentNodeParamsSchema = resolver(z.string())
export const LimitParamsSchema = resolver(
  z.preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(1000),
  ),
)
export const CursorParamsSchema = resolver(z.string())

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const AuthTokenHeaderSecurityScheme = { type: 'apiKey', in: 'header', name: 'Auth-Token' }

export const BadRequestResponse = {
  description: 'Bad request',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
export const ServerErrorResponse = {
  description: 'Server error',
  content: { 'application/json': { schema: resolver(ErrorResponseSchema) } },
}
