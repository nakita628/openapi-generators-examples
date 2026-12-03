import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const FieldErrorSchema = v.pipe(
  v.partial(v.object({ field: v.string(), message: v.string() })),
  v.metadata({ ref: 'FieldError' }),
)

export type FieldError = v.InferOutput<typeof FieldErrorSchema>

export const ErrorSchema = v.pipe(
  v.object({
    type: v.pipe(
      v.string(),
      v.metadata({ examples: ['https://api.homer/errors/invalid_argument'] }),
    ),
    title: v.pipe(v.string(), v.metadata({ examples: ['Invalid argument'] })),
    status: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [400] })),
    detail: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['Field `from` must be <= `to`'] })),
    ),
    errors: v.optional(v.array(FieldErrorSchema)),
  }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const ErrorResponseSchema = v.pipe(
  v.object({ error: ErrorSchema }),
  v.metadata({ ref: 'ErrorResponse' }),
)

export type ErrorResponse = v.InferOutput<typeof ErrorResponseSchema>

export const PaginationSchema = v.pipe(
  v.partial(
    v.object({
      limit: v.pipe(v.number(), v.integer()),
      next_cursor: v.string(),
      prev_cursor: v.string(),
      total: v.pipe(v.number(), v.integer()),
      has_more: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'Pagination' }),
)

export type Pagination = v.InferOutput<typeof PaginationSchema>

export const MetaSchema = v.pipe(
  v.partial(
    v.object({
      request_id: v.string(),
      trace_id: v.string(),
      pagination: PaginationSchema,
      message: v.string(),
    }),
  ),
  v.metadata({ ref: 'Meta' }),
)

export type Meta = v.InferOutput<typeof MetaSchema>

export const IdResponseSchema = v.pipe(
  v.partial(v.object({ data: v.string(), meta: MetaSchema })),
  v.metadata({ ref: 'IdResponse' }),
)

export type IdResponse = v.InferOutput<typeof IdResponseSchema>

export const LoginRequestSchema = v.pipe(
  v.object({
    username: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
    password: v.pipe(
      v.string(),
      v.description(
        'User password (not the default bootstrap password unless configured explicitly)',
      ),
      v.metadata({ examples: ['your-password'] }),
    ),
  }),
  v.metadata({ ref: 'LoginRequest' }),
)

export type LoginRequest = v.InferOutput<typeof LoginRequestSchema>

export const LoginResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LoginResponse' }),
)

export type LoginResponse = v.InferOutput<typeof LoginResponseSchema>

export const OAuth2TokenExchangeSchema = v.pipe(
  v.object({ token: v.pipe(v.string(), v.metadata({ examples: ['token'] })) }),
  v.metadata({ ref: 'OAuth2TokenExchange' }),
)

export type OAuth2TokenExchange = v.InferOutput<typeof OAuth2TokenExchangeSchema>

export const AuthProvidersResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuthProvidersResponse' }),
)

export type AuthProvidersResponse = v.InferOutput<typeof AuthProvidersResponseSchema>

export const UserCreateSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'UserCreate' }),
)

export type UserCreate = v.InferOutput<typeof UserCreateSchema>

export const UserPatchSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserPatch' }),
)

export type UserPatch = v.InferOutput<typeof UserPatchSchema>

export const UserSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'User' }),
)

export type User = v.InferOutput<typeof UserSchema>

export const UserResponseSchema = v.pipe(
  v.partial(v.object({ data: UserSchema, meta: MetaSchema })),
  v.metadata({ ref: 'UserResponse' }),
)

export type UserResponse = v.InferOutput<typeof UserResponseSchema>

export const UserListResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(UserSchema) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'UserListResponse' }),
)

export type UserListResponse = v.InferOutput<typeof UserListResponseSchema>

export const UserProfileSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'UserProfile' }),
)

export type UserProfile = v.InferOutput<typeof UserProfileSchema>

export const UserProfileResponseSchema = v.pipe(
  v.partial(v.object({ data: UserProfileSchema, meta: MetaSchema })),
  v.metadata({ ref: 'UserProfileResponse' }),
)

export type UserProfileResponse = v.InferOutput<typeof UserProfileResponseSchema>

export const DashboardElementSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DashboardElement' }),
)

