import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const FieldErrorSchema = v.partial(v.object({ field: v.string(), message: v.string() }))

export type FieldError = v.InferOutput<typeof FieldErrorSchema>

export const ErrorSchema = v.object({
  type: v.pipe(v.string(), v.metadata({ examples: ['https://api.homer/errors/invalid_argument'] })),
  title: v.pipe(v.string(), v.metadata({ examples: ['Invalid argument'] })),
  status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
  detail: v.optional(
    v.pipe(v.string(), v.metadata({ examples: ['Field `from` must be <= `to`'] })),
  ),
  errors: v.optional(v.array(FieldErrorSchema)),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorResponseSchema = v.object({ error: ErrorSchema })

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const PaginationSchema = v.partial(
  v.object({
    limit: v.pipe(v.number(), v.integer()),
    next_cursor: v.string(),
    prev_cursor: v.string(),
    total: v.pipe(v.number(), v.integer()),
    has_more: v.boolean(),
  }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const MetaSchema = v.partial(
  v.object({
    request_id: v.string(),
    trace_id: v.string(),
    pagination: PaginationSchema,
    message: v.string(),
  }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const IdResponseSchema = v.partial(v.object({ data: v.string(), meta: MetaSchema }))

export type IdResponse = v.InferOutput<typeof IdResponseSchema>

export const LoginRequestSchema = v.object({
  username: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
  password: v.pipe(
    v.string(),
    v.description(
      'User password (not the default bootstrap password unless configured explicitly)',
    ),
    v.metadata({ examples: ['your-password'] }),
  ),
})

export type LoginRequest = v.InferOutput<typeof LoginRequestSchema>

export const LoginResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        token: v.pipe(v.string(), v.description('JWT token')),
        scope: v.pipe(
          v.string(),
          v.metadata({ examples: ['b9f6q23a-0bde-41ce-cd36-da3dbc17ea12'] }),
        ),
        user: v.partial(v.object({ admin: v.boolean() })),
      }),
    ),
    meta: MetaSchema,
  }),
)

export type LoginResponse = v.InferOutput<typeof LoginResponseSchema>

export const OAuth2TokenExchangeSchema = v.object({
  token: v.pipe(v.string(), v.metadata({ examples: ['token'] })),
})

export type OAuth2TokenExchange = v.InferOutput<typeof OAuth2TokenExchangeSchema>

export const AuthProvidersResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        internal: v.partial(
          v.object({
            enable: v.boolean(),
            name: v.string(),
            position: v.pipe(v.number(), v.integer()),
            type: v.string(),
          }),
        ),
        oauth2: v.pipe(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  enable: v.boolean(),
                  name: v.string(),
                  position: v.pipe(v.number(), v.integer()),
                  provider_image: v.string(),
                  provider_name: v.string(),
                  type: v.string(),
                  url: v.string(),
                  auto_redirect: v.boolean(),
                }),
              ),
            ),
            v.maxLength(1),
          ),
          v.description(
            'At most one OAuth2 provider; coordinator config uses a single oauth2_provider object.',
          ),
        ),
      }),
    ),
    meta: MetaSchema,
  }),
)

export type AuthProvidersResponse = v.InferOutput<typeof AuthProvidersResponseSchema>

export const UserCreateSchema = v.object({
  username: v.string(),
  partid: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [10] })),
  email: v.string(),
  password: v.optional(v.string()),
  name: v.optional(v.pipe(v.string(), v.description('Display name (stored as users.full_name)'))),
  enabled: v.optional(v.boolean()),
  firstname: v.string(),
  lastname: v.string(),
  department: v.string(),
  user_group: v.string(),
})

export type UserCreate = v.InferOutput<typeof UserCreateSchema>

export const UserPatchSchema = v.partial(
  v.object({
    partid: v.pipe(v.number(), v.integer()),
    email: v.string(),
    password: v.string(),
    name: v.pipe(v.string(), v.description('Display name (users.full_name)')),
    enabled: v.boolean(),
    firstname: v.string(),
    lastname: v.string(),
    department: v.string(),
    user_group: v.string(),
  }),
)

export type UserPatch = v.InferOutput<typeof UserPatchSchema>

export const UserSchema = v.partial(
  v.object({
    guid: v.pipe(v.string(), v.metadata({ examples: ['e71771a2-1ea0-498f-8d27-391713e10664'] })),
    username: v.string(),
    name: v.pipe(v.string(), v.description('Display name')),
    partid: v.pipe(v.number(), v.integer()),
    email: v.string(),
    enabled: v.boolean(),
    firstname: v.string(),
    lastname: v.string(),
    department: v.string(),
    user_group: v.string(),
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserResponseSchema = v.partial(v.object({ data: UserSchema, meta: MetaSchema }))

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const UserListResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(UserSchema) })), meta: MetaSchema }),
)

export type UserListResponse = v.InferOutput<typeof UserListResponseSchema>

export const UserProfileSchema = v.partial(
  v.object({
    guid: v.string(),
    username: v.string(),
    display_name: v.string(),
    avatar: v.string(),
    group: v.string(),
    admin: v.boolean(),
    external_auth: v.boolean(),
    external_profile: v.string(),
  }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UserProfileResponseSchema = v.partial(
  v.object({ data: UserProfileSchema, meta: MetaSchema }),
)

export type UserProfileResponse = v.InferOutput<typeof UserProfileResponseSchema>

export const DashboardElementSchema = v.partial(
  v.object({
    cssclass: v.string(),
    href: v.string(),
    id: v.string(),
    owner: v.string(),
    name: v.string(),
    param: v.string(),
    shared: v.boolean(),
    type: v.pipe(v.number(), v.integer()),
    weight: v.number(),
  }),
)

export type DashboardElement = v.InferOutput<typeof DashboardElementSchema>

export const UserSettingSchema = v.partial(
  v.object({
    category: v.string(),
    data: DashboardElementSchema,
    guid: v.string(),
    id: v.pipe(v.number(), v.integer()),
    param: v.string(),
    partid: v.pipe(v.number(), v.integer()),
    user_name: v.string(),
  }),
)

export type UserSetting = v.InferOutput<typeof UserSettingSchema>

export const UserSettingUpsertSchema = v.object({
  category: v.optional(v.string()),
  param: v.string(),
  data: v.object({}),
})

export type UserSettingUpsert = v.InferOutput<typeof UserSettingUpsertSchema>

export const UserSettingListResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(UserSettingSchema) })), meta: MetaSchema }),
)

