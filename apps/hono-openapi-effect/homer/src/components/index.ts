import { resolver } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const FieldErrorSchema = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'FieldError' })

export type FieldError = Schema.Schema.Type<typeof FieldErrorSchema>

export const ErrorSchema = Schema.Struct({
  type: Schema.String.annotate({
    jsonSchemaExamples: ['https://api.homer/errors/invalid_argument'],
  }),
  title: Schema.String.annotate({ jsonSchemaExamples: ['Invalid argument'] }),
  status: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [400] }),
  detail: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Field `from` must be <= `to`'] }),
  ),
  errors: Schema.optionalKey(Schema.Array(FieldErrorSchema)),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const ErrorResponseSchema = Schema.Struct({ error: ErrorSchema }).annotate({
  identifier: 'ErrorResponse',
})

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>

export const PaginationSchema = Schema.Struct({
  limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  next_cursor: Schema.optionalKey(Schema.String),
  prev_cursor: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  has_more: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'Pagination' })

export type Pagination = Schema.Schema.Type<typeof PaginationSchema>

export const MetaSchema = Schema.Struct({
  request_id: Schema.optionalKey(Schema.String),
  trace_id: Schema.optionalKey(Schema.String),
  pagination: Schema.optionalKey(PaginationSchema),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Meta' })

export type Meta = Schema.Schema.Type<typeof MetaSchema>

export const IdResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.String),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'IdResponse' })

export type IdResponse = Schema.Schema.Type<typeof IdResponseSchema>

export const LoginRequestSchema = Schema.Struct({
  username: Schema.String.annotate({ jsonSchemaExamples: ['admin'] }),
  password: Schema.String.annotate({
    description: 'User password (not the default bootstrap password unless configured explicitly)',
    jsonSchemaExamples: ['your-password'],
  }),
}).annotate({ identifier: 'LoginRequest' })

export type LoginRequest = Schema.Schema.Type<typeof LoginRequestSchema>

export const LoginResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      token: Schema.optionalKey(Schema.String.annotate({ description: 'JWT token' })),
      scope: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['b9f6q23a-0bde-41ce-cd36-da3dbc17ea12'] }),
      ),
      user: Schema.optionalKey(Schema.Struct({ admin: Schema.optionalKey(Schema.Boolean) })),
    }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'LoginResponse' })

export type LoginResponse = Schema.Schema.Type<typeof LoginResponseSchema>

export const OAuth2TokenExchangeSchema = Schema.Struct({
  token: Schema.String.annotate({ jsonSchemaExamples: ['token'] }),
}).annotate({ identifier: 'OAuth2TokenExchange' })

export type OAuth2TokenExchange = Schema.Schema.Type<typeof OAuth2TokenExchangeSchema>

export const AuthProvidersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      internal: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(Schema.Boolean),
          name: Schema.optionalKey(Schema.String),
          position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          type: Schema.optionalKey(Schema.String),
        }),
      ),
      oauth2: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            enable: Schema.optionalKey(Schema.Boolean),
            name: Schema.optionalKey(Schema.String),
            position: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            provider_image: Schema.optionalKey(Schema.String),
            provider_name: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.String),
            url: Schema.optionalKey(Schema.String),
            auto_redirect: Schema.optionalKey(Schema.Boolean),
          }),
        )
          .check(Schema.isMaxLength(1))
          .annotate({
            description:
              'At most one OAuth2 provider; coordinator config uses a single oauth2_provider object.',
          }),
      ),
    }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'AuthProvidersResponse' })

export type AuthProvidersResponse = Schema.Schema.Type<typeof AuthProvidersResponseSchema>

export const UserCreateSchema = Schema.Struct({
  username: Schema.String,
  partid: Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [10] }),
  email: Schema.String,
  password: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name (stored as users.full_name)' }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  firstname: Schema.String,
  lastname: Schema.String,
  department: Schema.String,
  user_group: Schema.String,
}).annotate({ identifier: 'UserCreate' })

export type UserCreate = Schema.Schema.Type<typeof UserCreateSchema>

export const UserPatchSchema = Schema.Struct({
  partid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  email: Schema.optionalKey(Schema.String),
  password: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.annotate({ description: 'Display name (users.full_name)' }),
  ),
  enabled: Schema.optionalKey(Schema.Boolean),
  firstname: Schema.optionalKey(Schema.String),
  lastname: Schema.optionalKey(Schema.String),
  department: Schema.optionalKey(Schema.String),
  user_group: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UserPatch' })

export type UserPatch = Schema.Schema.Type<typeof UserPatchSchema>

export const UserSchema = Schema.Struct({
  guid: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['e71771a2-1ea0-498f-8d27-391713e10664'] }),
  ),
  username: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String.annotate({ description: 'Display name' })),
  partid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  email: Schema.optionalKey(Schema.String),
  enabled: Schema.optionalKey(Schema.Boolean),
  firstname: Schema.optionalKey(Schema.String),
  lastname: Schema.optionalKey(Schema.String),
  department: Schema.optionalKey(Schema.String),
  user_group: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'User' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UserSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'UserResponse' })

