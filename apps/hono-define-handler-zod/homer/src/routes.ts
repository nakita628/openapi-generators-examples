import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const FieldErrorSchema = z.object({
  field: z.string().exactOptional(),
  message: z.string().exactOptional(),
})

export type FieldError = z.infer<typeof FieldErrorSchema>

export const ErrorSchema = z.object({
  type: z.string().meta({ examples: ['https://api.homer/errors/invalid_argument'] }),
  title: z.string().meta({ examples: ['Invalid argument'] }),
  status: z.int().meta({ examples: [400] }),
  detail: z
    .string()
    .meta({ examples: ['Field `from` must be <= `to`'] })
    .exactOptional(),
  errors: z.array(FieldErrorSchema).exactOptional(),
})

export type Error = z.infer<typeof ErrorSchema>

export const ErrorResponseSchema = z.object({ error: ErrorSchema })

export type ErrorResponse = z.infer<typeof ErrorResponseSchema>

export const PaginationSchema = z.object({
  limit: z.int().exactOptional(),
  next_cursor: z.string().exactOptional(),
  prev_cursor: z.string().exactOptional(),
  total: z.int().exactOptional(),
  has_more: z.boolean().exactOptional(),
})

export type Pagination = z.infer<typeof PaginationSchema>

export const MetaSchema = z.object({
  request_id: z.string().exactOptional(),
  trace_id: z.string().exactOptional(),
  pagination: PaginationSchema.exactOptional(),
  message: z.string().exactOptional(),
})

export type Meta = z.infer<typeof MetaSchema>