export type DashboardElement = v.InferOutput<typeof DashboardElementSchema>

export const UserSettingSchema = v.pipe(
  v.partial(
    v.object({
      category: v.string(),
      data: DashboardElementSchema,
      guid: v.string(),
      id: v.pipe(v.number(), v.integer()),
      param: v.string(),
      partid: v.pipe(v.number(), v.integer()),
      user_name: v.string(),
    }),
  ),
  v.metadata({ ref: 'UserSetting' }),
)

export type UserSetting = v.InferOutput<typeof UserSettingSchema>

export const UserSettingUpsertSchema = v.pipe(
  v.object({ category: v.optional(v.string()), param: v.string(), data: v.object({}) }),
  v.metadata({ ref: 'UserSettingUpsert' }),
)

export type UserSettingUpsert = v.InferOutput<typeof UserSettingUpsertSchema>

export const UserSettingListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ items: v.array(UserSettingSchema) })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'UserSettingListResponse' }),
)

export type UserSettingListResponse = v.InferOutput<typeof UserSettingListResponseSchema>

export const SearchObjectSchema = v.pipe(
  v.partial(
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
          timezone: v.partial(
            v.object({ value: v.pipe(v.number(), v.integer()), name: v.string() }),
          ),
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
  ),
  v.metadata({ ref: 'SearchObject' }),
)

export type SearchObject = v.InferOutput<typeof SearchObjectSchema>

export const CallSearchRequestSchema = SearchObjectSchema

export type CallSearchRequest = v.InferOutput<typeof CallSearchRequestSchema>

export const TransactionSessionRequestSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'TransactionSessionRequest' }),
)

export type TransactionSessionRequest = v.InferOutput<typeof TransactionSessionRequestSchema>

export const ProtocolHeaderSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ProtocolHeader' }),
)

export type ProtocolHeader = v.InferOutput<typeof ProtocolHeaderSchema>

export const DataHeaderSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DataHeader' }),
)

export type DataHeader = v.InferOutput<typeof DataHeaderSchema>

export const MessageSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      sid: v.string(),
      protocol_header: ProtocolHeaderSchema,
      data_header: DataHeaderSchema,
      raw: v.string(),
    }),
  ),
  v.metadata({ ref: 'Message' }),
)

export type Message = v.InferOutput<typeof MessageSchema>

export const CallElementSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CallElement' }),
)

export type CallElement = v.InferOutput<typeof CallElementSchema>

export const CallListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ items: v.array(CallElementSchema), keys: v.array(v.string()) })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'CallListResponse' }),
)

export type CallListResponse = v.InferOutput<typeof CallListResponseSchema>

export const MessageResponseSchema = v.pipe(
  v.partial(v.object({ data: MessageSchema, meta: MetaSchema })),
  v.metadata({ ref: 'MessageResponse' }),
)

export type MessageResponse = v.InferOutput<typeof MessageResponseSchema>

export const MessageListResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(MessageSchema) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'MessageListResponse' }),
)

export type MessageListResponse = v.InferOutput<typeof MessageListResponseSchema>

export const MessageDecodedSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MessageDecoded' }),
)

export type MessageDecoded = v.InferOutput<typeof MessageDecodedSchema>

export const MessageDecodedResponseSchema = v.pipe(
  v.partial(v.object({ data: MessageDecodedSchema, meta: MetaSchema })),
  v.metadata({ ref: 'MessageDecodedResponse' }),
)

export type MessageDecodedResponse = v.InferOutput<typeof MessageDecodedResponseSchema>

export const SearchTransactionRtpSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchTransactionRtp' }),
)

export type SearchTransactionRtp = v.InferOutput<typeof SearchTransactionRtpSchema>

export const SearchTransactionRtcpSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchTransactionRtcp' }),
)

export type SearchTransactionRtcp = v.InferOutput<typeof SearchTransactionRtcpSchema>

export const SearchTransactionRtpListSchema = v.pipe(
  v.partial(v.object({ data: v.array(SearchTransactionRtpSchema) })),
  v.metadata({ ref: 'SearchTransactionRtpList' }),
)

export type SearchTransactionRtpList = v.InferOutput<typeof SearchTransactionRtpListSchema>

