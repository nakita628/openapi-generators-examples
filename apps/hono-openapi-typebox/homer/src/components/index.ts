import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const FieldErrorSchema = Type.Object(
  { field: Type.Optional(Type.String()), message: Type.Optional(Type.String()) },
  { ref: 'FieldError' },
)

export type FieldError = Static<typeof FieldErrorSchema>

export const ErrorSchema = Type.Object(
  {
    type: Type.String({ examples: ['https://api.homer/errors/invalid_argument'] }),
    title: Type.String({ examples: ['Invalid argument'] }),
    status: Type.Integer({ examples: [400] }),
    detail: Type.Optional(Type.String({ examples: ['Field `from` must be <= `to`'] })),
    errors: Type.Optional(Type.Array(FieldErrorSchema)),
  },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const ErrorResponseSchema = Type.Object({ error: ErrorSchema }, { ref: 'ErrorResponse' })

export type ErrorResponse = Static<typeof ErrorResponseSchema>

export const PaginationSchema = Type.Object(
  {
    limit: Type.Optional(Type.Integer()),
    next_cursor: Type.Optional(Type.String()),
    prev_cursor: Type.Optional(Type.String()),
    total: Type.Optional(Type.Integer()),
    has_more: Type.Optional(Type.Boolean()),
  },
  { ref: 'Pagination' },
)

export type Pagination = Static<typeof PaginationSchema>

export const MetaSchema = Type.Object(
  {
    request_id: Type.Optional(Type.String()),
    trace_id: Type.Optional(Type.String()),
    pagination: Type.Optional(PaginationSchema),
    message: Type.Optional(Type.String()),
  },
  { ref: 'Meta' },
)

export type Meta = Static<typeof MetaSchema>

export const IdResponseSchema = Type.Object(
  { data: Type.Optional(Type.String()), meta: Type.Optional(MetaSchema) },
  { ref: 'IdResponse' },
)

export type IdResponse = Static<typeof IdResponseSchema>

export const LoginRequestSchema = Type.Object(
  {
    username: Type.String({ examples: ['admin'] }),
    password: Type.String({
      description:
        'User password (not the default bootstrap password unless configured explicitly)',
      examples: ['your-password'],
    }),
  },
  { ref: 'LoginRequest' },
)

export type LoginRequest = Static<typeof LoginRequestSchema>

export const LoginResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        token: Type.Optional(Type.String({ description: 'JWT token' })),
        scope: Type.Optional(Type.String({ examples: ['b9f6q23a-0bde-41ce-cd36-da3dbc17ea12'] })),
        user: Type.Optional(Type.Object({ admin: Type.Optional(Type.Boolean()) })),
      }),
    ),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'LoginResponse' },
)

export type LoginResponse = Static<typeof LoginResponseSchema>

export const OAuth2TokenExchangeSchema = Type.Object(
  { token: Type.String({ examples: ['token'] }) },
  { ref: 'OAuth2TokenExchange' },
)

export type OAuth2TokenExchange = Static<typeof OAuth2TokenExchangeSchema>

export const AuthProvidersResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        internal: Type.Optional(
          Type.Object({
            enable: Type.Optional(Type.Boolean()),
            name: Type.Optional(Type.String()),
            position: Type.Optional(Type.Integer()),
            type: Type.Optional(Type.String()),
          }),
        ),
        oauth2: Type.Optional(
          Type.Array(
            Type.Object({
              enable: Type.Optional(Type.Boolean()),
              name: Type.Optional(Type.String()),
              position: Type.Optional(Type.Integer()),
              provider_image: Type.Optional(Type.String()),
              provider_name: Type.Optional(Type.String()),
              type: Type.Optional(Type.String()),
              url: Type.Optional(Type.String()),
              auto_redirect: Type.Optional(Type.Boolean()),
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
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'AuthProvidersResponse' },
)

export type AuthProvidersResponse = Static<typeof AuthProvidersResponseSchema>

export const UserCreateSchema = Type.Object(
  {
    username: Type.String(),
    partid: Type.Integer({ examples: [10] }),
    email: Type.String(),
    password: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'Display name (stored as users.full_name)' })),
    enabled: Type.Optional(Type.Boolean()),
    firstname: Type.String(),
    lastname: Type.String(),
    department: Type.String(),
    user_group: Type.String(),
  },
  { ref: 'UserCreate' },
)

export type UserCreate = Static<typeof UserCreateSchema>

export const UserPatchSchema = Type.Object(
  {
    partid: Type.Optional(Type.Integer()),
    email: Type.Optional(Type.String()),
    password: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'Display name (users.full_name)' })),
    enabled: Type.Optional(Type.Boolean()),
    firstname: Type.Optional(Type.String()),
    lastname: Type.Optional(Type.String()),
    department: Type.Optional(Type.String()),
    user_group: Type.Optional(Type.String()),
  },
  { ref: 'UserPatch' },
)

export type UserPatch = Static<typeof UserPatchSchema>

