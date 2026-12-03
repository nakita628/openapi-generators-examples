import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const FieldErrorSchema = type({ 'field?': 'string', 'message?': 'string' })

export type FieldError = typeof FieldErrorSchema.infer

export const ErrorSchema = type({
  type: 'string',
  title: 'string',
  status: 'number.integer',
  'detail?': 'string',
  'errors?': type(FieldErrorSchema).array(),
})

export type Error = typeof ErrorSchema.infer

export const ErrorResponseSchema = type({ error: ErrorSchema })

export type ErrorResponse = typeof ErrorResponseSchema.infer

export const PaginationSchema = type({
  'limit?': 'number.integer',
  'next_cursor?': 'string',
  'prev_cursor?': 'string',
  'total?': 'number.integer',
  'has_more?': 'boolean',
})

export type Pagination = typeof PaginationSchema.infer

export const MetaSchema = type({
  'request_id?': 'string',
  'trace_id?': 'string',
  'pagination?': PaginationSchema,
  'message?': 'string',
})

export type Meta = typeof MetaSchema.infer

export const IdResponseSchema = type({ 'data?': 'string', 'meta?': MetaSchema })

export type IdResponse = typeof IdResponseSchema.infer

export const LoginRequestSchema = type({
  username: 'string',
  password: type('string').describe(
    'User password (not the default bootstrap password unless configured explicitly)',
  ),
})

export type LoginRequest = typeof LoginRequestSchema.infer

export const LoginResponseSchema = type({
  'data?': type({
    'token?': type('string').describe('JWT token'),
    'scope?': 'string',
    'user?': type({ 'admin?': 'boolean' }),
  }),
  'meta?': MetaSchema,
})

export type LoginResponse = typeof LoginResponseSchema.infer

export const OAuth2TokenExchangeSchema = type({ token: 'string' })

export type OAuth2TokenExchange = typeof OAuth2TokenExchangeSchema.infer

export const AuthProvidersResponseSchema = type({
  'data?': type({
    'internal?': type({
      'enable?': 'boolean',
      'name?': 'string',
      'position?': 'number.integer',
      'type?': 'string',
    }),
    'oauth2?': type(
      type(
        type({
          'enable?': 'boolean',
          'name?': 'string',
          'position?': 'number.integer',
          'provider_image?': 'string',
          'provider_name?': 'string',
          'type?': 'string',
          'url?': 'string',
          'auto_redirect?': 'boolean',
        }),
      ).array(),
    )
      .and(type('unknown[] <= 1'))
      .describe(
        'At most one OAuth2 provider; coordinator config uses a single oauth2_provider object.',
      ),
  }),
  'meta?': MetaSchema,
})

export type AuthProvidersResponse = typeof AuthProvidersResponseSchema.infer

export const UserCreateSchema = type({
  username: 'string',
  partid: 'number.integer',
  email: 'string',
  'password?': 'string',
  'name?': type('string').describe('Display name (stored as users.full_name)'),
  'enabled?': 'boolean',
  firstname: 'string',
  lastname: 'string',
  department: 'string',
  user_group: 'string',
})

export type UserCreate = typeof UserCreateSchema.infer

export const UserPatchSchema = type({
  'partid?': 'number.integer',
  'email?': 'string',
  'password?': 'string',
  'name?': type('string').describe('Display name (users.full_name)'),
  'enabled?': 'boolean',
  'firstname?': 'string',
  'lastname?': 'string',
  'department?': 'string',
  'user_group?': 'string',
})

export type UserPatch = typeof UserPatchSchema.infer

export const UserSchema = type({
  'guid?': 'string',
  'username?': 'string',
  'name?': type('string').describe('Display name'),
  'partid?': 'number.integer',
  'email?': 'string',
  'enabled?': 'boolean',
  'firstname?': 'string',
  'lastname?': 'string',
  'department?': 'string',
  'user_group?': 'string',
})

export type User = typeof UserSchema.infer

export const UserResponseSchema = type({ 'data?': UserSchema, 'meta?': MetaSchema })

export type UserResponse = typeof UserResponseSchema.infer

export const UserListResponseSchema = type({
  'data?': type({ 'items?': type(UserSchema).array() }),
  'meta?': MetaSchema,
})

export type UserListResponse = typeof UserListResponseSchema.infer

export const UserProfileSchema = type({
  'guid?': 'string',
  'username?': 'string',
  'display_name?': 'string',
  'avatar?': 'string',
  'group?': 'string',
  'admin?': 'boolean',
  'external_auth?': 'boolean',
  'external_profile?': 'string',
})

export type UserProfile = typeof UserProfileSchema.infer

export const UserProfileResponseSchema = type({ 'data?': UserProfileSchema, 'meta?': MetaSchema })

export type UserProfileResponse = typeof UserProfileResponseSchema.infer

export const DashboardElementSchema = type({
  'cssclass?': 'string',
  'href?': 'string',
  'id?': 'string',
  'owner?': 'string',
  'name?': 'string',
  'param?': 'string',
  'shared?': 'boolean',
  'type?': 'number.integer',
  'weight?': 'number',
})

export type DashboardElement = typeof DashboardElementSchema.infer

export const UserSettingSchema = type({
  'category?': 'string',
  'data?': DashboardElementSchema,
  'guid?': 'string',
  'id?': 'number.integer',
  'param?': 'string',
  'partid?': 'number.integer',
  'user_name?': 'string',
})

export type UserSetting = typeof UserSettingSchema.infer

export const UserSettingUpsertSchema = type({
  'category?': 'string',
  param: 'string',
  data: type({}),
})

export type UserSettingUpsert = typeof UserSettingUpsertSchema.infer

