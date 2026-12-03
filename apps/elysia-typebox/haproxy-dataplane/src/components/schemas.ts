import { t } from 'elysia'

export const AclSchema = t.Object(
  {
    acl_name: t.String({ pattern: '^[^\\s]+$' }),
    criterion: t.String({ pattern: '^[^\\s]+$' }),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    value: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    title: 'ACL Lines',
    description:
      'The use of Access Control Lists (ACL) provides a flexible solution to perform\ncontent switching and generally to take decisions based on content extracted\nfrom the request, the response or any environmental status.\n',
  },
)

export const AclFileSchema = t.Object(
  {
    description: t.Optional(t.String()),
    id: t.Optional(t.String()),
    storage_name: t.Optional(t.String()),
  },
  { title: 'ACL File', description: 'ACL File' },
)

export const AclFileEntrySchema = t.Object(
  { id: t.ReadonlyOptional(t.String({ readOnly: true })), value: t.Optional(t.String()) },
  { title: 'One ACL File Entry', description: 'One ACL File Entry' },
)

export const AclFilesSchema = t.Array(AclFileSchema, {
  title: 'ACL Files Array',
  description: 'Array of runtime acl files',
})

export const AclFilesEntriesSchema = t.Array(AclFileEntrySchema, {
  title: 'ACL Files Entries',
  description: 'Array of entries of one runtime acl file',
})

export const AclsSchema = t.Array(AclSchema, {
  title: 'ACL Lines Array',
  description: 'HAProxy ACL lines array (corresponds to acl directives)',
})

export const AcmeCertificateStatusSchema = t.Object(
  {
    acme_section: t.Optional(
      t.String({ description: 'ACME section which generated the certificate.' }),
    ),
    certificate: t.Optional(t.String({ description: 'Certificate name' })),
    expiries_in: t.Optional(t.String({ description: 'Duration until certificate expiry.' })),
    expiry_date: t.Optional(t.Date({ description: 'Certificate expiration date.' })),
    renewal_in: t.Optional(t.String({ description: 'Duration until the next planned renewal.' })),
    scheduled_renewal: t.Optional(t.Date({ description: 'Planned date for certificate renewal.' })),
    state: t.Optional(
      t.String({ description: 'State of the ACME task, either "Running" or "Scheduled".' }),
    ),
  },
  {
    title: 'ACME certificate status',
    description: 'Status of a single ACME certificate from runtime.',
  },
)

export const AcmeProviderSchema = t.Object(
  {
    account_key: t.Optional(
      t.String({ description: 'Path where the the ACME account key is stored' }),
    ),
    acme_provider: t.Optional(t.String({ description: 'DNS provider for the dns-01 challenge' })),
    acme_vars: t.Optional(
      t.Record(t.String(), t.String(), {
        description: 'List of variables passed to the dns-01 provider (typically API keys)',
      }),
    ),
    bits: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
        }),
        t.Null(),
      ]),
    ),
    challenge: t.Optional(
      t.UnionEnum(['http-01', 'dns-01', 'dns-persist-01'], {
        description: 'ACME challenge type.',
        default: undefined,
      }),
    ),
    challenge_ready: t.Optional(
      t.Array(t.UnionEnum(['cli', 'dns', 'none'], { default: undefined }), {
        minItems: 1,
        maxItems: 2,
        uniqueItems: true,
        description:
          'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
      }),
    ),
    contact: t.Optional(t.String({ description: 'Contact email for the ACME account' })),
    curves: t.Optional(t.String({ description: 'Curves used with the ECDSA key type' })),
    directory: t.String({
      pattern: '^https://[^\\s]+$',
      description:
        "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
    }),
    dns_delay: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Delay before the first DNS resolution attempt and between retries.',
        }),
        t.Null(),
      ]),
    ),
    dns_timeout: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
        }),
        t.Null(),
      ]),
    ),
    eab_key_id: t.Optional(t.String({ description: 'Path where the EAB key id is stored' })),
    eab_mac_alg: t.Optional(
      t.UnionEnum(['HS256', 'HS384', 'HS512'], {
        description: 'MAC algorithm used for EAB signing',
        default: undefined,
      }),
    ),
    eab_mac_key: t.Optional(t.String({ description: 'Path where the EAB MAC key is stored' })),
    keytype: t.Optional(
      t.UnionEnum(['RSA', 'ECDSA'], { description: 'Type of key to generate', default: undefined }),
    ),
    map: t.Optional(
      t.String({
        description: 'The map which will be used to store the ACME token (key) and thumbprint',
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ description: "ACME provider's name" }),
    profile: t.Optional(
      t.String({
        description:
          "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
      }),
    ),
    reuse_key: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description: 'Try to reuse the private key instead of generating a new one.',
        default: undefined,
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'ACME Provider',
    description: 'Define an ACME provider to generate certificates automatically',
  },
)

export const AcmeProvidersSchema = t.Array(AcmeProviderSchema, {
  description: 'List of ACME sections.',
})

export const AcmeStatusSchema = t.Array(AcmeCertificateStatusSchema, {
  title: 'ACME status',
  description: 'Status of all the ACME certificates from runtime.',
})

export const AwsFiltersSchema = t.Object({
  key: t.String({
    description:
      'Key to use as filter, using the format specified at https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html#options',
  }),
  value: t.String({ description: 'Value of the filter to use' }),
})

export const AwsRegionSchema = t.Object(
  {
    access_key_id: t.Optional(t.String({ description: 'AWS Access Key ID.' })),
    allowlist: t.Optional(
      t.Array(AwsFiltersSchema, {
        description: 'Specify the AWS filters used to filter the EC2 instances to add',
      }),
    ),
    denylist: t.Optional(
      t.Array(AwsFiltersSchema, {
        description: 'Specify the AWS filters used to filter the EC2 instances to ignore',
      }),
    ),
    description: t.Optional(t.String()),
    enabled: t.Boolean(),
    id: t.ReadonlyOptional(
      t.Union([
        t.String({ pattern: '^[^\\s]+$', description: 'Auto generated ID.', readOnly: true }),
        t.Null(),
      ]),
    ),
    ipv4_address: t.UnionEnum(['private', 'public'], {
      description:
        'Select which IPv4 address the Service Discovery has to use for the backend server entry',
      default: undefined,
    }),
    name: t.String(),
    region: t.String(),
    retry_timeout: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Duration in seconds in-between data pulling requests to the AWS region',
    }),
    secret_access_key: t.Optional(t.String({ description: 'AWS Secret Access Key.' })),
    server_slots_base: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    server_slots_growth_increment: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    server_slots_growth_type: t.Optional(
      t.UnionEnum(['linear', 'exponential'], { default: 'exponential' }),
    ),
  },
  {
    example: {
      access_key_id: '****************L7GT',
      allowlist: [{ key: 'tag-key', value: 'Instance:Having:This:Tag' }],
      denylist: [{ key: 'tag:Environment', value: 'development' }],
      enabled: true,
      id: '0',
      ipv4_address: 'private',
      name: 'frontend-service',
      region: 'us-east-1',
      retry_timeout: 1,
      secret_access_key: '****************soLl',
    },
    title: 'AWS region',
    description: 'AWS region configuration',
  },
)

export const AwsRegionsSchema = t.Array(AwsRegionSchema, {
  title: 'AWS',
  description: 'AWS regions array',
})

export const BalanceSchema = t.Object({
  algorithm: t.UnionEnum(
    [
      'first',
      'hash',
      'hdr',
      'leastconn',
      'random',
      'rdp-cookie',
      'roundrobin',
      'source',
      'static-rr',
      'uri',
      'url_param',
    ],
    { default: undefined },
  ),
  hash_expression: t.Optional(t.String()),
  hdr_name: t.Optional(t.String()),
  hdr_use_domain_only: t.Optional(t.Boolean()),
  random_draws: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rdp_cookie_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  uri_depth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uri_len: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  uri_path_only: t.Optional(t.Boolean()),
  uri_whole: t.Optional(t.Boolean()),
  url_param: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  url_param_check_post: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  url_param_max_wait: t.Optional(t.Integer({ maximum: 9007199254740991 })),
})

export const CompressionSchema = t.Object({
  'algo-req': t.Optional(
    t.UnionEnum(['identity', 'gzip', 'deflate', 'raw-deflate'], { default: undefined }),
  ),
  algorithms: t.Optional(
    t.Array(t.UnionEnum(['identity', 'gzip', 'deflate', 'raw-deflate'], { default: undefined })),
  ),
  'algos-res': t.Optional(
    t.Array(t.UnionEnum(['identity', 'gzip', 'deflate', 'raw-deflate'], { default: undefined })),
  ),
  direction: t.Optional(t.UnionEnum(['request', 'response', 'both'], { default: undefined })),
  minsize_req: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  minsize_res: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  offload: t.Optional(t.Boolean()),
  types: t.Optional(t.Array(t.String())),
  'types-req': t.Optional(t.Array(t.String())),
  'types-res': t.Optional(t.Array(t.String())),
})

export const CookieSchema = t.Object({
  attr: t.Optional(t.Array(t.Object({ value: t.Optional(t.String({ pattern: '^[^\\s]+$' })) }))),
  domain: t.Optional(t.Array(t.Object({ value: t.Optional(t.String({ pattern: '^[^\\s]+$' })) }))),
  dynamic: t.Optional(t.Boolean()),
  httponly: t.Optional(t.Boolean()),
  indirect: t.Optional(t.Boolean()),
  maxidle: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  maxlife: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  name: t.String({ pattern: '^[^\\s]+$' }),
  nocache: t.Optional(t.Boolean()),
  postonly: t.Optional(t.Boolean()),
  preserve: t.Optional(t.Boolean()),
  secure: t.Optional(t.Boolean()),
  type: t.Optional(t.UnionEnum(['rewrite', 'insert', 'prefix'], { default: undefined })),
})

export const ServerParamsSchema = t.Object({
  'agent-addr': t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  'agent-check': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  'agent-inter': t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  'agent-port': t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
  'agent-send': t.Optional(t.String()),
  allow_0rtt: t.Optional(t.Boolean()),
  alpn: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  backup: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  cc: t.Optional(t.String()),
  check: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  'check-pool-conn-name': t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  'check-reuse-pool': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  'check-send-proxy': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  'check-sni': t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  'check-ssl': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  check_alpn: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  check_proto: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  check_sni_auto: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  check_via_socks4: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  ciphers: t.Optional(t.String()),
  ciphersuites: t.Optional(t.String()),
  client_sigalgs: t.Optional(t.String()),
  cookie: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  crl_file: t.Optional(t.String()),
  curves: t.Optional(t.String()),
  downinter: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
  error_limit: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  fall: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  fastinter: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
  force_sslv3: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
      default: undefined,
    }),
  ),
  force_tlsv10: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      default: undefined,
    }),
  ),
  force_tlsv11: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      default: undefined,
    }),
  ),
  force_tlsv12: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      default: undefined,
    }),
  ),
  force_tlsv13: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      default: undefined,
    }),
  ),
  guid: t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
  hash_key: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  health_check_address: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  health_check_port: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
  http_hardening: t.Optional(
    t.String({
      pattern: '^[^\\s]+$',
      description:
        'Name of the http-hardening profile applied to traffic exchanged with this server,\nor "auto" to use no explicit profile.\n',
    }),
  ),
  idle_ping: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
  'init-addr': t.Optional(t.Union([t.String({ pattern: '^[^\\s]+$' }), t.Null()])),
  'init-state': t.Optional(
    t.UnionEnum(['fully-up', 'up', 'down', 'fully-down'], { default: undefined }),
  ),
  inter: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
  ktls: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
  'log-bufsize': t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  log_proto: t.Optional(t.UnionEnum(['legacy', 'octet-count'], { default: undefined })),
  maintenance: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  max_reuse: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  maxconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  maxqueue: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  minconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  namespace: t.Optional(t.String()),
  no_sslv3: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
      default: undefined,
    }),
  ),
  no_tlsv10: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      default: undefined,
    }),
  ),
  no_tlsv11: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      default: undefined,
    }),
  ),
  no_tlsv12: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      default: undefined,
    }),
  ),
  no_tlsv13: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'This field is deprecated in favor of force_tlsv13, and will be removed in a future release',
      default: undefined,
    }),
  ),
  no_verifyhost: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  npn: t.Optional(t.String()),
  observe: t.Optional(t.UnionEnum(['layer4', 'layer7'], { default: undefined })),
  'on-error': t.Optional(
    t.UnionEnum(['fastinter', 'fail-check', 'sudden-death', 'mark-down'], { default: undefined }),
  ),
  'on-marked-down': t.Optional(t.Literal('shutdown-sessions')),
  'on-marked-up': t.Optional(t.Literal('shutdown-backup-sessions')),
  pha: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'TLS post-handshake authentication toward the backend. Omitted means unspecified;\nenabled emits "pha", disabled emits "no-pha".\n',
      default: undefined,
    }),
  ),
  pool_conn_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  pool_low_conn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  pool_max_conn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  pool_purge_delay: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  proto: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  'proxy-v2-options': t.Optional(
    t.Array(
      t.UnionEnum(
        [
          'authority',
          'cert-cn',
          'cert-key',
          'cert-sig',
          'crc32c',
          'ssl',
          'ssl-cipher',
          'unique-id',
        ],
        { default: undefined },
      ),
    ),
  ),
  'quic-cc-algo': t.Optional(
    t.UnionEnum(['cubic', 'newreno', 'bbr', 'nocc'], { default: undefined }),
  ),
  quic_cc_algo_max_window: t.Optional(
    t.Union([t.Integer({ minimum: 10, maximum: 4194304 }), t.Null()]),
  ),
  redir: t.Optional(t.String()),
  renegotiate: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Toggles the secure renegotiation mechanism for an SSL backend.',
      default: undefined,
    }),
  ),
  'resolve-net': t.Optional(t.String({ pattern: '^([A-Za-z0-9.:/]+)(,[A-Za-z0-9.:/]+)*$' })),
  'resolve-prefer': t.Optional(t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })),
  resolve_opts: t.Optional(
    t.String({
      pattern:
        '^(allow-dup-ip|ignore-weight|prevent-dup-ip)(,(allow-dup-ip|ignore-weight|prevent-dup-ip))*$',
    }),
  ),
  resolvers: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  rise: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  'send-proxy': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  'send-proxy-v2': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  send_proxy_v2_ssl: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  send_proxy_v2_ssl_cn: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  'set-proxy-v2-tlv-fmt': t.Optional(t.Object({ id: t.String(), value: t.String() })),
  shard: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sigalgs: t.Optional(t.String()),
  slowstart: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
  sni: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  sni_auto: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  socks4: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  source: t.Optional(t.String()),
  ssl: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  ssl_cafile: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  ssl_certificate: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  ssl_max_ver: t.Optional(
    t.UnionEnum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'], { default: undefined }),
  ),
  ssl_min_ver: t.Optional(
    t.UnionEnum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'], { default: undefined }),
  ),
  ssl_reuse: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  sslv3: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  stick: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  'strict-maxconn': t.Optional(t.Boolean()),
  tcp_md5sig: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  tcp_ut: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
  tfo: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  tls_tickets: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  tlsv10: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  tlsv11: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  tlsv12: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  tlsv13: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  track: t.Optional(t.String()),
  verify: t.Optional(t.UnionEnum(['none', 'required'], { default: undefined })),
  verifyhost: t.Optional(t.String()),
  weight: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ws: t.Optional(t.UnionEnum(['auto', 'h1', 'h2'], { default: undefined })),
})

export const DefaultServerSchema = ServerParamsSchema

export const EmailAlertSchema = t.Object(
  {
    from: t.String({ pattern: '^\\S+@\\S+$' }),
    level: t.Optional(
      t.UnionEnum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'], {
        default: undefined,
      }),
    ),
    mailers: t.String(),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    myhostname: t.Optional(t.String()),
    to: t.String({ pattern: '^\\S+@\\S+$' }),
  },
  { title: 'Email Alert', description: 'Send emails for important log messages.' },
)

export const ErrorfileSchema = t.Object({
  code: t.Optional(
    t.UnionEnum(
      [200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504],
      { default: undefined },
    ),
  ),
  file: t.Optional(t.String()),
})

export const ErrorfilesSchema = t.Object({
  codes: t.Optional(
    t.Array(
      t.UnionEnum(
        [200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504],
        { default: undefined },
      ),
    ),
  ),
  metadata: t.Optional(t.Record(t.String(), t.Object({}))),
  name: t.Optional(t.String()),
})

export const ErrorlocSchema = t.Object({
  code: t.UnionEnum(
    [200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504],
    { default: undefined },
  ),
  metadata: t.Optional(t.Record(t.String(), t.Object({}))),
  url: t.String(),
})

export const ForwardedSchema = t.Object(
  {
    by: t.Optional(t.Boolean({ description: 'Adds the by parameter using the local address.' })),
    by_expr: t.Optional(
      t.String({ description: 'Adds the by parameter using the specified log-format expression.' }),
    ),
    by_port: t.Optional(
      t.Boolean({ description: 'Adds the by parameter port using the local port.' }),
    ),
    by_port_expr: t.Optional(
      t.String({
        description: 'Adds the by parameter port using the specified log-format expression.',
      }),
    ),
    enabled: t.UnionEnum(['enabled', 'disabled'], {
      description: 'Enables or disables insertion of the HTTP Forwarded header field.',
      default: undefined,
    }),
    for: t.Optional(t.Boolean({ description: 'Adds the for parameter using the client address.' })),
    for_expr: t.Optional(
      t.String({
        description: 'Adds the for parameter using the specified log-format expression.',
      }),
    ),
    for_port: t.Optional(
      t.Boolean({ description: 'Adds the for parameter port using the client port.' }),
    ),
    for_port_expr: t.Optional(
      t.String({
        description: 'Adds the for parameter port using the specified log-format expression.',
      }),
    ),
    host: t.Optional(
      t.Boolean({ description: 'Adds the host parameter using the request authority.' }),
    ),
    host_expr: t.Optional(
      t.String({
        description: 'Adds the host parameter using the specified log-format expression.',
      }),
    ),
    proto: t.Optional(
      t.Boolean({ description: 'Adds the proto parameter using the incoming request protocol.' }),
    ),
  },
  { description: 'Controls insertion of the HTTP Forwarded header field.' },
)

export const ForwardforSchema = t.Object({
  enabled: t.Literal('enabled'),
  except: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  header: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  ifnone: t.Optional(t.Boolean()),
})

export const HashTypeSchema = t.Object({
  function: t.Optional(
    t.UnionEnum(['sdbm', 'djb2', 'wt6', 'crc32', 'none'], { default: undefined }),
  ),
  method: t.Optional(t.UnionEnum(['map-based', 'consistent'], { default: undefined })),
  modifier: t.Optional(t.Literal('avalanche')),
})

export const HttpchkParamsSchema = t.Object({
  host: t.Optional(t.String()),
  method: t.Optional(
    t.UnionEnum(['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS'], {
      default: undefined,
    }),
  ),
  uri: t.Optional(t.String({ pattern: '^[^ ]*$' })),
  version: t.Optional(t.String()),
})

export const MysqlCheckParamsSchema = t.Object({
  client_version: t.Optional(t.UnionEnum(['pre-41', 'post-41'], { default: undefined })),
  username: t.Optional(t.String()),
})

export const OriginaltoSchema = t.Object({
  enabled: t.Literal('enabled'),
  except: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  header: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
})

export const PersistRuleSchema = t.Object({
  rdp_cookie_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  type: t.Literal('rdp-cookie'),
})

export const PgsqlCheckParamsSchema = t.Object({ username: t.Optional(t.String()) })