export const UserSchema = Type.Object(
  {
    guid: Type.Optional(Type.String({ examples: ['e71771a2-1ea0-498f-8d27-391713e10664'] })),
    username: Type.Optional(Type.String()),
    name: Type.Optional(Type.String({ description: 'Display name' })),
    partid: Type.Optional(Type.Integer()),
    email: Type.Optional(Type.String()),
    enabled: Type.Optional(Type.Boolean()),
    firstname: Type.Optional(Type.String()),
    lastname: Type.Optional(Type.String()),
    department: Type.Optional(Type.String()),
    user_group: Type.Optional(Type.String()),
  },
  { ref: 'User' },
)

export type User = Static<typeof UserSchema>

export const UserResponseSchema = Type.Object(
  { data: Type.Optional(UserSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'UserResponse' },
)

export type UserResponse = Static<typeof UserResponseSchema>

export const UserListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(UserSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'UserListResponse' },
)

export type UserListResponse = Static<typeof UserListResponseSchema>

export const UserProfileSchema = Type.Object(
  {
    guid: Type.Optional(Type.String()),
    username: Type.Optional(Type.String()),
    display_name: Type.Optional(Type.String()),
    avatar: Type.Optional(Type.String()),
    group: Type.Optional(Type.String()),
    admin: Type.Optional(Type.Boolean()),
    external_auth: Type.Optional(Type.Boolean()),
    external_profile: Type.Optional(Type.String()),
  },
  { ref: 'UserProfile' },
)

export type UserProfile = Static<typeof UserProfileSchema>

export const UserProfileResponseSchema = Type.Object(
  { data: Type.Optional(UserProfileSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'UserProfileResponse' },
)

export type UserProfileResponse = Static<typeof UserProfileResponseSchema>

export const DashboardElementSchema = Type.Object(
  {
    cssclass: Type.Optional(Type.String()),
    href: Type.Optional(Type.String()),
    id: Type.Optional(Type.String()),
    owner: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    param: Type.Optional(Type.String()),
    shared: Type.Optional(Type.Boolean()),
    type: Type.Optional(Type.Integer()),
    weight: Type.Optional(Type.Number()),
  },
  { ref: 'DashboardElement' },
)

export type DashboardElement = Static<typeof DashboardElementSchema>

export const UserSettingSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    data: Type.Optional(DashboardElementSchema),
    guid: Type.Optional(Type.String()),
    id: Type.Optional(Type.Integer()),
    param: Type.Optional(Type.String()),
    partid: Type.Optional(Type.Integer()),
    user_name: Type.Optional(Type.String()),
  },
  { ref: 'UserSetting' },
)

export type UserSetting = Static<typeof UserSettingSchema>

export const UserSettingUpsertSchema = Type.Object(
  { category: Type.Optional(Type.String()), param: Type.String(), data: Type.Object({}) },
  { ref: 'UserSettingUpsert' },
)

export type UserSettingUpsert = Static<typeof UserSettingUpsertSchema>

export const UserSettingListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(UserSettingSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'UserSettingListResponse' },
)

export type UserSettingListResponse = Static<typeof UserSettingListResponseSchema>

export const SearchObjectSchema = Type.Object(
  {
    filter: Type.Optional(
      Type.Object({
        proto_type: Type.Optional(Type.Integer({ description: 'Protocol type (e.g. 1 for SIP)' })),
        event_type: Type.Optional(
          Type.Union(
            [
              Type.Literal('call'),
              Type.Literal('registration'),
              Type.Literal('rtp'),
              Type.Literal('rtcp'),
              Type.Literal('log'),
            ],
            { description: 'Transaction/event type' },
          ),
        ),
        method: Type.Optional(Type.String()),
        call_id: Type.Optional(Type.String()),
        ruri_user: Type.Optional(Type.String()),
        from_user: Type.Optional(Type.String()),
        to_user: Type.Optional(Type.String()),
        user_agent: Type.Optional(Type.String()),
        src_ip: Type.Optional(Type.String()),
        dst_ip: Type.Optional(Type.String()),
        src_port: Type.Optional(Type.Integer()),
        dst_port: Type.Optional(Type.Integer()),
        capture_id: Type.Optional(Type.Integer()),
        node: Type.Optional(Type.String()),
      }),
    ),
    param: Type.Optional(
      Type.Object({
        transaction: Type.Optional(Type.Object({})),
        limit: Type.Optional(Type.Integer({ examples: [200] })),
        search: Type.Optional(Type.Any()),
        orlogic: Type.Optional(Type.Boolean()),
        whitelist: Type.Optional(Type.Array(Type.String())),
        location: Type.Optional(Type.Object({ node: Type.Optional(Type.Array(Type.String())) })),
        timezone: Type.Optional(
          Type.Object({ value: Type.Optional(Type.Integer()), name: Type.Optional(Type.String()) }),
        ),
      }),
    ),
    timestamp: Type.Optional(
      Type.Object({
        from: Type.Optional(Type.Integer({ description: 'Unix epoch milliseconds (UTC).' })),
        to: Type.Optional(Type.Integer({ description: 'Unix epoch milliseconds (UTC).' })),
      }),
    ),
  },
  { ref: 'SearchObject' },
)