export type UserResponse = Schema.Schema.Type<typeof UserResponseSchema>

export const UserListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ items: Schema.optionalKey(Schema.Array(UserSchema)) })),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'UserListResponse' })

export type UserListResponse = Schema.Schema.Type<typeof UserListResponseSchema>

export const UserProfileSchema = Schema.Struct({
  guid: Schema.optionalKey(Schema.String),
  username: Schema.optionalKey(Schema.String),
  display_name: Schema.optionalKey(Schema.String),
  avatar: Schema.optionalKey(Schema.String),
  group: Schema.optionalKey(Schema.String),
  admin: Schema.optionalKey(Schema.Boolean),
  external_auth: Schema.optionalKey(Schema.Boolean),
  external_profile: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UserProfile' })

export type UserProfile = Schema.Schema.Type<typeof UserProfileSchema>

export const UserProfileResponseSchema = Schema.Struct({
  data: Schema.optionalKey(UserProfileSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'UserProfileResponse' })

export type UserProfileResponse = Schema.Schema.Type<typeof UserProfileResponseSchema>

export const DashboardElementSchema = Schema.Struct({
  cssclass: Schema.optionalKey(Schema.String),
  href: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  owner: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  param: Schema.optionalKey(Schema.String),
  shared: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  weight: Schema.optionalKey(Schema.Number),
}).annotate({ identifier: 'DashboardElement' })

export type DashboardElement = Schema.Schema.Type<typeof DashboardElementSchema>

export const UserSettingSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(DashboardElementSchema),
  guid: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  param: Schema.optionalKey(Schema.String),
  partid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  user_name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'UserSetting' })

export type UserSetting = Schema.Schema.Type<typeof UserSettingSchema>

export const UserSettingUpsertSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  param: Schema.String,
  data: Schema.Struct({}),
}).annotate({ identifier: 'UserSettingUpsert' })

export type UserSettingUpsert = Schema.Schema.Type<typeof UserSettingUpsertSchema>

export const UserSettingListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(UserSettingSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'UserSettingListResponse' })

export type UserSettingListResponse = Schema.Schema.Type<typeof UserSettingListResponseSchema>

export const SearchObjectSchema = Schema.Struct({
  filter: Schema.optionalKey(
    Schema.Struct({
      proto_type: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Protocol type (e.g. 1 for SIP)',
        }),
      ),
      event_type: Schema.optionalKey(
        Schema.Literals(['call', 'registration', 'rtp', 'rtcp', 'log']).annotate({
          description: 'Transaction/event type',
        }),
      ),
      method: Schema.optionalKey(Schema.String),
      call_id: Schema.optionalKey(Schema.String),
      ruri_user: Schema.optionalKey(Schema.String),
      from_user: Schema.optionalKey(Schema.String),
      to_user: Schema.optionalKey(Schema.String),
      user_agent: Schema.optionalKey(Schema.String),
      src_ip: Schema.optionalKey(Schema.String),
      dst_ip: Schema.optionalKey(Schema.String),
      src_port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      dst_port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      capture_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      node: Schema.optionalKey(Schema.String),
    }),
  ),
  param: Schema.optionalKey(
    Schema.Struct({
      transaction: Schema.optionalKey(Schema.Struct({})),
      limit: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [200] }),
      ),
      search: Schema.optionalKey(Schema.Unknown),
      orlogic: Schema.optionalKey(Schema.Boolean),
      whitelist: Schema.optionalKey(Schema.Array(Schema.String)),
      location: Schema.optionalKey(
        Schema.Struct({ node: Schema.optionalKey(Schema.Array(Schema.String)) }),
      ),
      timezone: Schema.optionalKey(
        Schema.Struct({
          value: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Unix epoch milliseconds (UTC).' }),
      ),
      to: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Unix epoch milliseconds (UTC).' }),
      ),
    }),
  ),
}).annotate({ identifier: 'SearchObject' })

export type SearchObject = Schema.Schema.Type<typeof SearchObjectSchema>

export const CallSearchRequestSchema = SearchObjectSchema

export type CallSearchRequest = Schema.Schema.Type<typeof CallSearchRequestSchema>