export const RedispatchSchema = t.Object({
  enabled: t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
  interval: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const SmtpchkParamsSchema = t.Object({
  domain: t.Optional(t.String()),
  hello: t.Optional(t.String()),
})

export const SourceSchema = t.Object({
  address: t.String(),
  address_second: t.Optional(t.String()),
  hdr: t.Optional(t.String()),
  interface: t.Optional(t.String()),
  occ: t.Optional(t.String()),
  port: t.Optional(t.Integer({ minimum: 1, maximum: 65535 })),
  port_second: t.Optional(t.Integer({ minimum: 1, maximum: 65535 })),
  usesrc: t.Optional(
    t.UnionEnum(['address', 'client', 'clientip', 'hdr_ip'], { default: undefined }),
  ),
})

export const StatsAuthSchema = t.Object({ passwd: t.String(), user: t.String() })

export const StatsHttpRequestSchema = t.Object({
  cond: t.Optional(t.String()),
  cond_test: t.Optional(t.String()),
  realm: t.Optional(t.String()),
  type: t.UnionEnum(['allow', 'deny', 'auth'], { default: undefined }),
})

export const StatsOptionsSchema = t.Object({
  stats_admin: t.Optional(t.Boolean()),
  stats_admin_cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
  stats_admin_cond_test: t.Optional(t.String()),
  stats_auths: t.Optional(t.Array(StatsAuthSchema)),
  stats_enable: t.Optional(t.Boolean()),
  stats_hide_version: t.Optional(t.Boolean()),
  stats_http_requests: t.Optional(t.Array(StatsHttpRequestSchema)),
  stats_maxconn: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
  stats_realm: t.Optional(t.Boolean()),
  stats_realm_realm: t.Optional(t.Union([t.String(), t.Null()])),
  stats_refresh_delay: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  stats_show_desc: t.Optional(t.Union([t.String(), t.Null()])),
  stats_show_legends: t.Optional(t.Boolean()),
  stats_show_modules: t.Optional(t.Boolean()),
  stats_show_node_name: t.Optional(t.Union([t.String({ pattern: '^[^\\s]+$' }), t.Null()])),
  stats_show_version: t.Optional(t.Boolean()),
  stats_uri_prefix: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
})

export const ConfigStickTableSchema = t.Object({
  expire: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
  keylen: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  metadata: t.Optional(t.Record(t.String(), t.Object({}))),
  nopurge: t.Optional(t.Boolean()),
  peers: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  recv_only: t.Optional(t.Boolean()),
  size: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
  srvkey: t.Optional(t.Union([t.UnionEnum(['addr', 'name'], { default: undefined }), t.Null()])),
  store: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  type: t.Optional(
    t.UnionEnum(['ip', 'ipv6', 'integer', 'string', 'binary'], { default: undefined }),
  ),
  write_to: t.Optional(t.Union([t.String({ pattern: '^[^\\s]+$' }), t.Null()])),
})

export const UseSmallBuffersSchema = t.Object(
  {
    check: t.Optional(t.Boolean()),
    enabled: t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    l7_retries: t.Optional(t.Boolean()),
    queue: t.Optional(t.Boolean()),
  },
  { description: 'Enables support for small buffers for the given categories.' },
)

export const BackendBaseSchema = t.Object(
  {
    abortonclose: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    accept_invalid_http_response: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    accept_unsafe_violations_in_http_response: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    adv_check: t.Optional(
      t.UnionEnum(
        [
          'httpchk',
          'ldap-check',
          'mysql-check',
          'pgsql-check',
          'redis-check',
          'smtpchk',
          'ssl-hello-chk',
          'tcp-check',
        ],
        { default: undefined },
      ),
    ),
    allbackups: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    balance: t.Optional(BalanceSchema),
    check_timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    checkcache: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    compression: t.Optional(CompressionSchema),
    connect_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    cookie: t.Optional(CookieSchema),
    default_server: t.Optional(DefaultServerSchema),
    description: t.Optional(t.String()),
    disabled: t.Optional(t.Boolean()),
    dynamic_cookie_key: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    email_alert: t.Optional(EmailAlertSchema),
    enabled: t.Optional(t.Boolean()),
    error_files: t.Optional(t.Array(ErrorfileSchema)),
    errorfiles_from_http_errors: t.Optional(t.Array(ErrorfilesSchema)),
    errorloc302: t.Optional(ErrorlocSchema),
    errorloc303: t.Optional(ErrorlocSchema),
    external_check: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    external_check_command: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    external_check_path: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    force_persist: t.Optional(
      t.Object(
        { cond: t.UnionEnum(['if', 'unless'], { default: undefined }), cond_test: t.String() },
        {
          description:
            'This field is deprecated in favor of force_persist_list, and will be removed in a future release',
        },
      ),
    ),
    force_persist_list: t.Optional(
      t.Array(
        t.Object({
          cond: t.UnionEnum(['if', 'unless'], { default: undefined }),
          cond_test: t.String(),
        }),
      ),
    ),
    forwarded: t.Optional(ForwardedSchema),
    forwardfor: t.Optional(ForwardforSchema),
    from: t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    fullconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    guid: t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    h1_case_adjust_bogus_server: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    hash_balance_factor: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    hash_preserve_affinity: t.Optional(
      t.UnionEnum(['always', 'maxconn', 'maxqueue'], { default: undefined }),
    ),
    hash_type: t.Optional(HashTypeSchema),
    'http-buffer-request': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    'http-drop-request-trailers': t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    'http-no-delay': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    http_connection_mode: t.Optional(
      t.UnionEnum(['httpclose', 'http-server-close', 'http-keep-alive'], { default: undefined }),
    ),
    http_keep_alive_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    http_pretend_keepalive: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    http_request_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    http_restrict_req_hdr_names: t.Optional(
      t.UnionEnum(['preserve', 'delete', 'reject'], { default: undefined }),
    ),
    http_reuse: t.Optional(
      t.UnionEnum(['aggressive', 'always', 'never', 'safe'], { default: undefined }),
    ),
    http_send_name_header: t.Optional(
      t.Union([
        t.String({ description: 'The header string to use to send the server name' }),
        t.Null(),
      ]),
    ),
    httpchk_params: t.Optional(HttpchkParamsSchema),
    id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    ignore_persist: t.Optional(
      t.Object(
        { cond: t.UnionEnum(['if', 'unless'], { default: undefined }), cond_test: t.String() },
        {
          description:
            'This field is deprecated in favor of ignore_persist_list, and will be removed in a future release',
        },
      ),
    ),
    ignore_persist_list: t.Optional(
      t.Array(
        t.Object({
          cond: t.UnionEnum(['if', 'unless'], { default: undefined }),
          cond_test: t.String(),
        }),
      ),
    ),
    independent_streams: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    load_server_state_from_file: t.Optional(
      t.UnionEnum(['global', 'local', 'none'], { default: undefined }),
    ),
    log_health_checks: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    log_tag: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    max_keep_alive_queue: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    mode: t.Optional(t.UnionEnum(['http', 'tcp', 'log'], { default: undefined })),
    mysql_check_params: t.Optional(MysqlCheckParamsSchema),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    nolinger: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    originalto: t.Optional(OriginaltoSchema),
    persist: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    persist_rule: t.Optional(PersistRuleSchema),
    pgsql_check_params: t.Optional(PgsqlCheckParamsSchema),
    prefer_last_server: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    queue_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    redispatch: t.Optional(RedispatchSchema),
    retries: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    retry_on: t.Optional(t.String()),
    server_fin_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    server_state_file_name: t.Optional(t.String()),
    server_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    smtpchk_params: t.Optional(SmtpchkParamsSchema),
    source: t.Optional(SourceSchema),
    splice_auto: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    splice_request: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    splice_response: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    spop_check: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    srvtcpka: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    srvtcpka_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    srvtcpka_idle: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    srvtcpka_intvl: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    stats_options: t.Optional(StatsOptionsSchema),
    stick_table: t.Optional(ConfigStickTableSchema),
    tarpit_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    tcp_smart_connect: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tcpka: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    transparent: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tunnel_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    use_fcgi_app: t.Optional(t.String()),
    use_small_buffers: t.Optional(UseSmallBuffersSchema),
  },
  {
    additionalProperties: false,
    example: {
      adv_check: 'httpchk',
      balance: { algorithm: 'roundrobin' },
      forwardfor: { enabled: 'enabled' },
      httpchk_params: { method: 'GET', uri: '/check', version: 'HTTP/1.1' },
      mode: 'http',
      name: 'test_backend',
    },
    title: 'Backend Base',
    description: 'HAProxy backend configuration',
  },
)

export const FilterConfigSchema = t.Object(
  {
    class: t.UnionEnum(
      [
        'trace',
        'http-comp-req',
        'http-comp-res',
        'decomp-req',
        'decomp-res',
        'spoe',
        'cache-store',
        'fcgi',
        'bwlim-in',
        'bwlim-out',
        'lua',
      ],
      { default: undefined },
    ),
    default_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    default_period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
      }),
    ),
    enabled: t.Optional(t.Boolean()),
    id: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9._-]+$',
        description:
          'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    lua_args: t.Optional(
      t.Array(t.String(), {
        description:
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    min_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    spoe_config: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    spoe_engine: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    table: t.Optional(
      t.String({
        description:
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
      }),
    ),
    trace_hexdump: t.Optional(t.Boolean()),
    trace_max_fwd: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    trace_quiet: t.Optional(t.Boolean()),
    trace_rnd_forwarding: t.Optional(t.Boolean()),
    trace_rnd_parsing: t.Optional(t.Boolean()),
  },
  {
    additionalProperties: false,
    example: { class: 'trace', id: 'name', trace_rnd_parsing: true },
    title: 'Filter Config',
    description: 'HAProxy filter instance configuration',
  },
)

export const FilterConfigsSchema = t.Array(FilterConfigSchema, {
  title: 'Filter Configs Array',
  description: 'HAProxy filter configurations array (corresponds to filter-config directive)',
})

export const FilterSchema = t.Object(
  {
    app_name: t.Optional(
      t.String({
        pattern: '^[^\\s]+$',
        description: 'Name of the fcgi-app section this filter will use.',
      }),
    ),
    bandwidth_limit_name: t.Optional(
      t.String({
        pattern: '^[^\\s]+$',
        description:
          "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
      }),
    ),
    cache_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    default_limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    default_period: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
      }),
    ),
    key: t.Optional(
      t.String({
        description:
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
      }),
    ),
    limit: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    lua_args: t.Optional(
      t.Array(t.String(), {
        description: 'Optional arguments passed to the Lua filter constructor.',
      }),
    ),
    lua_name: t.Optional(
      t.String({
        pattern: '^[^\\s]+$',
        description:
          "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    min_size: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    spoe_config: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    spoe_engine: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    table: t.Optional(
      t.String({
        description:
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
      }),
    ),
    trace_hexdump: t.Optional(t.Boolean()),
    trace_max_fwd: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    trace_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    trace_quiet: t.Optional(t.Boolean()),
    trace_rnd_forwarding: t.Optional(t.Boolean()),
    trace_rnd_parsing: t.Optional(t.Boolean()),
    type: t.UnionEnum(
      [
        'bwlim-in',
        'bwlim-out',
        'cache',
        'compression',
        'comp-req',
        'comp-res',
        'fcgi-app',
        'spoe',
        'trace',
        'lua',
      ],
      { default: undefined },
    ),
  },
  {
    additionalProperties: false,
    example: { trace_name: 'name', trace_rnd_parsing: true, type: 'trace' },
    title: 'Filter',
    description: 'HAProxy filters',
  },
)

export const FiltersSchema = t.Array(FilterSchema, {
  title: 'Filters Array',
  description: 'HAProxy filters array (corresponds to filter directive)',
})

export const FilterSelectorSchema = t.Object(
  {
    class: t.String({ pattern: '^[A-Za-z0-9._-]+$' }),
    id: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9._-]+$',
        description:
          'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Filter Selector',
    description: 'Filter class or class/instance reference',
  },
)

export const FilterRuleSchema = t.Object(
  {
    filters: t.Array(FilterSelectorSchema, { minItems: 1 }),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    type: t.UnionEnum(['enable', 'disable'], { default: undefined }),
  },
  {
    additionalProperties: false,
    example: { filters: [{ class: 'trace', id: 'A' }, { class: 'trace' }], type: 'enable' },
    title: 'Filter Rule',
    description: 'Ordered filter enable or disable operation',
  },
)

export const FilterRulesSchema = t.Array(FilterRuleSchema, {
  title: 'Filter Rules Array',
  description:
    'HAProxy filter enable/disable rules array (corresponds to filter-enable and filter-disable directives)',
})

export const FilterSequenceRuleSchema = t.Object(
  {
    direction: t.UnionEnum(['before', 'after'], { default: undefined }),
    instance: FilterSelectorSchema,
    target: FilterSelectorSchema,
  },
  { additionalProperties: false },
)

export const FilterSequenceSchema = t.Object(
  {
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    rules: t.Array(FilterSequenceRuleSchema, { minItems: 1 }),
    side: t.UnionEnum(['global', 'request', 'response'], { default: undefined }),
  },
  {
    additionalProperties: false,
    example: {
      rules: [{ direction: 'before', instance: 'trace/A', target: 'trace/B' }],
      side: 'request',
    },
    title: 'Filter Sequence',
    description: 'Ordered filter sequence rule line',
  },
)

export const FilterSequencesSchema = t.Array(FilterSequenceSchema, {
  title: 'Filter Sequences Array',
  description: 'HAProxy filter sequence lines array (corresponds to filter-sequence directive)',
})

export const HttpAfterResponseRuleSchema = t.Object(
  {
    acl_file: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    acl_keyfmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    capture_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    capture_len: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capture_sample: t.Optional(
      t.String({ pattern: '^(?:[A-Za-z]+\\("([A-Za-z\\s]+)"\\)|[A-Za-z]+)' }),
    ),
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    hdr_expr: t.Optional(t.String()),
    hdr_format: t.Optional(t.String()),
    hdr_match: t.Optional(t.String()),
    hdr_method: t.Optional(t.String()),
    hdr_name: t.Optional(t.String()),
    hdr_prefix: t.Optional(t.String()),
    log_level: t.Optional(
      t.UnionEnum(
        ['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'],
        { default: undefined },
      ),
    ),
    log_profile: t.Optional(t.String()),
    loggers: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    map_file: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    map_keyfmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    map_valuefmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    sc_expr: t.Optional(t.String()),
    sc_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_int: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    status: t.Optional(t.Integer({ minimum: 100, maximum: 999 })),
    status_reason: t.Optional(t.String()),
    strict_mode: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    type: t.UnionEnum(
      [
        'add-header',
        'add-headers-bin',
        'allow',
        'capture',
        'del-acl',
        'del-header',
        'del-headers-bin',
        'del-map',
        'replace-header',
        'replace-value',
        'sc-add-gpc',
        'sc-inc-gpc',
        'sc-inc-gpc0',
        'sc-inc-gpc1',
        'sc-set-gpt',
        'sc-set-gpt0',
        'set-header',
        'set-headers-bin',
        'set-log-level',
        'set-map',
        'set-status',
        'set-var',
        'set-var-fmt',
        'strict-mode',
        'unset-var',
        'do-log',
      ],
      { default: undefined },
    ),
    var_expr: t.Optional(t.String()),
    var_format: t.Optional(t.String()),
    var_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    var_scope: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  },
  {
    additionalProperties: false,
    example: {
      cond: 'unless',
      cond_test: '{ src 192.168.0.0/16 }',
      hdr_format: 'max-age=31536000',
      hdr_name: 'Strict-Transport-Security',
      type: 'set-header',
    },
    title: 'HTTP after Response Rule',
    description:
      'HAProxy HTTP after response rule configuration (corresponds to http-after-response directives)',
  },
)

export const HttpAfterResponseRulesSchema = t.Array(HttpAfterResponseRuleSchema, {
  title: 'HTTP After Response Rules Array',
  description:
    'HAProxy HTTP after response rules array (corresponds to http-after-response directives)',
})

export const ReturnHeaderSchema = t.Object({ fmt: t.String(), name: t.String() })

export const HttpCheckSchema = t.Object(
  {
    addr: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    alpn: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    body: t.Optional(t.String()),
    body_log_format: t.Optional(t.String()),
    check_comment: t.Optional(t.String()),
    default: t.Optional(t.Boolean()),
    error_status: t.Optional(
      t.UnionEnum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'], { default: undefined }),
    ),
    exclamation_mark: t.Optional(t.Boolean()),
    headers: t.Optional(t.Array(ReturnHeaderSchema)),
    linger: t.Optional(t.Boolean()),
    match: t.Optional(
      t.UnionEnum(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring'], {
        default: undefined,
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    method: t.Optional(
      t.UnionEnum(
        ['HEAD', 'PUT', 'POST', 'GET', 'TRACE', 'PATCH', 'DELETE', 'CONNECT', 'OPTIONS'],
        { default: undefined },
      ),
    ),
    min_recv: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    ok_status: t.Optional(t.UnionEnum(['L7OK', 'L7OKC', 'L6OK', 'L4OK'], { default: undefined })),
    on_error: t.Optional(t.String()),
    on_success: t.Optional(t.String()),
    pattern: t.Optional(t.String()),
    port: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
    port_string: t.Optional(t.String()),
    proto: t.Optional(t.String()),
    send_proxy: t.Optional(t.Boolean()),
    sni: t.Optional(t.String()),
    ssl: t.Optional(t.Boolean()),
    'status-code': t.Optional(t.String()),
    tout_status: t.Optional(t.UnionEnum(['L7TOUT', 'L6TOUT', 'L4TOUT'], { default: undefined })),
    type: t.UnionEnum(
      [
        'comment',
        'connect',
        'disable-on-404',
        'expect',
        'send',
        'send-state',
        'set-var',
        'set-var-fmt',
        'unset-var',
      ],
      { default: undefined },
    ),
    uri: t.Optional(t.String()),
    uri_log_format: t.Optional(t.String()),
    var_expr: t.Optional(t.String()),
    var_format: t.Optional(t.String()),
    var_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    var_scope: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    version: t.Optional(t.String()),
    via_socks4: t.Optional(t.Boolean()),
  },
  { title: 'HTTP Check' },
)

export const HttpChecksSchema = t.Array(HttpCheckSchema, { title: 'HTTP Checks Array' })

export const HttpErrorRuleSchema = t.Object(
  {
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    return_content: t.Optional(t.String()),
    return_content_format: t.Optional(
      t.UnionEnum(
        ['default-errorfiles', 'errorfile', 'errorfiles', 'file', 'lf-file', 'string', 'lf-string'],
        { default: undefined },
      ),
    ),
    return_content_type: t.Optional(t.Union([t.String(), t.Null()])),
    return_hdrs: t.Optional(t.Array(ReturnHeaderSchema)),
    status: t.UnionEnum(
      [200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504],
      { default: undefined },
    ),
    type: t.Literal('status'),
  },
  {
    additionalProperties: false,
    example: { index: 0, status: 425, type: 'status' },
    title: 'HTTP Error Rule',
    description: 'HAProxy HTTP error rule configuration (corresponds to http-error directives)',
  },
)

export const HttpErrorRulesSchema = t.Array(HttpErrorRuleSchema, {
  title: 'HTTP Error Rules Array',
  description: 'HAProxy HTTP error rules array (corresponds to http-error directives)',
})

export const HttpRequestRuleSchema = t.Object(
  {
    acl_file: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    acl_keyfmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    auth_realm: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    bandwidth_limit_limit: t.Optional(t.String()),
    bandwidth_limit_name: t.Optional(t.String()),
    bandwidth_limit_period: t.Optional(t.String()),
    cache_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    capture_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    capture_len: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capture_sample: t.Optional(
      t.String({ pattern: '^(?:[A-Za-z]+\\("([A-Za-z\\s]+)"\\)|[A-Za-z]+)' }),
    ),
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    deny_status: t.Optional(t.Union([t.Integer({ minimum: 200, maximum: 599 }), t.Null()])),
    expr: t.Optional(t.String()),
    hdr_expr: t.Optional(t.String()),
    hdr_format: t.Optional(t.String()),
    hdr_match: t.Optional(t.String()),
    hdr_method: t.Optional(t.String()),
    hdr_name: t.Optional(t.String()),
    hdr_prefix: t.Optional(t.String()),
    hint_format: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    hint_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    log_level: t.Optional(
      t.UnionEnum(
        ['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'],
        { default: undefined },
      ),
    ),
    log_profile: t.Optional(t.String()),
    loggers: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    lua_params: t.Optional(t.String()),
    map_file: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    map_keyfmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    map_valuefmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    mark_value: t.Optional(t.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    method_fmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    nice_value: t.Optional(t.Integer({ minimum: -1024, maximum: 1024 })),
    no_early_hints: t.Optional(t.Boolean()),
    normalizer: t.Optional(
      t.UnionEnum(
        [
          'fragment-encode',
          'fragment-strip',
          'path-merge-slashes',
          'path-strip-dot',
          'path-strip-dotdot',
          'percent-decode-unreserved',
          'percent-to-uppercase',
          'query-sort-by-name',
        ],
        { default: undefined },
      ),
    ),
    normalizer_full: t.Optional(t.Boolean()),
    normalizer_strict: t.Optional(t.Boolean()),
    path_fmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    path_match: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    protocol: t.Optional(t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })),
    'query-fmt': t.Optional(t.String()),
    redir_code: t.Optional(
      t.Union([t.UnionEnum([301, 302, 303, 307, 308], { default: undefined }), t.Null()]),
    ),
    redir_option: t.Optional(t.String()),
    redir_type: t.Optional(t.UnionEnum(['location', 'prefix', 'scheme'], { default: undefined })),
    redir_value: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    resolvers: t.Optional(t.String()),
    return_content: t.Optional(t.String()),
    return_content_format: t.Optional(
      t.UnionEnum(
        ['default-errorfiles', 'errorfile', 'errorfiles', 'file', 'lf-file', 'string', 'lf-string'],
        { default: undefined },
      ),
    ),
    return_content_type: t.Optional(t.Union([t.String(), t.Null()])),
    return_hdrs: t.Optional(t.Array(ReturnHeaderSchema)),
    return_status_code: t.Optional(t.Union([t.Integer({ minimum: 200, maximum: 599 }), t.Null()])),
    rst_ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_expr: t.Optional(t.String()),
    sc_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_int: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    service_name: t.Optional(t.String()),
    spoe_engine: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    spoe_group: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    strict_mode: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    timeout: t.Optional(t.String()),
    timeout_type: t.Optional(
      t.UnionEnum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'], {
        default: undefined,
      }),
    ),
    tos_value: t.Optional(t.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    track_sc_key: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    track_sc_stick_counter: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    ),
    track_sc_table: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    type: t.UnionEnum(
      [
        'add-acl',
        'add-header',
        'add-headers-bin',
        'allow',
        'auth',
        'cache-use',
        'capture',
        'del-acl',
        'del-header',
        'del-headers-bin',
        'del-map',
        'deny',
        'disable-l7-retry',
        'do-resolve',
        'early-hint',
        'lua',
        'normalize-uri',
        'pause',
        'redirect',
        'reject',
        'replace-header',
        'replace-path',
        'replace-pathq',
        'replace-uri',
        'replace-value',
        'return',
        'sc-add-gpc',
        'sc-inc-gpc',
        'sc-inc-gpc0',
        'sc-inc-gpc1',
        'sc-set-gpt',
        'sc-set-gpt0',
        'send-spoe-group',
        'set-bc-mark',
        'set-bc-tos',
        'set-dst',
        'set-dst-port',
        'set-fc-mark',
        'set-fc-tos',
        'set-header',
        'set-headers-bin',
        'set-log-level',
        'set-map',
        'set-mark',
        'set-method',
        'set-nice',
        'set-path',
        'set-pathq',
        'set-priority-class',
        'set-priority-offset',
        'set-query',
        'set-src',
        'set-src-port',
        'set-timeout',
        'set-tos',
        'set-uri',
        'set-var',
        'set-var-fmt',
        'silent-drop',
        'strict-mode',
        'tarpit',
        'track-sc',
        'unset-var',
        'use-service',
        'wait-for-body',
        'wait-for-handshake',
        'set-bandwidth-limit',
        'set-retries',
        'do-log',
      ],
      { default: undefined },
    ),
    'uri-fmt': t.Optional(t.String()),
    'uri-match': t.Optional(t.String()),
    var_expr: t.Optional(t.String()),
    var_format: t.Optional(t.String()),
    var_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    var_scope: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    wait_at_least: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    wait_time: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  {
    additionalProperties: false,
    example: {
      cond: 'unless',
      cond_test: '{ src 192.168.0.0/16 }',
      hdr_format: '%T',
      hdr_name: 'X-Haproxy-Current-Date',
      index: 0,
      type: 'add-header',
    },
    title: 'HTTP Request Rule',
    description: 'HAProxy HTTP request rule configuration (corresponds to http-request directives)',
  },
)