export type SearchObject = Static<typeof SearchObjectSchema>

export const CallSearchRequestSchema = SearchObjectSchema

export type CallSearchRequest = Static<typeof CallSearchRequestSchema>

export const TransactionSessionRequestSchema = Type.Object(
  {
    session_id: Type.Optional(
      Type.String({ description: 'Session identifier to lookup messages/logs/QoS.' }),
    ),
    session_ids: Type.Optional(
      Type.Array(Type.String(), {
        maxItems: 50,
        description: 'Multiple Call-IDs (OR filter; B2B leg matching where applicable).',
      }),
    ),
    proto_type: Type.Optional(Type.Integer({ description: 'HEP protocol type (default 1).' })),
    event_type: Type.Optional(
      Type.String({ description: 'Event type (call, registration, default).' }),
    ),
    timestamp: Type.Optional(
      Type.Object(
        { from: Type.Optional(Type.Integer()), to: Type.Optional(Type.Integer()) },
        { description: 'Optional millisecond UTC window (from/to).' },
      ),
    ),
    whitelist: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'IPs to exclude from PCAP/text export only (legacy Homer 7 field name; not an allow-list). A row is omitted when src_ip or dst_ip equals any listed address. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
        examples: [['10.0.0.1', '192.168.0.1']],
      }),
    ),
    correlate: Type.Optional(
      Type.Boolean({
        description:
          'PCAP/text export only. When true, also export the call legs that the call flow correlates with the requested session id(s) (B2BUA / X-CID, via the enabled correlation script for the proto_type/event_type), instead of only the requested ids. Skipped for event_type "all"; falls back to the requested ids if correlation is unavailable or fails. Applied on POST /transactions/export/pcap, /transactions/export/text, and share export links.\n',
        default: false,
      }),
    ),
  },
  {
    ref: 'TransactionSessionRequest',
    description:
      'Use session_id for one Call-ID, or session_ids (non-empty, max 50) for an OR filter across sessions. When session_ids is set it takes precedence over session_id. Supported on messages, qos, logs, callinfo, events, sub, hepsub, and export endpoints; responses include session_id on rows for grouping. For SIP call (proto_type=1, event_type=call), POST /transactions/callinfo returns one summary object per Call-ID (ringing_seconds, call_duration_seconds, codecs, UAC/UAS, setup delays, status, from_party, ruri_party, methods_distribution for the legacy methods chart, etc.).\n',
  },
)

export type TransactionSessionRequest = Static<typeof TransactionSessionRequestSchema>

export const ProtocolHeaderSchema = Type.Object(
  {
    dst_ip: Type.Optional(Type.String()),
    src_ip: Type.Optional(Type.String()),
    dst_port: Type.Optional(Type.Integer()),
    src_port: Type.Optional(Type.Integer()),
    protocol: Type.Optional(Type.Integer()),
    capture_id: Type.Optional(Type.Integer()),
    capture_pass: Type.Optional(Type.String()),
    payload_type: Type.Optional(Type.Integer()),
    time_seconds: Type.Optional(Type.Integer()),
    time_useconds: Type.Optional(Type.Integer()),
    protocol_family: Type.Optional(Type.Integer()),
  },
  { ref: 'ProtocolHeader' },
)

export type ProtocolHeader = Static<typeof ProtocolHeaderSchema>

export const DataHeaderSchema = Type.Object(
  {
    call_id: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    to_tag: Type.Optional(Type.String()),
    to_user: Type.Optional(Type.String()),
    from_tag: Type.Optional(Type.String()),
    pid_user: Type.Optional(Type.String()),
    auth_user: Type.Optional(Type.String()),
    from_user: Type.Optional(Type.String()),
    ruri_user: Type.Optional(Type.String()),
    user_agent: Type.Optional(Type.String()),
    ruri_domain: Type.Optional(Type.String()),
  },
  { ref: 'DataHeader' },
)

export type DataHeader = Static<typeof DataHeaderSchema>

export const MessageSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    sid: Type.Optional(Type.String()),
    protocol_header: Type.Optional(ProtocolHeaderSchema),
    data_header: Type.Optional(DataHeaderSchema),
    raw: Type.Optional(Type.String()),
  },
  { ref: 'Message' },
)

export type Message = Static<typeof MessageSchema>

export const CallElementSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()),
    sid: Type.Optional(Type.String()),
    dst_host: Type.Optional(Type.String()),
    src_host: Type.Optional(Type.String()),
    dst_id: Type.Optional(Type.String()),
    src_id: Type.Optional(Type.String()),
    src_ip: Type.Optional(Type.String()),
    dst_ip: Type.Optional(Type.String()),
    src_port: Type.Optional(Type.Number()),
    dst_port: Type.Optional(Type.Number()),
    alias_src: Type.Optional(Type.String()),
    alias_dst: Type.Optional(Type.String()),
    method: Type.Optional(Type.String()),
    method_text: Type.Optional(Type.String()),
    create_date: Type.Optional(Type.Integer()),
    protocol: Type.Optional(Type.Number()),
    msg_color: Type.Optional(Type.String()),
    table: Type.Optional(Type.String()),
    ruri_user: Type.Optional(Type.String()),
    destination: Type.Optional(Type.Integer()),
    micro_ts: Type.Optional(Type.Integer()),
    storage_lake: Type.Optional(Type.String()),
    storage_volume: Type.Optional(Type.String()),
  },
  { ref: 'CallElement' },
)