export const TransactionSessionRequestSchema = Schema.Struct({
  session_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'Session identifier to lookup messages/logs/QoS.' }),
  ),
  session_ids: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(Schema.isMaxLength(50))
      .annotate({
        description: 'Multiple Call-IDs (OR filter; B2B leg matching where applicable).',
      }),
  ),
  proto_type: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ description: 'HEP protocol type (default 1).' }),
  ),
  event_type: Schema.optionalKey(
    Schema.String.annotate({ description: 'Event type (call, registration, default).' }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
      to: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          ),
      ),
    }).annotate({ description: 'Optional millisecond UTC window (from/to).' }),
  ),
  whitelist: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        'IPs to exclude from PCAP/text export only (legacy Homer 7 field name; not an allow-list). A row is omitted when src_ip or dst_ip equals any listed address. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
      jsonSchemaExamples: [['10.0.0.1', '192.168.0.1']],
    }),
  ),
  correlate: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      'PCAP/text export only. When true, also export the call legs that the call flow correlates with the requested session id(s) (B2BUA / X-CID, via the enabled correlation script for the proto_type/event_type), instead of only the requested ids. Skipped for event_type "all"; falls back to the requested ids if correlation is unavailable or fails. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
  }),
})
  .annotate({
    description:
      'Use session_id for one Call-ID, or session_ids (non-empty, max 50) for an OR filter across sessions. When session_ids is set it takes precedence over session_id. Supported on messages, qos, logs, callinfo, events, sub, hepsub, and export endpoints; responses include session_id on rows for grouping. For SIP call (proto_type=1, event_type=call), POST /transactions/callinfo returns one summary object per Call-ID (ringing_seconds, call_duration_seconds, codecs, UAC/UAS, setup delays, status, from_party, ruri_party, methods_distribution for the legacy methods chart, etc.).\n',
  })
  .annotate({ identifier: 'TransactionSessionRequest' })

export type TransactionSessionRequest = Schema.Schema.Type<typeof TransactionSessionRequestSchema>

export const ProtocolHeaderSchema = Schema.Struct({
  dst_ip: Schema.optionalKey(Schema.String),
  src_ip: Schema.optionalKey(Schema.String),
  dst_port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  src_port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  protocol: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  capture_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  capture_pass: Schema.optionalKey(Schema.String),
  payload_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  time_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  time_useconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  protocol_family: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'ProtocolHeader' })

export type ProtocolHeader = Schema.Schema.Type<typeof ProtocolHeaderSchema>

export const DataHeaderSchema = Schema.Struct({
  call_id: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  to_tag: Schema.optionalKey(Schema.String),
  to_user: Schema.optionalKey(Schema.String),
  from_tag: Schema.optionalKey(Schema.String),
  pid_user: Schema.optionalKey(Schema.String),
  auth_user: Schema.optionalKey(Schema.String),
  from_user: Schema.optionalKey(Schema.String),
  ruri_user: Schema.optionalKey(Schema.String),
  user_agent: Schema.optionalKey(Schema.String),
  ruri_domain: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'DataHeader' })

export type DataHeader = Schema.Schema.Type<typeof DataHeaderSchema>

export const MessageSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sid: Schema.optionalKey(Schema.String),
  protocol_header: Schema.optionalKey(ProtocolHeaderSchema),
  data_header: Schema.optionalKey(DataHeaderSchema),
  raw: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Message' })

export type Message = Schema.Schema.Type<typeof MessageSchema>

export const CallElementSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number),
  sid: Schema.optionalKey(Schema.String),
  dst_host: Schema.optionalKey(Schema.String),
  src_host: Schema.optionalKey(Schema.String),
  dst_id: Schema.optionalKey(Schema.String),
  src_id: Schema.optionalKey(Schema.String),
  src_ip: Schema.optionalKey(Schema.String),
  dst_ip: Schema.optionalKey(Schema.String),
  src_port: Schema.optionalKey(Schema.Number),
  dst_port: Schema.optionalKey(Schema.Number),
  alias_src: Schema.optionalKey(Schema.String),
  alias_dst: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(Schema.String),
  method_text: Schema.optionalKey(Schema.String),
  create_date: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  protocol: Schema.optionalKey(Schema.Number),
  msg_color: Schema.optionalKey(Schema.String),
  table: Schema.optionalKey(Schema.String),
  ruri_user: Schema.optionalKey(Schema.String),
  destination: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  micro_ts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
  storage_lake: Schema.optionalKey(Schema.String),
  storage_volume: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'CallElement' })

export type CallElement = Schema.Schema.Type<typeof CallElementSchema>

export const CallListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      items: Schema.optionalKey(Schema.Array(CallElementSchema)),
      keys: Schema.optionalKey(Schema.Array(Schema.String)),
    }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'CallListResponse' })