export const SearchTransactionRtcpListSchema = v.pipe(
  v.partial(v.object({ data: v.array(SearchTransactionRtcpSchema) })),
  v.metadata({ ref: 'SearchTransactionRtcpList' }),
)

export type SearchTransactionRtcpList = v.InferOutput<typeof SearchTransactionRtcpListSchema>

export const SearchTransactionQosSchema = v.pipe(
  v.partial(
    v.object({
      rtcp: SearchTransactionRtcpListSchema,
      rtp: SearchTransactionRtpListSchema,
      vqrtcp: v.partial(v.object({ data: v.array(v.any()) })),
    }),
  ),
  v.metadata({ ref: 'SearchTransactionQos' }),
)

export type SearchTransactionQos = v.InferOutput<typeof SearchTransactionQosSchema>

export const SearchTransactionLogSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'SearchTransactionLog' }),
)

export type SearchTransactionLog = v.InferOutput<typeof SearchTransactionLogSchema>

export const QosResponseSchema = v.pipe(
  v.partial(v.object({ data: SearchTransactionQosSchema, meta: MetaSchema })),
  v.metadata({ ref: 'QosResponse' }),
)

export type QosResponse = v.InferOutput<typeof QosResponseSchema>

export const LogListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ items: v.array(SearchTransactionLogSchema) })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'LogListResponse' }),
)

export type LogListResponse = v.InferOutput<typeof LogListResponseSchema>

export const ExportRequestSchema = v.pipe(
  v.object({ type: v.picklist(['pcap', 'text']), query: v.object({}) }),
  v.metadata({ ref: 'ExportRequest' }),
)

export type ExportRequest = v.InferOutput<typeof ExportRequestSchema>

export const ExportResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ export_id: v.string(), status: v.string() })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'ExportResponse' }),
)

export type ExportResponse = v.InferOutput<typeof ExportResponseSchema>

export const ExportStatusResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(
        v.object({ export_id: v.string(), status: v.string(), download_url: v.string() }),
      ),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'ExportStatusResponse' }),
)

export type ExportStatusResponse = v.InferOutput<typeof ExportStatusResponseSchema>

export const ImportResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(
        v.object({
          inserted: v.pipe(v.number(), v.integer()),
          rejected: v.pipe(v.number(), v.integer()),
        }),
      ),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'ImportResponse' }),
)

export type ImportResponse = v.InferOutput<typeof ImportResponseSchema>

export const DashboardUpsertSchema = DashboardElementSchema

export type DashboardUpsert = v.InferOutput<typeof DashboardUpsertSchema>

export const DashboardResponseSchema = v.pipe(
  v.partial(v.object({ data: DashboardElementSchema, meta: MetaSchema })),
  v.metadata({ ref: 'DashboardResponse' }),
)

export type DashboardResponse = v.InferOutput<typeof DashboardResponseSchema>

export const DashboardListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ items: v.array(DashboardElementSchema) })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'DashboardListResponse' }),
)

export type DashboardListResponse = v.InferOutput<typeof DashboardListResponseSchema>

export const MappingSchemaSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MappingSchema' }),
)

export type MappingSchema = v.InferOutput<typeof MappingSchemaSchema>

export const MappingUpsertSchema = MappingSchemaSchema

export type MappingUpsert = v.InferOutput<typeof MappingUpsertSchema>

export const MappingResponseSchema = v.pipe(
  v.partial(v.object({ data: MappingSchemaSchema, meta: MetaSchema })),
  v.metadata({ ref: 'MappingResponse' }),
)

export type MappingResponse = v.InferOutput<typeof MappingResponseSchema>

export const MappingListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ items: v.array(MappingSchemaSchema) })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'MappingListResponse' }),
)

export type MappingListResponse = v.InferOutput<typeof MappingListResponseSchema>

export const SmartSearchFieldSchema = v.pipe(
  v.partial(v.object({ category: v.string(), name: v.string(), value: v.string() })),
  v.metadata({ ref: 'SmartSearchField' }),
)

export type SmartSearchField = v.InferOutput<typeof SmartSearchFieldSchema>

export const MappingFieldsResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ items: v.array(SmartSearchFieldSchema) })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'MappingFieldsResponse' }),
)