export type CallElement = Static<typeof CallElementSchema>

export const CallListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        items: Type.Optional(Type.Array(CallElementSchema)),
        keys: Type.Optional(Type.Array(Type.String())),
      }),
    ),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'CallListResponse' },
)

export type CallListResponse = Static<typeof CallListResponseSchema>

export const MessageResponseSchema = Type.Object(
  { data: Type.Optional(MessageSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'MessageResponse' },
)

export type MessageResponse = Static<typeof MessageResponseSchema>

export const MessageListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(MessageSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'MessageListResponse' },
)

export type MessageListResponse = Static<typeof MessageListResponseSchema>

export const MessageDecodedSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(Type.Object({}))),
    isup: Type.Optional(
      Type.Object(
        {},
        {
          description:
            'ITU-T Q.763 decode of an application/isup SIP body, when the message is SIP-I.',
        },
      ),
    ),
    shark: Type.Optional(
      Type.Any({
        description: 'tshark -T json dissection when coordinator.decoder_shark.active is true.',
      }),
    ),
    shark_error: Type.Optional(
      Type.String({ description: 'tshark failure. The rest of the decode is still returned.' }),
    ),
  },
  { ref: 'MessageDecoded' },
)

export type MessageDecoded = Static<typeof MessageDecodedSchema>

export const MessageDecodedResponseSchema = Type.Object(
  { data: Type.Optional(MessageDecodedSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'MessageDecodedResponse' },
)

export type MessageDecodedResponse = Static<typeof MessageDecodedResponseSchema>

export const SearchTransactionRtpSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()),
    sid: Type.Optional(Type.String()),
    dst_ip: Type.Optional(Type.String()),
    src_ip: Type.Optional(Type.String()),
    dst_port: Type.Optional(Type.Number()),
    src_port: Type.Optional(Type.Number()),
    payload_type: Type.Optional(Type.Integer()),
    micro_ts: Type.Optional(Type.Integer()),
  },
  { ref: 'SearchTransactionRtp' },
)

export type SearchTransactionRtp = Static<typeof SearchTransactionRtpSchema>

export const SearchTransactionRtcpSchema = Type.Object(
  {
    id: Type.Optional(Type.Number()),
    sid: Type.Optional(Type.String()),
    dst_ip: Type.Optional(Type.String()),
    src_ip: Type.Optional(Type.String()),
    dst_port: Type.Optional(Type.Number()),
    src_port: Type.Optional(Type.Number()),
    payload_type: Type.Optional(Type.Integer()),
    micro_ts: Type.Optional(Type.Integer()),
  },
  { ref: 'SearchTransactionRtcp' },
)

export type SearchTransactionRtcp = Static<typeof SearchTransactionRtcpSchema>

export const SearchTransactionRtpListSchema = Type.Object(
  { data: Type.Optional(Type.Array(SearchTransactionRtpSchema)) },
  { ref: 'SearchTransactionRtpList' },
)

export type SearchTransactionRtpList = Static<typeof SearchTransactionRtpListSchema>

export const SearchTransactionRtcpListSchema = Type.Object(
  { data: Type.Optional(Type.Array(SearchTransactionRtcpSchema)) },
  { ref: 'SearchTransactionRtcpList' },
)

export type SearchTransactionRtcpList = Static<typeof SearchTransactionRtcpListSchema>

export const SearchTransactionQosSchema = Type.Object(
  {
    rtcp: Type.Optional(SearchTransactionRtcpListSchema),
    rtp: Type.Optional(SearchTransactionRtpListSchema),
    vqrtcp: Type.Optional(Type.Object({ data: Type.Optional(Type.Array(Type.Any())) })),
  },
  { ref: 'SearchTransactionQos' },
)

export type SearchTransactionQos = Static<typeof SearchTransactionQosSchema>

export const SearchTransactionLogSchema = Type.Object(
  {
    capture_id: Type.Optional(Type.String()),
    capture_pass: Type.Optional(Type.String()),
    correlation_id: Type.Optional(Type.String()),
    create_date: Type.Optional(Type.String()),
    dbnode: Type.Optional(Type.String()),
    dst_ip: Type.Optional(Type.String()),
    src_ip: Type.Optional(Type.String()),
    dst_port: Type.Optional(Type.Number()),
    src_port: Type.Optional(Type.Number()),
    id: Type.Optional(Type.Number()),
    payload_type: Type.Optional(Type.Integer()),
    profile: Type.Optional(Type.String()),
    proto: Type.Optional(Type.String()),
    protocol: Type.Optional(Type.Integer()),
    protocol_family: Type.Optional(Type.Integer()),
    raw: Type.Optional(Type.String()),
    sid: Type.Optional(Type.String()),
    time_seconds: Type.Optional(Type.Integer()),
    time_useconds: Type.Optional(Type.Integer()),
    node: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'SearchTransactionLog' },
)