export const HttpRequestRulesSchema = t.Array(HttpRequestRuleSchema, {
  title: 'HTTP Request Rules Array',
  description: 'HAProxy HTTP request rules array (corresponds to http-request directives)',
})

export const HttpResponseRuleSchema = t.Object(
  {
    acl_file: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    acl_keyfmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    bandwidth_limit_limit: t.Optional(t.String()),
    bandwidth_limit_name: t.Optional(t.String()),
    bandwidth_limit_period: t.Optional(t.String()),
    cache_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    capture_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    capture_sample: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    deny_status: t.Optional(t.Union([t.Integer({ minimum: 200, maximum: 599 }), t.Null()])),
    expr: t.Optional(t.String()),
    hdr_expr: t.Optional(t.String()),
    hdr_format: t.Optional(t.String()),
    hdr_match: t.Optional(t.String()),
    hdr_method: t.Optional(t.String()),
    hdr_name: t.Optional(t.String()),
    hdr_prefix: t.Optional(t.String()),
    log_level: t.Optional(
      t.UnionEnum(
        ['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'],
        { default: undefined },
      ),
    ),
    log_profile: t.Optional(t.String()),
    loggers: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    lua_params: t.Optional(t.String()),
    map_file: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    map_keyfmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    map_valuefmt: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    mark_value: t.Optional(t.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    nice_value: t.Optional(t.Integer({ minimum: -1024, maximum: 1024 })),
    redir_code: t.Optional(
      t.Union([t.UnionEnum([301, 302, 303, 307, 308], { default: undefined }), t.Null()]),
    ),
    redir_option: t.Optional(t.String()),
    redir_type: t.Optional(t.UnionEnum(['location', 'prefix', 'scheme'], { default: undefined })),
    redir_value: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    return_content: t.Optional(t.String()),
    return_content_format: t.Optional(
      t.UnionEnum(
        ['default-errorfiles', 'errorfile', 'errorfiles', 'file', 'lf-file', 'string', 'lf-string'],
        { default: undefined },
      ),
    ),
    return_content_type: t.Optional(t.Union([t.String(), t.Null()])),
    return_hdrs: t.Optional(t.Array(ReturnHeaderSchema)),
    return_status_code: t.Optional(t.Union([t.Integer({ minimum: 200, maximum: 599 }), t.Null()])),
    rst_ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_expr: t.Optional(t.String()),
    sc_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_int: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    spoe_engine: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    spoe_group: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    status: t.Optional(t.Integer({ minimum: 100, maximum: 999 })),
    status_reason: t.Optional(t.String()),
    strict_mode: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    timeout: t.Optional(t.String()),
    timeout_type: t.Optional(
      t.UnionEnum(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel'], {
        default: undefined,
      }),
    ),
    tos_value: t.Optional(t.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    track_sc_key: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    track_sc_stick_counter: t.Optional(
      t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    ),
    track_sc_table: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    type: t.UnionEnum(
      [
        'add-acl',
        'add-header',
        'add-headers-bin',
        'allow',
        'cache-store',
        'capture',
        'del-acl',
        'del-header',
        'del-headers-bin',
        'del-map',
        'deny',
        'lua',
        'pause',
        'redirect',
        'replace-header',
        'replace-value',
        'return',
        'sc-add-gpc',
        'sc-inc-gpc',
        'sc-inc-gpc0',
        'sc-inc-gpc1',
        'sc-set-gpt',
        'sc-set-gpt0',
        'send-spoe-group',
        'set-fc-mark',
        'set-fc-tos',
        'set-header',
        'set-headers-bin',
        'set-log-level',
        'set-map',
        'set-mark',
        'set-nice',
        'set-status',
        'set-timeout',
        'set-tos',
        'set-var',
        'set-var-fmt',
        'silent-drop',
        'strict-mode',
        'track-sc',
        'unset-var',
        'wait-for-body',
        'set-bandwidth-limit',
        'do-log',
      ],
      { default: undefined },
    ),
    var_expr: t.Optional(t.String()),
    var_format: t.Optional(t.String()),
    var_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    var_scope: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    wait_at_least: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    wait_time: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  {
    additionalProperties: false,
    example: {
      cond: 'unless',
      cond_test: '{ src 192.168.0.0/16 }',
      hdr_format: '%T',
      hdr_name: 'X-Haproxy-Current-Date',
      index: 0,
      type: 'add-header',
    },
    title: 'HTTP Response Rule',
    description:
      'HAProxy HTTP response rule configuration (corresponds to http-response directives)',
  },
)

export const HttpResponseRulesSchema = t.Array(HttpResponseRuleSchema, {
  title: 'HTTP Response Rules Array',
  description: 'HAProxy HTTP response rules array (corresponds to http-response directives)',
})

export const LogTargetSchema = t.Object(
  {
    address: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    facility: t.Optional(
      t.UnionEnum(
        [
          'kern',
          'user',
          'mail',
          'daemon',
          'auth',
          'syslog',
          'lpr',
          'news',
          'uucp',
          'cron',
          'auth2',
          'ftp',
          'ntp',
          'audit',
          'alert',
          'cron2',
          'local0',
          'local1',
          'local2',
          'local3',
          'local4',
          'local5',
          'local6',
          'local7',
        ],
        { default: undefined },
      ),
    ),
    format: t.Optional(
      t.UnionEnum(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw'], {
        default: undefined,
      }),
    ),
    global: t.Optional(t.Boolean()),
    length: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    level: t.Optional(
      t.UnionEnum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'], {
        default: undefined,
      }),
    ),
    loggers: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description:
          'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    minlevel: t.Optional(
      t.UnionEnum(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug'], {
        default: undefined,
      }),
    ),
    nolog: t.Optional(t.Boolean()),
    profile: t.Optional(t.String()),
    sample_range: t.Optional(t.String()),
    sample_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  {
    additionalProperties: false,
    title: 'Log Target',
    description: 'Per-instance logging of events and traffic.',
  },
)

export const LogTargetsSchema = t.Array(LogTargetSchema, {
  title: 'Log Target Array',
  description: 'HAProxy log target array (corresponds to log directives)',
})

export const ServerSwitchingRuleSchema = t.Object(
  {
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    target_server: t.String({ pattern: '^[^\\s]+$' }),
  },
  {
    additionalProperties: false,
    example: { cond: 'if', cond_test: '{ req.ssl_sni -i www.example.com }', target_server: 'www' },
    title: 'Server Switching Rule',
    description:
      'HAProxy server switching rule configuration (corresponds to use-server directive)',
  },
)

export const ServerSwitchingRulesSchema = t.Array(ServerSwitchingRuleSchema, {
  title: 'Server Switching Rules Array',
  description:
    'HAProxy backend server switching rules array (corresponds to use-server directives)',
})

export const ServerTemplateSchema = t.Intersect(
  [
    ServerParamsSchema,
    t.Object({
      fqdn: t.String(),
      id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
      metadata: t.Optional(t.Record(t.String(), t.Object({}))),
      num_or_range: t.String(),
      port: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
      prefix: t.String({ pattern: '^[^\\s]+$' }),
    }),
  ],
  {
    example: { fqdn: 'google.com', num_or_range: '1-3', port: 80, prefix: 'srv' },
    title: 'Server template',
    description: 'Set a template to initialize servers with shared parameters.',
  },
)

export const ServerSchema = t.Intersect(
  [
    ServerParamsSchema,
    t.Object({
      address: t.String({ pattern: '^[^\\s]+$' }),
      id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
      metadata: t.Optional(t.Record(t.String(), t.Object({}))),
      name: t.String({ pattern: '^[^\\s]+$' }),
      port: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
    }),
  ],
  {
    example: { address: '10.1.1.1', name: 'www', port: 8080 },
    title: 'Server',
    description: 'HAProxy backend server configuration',
  },
)

export const StickRuleSchema = t.Object(
  {
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    pattern: t.String({ pattern: '^[^\\s]+$' }),
    table: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    type: t.UnionEnum(['match', 'on', 'store-request', 'store-response'], { default: undefined }),
  },
  {
    additionalProperties: false,
    example: { pattern: 'src', type: 'match' },
    title: 'Stick Rule',
    description:
      'Define a pattern used to create an entry in a stickiness table or matching condition or associate a user to a server.',
  },
)

export const StickRulesSchema = t.Array(StickRuleSchema, {
  title: 'Stick Rules Array',
  description:
    'HAProxy backend stick rules array (corresponds to stick store-request, stick match, stick on, stick store-response)',
})

export const TcpCheckSchema = t.Object(
  {
    action: t.UnionEnum(
      [
        'comment',
        'connect',
        'expect',
        'send',
        'send-lf',
        'send-binary',
        'send-binary-lf',
        'set-var',
        'set-var-fmt',
        'unset-var',
      ],
      { default: undefined },
    ),
    addr: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    alpn: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    check_comment: t.Optional(t.String()),
    data: t.Optional(t.String()),
    default: t.Optional(t.Boolean()),
    error_status: t.Optional(
      t.UnionEnum(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'], { default: undefined }),
    ),
    exclamation_mark: t.Optional(t.Boolean()),
    fmt: t.Optional(t.String()),
    hex_fmt: t.Optional(t.String()),
    hex_string: t.Optional(t.String()),
    linger: t.Optional(t.Boolean()),
    match: t.Optional(
      t.UnionEnum(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf'], {
        default: undefined,
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    min_recv: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ok_status: t.Optional(t.UnionEnum(['L7OK', 'L7OKC', 'L6OK', 'L4OK'], { default: undefined })),
    on_error: t.Optional(t.String()),
    on_success: t.Optional(t.String()),
    pattern: t.Optional(t.String()),
    port: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
    port_string: t.Optional(t.String()),
    proto: t.Optional(t.String()),
    send_proxy: t.Optional(t.Boolean()),
    sni: t.Optional(t.String()),
    ssl: t.Optional(t.Boolean()),
    'status-code': t.Optional(t.String()),
    tout_status: t.Optional(t.UnionEnum(['L7TOUT', 'L6TOUT', 'L4TOUT'], { default: undefined })),
    var_expr: t.Optional(t.String()),
    var_fmt: t.Optional(t.String()),
    var_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    var_scope: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    via_socks4: t.Optional(t.Boolean()),
  },
  { title: 'TCP Check' },
)

export const TcpChecksSchema = t.Array(TcpCheckSchema, { title: 'TCP Checks Array' })

export const TcpRequestRuleSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(
        [
          'accept',
          'attach-srv',
          'capture',
          'do-resolve',
          'expect-netscaler-cip',
          'expect-proxy',
          'lua',
          'reject',
          'sc-add-gpc',
          'sc-inc-gpc',
          'sc-inc-gpc0',
          'sc-inc-gpc1',
          'sc-set-gpt',
          'sc-set-gpt0',
          'send-spoe-group',
          'set-bandwidth-limit',
          'set-bc-mark',
          'set-bc-tos',
          'set-dst-port',
          'set-dst',
          'set-fc-mark',
          'set-fc-tos',
          'set-log-level',
          'set-mark',
          'set-nice',
          'set-priority-class',
          'set-priority-offset',
          'set-src',
          'set-src-port',
          'set-tos',
          'set-var',
          'set-var-fmt',
          'silent-drop',
          'switch-mode',
          'track-sc',
          'unset-var',
          'use-service',
          'set-retries',
          'do-log',
        ],
        { default: undefined },
      ),
    ),
    bandwidth_limit_limit: t.Optional(t.String()),
    bandwidth_limit_name: t.Optional(t.String()),
    bandwidth_limit_period: t.Optional(t.String()),
    capture_len: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    capture_sample: t.Optional(
      t.String({ pattern: '^(?:[A-Za-z]+\\("([A-Za-z\\s]+)"\\)|[A-Za-z]+)' }),
    ),
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    expr: t.Optional(t.String()),
    gpt_value: t.Optional(t.String()),
    log_level: t.Optional(
      t.UnionEnum(
        ['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'],
        { default: undefined },
      ),
    ),
    log_profile: t.Optional(t.String()),
    loggers: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    lua_params: t.Optional(t.String()),
    mark_value: t.Optional(t.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    nice_value: t.Optional(t.Integer({ minimum: -1024, maximum: 1024 })),
    resolve_protocol: t.Optional(t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })),
    resolve_resolvers: t.Optional(t.String()),
    resolve_var: t.Optional(t.String()),
    rst_ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_idx: t.Optional(t.String()),
    sc_inc_id: t.Optional(t.String()),
    sc_int: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    server_name: t.Optional(t.String()),
    service_name: t.Optional(t.String()),
    spoe_engine_name: t.Optional(t.String()),
    spoe_group_name: t.Optional(t.String()),
    switch_mode_proto: t.Optional(t.String()),
    timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    tos_value: t.Optional(t.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    track_key: t.Optional(t.String()),
    track_stick_counter: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    track_table: t.Optional(t.String()),
    type: t.UnionEnum(['connection', 'content', 'inspect-delay', 'session'], {
      default: undefined,
    }),
    var_format: t.Optional(t.String()),
    var_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    var_scope: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  },
  {
    additionalProperties: false,
    example: { cond: 'if', cond_test: '{ src 192.168.0.0/16 }', index: 0, type: 'connection' },
    title: 'TCP Request Rule',
    description: 'HAProxy TCP Request Rule configuration (corresponds to tcp-request)',
  },
)

export const TcpRequestRulesSchema = t.Array(TcpRequestRuleSchema, {
  title: 'TCP Request Rules Array',
  description: 'HAProxy TCP request rules array (corresponds to tcp-request directive)',
})

export const TcpResponseRuleSchema = t.Object(
  {
    action: t.Optional(
      t.UnionEnum(
        [
          'accept',
          'close',
          'lua',
          'reject',
          'sc-add-gpc',
          'sc-inc-gpc',
          'sc-inc-gpc0',
          'sc-inc-gpc1',
          'sc-set-gpt',
          'sc-set-gpt0',
          'send-spoe-group',
          'set-bandwidth-limit',
          'set-fc-mark',
          'set-fc-tos',
          'set-log-level',
          'set-mark',
          'set-nice',
          'set-tos',
          'set-var',
          'set-var-fmt',
          'silent-drop',
          'unset-var',
          'do-log',
        ],
        { default: undefined },
      ),
    ),
    bandwidth_limit_limit: t.Optional(t.String()),
    bandwidth_limit_name: t.Optional(t.String()),
    bandwidth_limit_period: t.Optional(t.String()),
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    expr: t.Optional(t.String()),
    log_level: t.Optional(
      t.UnionEnum(
        ['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug', 'silent'],
        { default: undefined },
      ),
    ),
    log_profile: t.Optional(t.String()),
    loggers: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    lua_params: t.Optional(t.String()),
    mark_value: t.Optional(t.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    nice_value: t.Optional(t.Integer({ minimum: -1024, maximum: 1024 })),
    rst_ttl: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_expr: t.Optional(t.String()),
    sc_id: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    sc_int: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    spoe_engine: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    spoe_group: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    tos_value: t.Optional(t.String({ pattern: '^(0x[0-9A-Fa-f]+|[0-9]+)$' })),
    type: t.UnionEnum(['content', 'inspect-delay'], { default: undefined }),
    var_format: t.Optional(t.String()),
    var_name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    var_scope: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  },
  {
    additionalProperties: false,
    example: { cond: 'if', cond_test: '{ src 192.168.0.0/16 }', index: 0, type: 'content' },
    title: 'TCP Response Rule',
    description: 'HAProxy TCP Response Rule configuration (corresponds to tcp-response)',
  },
)

export const TcpResponseRulesSchema = t.Array(TcpResponseRuleSchema, {
  title: 'TCP Response Rules Array',
  description: 'HAProxy TCP response rules array (corresponds to tcp-response directive)',
})

export const BackendSchema = t.Intersect(
  [
    BackendBaseSchema,
    t.Object({
      acl_list: t.Optional(AclsSchema),
      filter_config_list: t.Optional(FilterConfigsSchema),
      filter_list: t.Optional(FiltersSchema),
      filter_rule_list: t.Optional(FilterRulesSchema),
      filter_sequence_list: t.Optional(FilterSequencesSchema),
      http_after_response_rule_list: t.Optional(HttpAfterResponseRulesSchema),
      http_check_list: t.Optional(HttpChecksSchema),
      http_error_rule_list: t.Optional(HttpErrorRulesSchema),
      http_request_rule_list: t.Optional(HttpRequestRulesSchema),
      http_response_rule_list: t.Optional(HttpResponseRulesSchema),
      log_target_list: t.Optional(LogTargetsSchema),
      server_switching_rule_list: t.Optional(ServerSwitchingRulesSchema),
      server_templates: t.Optional(t.Record(t.String(), ServerTemplateSchema)),
      servers: t.Optional(t.Record(t.String(), ServerSchema)),
      stick_rule_list: t.Optional(StickRulesSchema),
      tcp_check_rule_list: t.Optional(TcpChecksSchema),
      tcp_request_rule_list: t.Optional(TcpRequestRulesSchema),
      tcp_response_rule_list: t.Optional(TcpResponseRulesSchema),
    }),
  ],
  { description: 'Backend with all its children resources' },
)

export const BackendSwitchingRuleSchema = t.Object(
  {
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[^\\s]+$' }),
  },
  {
    additionalProperties: false,
    example: {
      cond: 'if',
      cond_test: '{ req.ssl_sni -i www.example.com }',
      index: 0,
      name: 'test_backend',
    },
    title: 'Backend Switching Rule',
    description:
      'HAProxy backend switching rule configuration (corresponds to use_backend directive)',
  },
)

export const BackendSwitchingRulesSchema = t.Array(BackendSwitchingRuleSchema, {
  title: 'Backend Switching Rules Array',
  description: 'HAProxy backend switching rules array (corresponds to use_backend directives)',
})

export const BackendsSchema = t.Array(BackendSchema, {
  title: 'Backends',
  description: 'HAProxy backends array',
})

export const BindParamsSchema = t.Object(
  {
    accept_netscaler_cip: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    accept_proxy: t.Optional(t.Boolean()),
    allow_0rtt: t.Optional(t.Boolean()),
    alpn: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    backlog: t.Optional(t.String()),
    ca_ignore_err: t.Optional(t.String()),
    ca_sign_file: t.Optional(t.String()),
    ca_sign_pass: t.Optional(t.String()),
    ca_verify_file: t.Optional(t.String()),
    cc: t.Optional(t.String()),
    ciphers: t.Optional(t.String()),
    ciphersuites: t.Optional(t.String()),
    client_sigalgs: t.Optional(t.String()),
    crl_file: t.Optional(t.String()),
    crt_ignore_err: t.Optional(t.String()),
    crt_list: t.Optional(
      t.String({
        description:
          "All of the certificate list files delimited by ':' as mentioned as a crt-list on the bind line.",
      }),
    ),
    curves: t.Optional(t.String()),
    default_crt_list: t.Optional(t.Array(t.String({ pattern: '^[^\\s]+$' }))),
    defer_accept: t.Optional(t.Boolean()),
    ecdhe: t.Optional(t.String()),
    expose_fd_listeners: t.Optional(t.Boolean()),
    force_sslv3: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of sslv3, and will be removed in a future release',
      }),
    ),
    force_strict_sni: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    force_tlsv10: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      }),
    ),
    force_tlsv11: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      }),
    ),
    force_tlsv12: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      }),
    ),
    force_tlsv13: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      }),
    ),
    generate_certificates: t.Optional(t.Boolean()),
    gid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    group: t.Optional(t.String()),
    guid_prefix: t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    http_hardening: t.Optional(
      t.String({
        pattern: '^[^\\s]+$',
        description:
          'Name of the http-hardening profile applied to connections accepted on this bind,\nor "auto" to use no explicit profile.\n',
      }),
    ),
    id: t.Optional(t.String()),
    idle_ping: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    interface: t.Optional(t.String()),
    ktls: t.Optional(t.UnionEnum(['on', 'off'], { default: undefined })),
    label: t.Optional(t.String()),
    level: t.Optional(
      t.UnionEnum(['user', 'operator', 'admin'], { example: 'user', default: undefined }),
    ),
    maxconn: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1234 })),
    mode: t.Optional(t.String()),
    mss: t.Optional(t.String()),
    namespace: t.Optional(t.String({ example: 'app' })),
    nbconn: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    nice: t.Optional(t.Integer({ maximum: 9007199254740991, example: 1 })),
    no_alpn: t.Optional(t.Boolean()),
    no_ca_names: t.Optional(t.Boolean()),
    no_sslv3: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of sslv3, and will be removed in a future release',
      }),
    ),
    no_strict_sni: t.Optional(t.Boolean()),
    no_tls_tickets: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of tls_tickets, and will be removed in a future release',
      }),
    ),
    no_tlsv10: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      }),
    ),
    no_tlsv11: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      }),
    ),
    no_tlsv12: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      }),
    ),
    no_tlsv13: t.Optional(
      t.Boolean({
        description:
          'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      }),
    ),
    npn: t.Optional(t.String()),
    prefer_client_ciphers: t.Optional(t.Boolean()),
    proto: t.Optional(t.String()),
    'quic-cc-algo': t.Optional(
      t.UnionEnum(['cubic', 'newreno', 'bbr', 'nocc'], { default: undefined }),
    ),
    'quic-force-retry': t.Optional(t.Boolean()),
    'quic-socket': t.Optional(t.UnionEnum(['connection', 'listener'], { default: undefined })),
    quic_cc_algo_burst_size: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 1024 }), t.Null()]),
    ),
    quic_cc_algo_max_window: t.Optional(
      t.Union([t.Integer({ minimum: 10, maximum: 4194304 }), t.Null()]),
    ),
    severity_output: t.Optional(
      t.UnionEnum(['none', 'number', 'string'], { example: 'none', default: undefined }),
    ),
    shards: t.Optional(t.String({ pattern: '^(by-thread|by-group|[0-9]+)$' })),
    sigalgs: t.Optional(t.String()),
    ssl: t.Optional(t.Boolean()),
    ssl_cafile: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    ssl_certificate: t.Optional(
      t.String({
        pattern: '^[^\\s]+$',
        description:
          "All of the certificates delimited by ':' as mentioned as a crt on the bind line.",
      }),
    ),
    ssl_max_ver: t.Optional(
      t.UnionEnum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'], { default: undefined }),
    ),
    ssl_min_ver: t.Optional(
      t.UnionEnum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'], { default: undefined }),
    ),
    sslv3: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    strict_sni: t.Optional(t.Boolean()),
    tcp_md5sig: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    tcp_ss: t.Optional(
      t.UnionEnum([1, 2, 3], {
        description:
          'Sets the TCP Save SYN option for all incoming connections instantiated from this listening socket',
        default: undefined,
      }),
    ),
    tcp_user_timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    tfo: t.Optional(t.Boolean()),
    thread: t.Optional(t.String()),
    tls_ticket_keys: t.Optional(t.String()),
    tls_tickets: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tlsv10: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tlsv11: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tlsv12: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tlsv13: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    transparent: t.Optional(t.Boolean()),
    uid: t.Optional(t.String()),
    user: t.Optional(t.String()),
    v4v6: t.Optional(t.Boolean()),
    v6only: t.Optional(t.Boolean()),
    verify: t.Optional(
      t.UnionEnum(['none', 'optional', 'required'], { example: 'none', default: undefined }),
    ),
  },
  { additionalProperties: false },
)