export type UserSettingListResponse = v.InferOutput<typeof UserSettingListResponseSchema>

export const SearchObjectSchema = v.partial(
  v.object({
    filter: v.partial(
      v.object({
        proto_type: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Protocol type (e.g. 1 for SIP)'),
        ),
        event_type: v.pipe(
          v.picklist(['call', 'registration', 'rtp', 'rtcp', 'log']),
          v.description('Transaction/event type'),
        ),
        method: v.string(),
        call_id: v.string(),
        ruri_user: v.string(),
        from_user: v.string(),
        to_user: v.string(),
        user_agent: v.string(),
        src_ip: v.string(),
        dst_ip: v.string(),
        src_port: v.pipe(v.number(), v.integer()),
        dst_port: v.pipe(v.number(), v.integer()),
        capture_id: v.pipe(v.number(), v.integer()),
        node: v.string(),
      }),
    ),
    param: v.partial(
      v.object({
        transaction: v.object({}),
        limit: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [200] })),
        search: v.any(),
        orlogic: v.boolean(),
        whitelist: v.array(v.string()),
        location: v.partial(v.object({ node: v.array(v.string()) })),
        timezone: v.partial(v.object({ value: v.pipe(v.number(), v.integer()), name: v.string() })),
      }),
    ),
    timestamp: v.partial(
      v.object({
        from: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix epoch milliseconds (UTC).'),
        ),
        to: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix epoch milliseconds (UTC).'),
        ),
      }),
    ),
  }),
)

export type SearchObject = v.InferOutput<typeof SearchObjectSchema>

export const CallSearchRequestSchema = SearchObjectSchema

export type CallSearchRequest = v.InferOutput<typeof CallSearchRequestSchema>

export const TransactionSessionRequestSchema = v.pipe(
  v.object({
    session_id: v.optional(
      v.pipe(v.string(), v.description('Session identifier to lookup messages/logs/QoS.')),
    ),
    session_ids: v.optional(
      v.pipe(
        v.pipe(v.array(v.string()), v.maxLength(50)),
        v.description('Multiple Call-IDs (OR filter; B2B leg matching where applicable).'),
      ),
    ),
    proto_type: v.optional(
      v.pipe(v.pipe(v.number(), v.integer()), v.description('HEP protocol type (default 1).')),
    ),
    event_type: v.optional(
      v.pipe(v.string(), v.description('Event type (call, registration, default).')),
    ),
    timestamp: v.optional(
      v.pipe(
        v.partial(
          v.object({
            from: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
            to: v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(-9223372036854775808n),
              v.maxValue(9223372036854775807n),
            ),
          }),
        ),
        v.description('Optional millisecond UTC window (from/to).'),
      ),
    ),
    whitelist: v.optional(
      v.pipe(
        v.array(v.string()),
        v.description(
          'IPs to exclude from PCAP/text export only (legacy Homer 7 field name; not an allow-list). A row is omitted when src_ip or dst_ip equals any listed address. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
        ),
        v.metadata({ examples: [['10.0.0.1', '192.168.0.1']] }),
      ),
    ),
    correlate: v.pipe(
      v.optional(v.boolean(), false),
      v.description(
        'PCAP/text export only. When true, also export the call legs that the call flow correlates with the requested session id(s) (B2BUA / X-CID, via the enabled correlation script for the proto_type/event_type), instead of only the requested ids. Skipped for event_type "all"; falls back to the requested ids if correlation is unavailable or fails. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
      ),
    ),
  }),
  v.description(
    'Use session_id for one Call-ID, or session_ids (non-empty, max 50) for an OR filter across sessions. When session_ids is set it takes precedence over session_id. Supported on messages, qos, logs, callinfo, events, sub, hepsub, and export endpoints; responses include session_id on rows for grouping. For SIP call (proto_type=1, event_type=call), POST /transactions/callinfo returns one summary object per Call-ID (ringing_seconds, call_duration_seconds, codecs, UAC/UAS, setup delays, status, from_party, ruri_party, methods_distribution for the legacy methods chart, etc.).\n',
  ),
)

export type TransactionSessionRequest = v.InferOutput<typeof TransactionSessionRequestSchema>

export const ProtocolHeaderSchema = v.partial(
  v.object({
    dst_ip: v.string(),
    src_ip: v.string(),
    dst_port: v.pipe(v.number(), v.integer()),
    src_port: v.pipe(v.number(), v.integer()),
    protocol: v.pipe(v.number(), v.integer()),
    capture_id: v.pipe(v.number(), v.integer()),
    capture_pass: v.string(),
    payload_type: v.pipe(v.number(), v.integer()),
    time_seconds: v.pipe(v.number(), v.integer()),
    time_useconds: v.pipe(v.number(), v.integer()),
    protocol_family: v.pipe(v.number(), v.integer()),
  }),
)

export type ProtocolHeader = v.InferOutput<typeof ProtocolHeaderSchema>

export const DataHeaderSchema = v.partial(
  v.object({
    call_id: v.string(),
    method: v.string(),
    to_tag: v.string(),
    to_user: v.string(),
    from_tag: v.string(),
    pid_user: v.string(),
    auth_user: v.string(),
    from_user: v.string(),
    ruri_user: v.string(),
    user_agent: v.string(),
    ruri_domain: v.string(),
  }),
)

export type DataHeader = v.InferOutput<typeof DataHeaderSchema>