export type SearchTransactionLog = Static<typeof SearchTransactionLogSchema>

export const QosResponseSchema = Type.Object(
  { data: Type.Optional(SearchTransactionQosSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'QosResponse' },
)

export type QosResponse = Static<typeof QosResponseSchema>

export const LogListResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({ items: Type.Optional(Type.Array(SearchTransactionLogSchema)) }),
    ),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'LogListResponse' },
)

export type LogListResponse = Static<typeof LogListResponseSchema>

export const ExportRequestSchema = Type.Object(
  { type: Type.Union([Type.Literal('pcap'), Type.Literal('text')]), query: Type.Object({}) },
  { ref: 'ExportRequest' },
)

export type ExportRequest = Static<typeof ExportRequestSchema>

export const ExportResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        export_id: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
      }),
    ),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'ExportResponse' },
)

export type ExportResponse = Static<typeof ExportResponseSchema>

export const ExportStatusResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        export_id: Type.Optional(Type.String()),
        status: Type.Optional(Type.String()),
        download_url: Type.Optional(Type.String()),
      }),
    ),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'ExportStatusResponse' },
)

export type ExportStatusResponse = Static<typeof ExportStatusResponseSchema>

export const ImportResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        inserted: Type.Optional(Type.Integer()),
        rejected: Type.Optional(Type.Integer()),
      }),
    ),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'ImportResponse' },
)

export type ImportResponse = Static<typeof ImportResponseSchema>

export const DashboardUpsertSchema = DashboardElementSchema

export type DashboardUpsert = Static<typeof DashboardUpsertSchema>

export const DashboardResponseSchema = Type.Object(
  { data: Type.Optional(DashboardElementSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'DashboardResponse' },
)

export type DashboardResponse = Static<typeof DashboardResponseSchema>

export const DashboardListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(DashboardElementSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'DashboardListResponse' },
)

export type DashboardListResponse = Static<typeof DashboardListResponseSchema>

export const MappingSchemaSchema = Type.Object(
  {
    guid: Type.Optional(Type.String()),
    profile: Type.Optional(Type.String()),
    hepid: Type.Optional(Type.Integer()),
    hep_alias: Type.Optional(Type.String()),
    partid: Type.Optional(Type.Integer()),
    version: Type.Optional(Type.Integer()),
    retention: Type.Optional(Type.Integer()),
    partition_step: Type.Optional(Type.Integer()),
    create_index: Type.Optional(Type.Object({})),
    create_table: Type.Optional(Type.String()),
    correlation_mapping: Type.Optional(Type.Object({})),
    fields_mapping: Type.Optional(Type.Object({})),
    fields_settings: Type.Optional(Type.Object({})),
    schema_mapping: Type.Optional(Type.Object({})),
    schema_settings: Type.Optional(Type.Object({})),
  },
  { ref: 'MappingSchema' },
)

export type MappingSchema = Static<typeof MappingSchemaSchema>

export const MappingUpsertSchema = MappingSchemaSchema

export type MappingUpsert = Static<typeof MappingUpsertSchema>

export const MappingResponseSchema = Type.Object(
  { data: Type.Optional(MappingSchemaSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'MappingResponse' },
)

export type MappingResponse = Static<typeof MappingResponseSchema>

export const MappingListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(MappingSchemaSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'MappingListResponse' },
)

export type MappingListResponse = Static<typeof MappingListResponseSchema>

export const SmartSearchFieldSchema = Type.Object(
  {
    category: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'SmartSearchField' },
)

export type SmartSearchField = Static<typeof SmartSearchFieldSchema>

export const MappingFieldsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(SmartSearchFieldSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'MappingFieldsResponse' },
)

export type MappingFieldsResponse = Static<typeof MappingFieldsResponseSchema>

export const HepsubSchemaSchema = Type.Object(
  {
    guid: Type.Optional(Type.String()),
    profile: Type.Optional(Type.String()),
    hepid: Type.Optional(Type.Integer()),
    hep_alias: Type.Optional(Type.String()),
    version: Type.Optional(Type.Integer()),
    mapping: Type.Optional(Type.Object({})),
  },
  { ref: 'HepsubSchema' },
)

export type HepsubSchema = Static<typeof HepsubSchemaSchema>

export const HepsubUpsertSchema = HepsubSchemaSchema

export type HepsubUpsert = Static<typeof HepsubUpsertSchema>

export const HepsubResponseSchema = Type.Object(
  { data: Type.Optional(HepsubSchemaSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'HepsubResponse' },
)

export type HepsubResponse = Static<typeof HepsubResponseSchema>

export const HepsubListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(HepsubSchemaSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'HepsubListResponse' },
)