export type CallListResponse = Schema.Schema.Type<typeof CallListResponseSchema>

export const MessageResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MessageSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'MessageResponse' })

export type MessageResponse = Schema.Schema.Type<typeof MessageResponseSchema>

export const MessageListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(MessageSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'MessageListResponse' })

export type MessageListResponse = Schema.Schema.Type<typeof MessageListResponseSchema>

export const MessageDecodedSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(Schema.Struct({}))),
  isup: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'ITU-T Q.763 decode of an application/isup SIP body, when the message is SIP-I.',
    }),
  ),
  shark: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'tshark -T json dissection when coordinator.decoder_shark.active is true.',
    }),
  ),
  shark_error: Schema.optionalKey(
    Schema.String.annotate({
      description: 'tshark failure. The rest of the decode is still returned.',
    }),
  ),
}).annotate({ identifier: 'MessageDecoded' })

export type MessageDecoded = Schema.Schema.Type<typeof MessageDecodedSchema>

export const MessageDecodedResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MessageDecodedSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'MessageDecodedResponse' })

export type MessageDecodedResponse = Schema.Schema.Type<typeof MessageDecodedResponseSchema>

export const SearchTransactionRtpSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number),
  sid: Schema.optionalKey(Schema.String),
  dst_ip: Schema.optionalKey(Schema.String),
  src_ip: Schema.optionalKey(Schema.String),
  dst_port: Schema.optionalKey(Schema.Number),
  src_port: Schema.optionalKey(Schema.Number),
  payload_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  micro_ts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'SearchTransactionRtp' })

export type SearchTransactionRtp = Schema.Schema.Type<typeof SearchTransactionRtpSchema>

export const SearchTransactionRtcpSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number),
  sid: Schema.optionalKey(Schema.String),
  dst_ip: Schema.optionalKey(Schema.String),
  src_ip: Schema.optionalKey(Schema.String),
  dst_port: Schema.optionalKey(Schema.Number),
  src_port: Schema.optionalKey(Schema.Number),
  payload_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  micro_ts: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      ),
  ),
}).annotate({ identifier: 'SearchTransactionRtcp' })

export type SearchTransactionRtcp = Schema.Schema.Type<typeof SearchTransactionRtcpSchema>

export const SearchTransactionRtpListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SearchTransactionRtpSchema)),
}).annotate({ identifier: 'SearchTransactionRtpList' })

export type SearchTransactionRtpList = Schema.Schema.Type<typeof SearchTransactionRtpListSchema>

export const SearchTransactionRtcpListSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Array(SearchTransactionRtcpSchema)),
}).annotate({ identifier: 'SearchTransactionRtcpList' })

export type SearchTransactionRtcpList = Schema.Schema.Type<typeof SearchTransactionRtcpListSchema>

export const SearchTransactionQosSchema = Schema.Struct({
  rtcp: Schema.optionalKey(SearchTransactionRtcpListSchema),
  rtp: Schema.optionalKey(SearchTransactionRtpListSchema),
  vqrtcp: Schema.optionalKey(
    Schema.Struct({ data: Schema.optionalKey(Schema.Array(Schema.Unknown)) }),
  ),
}).annotate({ identifier: 'SearchTransactionQos' })

export type SearchTransactionQos = Schema.Schema.Type<typeof SearchTransactionQosSchema>

export const SearchTransactionLogSchema = Schema.Struct({
  capture_id: Schema.optionalKey(Schema.String),
  capture_pass: Schema.optionalKey(Schema.String),
  correlation_id: Schema.optionalKey(Schema.String),
  create_date: Schema.optionalKey(Schema.String),
  dbnode: Schema.optionalKey(Schema.String),
  dst_ip: Schema.optionalKey(Schema.String),
  src_ip: Schema.optionalKey(Schema.String),
  dst_port: Schema.optionalKey(Schema.Number),
  src_port: Schema.optionalKey(Schema.Number),
  id: Schema.optionalKey(Schema.Number),
  payload_type: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  profile: Schema.optionalKey(Schema.String),
  proto: Schema.optionalKey(Schema.String),
  protocol: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  protocol_family: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  raw: Schema.optionalKey(Schema.String),
  sid: Schema.optionalKey(Schema.String),
  time_seconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  time_useconds: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  node: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'SearchTransactionLog' })

export type SearchTransactionLog = Schema.Schema.Type<typeof SearchTransactionLogSchema>

export const QosResponseSchema = Schema.Struct({
  data: Schema.optionalKey(SearchTransactionQosSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'QosResponse' })

export type QosResponse = Schema.Schema.Type<typeof QosResponseSchema>

export const LogListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(SearchTransactionLogSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'LogListResponse' })