export const IdResponseSchema = z.object({
  data: z.string().exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type IdResponse = z.infer<typeof IdResponseSchema>

export const LoginRequestSchema = z.object({
  username: z.string().meta({ examples: ['admin'] }),
  password: z
    .string()
    .meta({
      description:
        'User password (not the default bootstrap password unless configured explicitly)',
      examples: ['your-password'],
    }),
})

export type LoginRequest = z.infer<typeof LoginRequestSchema>

export const LoginResponseSchema = z.object({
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

export type LoginResponse = z.infer<typeof LoginResponseSchema>

export const OAuth2TokenExchangeSchema = z.object({
  token: z.string().meta({ examples: ['token'] }),
})

export type OAuth2TokenExchange = z.infer<typeof OAuth2TokenExchangeSchema>

export const AuthProvidersResponseSchema = z.object({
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

export type AuthProvidersResponse = z.infer<typeof AuthProvidersResponseSchema>

export const UserCreateSchema = z.object({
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

export type UserCreate = z.infer<typeof UserCreateSchema>

export const UserPatchSchema = z.object({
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

export type UserPatch = z.infer<typeof UserPatchSchema>

export const UserSchema = z.object({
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

export type User = z.infer<typeof UserSchema>

export const UserResponseSchema = z.object({
  data: UserSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type UserResponse = z.infer<typeof UserResponseSchema>

export const UserListResponseSchema = z.object({
  data: z.object({ items: z.array(UserSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type UserListResponse = z.infer<typeof UserListResponseSchema>

export const UserProfileSchema = z.object({
  guid: z.string().exactOptional(),
  username: z.string().exactOptional(),
  display_name: z.string().exactOptional(),
  avatar: z.string().exactOptional(),
  group: z.string().exactOptional(),
  admin: z.boolean().exactOptional(),
  external_auth: z.boolean().exactOptional(),
  external_profile: z.string().exactOptional(),
})

export type UserProfile = z.infer<typeof UserProfileSchema>

export const UserProfileResponseSchema = z.object({
  data: UserProfileSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type UserProfileResponse = z.infer<typeof UserProfileResponseSchema>

export const DashboardElementSchema = z.object({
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

export type DashboardElement = z.infer<typeof DashboardElementSchema>

export const UserSettingSchema = z.object({
  category: z.string().exactOptional(),
  data: DashboardElementSchema.exactOptional(),
  guid: z.string().exactOptional(),
  id: z.int().exactOptional(),
  param: z.string().exactOptional(),
  partid: z.int().exactOptional(),
  user_name: z.string().exactOptional(),
})

export type UserSetting = z.infer<typeof UserSettingSchema>

export const UserSettingUpsertSchema = z.object({
  category: z.string().exactOptional(),
  param: z.string(),
  data: z.object({}),
})

export type UserSettingUpsert = z.infer<typeof UserSettingUpsertSchema>

export const UserSettingListResponseSchema = z.object({
  data: z.object({ items: z.array(UserSettingSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type UserSettingListResponse = z.infer<typeof UserSettingListResponseSchema>

export const SearchObjectSchema = z.object({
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

export type TransactionSessionRequest = z.infer<typeof TransactionSessionRequestSchema>

export const ProtocolHeaderSchema = z.object({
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

export type ProtocolHeader = z.infer<typeof ProtocolHeaderSchema>

export const DataHeaderSchema = z.object({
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

export type DataHeader = z.infer<typeof DataHeaderSchema>

export const MessageSchema = z.object({
  id: z.int().exactOptional(),
  sid: z.string().exactOptional(),
  protocol_header: ProtocolHeaderSchema.exactOptional(),
  data_header: DataHeaderSchema.exactOptional(),
  raw: z.string().exactOptional(),
})

export type Message = z.infer<typeof MessageSchema>

export const CallElementSchema = z.object({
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

export type CallElement = z.infer<typeof CallElementSchema>

export const CallListResponseSchema = z.object({
  data: z
    .object({
      items: z.array(CallElementSchema).exactOptional(),
      keys: z.array(z.string()).exactOptional(),
    })
    .exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type CallListResponse = z.infer<typeof CallListResponseSchema>

export const MessageResponseSchema = z.object({
  data: MessageSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type MessageResponse = z.infer<typeof MessageResponseSchema>

export const MessageListResponseSchema = z.object({
  data: z.object({ items: z.array(MessageSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type MessageListResponse = z.infer<typeof MessageListResponseSchema>

export const MessageDecodedSchema = z.object({
  data: z.array(z.object({})).exactOptional(),
  isup: z
    .object({})
    .meta({
      description: 'ITU-T Q.763 decode of an application/isup SIP body, when the message is SIP-I.',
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

export type MessageDecoded = z.infer<typeof MessageDecodedSchema>

export const MessageDecodedResponseSchema = z.object({
  data: MessageDecodedSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type MessageDecodedResponse = z.infer<typeof MessageDecodedResponseSchema>

export const SearchTransactionRtpSchema = z.object({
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

export type SearchTransactionRtp = z.infer<typeof SearchTransactionRtpSchema>

export const SearchTransactionRtcpSchema = z.object({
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

export type SearchTransactionRtcp = z.infer<typeof SearchTransactionRtcpSchema>

export const SearchTransactionRtpListSchema = z.object({
  data: z.array(SearchTransactionRtpSchema).exactOptional(),
})

export type SearchTransactionRtpList = z.infer<typeof SearchTransactionRtpListSchema>

export const SearchTransactionRtcpListSchema = z.object({
  data: z.array(SearchTransactionRtcpSchema).exactOptional(),
})

export type SearchTransactionRtcpList = z.infer<typeof SearchTransactionRtcpListSchema>

export const SearchTransactionQosSchema = z.object({
  rtcp: SearchTransactionRtcpListSchema.exactOptional(),
  rtp: SearchTransactionRtpListSchema.exactOptional(),
  vqrtcp: z.object({ data: z.array(z.any()).exactOptional() }).exactOptional(),
})

export type SearchTransactionQos = z.infer<typeof SearchTransactionQosSchema>

export const SearchTransactionLogSchema = z.object({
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

export type SearchTransactionLog = z.infer<typeof SearchTransactionLogSchema>

export const QosResponseSchema = z.object({
  data: SearchTransactionQosSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type QosResponse = z.infer<typeof QosResponseSchema>

export const LogListResponseSchema = z.object({
  data: z.object({ items: z.array(SearchTransactionLogSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type LogListResponse = z.infer<typeof LogListResponseSchema>

export const ExportRequestSchema = z.object({ type: z.enum(['pcap', 'text']), query: z.object({}) })

export type ExportRequest = z.infer<typeof ExportRequestSchema>

export const ExportResponseSchema = z.object({
  data: z
    .object({ export_id: z.string().exactOptional(), status: z.string().exactOptional() })
    .exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type ExportResponse = z.infer<typeof ExportResponseSchema>

export const ExportStatusResponseSchema = z.object({
  data: z
    .object({
      export_id: z.string().exactOptional(),
      status: z.string().exactOptional(),
      download_url: z.string().exactOptional(),
    })
    .exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type ExportStatusResponse = z.infer<typeof ExportStatusResponseSchema>

export const ImportResponseSchema = z.object({
  data: z
    .object({ inserted: z.int().exactOptional(), rejected: z.int().exactOptional() })
    .exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type ImportResponse = z.infer<typeof ImportResponseSchema>

export const DashboardUpsertSchema = DashboardElementSchema

export type DashboardUpsert = z.infer<typeof DashboardUpsertSchema>

export const DashboardResponseSchema = z.object({
  data: DashboardElementSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type DashboardResponse = z.infer<typeof DashboardResponseSchema>

export const DashboardListResponseSchema = z.object({
  data: z.object({ items: z.array(DashboardElementSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type DashboardListResponse = z.infer<typeof DashboardListResponseSchema>

export const MappingSchemaSchema = z.object({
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

export type MappingSchema = z.infer<typeof MappingSchemaSchema>

export const MappingUpsertSchema = MappingSchemaSchema

export type MappingUpsert = z.infer<typeof MappingUpsertSchema>

export const MappingResponseSchema = z.object({
  data: MappingSchemaSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type MappingResponse = z.infer<typeof MappingResponseSchema>

export const MappingListResponseSchema = z.object({
  data: z.object({ items: z.array(MappingSchemaSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type MappingListResponse = z.infer<typeof MappingListResponseSchema>

export const SmartSearchFieldSchema = z.object({
  category: z.string().exactOptional(),
  name: z.string().exactOptional(),
  value: z.string().exactOptional(),
})

export type SmartSearchField = z.infer<typeof SmartSearchFieldSchema>

export const MappingFieldsResponseSchema = z.object({
  data: z.object({ items: z.array(SmartSearchFieldSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type MappingFieldsResponse = z.infer<typeof MappingFieldsResponseSchema>

export const HepsubSchemaSchema = z.object({
  guid: z.string().exactOptional(),
  profile: z.string().exactOptional(),
  hepid: z.int().exactOptional(),
  hep_alias: z.string().exactOptional(),
  version: z.int().exactOptional(),
  mapping: z.object({}).exactOptional(),
})

export type HepsubSchema = z.infer<typeof HepsubSchemaSchema>

export const HepsubUpsertSchema = HepsubSchemaSchema

export type HepsubUpsert = z.infer<typeof HepsubUpsertSchema>

export const HepsubResponseSchema = z.object({
  data: HepsubSchemaSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type HepsubResponse = z.infer<typeof HepsubResponseSchema>

export const HepsubListResponseSchema = z.object({
  data: z.object({ items: z.array(HepsubSchemaSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type HepsubListResponse = z.infer<typeof HepsubListResponseSchema>

export const AliasStructSchema = z.object({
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

export type AliasStruct = z.infer<typeof AliasStructSchema>

export const AliasUpsertSchema = AliasStructSchema

export type AliasUpsert = z.infer<typeof AliasUpsertSchema>

export const AliasListResponseSchema = z.object({
  data: z.object({ items: z.array(AliasStructSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type AliasListResponse = z.infer<typeof AliasListResponseSchema>

export const AuthTokenItemSchema = z.object({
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

export type AuthTokenItem = z.infer<typeof AuthTokenItemSchema>

export const AuthTokenCreateSchema = z.object({
  name: z.string().exactOptional(),
  expire_date: z.iso.datetime({ offset: true }).exactOptional(),
  limit_calls: z.int().exactOptional(),
  active: z.boolean().exactOptional(),
})

export type AuthTokenCreate = z.infer<typeof AuthTokenCreateSchema>

export const AuthTokenUpdateSchema = AuthTokenCreateSchema

export type AuthTokenUpdate = z.infer<typeof AuthTokenUpdateSchema>

export const AuthTokenCreateResponseSchema = z.object({
  data: z.object({ token: z.string().exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type AuthTokenCreateResponse = z.infer<typeof AuthTokenCreateResponseSchema>

export const AuthTokenResponseSchema = z.object({
  data: AuthTokenItemSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type AuthTokenResponse = z.infer<typeof AuthTokenResponseSchema>

export const AuthTokenListResponseSchema = z.object({
  data: z.object({ items: z.array(AuthTokenItemSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type AuthTokenListResponse = z.infer<typeof AuthTokenListResponseSchema>

export const AgentSubSchema = z.object({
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

export type AgentSub = z.infer<typeof AgentSubSchema>

export const AgentSubUpsertSchema = AgentSubSchema

export type AgentSubUpsert = z.infer<typeof AgentSubUpsertSchema>

export const AgentSubResponseSchema = z.object({
  data: AgentSubSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type AgentSubResponse = z.infer<typeof AgentSubResponseSchema>

export const AgentSubListResponseSchema = z.object({
  data: z.object({ items: z.array(AgentSubSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type AgentSubListResponse = z.infer<typeof AgentSubListResponseSchema>

export const AgentTypeListResponseSchema = z.object({
  data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type AgentTypeListResponse = z.infer<typeof AgentTypeListResponseSchema>

export const AgentSearchRequestSchema = z.object({
  guid: z.string().exactOptional(),
  type: z.string().exactOptional(),
})

export type AgentSearchRequest = z.infer<typeof AgentSearchRequestSchema>

export const NodeSchema = z.object({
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

export type Node = z.infer<typeof NodeSchema>

export const NodeListResponseSchema = z.object({
  data: z.object({ items: z.array(NodeSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type NodeListResponse = z.infer<typeof NodeListResponseSchema>

export const ModulesStatusResponseSchema = z.object({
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

export type ModulesStatusResponse = z.infer<typeof ModulesStatusResponseSchema>

export const StatisticQuerySchema = z.object({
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

export type StatisticQuery = z.infer<typeof StatisticQuerySchema>

export const StatisticResponseSchema = z.object({
  data: z.object({}).exactOptional(),
  total: z.int().exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type StatisticResponse = z.infer<typeof StatisticResponseSchema>

export const StatisticDbResponseSchema = z.object({
  data: z.object({}).exactOptional(),
  status: z.string().exactOptional(),
  total: z.int().exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type StatisticDbResponse = z.infer<typeof StatisticDbResponseSchema>

export const StatisticMeasurementsResponseSchema = z.object({
  data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type StatisticMeasurementsResponse = z.infer<typeof StatisticMeasurementsResponseSchema>

export const StatisticMetricsResponseSchema = z.object({
  data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type StatisticMetricsResponse = z.infer<typeof StatisticMetricsResponseSchema>

export const StatisticTagsResponseSchema = z.object({
  data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type StatisticTagsResponse = z.infer<typeof StatisticTagsResponseSchema>

export const LokiLabelsResponseSchema = z.object({
  data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type LokiLabelsResponse = z.infer<typeof LokiLabelsResponseSchema>

export const LokiValuesResponseSchema = z.object({
  data: z.object({ items: z.array(z.string()).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type LokiValuesResponse = z.infer<typeof LokiValuesResponseSchema>

export const LokiQuerySchema = z.object({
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

export type LokiQuery = z.infer<typeof LokiQuerySchema>

export const LokiQueryResponseSchema = z.object({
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

export type LokiQueryResponse = z.infer<typeof LokiQueryResponseSchema>

export const GrafanaStatusResponseSchema = z.object({
  data: z.object({}).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type GrafanaStatusResponse = z.infer<typeof GrafanaStatusResponseSchema>

export const GrafanaFoldersResponseSchema = z.object({
  data: z.object({ items: z.array(z.object({})).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type GrafanaFoldersResponse = z.infer<typeof GrafanaFoldersResponseSchema>

export const GrafanaDashboardResponseSchema = z.object({
  data: z.object({}).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type GrafanaDashboardResponse = z.infer<typeof GrafanaDashboardResponseSchema>

export const GlobalSettingUpsertSchema = z.object({
  guid: z.string().exactOptional(),
  partid: z.int().exactOptional(),
  category: z.string(),
  param: z.string().exactOptional(),
  data: z.object({}).exactOptional(),
})

export type GlobalSettingUpsert = z.infer<typeof GlobalSettingUpsertSchema>

export const GlobalSettingSchema = z.object({
  id: z.int().exactOptional(),
  guid: z.string().exactOptional(),
  partid: z.int().exactOptional(),
  category: z.string().exactOptional(),
  param: z.string().exactOptional(),
  data: z.object({}).exactOptional(),
})

export type GlobalSetting = z.infer<typeof GlobalSettingSchema>

export const GlobalSettingListResponseSchema = z.object({
  data: z.object({ items: z.array(GlobalSettingSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type GlobalSettingListResponse = z.infer<typeof GlobalSettingListResponseSchema>

export const GlobalSettingResponseSchema = z.object({
  data: GlobalSettingSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type GlobalSettingResponse = z.infer<typeof GlobalSettingResponseSchema>

export const HepScriptUpsertSchema = z.object({
  guid: z.string().exactOptional(),
  profile: z.string().exactOptional(),
  hep_alias: z.string().exactOptional(),
  type: z.string().exactOptional(),
  hepid: z.int().exactOptional(),
  status: z.boolean().exactOptional(),
  script: z.string().exactOptional(),
})

export type HepScriptUpsert = z.infer<typeof HepScriptUpsertSchema>

export const HepScriptSchema = z.object({
  id: z.int().exactOptional(),
  guid: z.string().exactOptional(),
  profile: z.string().exactOptional(),
  hep_alias: z.string().exactOptional(),
  type: z.string().exactOptional(),
  hepid: z.int().exactOptional(),
  status: z.boolean().exactOptional(),
  script: z.string().exactOptional(),
})

export type HepScript = z.infer<typeof HepScriptSchema>

export const HepScriptListResponseSchema = z.object({
  data: z.object({ items: z.array(HepScriptSchema).exactOptional() }).exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type HepScriptListResponse = z.infer<typeof HepScriptListResponseSchema>

export const HepScriptResponseSchema = z.object({
  data: HepScriptSchema.exactOptional(),
  meta: MetaSchema.exactOptional(),
})

export type HepScriptResponse = z.infer<typeof HepScriptResponseSchema>

export const UserIdParamsSchema = z.uuid()
export const SessionIdParamsSchema = z.string()
export const ProviderParamsSchema = z.string()
export const MessageIdParamsSchema = z.string()
export const ExportIdParamsSchema = z.string()
export const DashboardIdParamsSchema = z.string()
export const MappingIdParamsSchema = z.string()
export const HepsubIdParamsSchema = z.string()
export const AliasIdParamsSchema = z.string()
export const AuthTokenIdParamsSchema = z.string()
export const AgentSubIdParamsSchema = z.string()
export const CategoryParamsSchema = z.string()
export const FromParamsSchema = z.coerce.bigint().pipe(z.int64())
export const ToParamsSchema = z.coerce.bigint().pipe(z.int64())
export const PageLimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(1).max(1000),
)
export const PageCursorParamsSchema = z.string()
export const SortParamsSchema = z.string()
export const SearchParamsSchema = z.string()
export const FilterTransactionIdParamsSchema = z.string()
export const FilterSrcIpParamsSchema = z.string()
export const FilterDstIpParamsSchema = z.string()
export const FilterProtocolParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const FilterMethodParamsSchema = z.string()
export const FilterUsernameParamsSchema = z.string()
export const FilterEmailParamsSchema = z.string()
export const FilterUserGroupParamsSchema = z.string()
export const FilterEnabledParamsSchema = z.stringbool()
export const FilterAliasParamsSchema = z.string()
export const FilterIpParamsSchema = z.string()
export const FilterCaptureIdParamsSchema = z.string()
export const FilterMappingProfileParamsSchema = z.string()
export const FilterHepIdParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int(),
)
export const FilterHepAliasParamsSchema = z.string()
export const FilterTokenNameParamsSchema = z.string()
export const FilterTokenActiveParamsSchema = z.stringbool()
export const FilterAgentTypeParamsSchema = z.string()
export const FilterAgentNodeParamsSchema = z.string()
export const LimitParamsSchema = z.preprocess(
  (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
  z.number().int().min(1).max(1000),
)
export const CursorParamsSchema = z.string()

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const AuthTokenHeaderSecurityScheme = { type: 'apiKey', in: 'header', name: 'Auth-Token' }

export const BadRequestResponse = {
  description: 'Bad request',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}
export const ServerErrorResponse = {
  description: 'Server error',
  content: { 'application/json': { schema: ErrorResponseSchema } },
}

export const postAuthSessionsHandler = defineHandler({
  json: LoginRequestSchema,
  response: LoginResponseSchema,
})

export const deleteAuthSessionsSessionIdHandler = defineHandler({
  param: z.object({ sessionId: z.string() }),
})

export const getAuthProvidersHandler = defineHandler({ response: AuthProvidersResponseSchema })

export const getAuthOauth2ProviderRedirectHandler = defineHandler({
  param: z.object({ provider: z.string() }),
})

export const getAuthOauth2ProviderCallbackHandler = defineHandler({
  param: z.object({ provider: z.string() }),
})

export const postAuthOauth2TokenHandler = defineHandler({
  json: OAuth2TokenExchangeSchema,
  response: LoginResponseSchema,
})

export const getUsersHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
    search: z.string().exactOptional(),
    'filter[username]': z.string().exactOptional(),
    'filter[email]': z.string().exactOptional(),
    'filter[user_group]': z.string().exactOptional(),
    'filter[enabled]': z.stringbool().exactOptional(),
  }),
  response: UserListResponseSchema,
})

export const postUsersHandler = defineHandler({
  json: UserCreateSchema,
  response: IdResponseSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  response: UserResponseSchema,
})

export const deleteUsersUserIdHandler = defineHandler({ param: z.object({ userId: z.uuid() }) })

export const patchUsersUserIdHandler = defineHandler({
  param: z.object({ userId: z.uuid() }),
  json: UserPatchSchema,
  response: IdResponseSchema,
})

export const getMeHandler = defineHandler({ response: UserProfileResponseSchema })

export const getMeSettingsHandler = defineHandler({ response: UserSettingListResponseSchema })

export const putMeSettingsCategoryHandler = defineHandler({
  param: z.object({ category: z.string() }),
  json: UserSettingUpsertSchema,
  response: IdResponseSchema,
})

export const deleteMeSettingsCategoryHandler = defineHandler({
  param: z.object({ category: z.string() }),
})

export const postMeDashboardsResetHandler = defineHandler({ response: MessageResponseSchema })

export const getTransactionsHandler = defineHandler({
  query: z.object({
    from: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    to: z.coerce.bigint().pipe(z.int64()).exactOptional(),
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
    'filter[transaction_id]': z.string().exactOptional(),
    'filter[src_ip]': z.string().exactOptional(),
    'filter[dst_ip]': z.string().exactOptional(),
    'filter[protocol]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'filter[method]': z.string().exactOptional(),
  }),
  response: CallListResponseSchema,
})

export const postTransactionsSearchHandler = defineHandler({
  json: SearchObjectSchema,
  response: CallListResponseSchema,
})

export const postTransactionsMessagesHandler = defineHandler({
  json: TransactionSessionRequestSchema,
  response: MessageListResponseSchema,
})

export const postTransactionsQosHandler = defineHandler({
  json: TransactionSessionRequestSchema,
  response: QosResponseSchema,
})

export const getMessagesMessageIdHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  response: MessageResponseSchema,
})

export const getMessagesMessageIdDecodedHandler = defineHandler({
  param: z.object({ messageId: z.string() }),
  response: MessageDecodedResponseSchema,
})

export const postExportsHandler = defineHandler({
  json: ExportRequestSchema,
  response: ExportResponseSchema,
})

export const getExportsExportIdHandler = defineHandler({
  param: z.object({ exportId: z.string() }),
  response: ExportStatusResponseSchema,
})

export const getExportsExportIdDownloadHandler = defineHandler({
  param: z.object({ exportId: z.string() }),
})

export const postImportsPcapHandler = defineHandler({
  form: z.object({
    file: z.file(),
    override_to_current_time: z
      .enum(['true', 'false', '1', '0', 'on', 'off'])
      .meta({
        description:
          'When "true" / "1" / "on", packet timestamps are remapped so the first SIP frame is "now" and later frames keep the same deltas as in the capture.\n',
      })
      .exactOptional(),
    force_sip_table: z
      .string()
      .meta({
        description:
          'Optional. When set, every decoded SIP message is written to this logical DuckLake table instead of auto-routing by method. Values: call, registration, default; aliases: reg, register, hep_proto_1_call, 1_call, etc. Same as multipart field force_table.\n',
        examples: ['registration'],
      })
      .exactOptional(),
    force_table: z
      .string()
      .meta({ description: 'Alias of force_sip_table (same semantics).' })
      .exactOptional(),
  }),
  response: ImportResponseSchema,
})

export const getDashboardsHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: DashboardListResponseSchema,
})

export const postDashboardsHandler = defineHandler({
  json: DashboardElementSchema,
  response: IdResponseSchema,
})

export const getDashboardsDashboardIdHandler = defineHandler({
  param: z.object({ dashboardId: z.string() }),
  response: DashboardResponseSchema,
})

export const putDashboardsDashboardIdHandler = defineHandler({
  param: z.object({ dashboardId: z.string() }),
  json: DashboardElementSchema,
  response: IdResponseSchema,
})

export const deleteDashboardsDashboardIdHandler = defineHandler({
  param: z.object({ dashboardId: z.string() }),
})

export const getMappingsHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
    'filter[profile]': z.string().exactOptional(),
    'filter[hepid]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'filter[hep_alias]': z.string().exactOptional(),
  }),
  response: MappingListResponseSchema,
})

export const postMappingsHandler = defineHandler({
  json: MappingSchemaSchema,
  response: IdResponseSchema,
})

export const getMappingsMappingIdHandler = defineHandler({
  param: z.object({ mappingId: z.string() }),
  response: MappingResponseSchema,
})

export const putMappingsMappingIdHandler = defineHandler({
  param: z.object({ mappingId: z.string() }),
  json: MappingSchemaSchema,
  response: IdResponseSchema,
})

export const deleteMappingsMappingIdHandler = defineHandler({
  param: z.object({ mappingId: z.string() }),
})

export const getMappingsFieldsHandler = defineHandler({
  query: z.object({
    hepid: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    profile: z.string(),
  }),
  response: MappingFieldsResponseSchema,
})

export const getHepsubsHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
    'filter[profile]': z.string().exactOptional(),
    'filter[hepid]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    'filter[hep_alias]': z.string().exactOptional(),
  }),
  response: HepsubListResponseSchema,
})

export const postHepsubsHandler = defineHandler({
  json: HepsubSchemaSchema,
  response: IdResponseSchema,
})

export const getHepsubsHepsubIdHandler = defineHandler({
  param: z.object({ hepsubId: z.string() }),
  response: HepsubResponseSchema,
})

export const putHepsubsHepsubIdHandler = defineHandler({
  param: z.object({ hepsubId: z.string() }),
  json: HepsubSchemaSchema,
  response: IdResponseSchema,
})

export const deleteHepsubsHepsubIdHandler = defineHandler({
  param: z.object({ hepsubId: z.string() }),
})

export const getAliasesHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
    'filter[alias]': z.string().exactOptional(),
    'filter[ip]': z.string().exactOptional(),
    'filter[capture_id]': z.string().exactOptional(),
  }),
  response: AliasListResponseSchema,
})

export const postAliasesHandler = defineHandler({
  json: AliasStructSchema,
  response: IdResponseSchema,
})

export const putAliasesAliasIdHandler = defineHandler({
  param: z.object({ aliasId: z.string() }),
  json: AliasStructSchema,
  response: IdResponseSchema,
})

export const deleteAliasesAliasIdHandler = defineHandler({
  param: z.object({ aliasId: z.string() }),
})

export const getIpaliasesHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'filter[alias]': z.string().exactOptional(),
    'filter[ip]': z.string().exactOptional(),
    'filter[capture_id]': z.string().exactOptional(),
  }),
  response: AliasListResponseSchema,
})

export const postIpaliasesHandler = defineHandler({
  json: AliasStructSchema,
  response: IdResponseSchema,
})

export const putIpaliasesAliasIdHandler = defineHandler({
  param: z.object({ aliasId: z.string() }),
  json: AliasStructSchema,
  response: IdResponseSchema,
})

export const deleteIpaliasesAliasIdHandler = defineHandler({
  param: z.object({ aliasId: z.string() }),
})

export const getAdvancedHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'filter[category]': z.string().exactOptional(),
    'filter[param]': z.string().exactOptional(),
  }),
  response: GlobalSettingListResponseSchema,
})

export const postAdvancedHandler = defineHandler({
  json: GlobalSettingUpsertSchema,
  response: IdResponseSchema,
})

export const getAdvancedGuidHandler = defineHandler({
  param: z.object({ guid: z.string() }),
  response: GlobalSettingResponseSchema,
})

export const putAdvancedGuidHandler = defineHandler({
  param: z.object({ guid: z.string() }),
  json: GlobalSettingUpsertSchema,
  response: IdResponseSchema,
})

export const deleteAdvancedGuidHandler = defineHandler({ param: z.object({ guid: z.string() }) })

export const getScriptsHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'filter[profile]': z.string().exactOptional(),
    'filter[type]': z.string().exactOptional(),
  }),
  response: HepScriptListResponseSchema,
})

export const postScriptsHandler = defineHandler({
  json: HepScriptUpsertSchema,
  response: IdResponseSchema,
})

export const getScriptsScriptIdHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
  response: HepScriptResponseSchema,
})

export const putScriptsScriptIdHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
  json: HepScriptUpsertSchema,
  response: IdResponseSchema,
})

export const deleteScriptsScriptIdHandler = defineHandler({
  param: z.object({ scriptId: z.string() }),
})

export const getOpenapiJsonHandler = defineHandler({ response: z.object({}) })

export const getAuthTokensHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
    'filter[name]': z.string().exactOptional(),
    'filter[active]': z.stringbool().exactOptional(),
  }),
  response: AuthTokenListResponseSchema,
})

export const postAuthTokensHandler = defineHandler({
  json: AuthTokenCreateSchema,
  response: AuthTokenCreateResponseSchema,
})

export const getAuthTokensTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string() }),
  response: AuthTokenResponseSchema,
})

export const putAuthTokensTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string() }),
  json: AuthTokenUpdateSchema,
  response: IdResponseSchema,
})

export const deleteAuthTokensTokenIdHandler = defineHandler({
  param: z.object({ tokenId: z.string() }),
})

export const getAgentsSubscriptionsHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
    'filter[type]': z.string().exactOptional(),
    'filter[node]': z.string().exactOptional(),
  }),
  response: AgentSubListResponseSchema,
})

export const postAgentsSubscriptionsHandler = defineHandler({
  json: AgentSubSchema,
  response: IdResponseSchema,
})

export const getAgentsSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  response: AgentSubResponseSchema,
})

export const putAgentsSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
  json: AgentSubSchema,
  response: IdResponseSchema,
})

export const deleteAgentsSubscriptionsSubscriptionIdHandler = defineHandler({
  param: z.object({ subscriptionId: z.string() }),
})

export const getAgentsTypesHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
    search: z.string().exactOptional(),
  }),
  response: AgentTypeListResponseSchema,
})

export const getAgentsTypesTypeHandler = defineHandler({
  param: z.object({ type: z.string() }),
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: AgentSubListResponseSchema,
})

export const postAgentsSearchHandler = defineHandler({
  json: AgentSearchRequestSchema,
  response: AgentSubListResponseSchema,
})

export const getDbNodesHandler = defineHandler({ response: NodeListResponseSchema })

export const getModulesHandler = defineHandler({ response: ModulesStatusResponseSchema })

export const postStatisticsQueryHandler = defineHandler({
  json: StatisticQuerySchema,
  response: StatisticResponseSchema,
})

export const getStatisticsDatabasesHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: StatisticDbResponseSchema,
})

export const getStatisticsMeasurementsHandler = defineHandler({
  query: z.object({
    db: z.string(),
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: StatisticMeasurementsResponseSchema,
})

export const getStatisticsMetricsHandler = defineHandler({
  query: z.object({
    db: z.string(),
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: StatisticMetricsResponseSchema,
})

export const getStatisticsTagsHandler = defineHandler({
  query: z.object({
    db: z.string(),
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: StatisticTagsResponseSchema,
})

export const getLogsLokiLabelsHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: LokiLabelsResponseSchema,
})

export const getLogsLokiValuesHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: LokiValuesResponseSchema,
})

export const postLogsLokiQueryHandler = defineHandler({
  json: LokiQuerySchema,
  response: LokiQueryResponseSchema,
})

export const getIntegrationsGrafanaStatusHandler = defineHandler({
  response: GrafanaStatusResponseSchema,
})

export const getIntegrationsGrafanaFoldersHandler = defineHandler({
  query: z.object({
    'page[limit]': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(1000),
      )
      .exactOptional(),
    'page[cursor]': z.string().exactOptional(),
    sort: z.string().exactOptional(),
  }),
  response: GrafanaFoldersResponseSchema,
})

export const getIntegrationsGrafanaDashboardsUidHandler = defineHandler({
  param: z.object({ uid: z.string() }),
  response: GrafanaDashboardResponseSchema,
})

export const getStreamHepHandler = defineHandler({})
