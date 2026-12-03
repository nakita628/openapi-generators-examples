import { t } from 'elysia'

export const FieldErrorSchema = t.Object({
  field: t.Optional(t.String()),
  message: t.Optional(t.String()),
})

export const ErrorSchema = t.Object({
  type: t.String({ example: 'https://api.homer/errors/invalid_argument' }),
  title: t.String({ example: 'Invalid argument' }),
  status: t.Integer({ maximum: 9007199254740991, example: 400 }),
  detail: t.Optional(t.String({ example: 'Field `from` must be <= `to`' })),
  errors: t.Optional(t.Array(FieldErrorSchema)),
})

export const ErrorResponseSchema = t.Object({ error: ErrorSchema })

export const PaginationSchema = t.Object({
  limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  next_cursor: t.Optional(t.String()),
  prev_cursor: t.Optional(t.String()),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  has_more: t.Optional(t.Boolean()),
})

export const MetaSchema = t.Object({
  request_id: t.Optional(t.String()),
  trace_id: t.Optional(t.String()),
  pagination: t.Optional(PaginationSchema),
  message: t.Optional(t.String()),
})

export const IdResponseSchema = t.Object({
  data: t.Optional(t.String()),
  meta: t.Optional(MetaSchema),
})

export const LoginRequestSchema = t.Object({
  username: t.String({ example: 'admin' }),
  password: t.String({
    example: 'your-password',
    description: 'User password (not the default bootstrap password unless configured explicitly)',
  }),
})

export const LoginResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      token: t.Optional(t.String({ description: 'JWT token' })),
      scope: t.Optional(t.String({ example: 'b9f6q23a-0bde-41ce-cd36-da3dbc17ea12' })),
      user: t.Optional(t.Object({ admin: t.Optional(t.Boolean()) })),
    }),
  ),
  meta: t.Optional(MetaSchema),
})

export const OAuth2TokenExchangeSchema = t.Object({ token: t.String({ example: 'token' }) })

export const AuthProvidersResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      internal: t.Optional(
        t.Object({
          enable: t.Optional(t.Boolean()),
          name: t.Optional(t.String()),
          position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.String()),
        }),
      ),
      oauth2: t.Optional(
        t.Array(
          t.Object({
            enable: t.Optional(t.Boolean()),
            name: t.Optional(t.String()),
            position: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            provider_image: t.Optional(t.String()),
            provider_name: t.Optional(t.String()),
            type: t.Optional(t.String()),
            url: t.Optional(t.String()),
            auto_redirect: t.Optional(t.Boolean()),
          }),
          {
            maxItems: 1,
            description:
              'At most one OAuth2 provider; coordinator config uses a single oauth2_provider object.',
          },
        ),
      ),
    }),
  ),
  meta: t.Optional(MetaSchema),
})

export const UserCreateSchema = t.Object({
  username: t.String(),
  partid: t.Integer({ maximum: 9007199254740991, example: 10 }),
  email: t.String(),
  password: t.Optional(t.String()),
  name: t.Optional(t.String({ description: 'Display name (stored as users.full_name)' })),
  enabled: t.Optional(t.Boolean()),
  firstname: t.String(),
  lastname: t.String(),
  department: t.String(),
  user_group: t.String(),
})

export const UserPatchSchema = t.Object({
  partid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  email: t.Optional(t.String()),
  password: t.Optional(t.String()),
  name: t.Optional(t.String({ description: 'Display name (users.full_name)' })),
  enabled: t.Optional(t.Boolean()),
  firstname: t.Optional(t.String()),
  lastname: t.Optional(t.String()),
  department: t.Optional(t.String()),
  user_group: t.Optional(t.String()),
})

export const UserSchema = t.Object({
  guid: t.Optional(t.String({ example: 'e71771a2-1ea0-498f-8d27-391713e10664' })),
  username: t.Optional(t.String()),
  name: t.Optional(t.String({ description: 'Display name' })),
  partid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  email: t.Optional(t.String()),
  enabled: t.Optional(t.Boolean()),
  firstname: t.Optional(t.String()),
  lastname: t.Optional(t.String()),
  department: t.Optional(t.String()),
  user_group: t.Optional(t.String()),
})

export const UserResponseSchema = t.Object({
  data: t.Optional(UserSchema),
  meta: t.Optional(MetaSchema),
})