export type MappingFieldsResponse = v.InferOutput<typeof MappingFieldsResponseSchema>

export const HepsubSchemaSchema = v.pipe(
  v.partial(
    v.object({
      guid: v.string(),
      profile: v.string(),
      hepid: v.pipe(v.number(), v.integer()),
      hep_alias: v.string(),
      version: v.pipe(v.number(), v.integer()),
      mapping: v.object({}),
    }),
  ),
  v.metadata({ ref: 'HepsubSchema' }),
)

export type HepsubSchema = v.InferOutput<typeof HepsubSchemaSchema>

export const HepsubUpsertSchema = HepsubSchemaSchema

export type HepsubUpsert = v.InferOutput<typeof HepsubUpsertSchema>

export const HepsubResponseSchema = v.pipe(
  v.partial(v.object({ data: HepsubSchemaSchema, meta: MetaSchema })),
  v.metadata({ ref: 'HepsubResponse' }),
)

export type HepsubResponse = v.InferOutput<typeof HepsubResponseSchema>

export const HepsubListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ items: v.array(HepsubSchemaSchema) })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'HepsubListResponse' }),
)

export type HepsubListResponse = v.InferOutput<typeof HepsubListResponseSchema>

export const AliasStructSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AliasStruct' }),
)

export type AliasStruct = v.InferOutput<typeof AliasStructSchema>

export const AliasUpsertSchema = AliasStructSchema

export type AliasUpsert = v.InferOutput<typeof AliasUpsertSchema>

export const AliasListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ items: v.array(AliasStructSchema) })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'AliasListResponse' }),
)

export type AliasListResponse = v.InferOutput<typeof AliasListResponseSchema>

export const AuthTokenItemSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuthTokenItem' }),
)

export type AuthTokenItem = v.InferOutput<typeof AuthTokenItemSchema>

export const AuthTokenCreateSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AuthTokenCreate' }),
)

export type AuthTokenCreate = v.InferOutput<typeof AuthTokenCreateSchema>

export const AuthTokenUpdateSchema = AuthTokenCreateSchema

export type AuthTokenUpdate = v.InferOutput<typeof AuthTokenUpdateSchema>

export const AuthTokenCreateResponseSchema = v.pipe(
  v.partial(v.object({ data: v.partial(v.object({ token: v.string() })), meta: MetaSchema })),
  v.metadata({ ref: 'AuthTokenCreateResponse' }),
)

export type AuthTokenCreateResponse = v.InferOutput<typeof AuthTokenCreateResponseSchema>

export const AuthTokenResponseSchema = v.pipe(
  v.partial(v.object({ data: AuthTokenItemSchema, meta: MetaSchema })),
  v.metadata({ ref: 'AuthTokenResponse' }),
)

export type AuthTokenResponse = v.InferOutput<typeof AuthTokenResponseSchema>

export const AuthTokenListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ items: v.array(AuthTokenItemSchema) })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'AuthTokenListResponse' }),
)

export type AuthTokenListResponse = v.InferOutput<typeof AuthTokenListResponseSchema>

export const AgentSubSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'AgentSub' }),
)

export type AgentSub = v.InferOutput<typeof AgentSubSchema>

export const AgentSubUpsertSchema = AgentSubSchema

export type AgentSubUpsert = v.InferOutput<typeof AgentSubUpsertSchema>

export const AgentSubResponseSchema = v.pipe(
  v.partial(v.object({ data: AgentSubSchema, meta: MetaSchema })),
  v.metadata({ ref: 'AgentSubResponse' }),
)

export type AgentSubResponse = v.InferOutput<typeof AgentSubResponseSchema>

export const AgentSubListResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(AgentSubSchema) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'AgentSubListResponse' }),
)

export type AgentSubListResponse = v.InferOutput<typeof AgentSubListResponseSchema>

export const AgentTypeListResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'AgentTypeListResponse' }),
)

export type AgentTypeListResponse = v.InferOutput<typeof AgentTypeListResponseSchema>

export const AgentSearchRequestSchema = v.pipe(
  v.partial(v.object({ guid: v.string(), type: v.string() })),
  v.metadata({ ref: 'AgentSearchRequest' }),
)

export type AgentSearchRequest = v.InferOutput<typeof AgentSearchRequestSchema>