export const UserSettingListResponseSchema = type({
  'data?': type({ 'items?': type(UserSettingSchema).array() }),
  'meta?': MetaSchema,
})

export type UserSettingListResponse = typeof UserSettingListResponseSchema.infer

export const SearchObjectSchema = type({
  'filter?': type({
    'proto_type?': type('number.integer').describe('Protocol type (e.g. 1 for SIP)'),
    'event_type?': type("'call' | 'registration' | 'rtp' | 'rtcp' | 'log'").describe(
      'Transaction/event type',
    ),
    'method?': 'string',
    'call_id?': 'string',
    'ruri_user?': 'string',
    'from_user?': 'string',
    'to_user?': 'string',
    'user_agent?': 'string',
    'src_ip?': 'string',
    'dst_ip?': 'string',
    'src_port?': 'number.integer',
    'dst_port?': 'number.integer',
    'capture_id?': 'number.integer',
    'node?': 'string',
  }),
  'param?': type({
    'transaction?': type({}),
    'limit?': 'number.integer',
    'search?': 'unknown',
    'orlogic?': 'boolean',
    'whitelist?': 'string[]',
    'location?': type({ 'node?': 'string[]' }),
    'timezone?': type({ 'value?': 'number.integer', 'name?': 'string' }),
  }),
  'timestamp?': type({
    'from?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix epoch milliseconds (UTC).'),
    'to?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix epoch milliseconds (UTC).'),
  }),
})

export type SearchObject = typeof SearchObjectSchema.infer

export const CallSearchRequestSchema = SearchObjectSchema

export type CallSearchRequest = typeof CallSearchRequestSchema.infer

export const TransactionSessionRequestSchema = type({
  'session_id?': type('string').describe('Session identifier to lookup messages/logs/QoS.'),
  'session_ids?': type('string[]')
    .and(type('unknown[] <= 50'))
    .describe('Multiple Call-IDs (OR filter; B2B leg matching where applicable).'),
  'proto_type?': type('number.integer').describe('HEP protocol type (default 1).'),
  'event_type?': type('string').describe('Event type (call, registration, default).'),
  'timestamp?': type({
    'from?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
    'to?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      ),
  }).describe('Optional millisecond UTC window (from/to).'),
  'whitelist?': type('string[]').describe(
    'IPs to exclude from PCAP/text export only (legacy Homer 7 field name; not an allow-list). A row is omitted when src_ip or dst_ip equals any listed address. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
  ),
  'correlate?': type('boolean').describe(
    'PCAP/text export only. When true, also export the call legs that the call flow correlates with the requested session id(s) (B2BUA / X-CID, via the enabled correlation script for the proto_type/event_type), instead of only the requested ids. Skipped for event_type "all"; falls back to the requested ids if correlation is unavailable or fails. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
  ),
}).describe(
  'Use session_id for one Call-ID, or session_ids (non-empty, max 50) for an OR filter across sessions. When session_ids is set it takes precedence over session_id. Supported on messages, qos, logs, callinfo, events, sub, hepsub, and export endpoints; responses include session_id on rows for grouping. For SIP call (proto_type=1, event_type=call), POST /transactions/callinfo returns one summary object per Call-ID (ringing_seconds, call_duration_seconds, codecs, UAC/UAS, setup delays, status, from_party, ruri_party, methods_distribution for the legacy methods chart, etc.).\n',
)

export type TransactionSessionRequest = typeof TransactionSessionRequestSchema.infer

export const ProtocolHeaderSchema = type({
  'dst_ip?': 'string',
  'src_ip?': 'string',
  'dst_port?': 'number.integer',
  'src_port?': 'number.integer',
  'protocol?': 'number.integer',
  'capture_id?': 'number.integer',
  'capture_pass?': 'string',
  'payload_type?': 'number.integer',
  'time_seconds?': 'number.integer',
  'time_useconds?': 'number.integer',
  'protocol_family?': 'number.integer',
})

export type ProtocolHeader = typeof ProtocolHeaderSchema.infer

export const DataHeaderSchema = type({
  'call_id?': 'string',
  'method?': 'string',
  'to_tag?': 'string',
  'to_user?': 'string',
  'from_tag?': 'string',
  'pid_user?': 'string',
  'auth_user?': 'string',
  'from_user?': 'string',
  'ruri_user?': 'string',
  'user_agent?': 'string',
  'ruri_domain?': 'string',
})

export type DataHeader = typeof DataHeaderSchema.infer

export const MessageSchema = type({
  'id?': 'number.integer',
  'sid?': 'string',
  'protocol_header?': ProtocolHeaderSchema,
  'data_header?': DataHeaderSchema,
  'raw?': 'string',
})

export type Message = typeof MessageSchema.infer

export const CallElementSchema = type({
  'id?': 'number',
  'sid?': 'string',
  'dst_host?': 'string',
  'src_host?': 'string',
  'dst_id?': 'string',
  'src_id?': 'string',
  'src_ip?': 'string',
  'dst_ip?': 'string',
  'src_port?': 'number',
  'dst_port?': 'number',
  'alias_src?': 'string',
  'alias_dst?': 'string',
  'method?': 'string',
  'method_text?': 'string',
  'create_date?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'protocol?': 'number',
  'msg_color?': 'string',
  'table?': 'string',
  'ruri_user?': 'string',
  'destination?': 'number.integer',
  'micro_ts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
  'storage_lake?': 'string',
  'storage_volume?': 'string',
})

export type CallElement = typeof CallElementSchema.infer

export const CallListResponseSchema = type({
  'data?': type({ 'items?': type(CallElementSchema).array(), 'keys?': 'string[]' }),
  'meta?': MetaSchema,
})

export type CallListResponse = typeof CallListResponseSchema.infer

export const MessageResponseSchema = type({ 'data?': MessageSchema, 'meta?': MetaSchema })