export const UserListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(UserSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const UserProfileSchema = t.Object({
  guid: t.Optional(t.String()),
  username: t.Optional(t.String()),
  display_name: t.Optional(t.String()),
  avatar: t.Optional(t.String()),
  group: t.Optional(t.String()),
  admin: t.Optional(t.Boolean()),
  external_auth: t.Optional(t.Boolean()),
  external_profile: t.Optional(t.String()),
})

export const UserProfileResponseSchema = t.Object({
  data: t.Optional(UserProfileSchema),
  meta: t.Optional(MetaSchema),
})

export const DashboardElementSchema = t.Object({
  cssclass: t.Optional(t.String()),
  href: t.Optional(t.String()),
  id: t.Optional(t.String()),
  owner: t.Optional(t.String()),
  name: t.Optional(t.String()),
  param: t.Optional(t.String()),
  shared: t.Optional(t.Boolean()),
  type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  weight: t.Optional(t.Number()),
})

export const UserSettingSchema = t.Object({
  category: t.Optional(t.String()),
  data: t.Optional(DashboardElementSchema),
  guid: t.Optional(t.String()),
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  param: t.Optional(t.String()),
  partid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  user_name: t.Optional(t.String()),
})

export const UserSettingUpsertSchema = t.Object({
  category: t.Optional(t.String()),
  param: t.String(),
  data: t.Object({}),
})

export const UserSettingListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(UserSettingSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const SearchObjectSchema = t.Object({
  filter: t.Optional(
    t.Object({
      proto_type: t.Optional(
        t.Integer({ maximum: 9007199254740991, description: 'Protocol type (e.g. 1 for SIP)' }),
      ),
      event_type: t.Optional(
        t.UnionEnum(['call', 'registration', 'rtp', 'rtcp', 'log'], {
          description: 'Transaction/event type',
          default: undefined,
        }),
      ),
      method: t.Optional(t.String()),
      call_id: t.Optional(t.String()),
      ruri_user: t.Optional(t.String()),
      from_user: t.Optional(t.String()),
      to_user: t.Optional(t.String()),
      user_agent: t.Optional(t.String()),
      src_ip: t.Optional(t.String()),
      dst_ip: t.Optional(t.String()),
      src_port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      dst_port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      capture_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      node: t.Optional(t.String()),
    }),
  ),
  param: t.Optional(
    t.Object({
      transaction: t.Optional(t.Object({})),
      limit: t.Optional(t.Integer({ maximum: 9007199254740991, example: 200 })),
      search: t.Optional(t.Object({})),
      orlogic: t.Optional(t.Boolean()),
      whitelist: t.Optional(t.Array(t.String())),
      location: t.Optional(t.Object({ node: t.Optional(t.Array(t.String())) })),
      timezone: t.Optional(
        t.Object({
          value: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          name: t.Optional(t.String()),
        }),
      ),
    }),
  ),
  timestamp: t.Optional(
    t.Object({
      from: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix epoch milliseconds (UTC).',
        }),
      ),
      to: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix epoch milliseconds (UTC).',
        }),
      ),
    }),
  ),
})

export const CallSearchRequestSchema = SearchObjectSchema

export const TransactionSessionRequestSchema = t.Object(
  {
    session_id: t.Optional(
      t.String({ description: 'Session identifier to lookup messages/logs/QoS.' }),
    ),
    session_ids: t.Optional(
      t.Array(t.String(), {
        maxItems: 50,
        description: 'Multiple Call-IDs (OR filter; B2B leg matching where applicable).',
      }),
    ),
    proto_type: t.Optional(
      t.Integer({ maximum: 9007199254740991, description: 'HEP protocol type (default 1).' }),
    ),
    event_type: t.Optional(t.String({ description: 'Event type (call, registration, default).' })),
    timestamp: t.Optional(
      t.Object(
        {
          from: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
          to: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
        },
        { description: 'Optional millisecond UTC window (from/to).' },
      ),
    ),
    whitelist: t.Optional(
      t.Array(t.String(), {
        example: ['10.0.0.1', '192.168.0.1'],
        description:
          'IPs to exclude from PCAP/text export only (legacy Homer 7 field name; not an allow-list). A row is omitted when src_ip or dst_ip equals any listed address. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
      }),
    ),
    correlate: t.Optional(
      t.Boolean({
        description:
          'PCAP/text export only. When true, also export the call legs that the call flow correlates with the requested session id(s) (B2BUA / X-CID, via the enabled correlation script for the proto_type/event_type), instead of only the requested ids. Skipped for event_type "all"; falls back to the requested ids if correlation is unavailable or fails. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
        default: false,
      }),
    ),
  },
  {
    description:
      'Use session_id for one Call-ID, or session_ids (non-empty, max 50) for an OR filter across sessions. When session_ids is set it takes precedence over session_id. Supported on messages, qos, logs, callinfo, events, sub, hepsub, and export endpoints; responses include session_id on rows for grouping. For SIP call (proto_type=1, event_type=call), POST /transactions/callinfo returns one summary object per Call-ID (ringing_seconds, call_duration_seconds, codecs, UAC/UAS, setup delays, status, from_party, ruri_party, methods_distribution for the legacy methods chart, etc.).\n',
  },
)