export type HepsubListResponse = Static<typeof HepsubListResponseSchema>

export const AliasStructSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    guid: Type.Optional(Type.String()),
    alias: Type.Optional(Type.String()),
    ip: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    mask: Type.Optional(Type.Integer()),
    capture_id: Type.Optional(Type.String()),
    status: Type.Optional(Type.Boolean()),
    custom_image: Type.Optional(
      Type.String({
        description: 'Optional image URL shown with this alias in the UI / enriched rows',
      }),
    ),
    tag1: Type.Optional(Type.String({ description: 'Free-form tag (e.g. device type)' })),
    tag2: Type.Optional(Type.String({ description: 'Free-form tag (e.g. OS)' })),
    tag3: Type.Optional(Type.String()),
    tag4: Type.Optional(Type.String()),
  },
  { ref: 'AliasStruct' },
)

export type AliasStruct = Static<typeof AliasStructSchema>

export const AliasUpsertSchema = AliasStructSchema

export type AliasUpsert = Static<typeof AliasUpsertSchema>

export const AliasListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(AliasStructSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'AliasListResponse' },
)

export type AliasListResponse = Static<typeof AliasListResponseSchema>

export const AuthTokenItemSchema = Type.Object(
  {
    guid: Type.Optional(Type.String()),
    creator_guid: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    user_object: Type.Optional(
      Type.Object({
        username: Type.Optional(Type.String()),
        firstname: Type.Optional(Type.String()),
        lastname: Type.Optional(Type.String()),
        email: Type.Optional(Type.String()),
        user_group: Type.Optional(Type.String()),
        id: Type.Optional(Type.Integer()),
        partid: Type.Optional(Type.Integer()),
      }),
    ),
    ip_address: Type.Optional(Type.String()),
    create_date: Type.Optional(Type.String()),
    lastusage_date: Type.Optional(Type.String()),
    expire_date: Type.Optional(Type.String()),
    usage_calls: Type.Optional(Type.Integer()),
    limit_calls: Type.Optional(Type.Integer()),
    active: Type.Optional(Type.Boolean()),
  },
  { ref: 'AuthTokenItem' },
)

export type AuthTokenItem = Static<typeof AuthTokenItemSchema>

export const AuthTokenCreateSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    expire_date: Type.Optional(Type.String({ format: 'date-time' })),
    limit_calls: Type.Optional(Type.Integer()),
    active: Type.Optional(Type.Boolean()),
  },
  { ref: 'AuthTokenCreate' },
)

export type AuthTokenCreate = Static<typeof AuthTokenCreateSchema>

export const AuthTokenUpdateSchema = AuthTokenCreateSchema

export type AuthTokenUpdate = Static<typeof AuthTokenUpdateSchema>

export const AuthTokenCreateResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ token: Type.Optional(Type.String()) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'AuthTokenCreateResponse' },
)

export type AuthTokenCreateResponse = Static<typeof AuthTokenCreateResponseSchema>

export const AuthTokenResponseSchema = Type.Object(
  { data: Type.Optional(AuthTokenItemSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'AuthTokenResponse' },
)

export type AuthTokenResponse = Static<typeof AuthTokenResponseSchema>

export const AuthTokenListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(AuthTokenItemSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'AuthTokenListResponse' },
)

export type AuthTokenListResponse = Static<typeof AuthTokenListResponseSchema>

export const AgentSubSchema = Type.Object(
  {
    uuid: Type.Optional(Type.String()),
    gid: Type.Optional(Type.Integer()),
    host: Type.Optional(Type.String()),
    port: Type.Optional(Type.Integer()),
    protocol: Type.Optional(Type.String()),
    path: Type.Optional(Type.String()),
    node: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    ttl: Type.Optional(Type.Integer()),
    create_date: Type.Optional(Type.String()),
    expire_date: Type.Optional(Type.String()),
    active: Type.Optional(Type.Integer()),
  },
  { ref: 'AgentSub' },
)

export type AgentSub = Static<typeof AgentSubSchema>

export const AgentSubUpsertSchema = AgentSubSchema

export type AgentSubUpsert = Static<typeof AgentSubUpsertSchema>

export const AgentSubResponseSchema = Type.Object(
  { data: Type.Optional(AgentSubSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'AgentSubResponse' },
)

export type AgentSubResponse = Static<typeof AgentSubResponseSchema>

export const AgentSubListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(AgentSubSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'AgentSubListResponse' },
)

export type AgentSubListResponse = Static<typeof AgentSubListResponseSchema>

export const AgentTypeListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(Type.String())) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'AgentTypeListResponse' },
)

export type AgentTypeListResponse = Static<typeof AgentTypeListResponseSchema>

export const AgentSearchRequestSchema = Type.Object(
  { guid: Type.Optional(Type.String()), type: Type.Optional(Type.String()) },
  { ref: 'AgentSearchRequest' },
)

export type AgentSearchRequest = Static<typeof AgentSearchRequestSchema>