export type LogListResponse = Schema.Schema.Type<typeof LogListResponseSchema>

export const ExportRequestSchema = Schema.Struct({
  type: Schema.Literals(['pcap', 'text']),
  query: Schema.Struct({}),
}).annotate({ identifier: 'ExportRequest' })

export type ExportRequest = Schema.Schema.Type<typeof ExportRequestSchema>

export const ExportResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      export_id: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
    }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'ExportResponse' })

export type ExportResponse = Schema.Schema.Type<typeof ExportResponseSchema>

export const ExportStatusResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      export_id: Schema.optionalKey(Schema.String),
      status: Schema.optionalKey(Schema.String),
      download_url: Schema.optionalKey(Schema.String),
    }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'ExportStatusResponse' })

export type ExportStatusResponse = Schema.Schema.Type<typeof ExportStatusResponseSchema>

export const ImportResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      inserted: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      rejected: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'ImportResponse' })

export type ImportResponse = Schema.Schema.Type<typeof ImportResponseSchema>

export const DashboardUpsertSchema = DashboardElementSchema

export type DashboardUpsert = Schema.Schema.Type<typeof DashboardUpsertSchema>

export const DashboardResponseSchema = Schema.Struct({
  data: Schema.optionalKey(DashboardElementSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'DashboardResponse' })

export type DashboardResponse = Schema.Schema.Type<typeof DashboardResponseSchema>

export const DashboardListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(DashboardElementSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'DashboardListResponse' })

export type DashboardListResponse = Schema.Schema.Type<typeof DashboardListResponseSchema>

export const MappingSchemaSchema = Schema.Struct({
  guid: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(Schema.String),
  hepid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hep_alias: Schema.optionalKey(Schema.String),
  partid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  retention: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  partition_step: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  create_index: Schema.optionalKey(Schema.Struct({})),
  create_table: Schema.optionalKey(Schema.String),
  correlation_mapping: Schema.optionalKey(Schema.Struct({})),
  fields_mapping: Schema.optionalKey(Schema.Struct({})),
  fields_settings: Schema.optionalKey(Schema.Struct({})),
  schema_mapping: Schema.optionalKey(Schema.Struct({})),
  schema_settings: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'MappingSchema' })

export type MappingSchema = Schema.Schema.Type<typeof MappingSchemaSchema>

export const MappingUpsertSchema = MappingSchemaSchema

export type MappingUpsert = Schema.Schema.Type<typeof MappingUpsertSchema>

export const MappingResponseSchema = Schema.Struct({
  data: Schema.optionalKey(MappingSchemaSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'MappingResponse' })

export type MappingResponse = Schema.Schema.Type<typeof MappingResponseSchema>

export const MappingListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(MappingSchemaSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'MappingListResponse' })

export type MappingListResponse = Schema.Schema.Type<typeof MappingListResponseSchema>

export const SmartSearchFieldSchema = Schema.Struct({
  category: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'SmartSearchField' })

export type SmartSearchField = Schema.Schema.Type<typeof SmartSearchFieldSchema>

export const MappingFieldsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(SmartSearchFieldSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'MappingFieldsResponse' })

export type MappingFieldsResponse = Schema.Schema.Type<typeof MappingFieldsResponseSchema>

export const HepsubSchemaSchema = Schema.Struct({
  guid: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(Schema.String),
  hepid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  hep_alias: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mapping: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'HepsubSchema' })

export type HepsubSchema = Schema.Schema.Type<typeof HepsubSchemaSchema>

export const HepsubUpsertSchema = HepsubSchemaSchema

export type HepsubUpsert = Schema.Schema.Type<typeof HepsubUpsertSchema>

export const HepsubResponseSchema = Schema.Struct({
  data: Schema.optionalKey(HepsubSchemaSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'HepsubResponse' })

export type HepsubResponse = Schema.Schema.Type<typeof HepsubResponseSchema>

export const HepsubListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(HepsubSchemaSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'HepsubListResponse' })

export type HepsubListResponse = Schema.Schema.Type<typeof HepsubListResponseSchema>

export const AliasStructSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  guid: Schema.optionalKey(Schema.String),
  alias: Schema.optionalKey(Schema.String),
  ip: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  mask: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  capture_id: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Boolean),
  custom_image: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Optional image URL shown with this alias in the UI / enriched rows',
    }),
  ),
  tag1: Schema.optionalKey(
    Schema.String.annotate({ description: 'Free-form tag (e.g. device type)' }),
  ),
  tag2: Schema.optionalKey(Schema.String.annotate({ description: 'Free-form tag (e.g. OS)' })),
  tag3: Schema.optionalKey(Schema.String),
  tag4: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AliasStruct' })