export const BindSchema = t.Intersect(
  [
    BindParamsSchema,
    t.Object(
      {
        address: t.Optional(t.String({ pattern: '^[^\\s]+$', example: '127.0.0.1' })),
        metadata: t.Optional(t.Record(t.String(), t.Object({}))),
        name: t.String({ pattern: '^[^\\s]+$' }),
        port: t.Optional(
          t.Union([t.Integer({ minimum: 1, maximum: 65535, example: 80 }), t.Null()]),
        ),
        'port-range-end': t.Optional(
          t.Union([t.Integer({ minimum: 1, maximum: 65535, example: 81 }), t.Null()]),
        ),
      },
      { additionalProperties: false },
    ),
  ],
  { title: 'Bind', description: 'HAProxy frontend bind configuration' },
)

export const BindsSchema = t.Array(BindSchema, {
  title: 'Binds',
  description: 'HAProxy frontend binds array (corresponds to bind directives)',
})

export const CacheSchema = t.Object(
  {
    early_hints: t.Optional(
      t.Union([
        t.Object({
          mode: t.UnionEnum(['on', 'off', 'only'], { default: undefined }),
          ratio: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 99 }), t.Null()])),
        }),
        t.Null(),
      ]),
    ),
    max_age: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    max_object_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    max_secondary_entries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    process_vary: t.Optional(t.Union([t.Boolean(), t.Null()])),
    total_max_size: t.Optional(t.Integer({ minimum: 1, maximum: 4095 })),
  },
  { title: 'Cache', description: 'HAPRoxy Cache section' },
)

export const CachesSchema = t.Array(CacheSchema, {
  title: 'Cache Sections',
  description: 'HAProxy caches array',
})

export const CaptureSchema = t.Object(
  {
    length: t.Integer({ maximum: 9007199254740991 }),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    type: t.UnionEnum(['request', 'response'], { default: undefined }),
  },
  { title: 'Declare Capture' },
)

export const CapturesSchema = t.Array(CaptureSchema, { title: 'Declare capture array' })

export const ConsulSchema = t.Object(
  {
    address: t.String({ pattern: '^[^\\s]+$' }),
    defaults: t.Optional(
      t.String({
        description: 'Name of the defaults section to be used in backends created by this service',
      }),
    ),
    description: t.Optional(t.String()),
    enabled: t.Boolean(),
    health_check_policy: t.Optional(
      t.UnionEnum(['none', 'any', 'all', 'min'], {
        description:
          "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
        default: 'none',
      }),
    ),
    health_check_policy_min: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(
      t.Union([t.String({ pattern: '^[^\\s]+$', description: 'Auto generated ID.' }), t.Null()]),
    ),
    mode: t.Optional(t.UnionEnum(['http', 'https'], { default: 'http' })),
    name: t.Optional(t.String()),
    namespace: t.Optional(t.String()),
    port: t.Integer({ minimum: 1, maximum: 65535 }),
    retry_timeout: t.Integer({
      minimum: 1,
      maximum: 9007199254740991,
      description: 'Duration in seconds in-between data pulling requests to the consul server',
    }),
    server_slots_base: t.Optional(t.Integer({ maximum: 9007199254740991, default: 10 })),
    server_slots_growth_increment: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    server_slots_growth_type: t.Optional(
      t.UnionEnum(['linear', 'exponential'], { default: 'exponential' }),
    ),
    service_allowlist: t.Optional(t.Array(t.String({ pattern: '^[^\\s]+$' }))),
    service_denylist: t.Optional(t.Array(t.String({ pattern: '^[^\\s]+$' }))),
    service_name_regexp: t.Optional(
      t.String({ description: 'Regular expression used to filter services by name.' }),
    ),
    token: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  },
  {
    additionalProperties: false,
    example: { address: '127.0.0.1', enabled: true, id: '0', port: 90, retry_timeout: 10 },
    title: 'Consul server',
    description: 'Consul server configuration',
  },
)

export const ConsulsSchema = t.Array(ConsulSchema, {
  title: 'Consuls',
  description: 'Consuls array',
})

export const CrtLoadSchema = t.Object(
  {
    acme: t.Optional(t.String({ description: 'ACME section name to use' })),
    alias: t.Optional(t.String({ description: 'Certificate alias' })),
    bits: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description:
            'Number of bits used with generate-dummy and the RSA key type (default 2048)',
        }),
        t.Null(),
      ]),
    ),
    certificate: t.String({ description: 'Certificate filename' }),
    curves: t.Optional(
      t.String({
        description: 'Curves used with generate-dummy and the ECDSA key type (default P-384)',
      }),
    ),
    domains: t.Optional(
      t.Array(t.String(), {
        description: 'List of domains used to generate the certificate with ACME',
      }),
    ),
    generate_dummy: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description:
          'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
        default: undefined,
      }),
    ),
    ips: t.Optional(
      t.Array(t.String(), {
        description: 'List of IP addresses included as IP SANs in the ACME certificate',
      }),
    ),
    issuer: t.Optional(t.String({ description: 'OCSP issuer filename' })),
    jwt: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description:
          'Allow this certificate to be used for JWT validation or decryption (default disabled)',
        default: undefined,
      }),
    ),
    key: t.Optional(t.String({ description: 'Private key filename' })),
    keytype: t.Optional(
      t.UnionEnum(['RSA', 'ECDSA'], {
        description: 'Private key type used with generate-dummy (default RSA)',
        default: undefined,
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    ocsp: t.Optional(t.String({ description: 'OCSP response filename' })),
    ocsp_update: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description: 'Automatic OCSP response update',
        default: undefined,
      }),
    ),
    sctl: t.Optional(t.String({ description: 'Signed Certificate Timestamp List filename' })),
  },
  {
    title: 'Certificate load action',
    description: 'Loads a certificate from a store with options',
  },
)

export const CrtLoadsSchema = t.Array(CrtLoadSchema, {
  description: 'List of certificates to load from a Certificate Store',
})

export const CrtStoreBaseSchema = t.Object(
  {
    crt_base: t.Optional(
      t.String({ description: 'Default directory to fetch SSL certificates from' }),
    ),
    key_base: t.Optional(
      t.String({ description: 'Default directory to fetch SSL private keys from' }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_]+$' }),
  },
  {
    additionalProperties: false,
    title: 'Certificate Store',
    description: 'Storage mechanism to load and store certificates used in the configuration',
  },
)

export const CrtStoreSchema = t.Intersect(
  [CrtStoreBaseSchema, t.Object({ crt_loads: t.Optional(t.Record(t.String(), CrtLoadSchema)) })],
  {
    title: 'Certificate Store',
    description: 'Storage mechanism to load and store certificates used in the configuration',
  },
)

export const CrtStoresSchema = t.Array(CrtStoreSchema, {
  description: 'List of Certificate Stores',
})

export const DebugOptionsSchema = t.Object({
  anonkey: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 4294967295 }), t.Null()])),
  counters: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  quick_exit: t.Optional(t.Boolean()),
  quiet: t.Optional(t.Boolean()),
  stress_level: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9 }), t.Null()])),
  zero_warning: t.Optional(t.Boolean()),
})

export const DefaultBindSchema = t.Intersect(
  [
    BindParamsSchema,
    t.Object({
      metadata: t.Optional(t.Record(t.String(), t.Object({}))),
      name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    }),
  ],
  { title: 'Default Bind', description: 'HAProxy default bind configuration' },
)

export const MonitorUriSchema = t.String()

export const DefaultsBaseSchema = t.Object(
  {
    abortonclose: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    accept_invalid_http_request: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    accept_invalid_http_response: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    accept_unsafe_violations_in_http_request: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    accept_unsafe_violations_in_http_response: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    adv_check: t.Optional(
      t.UnionEnum(
        [
          'httpchk',
          'ldap-check',
          'mysql-check',
          'pgsql-check',
          'redis-check',
          'smtpchk',
          'ssl-hello-chk',
          'tcp-check',
        ],
        { default: undefined },
      ),
    ),
    allbackups: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    backlog: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    balance: t.Optional(BalanceSchema),
    check_timeout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    checkcache: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    clflog: t.Optional(t.Boolean()),
    client_fin_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    client_hs_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    client_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    clitcpka: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    clitcpka_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    clitcpka_idle: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    clitcpka_intvl: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    compression: t.Optional(CompressionSchema),
    connect_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    contstats: t.Optional(t.Literal('enabled')),
    cookie: t.Optional(CookieSchema),
    default_backend: t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    default_server: t.Optional(DefaultServerSchema),
    disable_h2_upgrade: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    disabled: t.Optional(t.Boolean()),
    dontlog_normal: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    dontlognull: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    dynamic_cookie_key: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    email_alert: t.Optional(EmailAlertSchema),
    enabled: t.Optional(t.Boolean()),
    error_files: t.Optional(t.Array(ErrorfileSchema)),
    error_log_format: t.Optional(t.String()),
    errorfiles_from_http_errors: t.Optional(t.Array(ErrorfilesSchema)),
    errorloc302: t.Optional(ErrorlocSchema),
    errorloc303: t.Optional(ErrorlocSchema),
    external_check: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    external_check_command: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    external_check_path: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    forwarded: t.Optional(ForwardedSchema),
    forwardfor: t.Optional(ForwardforSchema),
    from: t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    fullconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    h1_case_adjust_bogus_client: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    h1_case_adjust_bogus_server: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    hash_balance_factor: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    hash_preserve_affinity: t.Optional(
      t.UnionEnum(['always', 'maxconn', 'maxqueue'], { default: undefined }),
    ),
    hash_type: t.Optional(HashTypeSchema),
    'http-buffer-request': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    'http-drop-request-trailers': t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    'http-drop-response-trailers': t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    http_connection_mode: t.Optional(
      t.UnionEnum(['httpclose', 'http-server-close', 'http-keep-alive'], { default: undefined }),
    ),
    http_ignore_probes: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    http_keep_alive_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    http_no_delay: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    http_pretend_keepalive: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    http_request_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    http_restrict_req_hdr_names: t.Optional(
      t.UnionEnum(['preserve', 'delete', 'reject'], { default: undefined }),
    ),
    http_reuse: t.Optional(
      t.UnionEnum(['aggressive', 'always', 'never', 'safe'], { default: undefined }),
    ),
    http_send_name_header: t.Optional(
      t.Union([t.String({ description: 'Add the server name to a request' }), t.Null()]),
    ),
    http_use_proxy_header: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    httpchk_params: t.Optional(HttpchkParamsSchema),
    httplog: t.Optional(t.Boolean()),
    httpslog: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    idle_close_on_response: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    independent_streams: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    load_server_state_from_file: t.Optional(
      t.UnionEnum(['global', 'local', 'none'], { default: undefined }),
    ),
    log_format: t.Optional(t.String()),
    log_format_sd: t.Optional(t.String()),
    log_health_checks: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    log_separate_errors: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    log_steps: t.Optional(
      t.Array(
        t.UnionEnum(['accept', 'request', 'connect', 'response', 'close', 'error', 'any'], {
          default: undefined,
        }),
      ),
    ),
    log_tag: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    logasap: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    max_keep_alive_queue: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'Maximum server queue size for maintaining keep-alive connections',
        }),
        t.Null(),
      ]),
    ),
    max_session_srv_conns: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    maxconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    mode: t.Optional(t.UnionEnum(['tcp', 'http', 'log'], { default: undefined })),
    monitor_uri: t.Optional(MonitorUriSchema),
    mysql_check_params: t.Optional(MysqlCheckParamsSchema),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    nolinger: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    originalto: t.Optional(OriginaltoSchema),
    persist: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    persist_rule: t.Optional(PersistRuleSchema),
    pgsql_check_params: t.Optional(PgsqlCheckParamsSchema),
    prefer_last_server: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    queue_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    rate_limit_sessions: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 4294967295 }), t.Null()]),
    ),
    redispatch: t.Optional(RedispatchSchema),
    retries: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    retry_on: t.Optional(
      t.String({ description: 'Specify when to attempt to automatically retry a failed request' }),
    ),
    server_fin_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    server_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    smtpchk_params: t.Optional(SmtpchkParamsSchema),
    socket_stats: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    source: t.Optional(SourceSchema),
    splice_auto: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    splice_request: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    splice_response: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    spop_check: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    srvtcpka: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    srvtcpka_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    srvtcpka_idle: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    srvtcpka_intvl: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    stats_options: t.Optional(StatsOptionsSchema),
    tarpit_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    tcp_clflog: t.Optional(t.Boolean()),
    tcp_smart_accept: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tcp_smart_connect: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tcpka: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tcplog: t.Optional(t.Boolean()),
    transparent: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tunnel_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    unique_id_format: t.Optional(t.String()),
    unique_id_header: t.Optional(t.String()),
    use_small_buffers: t.Optional(UseSmallBuffersSchema),
  },
  {
    additionalProperties: false,
    title: 'Defaults Base',
    description: 'HAProxy defaults configuration',
  },
)

export const QuicInitialRuleSchema = t.Object(
  {
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    log_profile: t.Optional(t.String()),
    loggers: t.Optional(
      t.Array(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }), {
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    type: t.UnionEnum(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log'], {
      default: undefined,
    }),
  },
  {
    additionalProperties: false,
    example: { type: 'reject' },
    title: 'QUIC Initial',
    description: 'QUIC Initial configuration',
  },
)

export const QuicInitialRulesSchema = t.Array(QuicInitialRuleSchema, {
  title: 'QUIC Initials Array',
})

export const DefaultsSchema = t.Intersect(
  [
    DefaultsBaseSchema,
    t.Object({
      acl_list: t.Optional(AclsSchema),
      filter_config_list: t.Optional(FilterConfigsSchema),
      filter_rule_list: t.Optional(FilterRulesSchema),
      filter_sequence_list: t.Optional(FilterSequencesSchema),
      http_after_response_rule_list: t.Optional(HttpAfterResponseRulesSchema),
      http_check_list: t.Optional(HttpChecksSchema),
      http_error_rule_list: t.Optional(HttpErrorRulesSchema),
      http_request_rule_list: t.Optional(HttpRequestRulesSchema),
      http_response_rule_list: t.Optional(HttpResponseRulesSchema),
      log_target_list: t.Optional(LogTargetsSchema),
      quic_initial_rule_list: t.Optional(QuicInitialRulesSchema),
      tcp_check_rule_list: t.Optional(TcpChecksSchema),
      tcp_request_rule_list: t.Optional(TcpRequestRulesSchema),
      tcp_response_rule_list: t.Optional(TcpResponseRulesSchema),
    }),
  ],
  { description: 'Defaults with all its children resources' },
)

export const DefaultsSectionsSchema = t.Array(DefaultsSchema, {
  title: 'Defaults Sections',
  description: 'HAProxy defaults sections array',
})

export const DeviceAtlasOptionsSchema = t.Object({
  json_file: t.Optional(t.String()),
  log_level: t.Optional(t.String()),
  properties_cookie: t.Optional(t.String()),
  separator: t.Optional(t.String()),
})

export const DgramBindSchema = t.Object(
  {
    address: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    interface: t.Optional(t.String()),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[^\\s]+$' }),
    namespace: t.Optional(t.String()),
    port: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
    'port-range-end': t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
    transparent: t.Optional(t.Boolean()),
  },
  { title: 'Dgram Bind', description: 'HAProxy log forward dgram bind configuration' },
)

export const DgramBindsSchema = t.Array(DgramBindSchema, {
  title: 'Dgram Bind',
  description: 'HAProxy dgram bind array',
})

export const EmailAlertsSchema = t.Array(EmailAlertSchema, {
  title: 'Email Alerts Array',
  description: 'Email Alerts array (corresponds to email-alert directives)',
})

export const EndpointSchema = t.Object(
  {
    description: t.Optional(t.String({ description: 'Endpoint description' })),
    title: t.Optional(t.String({ description: 'Endpoint title' })),
    url: t.Optional(t.String({ description: 'Path to the endpoint' })),
  },
  { title: 'Endpoint', description: 'Endpoint definition' },
)

export const EndpointsSchema = t.Array(EndpointSchema, {
  title: 'Endpoints Array',
  description: 'Collection of endpoints',
})

export const EnvironmentOptionsSchema = t.Object({
  presetenv: t.Optional(t.Array(t.Object({ name: t.String(), value: t.String() }))),
  resetenv: t.Optional(
    t.String({ description: 'Remove all environment variables except the ones specified' }),
  ),
  setenv: t.Optional(t.Array(t.Object({ name: t.String(), value: t.String() }))),
  unsetenv: t.Optional(
    t.String({ description: 'Removes environment variables specified in arguments' }),
  ),
})

export const ErrorSchema = t.Object(
  {
    code: t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
    message: t.Union([t.String(), t.Null()]),
  },
  { additionalProperties: t.String(), title: 'Error', description: 'API Error' },
)

export const FcgiLogStderrSchema = t.Object(
  {
    address: t.Optional(t.String()),
    facility: t.Optional(t.String({ title: 'Facility' })),
    format: t.Optional(t.String({ title: 'Format' })),
    global: t.Optional(t.Boolean({ title: 'Global' })),
    len: t.Optional(t.Integer({ maximum: 9007199254740991, title: 'Length' })),
    level: t.Optional(t.String({ title: 'Level' })),
    minlevel: t.Optional(t.String({ title: 'Minimum level' })),
    sample: t.Optional(
      t.Object(
        {
          ranges: t.String({ title: 'Range' }),
          size: t.Integer({ maximum: 9007199254740991, title: 'Size' }),
        },
        { title: 'Sample' },
      ),
    ),
  },
  {
    description:
      'Enables logging of STDERR messages that the FastCGI application reports.\nIt is an optional setting. By default, HAProxy Enterprise ignores STDERR messages.',
  },
)

export const FcgiPassHeaderSchema = t.Object(
  {
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    name: t.Optional(t.String()),
  },
  {
    description:
      'Specifies the name of a request header to pass to the FastCGI application.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.\nMost request headers are already available to the FastCGI application with the prefix "HTTP".\nThus, you only need this directive to pass headers that are purposefully omitted.\nCurrently, the headers "Authorization", "Proxy-Authorization", and hop-by-hop headers are omitted.\nNote that the headers "Content-type" and "Content-length" never pass to the FastCGI application because they are already converted into parameters.',
  },
)

export const FcgiSetParamSchema = t.Object(
  {
    cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
    cond_test: t.Optional(t.String()),
    format: t.Optional(t.String()),
    name: t.Optional(t.String()),
  },
  {
    description:
      'Sets a FastCGI parameter to pass to this application.\nIts value, defined by <format> can take a formatted string, the same as the log directive.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.',
  },
)

