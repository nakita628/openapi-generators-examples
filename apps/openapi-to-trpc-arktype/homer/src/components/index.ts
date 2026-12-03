import { type } from 'arktype'

export const FieldErrorSchema = type({ 'field?': 'string', 'message?': 'string' })

export type FieldErrorSchema = typeof FieldErrorSchema.infer

export const ErrorSchema = type({
  type: 'string',
  title: 'string',
  status: 'number.integer',
  'detail?': 'string',
  'errors?': type(FieldErrorSchema).array(),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const ErrorResponseSchema = type({ error: ErrorSchema })

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const PaginationSchema = type({
  'limit?': 'number.integer',
  'next_cursor?': 'string',
  'prev_cursor?': 'string',
  'total?': 'number.integer',
  'has_more?': 'boolean',
})

export type PaginationSchema = typeof PaginationSchema.infer

export const MetaSchema = type({
  'request_id?': 'string',
  'trace_id?': 'string',
  'pagination?': PaginationSchema,
  'message?': 'string',
})

export type MetaSchema = typeof MetaSchema.infer

export const IdResponseSchema = type({ 'data?': 'string', 'meta?': MetaSchema })

export type IdResponseSchema = typeof IdResponseSchema.infer

export const LoginRequestSchema = type({
  username: 'string',
  password: type('string').describe(
    'User password (not the default bootstrap password unless configured explicitly)',
  ),
})

export type LoginRequestSchema = typeof LoginRequestSchema.infer

export const LoginResponseSchema = type({
  'data?': type({
    'token?': type('string').describe('JWT token'),
    'scope?': 'string',
    'user?': type({ 'admin?': 'boolean' }),
  }),
  'meta?': MetaSchema,
})

export type LoginResponseSchema = typeof LoginResponseSchema.infer

export const OAuth2TokenExchangeSchema = type({ token: 'string' })

export type OAuth2TokenExchangeSchema = typeof OAuth2TokenExchangeSchema.infer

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

export type AuthProvidersResponseSchema = typeof AuthProvidersResponseSchema.infer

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

export type UserCreateSchema = typeof UserCreateSchema.infer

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

export type UserPatchSchema = typeof UserPatchSchema.infer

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

export type UserSchema = typeof UserSchema.infer

export const UserResponseSchema = type({ 'data?': UserSchema, 'meta?': MetaSchema })

export type UserResponseSchema = typeof UserResponseSchema.infer

export const UserListResponseSchema = type({
  'data?': type({ 'items?': type(UserSchema).array() }),
  'meta?': MetaSchema,
})

export type UserListResponseSchema = typeof UserListResponseSchema.infer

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

export type UserProfileSchema = typeof UserProfileSchema.infer

export const UserProfileResponseSchema = type({ 'data?': UserProfileSchema, 'meta?': MetaSchema })

export type UserProfileResponseSchema = typeof UserProfileResponseSchema.infer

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

export type DashboardElementSchema = typeof DashboardElementSchema.infer

export const UserSettingSchema = type({
  'category?': 'string',
  'data?': DashboardElementSchema,
  'guid?': 'string',
  'id?': 'number.integer',
  'param?': 'string',
  'partid?': 'number.integer',
  'user_name?': 'string',
})

export type UserSettingSchema = typeof UserSettingSchema.infer

export const UserSettingUpsertSchema = type({
  'category?': 'string',
  param: 'string',
  data: type({}),
})

export type UserSettingUpsertSchema = typeof UserSettingUpsertSchema.infer

export const UserSettingListResponseSchema = type({
  'data?': type({ 'items?': type(UserSettingSchema).array() }),
  'meta?': MetaSchema,
})

export type UserSettingListResponseSchema = typeof UserSettingListResponseSchema.infer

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

export type SearchObjectSchema = typeof SearchObjectSchema.infer

export const CallSearchRequestSchema = SearchObjectSchema

export type CallSearchRequestSchema = typeof CallSearchRequestSchema.infer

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

export type TransactionSessionRequestSchema = typeof TransactionSessionRequestSchema.infer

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

export type ProtocolHeaderSchema = typeof ProtocolHeaderSchema.infer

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

export type DataHeaderSchema = typeof DataHeaderSchema.infer

export const MessageSchema = type({
  'id?': 'number.integer',
  'sid?': 'string',
  'protocol_header?': ProtocolHeaderSchema,
  'data_header?': DataHeaderSchema,
  'raw?': 'string',
})

export type MessageSchema = typeof MessageSchema.infer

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

export type CallElementSchema = typeof CallElementSchema.infer

export const CallListResponseSchema = type({
  'data?': type({ 'items?': type(CallElementSchema).array(), 'keys?': 'string[]' }),
  'meta?': MetaSchema,
})

export type CallListResponseSchema = typeof CallListResponseSchema.infer

export const MessageResponseSchema = type({ 'data?': MessageSchema, 'meta?': MetaSchema })

export type MessageResponseSchema = typeof MessageResponseSchema.infer

export const MessageListResponseSchema = type({
  'data?': type({ 'items?': type(MessageSchema).array() }),
  'meta?': MetaSchema,
})

export type MessageListResponseSchema = typeof MessageListResponseSchema.infer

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

export type MessageDecodedSchema = typeof MessageDecodedSchema.infer

export const MessageDecodedResponseSchema = type({
  'data?': MessageDecodedSchema,
  'meta?': MetaSchema,
})

export type MessageDecodedResponseSchema = typeof MessageDecodedResponseSchema.infer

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

export type SearchTransactionRtpSchema = typeof SearchTransactionRtpSchema.infer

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

export type SearchTransactionRtcpSchema = typeof SearchTransactionRtcpSchema.infer

export const SearchTransactionRtpListSchema = type({
  'data?': type(SearchTransactionRtpSchema).array(),
})

export type SearchTransactionRtpListSchema = typeof SearchTransactionRtpListSchema.infer

export const SearchTransactionRtcpListSchema = type({
  'data?': type(SearchTransactionRtcpSchema).array(),
})

export type SearchTransactionRtcpListSchema = typeof SearchTransactionRtcpListSchema.infer

export const SearchTransactionQosSchema = type({
  'rtcp?': SearchTransactionRtcpListSchema,
  'rtp?': SearchTransactionRtpListSchema,
  'vqrtcp?': type({ 'data?': 'unknown[]' }),
})

export type SearchTransactionQosSchema = typeof SearchTransactionQosSchema.infer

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

export type SearchTransactionLogSchema = typeof SearchTransactionLogSchema.infer

export const QosResponseSchema = type({ 'data?': SearchTransactionQosSchema, 'meta?': MetaSchema })

export type QosResponseSchema = typeof QosResponseSchema.infer

export const LogListResponseSchema = type({
  'data?': type({ 'items?': type(SearchTransactionLogSchema).array() }),
  'meta?': MetaSchema,
})

export type LogListResponseSchema = typeof LogListResponseSchema.infer

export const ExportRequestSchema = type({ type: "'pcap' | 'text'", query: type({}) })

export type ExportRequestSchema = typeof ExportRequestSchema.infer

export const ExportResponseSchema = type({
  'data?': type({ 'export_id?': 'string', 'status?': 'string' }),
  'meta?': MetaSchema,
})

export type ExportResponseSchema = typeof ExportResponseSchema.infer

export const ExportStatusResponseSchema = type({
  'data?': type({ 'export_id?': 'string', 'status?': 'string', 'download_url?': 'string' }),
  'meta?': MetaSchema,
})

export type ExportStatusResponseSchema = typeof ExportStatusResponseSchema.infer

export const ImportResponseSchema = type({
  'data?': type({ 'inserted?': 'number.integer', 'rejected?': 'number.integer' }),
  'meta?': MetaSchema,
})

export type ImportResponseSchema = typeof ImportResponseSchema.infer

export const DashboardUpsertSchema = DashboardElementSchema

export type DashboardUpsertSchema = typeof DashboardUpsertSchema.infer

export const DashboardResponseSchema = type({
  'data?': DashboardElementSchema,
  'meta?': MetaSchema,
})

export type DashboardResponseSchema = typeof DashboardResponseSchema.infer

export const DashboardListResponseSchema = type({
  'data?': type({ 'items?': type(DashboardElementSchema).array() }),
  'meta?': MetaSchema,
})

export type DashboardListResponseSchema = typeof DashboardListResponseSchema.infer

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

export type MappingSchemaSchema = typeof MappingSchemaSchema.infer

export const MappingUpsertSchema = MappingSchemaSchema

export type MappingUpsertSchema = typeof MappingUpsertSchema.infer

export const MappingResponseSchema = type({ 'data?': MappingSchemaSchema, 'meta?': MetaSchema })

export type MappingResponseSchema = typeof MappingResponseSchema.infer

export const MappingListResponseSchema = type({
  'data?': type({ 'items?': type(MappingSchemaSchema).array() }),
  'meta?': MetaSchema,
})

export type MappingListResponseSchema = typeof MappingListResponseSchema.infer

export const SmartSearchFieldSchema = type({
  'category?': 'string',
  'name?': 'string',
  'value?': 'string',
})

export type SmartSearchFieldSchema = typeof SmartSearchFieldSchema.infer

export const MappingFieldsResponseSchema = type({
  'data?': type({ 'items?': type(SmartSearchFieldSchema).array() }),
  'meta?': MetaSchema,
})

export type MappingFieldsResponseSchema = typeof MappingFieldsResponseSchema.infer

export const HepsubSchemaSchema = type({
  'guid?': 'string',
  'profile?': 'string',
  'hepid?': 'number.integer',
  'hep_alias?': 'string',
  'version?': 'number.integer',
  'mapping?': type({}),
})

export type HepsubSchemaSchema = typeof HepsubSchemaSchema.infer

export const HepsubUpsertSchema = HepsubSchemaSchema

export type HepsubUpsertSchema = typeof HepsubUpsertSchema.infer

export const HepsubResponseSchema = type({ 'data?': HepsubSchemaSchema, 'meta?': MetaSchema })

export type HepsubResponseSchema = typeof HepsubResponseSchema.infer

export const HepsubListResponseSchema = type({
  'data?': type({ 'items?': type(HepsubSchemaSchema).array() }),
  'meta?': MetaSchema,
})

export type HepsubListResponseSchema = typeof HepsubListResponseSchema.infer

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

export type AliasStructSchema = typeof AliasStructSchema.infer

export const AliasUpsertSchema = AliasStructSchema

export type AliasUpsertSchema = typeof AliasUpsertSchema.infer

export const AliasListResponseSchema = type({
  'data?': type({ 'items?': type(AliasStructSchema).array() }),
  'meta?': MetaSchema,
})

export type AliasListResponseSchema = typeof AliasListResponseSchema.infer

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

export type AuthTokenItemSchema = typeof AuthTokenItemSchema.infer

export const AuthTokenCreateSchema = type({
  'name?': 'string',
  'expire_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'limit_calls?': 'number.integer',
  'active?': 'boolean',
})

export type AuthTokenCreateSchema = typeof AuthTokenCreateSchema.infer

export const AuthTokenUpdateSchema = AuthTokenCreateSchema

export type AuthTokenUpdateSchema = typeof AuthTokenUpdateSchema.infer

export const AuthTokenCreateResponseSchema = type({
  'data?': type({ 'token?': 'string' }),
  'meta?': MetaSchema,
})

export type AuthTokenCreateResponseSchema = typeof AuthTokenCreateResponseSchema.infer

export const AuthTokenResponseSchema = type({ 'data?': AuthTokenItemSchema, 'meta?': MetaSchema })

export type AuthTokenResponseSchema = typeof AuthTokenResponseSchema.infer

export const AuthTokenListResponseSchema = type({
  'data?': type({ 'items?': type(AuthTokenItemSchema).array() }),
  'meta?': MetaSchema,
})

export type AuthTokenListResponseSchema = typeof AuthTokenListResponseSchema.infer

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

export type AgentSubSchema = typeof AgentSubSchema.infer

export const AgentSubUpsertSchema = AgentSubSchema

export type AgentSubUpsertSchema = typeof AgentSubUpsertSchema.infer

export const AgentSubResponseSchema = type({ 'data?': AgentSubSchema, 'meta?': MetaSchema })

export type AgentSubResponseSchema = typeof AgentSubResponseSchema.infer

export const AgentSubListResponseSchema = type({
  'data?': type({ 'items?': type(AgentSubSchema).array() }),
  'meta?': MetaSchema,
})

export type AgentSubListResponseSchema = typeof AgentSubListResponseSchema.infer

export const AgentTypeListResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type AgentTypeListResponseSchema = typeof AgentTypeListResponseSchema.infer

export const AgentSearchRequestSchema = type({ 'guid?': 'string', 'type?': 'string' })

export type AgentSearchRequestSchema = typeof AgentSearchRequestSchema.infer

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

export type NodeSchema = typeof NodeSchema.infer

export const NodeListResponseSchema = type({
  'data?': type({ 'items?': type(NodeSchema).array() }),
  'meta?': MetaSchema,
})

export type NodeListResponseSchema = typeof NodeListResponseSchema.infer

export const ModulesStatusResponseSchema = type({
  'data?': type({
    'loki?': type({ 'enable?': 'boolean', 'template?': 'string', 'external_url?': 'string' }),
  }),
  'meta?': MetaSchema,
})

export type ModulesStatusResponseSchema = typeof ModulesStatusResponseSchema.infer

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

export type StatisticQuerySchema = typeof StatisticQuerySchema.infer

export const StatisticResponseSchema = type({
  'data?': type({}),
  'total?': 'number.integer',
  'meta?': MetaSchema,
})

export type StatisticResponseSchema = typeof StatisticResponseSchema.infer

export const StatisticDbResponseSchema = type({
  'data?': type({}),
  'status?': 'string',
  'total?': 'number.integer',
  'meta?': MetaSchema,
})

export type StatisticDbResponseSchema = typeof StatisticDbResponseSchema.infer

export const StatisticMeasurementsResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type StatisticMeasurementsResponseSchema = typeof StatisticMeasurementsResponseSchema.infer

export const StatisticMetricsResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type StatisticMetricsResponseSchema = typeof StatisticMetricsResponseSchema.infer

export const StatisticTagsResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type StatisticTagsResponseSchema = typeof StatisticTagsResponseSchema.infer

export const LokiLabelsResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type LokiLabelsResponseSchema = typeof LokiLabelsResponseSchema.infer

export const LokiValuesResponseSchema = type({
  'data?': type({ 'items?': 'string[]' }),
  'meta?': MetaSchema,
})

export type LokiValuesResponseSchema = typeof LokiValuesResponseSchema.infer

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

export type LokiQuerySchema = typeof LokiQuerySchema.infer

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

export type LokiQueryResponseSchema = typeof LokiQueryResponseSchema.infer

export const GrafanaStatusResponseSchema = type({ 'data?': type({}), 'meta?': MetaSchema })

export type GrafanaStatusResponseSchema = typeof GrafanaStatusResponseSchema.infer

export const GrafanaFoldersResponseSchema = type({
  'data?': type({ 'items?': type(type({})).array() }),
  'meta?': MetaSchema,
})

export type GrafanaFoldersResponseSchema = typeof GrafanaFoldersResponseSchema.infer

export const GrafanaDashboardResponseSchema = type({ 'data?': type({}), 'meta?': MetaSchema })

export type GrafanaDashboardResponseSchema = typeof GrafanaDashboardResponseSchema.infer

export const GlobalSettingUpsertSchema = type({
  'guid?': 'string',
  'partid?': 'number.integer',
  category: 'string',
  'param?': 'string',
  'data?': type({}),
})

export type GlobalSettingUpsertSchema = typeof GlobalSettingUpsertSchema.infer

export const GlobalSettingSchema = type({
  'id?': 'number.integer',
  'guid?': 'string',
  'partid?': 'number.integer',
  'category?': 'string',
  'param?': 'string',
  'data?': type({}),
})

export type GlobalSettingSchema = typeof GlobalSettingSchema.infer

export const GlobalSettingListResponseSchema = type({
  'data?': type({ 'items?': type(GlobalSettingSchema).array() }),
  'meta?': MetaSchema,
})

export type GlobalSettingListResponseSchema = typeof GlobalSettingListResponseSchema.infer

export const GlobalSettingResponseSchema = type({
  'data?': GlobalSettingSchema,
  'meta?': MetaSchema,
})

export type GlobalSettingResponseSchema = typeof GlobalSettingResponseSchema.infer

export const HepScriptUpsertSchema = type({
  'guid?': 'string',
  'profile?': 'string',
  'hep_alias?': 'string',
  'type?': 'string',
  'hepid?': 'number.integer',
  'status?': 'boolean',
  'script?': 'string',
})

export type HepScriptUpsertSchema = typeof HepScriptUpsertSchema.infer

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

export type HepScriptSchema = typeof HepScriptSchema.infer

export const HepScriptListResponseSchema = type({
  'data?': type({ 'items?': type(HepScriptSchema).array() }),
  'meta?': MetaSchema,
})

export type HepScriptListResponseSchema = typeof HepScriptListResponseSchema.infer

export const HepScriptResponseSchema = type({ 'data?': HepScriptSchema, 'meta?': MetaSchema })

export type HepScriptResponseSchema = typeof HepScriptResponseSchema.infer