export type AliasStruct = Schema.Schema.Type<typeof AliasStructSchema>

export const AliasUpsertSchema = AliasStructSchema

export type AliasUpsert = Schema.Schema.Type<typeof AliasUpsertSchema>

export const AliasListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(AliasStructSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'AliasListResponse' })

export type AliasListResponse = Schema.Schema.Type<typeof AliasListResponseSchema>

export const AuthTokenItemSchema = Schema.Struct({
  guid: Schema.optionalKey(Schema.String),
  creator_guid: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  user_object: Schema.optionalKey(
    Schema.Struct({
      username: Schema.optionalKey(Schema.String),
      firstname: Schema.optionalKey(Schema.String),
      lastname: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      user_group: Schema.optionalKey(Schema.String),
      id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      partid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    }),
  ),
  ip_address: Schema.optionalKey(Schema.String),
  create_date: Schema.optionalKey(Schema.String),
  lastusage_date: Schema.optionalKey(Schema.String),
  expire_date: Schema.optionalKey(Schema.String),
  usage_calls: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  limit_calls: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  active: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AuthTokenItem' })

export type AuthTokenItem = Schema.Schema.Type<typeof AuthTokenItemSchema>

export const AuthTokenCreateSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  expire_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  limit_calls: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  active: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'AuthTokenCreate' })

export type AuthTokenCreate = Schema.Schema.Type<typeof AuthTokenCreateSchema>

export const AuthTokenUpdateSchema = AuthTokenCreateSchema

export type AuthTokenUpdate = Schema.Schema.Type<typeof AuthTokenUpdateSchema>

export const AuthTokenCreateResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ token: Schema.optionalKey(Schema.String) })),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'AuthTokenCreateResponse' })

export type AuthTokenCreateResponse = Schema.Schema.Type<typeof AuthTokenCreateResponseSchema>

export const AuthTokenResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AuthTokenItemSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'AuthTokenResponse' })

export type AuthTokenResponse = Schema.Schema.Type<typeof AuthTokenResponseSchema>

export const AuthTokenListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(AuthTokenItemSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'AuthTokenListResponse' })

export type AuthTokenListResponse = Schema.Schema.Type<typeof AuthTokenListResponseSchema>

export const AgentSubSchema = Schema.Struct({
  uuid: Schema.optionalKey(Schema.String),
  gid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  host: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  protocol: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  node: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  create_date: Schema.optionalKey(Schema.String),
  expire_date: Schema.optionalKey(Schema.String),
  active: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'AgentSub' })

export type AgentSub = Schema.Schema.Type<typeof AgentSubSchema>

export const AgentSubUpsertSchema = AgentSubSchema

export type AgentSubUpsert = Schema.Schema.Type<typeof AgentSubUpsertSchema>

export const AgentSubResponseSchema = Schema.Struct({
  data: Schema.optionalKey(AgentSubSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'AgentSubResponse' })

export type AgentSubResponse = Schema.Schema.Type<typeof AgentSubResponseSchema>

export const AgentSubListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(AgentSubSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'AgentSubListResponse' })

export type AgentSubListResponse = Schema.Schema.Type<typeof AgentSubListResponseSchema>

export const AgentTypeListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'AgentTypeListResponse' })

export type AgentTypeListResponse = Schema.Schema.Type<typeof AgentTypeListResponseSchema>

export const AgentSearchRequestSchema = Schema.Struct({
  guid: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'AgentSearchRequest' })

export type AgentSearchRequest = Schema.Schema.Type<typeof AgentSearchRequestSchema>

export const NodeSchema = Schema.Struct({
  arhive: Schema.optionalKey(Schema.Boolean),
  db_archive: Schema.optionalKey(Schema.String),
  db_name: Schema.optionalKey(Schema.String),
  host: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  node: Schema.optionalKey(Schema.String),
  online: Schema.optionalKey(Schema.Boolean),
  primary: Schema.optionalKey(Schema.Boolean),
  table_prefix: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'Node' })

export type Node = Schema.Schema.Type<typeof NodeSchema>

export const NodeListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({ items: Schema.optionalKey(Schema.Array(NodeSchema)) })),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'NodeListResponse' })

export type NodeListResponse = Schema.Schema.Type<typeof NodeListResponseSchema>

export const ModulesStatusResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      loki: Schema.optionalKey(
        Schema.Struct({
          enable: Schema.optionalKey(Schema.Boolean),
          template: Schema.optionalKey(Schema.String),
          external_url: Schema.optionalKey(Schema.String),
        }),
      ),
    }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'ModulesStatusResponse' })