export type MessageResponse = typeof MessageResponseSchema.infer

export const MessageListResponseSchema = type({
  'data?': type({ 'items?': type(MessageSchema).array() }),
  'meta?': MetaSchema,
})

export type MessageListResponse = typeof MessageListResponseSchema.infer

export const MessageDecodedSchema = type({
  'data?': type(type({})).array(),
  'isup?': type({}).describe(
    'ITU-T Q.763 decode of an application/isup SIP body, when the message is SIP-I.',
  ),
  'shark?': type('unknown').describe(
    'tshark -T json dissection when coordinator.decoder_shark.active is true.',
  ),
  'shark_error?': type('string').describe(
    'tshark failure. The rest of the decode is still returned.',
  ),
})

export type MessageDecoded = typeof MessageDecodedSchema.infer

export const MessageDecodedResponseSchema = type({
  'data?': MessageDecodedSchema,
  'meta?': MetaSchema,
})

export type MessageDecodedResponse = typeof MessageDecodedResponseSchema.infer

export const SearchTransactionRtpSchema = type({
  'id?': 'number',
  'sid?': 'string',
  'dst_ip?': 'string',
  'src_ip?': 'string',
  'dst_port?': 'number',
  'src_port?': 'number',
  'payload_type?': 'number.integer',
  'micro_ts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SearchTransactionRtp = typeof SearchTransactionRtpSchema.infer

export const SearchTransactionRtcpSchema = type({
  'id?': 'number',
  'sid?': 'string',
  'dst_ip?': 'string',
  'src_ip?': 'string',
  'dst_port?': 'number',
  'src_port?': 'number',
  'payload_type?': 'number.integer',
  'micro_ts?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type SearchTransactionRtcp = typeof SearchTransactionRtcpSchema.infer

export const SearchTransactionRtpListSchema = type({
  'data?': type(SearchTransactionRtpSchema).array(),
})

export type SearchTransactionRtpList = typeof SearchTransactionRtpListSchema.infer

export const SearchTransactionRtcpListSchema = type({
  'data?': type(SearchTransactionRtcpSchema).array(),
})

export type SearchTransactionRtcpList = typeof SearchTransactionRtcpListSchema.infer

export const SearchTransactionQosSchema = type({
  'rtcp?': SearchTransactionRtcpListSchema,
  'rtp?': SearchTransactionRtpListSchema,
  'vqrtcp?': type({ 'data?': 'unknown[]' }),
})

export type SearchTransactionQos = typeof SearchTransactionQosSchema.infer

export const SearchTransactionLogSchema = type({
  'capture_id?': 'string',
  'capture_pass?': 'string',
  'correlation_id?': 'string',
  'create_date?': 'string',
  'dbnode?': 'string',
  'dst_ip?': 'string',
  'src_ip?': 'string',
  'dst_port?': 'number',
  'src_port?': 'number',
  'id?': 'number',
  'payload_type?': 'number.integer',
  'profile?': 'string',
  'proto?': 'string',
  'protocol?': 'number.integer',
  'protocol_family?': 'number.integer',
  'raw?': 'string',
  'sid?': 'string',
  'time_seconds?': 'number.integer',
  'time_useconds?': 'number.integer',
  'node?': 'string[]',
})

export type SearchTransactionLog = typeof SearchTransactionLogSchema.infer

export const QosResponseSchema = type({ 'data?': SearchTransactionQosSchema, 'meta?': MetaSchema })

export type QosResponse = typeof QosResponseSchema.infer

export const LogListResponseSchema = type({
  'data?': type({ 'items?': type(SearchTransactionLogSchema).array() }),
  'meta?': MetaSchema,
})

export type LogListResponse = typeof LogListResponseSchema.infer

export const ExportRequestSchema = type({ type: "'pcap' | 'text'", query: type({}) })

export type ExportRequest = typeof ExportRequestSchema.infer

export const ExportResponseSchema = type({
  'data?': type({ 'export_id?': 'string', 'status?': 'string' }),
  'meta?': MetaSchema,
})

export type ExportResponse = typeof ExportResponseSchema.infer

export const ExportStatusResponseSchema = type({
  'data?': type({ 'export_id?': 'string', 'status?': 'string', 'download_url?': 'string' }),
  'meta?': MetaSchema,
})

export type ExportStatusResponse = typeof ExportStatusResponseSchema.infer

export const ImportResponseSchema = type({
  'data?': type({ 'inserted?': 'number.integer', 'rejected?': 'number.integer' }),
  'meta?': MetaSchema,
})

export type ImportResponse = typeof ImportResponseSchema.infer

export const DashboardUpsertSchema = DashboardElementSchema

export type DashboardUpsert = typeof DashboardUpsertSchema.infer

export const DashboardResponseSchema = type({
  'data?': DashboardElementSchema,
  'meta?': MetaSchema,
})

export type DashboardResponse = typeof DashboardResponseSchema.infer

export const DashboardListResponseSchema = type({
  'data?': type({ 'items?': type(DashboardElementSchema).array() }),
  'meta?': MetaSchema,
})

export type DashboardListResponse = typeof DashboardListResponseSchema.infer

export const MappingSchemaSchema = type({
  'guid?': 'string',
  'profile?': 'string',
  'hepid?': 'number.integer',
  'hep_alias?': 'string',
  'partid?': 'number.integer',
  'version?': 'number.integer',
  'retention?': 'number.integer',
  'partition_step?': 'number.integer',
  'create_index?': type({}),
  'create_table?': 'string',
  'correlation_mapping?': type({}),
  'fields_mapping?': type({}),
  'fields_settings?': type({}),
  'schema_mapping?': type({}),
  'schema_settings?': type({}),
})

export type MappingSchema = typeof MappingSchemaSchema.infer

export const MappingUpsertSchema = MappingSchemaSchema

export type MappingUpsert = typeof MappingUpsertSchema.infer

export const MappingResponseSchema = type({ 'data?': MappingSchemaSchema, 'meta?': MetaSchema })

export type MappingResponse = typeof MappingResponseSchema.infer

export const MappingListResponseSchema = type({
  'data?': type({ 'items?': type(MappingSchemaSchema).array() }),
  'meta?': MetaSchema,
})

export type MappingListResponse = typeof MappingListResponseSchema.infer

export const SmartSearchFieldSchema = type({
  'category?': 'string',
  'name?': 'string',
  'value?': 'string',
})

export type SmartSearchField = typeof SmartSearchFieldSchema.infer

export const MappingFieldsResponseSchema = type({
  'data?': type({ 'items?': type(SmartSearchFieldSchema).array() }),
  'meta?': MetaSchema,
})

export type MappingFieldsResponse = typeof MappingFieldsResponseSchema.infer

export const HepsubSchemaSchema = type({
  'guid?': 'string',
  'profile?': 'string',
  'hepid?': 'number.integer',
  'hep_alias?': 'string',
  'version?': 'number.integer',
  'mapping?': type({}),
})

export type HepsubSchema = typeof HepsubSchemaSchema.infer

export const HepsubUpsertSchema = HepsubSchemaSchema

export type HepsubUpsert = typeof HepsubUpsertSchema.infer

export const HepsubResponseSchema = type({ 'data?': HepsubSchemaSchema, 'meta?': MetaSchema })

export type HepsubResponse = typeof HepsubResponseSchema.infer

export const HepsubListResponseSchema = type({
  'data?': type({ 'items?': type(HepsubSchemaSchema).array() }),
  'meta?': MetaSchema,
})

export type HepsubListResponse = typeof HepsubListResponseSchema.infer

export const AliasStructSchema = type({
  'id?': 'number.integer',
  'guid?': 'string',
  'alias?': 'string',
  'ip?': 'string',
  'port?': 'number.integer',
  'mask?': 'number.integer',
  'capture_id?': 'string',
  'status?': 'boolean',
  'custom_image?': type('string').describe(
    'Optional image URL shown with this alias in the UI / enriched rows',
  ),
  'tag1?': type('string').describe('Free-form tag (e.g. device type)'),
  'tag2?': type('string').describe('Free-form tag (e.g. OS)'),
  'tag3?': 'string',
  'tag4?': 'string',
})

export type AliasStruct = typeof AliasStructSchema.infer

export const AliasUpsertSchema = AliasStructSchema

export type AliasUpsert = typeof AliasUpsertSchema.infer

export const AliasListResponseSchema = type({
  'data?': type({ 'items?': type(AliasStructSchema).array() }),
  'meta?': MetaSchema,
})

export type AliasListResponse = typeof AliasListResponseSchema.infer

export const AuthTokenItemSchema = type({
  'guid?': 'string',
  'creator_guid?': 'string',
  'name?': 'string',
  'user_object?': type({
    'username?': 'string',
    'firstname?': 'string',
    'lastname?': 'string',
    'email?': 'string',
    'user_group?': 'string',
    'id?': 'number.integer',
    'partid?': 'number.integer',
  }),
  'ip_address?': 'string',
  'create_date?': 'string',
  'lastusage_date?': 'string',
  'expire_date?': 'string',
  'usage_calls?': 'number.integer',
  'limit_calls?': 'number.integer',
  'active?': 'boolean',
})

export type AuthTokenItem = typeof AuthTokenItemSchema.infer

export const AuthTokenCreateSchema = type({
  'name?': 'string',
  'expire_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'limit_calls?': 'number.integer',
  'active?': 'boolean',
})

export type AuthTokenCreate = typeof AuthTokenCreateSchema.infer

export const AuthTokenUpdateSchema = AuthTokenCreateSchema

export type AuthTokenUpdate = typeof AuthTokenUpdateSchema.infer

export const AuthTokenCreateResponseSchema = type({
  'data?': type({ 'token?': 'string' }),
  'meta?': MetaSchema,
})

export type AuthTokenCreateResponse = typeof AuthTokenCreateResponseSchema.infer

export const AuthTokenResponseSchema = type({ 'data?': AuthTokenItemSchema, 'meta?': MetaSchema })

export type AuthTokenResponse = typeof AuthTokenResponseSchema.infer

export const AuthTokenListResponseSchema = type({
  'data?': type({ 'items?': type(AuthTokenItemSchema).array() }),
  'meta?': MetaSchema,
})

export type AuthTokenListResponse = typeof AuthTokenListResponseSchema.infer

export const AgentSubSchema = type({
  'uuid?': 'string',
  'gid?': 'number.integer',
  'host?': 'string',
  'port?': 'number.integer',
  'protocol?': 'string',
  'path?': 'string',
  'node?': 'string',
  'type?': 'string',
  'ttl?': 'number.integer',
  'create_date?': 'string',
  'expire_date?': 'string',
  'active?': 'number.integer',
})

export type AgentSub = typeof AgentSubSchema.infer

export const AgentSubUpsertSchema = AgentSubSchema

export type AgentSubUpsert = typeof AgentSubUpsertSchema.infer

export const AgentSubResponseSchema = type({ 'data?': AgentSubSchema, 'meta?': MetaSchema })

export type AgentSubResponse = typeof AgentSubResponseSchema.infer

export const AgentSubListResponseSchema = type({
  'data?': type({ 'items?': type(AgentSubSchema).array() }),
  'meta?': MetaSchema,
})

export type AgentSubListResponse = typeof AgentSubListResponseSchema.infer

export const AgentTypeListResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type AgentTypeListResponse = typeof AgentTypeListResponseSchema.infer

export const AgentSearchRequestSchema = type({ 'guid?': 'string', 'type?': 'string' })

export type AgentSearchRequest = typeof AgentSearchRequestSchema.infer

export const NodeSchema = type({
  'arhive?': 'boolean',
  'db_archive?': 'string',
  'db_name?': 'string',
  'host?': 'string',
  'name?': 'string',
  'node?': 'string',
  'online?': 'boolean',
  'primary?': 'boolean',
  'table_prefix?': 'string',
  'value?': 'string',
})

export type Node = typeof NodeSchema.infer

export const NodeListResponseSchema = type({
  'data?': type({ 'items?': type(NodeSchema).array() }),
  'meta?': MetaSchema,
})

export type NodeListResponse = typeof NodeListResponseSchema.infer

export const ModulesStatusResponseSchema = type({
  'data?': type({
    'loki?': type({ 'enable?': 'boolean', 'template?': 'string', 'external_url?': 'string' }),
  }),
  'meta?': MetaSchema,
})

export type ModulesStatusResponse = typeof ModulesStatusResponseSchema.infer

export const StatisticQuerySchema = type({
  'param?': type({
    'limit?': 'number.integer',
    'precision?': 'number.integer',
    'query?': type(
      type({
        'main?': 'string',
        'database?': 'string',
        'retention?': 'string',
        'rawquery?': 'string',
        'type?': 'string[]',
        'tag?': 'string[]',
      }),
    ).array(),
    'bfrom?': 'number.integer',
    'total?': 'boolean',
  }),
  'timestamp?': type({
    'from?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix epoch milliseconds (UTC).'),
    'to?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix epoch milliseconds (UTC).'),
  }),
})

export type StatisticQuery = typeof StatisticQuerySchema.infer

export const StatisticResponseSchema = type({
  'data?': type({}),
  'total?': 'number.integer',
  'meta?': MetaSchema,
})

export type StatisticResponse = typeof StatisticResponseSchema.infer

export const StatisticDbResponseSchema = type({
  'data?': type({}),
  'status?': 'string',
  'total?': 'number.integer',
  'meta?': MetaSchema,
})

export type StatisticDbResponse = typeof StatisticDbResponseSchema.infer

export const StatisticMeasurementsResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type StatisticMeasurementsResponse = typeof StatisticMeasurementsResponseSchema.infer

export const StatisticMetricsResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type StatisticMetricsResponse = typeof StatisticMetricsResponseSchema.infer

export const StatisticTagsResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type StatisticTagsResponse = typeof StatisticTagsResponseSchema.infer

export const LokiLabelsResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type LokiLabelsResponse = typeof LokiLabelsResponseSchema.infer

export const LokiValuesResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type LokiValuesResponse = typeof LokiValuesResponseSchema.infer

export const LokiQuerySchema = type({
  'param?': type({
    'limit?': 'number.integer',
    'search?': 'string',
    'server?': 'string',
    'timezone?': type({}),
  }),
  'timestamp?': type({
    'from?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix epoch milliseconds (UTC).'),
    'to?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix epoch milliseconds (UTC).'),
  }),
})