export const FcgiAppBaseSchema = t.Object(
  {
    docroot: t.String({
      description:
        'Defines the document root on the remote host. The parameter serves to build the default value of FastCGI parameters SCRIPT_FILENAME and PATH_TRANSLATED. It is a mandatory setting.',
    }),
    get_values: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description:
          'Enables or disables the retrieval of variables related to connection management.',
        default: undefined,
      }),
    ),
    index: t.Optional(
      t.String({
        description:
          'Defines the script name to append after a URI that ends with a slash ("/") to set the default value for the FastCGI parameter SCRIPT_NAME. It is an optional setting.',
      }),
    ),
    keep_conn: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description:
          'Tells the FastCGI application whether or not to keep the connection open after it sends a response. If disabled, the FastCGI application closes the connection after responding to this request.',
        default: undefined,
      }),
    ),
    log_stderrs: t.Optional(t.Array(FcgiLogStderrSchema)),
    max_reqs: t.Optional(
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Defines the maximum number of concurrent requests this application can accept. If the FastCGI application retrieves the variable FCGI_MAX_REQS during connection establishment, it can override this option. Furthermore, if the application does not do multiplexing, it will ignore this option.',
        default: 1,
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    mpxs_conns: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description:
          'Enables or disables the support of connection multiplexing. If the FastCGI application retrieves the variable FCGI_MPXS_CONNS during connection establishment, it can override this option.',
        default: undefined,
      }),
    ),
    name: t.String({ pattern: '^[^\\s]+$', description: 'Declares a FastCGI application' }),
    pass_headers: t.Optional(t.Array(FcgiPassHeaderSchema)),
    path_info: t.Optional(
      t.String({
        description:
          'Defines a regular expression to extract the script-name and the path-info from the URI.\nThus, <regex> must have two captures: the first to capture the script name, and the second to capture the path- info.\nIf not defined, it does not perform matching on the URI, and does not fill the FastCGI parameters PATH_INFO and PATH_TRANSLATED.',
      }),
    ),
    set_params: t.Optional(t.Array(FcgiSetParamSchema)),
  },
  { title: 'FCGI application base', description: 'HAProxy FastCGI application configuration' },
)

export const FcgiAppSchema = t.Intersect(
  [FcgiAppBaseSchema, t.Object({ acl_list: t.Optional(AclsSchema) })],
  { description: 'App with all its children resources' },
)

export const FcgiAppsSchema = t.Array(FcgiAppSchema)

export const FiftyOneDegreesOptionsSchema = t.Object({
  cache_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  data_file: t.Optional(t.String()),
  property_name_list: t.Optional(t.String()),
  property_separator: t.Optional(t.String()),
})

export const ForceBeSwitchSchema = t.Object(
  {
    cond: t.UnionEnum(['if', 'unless'], { default: undefined }),
    cond_test: t.String(),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
  },
  {
    title: 'Force Backend Switch Rule',
    description:
      'Allow content switching to select a backend instance even if it is\ndisabled or unpublished. May appear multiple times on a frontend.\n',
  },
)

export const ForceBeSwitchesSchema = t.Array(ForceBeSwitchSchema)

export const MonitorFailSchema = t.Object({
  cond: t.UnionEnum(['if', 'unless'], { default: undefined }),
  cond_test: t.String(),
})

export const FrontendBaseSchema = t.Object(
  {
    abortonclose: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    accept_invalid_http_request: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    accept_unsafe_violations_in_http_request: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    backlog: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    clflog: t.Optional(t.Boolean()),
    client_fin_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    client_hs_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    client_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    clitcpka: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    clitcpka_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    clitcpka_idle: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    clitcpka_intvl: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    compression: t.Optional(CompressionSchema),
    contstats: t.Optional(t.Literal('enabled')),
    default_backend: t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    description: t.Optional(t.String()),
    disable_h2_upgrade: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    disabled: t.Optional(t.Boolean()),
    dontlog_normal: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    dontlognull: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    email_alert: t.Optional(EmailAlertSchema),
    enabled: t.Optional(t.Boolean()),
    error_files: t.Optional(t.Array(ErrorfileSchema)),
    error_log_format: t.Optional(t.String()),
    errorfiles_from_http_errors: t.Optional(t.Array(ErrorfilesSchema)),
    errorloc302: t.Optional(ErrorlocSchema),
    errorloc303: t.Optional(ErrorlocSchema),
    forwarded: t.Optional(ForwardedSchema),
    forwardfor: t.Optional(ForwardforSchema),
    from: t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    guid: t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.:]+$' })),
    h1_case_adjust_bogus_client: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    'http-buffer-request': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    'http-drop-response-trailers': t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    http_connection_mode: t.Optional(
      t.UnionEnum(['httpclose', 'http-server-close', 'http-keep-alive'], { default: undefined }),
    ),
    http_ignore_probes: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    http_keep_alive_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    http_no_delay: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    http_request_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    http_restrict_req_hdr_names: t.Optional(
      t.UnionEnum(['preserve', 'delete', 'reject'], { default: undefined }),
    ),
    http_use_proxy_header: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    httplog: t.Optional(t.Boolean()),
    httpslog: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    idle_close_on_response: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
    ),
    independent_streams: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    log_format: t.Optional(t.String()),
    log_format_sd: t.Optional(t.String()),
    log_separate_errors: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    log_steps: t.Optional(
      t.Array(
        t.UnionEnum(['accept', 'request', 'connect', 'response', 'close', 'error', 'any'], {
          default: undefined,
        }),
      ),
    ),
    log_tag: t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.:${}"]+$' })),
    logasap: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    max_session_srv_conns: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    maxconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    mode: t.Optional(t.UnionEnum(['http', 'tcp'], { default: undefined })),
    monitor_fail: t.Optional(MonitorFailSchema),
    monitor_uri: t.Optional(MonitorUriSchema),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    nolinger: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    originalto: t.Optional(OriginaltoSchema),
    rate_limit_sessions: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 4294967295 }), t.Null()]),
    ),
    socket_stats: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    splice_auto: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    splice_request: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    splice_response: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    stats_options: t.Optional(StatsOptionsSchema),
    stick_table: t.Optional(ConfigStickTableSchema),
    tarpit_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    tcp_clflog: t.Optional(t.Boolean()),
    tcp_smart_accept: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tcpka: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tcplog: t.Optional(t.Boolean()),
    unique_id_format: t.Optional(t.String()),
    unique_id_header: t.Optional(t.String()),
  },
  {
    additionalProperties: false,
    example: {
      default_backend: 'test_backend',
      http_connection_mode: 'http-keep-alive',
      maxconn: 2000,
      mode: 'http',
      name: 'test_frontend',
    },
    title: 'Frontend Base',
    description: 'HAProxy frontend configuration',
  },
)

export const SslFrontUseSchema = t.Object(
  {
    allow_0rtt: t.Optional(t.Boolean()),
    alpn: t.Optional(t.String()),
    ca_file: t.Optional(t.String()),
    certificate: t.String({ pattern: '^[^\\s]+$', description: 'Certificate filename' }),
    ciphers: t.Optional(t.String()),
    ciphersuites: t.Optional(t.String()),
    client_sigalgs: t.Optional(t.String()),
    crl_file: t.Optional(t.String()),
    curves: t.Optional(t.String()),
    ecdhe: t.Optional(t.String()),
    issuer: t.Optional(t.String({ description: 'OCSP issuer filename' })),
    key: t.Optional(t.String({ description: 'Private key filename' })),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    no_alpn: t.Optional(t.Boolean()),
    no_ca_names: t.Optional(t.Boolean()),
    npn: t.Optional(t.String()),
    ocsp: t.Optional(t.String({ description: 'OCSP response filename' })),
    ocsp_update: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description: 'Automatic OCSP response update',
        default: undefined,
      }),
    ),
    sctl: t.Optional(t.String({ description: 'Signed Certificate Timestamp List filename' })),
    sigalgs: t.Optional(t.String()),
    ssl_max_ver: t.Optional(
      t.UnionEnum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'], { default: undefined }),
    ),
    ssl_min_ver: t.Optional(
      t.UnionEnum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'], { default: undefined }),
    ),
    verify: t.Optional(t.UnionEnum(['none', 'optional', 'required'], { default: undefined })),
  },
  {
    title: 'SSL Frontend Use certificate',
    description: 'Assign a certificate to the current frontend',
  },
)

export const SslFrontUsesSchema = t.Array(SslFrontUseSchema)

export const FrontendSchema = t.Intersect(
  [
    FrontendBaseSchema,
    t.Object({
      acl_list: t.Optional(AclsSchema),
      backend_switching_rule_list: t.Optional(BackendSwitchingRulesSchema),
      binds: t.Optional(t.Record(t.String(), BindSchema)),
      capture_list: t.Optional(CapturesSchema),
      filter_config_list: t.Optional(FilterConfigsSchema),
      filter_list: t.Optional(FiltersSchema),
      filter_rule_list: t.Optional(FilterRulesSchema),
      filter_sequence_list: t.Optional(FilterSequencesSchema),
      force_be_switch_list: t.Optional(ForceBeSwitchesSchema),
      http_after_response_rule_list: t.Optional(HttpAfterResponseRulesSchema),
      http_error_rule_list: t.Optional(HttpErrorRulesSchema),
      http_request_rule_list: t.Optional(HttpRequestRulesSchema),
      http_response_rule_list: t.Optional(HttpResponseRulesSchema),
      log_target_list: t.Optional(LogTargetsSchema),
      quic_initial_rule_list: t.Optional(QuicInitialRulesSchema),
      ssl_front_use_list: t.Optional(SslFrontUsesSchema),
      tcp_request_rule_list: t.Optional(TcpRequestRulesSchema),
    }),
  ],
  { description: 'Frontend with all its children resources' },
)

export const FrontendsSchema = t.Array(FrontendSchema, {
  title: 'Frontends',
  description: 'HAProxy frontends array',
})

export const GeneralFileSchema = t.Object(
  {
    description: t.Optional(t.String()),
    file: t.Optional(t.String()),
    id: t.Optional(t.String()),
    size: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'File size in bytes.' }),
        t.Null(),
      ]),
    ),
    storage_name: t.Optional(t.String()),
  },
  { title: 'General use file', description: 'General use file' },
)

export const GeneralFilesSchema = t.Array(GeneralFileSchema, {
  title: 'General Files Array',
  description: 'Array of general use files',
})

export const HttpClientOptionsSchema = t.Object({
  resolvers_disabled: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  resolvers_id: t.Optional(t.String()),
  resolvers_prefer: t.Optional(t.UnionEnum(['ipv4', 'ipv6'], { default: undefined })),
  retries: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  ssl_ca_file: t.Optional(t.String()),
  ssl_verify: t.Optional(
    t.Union([t.UnionEnum(['', 'none', 'required'], { default: undefined }), t.Null()]),
  ),
  timeout_connect: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const HttpCodesSchema = t.Object({ value: t.String({ pattern: '^[a-zA-Z0-9 +\\-,]+$' }) })

export const JwtOptionsSchema = t.Object({
  allow_none_alg: t.Optional(
    t.Boolean({
      description: 'Allow unsigned JWTs using the none algorithm in the jwt_verify converter.',
    }),
  ),
  decrypt_alg_list: t.Optional(
    t.String({
      description:
        'Colon-separated list of allowed JWT decryption algorithms; supports ALL and exclusions prefixed with !.',
    }),
  ),
  decrypt_enc_list: t.Optional(
    t.String({
      description:
        'Colon-separated list of allowed JWT encryption algorithms; supports ALL and exclusions prefixed with !.',
    }),
  ),
})

export const LuaOptionsSchema = t.Object({
  load_per_thread: t.Optional(t.String()),
  loads: t.Optional(t.Array(t.Object({ file: t.String({ pattern: '^[^\\s]+$' }) }))),
  prepend_path: t.Optional(
    t.Array(
      t.Object({
        path: t.String({ pattern: '^[^\\s]+$' }),
        type: t.Optional(t.UnionEnum(['path', 'cpath'], { default: undefined })),
      }),
    ),
  ),
})

export const OcspUpdateOptionsSchema = t.Object({
  disable: t.Optional(t.Union([t.Boolean({ default: false }), t.Null()])),
  httpproxy: t.Optional(
    t.Object({
      address: t.Optional(t.String({ pattern: '^[^\\s]+$', example: '127.0.0.1' })),
      port: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535, example: 80 }), t.Null()])),
    }),
  ),
  maxdelay: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Sets the maximum interval between two automatic updates of the same OCSP response.This time is expressed in seconds',
      }),
      t.Null(),
    ]),
  ),
  mindelay: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Sets the minimum interval between two automatic updates of the same OCSP response. This time is expressed in seconds',
      }),
      t.Null(),
    ]),
  ),
  mode: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
})

export const PerformanceOptionsSchema = t.Object({
  busy_polling: t.Optional(t.Boolean()),
  fd_hard_limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  max_spread_checks: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  maxcompcpuusage: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  maxcomprate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum per-process input compression rate',
    }),
  ),
  maxconn: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  maxconnrate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum per-process number of concurrent connections',
    }),
  ),
  maxpipes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  maxsessrate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum per-process number of sessions per second',
    }),
  ),
  maxzlibmem: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum amount of RAM in megabytes per process usable by the zlib',
    }),
  ),
  no_memory_trimming: t.Optional(
    t.Boolean({
      description: 'Disables memory trimming (malloc_trim) on memory shortage or reload',
    }),
  ),
  noepoll: t.Optional(
    t.Boolean({ description: 'Disable the use of the "epoll" event polling system on Linux' }),
  ),
  noevports: t.Optional(
    t.Boolean({
      description:
        'Disable the use of the event ports event polling system on SunOS system derived from Solaris 10 and later',
    }),
  ),
  nogetaddrinfo: t.Optional(
    t.Boolean({ description: 'Disable the use of getaddrinfo for name resolving' }),
  ),
  nokqueue: t.Optional(
    t.Boolean({ description: 'Disable the use of the "kqueue" event polling system on BSD' }),
  ),
  noktls: t.Optional(
    t.Boolean({
      description: 'Disables the use of ktls. It is equivalent to the command line argument "-dT"',
    }),
  ),
  nopoll: t.Optional(
    t.Boolean({ description: 'Disable the use of the "poll" event polling system' }),
  ),
  noreuseport: t.Optional(t.Boolean()),
  nosplice: t.Optional(
    t.Boolean({ description: 'Disable the use of kernel tcp splicing between sockets on Linux' }),
  ),
  profiling_memory: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Enable or disables per-function memory profiling',
      default: undefined,
    }),
  ),
  profiling_tasks: t.Optional(
    t.UnionEnum(['auto', 'enabled', 'disabled'], {
      description: 'Enable or disables per-task CPU profiling',
      default: undefined,
    }),
  ),
  server_state_base: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  server_state_file: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
  spread_checks: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Add some randomness in the check interval',
    }),
  ),
  thread_hard_limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const SslOptionsSchema = t.Object({
  acme_scheduler: t.Optional(t.UnionEnum(['auto', 'off'], { default: undefined })),
  ca_base: t.Optional(t.String()),
  crt_base: t.Optional(t.String()),
  default_bind_ciphers: t.Optional(t.String()),
  default_bind_ciphersuites: t.Optional(t.String()),
  default_bind_client_sigalgs: t.Optional(t.String()),
  default_bind_curves: t.Optional(t.String()),
  default_bind_options: t.Optional(t.String()),
  default_bind_sigalgs: t.Optional(t.String()),
  default_server_ciphers: t.Optional(t.String()),
  default_server_ciphersuites: t.Optional(t.String()),
  default_server_client_sigalgs: t.Optional(t.String()),
  default_server_curves: t.Optional(t.String()),
  default_server_options: t.Optional(t.String()),
  default_server_sigalgs: t.Optional(t.String()),
  dh_param_file: t.Optional(t.String()),
  engines: t.Optional(
    t.Array(
      t.Object({ algorithms: t.Optional(t.Union([t.String(), t.Null()])), name: t.String() }),
    ),
  ),
  issuers_chain_path: t.Optional(t.String()),
  key_base: t.Optional(t.String()),
  load_extra_del_ext: t.Optional(
    t.Boolean({
      description:
        'Remove the certificate file extension before appending the extra file extension (foobar.crt loads foobar.key instead of foobar.crt.key)',
    }),
  ),
  load_extra_files: t.Optional(t.String()),
  maxsslconn: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum per-process number of concurrent SSL connections',
    }),
  ),
  maxsslrate: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum per-process number of SSL sessions per second',
    }),
  ),
  mode_async: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  passphrase_cmd: t.Optional(t.String()),
  propquery: t.Optional(t.String()),
  provider: t.Optional(t.String()),
  provider_path: t.Optional(t.String()),
  security_level: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 5 }), t.Null()])),
  server_verify: t.Optional(t.UnionEnum(['none', 'required'], { default: undefined })),
  skip_self_issued_ca: t.Optional(t.Boolean()),
})

export const TuneBufferOptionsSchema = t.Object({
  buffers_limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  buffers_reserve: t.Optional(t.Integer({ minimum: 2, maximum: 9007199254740991 })),
  bufsize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  bufsize_large: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Size in bytes of large buffers. By default, support for large buffers is not enabled.',
      }),
      t.Null(),
    ]),
  ),
  bufsize_small: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description: 'Size of small buffers (for memory-restrained situations)',
      }),
      t.Null(),
    ]),
  ),
  pipesize: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  rcvbuf_backend: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  rcvbuf_client: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  rcvbuf_frontend: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  rcvbuf_server: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  recv_enough: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sndbuf_backend: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  sndbuf_client: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  sndbuf_frontend: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  sndbuf_server: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const TuneLuaOptionsSchema = t.Object({
  bool_sample_conversion: t.Optional(
    t.UnionEnum(['normal', 'pre-3.1-bug'], { default: undefined }),
  ),
  burst_timeout: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  forced_yield: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  log_loggers: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  log_stderr: t.Optional(t.UnionEnum(['auto', 'enabled', 'disabled'], { default: undefined })),
  maxmem: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  openlibs: t.Optional(
    t.String({
      description:
        'Selects which Lua standard libraries are loaded. Accepts "all", "none", or a comma-separated list of: table, io, os, string, math, utf8, package, debug.',
    }),
  ),
  service_timeout: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  session_timeout: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  task_timeout: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
})

export const TuneOptionsSchema = t.Object({
  applet_zero_copy_forwarding: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Enables of disabled the zero-copy forwarding of data for the applets',
      default: undefined,
    }),
  ),
  cli_max_payload_size: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum size in bytes allowed for the payload passed to a command on the CLI',
      }),
      t.Null(),
    ]),
  ),
  comp_maxlevel: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  defaults_purge: t.Optional(t.Boolean()),
  disable_fast_forward: t.Optional(t.Boolean()),
  disable_zero_copy_forwarding: t.Optional(t.Boolean()),
  epoll_mask_events: t.Optional(
    t.Array(t.UnionEnum(['err', 'hup', 'rdhup'], { default: undefined })),
  ),
  events_max_events_at_once: t.Optional(t.Integer({ minimum: 1, maximum: 10000 })),
  fail_alloc: t.Optional(t.Boolean()),
  fd_edge_triggered: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  glitches_kill_cpu_usage: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 100 }), t.Null()])),
  h1_be_glitches_threshold: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  h1_fe_glitches_threshold: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  h1_zero_copy_fwd_recv: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'enable or disable the zero-copy receives of data for the HTTP/1 multiplexer',
      default: undefined,
    }),
  ),
  h1_zero_copy_fwd_send: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'enable or disable the zero-copy sends of data for the HTTP/1 multiplexer',
      default: undefined,
    }),
  ),
  h2_be_glitches_threshold: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Automatically kill a backend connection past a number of glitches',
      }),
      t.Null(),
    ]),
  ),
  h2_be_initial_window_size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Initial window size for outgoing connections',
    }),
  ),
  h2_be_max_concurrent_streams: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of concurrent streams per outgoing connection',
    }),
  ),
  h2_be_max_frames_at_once: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum number of HTTP/2 incoming frames processed at once on a backend connection',
    }),
  ),
  h2_be_rxbuf: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'HTTP/2 receive buffer size for outgoing connections',
      }),
      t.Null(),
    ]),
  ),
  h2_fe_glitches_threshold: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Automatically kill a frontend connection past a number of glitches',
      }),
      t.Null(),
    ]),
  ),
  h2_fe_initial_window_size: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Initial window size for incoming connections',
    }),
  ),
  h2_fe_max_concurrent_streams: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of concurrent streams per incoming connection',
    }),
  ),
  h2_fe_max_frames_at_once: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum number of HTTP/2 incoming frames processed at once on a frontend connection',
    }),
  ),
  h2_fe_max_rst_at_once: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description:
        'Maximum number of HTTP/2 incoming RST_STREAM frames processed at once on a frontend connection',
    }),
  ),
  h2_fe_max_total_streams: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum number of total streams processed per incoming HTTP/2 connection',
      }),
      t.Null(),
    ]),
  ),
  h2_fe_rxbuf: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'HTTP/2 receive buffer size for incoming connections',
      }),
      t.Null(),
    ]),
  ),
  h2_header_table_size: t.Optional(t.Integer({ maximum: 65535 })),
  h2_initial_window_size: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  h2_log_errors: t.Optional(
    t.UnionEnum(['none', 'connection', 'stream'], {
      description: 'Level of HTTP/2 demultiplexer errors that will generate a log',
      default: undefined,
    }),
  ),
  h2_max_concurrent_streams: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  h2_max_frame_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  h2_zero_copy_fwd_send: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'enable or disable the zero-copy sends of data for the HTTP/2 multiplexer',
      default: undefined,
    }),
  ),
  http_cookielen: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  http_logurilen: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  http_maxhdr: t.Optional(t.Integer({ minimum: 1, maximum: 32767 })),
  idle_pool_shared: t.Optional(
    t.UnionEnum(['enabled', 'disabled', 'full'], { default: undefined }),
  ),
  idletimer: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 65535 }), t.Null()])),
  listener_default_shards: t.Optional(
    t.UnionEnum(['by-process', 'by-thread', 'by-group'], { default: undefined }),
  ),
  listener_multi_queue: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  max_checks_per_thread: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  max_rules_at_once: t.Optional(
    t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
  ),
  maxaccept: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  maxpollevents: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  maxrewrite: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  memory_hot_size: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  notsent_lowat_client: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  notsent_lowat_server: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  pattern_cache_size: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  peers_max_updates_at_once: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      description: 'Maximum number of stick-table updates at once',
    }),
  ),
  pool_high_fd_ratio: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  pool_low_fd_ratio: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  pt_zero_copy_forwarding: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'enable or disable the zero-copy forwarding of data for the pass-through multiplexer',
      default: undefined,
    }),
  ),
  renice_runtime: t.Optional(
    t.Union([
      t.Integer({
        minimum: -20,
        maximum: 19,
        description: 'Scheduling priority applied after the configuration parsing',
      }),
      t.Null(),
    ]),
  ),
  renice_startup: t.Optional(
    t.Union([
      t.Integer({
        minimum: -20,
        maximum: 19,
        description: 'Scheduling priority applied before the rest of the configuration',
      }),
      t.Null(),
    ]),
  ),
  ring_queues: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Number of write queues in front of ring buffers',
      }),
      t.Null(),
    ]),
  ),
  runqueue_depth: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  sched_low_latency: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  stick_counters: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  streams_elasticity: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'Target ratio of streams per frontend connection relative to the maximum number of concurrent connections',
      }),
      t.Null(),
    ]),
  ),
  takeover_other_tg_connections: t.Optional(
    t.UnionEnum(['none', 'restricted', 'full'], { default: undefined }),
  ),
})