export type ModulesStatusResponse = Schema.Schema.Type<typeof ModulesStatusResponseSchema>

export const StatisticQuerySchema = Schema.Struct({
  param: Schema.optionalKey(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      precision: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      query: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            main: Schema.optionalKey(Schema.String),
            database: Schema.optionalKey(Schema.String),
            retention: Schema.optionalKey(Schema.String),
            rawquery: Schema.optionalKey(Schema.String),
            type: Schema.optionalKey(Schema.Array(Schema.String)),
            tag: Schema.optionalKey(Schema.Array(Schema.String)),
          }),
        ),
      ),
      bfrom: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      total: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Unix epoch milliseconds (UTC).' }),
      ),
      to: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Unix epoch milliseconds (UTC).' }),
      ),
    }),
  ),
}).annotate({ identifier: 'StatisticQuery' })

export type StatisticQuery = Schema.Schema.Type<typeof StatisticQuerySchema>

export const StatisticResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({})),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'StatisticResponse' })

export type StatisticResponse = Schema.Schema.Type<typeof StatisticResponseSchema>

export const StatisticDbResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({})),
  status: Schema.optionalKey(Schema.String),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'StatisticDbResponse' })

export type StatisticDbResponse = Schema.Schema.Type<typeof StatisticDbResponseSchema>

export const StatisticMeasurementsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'StatisticMeasurementsResponse' })

export type StatisticMeasurementsResponse = Schema.Schema.Type<
  typeof StatisticMeasurementsResponseSchema
>

export const StatisticMetricsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'StatisticMetricsResponse' })

export type StatisticMetricsResponse = Schema.Schema.Type<typeof StatisticMetricsResponseSchema>

export const StatisticTagsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'StatisticTagsResponse' })

export type StatisticTagsResponse = Schema.Schema.Type<typeof StatisticTagsResponseSchema>

export const LokiLabelsResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'LokiLabelsResponse' })

export type LokiLabelsResponse = Schema.Schema.Type<typeof LokiLabelsResponseSchema>

export const LokiValuesResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(Schema.String)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'LokiValuesResponse' })

export type LokiValuesResponse = Schema.Schema.Type<typeof LokiValuesResponseSchema>

export const LokiQuerySchema = Schema.Struct({
  param: Schema.optionalKey(
    Schema.Struct({
      limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      search: Schema.optionalKey(Schema.String),
      server: Schema.optionalKey(Schema.String),
      timezone: Schema.optionalKey(Schema.Struct({})),
    }),
  ),
  timestamp: Schema.optionalKey(
    Schema.Struct({
      from: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Unix epoch milliseconds (UTC).' }),
      ),
      to: Schema.optionalKey(
        Schema.Union([
          Schema.BigInt,
          Schema.Number.check(Schema.isInt()),
          Schema.String.check(Schema.isPattern(/^-?\d+$/)),
        ])
          .pipe(
            Schema.decodeTo(
              Schema.BigInt,
              SchemaTransformation.transform({
                decode: (input) => BigInt(input),
                encode: (output) => output,
              }),
            ),
          )
          .check(
            Schema.isBetweenBigInt({
              minimum: -9223372036854775808n,
              maximum: 9223372036854775807n,
            }),
          )
          .annotate({ description: 'Unix epoch milliseconds (UTC).' }),
      ),
    }),
  ),
}).annotate({ identifier: 'LokiQuery' })

export type LokiQuery = Schema.Schema.Type<typeof LokiQuerySchema>

export const LokiQueryResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        custom_1: Schema.optionalKey(Schema.String),
        custom_2: Schema.optionalKey(Schema.String),
        id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        micro_ts: Schema.optionalKey(
          Schema.Union([
            Schema.BigInt,
            Schema.Number.check(Schema.isInt()),
            Schema.String.check(Schema.isPattern(/^-?\d+$/)),
          ])
            .pipe(
              Schema.decodeTo(
                Schema.BigInt,
                SchemaTransformation.transform({
                  decode: (input) => BigInt(input),
                  encode: (output) => output,
                }),
              ),
            )
            .check(
              Schema.isBetweenBigInt({
                minimum: -9223372036854775808n,
                maximum: 9223372036854775807n,
              }),
            ),
        ),
      }),
    ),
  ),
  total: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'LokiQueryResponse' })

export type LokiQueryResponse = Schema.Schema.Type<typeof LokiQueryResponseSchema>

export const GrafanaStatusResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({})),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'GrafanaStatusResponse' })

export type GrafanaStatusResponse = Schema.Schema.Type<typeof GrafanaStatusResponseSchema>