export type LokiQuery = typeof LokiQuerySchema.infer

export const LokiQueryResponseSchema = type({
  'data?': type(
    type({
      'custom_1?': 'string',
      'custom_2?': 'string',
      'id?': 'number.integer',
      'micro_ts?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
    }),
  ).array(),
  'total?': 'number.integer',
  'meta?': MetaSchema,
})

export type LokiQueryResponse = typeof LokiQueryResponseSchema.infer

export const GrafanaStatusResponseSchema = type({ 'data?': type({}), 'meta?': MetaSchema })

export type GrafanaStatusResponse = typeof GrafanaStatusResponseSchema.infer

export const GrafanaFoldersResponseSchema = type({
  'data?': type({ 'items?': type(type({})).array() }),
  'meta?': MetaSchema,
})

export type GrafanaFoldersResponse = typeof GrafanaFoldersResponseSchema.infer

export const GrafanaDashboardResponseSchema = type({ 'data?': type({}), 'meta?': MetaSchema })

export type GrafanaDashboardResponse = typeof GrafanaDashboardResponseSchema.infer

export const GlobalSettingUpsertSchema = type({
  'guid?': 'string',
  'partid?': 'number.integer',
  category: 'string',
  'param?': 'string',
  'data?': type({}),
})

export type GlobalSettingUpsert = typeof GlobalSettingUpsertSchema.infer