export const MessageSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    sid: v.string(),
    protocol_header: ProtocolHeaderSchema,
    data_header: DataHeaderSchema,
    raw: v.string(),
  }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const CallElementSchema = v.partial(
  v.object({
    id: v.number(),
    sid: v.string(),
    dst_host: v.string(),
    src_host: v.string(),
    dst_id: v.string(),
    src_id: v.string(),
    src_ip: v.string(),
    dst_ip: v.string(),
    src_port: v.number(),
    dst_port: v.number(),
    alias_src: v.string(),
    alias_dst: v.string(),
    method: v.string(),
    method_text: v.string(),
    create_date: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    protocol: v.number(),
    msg_color: v.string(),
    table: v.string(),
    ruri_user: v.string(),
    destination: v.pipe(v.number(), v.integer()),
    micro_ts: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
    storage_lake: v.string(),
    storage_volume: v.string(),
  }),
)

export type CallElement = v.InferOutput<typeof CallElementSchema>

export const CallListResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ items: v.array(CallElementSchema), keys: v.array(v.string()) })),
    meta: MetaSchema,
  }),
)

export type CallListResponse = v.InferOutput<typeof CallListResponseSchema>

export const MessageResponseSchema = v.partial(v.object({ data: MessageSchema, meta: MetaSchema }))

export type MessageResponse = v.InferOutput<typeof MessageResponseSchema>

export const MessageListResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(MessageSchema) })), meta: MetaSchema }),
)

export type MessageListResponse = v.InferOutput<typeof MessageListResponseSchema>

export const MessageDecodedSchema = v.partial(
  v.object({
    data: v.array(v.object({})),
    isup: v.pipe(
      v.object({}),
      v.description(
        'ITU-T Q.763 decode of an application/isup SIP body, when the message is SIP-I.',
      ),
    ),
    shark: v.pipe(
      v.any(),
      v.description('tshark -T json dissection when coordinator.decoder_shark.active is true.'),
    ),
    shark_error: v.pipe(
      v.string(),
      v.description('tshark failure. The rest of the decode is still returned.'),
    ),
  }),
)

export type MessageDecoded = v.InferOutput<typeof MessageDecodedSchema>

export const MessageDecodedResponseSchema = v.partial(
  v.object({ data: MessageDecodedSchema, meta: MetaSchema }),
)

export type MessageDecodedResponse = v.InferOutput<typeof MessageDecodedResponseSchema>

export const SearchTransactionRtpSchema = v.partial(
  v.object({
    id: v.number(),
    sid: v.string(),
    dst_ip: v.string(),
    src_ip: v.string(),
    dst_port: v.number(),
    src_port: v.number(),
    payload_type: v.pipe(v.number(), v.integer()),
    micro_ts: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SearchTransactionRtp = v.InferOutput<typeof SearchTransactionRtpSchema>

export const SearchTransactionRtcpSchema = v.partial(
  v.object({
    id: v.number(),
    sid: v.string(),
    dst_ip: v.string(),
    src_ip: v.string(),
    dst_port: v.number(),
    src_port: v.number(),
    payload_type: v.pipe(v.number(), v.integer()),
    micro_ts: v.pipe(
      v.union([
        v.bigint(),
        v.pipe(v.number(), v.integer()),
        v.pipe(v.string(), v.regex(/^-?\d+$/)),
      ]),
      v.transform((input) => BigInt(input)),
      v.minValue(-9223372036854775808n),
      v.maxValue(9223372036854775807n),
    ),
  }),
)

export type SearchTransactionRtcp = v.InferOutput<typeof SearchTransactionRtcpSchema>

export const SearchTransactionRtpListSchema = v.partial(
  v.object({ data: v.array(SearchTransactionRtpSchema) }),
)

export type SearchTransactionRtpList = v.InferOutput<typeof SearchTransactionRtpListSchema>

export const SearchTransactionRtcpListSchema = v.partial(
  v.object({ data: v.array(SearchTransactionRtcpSchema) }),
)

export type SearchTransactionRtcpList = v.InferOutput<typeof SearchTransactionRtcpListSchema>

export const SearchTransactionQosSchema = v.partial(
  v.object({
    rtcp: SearchTransactionRtcpListSchema,
    rtp: SearchTransactionRtpListSchema,
    vqrtcp: v.partial(v.object({ data: v.array(v.any()) })),
  }),
)

export type SearchTransactionQos = v.InferOutput<typeof SearchTransactionQosSchema>

export const SearchTransactionLogSchema = v.partial(
  v.object({
    capture_id: v.string(),
    capture_pass: v.string(),
    correlation_id: v.string(),
    create_date: v.string(),
    dbnode: v.string(),
    dst_ip: v.string(),
    src_ip: v.string(),
    dst_port: v.number(),
    src_port: v.number(),
    id: v.number(),
    payload_type: v.pipe(v.number(), v.integer()),
    profile: v.string(),
    proto: v.string(),
    protocol: v.pipe(v.number(), v.integer()),
    protocol_family: v.pipe(v.number(), v.integer()),
    raw: v.string(),
    sid: v.string(),
    time_seconds: v.pipe(v.number(), v.integer()),
    time_useconds: v.pipe(v.number(), v.integer()),
    node: v.array(v.string()),
  }),
)

export type SearchTransactionLog = v.InferOutput<typeof SearchTransactionLogSchema>

export const QosResponseSchema = v.partial(
  v.object({ data: SearchTransactionQosSchema, meta: MetaSchema }),
)

export type QosResponse = v.InferOutput<typeof QosResponseSchema>

export const LogListResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ items: v.array(SearchTransactionLogSchema) })),
    meta: MetaSchema,
  }),
)

export type LogListResponse = v.InferOutput<typeof LogListResponseSchema>

export const ExportRequestSchema = v.object({
  type: v.picklist(['pcap', 'text']),
  query: v.object({}),
})

export type ExportRequest = v.InferOutput<typeof ExportRequestSchema>