export const NodeSchema = Type.Object(
  {
    arhive: Type.Optional(Type.Boolean()),
    db_archive: Type.Optional(Type.String()),
    db_name: Type.Optional(Type.String()),
    host: Type.Optional(Type.String()),
    name: Type.Optional(Type.String()),
    node: Type.Optional(Type.String()),
    online: Type.Optional(Type.Boolean()),
    primary: Type.Optional(Type.Boolean()),
    table_prefix: Type.Optional(Type.String()),
    value: Type.Optional(Type.String()),
  },
  { ref: 'Node' },
)

export type Node = Static<typeof NodeSchema>

export const NodeListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(NodeSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'NodeListResponse' },
)

export type NodeListResponse = Static<typeof NodeListResponseSchema>

export const ModulesStatusResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        loki: Type.Optional(
          Type.Object({
            enable: Type.Optional(Type.Boolean()),
            template: Type.Optional(Type.String()),
            external_url: Type.Optional(Type.String()),
          }),
        ),
      }),
    ),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'ModulesStatusResponse' },
)

export type ModulesStatusResponse = Static<typeof ModulesStatusResponseSchema>

export const StatisticQuerySchema = Type.Object(
  {
    param: Type.Optional(
      Type.Object({
        limit: Type.Optional(Type.Integer()),
        precision: Type.Optional(Type.Integer()),
        query: Type.Optional(
          Type.Array(
            Type.Object({
              main: Type.Optional(Type.String()),
              database: Type.Optional(Type.String()),
              retention: Type.Optional(Type.String()),
              rawquery: Type.Optional(Type.String()),
              type: Type.Optional(Type.Array(Type.String())),
              tag: Type.Optional(Type.Array(Type.String())),
            }),
          ),
        ),
        bfrom: Type.Optional(Type.Integer()),
        total: Type.Optional(Type.Boolean()),
      }),
    ),
    timestamp: Type.Optional(
      Type.Object({
        from: Type.Optional(Type.Integer({ description: 'Unix epoch milliseconds (UTC).' })),
        to: Type.Optional(Type.Integer({ description: 'Unix epoch milliseconds (UTC).' })),
      }),
    ),
  },
  { ref: 'StatisticQuery' },
)

export type StatisticQuery = Static<typeof StatisticQuerySchema>

export const StatisticResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({})),
    total: Type.Optional(Type.Integer()),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'StatisticResponse' },
)

export type StatisticResponse = Static<typeof StatisticResponseSchema>

export const StatisticDbResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({})),
    status: Type.Optional(Type.String()),
    total: Type.Optional(Type.Integer()),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'StatisticDbResponse' },
)

export type StatisticDbResponse = Static<typeof StatisticDbResponseSchema>

export const StatisticMeasurementsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(Type.String())) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'StatisticMeasurementsResponse' },
)

export type StatisticMeasurementsResponse = Static<typeof StatisticMeasurementsResponseSchema>

export const StatisticMetricsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(Type.String())) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'StatisticMetricsResponse' },
)

export type StatisticMetricsResponse = Static<typeof StatisticMetricsResponseSchema>

export const StatisticTagsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(Type.String())) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'StatisticTagsResponse' },
)

export type StatisticTagsResponse = Static<typeof StatisticTagsResponseSchema>

export const LokiLabelsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(Type.String())) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'LokiLabelsResponse' },
)

export type LokiLabelsResponse = Static<typeof LokiLabelsResponseSchema>

export const LokiValuesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(Type.String())) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'LokiValuesResponse' },
)

export type LokiValuesResponse = Static<typeof LokiValuesResponseSchema>

export const LokiQuerySchema = Type.Object(
  {
    param: Type.Optional(
      Type.Object({
        limit: Type.Optional(Type.Integer()),
        search: Type.Optional(Type.String()),
        server: Type.Optional(Type.String()),
        timezone: Type.Optional(Type.Object({})),
      }),
    ),
    timestamp: Type.Optional(
      Type.Object({
        from: Type.Optional(Type.Integer({ description: 'Unix epoch milliseconds (UTC).' })),
        to: Type.Optional(Type.Integer({ description: 'Unix epoch milliseconds (UTC).' })),
      }),
    ),
  },
  { ref: 'LokiQuery' },
)

export type LokiQuery = Static<typeof LokiQuerySchema>

export const LokiQueryResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(
        Type.Object({
          custom_1: Type.Optional(Type.String()),
          custom_2: Type.Optional(Type.String()),
          id: Type.Optional(Type.Integer()),
          micro_ts: Type.Optional(Type.Integer()),
        }),
      ),
    ),
    total: Type.Optional(Type.Integer()),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'LokiQueryResponse' },
)

export type LokiQueryResponse = Static<typeof LokiQueryResponseSchema>

export const GrafanaStatusResponseSchema = Type.Object(
  { data: Type.Optional(Type.Object({})), meta: Type.Optional(MetaSchema) },
  { ref: 'GrafanaStatusResponse' },
)

export type GrafanaStatusResponse = Static<typeof GrafanaStatusResponseSchema>

export const GrafanaFoldersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(Type.Object({}))) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'GrafanaFoldersResponse' },
)