export const GlobalSettingSchema = type({
  'id?': 'number.integer',
  'guid?': 'string',
  'partid?': 'number.integer',
  'category?': 'string',
  'param?': 'string',
  'data?': type({}),
})

export type GlobalSetting = typeof GlobalSettingSchema.infer

export const GlobalSettingListResponseSchema = type({
  'data?': type({ 'items?': type(GlobalSettingSchema).array() }),
  'meta?': MetaSchema,
})

export type GlobalSettingListResponse = typeof GlobalSettingListResponseSchema.infer

export const GlobalSettingResponseSchema = type({
  'data?': GlobalSettingSchema,
  'meta?': MetaSchema,
})

export type GlobalSettingResponse = typeof GlobalSettingResponseSchema.infer

export const HepScriptUpsertSchema = type({
  'guid?': 'string',
  'profile?': 'string',
  'hep_alias?': 'string',
  'type?': 'string',
  'hepid?': 'number.integer',
  'status?': 'boolean',
  'script?': 'string',
})

export type HepScriptUpsert = typeof HepScriptUpsertSchema.infer

export const HepScriptSchema = type({
  'id?': 'number.integer',
  'guid?': 'string',
  'profile?': 'string',
  'hep_alias?': 'string',
  'type?': 'string',
  'hepid?': 'number.integer',
  'status?': 'boolean',
  'script?': 'string',
})