export const GrafanaFoldersResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(Schema.Struct({}))) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'GrafanaFoldersResponse' })

export type GrafanaFoldersResponse = Schema.Schema.Type<typeof GrafanaFoldersResponseSchema>

export const GrafanaDashboardResponseSchema = Schema.Struct({
  data: Schema.optionalKey(Schema.Struct({})),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'GrafanaDashboardResponse' })

export type GrafanaDashboardResponse = Schema.Schema.Type<typeof GrafanaDashboardResponseSchema>

export const GlobalSettingUpsertSchema = Schema.Struct({
  guid: Schema.optionalKey(Schema.String),
  partid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  category: Schema.String,
  param: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'GlobalSettingUpsert' })

export type GlobalSettingUpsert = Schema.Schema.Type<typeof GlobalSettingUpsertSchema>

export const GlobalSettingSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  guid: Schema.optionalKey(Schema.String),
  partid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  category: Schema.optionalKey(Schema.String),
  param: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'GlobalSetting' })

export type GlobalSetting = Schema.Schema.Type<typeof GlobalSettingSchema>

export const GlobalSettingListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(GlobalSettingSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'GlobalSettingListResponse' })

export type GlobalSettingListResponse = Schema.Schema.Type<typeof GlobalSettingListResponseSchema>

export const GlobalSettingResponseSchema = Schema.Struct({
  data: Schema.optionalKey(GlobalSettingSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'GlobalSettingResponse' })

export type GlobalSettingResponse = Schema.Schema.Type<typeof GlobalSettingResponseSchema>

export const HepScriptUpsertSchema = Schema.Struct({
  guid: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(Schema.String),
  hep_alias: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  hepid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.Boolean),
  script: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'HepScriptUpsert' })

export type HepScriptUpsert = Schema.Schema.Type<typeof HepScriptUpsertSchema>

export const HepScriptSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  guid: Schema.optionalKey(Schema.String),
  profile: Schema.optionalKey(Schema.String),
  hep_alias: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.String),
  hepid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  status: Schema.optionalKey(Schema.Boolean),
  script: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'HepScript' })

export type HepScript = Schema.Schema.Type<typeof HepScriptSchema>

export const HepScriptListResponseSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({ items: Schema.optionalKey(Schema.Array(HepScriptSchema)) }),
  ),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'HepScriptListResponse' })

export type HepScriptListResponse = Schema.Schema.Type<typeof HepScriptListResponseSchema>

export const HepScriptResponseSchema = Schema.Struct({
  data: Schema.optionalKey(HepScriptSchema),
  meta: Schema.optionalKey(MetaSchema),
}).annotate({ identifier: 'HepScriptResponse' })

export type HepScriptResponse = Schema.Schema.Type<typeof HepScriptResponseSchema>

export const UserIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(Schema.String.check(Schema.isUUID())),
)
export const SessionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ProviderParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MessageIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const ExportIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const DashboardIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const MappingIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const HepsubIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AliasIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AuthTokenIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const AgentSubIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const CategoryParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FromParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const ToParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.BigIntFromString.check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    ),
  ),
)
export const PageLimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000)),
  ),
)
export const PageCursorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SortParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const SearchParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterTransactionIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterSrcIpParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterDstIpParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterProtocolParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const FilterMethodParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterUsernameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterEmailParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterUserGroupParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterEnabledParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const FilterAliasParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterIpParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterCaptureIdParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterMappingProfileParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterHepIdParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt()),
  ),
)
export const FilterHepAliasParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterTokenNameParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterTokenActiveParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(
      Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
    ).pipe(
      Schema.decodeTo(
        Schema.Boolean,
        SchemaTransformation.transform({
          decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
          encode: (output) => (output ? 'true' : 'false'),
        }),
      ),
    ),
  ),
)
export const FilterAgentTypeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const FilterAgentNodeParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))
export const LimitParamsSchema = resolver(
  Schema.toStandardSchemaV1(
    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
      .pipe(
        Schema.decodeTo(
          Schema.Finite,
          SchemaTransformation.transform({
            decode: (input) => Number(input),
            encode: (output) => String(output),
          }),
        ),
      )
      .check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1), Schema.isLessThanOrEqualTo(1000)),
  ),
)
export const CursorParamsSchema = resolver(Schema.toStandardSchemaV1(Schema.String))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const AuthTokenHeaderSecurityScheme = { type: 'apiKey', in: 'header', name: 'Auth-Token' }

export const BadRequestResponse = {
  description: 'Bad request',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
export const ServerErrorResponse = {
  description: 'Server error',
  content: {
    'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorResponseSchema)) },
  },
}