export const NodeSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Node' }),
)

export type Node = v.InferOutput<typeof NodeSchema>

export const NodeListResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(NodeSchema) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'NodeListResponse' }),
)

export type NodeListResponse = v.InferOutput<typeof NodeListResponseSchema>

export const ModulesStatusResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ModulesStatusResponse' }),
)

export type ModulesStatusResponse = v.InferOutput<typeof ModulesStatusResponseSchema>

export const StatisticQuerySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'StatisticQuery' }),
)

export type StatisticQuery = v.InferOutput<typeof StatisticQuerySchema>

export const StatisticResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.object({}), total: v.pipe(v.number(), v.integer()), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'StatisticResponse' }),
)

export type StatisticResponse = v.InferOutput<typeof StatisticResponseSchema>

export const StatisticDbResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.object({}),
      status: v.string(),
      total: v.pipe(v.number(), v.integer()),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'StatisticDbResponse' }),
)

export type StatisticDbResponse = v.InferOutput<typeof StatisticDbResponseSchema>

export const StatisticMeasurementsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'StatisticMeasurementsResponse' }),
)

export type StatisticMeasurementsResponse = v.InferOutput<
  typeof StatisticMeasurementsResponseSchema
>

export const StatisticMetricsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'StatisticMetricsResponse' }),
)

export type StatisticMetricsResponse = v.InferOutput<typeof StatisticMetricsResponseSchema>

export const StatisticTagsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'StatisticTagsResponse' }),
)

export type StatisticTagsResponse = v.InferOutput<typeof StatisticTagsResponseSchema>

export const LokiLabelsResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'LokiLabelsResponse' }),
)

export type LokiLabelsResponse = v.InferOutput<typeof LokiLabelsResponseSchema>

export const LokiValuesResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(v.string()) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'LokiValuesResponse' }),
)

export type LokiValuesResponse = v.InferOutput<typeof LokiValuesResponseSchema>

export const LokiQuerySchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LokiQuery' }),
)

export type LokiQuery = v.InferOutput<typeof LokiQuerySchema>

export const LokiQueryResponseSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'LokiQueryResponse' }),
)

export type LokiQueryResponse = v.InferOutput<typeof LokiQueryResponseSchema>

export const GrafanaStatusResponseSchema = v.pipe(
  v.partial(v.object({ data: v.object({}), meta: MetaSchema })),
  v.metadata({ ref: 'GrafanaStatusResponse' }),
)

export type GrafanaStatusResponse = v.InferOutput<typeof GrafanaStatusResponseSchema>

export const GrafanaFoldersResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(v.object({})) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'GrafanaFoldersResponse' }),
)

export type GrafanaFoldersResponse = v.InferOutput<typeof GrafanaFoldersResponseSchema>

export const GrafanaDashboardResponseSchema = v.pipe(
  v.partial(v.object({ data: v.object({}), meta: MetaSchema })),
  v.metadata({ ref: 'GrafanaDashboardResponse' }),
)

export type GrafanaDashboardResponse = v.InferOutput<typeof GrafanaDashboardResponseSchema>

export const GlobalSettingUpsertSchema = v.pipe(
  v.object({
    guid: v.optional(v.string()),
    partid: v.optional(v.pipe(v.number(), v.integer())),
    category: v.string(),
    param: v.optional(v.string()),
    data: v.optional(v.object({})),
  }),
  v.metadata({ ref: 'GlobalSettingUpsert' }),
)

export type GlobalSettingUpsert = v.InferOutput<typeof GlobalSettingUpsertSchema>

export const GlobalSettingSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.number(), v.integer()),
      guid: v.string(),
      partid: v.pipe(v.number(), v.integer()),
      category: v.string(),
      param: v.string(),
      data: v.object({}),
    }),
  ),
  v.metadata({ ref: 'GlobalSetting' }),
)

export type GlobalSetting = v.InferOutput<typeof GlobalSettingSchema>

export const GlobalSettingListResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: v.partial(v.object({ items: v.array(GlobalSettingSchema) })),
      meta: MetaSchema,
    }),
  ),
  v.metadata({ ref: 'GlobalSettingListResponse' }),
)

export type GlobalSettingListResponse = v.InferOutput<typeof GlobalSettingListResponseSchema>