export type HepScript = typeof HepScriptSchema.infer

export const HepScriptListResponseSchema = type({
  'data?': type({ 'items?': type(HepScriptSchema).array() }),
  'meta?': MetaSchema,
})

export type HepScriptListResponse = typeof HepScriptListResponseSchema.infer

export const HepScriptResponseSchema = type({ 'data?': HepScriptSchema, 'meta?': MetaSchema })

export type HepScriptResponse = typeof HepScriptResponseSchema.infer

export const UserIdParamsSchema = type('string.uuid')
export const SessionIdParamsSchema = type('string')
export const ProviderParamsSchema = type('string')
export const MessageIdParamsSchema = type('string')
export const ExportIdParamsSchema = type('string')
export const DashboardIdParamsSchema = type('string')
export const MappingIdParamsSchema = type('string')
export const HepsubIdParamsSchema = type('string')
export const AliasIdParamsSchema = type('string')
export const AuthTokenIdParamsSchema = type('string')
export const AgentSubIdParamsSchema = type('string')
export const CategoryParamsSchema = type('string')
export const FromParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const ToParamsSchema = type('string')
  .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
  .narrow(
    (data, ctx) =>
      (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
  )
export const PageLimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
export const PageCursorParamsSchema = type('string')
export const SortParamsSchema = type('string')
export const SearchParamsSchema = type('string')
export const FilterTransactionIdParamsSchema = type('string')
export const FilterSrcIpParamsSchema = type('string')
export const FilterDstIpParamsSchema = type('string')
export const FilterProtocolParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FilterMethodParamsSchema = type('string')
export const FilterUsernameParamsSchema = type('string')
export const FilterEmailParamsSchema = type('string')
export const FilterUserGroupParamsSchema = type('string')
export const FilterEnabledParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const FilterAliasParamsSchema = type('string')
export const FilterIpParamsSchema = type('string')
export const FilterCaptureIdParamsSchema = type('string')
export const FilterMappingProfileParamsSchema = type('string')
export const FilterHepIdParamsSchema = type('string').pipe((data, ctx) => {
  const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
  return Number.isSafeInteger(value) ? value : ctx.error('an integer')
})
export const FilterHepAliasParamsSchema = type('string')
export const FilterTokenNameParamsSchema = type('string')
export const FilterTokenActiveParamsSchema = type(
  /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
export const FilterAgentTypeParamsSchema = type('string')
export const FilterAgentNodeParamsSchema = type('string')
export const LimitParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 1000')
export const CursorParamsSchema = type('string')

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
  json: { '~standard': LoginRequestSchema['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const deleteAuthSessionsSessionIdHandler = defineHandler({
  param: { '~standard': type({ sessionId: 'string' })['~standard'] },
})

export const getAuthProvidersHandler = defineHandler({
  response: { '~standard': AuthProvidersResponseSchema['~standard'] },
})

export const getAuthOauth2ProviderRedirectHandler = defineHandler({
  param: { '~standard': type({ provider: 'string' })['~standard'] },
})

export const getAuthOauth2ProviderCallbackHandler = defineHandler({
  param: { '~standard': type({ provider: 'string' })['~standard'] },
})

export const postAuthOauth2TokenHandler = defineHandler({
  json: { '~standard': OAuth2TokenExchangeSchema['~standard'] },
  response: { '~standard': LoginResponseSchema['~standard'] },
})

export const getUsersHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
      'search?': 'string',
      'filter[username]?': 'string',
      'filter[email]?': 'string',
      'filter[user_group]?': 'string',
      'filter[enabled]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': UserListResponseSchema['~standard'] },
})

export const postUsersHandler = defineHandler({
  json: { '~standard': UserCreateSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const getUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  response: { '~standard': UserResponseSchema['~standard'] },
})

export const deleteUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
})