export const ExportResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ export_id: v.string(), status: v.string() })),
    meta: MetaSchema,
  }),
)

export type ExportResponse = v.InferOutput<typeof ExportResponseSchema>

export const ExportStatusResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({ export_id: v.string(), status: v.string(), download_url: v.string() }),
    ),
    meta: MetaSchema,
  }),
)

export type ExportStatusResponse = v.InferOutput<typeof ExportStatusResponseSchema>

export const ImportResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        inserted: v.pipe(v.number(), v.integer()),
        rejected: v.pipe(v.number(), v.integer()),
      }),
    ),
    meta: MetaSchema,
  }),
)

export type ImportResponse = v.InferOutput<typeof ImportResponseSchema>

export const DashboardUpsertSchema = DashboardElementSchema

export type DashboardUpsert = v.InferOutput<typeof DashboardUpsertSchema>

export const DashboardResponseSchema = v.partial(
  v.object({ data: DashboardElementSchema, meta: MetaSchema }),
)

export type DashboardResponse = v.InferOutput<typeof DashboardResponseSchema>

export const DashboardListResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ items: v.array(DashboardElementSchema) })),
    meta: MetaSchema,
  }),
)

export type DashboardListResponse = v.InferOutput<typeof DashboardListResponseSchema>

export const MappingSchemaSchema = v.partial(
  v.object({
    guid: v.string(),
    profile: v.string(),
    hepid: v.pipe(v.number(), v.integer()),
    hep_alias: v.string(),
    partid: v.pipe(v.number(), v.integer()),
    version: v.pipe(v.number(), v.integer()),
    retention: v.pipe(v.number(), v.integer()),
    partition_step: v.pipe(v.number(), v.integer()),
    create_index: v.object({}),
    create_table: v.string(),
    correlation_mapping: v.object({}),
    fields_mapping: v.object({}),
    fields_settings: v.object({}),
    schema_mapping: v.object({}),
    schema_settings: v.object({}),
  }),
)

export type MappingSchema = v.InferOutput<typeof MappingSchemaSchema>

export const MappingUpsertSchema = MappingSchemaSchema

export type MappingUpsert = v.InferOutput<typeof MappingUpsertSchema>

export const MappingResponseSchema = v.partial(
  v.object({ data: MappingSchemaSchema, meta: MetaSchema }),
)

export type MappingResponse = v.InferOutput<typeof MappingResponseSchema>

export const MappingListResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ items: v.array(MappingSchemaSchema) })),
    meta: MetaSchema,
  }),
)

export type MappingListResponse = v.InferOutput<typeof MappingListResponseSchema>

export const SmartSearchFieldSchema = v.partial(
  v.object({ category: v.string(), name: v.string(), value: v.string() }),
)

export type SmartSearchField = v.InferOutput<typeof SmartSearchFieldSchema>

export const MappingFieldsResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ items: v.array(SmartSearchFieldSchema) })),
    meta: MetaSchema,
  }),
)

export type MappingFieldsResponse = v.InferOutput<typeof MappingFieldsResponseSchema>

export const HepsubSchemaSchema = v.partial(
  v.object({
    guid: v.string(),
    profile: v.string(),
    hepid: v.pipe(v.number(), v.integer()),
    hep_alias: v.string(),
    version: v.pipe(v.number(), v.integer()),
    mapping: v.object({}),
  }),
)

export type HepsubSchema = v.InferOutput<typeof HepsubSchemaSchema>

export const HepsubUpsertSchema = HepsubSchemaSchema

export type HepsubUpsert = v.InferOutput<typeof HepsubUpsertSchema>

export const HepsubResponseSchema = v.partial(
  v.object({ data: HepsubSchemaSchema, meta: MetaSchema }),
)

export type HepsubResponse = v.InferOutput<typeof HepsubResponseSchema>

export const HepsubListResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(HepsubSchemaSchema) })), meta: MetaSchema }),
)

export type HepsubListResponse = v.InferOutput<typeof HepsubListResponseSchema>

export const AliasStructSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    guid: v.string(),
    alias: v.string(),
    ip: v.string(),
    port: v.pipe(v.number(), v.integer()),
    mask: v.pipe(v.number(), v.integer()),
    capture_id: v.string(),
    status: v.boolean(),
    custom_image: v.pipe(
      v.string(),
      v.description('Optional image URL shown with this alias in the UI / enriched rows'),
    ),
    tag1: v.pipe(v.string(), v.description('Free-form tag (e.g. device type)')),
    tag2: v.pipe(v.string(), v.description('Free-form tag (e.g. OS)')),
    tag3: v.string(),
    tag4: v.string(),
  }),
)

export type AliasStruct = v.InferOutput<typeof AliasStructSchema>

export const AliasUpsertSchema = AliasStructSchema

export type AliasUpsert = v.InferOutput<typeof AliasUpsertSchema>

export const AliasListResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(AliasStructSchema) })), meta: MetaSchema }),
)

export type AliasListResponse = v.InferOutput<typeof AliasListResponseSchema>

export const AuthTokenItemSchema = v.partial(
  v.object({
    guid: v.string(),
    creator_guid: v.string(),
    name: v.string(),
    user_object: v.partial(
      v.object({
        username: v.string(),
        firstname: v.string(),
        lastname: v.string(),
        email: v.string(),
        user_group: v.string(),
        id: v.pipe(v.number(), v.integer()),
        partid: v.pipe(v.number(), v.integer()),
      }),
    ),
    ip_address: v.string(),
    create_date: v.string(),
    lastusage_date: v.string(),
    expire_date: v.string(),
    usage_calls: v.pipe(v.number(), v.integer()),
    limit_calls: v.pipe(v.number(), v.integer()),
    active: v.boolean(),
  }),
)

export type AuthTokenItem = v.InferOutput<typeof AuthTokenItemSchema>