export const TuneQuicOptionsSchema = t.Object({
  be_cc_cubic_min_losses: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Number of lost packets needed for Cubic to consider a loss event on QUIC backend connections',
      }),
      t.Null(),
    ]),
  ),
  be_cc_hystart: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Enables or disables the HyStart++ algorithm on QUIC backend connections',
      default: undefined,
    }),
  ),
  be_cc_max_frame_loss: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of times a single QUIC frame can be marked as lost before a backend connection is closed',
      }),
      t.Null(),
    ]),
  ),
  be_cc_max_win_size: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum congestion window size of a QUIC backend connection',
      }),
      t.Null(),
    ]),
  ),
  be_cc_reorder_ratio: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description: 'Ratio applied to the packet reordering threshold on QUIC backend connections',
      }),
      t.Null(),
    ]),
  ),
  be_max_idle_timeout: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'QUIC max_idle_timeout transport parameter on the backend side',
      }),
      t.Null(),
    ]),
  ),
  be_sec_glitches_threshold: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Automatically kill a QUIC backend connection past a number of glitches',
      }),
      t.Null(),
    ]),
  ),
  be_stream_data_ratio: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'Limit of the data bytes in flight per stream, as a percentage of the QUIC backend stream rxbuf',
      }),
      t.Null(),
    ]),
  ),
  be_stream_max_concurrent: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum number of concurrent bidirectional streams per QUIC backend connection',
      }),
      t.Null(),
    ]),
  ),
  be_stream_rxbuf: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Limit of the data bytes in flight over a QUIC backend connection',
      }),
      t.Null(),
    ]),
  ),
  be_tx_pacing: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Enables or disables pacing for QUIC emission on the backend side',
      default: undefined,
    }),
  ),
  be_tx_udp_gso: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Enables or disables UDP GSO for QUIC emission on the backend side',
      default: undefined,
    }),
  ),
  fe_cc_cubic_min_losses: t.Optional(
    t.Union([
      t.Integer({
        minimum: 1,
        maximum: 9007199254740991,
        description:
          'Number of lost packets needed for Cubic to consider a loss event on QUIC frontend connections',
      }),
      t.Null(),
    ]),
  ),
  fe_cc_hystart: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Enables or disables the HyStart++ algorithm on QUIC frontend connections',
      default: undefined,
    }),
  ),
  fe_cc_max_frame_loss: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of times a single QUIC frame can be marked as lost before a frontend connection is closed',
      }),
      t.Null(),
    ]),
  ),
  fe_cc_max_win_size: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum congestion window size of a QUIC frontend connection',
      }),
      t.Null(),
    ]),
  ),
  fe_cc_reorder_ratio: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'Ratio applied to the packet reordering threshold on QUIC frontend connections',
      }),
      t.Null(),
    ]),
  ),
  fe_max_idle_timeout: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description: 'QUIC max_idle_timeout transport parameter on the frontend side',
      }),
      t.Null(),
    ]),
  ),
  fe_sec_glitches_threshold: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Automatically kill a QUIC frontend connection past a number of glitches',
      }),
      t.Null(),
    ]),
  ),
  fe_sec_retry_threshold: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Number of half open connections past which QUIC Retry is enabled on all listeners',
      }),
      t.Null(),
    ]),
  ),
  fe_sock_per_conn: t.Optional(
    t.UnionEnum(['default-on', 'force-off'], {
      description:
        'Whether QUIC frontend connections allocate a dedicated socket or share the listener one',
      default: undefined,
    }),
  ),
  fe_stream_data_ratio: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'Limit of the data bytes in flight per stream, as a percentage of the QUIC frontend stream rxbuf',
      }),
      t.Null(),
    ]),
  ),
  fe_stream_max_concurrent: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum number of concurrent bidirectional streams per QUIC frontend connection',
      }),
      t.Null(),
    ]),
  ),
  fe_stream_rxbuf: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Limit of the data bytes in flight over a QUIC frontend connection',
      }),
      t.Null(),
    ]),
  ),
  fe_tx_pacing: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Enables or disables pacing for QUIC emission on the frontend side',
      default: undefined,
    }),
  ),
  fe_tx_udp_gso: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Enables or disables UDP GSO for QUIC emission on the frontend side',
      default: undefined,
    }),
  ),
  frontend_max_idle_timeout: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 9007199254740991,
        description:
          'This field is deprecated in favor of fe_max_idle_timeout, which takes precedence when both are set, and will be removed in a future release',
      }),
      t.Null(),
    ]),
  ),
  frontend_max_streams_bidi: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This field is deprecated in favor of fe_stream_max_concurrent, which takes precedence when both are set, and will be removed in a future release',
      }),
      t.Null(),
    ]),
  ),
  frontend_max_tx_memory: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This field is deprecated in favor of mem_tx_max, which takes precedence when both are set, and will be removed in a future release',
      }),
      t.Null(),
    ]),
  ),
  frontend_stream_max_total: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum number of requests handled by a single QUIC frontend connection before graceful shutdown',
      }),
      t.Null(),
    ]),
  ),
  listen: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description:
        'Enables or disables the QUIC listeners, which are still created when disabled but do not receive datagrams',
      default: undefined,
    }),
  ),
  max_frame_loss: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This field is deprecated in favor of fe_cc_max_frame_loss, which takes precedence when both are set, and will be removed in a future release',
      }),
      t.Null(),
    ]),
  ),
  mem_tx_max: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Maximum amount of memory usable by the QUIC stack for emission',
      }),
      t.Null(),
    ]),
  ),
  reorder_ratio: t.Optional(
    t.Union([
      t.Integer({
        minimum: 0,
        maximum: 100,
        description:
          'This field is deprecated in favor of fe_cc_reorder_ratio, which takes precedence when both are set, and will be removed in a future release',
      }),
      t.Null(),
    ]),
  ),
  retry_threshold: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'This field is deprecated in favor of fe_sec_retry_threshold, which takes precedence when both are set, and will be removed in a future release',
      }),
      t.Null(),
    ]),
  ),
  sec_stateless_reset_rate: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description:
          'Maximum number of QUIC Stateless Reset packets emitted per second across all threads',
      }),
      t.Null(),
    ]),
  ),
  socket_owner: t.Optional(
    t.UnionEnum(['listener', 'connection'], {
      description:
        'This field is deprecated in favor of fe_sock_per_conn, which takes precedence when both are set, and will be removed in a future release. The value connection maps to default-on and listener to force-off',
      default: undefined,
    }),
  ),
  zero_copy_fwd_send: t.Optional(
    t.UnionEnum(['enabled', 'disabled'], {
      description: 'Enables or disables the zero-copy sends for the QUIC multiplexer',
      default: undefined,
    }),
  ),
})

export const TuneSslOptionsSchema = t.Object({
  cachesize: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  capture_buffer_size: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  certificate_compression: t.Optional(t.UnionEnum(['auto', 'disabled'], { default: undefined })),
  ctx_cache_size: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  default_dh_param: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  force_private_cache: t.Optional(t.Boolean()),
  hard_maxrecord: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()])),
  keylog: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
  lifetime: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
  maxrecord: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ocsp_update_max_delay: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'SSL Maximum Interval Between Two Automatic Updates of the same OCSP Response',
      }),
      t.Null(),
    ]),
  ),
  ocsp_update_min_delay: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'SSL Minimum Interval Between Two Automatic Updates of the same OCSP Response',
      }),
      t.Null(),
    ]),
  ),
})

export const TuneVarsOptionsSchema = t.Object({
  global_max_size: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  proc_max_size: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  reqres_max_size: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  sess_max_size: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  txn_max_size: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const TuneZlibOptionsSchema = t.Object({
  memlevel: t.Optional(t.Integer({ minimum: 1, maximum: 9 })),
  windowsize: t.Optional(t.Integer({ minimum: 8, maximum: 15 })),
})

export const WurflOptionsSchema = t.Object({
  cache_size: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'Sets the WURFL Useragent cache size' }),
  ),
  data_file: t.Optional(t.String({ description: 'The path of the WURFL data file' })),
  information_list: t.Optional(
    t.String({ description: 'A space-delimited list of WURFL capabilities' }),
  ),
  information_list_separator: t.Optional(
    t.String({
      description:
        'A char that will be used to separate values in a response header containing WURFL results',
    }),
  ),
  patch_file: t.Optional(t.String({ description: 'A list of WURFL patch file paths' })),
})

export const GlobalBaseSchema = t.Object(
  {
    chroot: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    close_spread_time: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    cluster_secret: t.Optional(t.String()),
    cpu_affinity: t.Optional(
      t.Object(
        {
          affinity: t.UnionEnum(['per-core', 'per-group', 'auto', 'per-thread', 'per-ccx'], {
            default: undefined,
          }),
          argument: t.Optional(
            t.UnionEnum(['auto', 'loose'], {
              description: 'Optional argument used together with the per-group affinity.',
              default: undefined,
            }),
          ),
        },
        {
          description:
            'Defines how threads are bound to cpus. Mirrors the HAProxy 3.4 cpu-affinity directive.\n',
        },
      ),
    ),
    cpu_maps: t.Optional(t.Array(t.Object({ cpu_set: t.String(), process: t.String() }))),
    cpu_policy: t.Optional(
      t.UnionEnum(
        [
          'none',
          'efficiency',
          'first-usable-node',
          'group-by-2-ccx',
          'group-by-2-clusters',
          'group-by-3-ccx',
          'group-by-3-clusters',
          'group-by-4-ccx',
          'group-by-4-cluster',
          'group-by-ccx',
          'group-by-cluster',
          'performance',
          'resource',
        ],
        { default: undefined },
      ),
    ),
    cpu_set: t.Optional(
      t.Array(
        t.Object({
          directive: t.UnionEnum(
            [
              'reset',
              'drop-cpu',
              'only-cpu',
              'drop-node',
              'only-node',
              'drop-cluster',
              'only-cluster',
              'drop-core',
              'only-core',
              'drop-thread',
              'only-thread',
            ],
            { default: undefined },
          ),
          set: t.Optional(t.String()),
        }),
      ),
    ),
    daemon: t.Optional(t.Boolean()),
    debug_options: t.Optional(DebugOptionsSchema),
    default_path: t.Optional(
      t.Object({
        path: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
        type: t.UnionEnum(['current', 'config', 'parent', 'origin'], { default: undefined }),
      }),
    ),
    description: t.Optional(t.String({ description: 'Text that describes the instance' })),
    device_atlas_options: t.Optional(DeviceAtlasOptionsSchema),
    dns_accept_family: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    environment_options: t.Optional(EnvironmentOptionsSchema),
    expose_deprecated_directives: t.Optional(t.Boolean()),
    expose_experimental_directives: t.Optional(t.Boolean()),
    external_check: t.Optional(t.Boolean()),
    fifty_one_degrees_options: t.Optional(FiftyOneDegreesOptionsSchema),
    filter_api: t.Optional(t.UnionEnum(['default', 'downgrade-to-legacy'], { default: undefined })),
    force_cfg_parser_pause: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Pause the configuration parser to simulate long reloads',
        }),
        t.Null(),
      ]),
    ),
    gid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    grace: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Defines a delay between SIGUSR1 and real soft-stop',
        }),
        t.Null(),
      ]),
    ),
    group: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    h1_accept_payload_with_any_method: t.Optional(t.Boolean()),
    h1_case_adjust: t.Optional(t.Array(t.Object({ from: t.String(), to: t.String() }))),
    h1_case_adjust_file: t.Optional(t.String()),
    h1_do_not_close_on_insecure_transfer_encoding: t.Optional(t.Boolean()),
    h2_workaround_bogus_websocket_clients: t.Optional(t.Boolean()),
    hard_stop_after: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    harden: t.Optional(
      t.Object({
        reject_privileged_ports: t.Optional(
          t.Object({
            quic: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
            tcp: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
          }),
        ),
      }),
    ),
    http_client_options: t.Optional(HttpClientOptionsSchema),
    http_err_codes: t.Optional(
      t.Array(HttpCodesSchema, {
        description: 'Replace, reduce or extend the list of status codes that define an error',
      }),
    ),
    http_fail_codes: t.Optional(
      t.Array(HttpCodesSchema, {
        description: 'Replace, reduce or extend the list of status codes that define a failure',
      }),
    ),
    insecure_fork_wanted: t.Optional(t.Boolean()),
    insecure_setuid_wanted: t.Optional(t.Boolean()),
    jwt_options: t.Optional(JwtOptionsSchema),
    limited_quic: t.Optional(t.Boolean()),
    localpeer: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    log_send_hostname: t.Optional(
      t.Object({
        enabled: t.UnionEnum(['enabled', 'disabled'], { default: undefined }),
        param: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
      }),
    ),
    log_tag: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    lua_options: t.Optional(LuaOptionsSchema),
    'master-worker': t.Optional(t.Boolean()),
    max_threads_per_group: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description:
            'Defines the maximum number of threads in a thread group. The minimum value is\n1 and the maximum value is 64 on 64-bit systems (32 on 32-bit systems).\n',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    mworker_max_reloads: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'The number of times a worker can survive a reload',
        }),
        t.Null(),
      ]),
    ),
    nbthread: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    no_quic: t.Optional(t.Boolean({ description: 'Disable the use of the QUIC protocol' })),
    node: t.Optional(t.String()),
    numa_cpu_mapping: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    ocsp_update_options: t.Optional(OcspUpdateOptionsSchema),
    performance_options: t.Optional(PerformanceOptionsSchema),
    pidfile: t.Optional(t.String()),
    pp2_never_send_local: t.Optional(t.Boolean()),
    prealloc_fd: t.Optional(t.Boolean()),
    runtime_apis: t.Optional(
      t.Array(
        t.Intersect([
          BindParamsSchema,
          t.Object({
            address: t.String({ pattern: '^[^\\s]+$' }),
            name: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
          }),
        ]),
      ),
    ),
    set_dumpable: t.Optional(t.Boolean()),
    set_var: t.Optional(t.Array(t.Object({ expr: t.String(), name: t.String() }))),
    set_var_fmt: t.Optional(t.Array(t.Object({ format: t.String(), name: t.String() }))),
    setcap: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    shm_stats_file: t.Optional(
      t.String({
        pattern: '^[^\\s]+$',
        description: 'Shared Memory Statistics File (EXPERIMENTAL)',
      }),
    ),
    shm_stats_file_max_objects: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description:
            'Maximum number of objects the shared memory used for shared counters will be able to store per thread group. (EXPERIMENTAL)',
        }),
        t.Null(),
      ]),
    ),
    ssl_options: t.Optional(SslOptionsSchema),
    stats_calculate_max_counters: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description:
          'Activates or deactivates the calculation of stats max counters.\nDefaults to enabled in HAProxy.\n',
        default: undefined,
      }),
    ),
    stats_file: t.Optional(t.String()),
    stats_maxconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    stats_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    strict_limits: t.Optional(t.Boolean()),
    thread_group_lines: t.Optional(
      t.Array(t.Object({ group: t.String(), num_or_range: t.String() })),
    ),
    thread_groups: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    tune_buffer_options: t.Optional(TuneBufferOptionsSchema),
    tune_lua_options: t.Optional(TuneLuaOptionsSchema),
    tune_options: t.Optional(TuneOptionsSchema),
    tune_quic_options: t.Optional(TuneQuicOptionsSchema),
    tune_ssl_options: t.Optional(TuneSslOptionsSchema),
    tune_vars_options: t.Optional(TuneVarsOptionsSchema),
    tune_zlib_options: t.Optional(TuneZlibOptionsSchema),
    uid: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    ulimit_n: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    user: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    warn_blocked_traffic_after: t.Optional(
      t.Union([
        t.Integer({
          minimum: 1,
          maximum: 9007199254740991,
          description: 'Delay after which a stuck task triggers a warning',
        }),
        t.Null(),
      ]),
    ),
    wurfl_options: t.Optional(WurflOptionsSchema),
  },
  {
    additionalProperties: false,
    title: 'Global Base',
    description: 'HAProxy global configuration',
  },
)

export const GlobalSchema = t.Intersect(
  [GlobalBaseSchema, t.Object({ log_target_list: t.Optional(LogTargetsSchema) })],
  { description: 'Frontend with all its children resources' },
)

export const GroupSchema = t.Object(
  {
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:${}"]+$' }),
    users: t.Optional(t.String()),
  },
  { title: 'Group', description: 'HAProxy userlist group' },
)

export const GroupsSchema = t.Array(GroupSchema, {
  title: 'Groups',
  description: 'HAProxy userlist groups array',
})

export const HealthSchema = t.Object({
  haproxy: t.Optional(t.UnionEnum(['up', 'down', 'unknown'], { default: undefined })),
})

export const HealthCheckSchema = t.Object({})

export const HealthChecksSchema = t.Array(HealthCheckSchema)

export const HealthcheckBaseSchema = t.Object(
  {
    httpchk_params: t.Optional(HttpchkParamsSchema),
    mysql_check_params: t.Optional(MysqlCheckParamsSchema),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    pgsql_check_params: t.Optional(PgsqlCheckParamsSchema),
    smtpchk_params: t.Optional(SmtpchkParamsSchema),
    type: t.Optional(
      t.UnionEnum(
        [
          'httpchk',
          'ldap-check',
          'mysql-check',
          'pgsql-check',
          'redis-check',
          'smtpchk',
          'spop-check',
          'ssl-hello-chk',
          'tcp-check',
        ],
        { default: undefined },
      ),
    ),
  },
  { description: "HealthCheck with all it's children resources" },
)

export const HealthcheckSchema = t.Intersect(
  [
    HealthcheckBaseSchema,
    t.Object({
      http_check_list: t.Optional(HttpChecksSchema),
      tcp_check_list: t.Optional(TcpChecksSchema),
    }),
  ],
  { description: "HealthCheck with all it's children resources" },
)

export const HealthchecksSchema = t.Array(HealthcheckSchema, {
  title: 'HealthChecks',
  description: 'HAProxy healthchecks array',
})

export const HttpErrorsSectionSchema = t.Object(
  {
    error_files: t.Array(ErrorfileSchema),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_]+$' }),
  },
  {
    additionalProperties: false,
    example: {
      error_files: [
        { code: 400, name: '/etc/haproxy/errorfiles/site1/400.http' },
        { code: 404, name: '/etc/haproxy/errorfiles/site1/404.http' },
      ],
      name: 'website-1',
    },
    title: 'http-errors section',
    description: 'A globally declared group of HTTP errors',
  },
)

export const HttpErrorsSectionsSchema = t.Array(HttpErrorsSectionSchema, {
  title: 'http-errors sections',
  description: 'An array of HAProxy http-error sections',
})

export const HttpHardeningSchema = t.Object(
  {
    all: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Enables or disables every hardening check.',
        default: undefined,
      }),
    ),
    all_delete: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Enables or disables every delete check.',
        default: undefined,
      }),
    ),
    all_reject: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Enables or disables every reject check.',
        default: undefined,
      }),
    ),
    delete_all_trailer_fields: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Deletes all trailer fields.',
        default: undefined,
      }),
    ),
    delete_underscore_in_header_name: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Deletes header fields whose name contains an underscore.',
        default: undefined,
      }),
    ),
    delete_underscore_in_trailer_name: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Deletes trailer fields whose name contains an underscore.',
        default: undefined,
      }),
    ),
    delete_unregistered_header_fields: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Deletes unregistered header fields.',
        default: undefined,
      }),
    ),
    delete_unregistered_trailer_fields: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Deletes unregistered trailer fields.',
        default: undefined,
      }),
    ),
    from: t.Optional(
      t.String({
        pattern: '^[A-Za-z0-9-_.:]+$',
        description: 'Profile whose settings are copied when this profile is declared.',
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({
      pattern: '^[A-Za-z0-9-_.:]+$',
      description:
        'Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.',
    }),
    reject_content_length_leading_zero: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Rejects a Content-Length value with a leading zero.',
        default: undefined,
      }),
    ),
    reject_content_length_with_te: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Rejects a message carrying both Content-Length and Transfer-Encoding.',
        default: undefined,
      }),
    ),
    reject_ctl_in_header_trailer: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Rejects control characters in header or trailer values.',
        default: undefined,
      }),
    ),
    reject_duplicate_host_header: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Rejects duplicate Host headers.',
        default: undefined,
      }),
    ),
    reject_header_trailer_folding: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Rejects folded header or trailer lines.',
        default: undefined,
      }),
    ),
    reject_lowercase_method: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Rejects methods containing lowercase characters.',
        default: undefined,
      }),
    ),
    reject_underscore_in_header_name: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Rejects header names containing an underscore.',
        default: undefined,
      }),
    ),
    reject_underscore_in_trailer_name: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description: 'Rejects trailer names containing an underscore.',
        default: undefined,
      }),
    ),
  },
  { title: 'HTTP Hardening', description: 'Defines a named HTTP hardening profile.' },
)