export const patchUsersUserIdHandler = defineHandler({
  param: { '~standard': type({ userId: 'string.uuid' })['~standard'] },
  json: { '~standard': UserPatchSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const getMeHandler = defineHandler({
  response: { '~standard': UserProfileResponseSchema['~standard'] },
})

export const getMeSettingsHandler = defineHandler({
  response: { '~standard': UserSettingListResponseSchema['~standard'] },
})

export const putMeSettingsCategoryHandler = defineHandler({
  param: { '~standard': type({ category: 'string' })['~standard'] },
  json: { '~standard': UserSettingUpsertSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const deleteMeSettingsCategoryHandler = defineHandler({
  param: { '~standard': type({ category: 'string' })['~standard'] },
})

export const postMeDashboardsResetHandler = defineHandler({
  response: { '~standard': MessageResponseSchema['~standard'] },
})

export const getTransactionsHandler = defineHandler({
  query: {
    '~standard': type({
      'from?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'to?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        ),
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
      'filter[transaction_id]?': 'string',
      'filter[src_ip]?': 'string',
      'filter[dst_ip]?': 'string',
      'filter[protocol]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[method]?': 'string',
    })['~standard'],
  },
  response: { '~standard': CallListResponseSchema['~standard'] },
})

export const postTransactionsSearchHandler = defineHandler({
  json: { '~standard': SearchObjectSchema['~standard'] },
  response: { '~standard': CallListResponseSchema['~standard'] },
})

export const postTransactionsMessagesHandler = defineHandler({
  json: { '~standard': TransactionSessionRequestSchema['~standard'] },
  response: { '~standard': MessageListResponseSchema['~standard'] },
})

export const postTransactionsQosHandler = defineHandler({
  json: { '~standard': TransactionSessionRequestSchema['~standard'] },
  response: { '~standard': QosResponseSchema['~standard'] },
})

export const getMessagesMessageIdHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  response: { '~standard': MessageResponseSchema['~standard'] },
})

export const getMessagesMessageIdDecodedHandler = defineHandler({
  param: { '~standard': type({ messageId: 'string' })['~standard'] },
  response: { '~standard': MessageDecodedResponseSchema['~standard'] },
})

export const postExportsHandler = defineHandler({
  json: { '~standard': ExportRequestSchema['~standard'] },
  response: { '~standard': ExportResponseSchema['~standard'] },
})

export const getExportsExportIdHandler = defineHandler({
  param: { '~standard': type({ exportId: 'string' })['~standard'] },
  response: { '~standard': ExportStatusResponseSchema['~standard'] },
})

export const getExportsExportIdDownloadHandler = defineHandler({
  param: { '~standard': type({ exportId: 'string' })['~standard'] },
})

export const postImportsPcapHandler = defineHandler({
  form: {
    '~standard': type({
      file: 'File',
      'override_to_current_time?': type("'true' | 'false' | '1' | '0' | 'on' | 'off'").describe(
        'When "true" / "1" / "on", packet timestamps are remapped so the first SIP frame is "now" and later frames keep the same deltas as in the capture.\n',
      ),
      'force_sip_table?': type('string').describe(
        'Optional. When set, every decoded SIP message is written to this logical DuckLake table instead of auto-routing by method. Values: call, registration, default; aliases: reg, register, hep_proto_1_call, 1_call, etc. Same as multipart field force_table.\n',
      ),
      'force_table?': type('string').describe('Alias of force_sip_table (same semantics).'),
    })['~standard'],
  },
  response: { '~standard': ImportResponseSchema['~standard'] },
})

export const getDashboardsHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': DashboardListResponseSchema['~standard'] },
})

export const postDashboardsHandler = defineHandler({
  json: { '~standard': DashboardElementSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const getDashboardsDashboardIdHandler = defineHandler({
  param: { '~standard': type({ dashboardId: 'string' })['~standard'] },
  response: { '~standard': DashboardResponseSchema['~standard'] },
})

export const putDashboardsDashboardIdHandler = defineHandler({
  param: { '~standard': type({ dashboardId: 'string' })['~standard'] },
  json: { '~standard': DashboardElementSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const deleteDashboardsDashboardIdHandler = defineHandler({
  param: { '~standard': type({ dashboardId: 'string' })['~standard'] },
})

export const getMappingsHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
      'filter[profile]?': 'string',
      'filter[hepid]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[hep_alias]?': 'string',
    })['~standard'],
  },
  response: { '~standard': MappingListResponseSchema['~standard'] },
})

export const postMappingsHandler = defineHandler({
  json: { '~standard': MappingSchemaSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const getMappingsMappingIdHandler = defineHandler({
  param: { '~standard': type({ mappingId: 'string' })['~standard'] },
  response: { '~standard': MappingResponseSchema['~standard'] },
})

export const putMappingsMappingIdHandler = defineHandler({
  param: { '~standard': type({ mappingId: 'string' })['~standard'] },
  json: { '~standard': MappingSchemaSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const deleteMappingsMappingIdHandler = defineHandler({
  param: { '~standard': type({ mappingId: 'string' })['~standard'] },
})

export const getMappingsFieldsHandler = defineHandler({
  query: {
    '~standard': type({
      hepid: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      profile: 'string',
    })['~standard'],
  },
  response: { '~standard': MappingFieldsResponseSchema['~standard'] },
})

export const getHepsubsHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
      'filter[profile]?': 'string',
      'filter[hepid]?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'filter[hep_alias]?': 'string',
    })['~standard'],
  },
  response: { '~standard': HepsubListResponseSchema['~standard'] },
})

export const postHepsubsHandler = defineHandler({
  json: { '~standard': HepsubSchemaSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const getHepsubsHepsubIdHandler = defineHandler({
  param: { '~standard': type({ hepsubId: 'string' })['~standard'] },
  response: { '~standard': HepsubResponseSchema['~standard'] },
})

export const putHepsubsHepsubIdHandler = defineHandler({
  param: { '~standard': type({ hepsubId: 'string' })['~standard'] },
  json: { '~standard': HepsubSchemaSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const deleteHepsubsHepsubIdHandler = defineHandler({
  param: { '~standard': type({ hepsubId: 'string' })['~standard'] },
})

export const getAliasesHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
      'filter[alias]?': 'string',
      'filter[ip]?': 'string',
      'filter[capture_id]?': 'string',
    })['~standard'],
  },
  response: { '~standard': AliasListResponseSchema['~standard'] },
})

export const postAliasesHandler = defineHandler({
  json: { '~standard': AliasStructSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const putAliasesAliasIdHandler = defineHandler({
  param: { '~standard': type({ aliasId: 'string' })['~standard'] },
  json: { '~standard': AliasStructSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const deleteAliasesAliasIdHandler = defineHandler({
  param: { '~standard': type({ aliasId: 'string' })['~standard'] },
})

export const getIpaliasesHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'filter[alias]?': 'string',
      'filter[ip]?': 'string',
      'filter[capture_id]?': 'string',
    })['~standard'],
  },
  response: { '~standard': AliasListResponseSchema['~standard'] },
})

export const postIpaliasesHandler = defineHandler({
  json: { '~standard': AliasStructSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const putIpaliasesAliasIdHandler = defineHandler({
  param: { '~standard': type({ aliasId: 'string' })['~standard'] },
  json: { '~standard': AliasStructSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const deleteIpaliasesAliasIdHandler = defineHandler({
  param: { '~standard': type({ aliasId: 'string' })['~standard'] },
})

export const getAdvancedHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'filter[category]?': 'string',
      'filter[param]?': 'string',
    })['~standard'],
  },
  response: { '~standard': GlobalSettingListResponseSchema['~standard'] },
})

export const postAdvancedHandler = defineHandler({
  json: { '~standard': GlobalSettingUpsertSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const getAdvancedGuidHandler = defineHandler({
  param: { '~standard': type({ guid: 'string' })['~standard'] },
  response: { '~standard': GlobalSettingResponseSchema['~standard'] },
})

export const putAdvancedGuidHandler = defineHandler({
  param: { '~standard': type({ guid: 'string' })['~standard'] },
  json: { '~standard': GlobalSettingUpsertSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const deleteAdvancedGuidHandler = defineHandler({
  param: { '~standard': type({ guid: 'string' })['~standard'] },
})

export const getScriptsHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'filter[profile]?': 'string',
      'filter[type]?': 'string',
    })['~standard'],
  },
  response: { '~standard': HepScriptListResponseSchema['~standard'] },
})

export const postScriptsHandler = defineHandler({
  json: { '~standard': HepScriptUpsertSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const getScriptsScriptIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
  response: { '~standard': HepScriptResponseSchema['~standard'] },
})

export const putScriptsScriptIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
  json: { '~standard': HepScriptUpsertSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const deleteScriptsScriptIdHandler = defineHandler({
  param: { '~standard': type({ scriptId: 'string' })['~standard'] },
})

export const getOpenapiJsonHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const getAuthTokensHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
      'filter[name]?': 'string',
      'filter[active]?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': AuthTokenListResponseSchema['~standard'] },
})

export const postAuthTokensHandler = defineHandler({
  json: { '~standard': AuthTokenCreateSchema['~standard'] },
  response: { '~standard': AuthTokenCreateResponseSchema['~standard'] },
})

export const getAuthTokensTokenIdHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string' })['~standard'] },
  response: { '~standard': AuthTokenResponseSchema['~standard'] },
})

export const putAuthTokensTokenIdHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string' })['~standard'] },
  json: { '~standard': AuthTokenUpdateSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const deleteAuthTokensTokenIdHandler = defineHandler({
  param: { '~standard': type({ tokenId: 'string' })['~standard'] },
})

export const getAgentsSubscriptionsHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
      'filter[type]?': 'string',
      'filter[node]?': 'string',
    })['~standard'],
  },
  response: { '~standard': AgentSubListResponseSchema['~standard'] },
})