export const ProtocolHeaderSchema = t.Object({
  dst_ip: t.Optional(t.String()),
  src_ip: t.Optional(t.String()),
  dst_port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  src_port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  protocol: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  capture_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  capture_pass: t.Optional(t.String()),
  payload_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  time_seconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  time_useconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  protocol_family: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const DataHeaderSchema = t.Object({
  call_id: t.Optional(t.String()),
  method: t.Optional(t.String()),
  to_tag: t.Optional(t.String()),
  to_user: t.Optional(t.String()),
  from_tag: t.Optional(t.String()),
  pid_user: t.Optional(t.String()),
  auth_user: t.Optional(t.String()),
  from_user: t.Optional(t.String()),
  ruri_user: t.Optional(t.String()),
  user_agent: t.Optional(t.String()),
  ruri_domain: t.Optional(t.String()),
})

export const MessageSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sid: t.Optional(t.String()),
  protocol_header: t.Optional(ProtocolHeaderSchema),
  data_header: t.Optional(DataHeaderSchema),
  raw: t.Optional(t.String()),
})

export const CallElementSchema = t.Object({
  id: t.Optional(t.Number()),
  sid: t.Optional(t.String()),
  dst_host: t.Optional(t.String()),
  src_host: t.Optional(t.String()),
  dst_id: t.Optional(t.String()),
  src_id: t.Optional(t.String()),
  src_ip: t.Optional(t.String()),
  dst_ip: t.Optional(t.String()),
  src_port: t.Optional(t.Number()),
  dst_port: t.Optional(t.Number()),
  alias_src: t.Optional(t.String()),
  alias_dst: t.Optional(t.String()),
  method: t.Optional(t.String()),
  method_text: t.Optional(t.String()),
  create_date: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  protocol: t.Optional(t.Number()),
  msg_color: t.Optional(t.String()),
  table: t.Optional(t.String()),
  ruri_user: t.Optional(t.String()),
  destination: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  micro_ts: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
  storage_lake: t.Optional(t.String()),
  storage_volume: t.Optional(t.String()),
})

export const CallListResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      items: t.Optional(t.Array(CallElementSchema)),
      keys: t.Optional(t.Array(t.String())),
    }),
  ),
  meta: t.Optional(MetaSchema),
})

export const MessageResponseSchema = t.Object({
  data: t.Optional(MessageSchema),
  meta: t.Optional(MetaSchema),
})