export const HttpHardeningsSchema = t.Array(HttpHardeningSchema, {
  description: 'List of HTTP hardening profiles',
})

export const InfoSchema = t.Object(
  {
    api: t.Optional(
      t.Object({
        build_date: t.Optional(t.Date({ description: 'HAProxy Dataplane API build date' })),
        version: t.Optional(t.String({ description: 'HAProxy Dataplane API version string' })),
      }),
    ),
    system: t.Optional(
      t.Object({
        cpu_info: t.Optional(
          t.Object({
            model: t.Optional(t.String()),
            num_cpus: t.Optional(
              t.Integer({ maximum: 9007199254740991, description: 'Number of logical CPUs' }),
            ),
          }),
        ),
        hostname: t.Optional(t.String({ description: 'Hostname where the HAProxy is running' })),
        mem_info: t.Optional(
          t.Object({
            dataplaneapi_memory: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            free_memory: t.Optional(t.Integer({ maximum: 9007199254740991 })),
            total_memory: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          }),
        ),
        os_string: t.Optional(t.String({ description: 'OS string' })),
        time: t.Optional(
          t.Integer({
            maximum: 9007199254740991,
            description: 'Current time in milliseconds since Epoch.',
          }),
        ),
        uptime: t.Optional(
          t.Union([
            t.Integer({ maximum: 9007199254740991, description: 'System uptime' }),
            t.Null(),
          ]),
        ),
      }),
    ),
  },
  {
    example: {
      api: { build_date: '2019-08-21T17:31:56.000Z', version: 'v1.2.1 45a3288.dev' },
      system: {
        cpu_info: { model: 'Intel(R) Core(TM) i7-7500U CPU @ 2.70GHz', num_cpus: 4 },
        hostname: 'test',
        mem_info: {
          dataplaneapi_memory: 44755536,
          free_memory: 5790642176,
          total_memory: 16681517056,
        },
        os_string: 'Linux 4.15.0-58-generic #64-Ubuntu SMP Tue Aug 6 11:12:41 UTC 2019',
        time: 1566401525,
        uptime: 87340,
      },
    },
    title: 'Information',
    description: 'General API, OS and hardware information',
  },
)

export const LogForwardBaseSchema = t.Object(
  {
    'assume-rfc6587-ntf': t.Optional(t.Boolean()),
    backlog: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    'dont-parse-log': t.Optional(t.Boolean()),
    host: t.Optional(
      t.UnionEnum(['append', 'fill', 'keep', 'replace'], {
        description: 'How the host field is handled when forwarding logs',
        default: undefined,
      }),
    ),
    maxconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    timeout_client: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 2147483647 }), t.Null()])),
  },
  {
    additionalProperties: false,
    title: 'Log Forward',
    description: 'HAProxy log forward configuration',
  },
)

export const LogForwardSchema = t.Intersect(
  [
    LogForwardBaseSchema,
    t.Object({
      binds: t.Optional(t.Record(t.String(), BindSchema)),
      dgram_binds: t.Optional(t.Record(t.String(), DgramBindSchema)),
      log_target_list: t.Optional(LogTargetsSchema),
    }),
  ],
  { description: 'LogForward with all its children resources' },
)

export const LogForwardsSchema = t.Array(LogForwardSchema, {
  title: 'Log Forwards',
  description: 'HAProxy log forwards array',
})

export const LogProfileStepSchema = t.Object(
  {
    drop: t.Optional(
      t.UnionEnum(['enabled', 'disabled'], {
        description: 'If enabled, no log shall be emitted for the given step.',
        default: undefined,
      }),
    ),
    format: t.Optional(
      t.String({
        description: 'Override "log-format" or "error-log-format" strings depending on the step.',
      }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    sd: t.Optional(t.String({ description: 'Override the "log-format-sd" string.' })),
    step: t.UnionEnum(
      [
        'accept',
        'any',
        'close',
        'connect',
        'error',
        'request',
        'response',
        'http-req',
        'http-res',
        'http-after-res',
        'quic-init',
        'tcp-req-conn',
        'tcp-req-cont',
        'tcp-req-sess',
      ],
      { description: 'Logging step name.', default: undefined },
    ),
  },
  { title: 'Log Profile Step', description: 'Defines what to log for a given step.' },
)

export const LogProfileStepsSchema = t.Array(LogProfileStepSchema, {
  description: 'List of steps where to override the logging.',
})

export const LogProfileSchema = t.Object(
  {
    log_tag: t.Optional(
      t.String({ description: 'Override syslog log tag set by other "log-tag" directives.' }),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ minLength: 1, description: 'Name of the logging profile.' }),
    steps: t.Optional(LogProfileStepsSchema),
  },
  { title: 'Log Profile', description: 'Defines a logging profile for one or more steps.' },
)

export const LogProfilesSchema = t.Array(LogProfileSchema, {
  description: 'List of Logging Profiles',
})

export const LoggersSectionBaseSchema = t.Object(
  {
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
  },
  {
    additionalProperties: false,
    title: 'Loggers Section',
    description:
      'A named group of log targets. It is referenced by name from the log\ntargets of other sections and from the do-log action.\n',
  },
)

export const LoggersSectionSchema = t.Intersect(
  [LoggersSectionBaseSchema, t.Object({ log_target_list: t.Optional(LogTargetsSchema) })],
  { description: 'Loggers section with all its children resources' },
)

export const LoggersSectionsSchema = t.Array(LoggersSectionSchema, {
  title: 'Loggers Sections',
  description: 'HAProxy loggers sections array',
})

export const MailerEntrySchema = t.Object(
  {
    address: t.String({ pattern: '^\\S+$' }),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_${}"]+$' }),
    port: t.Integer({ minimum: 1, maximum: 65535 }),
  },
  { title: 'Mailer Entry', description: 'Mailer entry of a Mailers section' },
)

export const MailerEntriesSchema = t.Array(MailerEntrySchema, {
  title: 'Mailer Entries',
  description: 'HAProxy mailer entries',
})

export const MailersSectionBaseSchema = t.Object(
  {
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_]+$' }),
    timeout: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Timeout to send an email in milliseconds',
        }),
        t.Null(),
      ]),
    ),
  },
  {
    additionalProperties: false,
    title: 'Mailers Section Base',
    description: 'A list of SMTP servers used by HAProxy to send emails.',
  },
)

export const MailersSectionSchema = t.Intersect(
  [
    MailersSectionBaseSchema,
    t.Object({ mailer_entries: t.Optional(t.Record(t.String(), MailerEntrySchema)) }),
  ],
  { description: 'MailersSection with all its children resources' },
)

export const MailersSectionsSchema = t.Array(MailersSectionSchema, {
  title: 'Mailers Sections',
  description: 'HAProxy mailers_section array',
})

export const MapSchema = t.Object(
  {
    description: t.Optional(t.String()),
    file: t.Optional(t.String()),
    id: t.Optional(t.String()),
    size: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'File size in bytes.' }),
        t.Null(),
      ]),
    ),
    storage_name: t.Optional(t.String()),
  },
  { title: 'Map File', description: 'Map File' },
)

export const MapEntrySchema = t.Object(
  {
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    key: t.Optional(t.String()),
    value: t.Optional(t.String()),
  },
  { title: 'One Map Entry', description: 'One Map Entry' },
)

export const MapEntriesSchema = t.Array(MapEntrySchema, {
  title: 'Maps Entries',
  description: 'Entries of one runtime map',
})

export const MapsSchema = t.Array(MapSchema, {
  title: 'Map Files Array',
  description: 'Array of runtime map files',
})

export const NameserverSchema = t.Object(
  {
    address: t.String({ pattern: '^[^\\s]+$' }),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:${}"]+$' }),
    port: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
  },
  {
    example: { address: '10.0.0.1', name: 'ns1', port: 53 },
    title: 'Nameserver',
    description: 'Nameserver used in Runtime DNS configuration',
  },
)

export const NameserversSchema = t.Array(NameserverSchema, {
  title: 'Nameservers',
  description: 'Nameservers array',
})

export const NativeStatStatsSchema = t.Object(
  {
    act: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    addr: t.Optional(t.String()),
    agent_code: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    agent_desc: t.Optional(t.String()),
    agent_duration: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    agent_fall: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    agent_health: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    agent_rise: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    agent_status: t.Optional(
      t.UnionEnum(['UNK', 'INI', 'SOCKERR', 'L4OK', 'L4TOUT', 'L4CON', 'L7OK', 'L7STS'], {
        default: undefined,
      }),
    ),
    algo: t.Optional(t.String()),
    bck: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    bin: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    bout: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    check_code: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    check_desc: t.Optional(t.String()),
    check_duration: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    check_fall: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    check_health: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    check_rise: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    check_status: t.Optional(
      t.UnionEnum(
        [
          'UNK',
          'INI',
          'SOCKERR',
          'L4OK',
          'L4TOUT',
          'L4CON',
          'L6OK',
          'L6TOUT',
          'L6RSP',
          'L7OK',
          'L7OKC',
          'L7TOUT',
          'L7RSP',
          'L7STS',
        ],
        { default: undefined },
      ),
    ),
    chkdown: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    chkfail: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    cli_abrt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    comp_byp: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    comp_in: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    comp_out: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    comp_rsp: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    conn_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    conn_rate_max: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    conn_tot: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    cookie: t.Optional(t.String()),
    ctime: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    dcon: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    downtime: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    dreq: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    dresp: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    dses: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    econ: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    ereq: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    eresp: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    hanafail: t.Optional(t.String()),
    hrsp_1xx: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    hrsp_2xx: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    hrsp_3xx: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    hrsp_4xx: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    hrsp_5xx: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    hrsp_other: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    iid: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    intercepted: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    last_agt: t.Optional(t.Union([t.String(), t.Null()])),
    last_chk: t.Optional(t.Union([t.String(), t.Null()])),
    lastchg: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    lastsess: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    lbtot: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    mode: t.Optional(t.UnionEnum(['tcp', 'http', 'health', 'unknown'], { default: undefined })),
    pid: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    qcur: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    qlimit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    qmax: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    qtime: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    rate_lim: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    rate_max: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    req_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    req_rate_max: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    req_tot: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    rtime: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    scur: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    sid: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    slim: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    smax: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    srv_abrt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    status: t.Optional(
      t.UnionEnum(['UP', 'DOWN', 'NOLB', 'MAINT', 'no check'], { default: undefined }),
    ),
    stot: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    throttle: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    tracked: t.Optional(t.String()),
    ttime: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    weight: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    wredis: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    wretr: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  },
  {
    example: {
      bin: 4326578,
      bout: 889901290,
      comp_byp: 0,
      comp_in: 0,
      comp_out: 0,
      comp_rsp: 0,
      conn_rate: 12,
      conn_rate_max: 456,
      conn_tot: 45682,
      dcon: 0,
      dreq: 4,
      dresp: 1,
      dses: 0,
      ereq: 54,
      hrsp_1xx: 0,
      hrsp_2xx: 165,
      hrsp_3xx: 12,
      hrsp_4xx: 50,
      hrsp_5xx: 4,
      hrsp_other: 0,
      iid: 0,
      intercepted: 346,
      last_chk: 'L4OK in 0ms',
      mode: 'http',
      pid: 3204,
      rate: 64,
      rate_lim: 20000,
      rate_max: 4000,
      req_rate: 49,
      req_rate_max: 3965,
      req_total: 1254786,
      scur: 129,
      slim: 2000,
      smax: 2000,
      status: 'UP',
      stot: 12902,
    },
  },
)

export const NativeStatSchema = t.Object(
  {
    backend_name: t.Optional(t.String()),
    name: t.Optional(t.String()),
    stats: t.Optional(NativeStatStatsSchema),
    type: t.Optional(t.UnionEnum(['backend', 'server', 'frontend'], { default: undefined })),
  },
  { title: 'Stats', description: 'Current stats for one object.' },
)

export const NativeStatsSchema = t.Object(
  {
    error: t.Optional(t.String()),
    runtimeAPI: t.Optional(t.String()),
    stats: t.Optional(t.Array(NativeStatSchema)),
  },
  { title: 'Stats Array', description: 'HAProxy stats array' },
)

export const PeerEntrySchema = t.Object(
  {
    address: t.String({ pattern: '^[^\\s]+$' }),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:${}"]+$' }),
    port: t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()]),
    shard: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'Peer Entry', description: 'Peer Entry from peers table' },
)

export const PeerEntriesSchema = t.Array(PeerEntrySchema, {
  title: 'Peer entries',
  description: 'HAProxy peer entries array',
})

export const PeerSectionBaseSchema = t.Object(
  {
    default_bind: t.Optional(DefaultBindSchema),
    default_server: t.Optional(DefaultServerSchema),
    disabled: t.Optional(t.Boolean()),
    enabled: t.Optional(t.Boolean()),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    shards: t.Optional(
      t.Integer({
        maximum: 9007199254740991,
        description:
          'In some configurations, one would like to distribute the stick-table contents\nto some peers in place of sending all the stick-table contents to each peer\ndeclared in the "peers" section. In such cases, "shards" specifies the\nnumber of peer involved in this stick-table contents distribution.',
      }),
    ),
  },
  {
    additionalProperties: false,
    title: 'Peer Section Base',
    description: 'HAProxy peer_section configuration',
  },
)

export const TableSchema = t.Object({
  expire: t.Optional(t.Union([t.String({ pattern: '^\\d+(ms|s|m|h|d)?$' }), t.Null()])),
  metadata: t.Optional(t.Record(t.String(), t.Object({}))),
  name: t.String(),
  no_purge: t.Optional(t.Boolean()),
  recv_only: t.Optional(t.Boolean()),
  size: t.Optional(t.String({ pattern: '^\\d+(k|K|m|M|g|G)?$' })),
  store: t.Optional(t.String()),
  type: t.Optional(t.UnionEnum(['ip', 'integer', 'string', 'binary'], { default: undefined })),
  type_len: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  write_to: t.Optional(t.Union([t.String(), t.Null()])),
})

export const PeerSectionSchema = t.Intersect(
  [
    PeerSectionBaseSchema,
    t.Object({
      binds: t.Optional(t.Record(t.String(), BindSchema)),
      log_target_list: t.Optional(LogTargetsSchema),
      peer_entries: t.Optional(t.Record(t.String(), PeerEntrySchema)),
      servers: t.Optional(t.Record(t.String(), ServerSchema)),
      tables: t.Optional(t.Record(t.String(), TableSchema)),
    }),
  ],
  { description: 'Peer Section with all its children resources' },
)

export const PeerSectionsSchema = t.Array(PeerSectionSchema, {
  title: 'Peer_Section',
  description: 'HAProxy peer_section array',
})

export const ProcessInfoItemSchema = t.Object({
  active_peers: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  busy_polling: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  bytes_out_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  compress_bps_in: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  compress_bps_out: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  compress_bps_rate_lim: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  conn_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  conn_rate_limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  connected_peers: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  cum_conns: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  cum_req: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  cum_ssl_conns: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  curr_conns: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  curr_ssl_conns: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  dropped_logs: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  failed_resolutions: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  hard_max_conn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  idle_pct: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  jobs: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  listeners: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  max_conn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  max_conn_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  max_pipes: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  max_sess_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  max_sock: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  max_ssl_conns: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  max_ssl_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  max_zlib_mem_usage: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  mem_max_mb: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  nbthread: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, description: 'Number of threads' }), t.Null()]),
  ),
  node: t.Optional(t.String()),
  pid: t.Optional(
    t.Union([
      t.Integer({
        maximum: 9007199254740991,
        description: 'Process id of the replying worker process',
      }),
      t.Null(),
    ]),
  ),
  pipes_free: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  pipes_used: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  pool_alloc_mb: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  pool_failed: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  pool_used_mb: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  process_num: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991, description: 'Process number' }), t.Null()]),
  ),
  processes: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'Number of spawned processes' }),
      t.Null(),
    ]),
  ),
  release_date: t.Optional(t.Date({ description: 'HAProxy version release date' })),
  run_queue: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  sess_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  sess_rate_limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ssl_backend_key_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ssl_backend_max_key_rate: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  ),
  ssl_cache_lookups: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ssl_cache_misses: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ssl_frontend_key_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ssl_frontend_max_key_rate: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  ),
  ssl_frontend_session_reuse: t.Optional(
    t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()]),
  ),
  ssl_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ssl_rate_limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  stopping: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  tasks: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  total_bytes_out: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  ulimit_n: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  unstoppable: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  uptime: t.Optional(
    t.Union([
      t.Integer({ maximum: 9007199254740991, description: 'HAProxy uptime in s' }),
      t.Null(),
    ]),
  ),
  version: t.Optional(t.String({ description: 'HAProxy version string' })),
  zlib_mem_usage: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
})

export const ProcessInfoSchema = t.Object(
  {
    error: t.Optional(t.String()),
    info: t.Optional(ProcessInfoItemSchema),
    runtimeAPI: t.Optional(t.String()),
  },
  { title: 'HAProxy Information', description: 'General HAProxy process information' },
)

export const ProfilingSchema = t.Object(
  {
    memory: t.Optional(
      t.UnionEnum(['on', 'off'], {
        description:
          'Memory usage profiling mode ("set profiling memory {on|off}"). Reported as "off" when HAProxy was built without USE_MEMORY_PROFILING.',
        default: undefined,
      }),
    ),
    tasks: t.Optional(
      t.UnionEnum(['on', 'off', 'auto'], {
        description: 'Per-task CPU profiling mode ("set profiling tasks {on|auto|off}").',
        default: undefined,
      }),
    ),
    tasks_active: t.ReadonlyOptional(
      t.Boolean({
        description:
          'Whether per-task CPU profiling is currently collecting data. True for "on", and for "auto" once HAProxy has automatically enabled it.',
        readOnly: true,
      }),
    ),
  },
  {
    title: 'Profiling',
    description: 'HAProxy runtime profiling state, as reported by "show profiling status".',
  },
)

export const ReloadSchema = t.Object(
  {
    id: t.Optional(t.String({ pattern: '^\\d{4}-\\d{2}-\\d{2}-\\d+$' })),
    reload_timestamp: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    response: t.Optional(t.String()),
    status: t.Optional(t.UnionEnum(['failed', 'in_progress', 'succeeded'], { default: undefined })),
  },
  {
    example: { id: '2019-01-03-44', status: 'in_progress' },
    title: 'HAProxy reload',
    description: 'HAProxy reload',
  },
)

export const ReloadsSchema = t.Array(ReloadSchema, {
  title: 'HAProxy Reloads Array',
  description: 'HAProxy reloads array',
})

export const ResolverBaseSchema = t.Object(
  {
    accepted_payload_size: t.Optional(t.Integer({ minimum: 512, maximum: 8192 })),
    hold_nx: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
    hold_obsolete: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    hold_other: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    hold_refused: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    hold_timeout: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    hold_valid: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    'parse-resolv-conf': t.Optional(t.Boolean()),
    resolve_retries: t.Optional(t.Integer({ minimum: 1, maximum: 9007199254740991 })),
    timeout_resolve: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    timeout_retry: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
  },
  { title: 'Resolver Base', description: 'Runtime DNS configuration' },
)

export const ResolverSchema = t.Intersect(
  [
    ResolverBaseSchema,
    t.Object({ nameservers: t.Optional(t.Record(t.String(), NameserverSchema)) }),
  ],
  { description: 'Resolver with all its children resources' },
)

export const ResolversSchema = t.Array(ResolverSchema, {
  title: 'Resolvers',
  description: 'HAProxy resolvers array',
})

export const RingBaseSchema = t.Object(
  {
    backing_file: t.Optional(
      t.String({ description: 'Optional file used to persist the ring buffer' }),
    ),
    description: t.Optional(
      t.String({ description: 'The description is an optional description string of the ring' }),
    ),
    format: t.Optional(
      t.UnionEnum(['iso', 'local', 'raw', 'rfc3164', 'rfc5424', 'short', 'priority', 'timed'], {
        description: 'Format used to store events into the ring buffer',
        default: undefined,
      }),
    ),
    maxlen: t.Optional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'The maximum length of an event message stored into the ring',
        }),
        t.Null(),
      ]),
    ),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    size: t.Optional(
      t.Union([
        t.Integer({
          minimum: 0,
          maximum: 9007199254740991,
          description: 'Optional size in bytes for the ring-buffer',
        }),
        t.Null(),
      ]),
    ),
    timeout_connect: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    timeout_server: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
  },
  { additionalProperties: false, title: 'Ring Base', description: 'HAProxy ring configuration' },
)

export const RingSchema = t.Intersect(
  [RingBaseSchema, t.Object({ servers: t.Optional(t.Record(t.String(), ServerSchema)) })],
  { description: 'Ring with all its children resources' },
)

export const RingsSchema = t.Array(RingSchema, {
  title: 'Rings',
  description: 'HAProxy rings array',
})