export type GrafanaFoldersResponse = Static<typeof GrafanaFoldersResponseSchema>

export const GrafanaDashboardResponseSchema = Type.Object(
  { data: Type.Optional(Type.Object({})), meta: Type.Optional(MetaSchema) },
  { ref: 'GrafanaDashboardResponse' },
)

export type GrafanaDashboardResponse = Static<typeof GrafanaDashboardResponseSchema>

export const GlobalSettingUpsertSchema = Type.Object(
  {
    guid: Type.Optional(Type.String()),
    partid: Type.Optional(Type.Integer()),
    category: Type.String(),
    param: Type.Optional(Type.String()),
    data: Type.Optional(Type.Object({})),
  },
  { ref: 'GlobalSettingUpsert' },
)

export type GlobalSettingUpsert = Static<typeof GlobalSettingUpsertSchema>

export const GlobalSettingSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    guid: Type.Optional(Type.String()),
    partid: Type.Optional(Type.Integer()),
    category: Type.Optional(Type.String()),
    param: Type.Optional(Type.String()),
    data: Type.Optional(Type.Object({})),
  },
  { ref: 'GlobalSetting' },
)

export type GlobalSetting = Static<typeof GlobalSettingSchema>

export const GlobalSettingListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(GlobalSettingSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'GlobalSettingListResponse' },
)

export type GlobalSettingListResponse = Static<typeof GlobalSettingListResponseSchema>

export const GlobalSettingResponseSchema = Type.Object(
  { data: Type.Optional(GlobalSettingSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'GlobalSettingResponse' },
)

export type GlobalSettingResponse = Static<typeof GlobalSettingResponseSchema>

export const HepScriptUpsertSchema = Type.Object(
  {
    guid: Type.Optional(Type.String()),
    profile: Type.Optional(Type.String()),
    hep_alias: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    hepid: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.Boolean()),
    script: Type.Optional(Type.String()),
  },
  { ref: 'HepScriptUpsert' },
)

export type HepScriptUpsert = Static<typeof HepScriptUpsertSchema>

export const HepScriptSchema = Type.Object(
  {
    id: Type.Optional(Type.Integer()),
    guid: Type.Optional(Type.String()),
    profile: Type.Optional(Type.String()),
    hep_alias: Type.Optional(Type.String()),
    type: Type.Optional(Type.String()),
    hepid: Type.Optional(Type.Integer()),
    status: Type.Optional(Type.Boolean()),
    script: Type.Optional(Type.String()),
  },
  { ref: 'HepScript' },
)

export type HepScript = Static<typeof HepScriptSchema>

export const HepScriptListResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ items: Type.Optional(Type.Array(HepScriptSchema)) })),
    meta: Type.Optional(MetaSchema),
  },
  { ref: 'HepScriptListResponse' },
)

export type HepScriptListResponse = Static<typeof HepScriptListResponseSchema>

export const HepScriptResponseSchema = Type.Object(
  { data: Type.Optional(HepScriptSchema), meta: Type.Optional(MetaSchema) },
  { ref: 'HepScriptResponse' },
)

export type HepScriptResponse = Static<typeof HepScriptResponseSchema>

export const UserIdParamsSchema = resolver(toStandardSchemaV1(Type.String({ format: 'uuid' })))
export const SessionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ProviderParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MessageIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const ExportIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const DashboardIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const MappingIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const HepsubIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AliasIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AuthTokenIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const AgentSubIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const CategoryParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FromParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const ToParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PageLimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
        (value) => Number(value) <= 1000,
        () => 'must be <= 1000',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const PageCursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SortParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const SearchParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterTransactionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterSrcIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterDstIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterProtocolParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FilterMethodParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterUsernameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterEmailParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterUserGroupParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterEnabledParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const FilterAliasParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterIpParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterCaptureIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterMappingProfileParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterHepIdParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
        (value) => Number.isSafeInteger(Number(value)),
        () => 'must be a safe integer',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const FilterHepAliasParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterTokenNameParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterTokenActiveParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.String({
        pattern:
          '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
      }),
    )
      .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
      .Encode((value) => (value ? 'true' : 'false')),
  ),
)
export const FilterAgentTypeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const FilterAgentNodeParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const LimitParamsSchema = resolver(
  toStandardSchemaV1(
    Codec(
      Type.Refine(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
        (value) => Number(value) <= 1000,
        () => 'must be <= 1000',
      ),
    )
      .Decode((value) => Number(value))
      .Encode((value) => String(value)),
  ),
)
export const CursorParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const BearerAuthSecurityScheme = { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' }
export const AuthTokenHeaderSecurityScheme = { type: 'apiKey', in: 'header', name: 'Auth-Token' }

export const BadRequestResponse = {
  description: 'Bad request',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ForbiddenResponse = {
  description: 'Forbidden',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const NotFoundResponse = {
  description: 'Not found',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
export const ServerErrorResponse = {
  description: 'Server error',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorResponseSchema)) } },
}