export const MessageListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(MessageSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const MessageDecodedSchema = t.Object({
  data: t.Optional(t.Array(t.Object({}))),
  isup: t.Optional(
    t.Object(
      {},
      {
        description:
          'ITU-T Q.763 decode of an application/isup SIP body, when the message is SIP-I.',
      },
    ),
  ),
  shark: t.Optional(t.Unknown()),
  shark_error: t.Optional(
    t.String({ description: 'tshark failure. The rest of the decode is still returned.' }),
  ),
})

export const MessageDecodedResponseSchema = t.Object({
  data: t.Optional(MessageDecodedSchema),
  meta: t.Optional(MetaSchema),
})

export const SearchTransactionRtpSchema = t.Object({
  id: t.Optional(t.Number()),
  sid: t.Optional(t.String()),
  dst_ip: t.Optional(t.String()),
  src_ip: t.Optional(t.String()),
  dst_port: t.Optional(t.Number()),
  src_port: t.Optional(t.Number()),
  payload_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  micro_ts: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SearchTransactionRtcpSchema = t.Object({
  id: t.Optional(t.Number()),
  sid: t.Optional(t.String()),
  dst_ip: t.Optional(t.String()),
  src_ip: t.Optional(t.String()),
  dst_port: t.Optional(t.Number()),
  src_port: t.Optional(t.Number()),
  payload_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  micro_ts: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
})

export const SearchTransactionRtpListSchema = t.Object({
  data: t.Optional(t.Array(SearchTransactionRtpSchema)),
})

export const SearchTransactionRtcpListSchema = t.Object({
  data: t.Optional(t.Array(SearchTransactionRtcpSchema)),
})

export const SearchTransactionQosSchema = t.Object({
  rtcp: t.Optional(SearchTransactionRtcpListSchema),
  rtp: t.Optional(SearchTransactionRtpListSchema),
  vqrtcp: t.Optional(t.Object({ data: t.Optional(t.Array(t.Object({}))) })),
})

export const SearchTransactionLogSchema = t.Object({
  capture_id: t.Optional(t.String()),
  capture_pass: t.Optional(t.String()),
  correlation_id: t.Optional(t.String()),
  create_date: t.Optional(t.String()),
  dbnode: t.Optional(t.String()),
  dst_ip: t.Optional(t.String()),
  src_ip: t.Optional(t.String()),
  dst_port: t.Optional(t.Number()),
  src_port: t.Optional(t.Number()),
  id: t.Optional(t.Number()),
  payload_type: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  profile: t.Optional(t.String()),
  proto: t.Optional(t.String()),
  protocol: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  protocol_family: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  raw: t.Optional(t.String()),
  sid: t.Optional(t.String()),
  time_seconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  time_useconds: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  node: t.Optional(t.Array(t.String())),
})

export const QosResponseSchema = t.Object({
  data: t.Optional(SearchTransactionQosSchema),
  meta: t.Optional(MetaSchema),
})

export const LogListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(SearchTransactionLogSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const ExportRequestSchema = t.Object({
  type: t.UnionEnum(['pcap', 'text'], { default: undefined }),
  query: t.Object({}),
})

export const ExportResponseSchema = t.Object({
  data: t.Optional(t.Object({ export_id: t.Optional(t.String()), status: t.Optional(t.String()) })),
  meta: t.Optional(MetaSchema),
})

export const ExportStatusResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      export_id: t.Optional(t.String()),
      status: t.Optional(t.String()),
      download_url: t.Optional(t.String()),
    }),
  ),
  meta: t.Optional(MetaSchema),
})

export const ImportResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      inserted: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      rejected: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  meta: t.Optional(MetaSchema),
})

export const DashboardUpsertSchema = DashboardElementSchema

export const DashboardResponseSchema = t.Object({
  data: t.Optional(DashboardElementSchema),
  meta: t.Optional(MetaSchema),
})