export const AuthTokenCreateSchema = v.partial(
  v.object({
    name: v.string(),
    expire_date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    limit_calls: v.pipe(v.number(), v.integer()),
    active: v.boolean(),
  }),
)

export type AuthTokenCreate = v.InferOutput<typeof AuthTokenCreateSchema>

export const AuthTokenUpdateSchema = AuthTokenCreateSchema

export type AuthTokenUpdate = v.InferOutput<typeof AuthTokenUpdateSchema>

export const AuthTokenCreateResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ token: v.string() })), meta: MetaSchema }),
)

export type AuthTokenCreateResponse = v.InferOutput<typeof AuthTokenCreateResponseSchema>

export const AuthTokenResponseSchema = v.partial(
  v.object({ data: AuthTokenItemSchema, meta: MetaSchema }),
)

export type AuthTokenResponse = v.InferOutput<typeof AuthTokenResponseSchema>

export const AuthTokenListResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ items: v.array(AuthTokenItemSchema) })),
    meta: MetaSchema,
  }),
)

export type AuthTokenListResponse = v.InferOutput<typeof AuthTokenListResponseSchema>

export const AgentSubSchema = v.partial(
  v.object({
    uuid: v.string(),
    gid: v.pipe(v.number(), v.integer()),
    host: v.string(),
    port: v.pipe(v.number(), v.integer()),
    protocol: v.string(),
    path: v.string(),
    node: v.string(),
    type: v.string(),
    ttl: v.pipe(v.number(), v.integer()),
    create_date: v.string(),
    expire_date: v.string(),
    active: v.pipe(v.number(), v.integer()),
  }),
)

export type AgentSub = v.InferOutput<typeof AgentSubSchema>

export const AgentSubUpsertSchema = AgentSubSchema

export type AgentSubUpsert = v.InferOutput<typeof AgentSubUpsertSchema>

export const AgentSubResponseSchema = v.partial(
  v.object({ data: AgentSubSchema, meta: MetaSchema }),
)

export type AgentSubResponse = v.InferOutput<typeof AgentSubResponseSchema>

export const AgentSubListResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(AgentSubSchema) })), meta: MetaSchema }),
)

export type AgentSubListResponse = v.InferOutput<typeof AgentSubListResponseSchema>

export const AgentTypeListResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
)

export type AgentTypeListResponse = v.InferOutput<typeof AgentTypeListResponseSchema>

export const AgentSearchRequestSchema = v.partial(v.object({ guid: v.string(), type: v.string() }))

export type AgentSearchRequest = v.InferOutput<typeof AgentSearchRequestSchema>

export const NodeSchema = v.partial(
  v.object({
    arhive: v.boolean(),
    db_archive: v.string(),
    db_name: v.string(),
    host: v.string(),
    name: v.string(),
    node: v.string(),
    online: v.boolean(),
    primary: v.boolean(),
    table_prefix: v.string(),
    value: v.string(),
  }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeListResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(NodeSchema) })), meta: MetaSchema }),
)

export type NodeListResponse = v.InferOutput<typeof NodeListResponseSchema>

export const ModulesStatusResponseSchema = v.partial(
  v.object({
    data: v.partial(
      v.object({
        loki: v.partial(
          v.object({ enable: v.boolean(), template: v.string(), external_url: v.string() }),
        ),
      }),
    ),
    meta: MetaSchema,
  }),
)

export type ModulesStatusResponse = v.InferOutput<typeof ModulesStatusResponseSchema>

export const StatisticQuerySchema = v.partial(
  v.object({
    param: v.partial(
      v.object({
        limit: v.pipe(v.number(), v.integer()),
        precision: v.pipe(v.number(), v.integer()),
        query: v.array(
          v.partial(
            v.object({
              main: v.string(),
              database: v.string(),
              retention: v.string(),
              rawquery: v.string(),
              type: v.array(v.string()),
              tag: v.array(v.string()),
            }),
          ),
        ),
        bfrom: v.pipe(v.number(), v.integer()),
        total: v.boolean(),
      }),
    ),
    timestamp: v.partial(
      v.object({
        from: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix epoch milliseconds (UTC).'),
        ),
        to: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix epoch milliseconds (UTC).'),
        ),
      }),
    ),
  }),
)

export type StatisticQuery = v.InferOutput<typeof StatisticQuerySchema>

export const StatisticResponseSchema = v.partial(
  v.object({ data: v.object({}), total: v.pipe(v.number(), v.integer()), meta: MetaSchema }),
)

export type StatisticResponse = v.InferOutput<typeof StatisticResponseSchema>

export const StatisticDbResponseSchema = v.partial(
  v.object({
    data: v.object({}),
    status: v.string(),
    total: v.pipe(v.number(), v.integer()),
    meta: MetaSchema,
  }),
)

export type StatisticDbResponse = v.InferOutput<typeof StatisticDbResponseSchema>

export const StatisticMeasurementsResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
)

export type StatisticMeasurementsResponse = v.InferOutput<
  typeof StatisticMeasurementsResponseSchema
>

export const StatisticMetricsResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
)

export type StatisticMetricsResponse = v.InferOutput<typeof StatisticMetricsResponseSchema>

export const StatisticTagsResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
)

export type StatisticTagsResponse = v.InferOutput<typeof StatisticTagsResponseSchema>

export const LokiLabelsResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
)

export type LokiLabelsResponse = v.InferOutput<typeof LokiLabelsResponseSchema>

export const LokiValuesResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
)

export type LokiValuesResponse = v.InferOutput<typeof LokiValuesResponseSchema>

export const LokiQuerySchema = v.partial(
  v.object({
    param: v.partial(
      v.object({
        limit: v.pipe(v.number(), v.integer()),
        search: v.string(),
        server: v.string(),
        timezone: v.object({}),
      }),
    ),
    timestamp: v.partial(
      v.object({
        from: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix epoch milliseconds (UTC).'),
        ),
        to: v.pipe(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          v.description('Unix epoch milliseconds (UTC).'),
        ),
      }),
    ),
  }),
)