export const GlobalSettingResponseSchema = v.pipe(
  v.partial(v.object({ data: GlobalSettingSchema, meta: MetaSchema })),
  v.metadata({ ref: 'GlobalSettingResponse' }),
)

export type GlobalSettingResponse = v.InferOutput<typeof GlobalSettingResponseSchema>

export const HepScriptUpsertSchema = v.pipe(
  v.partial(
    v.object({
      guid: v.string(),
      profile: v.string(),
      hep_alias: v.string(),
      type: v.string(),
      hepid: v.pipe(v.number(), v.integer()),
      status: v.boolean(),
      script: v.string(),
    }),
  ),
  v.metadata({ ref: 'HepScriptUpsert' }),
)

export type HepScriptUpsert = v.InferOutput<typeof HepScriptUpsertSchema>

export const HepScriptSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'HepScript' }),
)

export type HepScript = v.InferOutput<typeof HepScriptSchema>

export const HepScriptListResponseSchema = v.pipe(
  v.partial(
    v.object({ data: v.partial(v.object({ items: v.array(HepScriptSchema) })), meta: MetaSchema }),
  ),
  v.metadata({ ref: 'HepScriptListResponse' }),
)

export type HepScriptListResponse = v.InferOutput<typeof HepScriptListResponseSchema>

export const HepScriptResponseSchema = v.pipe(
  v.partial(v.object({ data: HepScriptSchema, meta: MetaSchema })),
  v.metadata({ ref: 'HepScriptResponse' }),
)

export type HepScriptResponse = v.InferOutput<typeof HepScriptResponseSchema>

export const UserIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(
      /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
    ),
  ),
)
export const SessionIdParamsSchema = resolver(v.string())
export const ProviderParamsSchema = resolver(v.string())
export const MessageIdParamsSchema = resolver(v.string())
export const ExportIdParamsSchema = resolver(v.string())
export const DashboardIdParamsSchema = resolver(v.string())
export const MappingIdParamsSchema = resolver(v.string())
export const HepsubIdParamsSchema = resolver(v.string())
export const AliasIdParamsSchema = resolver(v.string())
export const AuthTokenIdParamsSchema = resolver(v.string())
export const AgentSubIdParamsSchema = resolver(v.string())
export const CategoryParamsSchema = resolver(v.string())
export const FromParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const ToParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?\d+$/),
    v.transform((input) => BigInt(input)),
    v.minValue(-9223372036854775808n),
    v.maxValue(9223372036854775807n),
  ),
)
export const PageLimitParamsSchema = resolver(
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
)
export const PageCursorParamsSchema = resolver(v.string())
export const SortParamsSchema = resolver(v.string())
export const SearchParamsSchema = resolver(v.string())
export const FilterTransactionIdParamsSchema = resolver(v.string())
export const FilterSrcIpParamsSchema = resolver(v.string())
export const FilterDstIpParamsSchema = resolver(v.string())
export const FilterProtocolParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const FilterMethodParamsSchema = resolver(v.string())
export const FilterUsernameParamsSchema = resolver(v.string())
export const FilterEmailParamsSchema = resolver(v.string())
export const FilterUserGroupParamsSchema = resolver(v.string())
export const FilterEnabledParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const FilterAliasParamsSchema = resolver(v.string())
export const FilterIpParamsSchema = resolver(v.string())
export const FilterCaptureIdParamsSchema = resolver(v.string())
export const FilterMappingProfileParamsSchema = resolver(v.string())
export const FilterHepIdParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^-?(?:0|[1-9]\d*)$/),
    v.metadata({ type: 'integer' }),
    v.transform((input) => Number(input)),
    v.number(),
    v.safeInteger(),
  ),
)
export const FilterHepAliasParamsSchema = resolver(v.string())
export const FilterTokenNameParamsSchema = resolver(v.string())
export const FilterTokenActiveParamsSchema = resolver(
  v.pipe(
    v.string(),
    v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
  ),
)
export const FilterAgentTypeParamsSchema = resolver(v.string())
export const FilterAgentNodeParamsSchema = resolver(v.string())
export const LimitParamsSchema = resolver(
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
)
export const CursorParamsSchema = resolver(v.string())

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