export const DashboardListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(DashboardElementSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const MappingSchemaSchema = t.Object({
  guid: t.Optional(t.String()),
  profile: t.Optional(t.String()),
  hepid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hep_alias: t.Optional(t.String()),
  partid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  retention: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  partition_step: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  create_index: t.Optional(t.Object({})),
  create_table: t.Optional(t.String()),
  correlation_mapping: t.Optional(t.Object({})),
  fields_mapping: t.Optional(t.Object({})),
  fields_settings: t.Optional(t.Object({})),
  schema_mapping: t.Optional(t.Object({})),
  schema_settings: t.Optional(t.Object({})),
})

export const MappingUpsertSchema = MappingSchemaSchema

export const MappingResponseSchema = t.Object({
  data: t.Optional(MappingSchemaSchema),
  meta: t.Optional(MetaSchema),
})

export const MappingListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(MappingSchemaSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const SmartSearchFieldSchema = t.Object({
  category: t.Optional(t.String()),
  name: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const MappingFieldsResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(SmartSearchFieldSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const HepsubSchemaSchema = t.Object({
  guid: t.Optional(t.String()),
  profile: t.Optional(t.String()),
  hepid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  hep_alias: t.Optional(t.String()),
  version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  mapping: t.Optional(t.Object({})),
})

export const HepsubUpsertSchema = HepsubSchemaSchema

export const HepsubResponseSchema = t.Object({
  data: t.Optional(HepsubSchemaSchema),
  meta: t.Optional(MetaSchema),
})

export const HepsubListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(HepsubSchemaSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const AliasStructSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  guid: t.Optional(t.String()),
  alias: t.Optional(t.String()),
  ip: t.Optional(t.String()),
  port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  mask: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  capture_id: t.Optional(t.String()),
  status: t.Optional(t.Boolean()),
  custom_image: t.Optional(
    t.String({ description: 'Optional image URL shown with this alias in the UI / enriched rows' }),
  ),
  tag1: t.Optional(t.String({ description: 'Free-form tag (e.g. device type)' })),
  tag2: t.Optional(t.String({ description: 'Free-form tag (e.g. OS)' })),
  tag3: t.Optional(t.String()),
  tag4: t.Optional(t.String()),
})

export const AliasUpsertSchema = AliasStructSchema

export const AliasListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(AliasStructSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const AuthTokenItemSchema = t.Object({
  guid: t.Optional(t.String()),
  creator_guid: t.Optional(t.String()),
  name: t.Optional(t.String()),
  user_object: t.Optional(
    t.Object({
      username: t.Optional(t.String()),
      firstname: t.Optional(t.String()),
      lastname: t.Optional(t.String()),
      email: t.Optional(t.String()),
      user_group: t.Optional(t.String()),
      id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      partid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    }),
  ),
  ip_address: t.Optional(t.String()),
  create_date: t.Optional(t.String()),
  lastusage_date: t.Optional(t.String()),
  expire_date: t.Optional(t.String()),
  usage_calls: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  limit_calls: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  active: t.Optional(t.Boolean()),
})

export const AuthTokenCreateSchema = t.Object({
  name: t.Optional(t.String()),
  expire_date: t.Optional(t.Date()),
  limit_calls: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  active: t.Optional(t.Boolean()),
})

export const AuthTokenUpdateSchema = AuthTokenCreateSchema

export const AuthTokenCreateResponseSchema = t.Object({
  data: t.Optional(t.Object({ token: t.Optional(t.String()) })),
  meta: t.Optional(MetaSchema),
})

export const AuthTokenResponseSchema = t.Object({
  data: t.Optional(AuthTokenItemSchema),
  meta: t.Optional(MetaSchema),
})

export const AuthTokenListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(AuthTokenItemSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const AgentSubSchema = t.Object({
  uuid: t.Optional(t.String()),
  gid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  host: t.Optional(t.String()),
  port: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  protocol: t.Optional(t.String()),
  path: t.Optional(t.String()),
  node: t.Optional(t.String()),
  type: t.Optional(t.String()),
  ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  create_date: t.Optional(t.String()),
  expire_date: t.Optional(t.String()),
  active: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const AgentSubUpsertSchema = AgentSubSchema

export const AgentSubResponseSchema = t.Object({
  data: t.Optional(AgentSubSchema),
  meta: t.Optional(MetaSchema),
})

export const AgentSubListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(AgentSubSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const AgentTypeListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(t.String())) })),
  meta: t.Optional(MetaSchema),
})

export const AgentSearchRequestSchema = t.Object({
  guid: t.Optional(t.String()),
  type: t.Optional(t.String()),
})

export const NodeSchema = t.Object({
  arhive: t.Optional(t.Boolean()),
  db_archive: t.Optional(t.String()),
  db_name: t.Optional(t.String()),
  host: t.Optional(t.String()),
  name: t.Optional(t.String()),
  node: t.Optional(t.String()),
  online: t.Optional(t.Boolean()),
  primary: t.Optional(t.Boolean()),
  table_prefix: t.Optional(t.String()),
  value: t.Optional(t.String()),
})

export const NodeListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(NodeSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const ModulesStatusResponseSchema = t.Object({
  data: t.Optional(
    t.Object({
      loki: t.Optional(
        t.Object({
          enable: t.Optional(t.Boolean()),
          template: t.Optional(t.String()),
          external_url: t.Optional(t.String()),
        }),
      ),
    }),
  ),
  meta: t.Optional(MetaSchema),
})

export const StatisticQuerySchema = t.Object({
  param: t.Optional(
    t.Object({
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      precision: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      query: t.Optional(
        t.Array(
          t.Object({
            main: t.Optional(t.String()),
            database: t.Optional(t.String()),
            retention: t.Optional(t.String()),
            rawquery: t.Optional(t.String()),
            type: t.Optional(t.Array(t.String())),
            tag: t.Optional(t.Array(t.String())),
          }),
        ),
      ),
      bfrom: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      total: t.Optional(t.Boolean()),
    }),
  ),
  timestamp: t.Optional(
    t.Object({
      from: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix epoch milliseconds (UTC).',
        }),
      ),
      to: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix epoch milliseconds (UTC).',
        }),
      ),
    }),
  ),
})