export type LokiQuery = v.InferOutput<typeof LokiQuerySchema>

export const LokiQueryResponseSchema = v.partial(
  v.object({
    data: v.array(
      v.partial(
        v.object({
          custom_1: v.string(),
          custom_2: v.string(),
          id: v.pipe(v.number(), v.integer()),
          micro_ts: v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
        }),
      ),
    ),
    total: v.pipe(v.number(), v.integer()),
    meta: MetaSchema,
  }),
)

export type LokiQueryResponse = v.InferOutput<typeof LokiQueryResponseSchema>

export const GrafanaStatusResponseSchema = v.partial(
  v.object({ data: v.object({}), meta: MetaSchema }),
)

export type GrafanaStatusResponse = v.InferOutput<typeof GrafanaStatusResponseSchema>

export const GrafanaFoldersResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(v.object({})) })), meta: MetaSchema }),
)

export type GrafanaFoldersResponse = v.InferOutput<typeof GrafanaFoldersResponseSchema>

export const GrafanaDashboardResponseSchema = v.partial(
  v.object({ data: v.object({}), meta: MetaSchema }),
)

export type GrafanaDashboardResponse = v.InferOutput<typeof GrafanaDashboardResponseSchema>

export const GlobalSettingUpsertSchema = v.object({
  guid: v.optional(v.string()),
  partid: v.optional(v.pipe(v.number(), v.integer())),
  category: v.string(),
  param: v.optional(v.string()),
  data: v.optional(v.object({})),
})

export type GlobalSettingUpsert = v.InferOutput<typeof GlobalSettingUpsertSchema>

export const GlobalSettingSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    guid: v.string(),
    partid: v.pipe(v.number(), v.integer()),
    category: v.string(),
    param: v.string(),
    data: v.object({}),
  }),
)

export type GlobalSetting = v.InferOutput<typeof GlobalSettingSchema>

export const GlobalSettingListResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ items: v.array(GlobalSettingSchema) })),
    meta: MetaSchema,
  }),
)

export type GlobalSettingListResponse = v.InferOutput<typeof GlobalSettingListResponseSchema>

export const GlobalSettingResponseSchema = v.partial(
  v.object({ data: GlobalSettingSchema, meta: MetaSchema }),
)

export type GlobalSettingResponse = v.InferOutput<typeof GlobalSettingResponseSchema>

export const HepScriptUpsertSchema = v.partial(
  v.object({
    guid: v.string(),
    profile: v.string(),
    hep_alias: v.string(),
    type: v.string(),
    hepid: v.pipe(v.number(), v.integer()),
    status: v.boolean(),
    script: v.string(),
  }),
)

export type HepScriptUpsert = v.InferOutput<typeof HepScriptUpsertSchema>

export const HepScriptSchema = v.partial(
  v.object({
    id: v.pipe(v.number(), v.integer()),
    guid: v.string(),
    profile: v.string(),
    hep_alias: v.string(),
    type: v.string(),
    hepid: v.pipe(v.number(), v.integer()),
    status: v.boolean(),
    script: v.string(),
  }),
)

export type HepScript = v.InferOutput<typeof HepScriptSchema>

export const HepScriptListResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ items: v.array(HepScriptSchema) })), meta: MetaSchema }),
)

export type HepScriptListResponse = v.InferOutput<typeof HepScriptListResponseSchema>

export const HepScriptResponseSchema = v.partial(
  v.object({ data: HepScriptSchema, meta: MetaSchema }),
)

export type HepScriptResponse = v.InferOutput<typeof HepScriptResponseSchema>

export const UserIdParamsSchema = v.pipe(
  v.string(),
  v.regex(
    /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
  ),
)
export const SessionIdParamsSchema = v.string()
export const ProviderParamsSchema = v.string()
export const MessageIdParamsSchema = v.string()
export const ExportIdParamsSchema = v.string()
export const DashboardIdParamsSchema = v.string()
export const MappingIdParamsSchema = v.string()
export const HepsubIdParamsSchema = v.string()
export const AliasIdParamsSchema = v.string()
export const AuthTokenIdParamsSchema = v.string()
export const AgentSubIdParamsSchema = v.string()
export const CategoryParamsSchema = v.string()
export const FromParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const ToParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?\d+$/),
  v.transform((input) => BigInt(input)),
  v.minValue(-9223372036854775808n),
  v.maxValue(9223372036854775807n),
)
export const PageLimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(1),
  v.maxValue(1000),
)
export const PageCursorParamsSchema = v.string()
export const SortParamsSchema = v.string()
export const SearchParamsSchema = v.string()
export const FilterTransactionIdParamsSchema = v.string()
export const FilterSrcIpParamsSchema = v.string()
export const FilterDstIpParamsSchema = v.string()
export const FilterProtocolParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const FilterMethodParamsSchema = v.string()
export const FilterUsernameParamsSchema = v.string()
export const FilterEmailParamsSchema = v.string()
export const FilterUserGroupParamsSchema = v.string()
export const FilterEnabledParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const FilterAliasParamsSchema = v.string()
export const FilterIpParamsSchema = v.string()
export const FilterCaptureIdParamsSchema = v.string()
export const FilterMappingProfileParamsSchema = v.string()
export const FilterHepIdParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer' }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
)
export const FilterHepAliasParamsSchema = v.string()
export const FilterTokenNameParamsSchema = v.string()
export const FilterTokenActiveParamsSchema = v.pipe(
  v.string(),
  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
)
export const FilterAgentTypeParamsSchema = v.string()
export const FilterAgentNodeParamsSchema = v.string()
export const LimitParamsSchema = v.pipe(
  v.string(),
  v.regex(/^-?(?:0|[1-9]\d*)$/),
  v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
  v.transform((input) => Number(input)),
  v.number(),
  v.safeInteger(),
  v.minValue(1),
  v.maxValue(1000),
)
export const CursorParamsSchema = v.string()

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
  param: v.object({ sessionId: v.string() }),
})