export const RuntimeAddServerSchema = t.Object(
  {
    address: t.ReadonlyOptional(t.String({ pattern: '^[^\\s]+$', readOnly: true })),
    'agent-addr': t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    'agent-check': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    'agent-inter': t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    'agent-port': t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
    'agent-send': t.Optional(t.String()),
    allow_0rtt: t.Optional(t.Boolean()),
    alpn: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    backup: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    check: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    'check-send-proxy': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    'check-sni': t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    'check-ssl': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    check_alpn: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    check_proto: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    check_via_socks4: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    ciphers: t.Optional(t.String()),
    ciphersuites: t.Optional(t.String()),
    crl_file: t.Optional(t.String()),
    downinter: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    error_limit: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    fall: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    fastinter: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    force_sslv3: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    force_tlsv10: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    force_tlsv11: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    force_tlsv12: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    force_tlsv13: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    health_check_address: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    health_check_port: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    inter: t.Optional(t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()])),
    maintenance: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    maxconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    maxqueue: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    minconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    name: t.ReadonlyOptional(t.String({ readOnly: true })),
    no_sslv3: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    no_tlsv10: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    no_tlsv11: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    no_tlsv12: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    no_tlsv13: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    npn: t.Optional(t.String()),
    observe: t.Optional(t.UnionEnum(['layer4', 'layer7'], { default: undefined })),
    'on-error': t.Optional(
      t.UnionEnum(['fastinter', 'fail-check', 'sudden-death', 'mark-down'], { default: undefined }),
    ),
    'on-marked-down': t.Optional(t.Literal('shutdown-sessions')),
    'on-marked-up': t.Optional(t.Literal('shutdown-backup-sessions')),
    pool_low_conn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    pool_max_conn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    pool_purge_delay: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    port: t.ReadonlyOptional(
      t.Union([t.Integer({ minimum: 1, maximum: 65535, readOnly: true }), t.Null()]),
    ),
    proto: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    'proxy-v2-options': t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'authority',
            'cert-cn',
            'cert-key',
            'cert-sig',
            'crc32c',
            'ssl',
            'ssl-cipher',
            'unique-id',
          ],
          { default: undefined },
        ),
      ),
    ),
    rise: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    'send-proxy': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    'send-proxy-v2': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    send_proxy_v2_ssl: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    send_proxy_v2_ssl_cn: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    slowstart: t.Optional(
      t.Union([t.Integer({ minimum: 0, maximum: 9007199254740991 }), t.Null()]),
    ),
    sni: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    source: t.Optional(t.String()),
    ssl: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    ssl_cafile: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    ssl_certificate: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    ssl_max_ver: t.Optional(
      t.UnionEnum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'], { default: undefined }),
    ),
    ssl_min_ver: t.Optional(
      t.UnionEnum(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3'], { default: undefined }),
    ),
    ssl_reuse: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tfo: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    tls_tickets: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    track: t.Optional(t.String()),
    verify: t.Optional(t.UnionEnum(['none', 'required'], { default: undefined })),
    verifyhost: t.Optional(t.String()),
    weight: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    ws: t.Optional(t.UnionEnum(['auto', 'h1', 'h2'], { default: undefined })),
  },
  {
    title: 'Runtime Add Server',
    description: "Settable properties when adding a new server using HAProxy's runtime.",
  },
)

export const RuntimeServerSchema = t.Object(
  {
    address: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    admin_state: t.Optional(t.UnionEnum(['ready', 'maint', 'drain'], { default: undefined })),
    agent_addr: t.ReadonlyOptional(t.String({ readOnly: true })),
    agent_port: t.ReadonlyOptional(
      t.Union([t.Integer({ minimum: 0, maximum: 65535, readOnly: true }), t.Null()]),
    ),
    agent_state: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    backend_forced_id: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    backend_id: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    backend_name: t.ReadonlyOptional(t.String({ readOnly: true })),
    check_addr: t.ReadonlyOptional(t.String({ readOnly: true })),
    check_health: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    check_port: t.ReadonlyOptional(
      t.Union([t.Integer({ minimum: 0, maximum: 65535, readOnly: true }), t.Null()]),
    ),
    check_result: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    check_state: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    check_status: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    forced_id: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    fqdn: t.ReadonlyOptional(t.String({ readOnly: true })),
    id: t.ReadonlyOptional(t.String({ readOnly: true })),
    iweight: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    last_time_change: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    name: t.ReadonlyOptional(t.String({ readOnly: true })),
    operational_state: t.Optional(t.UnionEnum(['up', 'down', 'stopping'], { default: undefined })),
    port: t.Optional(t.Union([t.Integer({ minimum: 1, maximum: 65535 }), t.Null()])),
    srvrecord: t.ReadonlyOptional(t.String({ readOnly: true })),
    use_ssl: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
    uweight: t.ReadonlyOptional(
      t.Union([t.Integer({ maximum: 9007199254740991, readOnly: true }), t.Null()]),
    ),
    weight: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  },
  {
    example: {
      address: '127.0.0.5',
      admin_state: 'ready',
      operational_state: 'up',
      port: 80,
      server_id: 1,
      server_name: 'web_server',
    },
    title: 'Runtime Server',
    description: 'Runtime transient server properties',
  },
)

export const RuntimeServersSchema = t.Array(RuntimeServerSchema, {
  title: 'HAProxy Runtime Servers Array',
  description: 'HAProxy runtime servers array',
})

export const ServerTemplatesSchema = t.Array(ServerTemplateSchema, {
  title: 'Server templates',
  description: 'HAProxy backend server templates array',
})

export const ServersSchema = t.Array(ServerSchema, {
  title: 'Servers',
  description: 'HAProxy backend servers array',
})

export const SiteSchema = t.Object(
  {
    farms: t.Optional(
      t.Array(
        t.Object({
          balance: t.Optional(BalanceSchema),
          cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
          cond_test: t.Optional(t.String()),
          forwardfor: t.Optional(ForwardforSchema),
          mode: t.Optional(t.UnionEnum(['http', 'tcp'], { default: undefined })),
          name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
          servers: t.Optional(t.Array(ServerSchema)),
          use_as: t.UnionEnum(['default', 'conditional'], { default: undefined }),
        }),
      ),
    ),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
    service: t.Optional(
      t.Object({
        http_connection_mode: t.Optional(
          t.UnionEnum(
            ['http-tunnel', 'httpclose', 'forced-close', 'http-server-close', 'http-keep-alive'],
            { default: undefined },
          ),
        ),
        listeners: t.Optional(t.Array(BindSchema)),
        maxconn: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
        mode: t.Optional(t.UnionEnum(['http', 'tcp'], { default: undefined })),
      }),
    ),
  },
  {
    additionalProperties: false,
    example: {
      farms: [
        {
          balance: { algorithm: 'roundrobin' },
          mode: 'http',
          name: 'www_backend',
          servers: [
            { address: '127.0.1.1', name: 'www_server', port: 4567 },
            { address: '127.0.1.2', name: 'www_server_new', port: 4567 },
          ],
          use_as: 'default',
        },
      ],
      name: 'test_site',
      service: { http_connection_mode: 'httpclose', maxconn: 2000, mode: 'http' },
    },
    title: 'Site',
    description:
      'Site configuration. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
  },
)

export const SitesSchema = t.Array(SiteSchema, {
  title: 'Sites',
  description:
    'Sites array. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
})

export const SpoeAgentSchema = t.Object(
  {
    async: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    'continue-on-error': t.Optional(t.Literal('enabled')),
    'dontlog-normal': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    'engine-name': t.Optional(t.String()),
    'force-set-var': t.Optional(t.Literal('enabled')),
    groups: t.Optional(t.String()),
    hello_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    idle_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    log: t.Optional(LogTargetsSchema),
    'max-frame-size': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'max-waiting-frames': t.Optional(t.Integer({ maximum: 9007199254740991 })),
    maxconnrate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    maxerrrate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    messages: t.Optional(t.String()),
    name: t.String(),
    'option_set-on-error': t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.]+$' })),
    'option_set-process-time': t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.]+$' })),
    'option_set-total-time': t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.]+$' })),
    'option_var-prefix': t.Optional(t.String({ pattern: '^[A-Za-z0-9-_.]+$' })),
    pipelining: t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    processing_timeout: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    'register-var-names': t.Optional(t.String()),
    'send-frag-payload': t.Optional(t.UnionEnum(['enabled', 'disabled'], { default: undefined })),
    'use-backend': t.Optional(t.String()),
  },
  { title: 'SPOE agent', description: 'SPOE agent configuration' },
)

export const SpoeAgentsSchema = t.Array(SpoeAgentSchema, {
  title: 'SPOE Agents',
  description: 'SPOE Agents of one scope in SPOE file',
})

export const SpoeFilesSchema = t.Array(t.String(), {
  title: 'SPOE files',
  description: 'SPOE files',
})

export const SpoeGroupSchema = t.Object(
  { messages: t.Optional(t.String()), name: t.String() },
  { title: 'SPOE group', description: 'SPOE group section configuration' },
)

export const SpoeGroupsSchema = t.Array(SpoeGroupSchema, {
  title: 'SPOE Groups',
  description: 'SPOE Groups of one scope in SPOE file',
})

export const SpoeMessageSchema = t.Object(
  {
    acl: t.Optional(AclsSchema),
    args: t.Optional(t.String()),
    event: t.Optional(
      t.Object({
        cond: t.Optional(t.UnionEnum(['if', 'unless'], { default: undefined })),
        cond_test: t.Optional(t.String()),
        name: t.UnionEnum(
          [
            'on-backend-http-request',
            'on-backend-tcp-request',
            'on-client-session',
            'on-frontend-http-request',
            'on-frontend-tcp-request',
            'on-http-response',
            'on-server-session',
            'on-tcp-response',
          ],
          { default: undefined },
        ),
      }),
    ),
    name: t.String(),
  },
  { title: 'SPOE message', description: 'SPOE message section configuration' },
)

export const SpoeMessagesSchema = t.Array(SpoeMessageSchema, {
  title: 'SPOE Messages',
  description: 'SPOE Messages of one scope in SPOE file',
})

export const SpoeScopeSchema = t.String({ title: 'SPOE scope', description: 'SPOE scope name' })

export const SpoeScopesSchema = t.Array(SpoeScopeSchema, {
  title: 'SPOE Scopes',
  description: 'All SPOE Scopes',
})

export const SpoeTransactionSchema = t.Object(
  {
    _version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    status: t.Optional(t.UnionEnum(['failed', 'in_progress', 'success'], { default: undefined })),
  },
  {
    example: { _version: 2, id: '273e3385-2d0c-4fb1-aa27-93cbb31ff203', status: 'in_progress' },
    title: 'SPOE configuration transaction',
    description: 'SPOE configuration transaction',
  },
)

export const SpoeTransactionsSchema = t.Array(SpoeTransactionSchema, {
  title: 'SPOE Transactions array',
  description: 'SPOE Configuration transactions array',
})

export const SslCaFileSchema = t.Object(
  {
    count: t.Optional(t.String()),
    file: t.Optional(t.String()),
    storage_name: t.Optional(t.String()),
  },
  { title: 'SSL File', description: 'A file containing one or more SSL/TLS certificates and keys' },
)

export const SslCaFilesSchema = t.Array(SslCaFileSchema, {
  title: 'SSL CA Files Array',
  description: 'Array of SSL CA files',
})

export const SslCertificateSchema = t.Object(
  {
    algorithm: t.ReadonlyOptional(t.String({ readOnly: true })),
    authority_key_id: t.ReadonlyOptional(t.String({ readOnly: true })),
    chain_issuer: t.ReadonlyOptional(t.String({ readOnly: true })),
    chain_subject: t.ReadonlyOptional(t.String({ readOnly: true })),
    description: t.ReadonlyOptional(t.String({ readOnly: true })),
    domains: t.ReadonlyOptional(t.String({ readOnly: true })),
    file: t.ReadonlyOptional(t.String({ readOnly: true })),
    ip_addresses: t.ReadonlyOptional(t.String({ readOnly: true })),
    issuers: t.ReadonlyOptional(t.String({ readOnly: true })),
    not_after: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
    not_before: t.ReadonlyOptional(t.Union([t.Date({ readOnly: true }), t.Null()])),
    serial: t.Optional(t.String()),
    sha1_finger_print: t.ReadonlyOptional(t.String({ readOnly: true })),
    sha256_finger_print: t.ReadonlyOptional(t.String({ readOnly: true })),
    size: t.ReadonlyOptional(
      t.Union([
        t.Integer({
          maximum: 9007199254740991,
          description: 'File size in bytes.',
          readOnly: true,
        }),
        t.Null(),
      ]),
    ),
    status: t.ReadonlyOptional(
      t.String({ description: 'Only set when using the runtime API.', readOnly: true }),
    ),
    storage_name: t.ReadonlyOptional(t.String({ readOnly: true })),
    subject: t.ReadonlyOptional(t.String({ readOnly: true })),
    subject_alternative_names: t.ReadonlyOptional(t.String({ readOnly: true })),
    subject_key_id: t.ReadonlyOptional(t.String({ readOnly: true })),
  },
  { title: 'SSL File', description: 'A file containing one or more SSL/TLS certificates and keys' },
)

export const SslCertificateIdSchema = t.Object(
  {
    certificate_id: t.Optional(
      t.Object({
        hash_algorithm: t.Optional(t.String()),
        issuer_key_hash: t.Optional(t.String()),
        issuer_name_hash: t.Optional(t.String()),
        serial_number: t.Optional(t.String()),
      }),
    ),
    certificate_id_key: t.Optional(t.String()),
    certificate_path: t.Optional(t.String()),
  },
  { title: 'SSL Certificate ID', description: 'SSL Certificate ID' },
)

export const SslCertificatesSchema = t.Array(SslCertificateSchema, {
  title: 'SSL Certificate Files Array',
  description: 'Array of ssl certificate files',
})

export const SslCrlSchema = t.Object(
  {
    description: t.Optional(t.String()),
    file: t.Optional(t.String()),
    storage_name: t.Optional(t.String()),
  },
  { title: 'SSL CRL File', description: 'A file containing one or more SSL/TLS CRLs' },
)

export const SslCrlEntrySchema = t.Object(
  {
    issuer: t.Optional(t.String()),
    last_update: t.Optional(t.Date()),
    next_update: t.Optional(t.Date()),
    revoked_certificates: t.Optional(
      t.Array(
        t.Object({ revocation_date: t.Optional(t.Date()), serial_number: t.Optional(t.String()) }),
      ),
    ),
    signature_algorithm: t.Optional(t.String()),
    status: t.Optional(t.String()),
    storage_name: t.Optional(t.String()),
    version: t.Optional(t.String()),
  },
  { title: 'One CRL Entry', description: 'A certificate revocation list entry.' },
)

export const SslCrlEntriesSchema = t.Array(SslCrlEntrySchema)

export const SslCrlsSchema = t.Array(SslCrlSchema, {
  title: 'SSL CRL Files Array',
  description: 'Array of ssl crl files',
})

export const SslCrtListSchema = t.Object(
  { file: t.Optional(t.String()) },
  { title: 'SSL Crt List', description: 'SSL Crt List file' },
)

export const SslCrtListEntrySchema = t.Object(
  {
    file: t.Optional(t.String()),
    line_number: t.Optional(t.Integer({ minimum: 0, maximum: 9007199254740991 })),
    sni_filter: t.Optional(t.Array(t.String())),
    ssl_bind_config: t.Optional(t.String()),
  },
  { title: 'SSL Crt List Entry', description: 'SSL Crt List Entry' },
)

export const SslCrtListEntriesSchema = t.Array(SslCrtListEntrySchema, {
  title: 'SSL Crt List Entry Array',
  description: 'Array of SSL Crt List Entry',
})

export const SslCrtListFileSchema = t.Object(
  {
    description: t.Optional(t.String()),
    file: t.Optional(t.String()),
    size: t.Optional(
      t.Union([
        t.Integer({ maximum: 9007199254740991, description: 'File size in bytes.' }),
        t.Null(),
      ]),
    ),
    storage_name: t.Optional(t.String()),
  },
  {
    title: 'SSL CRT List File',
    description: 'A file referencing one or more certificates with their configuration.',
  },
)

export const SslCrtListFilesSchema = t.Array(SslCrtListFileSchema, {
  title: 'List of SSL certificate list files',
  description: 'List of SSL certificate list files (crt-list)',
})

export const SslCrtListsSchema = t.Array(SslCrtListSchema, {
  title: 'SSL Crt List Array',
  description: 'Array of SSL Crt List',
})

export const SslOcspResponseSchema = t.Object(
  {
    base64_response: t.Optional(t.String()),
    ocsp_response_status: t.Optional(t.String()),
    produced_at: t.Optional(t.Date()),
    responder_id: t.Optional(t.Array(t.String())),
    response_type: t.Optional(t.String()),
    responses: t.Optional(
      t.Object({
        cert_status: t.Optional(t.String()),
        certificate_id: t.Optional(t.Unknown()),
        next_update: t.Optional(t.Date()),
        revocation_reason: t.Optional(t.String()),
        this_update: t.Optional(t.Date()),
      }),
    ),
    version: t.Optional(t.String()),
  },
  { title: 'SSL OCSP Response', description: 'SSL OCSP Response' },
)

export const SslOcspUpdateSchema = t.Object(
  {
    cert_id: t.Optional(t.String()),
    failures: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_update: t.Optional(t.String()),
    last_update_status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    last_update_status_str: t.Optional(t.String()),
    next_update: t.Optional(t.String()),
    path: t.Optional(t.String()),
    successes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  },
  { title: 'SSL OCSP Update', description: 'SSL OCSP Update' },
)

export const SslProvidersSchema = t.Object(
  { providers: t.Optional(t.Array(t.String())) },
  { title: 'SSL Providers', description: 'SSL Providers' },
)

export const StickTableSchema = t.Object(
  {
    fields: t.Optional(
      t.Array(
        t.Object({
          field: t.Optional(
            t.UnionEnum(
              [
                'bytes_in_cnt',
                'bytes_in_rate',
                'bytes_out_cnt',
                'bytes_out_rate',
                'conn_cnt',
                'conn_cur',
                'conn_rate',
                'glitch_cnt',
                'glitch_rate',
                'gpc',
                'gpc_rate',
                'gpc0',
                'gpc0_rate',
                'gpc1',
                'gpc1_rate',
                'gpt0',
                'gpt',
                'http_req_cnt',
                'http_req_rate',
                'http_err_cnt',
                'http_err_rate',
                'http_fail_cnt',
                'http_fail_rate',
                'server_id',
                'sess_cnt',
                'sess_rate',
              ],
              { default: undefined },
            ),
          ),
          idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          period: t.Optional(t.Integer({ maximum: 9007199254740991 })),
          type: t.Optional(t.UnionEnum(['rate', 'counter'], { default: undefined })),
        }),
      ),
    ),
    name: t.Optional(t.String()),
    size: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    type: t.Optional(
      t.UnionEnum(['ip', 'ipv6', 'integer', 'string', 'binary'], { default: undefined }),
    ),
    used: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
  },
  { title: 'Stick Table', description: 'Stick Table Information' },
)

export const StickTableEntrySchema = t.Object(
  {
    bytes_in_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    bytes_in_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    bytes_out_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    bytes_out_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    conn_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    conn_cur: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    conn_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    exp: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    glitch_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    glitch_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    gpc: t.Optional(
      t.Object({
        idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        value: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
      }),
    ),
    gpc_rate: t.Optional(
      t.Object({
        idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        value: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
      }),
    ),
    gpc0: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    gpc0_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    gpc1: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    gpc1_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    gpt: t.Optional(
      t.Object({
        idx: t.Optional(t.Integer({ maximum: 9007199254740991 })),
        value: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
      }),
    ),
    gpt0: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    http_err_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    http_err_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    http_fail_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    http_fail_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    http_req_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    http_req_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    id: t.Optional(t.String()),
    key: t.Optional(t.String()),
    server_id: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    sess_cnt: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    sess_rate: t.Optional(t.Union([t.Integer({ maximum: 9007199254740991 }), t.Null()])),
    use: t.Optional(t.Boolean()),
  },
  { title: 'Stick Table Entry', description: 'One entry in stick table' },
)

export const StickTableEntriesSchema = t.Array(StickTableEntrySchema, {
  title: 'Stick Tables Entries',
  description: 'Entries of one runtime stick table',
})

export const StickTablesSchema = t.Array(StickTableSchema, {
  title: 'Stick Tables Array',
  description: 'Array of runtime stick tables',
})

export const TablesSchema = t.Array(TableSchema, {
  title: 'Tables',
  description: 'HAProxy table array',
})

export const TraceEntrySchema = t.Object(
  {
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    trace: t.String({ minLength: 1, description: 'Trace parameters' }),
  },
  { title: 'Trace event', description: 'Configure a trace event' },
)

export const TraceEntriesSchema = t.Array(TraceEntrySchema, {
  description: 'list of entries in a traces section',
})

export const TracesSchema = t.Object(
  {
    entries: t.Optional(TraceEntriesSchema),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
  },
  { additionalProperties: false, description: 'Trace events configuration' },
)

export const TransactionSchema = t.Object(
  {
    _version: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: t.Optional(t.String({ pattern: '^[^\\s]+$' })),
    status: t.Optional(
      t.UnionEnum(['failed', 'outdated', 'in_progress', 'success'], { default: undefined }),
    ),
  },
  {
    example: { _version: 2, id: '273e3385-2d0c-4fb1-aa27-93cbb31ff203', status: 'in_progress' },
    title: 'Configuration transaction',
    description: 'HAProxy configuration transaction',
  },
)

export const TransactionsSchema = t.Array(TransactionSchema, {
  title: 'Transactions array',
  description: 'Configuration transactions array',
})

export const UserSchema = t.Object(
  {
    groups: t.Optional(t.String()),
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    password: t.String(),
    secure_password: t.Boolean(),
    username: t.String({ pattern: '^[A-Za-z0-9-_.:${}"]+$' }),
  },
  { title: 'User', description: 'HAProxy userlist user' },
)

export const UserlistBaseSchema = t.Object(
  {
    metadata: t.Optional(t.Record(t.String(), t.Object({}))),
    name: t.String({ pattern: '^[A-Za-z0-9-_.:]+$' }),
  },
  { title: 'Userlist Base', description: 'HAProxy configuration of access control' },
)

export const UserlistSchema = t.Intersect(
  [
    UserlistBaseSchema,
    t.Object({
      groups: t.Optional(t.Record(t.String(), GroupSchema)),
      users: t.Optional(t.Record(t.String(), UserSchema)),
    }),
  ],
  { description: 'Userlist with all its children resources' },
)

export const UserlistsSchema = t.Array(UserlistSchema, {
  title: 'Userlists',
  description: 'HAProxy userlists array',
})

export const UsersSchema = t.Array(UserSchema, {
  title: 'Users',
  description: 'HAProxy userlist users array',
})