export const StatisticResponseSchema = t.Object({
  data: t.Optional(t.Object({})),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  meta: t.Optional(MetaSchema),
})

export const StatisticDbResponseSchema = t.Object({
  data: t.Optional(t.Object({})),
  status: t.Optional(t.String()),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  meta: t.Optional(MetaSchema),
})

export const StatisticMeasurementsResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(t.String())) })),
  meta: t.Optional(MetaSchema),
})

export const StatisticMetricsResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(t.String())) })),
  meta: t.Optional(MetaSchema),
})

export const StatisticTagsResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(t.String())) })),
  meta: t.Optional(MetaSchema),
})

export const LokiLabelsResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(t.String())) })),
  meta: t.Optional(MetaSchema),
})

export const LokiValuesResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(t.String())) })),
  meta: t.Optional(MetaSchema),
})

export const LokiQuerySchema = t.Object({
  param: t.Optional(
    t.Object({
      limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      search: t.Optional(t.String()),
      server: t.Optional(t.String()),
      timezone: t.Optional(t.Object({})),
    }),
  ),
  timestamp: t.Optional(
    t.Object({
      from: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix epoch milliseconds (UTC).',
        }),
      ),
      to: t.Optional(
        t.Integer({
          format: 'int64',
          maximum: 9007199254740991,
          description: 'Unix epoch milliseconds (UTC).',
        }),
      ),
    }),
  ),
})

export const LokiQueryResponseSchema = t.Object({
  data: t.Optional(
    t.Array(
      t.Object({
        custom_1: t.Optional(t.String()),
        custom_2: t.Optional(t.String()),
        id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        micro_ts: t.Optional(t.Integer({ format: 'int64', maximum: 9007199254740991 })),
      }),
    ),
  ),
  total: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  meta: t.Optional(MetaSchema),
})

export const GrafanaStatusResponseSchema = t.Object({
  data: t.Optional(t.Object({})),
  meta: t.Optional(MetaSchema),
})

export const GrafanaFoldersResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(t.Object({}))) })),
  meta: t.Optional(MetaSchema),
})

export const GrafanaDashboardResponseSchema = t.Object({
  data: t.Optional(t.Object({})),
  meta: t.Optional(MetaSchema),
})

export const GlobalSettingUpsertSchema = t.Object({
  guid: t.Optional(t.String()),
  partid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  category: t.String(),
  param: t.Optional(t.String()),
  data: t.Optional(t.Object({})),
})

export const GlobalSettingSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  guid: t.Optional(t.String()),
  partid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  category: t.Optional(t.String()),
  param: t.Optional(t.String()),
  data: t.Optional(t.Object({})),
})

export const GlobalSettingListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(GlobalSettingSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const GlobalSettingResponseSchema = t.Object({
  data: t.Optional(GlobalSettingSchema),
  meta: t.Optional(MetaSchema),
})

export const HepScriptUpsertSchema = t.Object({
  guid: t.Optional(t.String()),
  profile: t.Optional(t.String()),
  hep_alias: t.Optional(t.String()),
  type: t.Optional(t.String()),
  hepid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(t.Boolean()),
  script: t.Optional(t.String()),
})

export const HepScriptSchema = t.Object({
  id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  guid: t.Optional(t.String()),
  profile: t.Optional(t.String()),
  hep_alias: t.Optional(t.String()),
  type: t.Optional(t.String()),
  hepid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  status: t.Optional(t.Boolean()),
  script: t.Optional(t.String()),
})

export const HepScriptListResponseSchema = t.Object({
  data: t.Optional(t.Object({ items: t.Optional(t.Array(HepScriptSchema)) })),
  meta: t.Optional(MetaSchema),
})

export const HepScriptResponseSchema = t.Object({
  data: t.Optional(HepScriptSchema),
  meta: t.Optional(MetaSchema),
})