export const getAuthProvidersHandler = defineHandler({ response: AuthProvidersResponseSchema })

export const getAuthOauth2ProviderRedirectHandler = defineHandler({
  param: v.object({ provider: v.string() }),
})

export const getAuthOauth2ProviderCallbackHandler = defineHandler({
  param: v.object({ provider: v.string() }),
})

export const postAuthOauth2TokenHandler = defineHandler({
  json: OAuth2TokenExchangeSchema,
  response: LoginResponseSchema,
})

export const getUsersHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
      search: v.string(),
      'filter[username]': v.string(),
      'filter[email]': v.string(),
      'filter[user_group]': v.string(),
      'filter[enabled]': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: UserListResponseSchema,
})

export const postUsersHandler = defineHandler({
  json: UserCreateSchema,
  response: IdResponseSchema,
})

export const getUsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  response: UserResponseSchema,
})

export const deleteUsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
})

export const patchUsersUserIdHandler = defineHandler({
  param: v.object({
    userId: v.pipe(
      v.string(),
      v.regex(
        /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
      ),
    ),
  }),
  json: UserPatchSchema,
  response: IdResponseSchema,
})

export const getMeHandler = defineHandler({ response: UserProfileResponseSchema })

export const getMeSettingsHandler = defineHandler({ response: UserSettingListResponseSchema })

export const putMeSettingsCategoryHandler = defineHandler({
  param: v.object({ category: v.string() }),
  json: UserSettingUpsertSchema,
  response: IdResponseSchema,
})

export const deleteMeSettingsCategoryHandler = defineHandler({
  param: v.object({ category: v.string() }),
})

export const postMeDashboardsResetHandler = defineHandler({ response: MessageResponseSchema })

export const getTransactionsHandler = defineHandler({
  query: v.partial(
    v.object({
      from: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      to: v.pipe(
        v.string(),
        v.regex(/^-?\d+$/),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
      'filter[transaction_id]': v.string(),
      'filter[src_ip]': v.string(),
      'filter[dst_ip]': v.string(),
      'filter[protocol]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'filter[method]': v.string(),
    }),
  ),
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
  param: v.object({ messageId: v.string() }),
  response: MessageResponseSchema,
})

export const getMessagesMessageIdDecodedHandler = defineHandler({
  param: v.object({ messageId: v.string() }),
  response: MessageDecodedResponseSchema,
})

export const postExportsHandler = defineHandler({
  json: ExportRequestSchema,
  response: ExportResponseSchema,
})

export const getExportsExportIdHandler = defineHandler({
  param: v.object({ exportId: v.string() }),
  response: ExportStatusResponseSchema,
})

export const getExportsExportIdDownloadHandler = defineHandler({
  param: v.object({ exportId: v.string() }),
})

export const postImportsPcapHandler = defineHandler({
  form: v.object({
    file: v.file(),
    override_to_current_time: v.optional(
      v.pipe(
        v.picklist(['true', 'false', '1', '0', 'on', 'off']),
        v.description(
          'When "true" / "1" / "on", packet timestamps are remapped so the first SIP frame is "now" and later frames keep the same deltas as in the capture.\n',
        ),
      ),
    ),
    force_sip_table: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Optional. When set, every decoded SIP message is written to this logical DuckLake table instead of auto-routing by method. Values: call, registration, default; aliases: reg, register, hep_proto_1_call, 1_call, etc. Same as multipart field force_table.\n',
        ),
        v.metadata({ examples: ['registration'] }),
      ),
    ),
    force_table: v.optional(
      v.pipe(v.string(), v.description('Alias of force_sip_table (same semantics).')),
    ),
  }),
  response: ImportResponseSchema,
})

export const getDashboardsHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
    }),
  ),
  response: DashboardListResponseSchema,
})

export const postDashboardsHandler = defineHandler({
  json: DashboardElementSchema,
  response: IdResponseSchema,
})

export const getDashboardsDashboardIdHandler = defineHandler({
  param: v.object({ dashboardId: v.string() }),
  response: DashboardResponseSchema,
})

export const putDashboardsDashboardIdHandler = defineHandler({
  param: v.object({ dashboardId: v.string() }),
  json: DashboardElementSchema,
  response: IdResponseSchema,
})

export const deleteDashboardsDashboardIdHandler = defineHandler({
  param: v.object({ dashboardId: v.string() }),
})

export const getMappingsHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
      'filter[profile]': v.string(),
      'filter[hepid]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'filter[hep_alias]': v.string(),
    }),
  ),
  response: MappingListResponseSchema,
})

export const postMappingsHandler = defineHandler({
  json: MappingSchemaSchema,
  response: IdResponseSchema,
})

export const getMappingsMappingIdHandler = defineHandler({
  param: v.object({ mappingId: v.string() }),
  response: MappingResponseSchema,
})

export const putMappingsMappingIdHandler = defineHandler({
  param: v.object({ mappingId: v.string() }),
  json: MappingSchemaSchema,
  response: IdResponseSchema,
})

export const deleteMappingsMappingIdHandler = defineHandler({
  param: v.object({ mappingId: v.string() }),
})

export const getMappingsFieldsHandler = defineHandler({
  query: v.object({
    hepid: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    profile: v.string(),
  }),
  response: MappingFieldsResponseSchema,
})

export const getHepsubsHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
      'filter[profile]': v.string(),
      'filter[hepid]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      'filter[hep_alias]': v.string(),
    }),
  ),
  response: HepsubListResponseSchema,
})

export const postHepsubsHandler = defineHandler({
  json: HepsubSchemaSchema,
  response: IdResponseSchema,
})

export const getHepsubsHepsubIdHandler = defineHandler({
  param: v.object({ hepsubId: v.string() }),
  response: HepsubResponseSchema,
})

export const putHepsubsHepsubIdHandler = defineHandler({
  param: v.object({ hepsubId: v.string() }),
  json: HepsubSchemaSchema,
  response: IdResponseSchema,
})