export const postAgentsSubscriptionsHandler = defineHandler({
  json: { '~standard': AgentSubSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const getAgentsSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  response: { '~standard': AgentSubResponseSchema['~standard'] },
})

export const putAgentsSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
  json: { '~standard': AgentSubSchema['~standard'] },
  response: { '~standard': IdResponseSchema['~standard'] },
})

export const deleteAgentsSubscriptionsSubscriptionIdHandler = defineHandler({
  param: { '~standard': type({ subscriptionId: 'string' })['~standard'] },
})

export const getAgentsTypesHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
      'search?': 'string',
    })['~standard'],
  },
  response: { '~standard': AgentTypeListResponseSchema['~standard'] },
})

export const getAgentsTypesTypeHandler = defineHandler({
  param: { '~standard': type({ type: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': AgentSubListResponseSchema['~standard'] },
})

export const postAgentsSearchHandler = defineHandler({
  json: { '~standard': AgentSearchRequestSchema['~standard'] },
  response: { '~standard': AgentSubListResponseSchema['~standard'] },
})

export const getDbNodesHandler = defineHandler({
  response: { '~standard': NodeListResponseSchema['~standard'] },
})

export const getModulesHandler = defineHandler({
  response: { '~standard': ModulesStatusResponseSchema['~standard'] },
})

export const postStatisticsQueryHandler = defineHandler({
  json: { '~standard': StatisticQuerySchema['~standard'] },
  response: { '~standard': StatisticResponseSchema['~standard'] },
})

export const getStatisticsDatabasesHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': StatisticDbResponseSchema['~standard'] },
})

export const getStatisticsMeasurementsHandler = defineHandler({
  query: {
    '~standard': type({
      db: 'string',
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': StatisticMeasurementsResponseSchema['~standard'] },
})

export const getStatisticsMetricsHandler = defineHandler({
  query: {
    '~standard': type({
      db: 'string',
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': StatisticMetricsResponseSchema['~standard'] },
})

export const getStatisticsTagsHandler = defineHandler({
  query: {
    '~standard': type({
      db: 'string',
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': StatisticTagsResponseSchema['~standard'] },
})

export const getLogsLokiLabelsHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': LokiLabelsResponseSchema['~standard'] },
})

export const getLogsLokiValuesHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': LokiValuesResponseSchema['~standard'] },
})

export const postLogsLokiQueryHandler = defineHandler({
  json: { '~standard': LokiQuerySchema['~standard'] },
  response: { '~standard': LokiQueryResponseSchema['~standard'] },
})

export const getIntegrationsGrafanaStatusHandler = defineHandler({
  response: { '~standard': GrafanaStatusResponseSchema['~standard'] },
})

export const getIntegrationsGrafanaFoldersHandler = defineHandler({
  query: {
    '~standard': type({
      'page[limit]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'page[cursor]?': 'string',
      'sort?': 'string',
    })['~standard'],
  },
  response: { '~standard': GrafanaFoldersResponseSchema['~standard'] },
})

export const getIntegrationsGrafanaDashboardsUidHandler = defineHandler({
  param: { '~standard': type({ uid: 'string' })['~standard'] },
  response: { '~standard': GrafanaDashboardResponseSchema['~standard'] },
})

export const getStreamHepHandler = defineHandler({})