export const deleteHepsubsHepsubIdHandler = defineHandler({
  param: v.object({ hepsubId: v.string() }),
})

export const getAliasesHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
      'filter[alias]': v.string(),
      'filter[ip]': v.string(),
      'filter[capture_id]': v.string(),
    }),
  ),
  response: AliasListResponseSchema,
})

export const postAliasesHandler = defineHandler({
  json: AliasStructSchema,
  response: IdResponseSchema,
})

export const putAliasesAliasIdHandler = defineHandler({
  param: v.object({ aliasId: v.string() }),
  json: AliasStructSchema,
  response: IdResponseSchema,
})

export const deleteAliasesAliasIdHandler = defineHandler({
  param: v.object({ aliasId: v.string() }),
})

export const getIpaliasesHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'filter[alias]': v.string(),
      'filter[ip]': v.string(),
      'filter[capture_id]': v.string(),
    }),
  ),
  response: AliasListResponseSchema,
})

export const postIpaliasesHandler = defineHandler({
  json: AliasStructSchema,
  response: IdResponseSchema,
})

export const putIpaliasesAliasIdHandler = defineHandler({
  param: v.object({ aliasId: v.string() }),
  json: AliasStructSchema,
  response: IdResponseSchema,
})

export const deleteIpaliasesAliasIdHandler = defineHandler({
  param: v.object({ aliasId: v.string() }),
})

export const getAdvancedHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'filter[category]': v.string(),
      'filter[param]': v.string(),
    }),
  ),
  response: GlobalSettingListResponseSchema,
})

export const postAdvancedHandler = defineHandler({
  json: GlobalSettingUpsertSchema,
  response: IdResponseSchema,
})

export const getAdvancedGuidHandler = defineHandler({
  param: v.object({ guid: v.string() }),
  response: GlobalSettingResponseSchema,
})

export const putAdvancedGuidHandler = defineHandler({
  param: v.object({ guid: v.string() }),
  json: GlobalSettingUpsertSchema,
  response: IdResponseSchema,
})

export const deleteAdvancedGuidHandler = defineHandler({ param: v.object({ guid: v.string() }) })

export const getScriptsHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'filter[profile]': v.string(),
      'filter[type]': v.string(),
    }),
  ),
  response: HepScriptListResponseSchema,
})

export const postScriptsHandler = defineHandler({
  json: HepScriptUpsertSchema,
  response: IdResponseSchema,
})

export const getScriptsScriptIdHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
  response: HepScriptResponseSchema,
})

export const putScriptsScriptIdHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
  json: HepScriptUpsertSchema,
  response: IdResponseSchema,
})

export const deleteScriptsScriptIdHandler = defineHandler({
  param: v.object({ scriptId: v.string() }),
})

export const getOpenapiJsonHandler = defineHandler({ response: v.object({}) })

export const getAuthTokensHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
      'filter[name]': v.string(),
      'filter[active]': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: AuthTokenListResponseSchema,
})

export const postAuthTokensHandler = defineHandler({
  json: AuthTokenCreateSchema,
  response: AuthTokenCreateResponseSchema,
})

export const getAuthTokensTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.string() }),
  response: AuthTokenResponseSchema,
})

export const putAuthTokensTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.string() }),
  json: AuthTokenUpdateSchema,
  response: IdResponseSchema,
})

export const deleteAuthTokensTokenIdHandler = defineHandler({
  param: v.object({ tokenId: v.string() }),
})

export const getAgentsSubscriptionsHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
      'filter[type]': v.string(),
      'filter[node]': v.string(),
    }),
  ),
  response: AgentSubListResponseSchema,
})

export const postAgentsSubscriptionsHandler = defineHandler({
  json: AgentSubSchema,
  response: IdResponseSchema,
})

export const getAgentsSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  response: AgentSubResponseSchema,
})

export const putAgentsSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
  json: AgentSubSchema,
  response: IdResponseSchema,
})

export const deleteAgentsSubscriptionsSubscriptionIdHandler = defineHandler({
  param: v.object({ subscriptionId: v.string() }),
})

export const getAgentsTypesHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
      search: v.string(),
    }),
  ),
  response: AgentTypeListResponseSchema,
})

export const getAgentsTypesTypeHandler = defineHandler({
  param: v.object({ type: v.string() }),
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
    }),
  ),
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
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
    }),
  ),
  response: StatisticDbResponseSchema,
})

export const getStatisticsMeasurementsHandler = defineHandler({
  query: v.object({
    db: v.string(),
    'page[limit]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    'page[cursor]': v.optional(v.string()),
    sort: v.optional(v.string()),
  }),
  response: StatisticMeasurementsResponseSchema,
})

export const getStatisticsMetricsHandler = defineHandler({
  query: v.object({
    db: v.string(),
    'page[limit]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    'page[cursor]': v.optional(v.string()),
    sort: v.optional(v.string()),
  }),
  response: StatisticMetricsResponseSchema,
})

export const getStatisticsTagsHandler = defineHandler({
  query: v.object({
    db: v.string(),
    'page[limit]': v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
    ),
    'page[cursor]': v.optional(v.string()),
    sort: v.optional(v.string()),
  }),
  response: StatisticTagsResponseSchema,
})

export const getLogsLokiLabelsHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
    }),
  ),
  response: LokiLabelsResponseSchema,
})

export const getLogsLokiValuesHandler = defineHandler({
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
    }),
  ),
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
  query: v.partial(
    v.object({
      'page[limit]': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(1),
        v.maxValue(1000),
      ),
      'page[cursor]': v.string(),
      sort: v.string(),
    }),
  ),
  response: GrafanaFoldersResponseSchema,
})

export const getIntegrationsGrafanaDashboardsUidHandler = defineHandler({
  param: v.object({ uid: v.string() }),
  response: GrafanaDashboardResponseSchema,
})

export const getStreamHepHandler = defineHandler({})
