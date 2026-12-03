import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const AclSchema = Schema.StructWithRest(
  Schema.Struct({
    acl_name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
    criterion: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    value: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['acl_name', 'criterion', 'metadata', 'value'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'The use of Access Control Lists (ACL) provides a flexible solution to perform\ncontent switching and generally to take decisions based on content extracted\nfrom the request, the response or any environmental status.\n',
  })
  .annotate({ identifier: 'acl' })

export type Acl = Schema.Schema.Type<typeof AclSchema>

export const AclFileSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  storage_name: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'ACL File' })
  .annotate({ identifier: 'acl_file' })

export type AclFile = Schema.Schema.Type<typeof AclFileSchema>

export const AclFileEntrySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  value: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'One ACL File Entry' })
  .annotate({ identifier: 'acl_file_entry' })

export type AclFileEntry = Schema.Schema.Type<typeof AclFileEntrySchema>

export const AclFilesSchema = Schema.Array(AclFileSchema)
  .annotate({ description: 'Array of runtime acl files' })
  .annotate({ identifier: 'acl_files' })

export type AclFiles = Schema.Schema.Type<typeof AclFilesSchema>

export const AclFilesEntriesSchema = Schema.Array(AclFileEntrySchema)
  .annotate({ description: 'Array of entries of one runtime acl file' })
  .annotate({ identifier: 'acl_files_entries' })

export type AclFilesEntries = Schema.Schema.Type<typeof AclFilesEntriesSchema>

export const AclsSchema = Schema.Array(AclSchema)
  .annotate({ description: 'HAProxy ACL lines array (corresponds to acl directives)' })
  .annotate({ identifier: 'acls' })

export type Acls = Schema.Schema.Type<typeof AclsSchema>

export const AcmeCertificateStatusSchema = Schema.Struct({
  acme_section: Schema.optionalKey(
    Schema.String.annotate({ description: 'ACME section which generated the certificate.' }),
  ),
  certificate: Schema.optionalKey(Schema.String.annotate({ description: 'Certificate name' })),
  expiries_in: Schema.optionalKey(
    Schema.String.annotate({ description: 'Duration until certificate expiry.' }),
  ),
  expiry_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Certificate expiration date.' }),
  ),
  renewal_in: Schema.optionalKey(
    Schema.String.annotate({ description: 'Duration until the next planned renewal.' }),
  ),
  scheduled_renewal: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'Planned date for certificate renewal.' }),
  ),
  state: Schema.optionalKey(
    Schema.String.annotate({
      description: 'State of the ACME task, either "Running" or "Scheduled".',
    }),
  ),
})
  .annotate({ description: 'Status of a single ACME certificate from runtime.' })
  .annotate({ identifier: 'acme_certificate_status' })

export type AcmeCertificateStatus = Schema.Schema.Type<typeof AcmeCertificateStatusSchema>

export const AcmeProviderSchema = Schema.StructWithRest(
  Schema.Struct({
    account_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'Path where the the ACME account key is stored' }),
    ),
    acme_provider: Schema.optionalKey(
      Schema.String.annotate({ description: 'DNS provider for the dns-01 challenge' }),
    ),
    acme_vars: Schema.optionalKey(
      Schema.Record(Schema.String, Schema.String).annotate({
        description: 'List of variables passed to the dns-01 provider (typically API keys)',
      }),
    ),
    bits: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          'Number of bits used when generating an RSA certificate. Ignored when keytype is ECDSA (curves is used instead).',
      }),
    ),
    challenge: Schema.optionalKey(
      Schema.Literals(['http-01', 'dns-01', 'dns-persist-01']).annotate({
        description: 'ACME challenge type.',
      }),
    ),
    challenge_ready: Schema.optionalKey(
      Schema.Array(Schema.Literals(['cli', 'dns', 'none']))
        .check(Schema.isMinLength(1), Schema.isMaxLength(2), Schema.isUnique())
        .annotate({
          description:
            'How to wait for the DNS propagation: either wait for a CLI event on\nthe runtime socket (useful with dataplaneapi), or let HAProxy query\nthe DNS TXT record by itself using the default resolvers, or both,\nor none at all.\n',
        }),
    ),
    contact: Schema.optionalKey(
      Schema.String.annotate({ description: 'Contact email for the ACME account' }),
    ),
    curves: Schema.optionalKey(
      Schema.String.annotate({ description: 'Curves used with the ECDSA key type' }),
    ),
    directory: Schema.String.check(Schema.isPattern(/^https:\/\/[^\s]+$/)).annotate({
      description:
        "URL to the ACME provider's directory. For example:\nhttps://acme-staging-v02.api.letsencrypt.org/directory\n",
    }),
    dns_delay: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Delay before the first DNS resolution attempt and between retries.',
      }),
    ),
    dns_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description:
          "Timeout before DNS propagation check fails when using 'dns' in 'challenge_ready'.",
      }),
    ),
    eab_key_id: Schema.optionalKey(
      Schema.String.annotate({ description: 'Path where the EAB key id is stored' }),
    ),
    eab_mac_alg: Schema.optionalKey(
      Schema.Literals(['HS256', 'HS384', 'HS512']).annotate({
        description: 'MAC algorithm used for EAB signing',
      }),
    ),
    eab_mac_key: Schema.optionalKey(
      Schema.String.annotate({ description: 'Path where the EAB MAC key is stored' }),
    ),
    keytype: Schema.optionalKey(
      Schema.Literals(['RSA', 'ECDSA']).annotate({ description: 'Type of key to generate' }),
    ),
    map: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The map which will be used to store the ACME token (key) and thumbprint',
      }),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.String.annotate({ description: "ACME provider's name" }),
    profile: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Request a specific certificate profile from the CA by including a 'profile'\nfield in the newOrder request (draft-ietf-acme-profiles). Profile names\nare CA-specific short identifiers (e.g. 'classic', 'shortlived').\n",
      }),
    ),
    reuse_key: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description: 'Try to reuse the private key instead of generating a new one.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'account_key',
          'acme_provider',
          'acme_vars',
          'bits',
          'challenge',
          'challenge_ready',
          'contact',
          'curves',
          'directory',
          'dns_delay',
          'dns_timeout',
          'eab_key_id',
          'eab_mac_alg',
          'eab_mac_key',
          'keytype',
          'map',
          'metadata',
          'name',
          'profile',
          'reuse_key',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Define an ACME provider to generate certificates automatically' })
  .annotate({ identifier: 'acme_provider' })

export type AcmeProvider = Schema.Schema.Type<typeof AcmeProviderSchema>

export const AcmeProvidersSchema = Schema.Array(AcmeProviderSchema)
  .annotate({ description: 'List of ACME sections.' })
  .annotate({ identifier: 'acme_providers' })

export type AcmeProviders = Schema.Schema.Type<typeof AcmeProvidersSchema>

export const AcmeStatusSchema = Schema.Array(AcmeCertificateStatusSchema)
  .annotate({ description: 'Status of all the ACME certificates from runtime.' })
  .annotate({ identifier: 'acme_status' })

export type AcmeStatus = Schema.Schema.Type<typeof AcmeStatusSchema>

export const AwsFiltersSchema = Schema.Struct({
  key: Schema.String.annotate({
    description:
      'Key to use as filter, using the format specified at https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html#options',
  }),
  value: Schema.String.annotate({ description: 'Value of the filter to use' }),
}).annotate({ identifier: 'awsFilters' })

export type AwsFilters = Schema.Schema.Type<typeof AwsFiltersSchema>

export const AwsRegionSchema = Schema.Struct({
  access_key_id: Schema.optionalKey(Schema.String.annotate({ description: 'AWS Access Key ID.' })),
  allowlist: Schema.optionalKey(
    Schema.Array(AwsFiltersSchema).annotate({
      description: 'Specify the AWS filters used to filter the EC2 instances to add',
    }),
  ),
  denylist: Schema.optionalKey(
    Schema.Array(AwsFiltersSchema).annotate({
      description: 'Specify the AWS filters used to filter the EC2 instances to ignore',
    }),
  ),
  description: Schema.optionalKey(Schema.String),
  enabled: Schema.Boolean,
  id: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^[^\s]+$/))).annotate({
      description: 'Auto generated ID.',
      readOnly: true,
    }),
  ),
  ipv4_address: Schema.Literals(['private', 'public']).annotate({
    description:
      'Select which IPv4 address the Service Discovery has to use for the backend server entry',
  }),
  name: Schema.String,
  region: Schema.String,
  retry_timeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
    description: 'Duration in seconds in-between data pulling requests to the AWS region',
  }),
  secret_access_key: Schema.optionalKey(
    Schema.String.annotate({ description: 'AWS Secret Access Key.' }),
  ),
  server_slots_base: Schema.Number.check(Schema.isInt()).pipe(
    Schema.withDecodingDefault(Effect.succeed(10)),
  ),
  server_slots_growth_increment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  server_slots_growth_type: Schema.Literals(['linear', 'exponential']).pipe(
    Schema.withDecodingDefault(Effect.succeed('exponential')),
  ),
})
  .annotate({
    description: 'AWS region configuration',
    jsonSchemaExamples: [
      {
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
    ],
  })
  .annotate({ identifier: 'awsRegion' })

export type AwsRegion = Schema.Schema.Type<typeof AwsRegionSchema>

export const AwsRegionsSchema = Schema.Array(AwsRegionSchema)
  .annotate({ description: 'AWS regions array' })
  .annotate({ identifier: 'awsRegions' })

export type AwsRegions = Schema.Schema.Type<typeof AwsRegionsSchema>

export const BalanceSchema = Schema.Struct({
  algorithm: Schema.Literals([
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
  ]),
  hash_expression: Schema.optionalKey(Schema.String),
  hdr_name: Schema.optionalKey(Schema.String),
  hdr_use_domain_only: Schema.optionalKey(Schema.Boolean),
  random_draws: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rdp_cookie_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  uri_depth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uri_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  uri_path_only: Schema.optionalKey(Schema.Boolean),
  uri_whole: Schema.optionalKey(Schema.Boolean),
  url_param: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  url_param_check_post: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  url_param_max_wait: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
}).annotate({ identifier: 'balance' })

export type Balance = Schema.Schema.Type<typeof BalanceSchema>

export const CompressionSchema = Schema.Struct({
  'algo-req': Schema.optionalKey(Schema.Literals(['identity', 'gzip', 'deflate', 'raw-deflate'])),
  algorithms: Schema.optionalKey(
    Schema.Array(Schema.Literals(['identity', 'gzip', 'deflate', 'raw-deflate'])),
  ),
  'algos-res': Schema.optionalKey(
    Schema.Array(Schema.Literals(['identity', 'gzip', 'deflate', 'raw-deflate'])),
  ),
  direction: Schema.optionalKey(Schema.Literals(['request', 'response', 'both'])),
  minsize_req: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  minsize_res: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  offload: Schema.optionalKey(Schema.Boolean),
  types: Schema.optionalKey(Schema.Array(Schema.String)),
  'types-req': Schema.optionalKey(Schema.Array(Schema.String)),
  'types-res': Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: 'compression' })

export type Compression = Schema.Schema.Type<typeof CompressionSchema>

export const CookieSchema = Schema.Struct({
  attr: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
      }),
    ),
  ),
  domain: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
      }),
    ),
  ),
  dynamic: Schema.optionalKey(Schema.Boolean),
  httponly: Schema.optionalKey(Schema.Boolean),
  indirect: Schema.optionalKey(Schema.Boolean),
  maxidle: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  maxlife: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
  nocache: Schema.optionalKey(Schema.Boolean),
  postonly: Schema.optionalKey(Schema.Boolean),
  preserve: Schema.optionalKey(Schema.Boolean),
  secure: Schema.optionalKey(Schema.Boolean),
  type: Schema.optionalKey(Schema.Literals(['rewrite', 'insert', 'prefix'])),
}).annotate({ identifier: 'cookie' })

export type Cookie = Schema.Schema.Type<typeof CookieSchema>

export const ServerParamsSchema = Schema.Struct({
  'agent-addr': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  'agent-check': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'agent-inter': Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  'agent-port': Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  'agent-send': Schema.optionalKey(Schema.String),
  allow_0rtt: Schema.optionalKey(Schema.Boolean),
  alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  backup: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  cc: Schema.optionalKey(Schema.String),
  check: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'check-pool-conn-name': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  'check-reuse-pool': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'check-send-proxy': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'check-sni': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  'check-ssl': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  check_alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  check_proto: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  check_sni_auto: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  check_via_socks4: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  ciphers: Schema.optionalKey(Schema.String),
  ciphersuites: Schema.optionalKey(Schema.String),
  client_sigalgs: Schema.optionalKey(Schema.String),
  cookie: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  crl_file: Schema.optionalKey(Schema.String),
  curves: Schema.optionalKey(Schema.String),
  downinter: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  error_limit: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  fall: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  fastinter: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  force_sslv3: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
    }),
  ),
  force_tlsv10: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
    }),
  ),
  force_tlsv11: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
    }),
  ),
  force_tlsv12: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
    }),
  ),
  force_tlsv13: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'This field is deprecated in favor of tlsv13, and will be removed in a future release',
    }),
  ),
  guid: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))),
  hash_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  health_check_address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  health_check_port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  http_hardening: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
      description:
        'Name of the http-hardening profile applied to traffic exchanged with this server,\nor "auto" to use no explicit profile.\n',
    }),
  ),
  idle_ping: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  'init-addr': Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isPattern(/^[^\s]+$/)))),
  'init-state': Schema.optionalKey(Schema.Literals(['fully-up', 'up', 'down', 'fully-down'])),
  inter: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  ktls: Schema.optionalKey(Schema.Literals(['on', 'off'])),
  'log-bufsize': Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  log_proto: Schema.optionalKey(Schema.Literals(['legacy', 'octet-count'])),
  maintenance: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  max_reuse: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  maxconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  maxqueue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  minconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  namespace: Schema.optionalKey(Schema.String),
  no_sslv3: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'This field is deprecated in favor of sslv3, and will be removed in a future release',
    }),
  ),
  no_tlsv10: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'This field is deprecated in favor of tlsv10, and will be removed in a future release',
    }),
  ),
  no_tlsv11: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'This field is deprecated in favor of tlsv11, and will be removed in a future release',
    }),
  ),
  no_tlsv12: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'This field is deprecated in favor of tlsv12, and will be removed in a future release',
    }),
  ),
  no_tlsv13: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'This field is deprecated in favor of force_tlsv13, and will be removed in a future release',
    }),
  ),
  no_verifyhost: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  npn: Schema.optionalKey(Schema.String),
  observe: Schema.optionalKey(Schema.Literals(['layer4', 'layer7'])),
  'on-error': Schema.optionalKey(
    Schema.Literals(['fastinter', 'fail-check', 'sudden-death', 'mark-down']),
  ),
  'on-marked-down': Schema.optionalKey(Schema.Literal('shutdown-sessions')),
  'on-marked-up': Schema.optionalKey(Schema.Literal('shutdown-backup-sessions')),
  pha: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'TLS post-handshake authentication toward the backend. Omitted means unspecified;\nenabled emits "pha", disabled emits "no-pha".\n',
    }),
  ),
  pool_conn_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  pool_low_conn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  pool_max_conn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  pool_purge_delay: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  proto: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  'proxy-v2-options': Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'authority',
        'cert-cn',
        'cert-key',
        'cert-sig',
        'crc32c',
        'ssl',
        'ssl-cipher',
        'unique-id',
      ]),
    ),
  ),
  'quic-cc-algo': Schema.optionalKey(Schema.Literals(['cubic', 'newreno', 'bbr', 'nocc'])),
  quic_cc_algo_max_window: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(10),
        Schema.isLessThanOrEqualTo(4194304),
      ),
    ),
  ),
  redir: Schema.optionalKey(Schema.String),
  renegotiate: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Toggles the secure renegotiation mechanism for an SSL backend.',
    }),
  ),
  'resolve-net': Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^([A-Za-z0-9.:\/]+)(,[A-Za-z0-9.:\/]+)*$/)),
  ),
  'resolve-prefer': Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
  resolve_opts: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(allow-dup-ip|ignore-weight|prevent-dup-ip)(,(allow-dup-ip|ignore-weight|prevent-dup-ip))*$/,
      ),
    ),
  ),
  resolvers: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  rise: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  'send-proxy': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'send-proxy-v2': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  send_proxy_v2_ssl: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  send_proxy_v2_ssl_cn: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'set-proxy-v2-tlv-fmt': Schema.optionalKey(
    Schema.Struct({ id: Schema.String, value: Schema.String }),
  ),
  shard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sigalgs: Schema.optionalKey(Schema.String),
  slowstart: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  sni: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  sni_auto: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  socks4: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  source: Schema.optionalKey(Schema.String),
  ssl: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  ssl_cafile: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  ssl_certificate: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  ssl_max_ver: Schema.optionalKey(
    Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
  ),
  ssl_min_ver: Schema.optionalKey(
    Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
  ),
  ssl_reuse: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  sslv3: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  stick: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'strict-maxconn': Schema.optionalKey(Schema.Boolean),
  tcp_md5sig: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  tcp_ut: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  tfo: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  tls_tickets: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  tlsv10: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  tlsv11: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  tlsv12: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  tlsv13: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  track: Schema.optionalKey(Schema.String),
  verify: Schema.optionalKey(Schema.Literals(['none', 'required'])),
  verifyhost: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ws: Schema.optionalKey(Schema.Literals(['auto', 'h1', 'h2'])),
}).annotate({ identifier: 'server_params' })

export type ServerParams = Schema.Schema.Type<typeof ServerParamsSchema>

export const DefaultServerSchema = ServerParamsSchema

export type DefaultServer = Schema.Schema.Type<typeof DefaultServerSchema>

export const EmailAlertSchema = Schema.Struct({
  from: Schema.String.check(Schema.isPattern(/^\S+@\S+$/)),
  level: Schema.optionalKey(
    Schema.Literals(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
  ),
  mailers: Schema.String,
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  myhostname: Schema.optionalKey(Schema.String),
  to: Schema.String.check(Schema.isPattern(/^\S+@\S+$/)),
})
  .annotate({ description: 'Send emails for important log messages.' })
  .annotate({ identifier: 'email_alert' })

export type EmailAlert = Schema.Schema.Type<typeof EmailAlertSchema>

export const ErrorfileSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504,
    ]),
  ),
  file: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'errorfile' })

export type Errorfile = Schema.Schema.Type<typeof ErrorfileSchema>

export const ErrorfilesSchema = Schema.Struct({
  codes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504,
      ]),
    ),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'errorfiles' })

export type Errorfiles = Schema.Schema.Type<typeof ErrorfilesSchema>

export const ErrorlocSchema = Schema.Struct({
  code: Schema.Literals([
    200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504,
  ]),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  url: Schema.String,
}).annotate({ identifier: 'errorloc' })

export type Errorloc = Schema.Schema.Type<typeof ErrorlocSchema>

export const ForwardedSchema = Schema.Struct({
  by: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Adds the by parameter using the local address.' }),
  ),
  by_expr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Adds the by parameter using the specified log-format expression.',
    }),
  ),
  by_port: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Adds the by parameter port using the local port.' }),
  ),
  by_port_expr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Adds the by parameter port using the specified log-format expression.',
    }),
  ),
  enabled: Schema.Literals(['enabled', 'disabled']).annotate({
    description: 'Enables or disables insertion of the HTTP Forwarded header field.',
  }),
  for: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Adds the for parameter using the client address.' }),
  ),
  for_expr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Adds the for parameter using the specified log-format expression.',
    }),
  ),
  for_port: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Adds the for parameter port using the client port.' }),
  ),
  for_port_expr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Adds the for parameter port using the specified log-format expression.',
    }),
  ),
  host: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Adds the host parameter using the request authority.',
    }),
  ),
  host_expr: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Adds the host parameter using the specified log-format expression.',
    }),
  ),
  proto: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Adds the proto parameter using the incoming request protocol.',
    }),
  ),
})
  .annotate({ description: 'Controls insertion of the HTTP Forwarded header field.' })
  .annotate({ identifier: 'forwarded' })

export type Forwarded = Schema.Schema.Type<typeof ForwardedSchema>

export const ForwardforSchema = Schema.Struct({
  enabled: Schema.Literal('enabled'),
  except: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  header: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  ifnone: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'forwardfor' })

export type Forwardfor = Schema.Schema.Type<typeof ForwardforSchema>

export const HashTypeSchema = Schema.Struct({
  function: Schema.optionalKey(Schema.Literals(['sdbm', 'djb2', 'wt6', 'crc32', 'none'])),
  method: Schema.optionalKey(Schema.Literals(['map-based', 'consistent'])),
  modifier: Schema.optionalKey(Schema.Literal('avalanche')),
}).annotate({ identifier: 'hash_type' })

export type HashType = Schema.Schema.Type<typeof HashTypeSchema>

export const HttpchkParamsSchema = Schema.Struct({
  host: Schema.optionalKey(Schema.String),
  method: Schema.optionalKey(
    Schema.Literals([
      'HEAD',
      'PUT',
      'POST',
      'GET',
      'TRACE',
      'PATCH',
      'DELETE',
      'CONNECT',
      'OPTIONS',
    ]),
  ),
  uri: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^ ]*$/))),
  version: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'httpchk_params' })

export type HttpchkParams = Schema.Schema.Type<typeof HttpchkParamsSchema>

export const MysqlCheckParamsSchema = Schema.Struct({
  client_version: Schema.optionalKey(Schema.Literals(['pre-41', 'post-41'])),
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'mysql_check_params' })

export type MysqlCheckParams = Schema.Schema.Type<typeof MysqlCheckParamsSchema>

export const OriginaltoSchema = Schema.Struct({
  enabled: Schema.Literal('enabled'),
  except: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  header: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
}).annotate({ identifier: 'originalto' })

export type Originalto = Schema.Schema.Type<typeof OriginaltoSchema>

export const PersistRuleSchema = Schema.Struct({
  rdp_cookie_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  type: Schema.Literal('rdp-cookie'),
}).annotate({ identifier: 'persist_rule' })

export type PersistRule = Schema.Schema.Type<typeof PersistRuleSchema>

export const PgsqlCheckParamsSchema = Schema.Struct({
  username: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'pgsql_check_params' })

export type PgsqlCheckParams = Schema.Schema.Type<typeof PgsqlCheckParamsSchema>

export const RedispatchSchema = Schema.Struct({
  enabled: Schema.Literals(['enabled', 'disabled']),
  interval: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'redispatch' })

export type Redispatch = Schema.Schema.Type<typeof RedispatchSchema>

export const SmtpchkParamsSchema = Schema.Struct({
  domain: Schema.optionalKey(Schema.String),
  hello: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'smtpchk_params' })

export type SmtpchkParams = Schema.Schema.Type<typeof SmtpchkParamsSchema>

export const SourceSchema = Schema.Struct({
  address: Schema.String,
  address_second: Schema.optionalKey(Schema.String),
  hdr: Schema.optionalKey(Schema.String),
  interface: Schema.optionalKey(Schema.String),
  occ: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  port_second: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  usesrc: Schema.optionalKey(Schema.Literals(['address', 'client', 'clientip', 'hdr_ip'])),
}).annotate({ identifier: 'source' })

export type Source = Schema.Schema.Type<typeof SourceSchema>

export const StatsAuthSchema = Schema.Struct({
  passwd: Schema.String,
  user: Schema.String,
}).annotate({ identifier: 'stats_auth' })

export type StatsAuth = Schema.Schema.Type<typeof StatsAuthSchema>

export const StatsHttpRequestSchema = Schema.Struct({
  cond: Schema.optionalKey(Schema.String),
  cond_test: Schema.optionalKey(Schema.String),
  realm: Schema.optionalKey(Schema.String),
  type: Schema.Literals(['allow', 'deny', 'auth']),
}).annotate({ identifier: 'stats_http_request' })

export type StatsHttpRequest = Schema.Schema.Type<typeof StatsHttpRequestSchema>

export const StatsOptionsSchema = Schema.Struct({
  stats_admin: Schema.optionalKey(Schema.Boolean),
  stats_admin_cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
  stats_admin_cond_test: Schema.optionalKey(Schema.String),
  stats_auths: Schema.optionalKey(Schema.Array(StatsAuthSchema)),
  stats_enable: Schema.optionalKey(Schema.Boolean),
  stats_hide_version: Schema.optionalKey(Schema.Boolean),
  stats_http_requests: Schema.optionalKey(Schema.Array(StatsHttpRequestSchema)),
  stats_maxconn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  stats_realm: Schema.optionalKey(Schema.Boolean),
  stats_realm_realm: Schema.optionalKey(Schema.NullOr(Schema.String)),
  stats_refresh_delay: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  stats_show_desc: Schema.optionalKey(Schema.NullOr(Schema.String)),
  stats_show_legends: Schema.optionalKey(Schema.Boolean),
  stats_show_modules: Schema.optionalKey(Schema.Boolean),
  stats_show_node_name: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  ),
  stats_show_version: Schema.optionalKey(Schema.Boolean),
  stats_uri_prefix: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
}).annotate({ identifier: 'stats_options' })

export type StatsOptions = Schema.Schema.Type<typeof StatsOptionsSchema>

export const ConfigStickTableSchema = Schema.Struct({
  expire: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  keylen: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  nopurge: Schema.optionalKey(Schema.Boolean),
  peers: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  recv_only: Schema.optionalKey(Schema.Boolean),
  size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  srvkey: Schema.optionalKey(Schema.NullOr(Schema.Literals(['addr', 'name']))),
  store: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  type: Schema.optionalKey(Schema.Literals(['ip', 'ipv6', 'integer', 'string', 'binary'])),
  write_to: Schema.optionalKey(Schema.NullOr(Schema.String.check(Schema.isPattern(/^[^\s]+$/)))),
}).annotate({ identifier: 'config_stick_table' })

export type ConfigStickTable = Schema.Schema.Type<typeof ConfigStickTableSchema>

export const UseSmallBuffersSchema = Schema.Struct({
  check: Schema.optionalKey(Schema.Boolean),
  enabled: Schema.Literals(['enabled', 'disabled']),
  l7_retries: Schema.optionalKey(Schema.Boolean),
  queue: Schema.optionalKey(Schema.Boolean),
})
  .annotate({ description: 'Enables support for small buffers for the given categories.' })
  .annotate({ identifier: 'use_small_buffers' })

export type UseSmallBuffers = Schema.Schema.Type<typeof UseSmallBuffersSchema>

export const BackendBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    abortonclose: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    accept_invalid_http_response: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    accept_unsafe_violations_in_http_response: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']),
    ),
    adv_check: Schema.optionalKey(
      Schema.Literals([
        'httpchk',
        'ldap-check',
        'mysql-check',
        'pgsql-check',
        'redis-check',
        'smtpchk',
        'ssl-hello-chk',
        'tcp-check',
      ]),
    ),
    allbackups: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    balance: Schema.optionalKey(BalanceSchema),
    check_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    checkcache: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    compression: Schema.optionalKey(CompressionSchema),
    connect_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    cookie: Schema.optionalKey(CookieSchema),
    default_server: Schema.optionalKey(DefaultServerSchema),
    description: Schema.optionalKey(Schema.String),
    disabled: Schema.optionalKey(Schema.Boolean),
    dynamic_cookie_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    email_alert: Schema.optionalKey(EmailAlertSchema),
    enabled: Schema.optionalKey(Schema.Boolean),
    error_files: Schema.optionalKey(Schema.Array(ErrorfileSchema)),
    errorfiles_from_http_errors: Schema.optionalKey(Schema.Array(ErrorfilesSchema)),
    errorloc302: Schema.optionalKey(ErrorlocSchema),
    errorloc303: Schema.optionalKey(ErrorlocSchema),
    external_check: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    external_check_command: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    external_check_path: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    force_persist: Schema.optionalKey(
      Schema.Struct({ cond: Schema.Literals(['if', 'unless']), cond_test: Schema.String }).annotate(
        {
          description:
            'This field is deprecated in favor of force_persist_list, and will be removed in a future release',
        },
      ),
    ),
    force_persist_list: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({ cond: Schema.Literals(['if', 'unless']), cond_test: Schema.String }),
      ),
    ),
    forwarded: Schema.optionalKey(ForwardedSchema),
    forwardfor: Schema.optionalKey(ForwardforSchema),
    from: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))),
    fullconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    guid: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))),
    h1_case_adjust_bogus_server: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    hash_balance_factor: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    hash_preserve_affinity: Schema.optionalKey(Schema.Literals(['always', 'maxconn', 'maxqueue'])),
    hash_type: Schema.optionalKey(HashTypeSchema),
    'http-buffer-request': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    'http-drop-request-trailers': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    'http-no-delay': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    http_connection_mode: Schema.optionalKey(
      Schema.Literals(['httpclose', 'http-server-close', 'http-keep-alive']),
    ),
    http_keep_alive_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    http_pretend_keepalive: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    http_request_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    http_restrict_req_hdr_names: Schema.optionalKey(
      Schema.Literals(['preserve', 'delete', 'reject']),
    ),
    http_reuse: Schema.optionalKey(Schema.Literals(['aggressive', 'always', 'never', 'safe'])),
    http_send_name_header: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: 'The header string to use to send the server name',
      }),
    ),
    httpchk_params: Schema.optionalKey(HttpchkParamsSchema),
    id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    ignore_persist: Schema.optionalKey(
      Schema.Struct({ cond: Schema.Literals(['if', 'unless']), cond_test: Schema.String }).annotate(
        {
          description:
            'This field is deprecated in favor of ignore_persist_list, and will be removed in a future release',
        },
      ),
    ),
    ignore_persist_list: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({ cond: Schema.Literals(['if', 'unless']), cond_test: Schema.String }),
      ),
    ),
    independent_streams: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    load_server_state_from_file: Schema.optionalKey(Schema.Literals(['global', 'local', 'none'])),
    log_health_checks: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    log_tag: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    max_keep_alive_queue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    mode: Schema.optionalKey(Schema.Literals(['http', 'tcp', 'log'])),
    mysql_check_params: Schema.optionalKey(MysqlCheckParamsSchema),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
    nolinger: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    originalto: Schema.optionalKey(OriginaltoSchema),
    persist: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    persist_rule: Schema.optionalKey(PersistRuleSchema),
    pgsql_check_params: Schema.optionalKey(PgsqlCheckParamsSchema),
    prefer_last_server: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    queue_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    redispatch: Schema.optionalKey(RedispatchSchema),
    retries: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    retry_on: Schema.optionalKey(Schema.String),
    server_fin_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    server_state_file_name: Schema.optionalKey(Schema.String),
    server_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    smtpchk_params: Schema.optionalKey(SmtpchkParamsSchema),
    source: Schema.optionalKey(SourceSchema),
    splice_auto: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    splice_request: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    splice_response: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    spop_check: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    srvtcpka: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    srvtcpka_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    srvtcpka_idle: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    srvtcpka_intvl: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    stats_options: Schema.optionalKey(StatsOptionsSchema),
    stick_table: Schema.optionalKey(ConfigStickTableSchema),
    tarpit_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    tcp_smart_connect: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tcpka: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    transparent: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tunnel_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    use_fcgi_app: Schema.optionalKey(Schema.String),
    use_small_buffers: Schema.optionalKey(UseSmallBuffersSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'abortonclose',
          'accept_invalid_http_response',
          'accept_unsafe_violations_in_http_response',
          'adv_check',
          'allbackups',
          'balance',
          'check_timeout',
          'checkcache',
          'compression',
          'connect_timeout',
          'cookie',
          'default_server',
          'description',
          'disabled',
          'dynamic_cookie_key',
          'email_alert',
          'enabled',
          'error_files',
          'errorfiles_from_http_errors',
          'errorloc302',
          'errorloc303',
          'external_check',
          'external_check_command',
          'external_check_path',
          'force_persist',
          'force_persist_list',
          'forwarded',
          'forwardfor',
          'from',
          'fullconn',
          'guid',
          'h1_case_adjust_bogus_server',
          'hash_balance_factor',
          'hash_preserve_affinity',
          'hash_type',
          'http-buffer-request',
          'http-drop-request-trailers',
          'http-no-delay',
          'http_connection_mode',
          'http_keep_alive_timeout',
          'http_pretend_keepalive',
          'http_request_timeout',
          'http_restrict_req_hdr_names',
          'http_reuse',
          'http_send_name_header',
          'httpchk_params',
          'id',
          'ignore_persist',
          'ignore_persist_list',
          'independent_streams',
          'load_server_state_from_file',
          'log_health_checks',
          'log_tag',
          'max_keep_alive_queue',
          'metadata',
          'mode',
          'mysql_check_params',
          'name',
          'nolinger',
          'originalto',
          'persist',
          'persist_rule',
          'pgsql_check_params',
          'prefer_last_server',
          'queue_timeout',
          'redispatch',
          'retries',
          'retry_on',
          'server_fin_timeout',
          'server_state_file_name',
          'server_timeout',
          'smtpchk_params',
          'source',
          'splice_auto',
          'splice_request',
          'splice_response',
          'spop_check',
          'srvtcpka',
          'srvtcpka_cnt',
          'srvtcpka_idle',
          'srvtcpka_intvl',
          'stats_options',
          'stick_table',
          'tarpit_timeout',
          'tcp_smart_connect',
          'tcpka',
          'transparent',
          'tunnel_timeout',
          'use_fcgi_app',
          'use_small_buffers',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'HAProxy backend configuration',
    jsonSchemaExamples: [
      {
        adv_check: 'httpchk',
        balance: { algorithm: 'roundrobin' },
        forwardfor: { enabled: 'enabled' },
        httpchk_params: { method: 'GET', uri: '/check', version: 'HTTP/1.1' },
        mode: 'http',
        name: 'test_backend',
      },
    ],
  })
  .annotate({ identifier: 'backend_base' })

export type BackendBase = Schema.Schema.Type<typeof BackendBaseSchema>

export const FilterConfigSchema = Schema.StructWithRest(
  Schema.Struct({
    class: Schema.Literals([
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
    ]),
    default_limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    default_period: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
      }),
    ),
    enabled: Schema.optionalKey(Schema.Boolean),
    id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._-]+$/)).annotate({
        description:
          'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes. It is the cache name for cache-store,\nthe FCGI application name for fcgi and the registered Lua filter name for lua.',
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    lua_args: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Arguments passed to the filter registered as lua.<id>. Their meaning is\ndefined by the Lua script.',
      }),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    min_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    table: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
      }),
    ),
    trace_hexdump: Schema.optionalKey(Schema.Boolean),
    trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    trace_quiet: Schema.optionalKey(Schema.Boolean),
    trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
    trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'class',
          'default_limit',
          'default_period',
          'enabled',
          'id',
          'key',
          'limit',
          'lua_args',
          'metadata',
          'min_size',
          'spoe_config',
          'spoe_engine',
          'table',
          'trace_hexdump',
          'trace_max_fwd',
          'trace_quiet',
          'trace_rnd_forwarding',
          'trace_rnd_parsing',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'HAProxy filter instance configuration',
    jsonSchemaExamples: [{ class: 'trace', id: 'name', trace_rnd_parsing: true }],
  })
  .annotate({ identifier: 'filter_config' })

export type FilterConfig = Schema.Schema.Type<typeof FilterConfigSchema>

export const FilterConfigsSchema = Schema.Array(FilterConfigSchema)
  .annotate({
    description: 'HAProxy filter configurations array (corresponds to filter-config directive)',
  })
  .annotate({ identifier: 'filter_configs' })

export type FilterConfigs = Schema.Schema.Type<typeof FilterConfigsSchema>

export const FilterSchema = Schema.StructWithRest(
  Schema.Struct({
    app_name: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
        description: 'Name of the fcgi-app section this filter will use.',
      }),
    ),
    bandwidth_limit_name: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
        description:
          "Filter name that will be used by 'set-bandwidth-limit' actions to reference a specific bandwidth limitation filter",
      }),
    ),
    cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    default_limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    default_period: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The default time period used to evaluate the bandwidth limitation rate.\nIt can be specified for per-stream bandwidth limitation filters only.\nIt follows the HAProxy time format and is expressed in milliseconds.',
      }),
    ),
    key: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'A sample expression rule.\nIt describes what elements will be analyzed, extracted, combined, and used to select which table entry to update the counters.\nIt must be specified for shared bandwidth limitation filters only.',
      }),
    ),
    limit: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The max number of bytes that can be forwarded over the period.\nThe value must be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    lua_args: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'Optional arguments passed to the Lua filter constructor.',
      }),
    ),
    lua_name: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
        description:
          "Name of the Lua filter as registered by core.register_filter(), used in the 'filter lua.<name>' directive.",
      }),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    min_size: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'The optional minimum number of bytes forwarded at a time by a stream excluding the last packet that may be smaller.\nThis value can be specified for per-stream and shared bandwidth limitation filters.\nIt follows the HAProxy size format and is expressed in bytes.',
      }),
    ),
    spoe_config: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    table: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'An optional table to be used instead of the default one, which is the stick-table declared in the current proxy.\nIt can be specified for shared bandwidth limitation filters only.',
      }),
    ),
    trace_hexdump: Schema.optionalKey(Schema.Boolean),
    trace_max_fwd: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    trace_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    trace_quiet: Schema.optionalKey(Schema.Boolean),
    trace_rnd_forwarding: Schema.optionalKey(Schema.Boolean),
    trace_rnd_parsing: Schema.optionalKey(Schema.Boolean),
    type: Schema.Literals([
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
    ]),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'app_name',
          'bandwidth_limit_name',
          'cache_name',
          'default_limit',
          'default_period',
          'key',
          'limit',
          'lua_args',
          'lua_name',
          'metadata',
          'min_size',
          'spoe_config',
          'spoe_engine',
          'table',
          'trace_hexdump',
          'trace_max_fwd',
          'trace_name',
          'trace_quiet',
          'trace_rnd_forwarding',
          'trace_rnd_parsing',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'HAProxy filters',
    jsonSchemaExamples: [{ trace_name: 'name', trace_rnd_parsing: true, type: 'trace' }],
  })
  .annotate({ identifier: 'filter' })

export type Filter = Schema.Schema.Type<typeof FilterSchema>

export const FiltersSchema = Schema.Array(FilterSchema)
  .annotate({ description: 'HAProxy filters array (corresponds to filter directive)' })
  .annotate({ identifier: 'filters' })

export type Filters = Schema.Schema.Type<typeof FiltersSchema>

export const FilterSelectorSchema = Schema.StructWithRest(
  Schema.Struct({
    class: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._-]+$/)),
    id: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[A-Za-z0-9._-]+$/)).annotate({
        description:
          'Filter instance identifier. Required by trace, spoe, cache-store, fcgi,\nbandwidth limitation and lua classes.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) => Object.keys(input).every((key) => ['class', 'id'].includes(key))),
  )
  .annotate({ description: 'Filter class or class/instance reference' })
  .annotate({ identifier: 'filter_selector' })

export type FilterSelector = Schema.Schema.Type<typeof FilterSelectorSchema>

export const FilterRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    filters: Schema.Array(FilterSelectorSchema).check(Schema.isMinLength(1)),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    type: Schema.Literals(['enable', 'disable']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['filters', 'metadata', 'type'].includes(key)),
    ),
  )
  .annotate({
    description: 'Ordered filter enable or disable operation',
    jsonSchemaExamples: [
      { filters: [{ class: 'trace', id: 'A' }, { class: 'trace' }], type: 'enable' },
    ],
  })
  .annotate({ identifier: 'filter_rule' })

export type FilterRule = Schema.Schema.Type<typeof FilterRuleSchema>

export const FilterRulesSchema = Schema.Array(FilterRuleSchema)
  .annotate({
    description:
      'HAProxy filter enable/disable rules array (corresponds to filter-enable and filter-disable directives)',
  })
  .annotate({ identifier: 'filter_rules' })

export type FilterRules = Schema.Schema.Type<typeof FilterRulesSchema>

export const FilterSequenceRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    direction: Schema.Literals(['before', 'after']),
    instance: FilterSelectorSchema,
    target: FilterSelectorSchema,
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['direction', 'instance', 'target'].includes(key)),
    ),
  )
  .annotate({ identifier: 'filter_sequence_rule' })

export type FilterSequenceRule = Schema.Schema.Type<typeof FilterSequenceRuleSchema>

export const FilterSequenceSchema = Schema.StructWithRest(
  Schema.Struct({
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    rules: Schema.Array(FilterSequenceRuleSchema).check(Schema.isMinLength(1)),
    side: Schema.Literals(['global', 'request', 'response']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['metadata', 'rules', 'side'].includes(key)),
    ),
  )
  .annotate({
    description: 'Ordered filter sequence rule line',
    jsonSchemaExamples: [
      { rules: [{ direction: 'before', instance: 'trace/A', target: 'trace/B' }], side: 'request' },
    ],
  })
  .annotate({ identifier: 'filter_sequence' })

export type FilterSequence = Schema.Schema.Type<typeof FilterSequenceSchema>

export const FilterSequencesSchema = Schema.Array(FilterSequenceSchema)
  .annotate({
    description: 'HAProxy filter sequence lines array (corresponds to filter-sequence directive)',
  })
  .annotate({ identifier: 'filter_sequences' })

export type FilterSequences = Schema.Schema.Type<typeof FilterSequencesSchema>

export const HttpAfterResponseRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    capture_sample: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
    ),
    cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
    cond_test: Schema.optionalKey(Schema.String),
    hdr_expr: Schema.optionalKey(Schema.String),
    hdr_format: Schema.optionalKey(Schema.String),
    hdr_match: Schema.optionalKey(Schema.String),
    hdr_method: Schema.optionalKey(Schema.String),
    hdr_name: Schema.optionalKey(Schema.String),
    hdr_prefix: Schema.optionalKey(Schema.String),
    log_level: Schema.optionalKey(
      Schema.Literals([
        'emerg',
        'alert',
        'crit',
        'err',
        'warning',
        'notice',
        'info',
        'debug',
        'silent',
      ]),
    ),
    log_profile: Schema.optionalKey(Schema.String),
    loggers: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    sc_expr: Schema.optionalKey(Schema.String),
    sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    status: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(100),
        Schema.isLessThanOrEqualTo(999),
      ),
    ),
    status_reason: Schema.optionalKey(Schema.String),
    strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
    type: Schema.Literals([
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
    ]),
    var_expr: Schema.optionalKey(Schema.String),
    var_format: Schema.optionalKey(Schema.String),
    var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'acl_file',
          'acl_keyfmt',
          'capture_id',
          'capture_len',
          'capture_sample',
          'cond',
          'cond_test',
          'hdr_expr',
          'hdr_format',
          'hdr_match',
          'hdr_method',
          'hdr_name',
          'hdr_prefix',
          'log_level',
          'log_profile',
          'loggers',
          'map_file',
          'map_keyfmt',
          'map_valuefmt',
          'metadata',
          'sc_expr',
          'sc_id',
          'sc_idx',
          'sc_int',
          'status',
          'status_reason',
          'strict_mode',
          'type',
          'var_expr',
          'var_format',
          'var_name',
          'var_scope',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'HAProxy HTTP after response rule configuration (corresponds to http-after-response directives)',
    jsonSchemaExamples: [
      {
        cond: 'unless',
        cond_test: '{ src 192.168.0.0/16 }',
        hdr_format: 'max-age=31536000',
        hdr_name: 'Strict-Transport-Security',
        type: 'set-header',
      },
    ],
  })
  .annotate({ identifier: 'http_after_response_rule' })

export type HttpAfterResponseRule = Schema.Schema.Type<typeof HttpAfterResponseRuleSchema>

export const HttpAfterResponseRulesSchema = Schema.Array(HttpAfterResponseRuleSchema)
  .annotate({
    description:
      'HAProxy HTTP after response rules array (corresponds to http-after-response directives)',
  })
  .annotate({ identifier: 'http_after_response_rules' })

export type HttpAfterResponseRules = Schema.Schema.Type<typeof HttpAfterResponseRulesSchema>

export const ReturnHeaderSchema = Schema.Struct({
  fmt: Schema.String,
  name: Schema.String,
}).annotate({ identifier: 'return_header' })

export type ReturnHeader = Schema.Schema.Type<typeof ReturnHeaderSchema>

export const HttpCheckSchema = Schema.Struct({
  addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  body: Schema.optionalKey(Schema.String),
  body_log_format: Schema.optionalKey(Schema.String),
  check_comment: Schema.optionalKey(Schema.String),
  default: Schema.optionalKey(Schema.Boolean),
  error_status: Schema.optionalKey(Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
  exclamation_mark: Schema.optionalKey(Schema.Boolean),
  headers: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
  linger: Schema.optionalKey(Schema.Boolean),
  match: Schema.optionalKey(
    Schema.Literals(['status', 'rstatus', 'hdr', 'fhdr', 'string', 'rstring']),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  method: Schema.optionalKey(
    Schema.Literals([
      'HEAD',
      'PUT',
      'POST',
      'GET',
      'TRACE',
      'PATCH',
      'DELETE',
      'CONNECT',
      'OPTIONS',
    ]),
  ),
  min_recv: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
  on_error: Schema.optionalKey(Schema.String),
  on_success: Schema.optionalKey(Schema.String),
  pattern: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  port_string: Schema.optionalKey(Schema.String),
  proto: Schema.optionalKey(Schema.String),
  send_proxy: Schema.optionalKey(Schema.Boolean),
  sni: Schema.optionalKey(Schema.String),
  ssl: Schema.optionalKey(Schema.Boolean),
  'status-code': Schema.optionalKey(Schema.String),
  tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
  type: Schema.Literals([
    'comment',
    'connect',
    'disable-on-404',
    'expect',
    'send',
    'send-state',
    'set-var',
    'set-var-fmt',
    'unset-var',
  ]),
  uri: Schema.optionalKey(Schema.String),
  uri_log_format: Schema.optionalKey(Schema.String),
  var_expr: Schema.optionalKey(Schema.String),
  var_format: Schema.optionalKey(Schema.String),
  var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  version: Schema.optionalKey(Schema.String),
  via_socks4: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'http_check' })

export type HttpCheck = Schema.Schema.Type<typeof HttpCheckSchema>

export const HttpChecksSchema = Schema.Array(HttpCheckSchema).annotate({
  identifier: 'http_checks',
})

export type HttpChecks = Schema.Schema.Type<typeof HttpChecksSchema>

export const HttpErrorRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    return_content: Schema.optionalKey(Schema.String),
    return_content_format: Schema.optionalKey(
      Schema.Literals([
        'default-errorfiles',
        'errorfile',
        'errorfiles',
        'file',
        'lf-file',
        'string',
        'lf-string',
      ]),
    ),
    return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
    status: Schema.Literals([
      200, 400, 401, 403, 404, 405, 407, 408, 410, 413, 425, 429, 500, 501, 502, 503, 504,
    ]),
    type: Schema.Literal('status'),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'metadata',
          'return_content',
          'return_content_format',
          'return_content_type',
          'return_hdrs',
          'status',
          'type',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'HAProxy HTTP error rule configuration (corresponds to http-error directives)',
    jsonSchemaExamples: [{ index: 0, status: 425, type: 'status' }],
  })
  .annotate({ identifier: 'http_error_rule' })

export type HttpErrorRule = Schema.Schema.Type<typeof HttpErrorRuleSchema>

export const HttpErrorRulesSchema = Schema.Array(HttpErrorRuleSchema)
  .annotate({
    description: 'HAProxy HTTP error rules array (corresponds to http-error directives)',
  })
  .annotate({ identifier: 'http_error_rules' })

export type HttpErrorRules = Schema.Schema.Type<typeof HttpErrorRulesSchema>

export const HttpRequestRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    auth_realm: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    bandwidth_limit_limit: Schema.optionalKey(Schema.String),
    bandwidth_limit_name: Schema.optionalKey(Schema.String),
    bandwidth_limit_period: Schema.optionalKey(Schema.String),
    cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    capture_sample: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
    ),
    cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
    cond_test: Schema.optionalKey(Schema.String),
    deny_status: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(200),
          Schema.isLessThanOrEqualTo(599),
        ),
      ),
    ),
    expr: Schema.optionalKey(Schema.String),
    hdr_expr: Schema.optionalKey(Schema.String),
    hdr_format: Schema.optionalKey(Schema.String),
    hdr_match: Schema.optionalKey(Schema.String),
    hdr_method: Schema.optionalKey(Schema.String),
    hdr_name: Schema.optionalKey(Schema.String),
    hdr_prefix: Schema.optionalKey(Schema.String),
    hint_format: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    hint_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    log_level: Schema.optionalKey(
      Schema.Literals([
        'emerg',
        'alert',
        'crit',
        'err',
        'warning',
        'notice',
        'info',
        'debug',
        'silent',
      ]),
    ),
    log_profile: Schema.optionalKey(Schema.String),
    loggers: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    lua_params: Schema.optionalKey(Schema.String),
    map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    mark_value: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    method_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    nice_value: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1024),
        Schema.isLessThanOrEqualTo(1024),
      ),
    ),
    no_early_hints: Schema.optionalKey(Schema.Boolean),
    normalizer: Schema.optionalKey(
      Schema.Literals([
        'fragment-encode',
        'fragment-strip',
        'path-merge-slashes',
        'path-strip-dot',
        'path-strip-dotdot',
        'percent-decode-unreserved',
        'percent-to-uppercase',
        'query-sort-by-name',
      ]),
    ),
    normalizer_full: Schema.optionalKey(Schema.Boolean),
    normalizer_strict: Schema.optionalKey(Schema.Boolean),
    path_fmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    path_match: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
    'query-fmt': Schema.optionalKey(Schema.String),
    redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
    redir_option: Schema.optionalKey(Schema.String),
    redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
    redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    resolvers: Schema.optionalKey(Schema.String),
    return_content: Schema.optionalKey(Schema.String),
    return_content_format: Schema.optionalKey(
      Schema.Literals([
        'default-errorfiles',
        'errorfile',
        'errorfiles',
        'file',
        'lf-file',
        'string',
        'lf-string',
      ]),
    ),
    return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
    return_status_code: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(200),
          Schema.isLessThanOrEqualTo(599),
        ),
      ),
    ),
    rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_expr: Schema.optionalKey(Schema.String),
    sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    service_name: Schema.optionalKey(Schema.String),
    spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
    timeout: Schema.optionalKey(Schema.String),
    timeout_type: Schema.optionalKey(
      Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
    ),
    tos_value: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
    ),
    track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    track_sc_stick_counter: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    type: Schema.Literals([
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
    ]),
    'uri-fmt': Schema.optionalKey(Schema.String),
    'uri-match': Schema.optionalKey(Schema.String),
    var_expr: Schema.optionalKey(Schema.String),
    var_format: Schema.optionalKey(Schema.String),
    var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    wait_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'acl_file',
          'acl_keyfmt',
          'auth_realm',
          'bandwidth_limit_limit',
          'bandwidth_limit_name',
          'bandwidth_limit_period',
          'cache_name',
          'capture_id',
          'capture_len',
          'capture_sample',
          'cond',
          'cond_test',
          'deny_status',
          'expr',
          'hdr_expr',
          'hdr_format',
          'hdr_match',
          'hdr_method',
          'hdr_name',
          'hdr_prefix',
          'hint_format',
          'hint_name',
          'log_level',
          'log_profile',
          'loggers',
          'lua_action',
          'lua_params',
          'map_file',
          'map_keyfmt',
          'map_valuefmt',
          'mark_value',
          'metadata',
          'method_fmt',
          'nice_value',
          'no_early_hints',
          'normalizer',
          'normalizer_full',
          'normalizer_strict',
          'path_fmt',
          'path_match',
          'protocol',
          'query-fmt',
          'redir_code',
          'redir_option',
          'redir_type',
          'redir_value',
          'resolvers',
          'return_content',
          'return_content_format',
          'return_content_type',
          'return_hdrs',
          'return_status_code',
          'rst_ttl',
          'sc_expr',
          'sc_id',
          'sc_idx',
          'sc_int',
          'service_name',
          'spoe_engine',
          'spoe_group',
          'strict_mode',
          'timeout',
          'timeout_type',
          'tos_value',
          'track_sc_key',
          'track_sc_stick_counter',
          'track_sc_table',
          'type',
          'uri-fmt',
          'uri-match',
          'var_expr',
          'var_format',
          'var_name',
          'var_scope',
          'wait_at_least',
          'wait_time',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'HAProxy HTTP request rule configuration (corresponds to http-request directives)',
    jsonSchemaExamples: [
      {
        cond: 'unless',
        cond_test: '{ src 192.168.0.0/16 }',
        hdr_format: '%T',
        hdr_name: 'X-Haproxy-Current-Date',
        index: 0,
        type: 'add-header',
      },
    ],
  })
  .annotate({ identifier: 'http_request_rule' })

export type HttpRequestRule = Schema.Schema.Type<typeof HttpRequestRuleSchema>

export const HttpRequestRulesSchema = Schema.Array(HttpRequestRuleSchema)
  .annotate({
    description: 'HAProxy HTTP request rules array (corresponds to http-request directives)',
  })
  .annotate({ identifier: 'http_request_rules' })

export type HttpRequestRules = Schema.Schema.Type<typeof HttpRequestRulesSchema>

export const HttpResponseRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    acl_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    acl_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    bandwidth_limit_limit: Schema.optionalKey(Schema.String),
    bandwidth_limit_name: Schema.optionalKey(Schema.String),
    bandwidth_limit_period: Schema.optionalKey(Schema.String),
    cache_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    capture_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    capture_sample: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
    cond_test: Schema.optionalKey(Schema.String),
    deny_status: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(200),
          Schema.isLessThanOrEqualTo(599),
        ),
      ),
    ),
    expr: Schema.optionalKey(Schema.String),
    hdr_expr: Schema.optionalKey(Schema.String),
    hdr_format: Schema.optionalKey(Schema.String),
    hdr_match: Schema.optionalKey(Schema.String),
    hdr_method: Schema.optionalKey(Schema.String),
    hdr_name: Schema.optionalKey(Schema.String),
    hdr_prefix: Schema.optionalKey(Schema.String),
    log_level: Schema.optionalKey(
      Schema.Literals([
        'emerg',
        'alert',
        'crit',
        'err',
        'warning',
        'notice',
        'info',
        'debug',
        'silent',
      ]),
    ),
    log_profile: Schema.optionalKey(Schema.String),
    loggers: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    lua_params: Schema.optionalKey(Schema.String),
    map_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    map_keyfmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    map_valuefmt: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    mark_value: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    nice_value: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1024),
        Schema.isLessThanOrEqualTo(1024),
      ),
    ),
    redir_code: Schema.optionalKey(Schema.NullOr(Schema.Literals([301, 302, 303, 307, 308]))),
    redir_option: Schema.optionalKey(Schema.String),
    redir_type: Schema.optionalKey(Schema.Literals(['location', 'prefix', 'scheme'])),
    redir_value: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    return_content: Schema.optionalKey(Schema.String),
    return_content_format: Schema.optionalKey(
      Schema.Literals([
        'default-errorfiles',
        'errorfile',
        'errorfiles',
        'file',
        'lf-file',
        'string',
        'lf-string',
      ]),
    ),
    return_content_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
    return_hdrs: Schema.optionalKey(Schema.Array(ReturnHeaderSchema)),
    return_status_code: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(200),
          Schema.isLessThanOrEqualTo(599),
        ),
      ),
    ),
    rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_expr: Schema.optionalKey(Schema.String),
    sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    status: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(100),
        Schema.isLessThanOrEqualTo(999),
      ),
    ),
    status_reason: Schema.optionalKey(Schema.String),
    strict_mode: Schema.optionalKey(Schema.Literals(['on', 'off'])),
    timeout: Schema.optionalKey(Schema.String),
    timeout_type: Schema.optionalKey(
      Schema.Literals(['client', 'connect', 'queue', 'server', 'tarpit', 'tunnel']),
    ),
    tos_value: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
    ),
    track_sc_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    track_sc_stick_counter: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    track_sc_table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    type: Schema.Literals([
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
    ]),
    var_expr: Schema.optionalKey(Schema.String),
    var_format: Schema.optionalKey(Schema.String),
    var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    wait_at_least: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    wait_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'acl_file',
          'acl_keyfmt',
          'bandwidth_limit_limit',
          'bandwidth_limit_name',
          'bandwidth_limit_period',
          'cache_name',
          'capture_id',
          'capture_sample',
          'cond',
          'cond_test',
          'deny_status',
          'expr',
          'hdr_expr',
          'hdr_format',
          'hdr_match',
          'hdr_method',
          'hdr_name',
          'hdr_prefix',
          'log_level',
          'log_profile',
          'loggers',
          'lua_action',
          'lua_params',
          'map_file',
          'map_keyfmt',
          'map_valuefmt',
          'mark_value',
          'metadata',
          'nice_value',
          'redir_code',
          'redir_option',
          'redir_type',
          'redir_value',
          'return_content',
          'return_content_format',
          'return_content_type',
          'return_hdrs',
          'return_status_code',
          'rst_ttl',
          'sc_expr',
          'sc_id',
          'sc_idx',
          'sc_int',
          'spoe_engine',
          'spoe_group',
          'status',
          'status_reason',
          'strict_mode',
          'timeout',
          'timeout_type',
          'tos_value',
          'track_sc_key',
          'track_sc_stick_counter',
          'track_sc_table',
          'type',
          'var_expr',
          'var_format',
          'var_name',
          'var_scope',
          'wait_at_least',
          'wait_time',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'HAProxy HTTP response rule configuration (corresponds to http-response directives)',
    jsonSchemaExamples: [
      {
        cond: 'unless',
        cond_test: '{ src 192.168.0.0/16 }',
        hdr_format: '%T',
        hdr_name: 'X-Haproxy-Current-Date',
        index: 0,
        type: 'add-header',
      },
    ],
  })
  .annotate({ identifier: 'http_response_rule' })

export type HttpResponseRule = Schema.Schema.Type<typeof HttpResponseRuleSchema>

export const HttpResponseRulesSchema = Schema.Array(HttpResponseRuleSchema)
  .annotate({
    description: 'HAProxy HTTP response rules array (corresponds to http-response directives)',
  })
  .annotate({ identifier: 'http_response_rules' })

export type HttpResponseRules = Schema.Schema.Type<typeof HttpResponseRulesSchema>

export const LogTargetSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    facility: Schema.optionalKey(
      Schema.Literals([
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
      ]),
    ),
    format: Schema.optionalKey(
      Schema.Literals(['local', 'rfc3164', 'rfc5424', 'priority', 'short', 'timed', 'iso', 'raw']),
    ),
    global: Schema.optionalKey(Schema.Boolean),
    length: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    level: Schema.optionalKey(
      Schema.Literals(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
    ),
    loggers: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
        description:
          'Names of the loggers sections to inherit the log targets from.\nIt stands alone, as global and nolog do.\n',
      }),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    minlevel: Schema.optionalKey(
      Schema.Literals(['emerg', 'alert', 'crit', 'err', 'warning', 'notice', 'info', 'debug']),
    ),
    nolog: Schema.optionalKey(Schema.Boolean),
    profile: Schema.optionalKey(Schema.String),
    sample_range: Schema.optionalKey(Schema.String),
    sample_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'facility',
          'format',
          'global',
          'length',
          'level',
          'loggers',
          'metadata',
          'minlevel',
          'nolog',
          'profile',
          'sample_range',
          'sample_size',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'Per-instance logging of events and traffic.' })
  .annotate({ identifier: 'log_target' })

export type LogTarget = Schema.Schema.Type<typeof LogTargetSchema>

export const LogTargetsSchema = Schema.Array(LogTargetSchema)
  .annotate({ description: 'HAProxy log target array (corresponds to log directives)' })
  .annotate({ identifier: 'log_targets' })

export type LogTargets = Schema.Schema.Type<typeof LogTargetsSchema>

export const ServerSwitchingRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
    cond_test: Schema.optionalKey(Schema.String),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    target_server: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cond', 'cond_test', 'metadata', 'target_server'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'HAProxy server switching rule configuration (corresponds to use-server directive)',
    jsonSchemaExamples: [
      { cond: 'if', cond_test: '{ req.ssl_sni -i www.example.com }', target_server: 'www' },
    ],
  })
  .annotate({ identifier: 'server_switching_rule' })

export type ServerSwitchingRule = Schema.Schema.Type<typeof ServerSwitchingRuleSchema>

export const ServerSwitchingRulesSchema = Schema.Array(ServerSwitchingRuleSchema)
  .annotate({
    description:
      'HAProxy backend server switching rules array (corresponds to use-server directives)',
  })
  .annotate({ identifier: 'server_switching_rules' })

export type ServerSwitchingRules = Schema.Schema.Type<typeof ServerSwitchingRulesSchema>

export const ServerTemplateSchema = (() => {
  const M0 = ServerParamsSchema
  const M1 = Schema.Struct({
    fqdn: Schema.String,
    id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    num_or_range: Schema.String,
    port: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(65535),
        ),
      ),
    ),
    prefix: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Set a template to initialize servers with shared parameters.',
    jsonSchemaExamples: [{ fqdn: 'google.com', num_or_range: '1-3', port: 80, prefix: 'srv' }],
  })
  .annotate({ identifier: 'server_template' })

export type ServerTemplate = Schema.Schema.Type<typeof ServerTemplateSchema>

export const ServerSchema = (() => {
  const M0 = ServerParamsSchema
  const M1 = Schema.Struct({
    address: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
    id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
    port: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(65535),
        ),
      ),
    ),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'HAProxy backend server configuration',
    jsonSchemaExamples: [{ address: '10.1.1.1', name: 'www', port: 8080 }],
  })
  .annotate({ identifier: 'server' })

export type Server = Schema.Schema.Type<typeof ServerSchema>

export const StickRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
    cond_test: Schema.optionalKey(Schema.String),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    pattern: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
    table: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    type: Schema.Literals(['match', 'on', 'store-request', 'store-response']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cond', 'cond_test', 'metadata', 'pattern', 'table', 'type'].includes(key),
      ),
    ),
  )
  .annotate({
    description:
      'Define a pattern used to create an entry in a stickiness table or matching condition or associate a user to a server.',
    jsonSchemaExamples: [{ pattern: 'src', type: 'match' }],
  })
  .annotate({ identifier: 'stick_rule' })

export type StickRule = Schema.Schema.Type<typeof StickRuleSchema>

export const StickRulesSchema = Schema.Array(StickRuleSchema)
  .annotate({
    description:
      'HAProxy backend stick rules array (corresponds to stick store-request, stick match, stick on, stick store-response)',
  })
  .annotate({ identifier: 'stick_rules' })

export type StickRules = Schema.Schema.Type<typeof StickRulesSchema>

export const TcpCheckSchema = Schema.Struct({
  action: Schema.Literals([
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
  ]),
  addr: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  check_comment: Schema.optionalKey(Schema.String),
  data: Schema.optionalKey(Schema.String),
  default: Schema.optionalKey(Schema.Boolean),
  error_status: Schema.optionalKey(Schema.Literals(['L7OKC', 'L7RSP', 'L7STS', 'L6RSP', 'L4CON'])),
  exclamation_mark: Schema.optionalKey(Schema.Boolean),
  fmt: Schema.optionalKey(Schema.String),
  hex_fmt: Schema.optionalKey(Schema.String),
  hex_string: Schema.optionalKey(Schema.String),
  linger: Schema.optionalKey(Schema.Boolean),
  match: Schema.optionalKey(
    Schema.Literals(['string', 'rstring', 'string-lf', 'binary', 'rbinary', 'binary-lf']),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  min_recv: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ok_status: Schema.optionalKey(Schema.Literals(['L7OK', 'L7OKC', 'L6OK', 'L4OK'])),
  on_error: Schema.optionalKey(Schema.String),
  on_success: Schema.optionalKey(Schema.String),
  pattern: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  port_string: Schema.optionalKey(Schema.String),
  proto: Schema.optionalKey(Schema.String),
  send_proxy: Schema.optionalKey(Schema.Boolean),
  sni: Schema.optionalKey(Schema.String),
  ssl: Schema.optionalKey(Schema.Boolean),
  'status-code': Schema.optionalKey(Schema.String),
  tout_status: Schema.optionalKey(Schema.Literals(['L7TOUT', 'L6TOUT', 'L4TOUT'])),
  var_expr: Schema.optionalKey(Schema.String),
  var_fmt: Schema.optionalKey(Schema.String),
  var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  via_socks4: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'tcp_check' })

export type TcpCheck = Schema.Schema.Type<typeof TcpCheckSchema>

export const TcpChecksSchema = Schema.Array(TcpCheckSchema).annotate({ identifier: 'tcp_checks' })

export type TcpChecks = Schema.Schema.Type<typeof TcpChecksSchema>

export const TcpRequestRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.optionalKey(
      Schema.Literals([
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
      ]),
    ),
    bandwidth_limit_limit: Schema.optionalKey(Schema.String),
    bandwidth_limit_name: Schema.optionalKey(Schema.String),
    bandwidth_limit_period: Schema.optionalKey(Schema.String),
    capture_len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    capture_sample: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(?:[A-Za-z]+\("([A-Za-z\s]+)"\)|[A-Za-z]+)/)),
    ),
    cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
    cond_test: Schema.optionalKey(Schema.String),
    expr: Schema.optionalKey(Schema.String),
    gpt_value: Schema.optionalKey(Schema.String),
    log_level: Schema.optionalKey(
      Schema.Literals([
        'emerg',
        'alert',
        'crit',
        'err',
        'warning',
        'notice',
        'info',
        'debug',
        'silent',
      ]),
    ),
    log_profile: Schema.optionalKey(Schema.String),
    loggers: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    lua_params: Schema.optionalKey(Schema.String),
    mark_value: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    nice_value: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1024),
        Schema.isLessThanOrEqualTo(1024),
      ),
    ),
    resolve_protocol: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
    resolve_resolvers: Schema.optionalKey(Schema.String),
    resolve_var: Schema.optionalKey(Schema.String),
    rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_idx: Schema.optionalKey(Schema.String),
    sc_inc_id: Schema.optionalKey(Schema.String),
    sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    server_name: Schema.optionalKey(Schema.String),
    service_name: Schema.optionalKey(Schema.String),
    spoe_engine_name: Schema.optionalKey(Schema.String),
    spoe_group_name: Schema.optionalKey(Schema.String),
    switch_mode_proto: Schema.optionalKey(Schema.String),
    timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    tos_value: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
    ),
    track_key: Schema.optionalKey(Schema.String),
    track_stick_counter: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    track_table: Schema.optionalKey(Schema.String),
    type: Schema.Literals(['connection', 'content', 'inspect-delay', 'session']),
    var_format: Schema.optionalKey(Schema.String),
    var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'action',
          'bandwidth_limit_limit',
          'bandwidth_limit_name',
          'bandwidth_limit_period',
          'capture_len',
          'capture_sample',
          'cond',
          'cond_test',
          'expr',
          'gpt_value',
          'log_level',
          'log_profile',
          'loggers',
          'lua_action',
          'lua_params',
          'mark_value',
          'metadata',
          'nice_value',
          'resolve_protocol',
          'resolve_resolvers',
          'resolve_var',
          'rst_ttl',
          'sc_idx',
          'sc_inc_id',
          'sc_int',
          'server_name',
          'service_name',
          'spoe_engine_name',
          'spoe_group_name',
          'switch_mode_proto',
          'timeout',
          'tos_value',
          'track_key',
          'track_stick_counter',
          'track_table',
          'type',
          'var_format',
          'var_name',
          'var_scope',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'HAProxy TCP Request Rule configuration (corresponds to tcp-request)',
    jsonSchemaExamples: [
      { cond: 'if', cond_test: '{ src 192.168.0.0/16 }', index: 0, type: 'connection' },
    ],
  })
  .annotate({ identifier: 'tcp_request_rule' })

export type TcpRequestRule = Schema.Schema.Type<typeof TcpRequestRuleSchema>

export const TcpRequestRulesSchema = Schema.Array(TcpRequestRuleSchema)
  .annotate({
    description: 'HAProxy TCP request rules array (corresponds to tcp-request directive)',
  })
  .annotate({ identifier: 'tcp_request_rules' })

export type TcpRequestRules = Schema.Schema.Type<typeof TcpRequestRulesSchema>

export const TcpResponseRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    action: Schema.optionalKey(
      Schema.Literals([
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
      ]),
    ),
    bandwidth_limit_limit: Schema.optionalKey(Schema.String),
    bandwidth_limit_name: Schema.optionalKey(Schema.String),
    bandwidth_limit_period: Schema.optionalKey(Schema.String),
    cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
    cond_test: Schema.optionalKey(Schema.String),
    expr: Schema.optionalKey(Schema.String),
    log_level: Schema.optionalKey(
      Schema.Literals([
        'emerg',
        'alert',
        'crit',
        'err',
        'warning',
        'notice',
        'info',
        'debug',
        'silent',
      ]),
    ),
    log_profile: Schema.optionalKey(Schema.String),
    loggers: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    lua_action: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    lua_params: Schema.optionalKey(Schema.String),
    mark_value: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    nice_value: Schema.optionalKey(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-1024),
        Schema.isLessThanOrEqualTo(1024),
      ),
    ),
    rst_ttl: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_expr: Schema.optionalKey(Schema.String),
    sc_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    sc_int: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    spoe_engine: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    spoe_group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    tos_value: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(0x[0-9A-Fa-f]+|[0-9]+)$/)),
    ),
    type: Schema.Literals(['content', 'inspect-delay']),
    var_format: Schema.optionalKey(Schema.String),
    var_name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    var_scope: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'action',
          'bandwidth_limit_limit',
          'bandwidth_limit_name',
          'bandwidth_limit_period',
          'cond',
          'cond_test',
          'expr',
          'log_level',
          'log_profile',
          'loggers',
          'lua_action',
          'lua_params',
          'mark_value',
          'metadata',
          'nice_value',
          'rst_ttl',
          'sc_expr',
          'sc_id',
          'sc_idx',
          'sc_int',
          'spoe_engine',
          'spoe_group',
          'timeout',
          'tos_value',
          'type',
          'var_format',
          'var_name',
          'var_scope',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'HAProxy TCP Response Rule configuration (corresponds to tcp-response)',
    jsonSchemaExamples: [
      { cond: 'if', cond_test: '{ src 192.168.0.0/16 }', index: 0, type: 'content' },
    ],
  })
  .annotate({ identifier: 'tcp_response_rule' })

export type TcpResponseRule = Schema.Schema.Type<typeof TcpResponseRuleSchema>

export const TcpResponseRulesSchema = Schema.Array(TcpResponseRuleSchema)
  .annotate({
    description: 'HAProxy TCP response rules array (corresponds to tcp-response directive)',
  })
  .annotate({ identifier: 'tcp_response_rules' })

export type TcpResponseRules = Schema.Schema.Type<typeof TcpResponseRulesSchema>

export const BackendSchema = (() => {
  const M0 = BackendBaseSchema
  const M1 = Schema.Struct({
    acl_list: Schema.optionalKey(AclsSchema),
    filter_config_list: Schema.optionalKey(FilterConfigsSchema),
    filter_list: Schema.optionalKey(FiltersSchema),
    filter_rule_list: Schema.optionalKey(FilterRulesSchema),
    filter_sequence_list: Schema.optionalKey(FilterSequencesSchema),
    http_after_response_rule_list: Schema.optionalKey(HttpAfterResponseRulesSchema),
    http_check_list: Schema.optionalKey(HttpChecksSchema),
    http_error_rule_list: Schema.optionalKey(HttpErrorRulesSchema),
    http_request_rule_list: Schema.optionalKey(HttpRequestRulesSchema),
    http_response_rule_list: Schema.optionalKey(HttpResponseRulesSchema),
    log_target_list: Schema.optionalKey(LogTargetsSchema),
    server_switching_rule_list: Schema.optionalKey(ServerSwitchingRulesSchema),
    server_templates: Schema.optionalKey(Schema.Record(Schema.String, ServerTemplateSchema)),
    servers: Schema.optionalKey(Schema.Record(Schema.String, ServerSchema)),
    stick_rule_list: Schema.optionalKey(StickRulesSchema),
    tcp_check_rule_list: Schema.optionalKey(TcpChecksSchema),
    tcp_request_rule_list: Schema.optionalKey(TcpRequestRulesSchema),
    tcp_response_rule_list: Schema.optionalKey(TcpResponseRulesSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Backend with all its children resources' })
  .annotate({ identifier: 'backend' })

export type Backend = Schema.Schema.Type<typeof BackendSchema>

export const BackendSwitchingRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
    cond_test: Schema.optionalKey(Schema.String),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['cond', 'cond_test', 'metadata', 'name'].includes(key)),
    ),
  )
  .annotate({
    description:
      'HAProxy backend switching rule configuration (corresponds to use_backend directive)',
    jsonSchemaExamples: [
      {
        cond: 'if',
        cond_test: '{ req.ssl_sni -i www.example.com }',
        index: 0,
        name: 'test_backend',
      },
    ],
  })
  .annotate({ identifier: 'backend_switching_rule' })

export type BackendSwitchingRule = Schema.Schema.Type<typeof BackendSwitchingRuleSchema>

export const BackendSwitchingRulesSchema = Schema.Array(BackendSwitchingRuleSchema)
  .annotate({
    description: 'HAProxy backend switching rules array (corresponds to use_backend directives)',
  })
  .annotate({ identifier: 'backend_switching_rules' })

export type BackendSwitchingRules = Schema.Schema.Type<typeof BackendSwitchingRulesSchema>

export const BackendsSchema = Schema.Array(BackendSchema)
  .annotate({ description: 'HAProxy backends array' })
  .annotate({ identifier: 'backends' })

export type Backends = Schema.Schema.Type<typeof BackendsSchema>

export const BindParamsSchema = Schema.StructWithRest(
  Schema.Struct({
    accept_netscaler_cip: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    accept_proxy: Schema.optionalKey(Schema.Boolean),
    allow_0rtt: Schema.optionalKey(Schema.Boolean),
    alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    backlog: Schema.optionalKey(Schema.String),
    ca_ignore_err: Schema.optionalKey(Schema.String),
    ca_sign_file: Schema.optionalKey(Schema.String),
    ca_sign_pass: Schema.optionalKey(Schema.String),
    ca_verify_file: Schema.optionalKey(Schema.String),
    cc: Schema.optionalKey(Schema.String),
    ciphers: Schema.optionalKey(Schema.String),
    ciphersuites: Schema.optionalKey(Schema.String),
    client_sigalgs: Schema.optionalKey(Schema.String),
    crl_file: Schema.optionalKey(Schema.String),
    crt_ignore_err: Schema.optionalKey(Schema.String),
    crt_list: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "All of the certificate list files delimited by ':' as mentioned as a crt-list on the bind line.",
      }),
    ),
    curves: Schema.optionalKey(Schema.String),
    default_crt_list: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    ),
    defer_accept: Schema.optionalKey(Schema.Boolean),
    ecdhe: Schema.optionalKey(Schema.String),
    expose_fd_listeners: Schema.optionalKey(Schema.Boolean),
    force_sslv3: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of sslv3, and will be removed in a future release',
      }),
    ),
    force_strict_sni: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    force_tlsv10: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      }),
    ),
    force_tlsv11: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      }),
    ),
    force_tlsv12: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      }),
    ),
    force_tlsv13: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      }),
    ),
    generate_certificates: Schema.optionalKey(Schema.Boolean),
    gid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    group: Schema.optionalKey(Schema.String),
    guid_prefix: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))),
    http_hardening: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
        description:
          'Name of the http-hardening profile applied to connections accepted on this bind,\nor "auto" to use no explicit profile.\n',
      }),
    ),
    id: Schema.optionalKey(Schema.String),
    idle_ping: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    interface: Schema.optionalKey(Schema.String),
    ktls: Schema.optionalKey(Schema.Literals(['on', 'off'])),
    label: Schema.optionalKey(Schema.String),
    level: Schema.optionalKey(
      Schema.Literals(['user', 'operator', 'admin']).annotate({ jsonSchemaExamples: ['user'] }),
    ),
    maxconn: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1234] }),
    ),
    mode: Schema.optionalKey(Schema.String),
    mss: Schema.optionalKey(Schema.String),
    namespace: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app'] })),
    nbconn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    nice: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
    ),
    no_alpn: Schema.optionalKey(Schema.Boolean),
    no_ca_names: Schema.optionalKey(Schema.Boolean),
    no_sslv3: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of sslv3, and will be removed in a future release',
      }),
    ),
    no_strict_sni: Schema.optionalKey(Schema.Boolean),
    no_tls_tickets: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of tls_tickets, and will be removed in a future release',
      }),
    ),
    no_tlsv10: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of tlsv10, and will be removed in a future release',
      }),
    ),
    no_tlsv11: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of tlsv11, and will be removed in a future release',
      }),
    ),
    no_tlsv12: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of tlsv12, and will be removed in a future release',
      }),
    ),
    no_tlsv13: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'This field is deprecated in favor of tlsv13, and will be removed in a future release',
      }),
    ),
    npn: Schema.optionalKey(Schema.String),
    prefer_client_ciphers: Schema.optionalKey(Schema.Boolean),
    proto: Schema.optionalKey(Schema.String),
    'quic-cc-algo': Schema.optionalKey(Schema.Literals(['cubic', 'newreno', 'bbr', 'nocc'])),
    'quic-force-retry': Schema.optionalKey(Schema.Boolean),
    'quic-socket': Schema.optionalKey(Schema.Literals(['connection', 'listener'])),
    quic_cc_algo_burst_size: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(1024),
        ),
      ),
    ),
    quic_cc_algo_max_window: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(10),
          Schema.isLessThanOrEqualTo(4194304),
        ),
      ),
    ),
    severity_output: Schema.optionalKey(
      Schema.Literals(['none', 'number', 'string']).annotate({ jsonSchemaExamples: ['none'] }),
    ),
    shards: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^(by-thread|by-group|[0-9]+)$/)),
    ),
    sigalgs: Schema.optionalKey(Schema.String),
    ssl: Schema.optionalKey(Schema.Boolean),
    ssl_cafile: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    ssl_certificate: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
        description:
          "All of the certificates delimited by ':' as mentioned as a crt on the bind line.",
      }),
    ),
    ssl_max_ver: Schema.optionalKey(
      Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
    ),
    ssl_min_ver: Schema.optionalKey(
      Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
    ),
    sslv3: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    strict_sni: Schema.optionalKey(Schema.Boolean),
    tcp_md5sig: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    tcp_ss: Schema.optionalKey(
      Schema.Literals([1, 2, 3]).annotate({
        description:
          'Sets the TCP Save SYN option for all incoming connections instantiated from this listening socket',
      }),
    ),
    tcp_user_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    tfo: Schema.optionalKey(Schema.Boolean),
    thread: Schema.optionalKey(Schema.String),
    tls_ticket_keys: Schema.optionalKey(Schema.String),
    tls_tickets: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tlsv10: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tlsv11: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tlsv12: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tlsv13: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    transparent: Schema.optionalKey(Schema.Boolean),
    uid: Schema.optionalKey(Schema.String),
    user: Schema.optionalKey(Schema.String),
    v4v6: Schema.optionalKey(Schema.Boolean),
    v6only: Schema.optionalKey(Schema.Boolean),
    verify: Schema.optionalKey(
      Schema.Literals(['none', 'optional', 'required']).annotate({ jsonSchemaExamples: ['none'] }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'accept_netscaler_cip',
          'accept_proxy',
          'allow_0rtt',
          'alpn',
          'backlog',
          'ca_ignore_err',
          'ca_sign_file',
          'ca_sign_pass',
          'ca_verify_file',
          'cc',
          'ciphers',
          'ciphersuites',
          'client_sigalgs',
          'crl_file',
          'crt_ignore_err',
          'crt_list',
          'curves',
          'default_crt_list',
          'defer_accept',
          'ecdhe',
          'expose_fd_listeners',
          'force_sslv3',
          'force_strict_sni',
          'force_tlsv10',
          'force_tlsv11',
          'force_tlsv12',
          'force_tlsv13',
          'generate_certificates',
          'gid',
          'group',
          'guid_prefix',
          'http_hardening',
          'id',
          'idle_ping',
          'interface',
          'ktls',
          'label',
          'level',
          'maxconn',
          'mode',
          'mss',
          'namespace',
          'nbconn',
          'nice',
          'no_alpn',
          'no_ca_names',
          'no_sslv3',
          'no_strict_sni',
          'no_tls_tickets',
          'no_tlsv10',
          'no_tlsv11',
          'no_tlsv12',
          'no_tlsv13',
          'npn',
          'prefer_client_ciphers',
          'proto',
          'quic-cc-algo',
          'quic-force-retry',
          'quic-socket',
          'quic_cc_algo_burst_size',
          'quic_cc_algo_max_window',
          'severity_output',
          'shards',
          'sigalgs',
          'ssl',
          'ssl_cafile',
          'ssl_certificate',
          'ssl_max_ver',
          'ssl_min_ver',
          'sslv3',
          'strict_sni',
          'tcp_md5sig',
          'tcp_ss',
          'tcp_user_timeout',
          'tfo',
          'thread',
          'tls_ticket_keys',
          'tls_tickets',
          'tlsv10',
          'tlsv11',
          'tlsv12',
          'tlsv13',
          'transparent',
          'uid',
          'user',
          'v4v6',
          'v6only',
          'verify',
        ].includes(key),
      ),
    ),
  )
  .annotate({ identifier: 'bind_params' })

export type BindParams = Schema.Schema.Type<typeof BindParamsSchema>

export const BindSchema = (() => {
  const M0 = BindParamsSchema
  const M1 = Schema.StructWithRest(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
          jsonSchemaExamples: ['127.0.0.1'],
        }),
      ),
      metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
      name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
      port: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
        ).annotate({ jsonSchemaExamples: [80] }),
      ),
      'port-range-end': Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
        ).annotate({ jsonSchemaExamples: [81] }),
      ),
    }),
    [Schema.Record(Schema.String, Schema.Unknown)],
  ).check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['address', 'metadata', 'name', 'port', 'port-range-end'].includes(key),
      ),
    ),
  )
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'HAProxy frontend bind configuration' })
  .annotate({ identifier: 'bind' })

export type Bind = Schema.Schema.Type<typeof BindSchema>

export const BindsSchema = Schema.Array(BindSchema)
  .annotate({ description: 'HAProxy frontend binds array (corresponds to bind directives)' })
  .annotate({ identifier: 'binds' })

export type Binds = Schema.Schema.Type<typeof BindsSchema>

export const CacheSchema = Schema.Struct({
  early_hints: Schema.optionalKey(
    Schema.NullOr(
      Schema.Struct({
        mode: Schema.Literals(['on', 'off', 'only']),
        ratio: Schema.optionalKey(
          Schema.NullOr(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(99),
            ),
          ),
        ),
      }),
    ),
  ),
  max_age: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_object_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  max_secondary_entries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
  process_vary: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
  total_max_size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(4095),
    ),
  ),
})
  .annotate({ description: 'HAPRoxy Cache section' })
  .annotate({ identifier: 'cache' })

export type Cache = Schema.Schema.Type<typeof CacheSchema>

export const CachesSchema = Schema.Array(CacheSchema)
  .annotate({ description: 'HAProxy caches array' })
  .annotate({ identifier: 'caches' })

export type Caches = Schema.Schema.Type<typeof CachesSchema>

export const CaptureSchema = Schema.Struct({
  length: Schema.Number.check(Schema.isInt()),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  type: Schema.Literals(['request', 'response']),
}).annotate({ identifier: 'capture' })

export type Capture = Schema.Schema.Type<typeof CaptureSchema>

export const CapturesSchema = Schema.Array(CaptureSchema).annotate({ identifier: 'captures' })

export type Captures = Schema.Schema.Type<typeof CapturesSchema>

export const ConsulSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
    defaults: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Name of the defaults section to be used in backends created by this service',
      }),
    ),
    description: Schema.optionalKey(Schema.String),
    enabled: Schema.Boolean,
    health_check_policy: Schema.Literals(['none', 'any', 'all', 'min'])
      .pipe(Schema.withDecodingDefault(Effect.succeed('none')))
      .annotate({
        description:
          "Defines the health check conditions required for each node to be considered valid for the service.\n  none: all nodes are considered valid\n  any: a node is considered valid if any one health check is 'passing'\n  all: a node is considered valid if all health checks are 'passing'\n  min: a node is considered valid if the number of 'passing' checks is greater or equal to the 'health_check_policy_min' value.\n    If the node has less health checks configured then 'health_check_policy_min' it is considered invalid.",
      }),
    health_check_policy_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    id: Schema.optionalKey(
      Schema.NullOr(Schema.String.check(Schema.isPattern(/^[^\s]+$/))).annotate({
        description: 'Auto generated ID.',
      }),
    ),
    mode: Schema.Literals(['http', 'https']).pipe(
      Schema.withDecodingDefault(Effect.succeed('http')),
    ),
    name: Schema.optionalKey(Schema.String),
    namespace: Schema.optionalKey(Schema.String),
    port: Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
    retry_timeout: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)).annotate({
      description: 'Duration in seconds in-between data pulling requests to the consul server',
    }),
    server_slots_base: Schema.Number.check(Schema.isInt()).pipe(
      Schema.withDecodingDefault(Effect.succeed(10)),
    ),
    server_slots_growth_increment: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    server_slots_growth_type: Schema.Literals(['linear', 'exponential']).pipe(
      Schema.withDecodingDefault(Effect.succeed('exponential')),
    ),
    service_allowlist: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    ),
    service_denylist: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    ),
    service_name_regexp: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Regular expression used to filter services by name.',
      }),
    ),
    token: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'address',
          'defaults',
          'description',
          'enabled',
          'health_check_policy',
          'health_check_policy_min',
          'id',
          'mode',
          'name',
          'namespace',
          'port',
          'retry_timeout',
          'server_slots_base',
          'server_slots_growth_increment',
          'server_slots_growth_type',
          'service_allowlist',
          'service_denylist',
          'service_name_regexp',
          'token',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'Consul server configuration',
    jsonSchemaExamples: [
      { address: '127.0.0.1', enabled: true, id: '0', port: 90, retry_timeout: 10 },
    ],
  })
  .annotate({ identifier: 'consul' })

export type Consul = Schema.Schema.Type<typeof ConsulSchema>

export const ConsulsSchema = Schema.Array(ConsulSchema)
  .annotate({ description: 'Consuls array' })
  .annotate({ identifier: 'consuls' })

export type Consuls = Schema.Schema.Type<typeof ConsulsSchema>

export const CrtLoadSchema = Schema.Struct({
  acme: Schema.optionalKey(Schema.String.annotate({ description: 'ACME section name to use' })),
  alias: Schema.optionalKey(Schema.String.annotate({ description: 'Certificate alias' })),
  bits: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of bits used with generate-dummy and the RSA key type (default 2048)',
    }),
  ),
  certificate: Schema.String.annotate({ description: 'Certificate filename' }),
  curves: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Curves used with generate-dummy and the ECDSA key type (default P-384)',
    }),
  ),
  domains: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of domains used to generate the certificate with ACME',
    }),
  ),
  generate_dummy: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'Generate a private key and self-signed certificate at configuration parsing time (default disabled)',
    }),
  ),
  ips: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: 'List of IP addresses included as IP SANs in the ACME certificate',
    }),
  ),
  issuer: Schema.optionalKey(Schema.String.annotate({ description: 'OCSP issuer filename' })),
  jwt: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'Allow this certificate to be used for JWT validation or decryption (default disabled)',
    }),
  ),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Private key filename' })),
  keytype: Schema.optionalKey(
    Schema.Literals(['RSA', 'ECDSA']).annotate({
      description: 'Private key type used with generate-dummy (default RSA)',
    }),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  ocsp: Schema.optionalKey(Schema.String.annotate({ description: 'OCSP response filename' })),
  ocsp_update: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Automatic OCSP response update',
    }),
  ),
  sctl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Signed Certificate Timestamp List filename' }),
  ),
})
  .annotate({ description: 'Loads a certificate from a store with options' })
  .annotate({ identifier: 'crt_load' })

export type CrtLoad = Schema.Schema.Type<typeof CrtLoadSchema>

export const CrtLoadsSchema = Schema.Array(CrtLoadSchema)
  .annotate({ description: 'List of certificates to load from a Certificate Store' })
  .annotate({ identifier: 'crt_loads' })

export type CrtLoads = Schema.Schema.Type<typeof CrtLoadsSchema>

export const CrtStoreBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    crt_base: Schema.optionalKey(
      Schema.String.annotate({ description: 'Default directory to fetch SSL certificates from' }),
    ),
    key_base: Schema.optionalKey(
      Schema.String.annotate({ description: 'Default directory to fetch SSL private keys from' }),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_]+$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['crt_base', 'key_base', 'metadata', 'name'].includes(key)),
    ),
  )
  .annotate({
    description: 'Storage mechanism to load and store certificates used in the configuration',
  })
  .annotate({ identifier: 'crt_store_base' })

export type CrtStoreBase = Schema.Schema.Type<typeof CrtStoreBaseSchema>

export const CrtStoreSchema = (() => {
  const M0 = CrtStoreBaseSchema
  const M1 = Schema.Struct({
    crt_loads: Schema.optionalKey(Schema.Record(Schema.String, CrtLoadSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({
    description: 'Storage mechanism to load and store certificates used in the configuration',
  })
  .annotate({ identifier: 'crt_store' })

export type CrtStore = Schema.Schema.Type<typeof CrtStoreSchema>

export const CrtStoresSchema = Schema.Array(CrtStoreSchema)
  .annotate({ description: 'List of Certificate Stores' })
  .annotate({ identifier: 'crt_stores' })

export type CrtStores = Schema.Schema.Type<typeof CrtStoresSchema>

export const DebugOptionsSchema = Schema.Struct({
  anonkey: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(4294967295),
      ),
    ),
  ),
  counters: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  quick_exit: Schema.optionalKey(Schema.Boolean),
  quiet: Schema.optionalKey(Schema.Boolean),
  stress_level: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(9),
      ),
    ),
  ),
  zero_warning: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'debug_options' })

export type DebugOptions = Schema.Schema.Type<typeof DebugOptionsSchema>

export const DefaultBindSchema = (() => {
  const M0 = BindParamsSchema
  const M1 = Schema.Struct({
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'HAProxy default bind configuration' })
  .annotate({ identifier: 'default_bind' })

export type DefaultBind = Schema.Schema.Type<typeof DefaultBindSchema>

export const MonitorUriSchema = Schema.String.annotate({ identifier: 'monitor_uri' })

export type MonitorUri = Schema.Schema.Type<typeof MonitorUriSchema>

export const DefaultsBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    abortonclose: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    accept_invalid_http_request: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    accept_invalid_http_response: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    accept_unsafe_violations_in_http_request: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']),
    ),
    accept_unsafe_violations_in_http_response: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']),
    ),
    adv_check: Schema.optionalKey(
      Schema.Literals([
        'httpchk',
        'ldap-check',
        'mysql-check',
        'pgsql-check',
        'redis-check',
        'smtpchk',
        'ssl-hello-chk',
        'tcp-check',
      ]),
    ),
    allbackups: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    backlog: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    balance: Schema.optionalKey(BalanceSchema),
    check_timeout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    checkcache: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    clflog: Schema.optionalKey(Schema.Boolean),
    client_fin_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    client_hs_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    client_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    clitcpka: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    clitcpka_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    clitcpka_idle: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    clitcpka_intvl: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    compression: Schema.optionalKey(CompressionSchema),
    connect_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    contstats: Schema.optionalKey(Schema.Literal('enabled')),
    cookie: Schema.optionalKey(CookieSchema),
    default_backend: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
    ),
    default_server: Schema.optionalKey(DefaultServerSchema),
    disable_h2_upgrade: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    disabled: Schema.optionalKey(Schema.Boolean),
    dontlog_normal: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    dontlognull: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    dynamic_cookie_key: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    email_alert: Schema.optionalKey(EmailAlertSchema),
    enabled: Schema.optionalKey(Schema.Boolean),
    error_files: Schema.optionalKey(Schema.Array(ErrorfileSchema)),
    error_log_format: Schema.optionalKey(Schema.String),
    errorfiles_from_http_errors: Schema.optionalKey(Schema.Array(ErrorfilesSchema)),
    errorloc302: Schema.optionalKey(ErrorlocSchema),
    errorloc303: Schema.optionalKey(ErrorlocSchema),
    external_check: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    external_check_command: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    external_check_path: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    forwarded: Schema.optionalKey(ForwardedSchema),
    forwardfor: Schema.optionalKey(ForwardforSchema),
    from: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))),
    fullconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    h1_case_adjust_bogus_client: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    h1_case_adjust_bogus_server: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    hash_balance_factor: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    hash_preserve_affinity: Schema.optionalKey(Schema.Literals(['always', 'maxconn', 'maxqueue'])),
    hash_type: Schema.optionalKey(HashTypeSchema),
    'http-buffer-request': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    'http-drop-request-trailers': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    'http-drop-response-trailers': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    http_connection_mode: Schema.optionalKey(
      Schema.Literals(['httpclose', 'http-server-close', 'http-keep-alive']),
    ),
    http_ignore_probes: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    http_keep_alive_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    http_no_delay: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    http_pretend_keepalive: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    http_request_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    http_restrict_req_hdr_names: Schema.optionalKey(
      Schema.Literals(['preserve', 'delete', 'reject']),
    ),
    http_reuse: Schema.optionalKey(Schema.Literals(['aggressive', 'always', 'never', 'safe'])),
    http_send_name_header: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({ description: 'Add the server name to a request' }),
    ),
    http_use_proxy_header: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    httpchk_params: Schema.optionalKey(HttpchkParamsSchema),
    httplog: Schema.optionalKey(Schema.Boolean),
    httpslog: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    idle_close_on_response: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    independent_streams: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    load_server_state_from_file: Schema.optionalKey(Schema.Literals(['global', 'local', 'none'])),
    log_format: Schema.optionalKey(Schema.String),
    log_format_sd: Schema.optionalKey(Schema.String),
    log_health_checks: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    log_separate_errors: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    log_steps: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['accept', 'request', 'connect', 'response', 'close', 'error', 'any']),
      ),
    ),
    log_tag: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    logasap: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    max_keep_alive_queue: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'Maximum server queue size for maintaining keep-alive connections',
      }),
    ),
    max_session_srv_conns: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    maxconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    mode: Schema.optionalKey(Schema.Literals(['tcp', 'http', 'log'])),
    monitor_uri: Schema.optionalKey(MonitorUriSchema),
    mysql_check_params: Schema.optionalKey(MysqlCheckParamsSchema),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
    nolinger: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    originalto: Schema.optionalKey(OriginaltoSchema),
    persist: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    persist_rule: Schema.optionalKey(PersistRuleSchema),
    pgsql_check_params: Schema.optionalKey(PgsqlCheckParamsSchema),
    prefer_last_server: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    queue_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    rate_limit_sessions: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(4294967295),
        ),
      ),
    ),
    redispatch: Schema.optionalKey(RedispatchSchema),
    retries: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    retry_on: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Specify when to attempt to automatically retry a failed request',
      }),
    ),
    server_fin_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    server_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    smtpchk_params: Schema.optionalKey(SmtpchkParamsSchema),
    socket_stats: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    source: Schema.optionalKey(SourceSchema),
    splice_auto: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    splice_request: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    splice_response: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    spop_check: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    srvtcpka: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    srvtcpka_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    srvtcpka_idle: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    srvtcpka_intvl: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    stats_options: Schema.optionalKey(StatsOptionsSchema),
    tarpit_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    tcp_clflog: Schema.optionalKey(Schema.Boolean),
    tcp_smart_accept: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tcp_smart_connect: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tcpka: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tcplog: Schema.optionalKey(Schema.Boolean),
    transparent: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tunnel_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    unique_id_format: Schema.optionalKey(Schema.String),
    unique_id_header: Schema.optionalKey(Schema.String),
    use_small_buffers: Schema.optionalKey(UseSmallBuffersSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'abortonclose',
          'accept_invalid_http_request',
          'accept_invalid_http_response',
          'accept_unsafe_violations_in_http_request',
          'accept_unsafe_violations_in_http_response',
          'adv_check',
          'allbackups',
          'backlog',
          'balance',
          'check_timeout',
          'checkcache',
          'clflog',
          'client_fin_timeout',
          'client_hs_timeout',
          'client_timeout',
          'clitcpka',
          'clitcpka_cnt',
          'clitcpka_idle',
          'clitcpka_intvl',
          'compression',
          'connect_timeout',
          'contstats',
          'cookie',
          'default_backend',
          'default_server',
          'disable_h2_upgrade',
          'disabled',
          'dontlog_normal',
          'dontlognull',
          'dynamic_cookie_key',
          'email_alert',
          'enabled',
          'error_files',
          'error_log_format',
          'errorfiles_from_http_errors',
          'errorloc302',
          'errorloc303',
          'external_check',
          'external_check_command',
          'external_check_path',
          'forwarded',
          'forwardfor',
          'from',
          'fullconn',
          'h1_case_adjust_bogus_client',
          'h1_case_adjust_bogus_server',
          'hash_balance_factor',
          'hash_preserve_affinity',
          'hash_type',
          'http-buffer-request',
          'http-drop-request-trailers',
          'http-drop-response-trailers',
          'http_connection_mode',
          'http_ignore_probes',
          'http_keep_alive_timeout',
          'http_no_delay',
          'http_pretend_keepalive',
          'http_request_timeout',
          'http_restrict_req_hdr_names',
          'http_reuse',
          'http_send_name_header',
          'http_use_proxy_header',
          'httpchk_params',
          'httplog',
          'httpslog',
          'idle_close_on_response',
          'independent_streams',
          'load_server_state_from_file',
          'log_format',
          'log_format_sd',
          'log_health_checks',
          'log_separate_errors',
          'log_steps',
          'log_tag',
          'logasap',
          'max_keep_alive_queue',
          'max_session_srv_conns',
          'maxconn',
          'metadata',
          'mode',
          'monitor_uri',
          'mysql_check_params',
          'name',
          'nolinger',
          'originalto',
          'persist',
          'persist_rule',
          'pgsql_check_params',
          'prefer_last_server',
          'queue_timeout',
          'rate_limit_sessions',
          'redispatch',
          'retries',
          'retry_on',
          'server_fin_timeout',
          'server_timeout',
          'smtpchk_params',
          'socket_stats',
          'source',
          'splice_auto',
          'splice_request',
          'splice_response',
          'spop_check',
          'srvtcpka',
          'srvtcpka_cnt',
          'srvtcpka_idle',
          'srvtcpka_intvl',
          'stats_options',
          'tarpit_timeout',
          'tcp_clflog',
          'tcp_smart_accept',
          'tcp_smart_connect',
          'tcpka',
          'tcplog',
          'transparent',
          'tunnel_timeout',
          'unique_id_format',
          'unique_id_header',
          'use_small_buffers',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'HAProxy defaults configuration' })
  .annotate({ identifier: 'defaults_base' })

export type DefaultsBase = Schema.Schema.Type<typeof DefaultsBaseSchema>

export const QuicInitialRuleSchema = Schema.StructWithRest(
  Schema.Struct({
    cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
    cond_test: Schema.optionalKey(Schema.String),
    log_profile: Schema.optionalKey(Schema.String),
    loggers: Schema.optionalKey(
      Schema.Array(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))).annotate({
        description: 'Names of the loggers sections to log to instead of the loggers of the proxy.',
      }),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    type: Schema.Literals(['reject', 'accept', 'send-retry', 'dgram-drop', 'do-log']),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        ['cond', 'cond_test', 'log_profile', 'loggers', 'metadata', 'type'].includes(key),
      ),
    ),
  )
  .annotate({ description: 'QUIC Initial configuration', jsonSchemaExamples: [{ type: 'reject' }] })
  .annotate({ identifier: 'quic_initial_rule' })

export type QuicInitialRule = Schema.Schema.Type<typeof QuicInitialRuleSchema>

export const QuicInitialRulesSchema = Schema.Array(QuicInitialRuleSchema).annotate({
  identifier: 'quic_initial_rules',
})

export type QuicInitialRules = Schema.Schema.Type<typeof QuicInitialRulesSchema>

export const DefaultsSchema = (() => {
  const M0 = DefaultsBaseSchema
  const M1 = Schema.Struct({
    acl_list: Schema.optionalKey(AclsSchema),
    filter_config_list: Schema.optionalKey(FilterConfigsSchema),
    filter_rule_list: Schema.optionalKey(FilterRulesSchema),
    filter_sequence_list: Schema.optionalKey(FilterSequencesSchema),
    http_after_response_rule_list: Schema.optionalKey(HttpAfterResponseRulesSchema),
    http_check_list: Schema.optionalKey(HttpChecksSchema),
    http_error_rule_list: Schema.optionalKey(HttpErrorRulesSchema),
    http_request_rule_list: Schema.optionalKey(HttpRequestRulesSchema),
    http_response_rule_list: Schema.optionalKey(HttpResponseRulesSchema),
    log_target_list: Schema.optionalKey(LogTargetsSchema),
    quic_initial_rule_list: Schema.optionalKey(QuicInitialRulesSchema),
    tcp_check_rule_list: Schema.optionalKey(TcpChecksSchema),
    tcp_request_rule_list: Schema.optionalKey(TcpRequestRulesSchema),
    tcp_response_rule_list: Schema.optionalKey(TcpResponseRulesSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Defaults with all its children resources' })
  .annotate({ identifier: 'defaults' })

export type Defaults = Schema.Schema.Type<typeof DefaultsSchema>

export const DefaultsSectionsSchema = Schema.Array(DefaultsSchema)
  .annotate({ description: 'HAProxy defaults sections array' })
  .annotate({ identifier: 'defaults_sections' })

export type DefaultsSections = Schema.Schema.Type<typeof DefaultsSectionsSchema>

export const DeviceAtlasOptionsSchema = Schema.Struct({
  json_file: Schema.optionalKey(Schema.String),
  log_level: Schema.optionalKey(Schema.String),
  properties_cookie: Schema.optionalKey(Schema.String),
  separator: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'device_atlas_options' })

export type DeviceAtlasOptions = Schema.Schema.Type<typeof DeviceAtlasOptionsSchema>

export const DgramBindSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  interface: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
  namespace: Schema.optionalKey(Schema.String),
  port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  'port-range-end': Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  transparent: Schema.optionalKey(Schema.Boolean),
})
  .annotate({ description: 'HAProxy log forward dgram bind configuration' })
  .annotate({ identifier: 'dgram_bind' })

export type DgramBind = Schema.Schema.Type<typeof DgramBindSchema>

export const DgramBindsSchema = Schema.Array(DgramBindSchema)
  .annotate({ description: 'HAProxy dgram bind array' })
  .annotate({ identifier: 'dgram_binds' })

export type DgramBinds = Schema.Schema.Type<typeof DgramBindsSchema>

export const EmailAlertsSchema = Schema.Array(EmailAlertSchema)
  .annotate({ description: 'Email Alerts array (corresponds to email-alert directives)' })
  .annotate({ identifier: 'email_alerts' })

export type EmailAlerts = Schema.Schema.Type<typeof EmailAlertsSchema>

export const EndpointSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String.annotate({ description: 'Endpoint description' })),
  title: Schema.optionalKey(Schema.String.annotate({ description: 'Endpoint title' })),
  url: Schema.optionalKey(Schema.String.annotate({ description: 'Path to the endpoint' })),
})
  .annotate({ description: 'Endpoint definition' })
  .annotate({ identifier: 'endpoint' })

export type Endpoint = Schema.Schema.Type<typeof EndpointSchema>

export const EndpointsSchema = Schema.Array(EndpointSchema)
  .annotate({ description: 'Collection of endpoints' })
  .annotate({ identifier: 'endpoints' })

export type Endpoints = Schema.Schema.Type<typeof EndpointsSchema>

export const EnvironmentOptionsSchema = Schema.Struct({
  presetenv: Schema.optionalKey(
    Schema.Array(Schema.Struct({ name: Schema.String, value: Schema.String })),
  ),
  resetenv: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Remove all environment variables except the ones specified',
    }),
  ),
  setenv: Schema.optionalKey(
    Schema.Array(Schema.Struct({ name: Schema.String, value: Schema.String })),
  ),
  unsetenv: Schema.optionalKey(
    Schema.String.annotate({ description: 'Removes environment variables specified in arguments' }),
  ),
}).annotate({ identifier: 'environment_options' })

export type EnvironmentOptions = Schema.Schema.Type<typeof EnvironmentOptionsSchema>

export const ErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    code: Schema.NullOr(Schema.Number.check(Schema.isInt())),
    message: Schema.NullOr(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.entries(input).every(
        ([key, value]) =>
          ['code', 'message'].includes(key) || Schema.is(Schema.toEncoded(Schema.String))(value),
      ),
    ),
  )
  .annotate({ description: 'API Error' })
  .annotate({ identifier: 'error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const FcgiLogStderrSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String),
  facility: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(Schema.String),
  global: Schema.optionalKey(Schema.Boolean),
  len: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  level: Schema.optionalKey(Schema.String),
  minlevel: Schema.optionalKey(Schema.String),
  sample: Schema.optionalKey(
    Schema.Struct({ ranges: Schema.String, size: Schema.Number.check(Schema.isInt()) }),
  ),
})
  .annotate({
    description:
      'Enables logging of STDERR messages that the FastCGI application reports.\nIt is an optional setting. By default, HAProxy Enterprise ignores STDERR messages.',
  })
  .annotate({ identifier: 'fcgi_log_stderr' })

export type FcgiLogStderr = Schema.Schema.Type<typeof FcgiLogStderrSchema>

export const FcgiPassHeaderSchema = Schema.Struct({
  cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
  cond_test: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'Specifies the name of a request header to pass to the FastCGI application.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.\nMost request headers are already available to the FastCGI application with the prefix "HTTP".\nThus, you only need this directive to pass headers that are purposefully omitted.\nCurrently, the headers "Authorization", "Proxy-Authorization", and hop-by-hop headers are omitted.\nNote that the headers "Content-type" and "Content-length" never pass to the FastCGI application because they are already converted into parameters.',
  })
  .annotate({ identifier: 'fcgi_pass_header' })

export type FcgiPassHeader = Schema.Schema.Type<typeof FcgiPassHeaderSchema>

export const FcgiSetParamSchema = Schema.Struct({
  cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
  cond_test: Schema.optionalKey(Schema.String),
  format: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
})
  .annotate({
    description:
      'Sets a FastCGI parameter to pass to this application.\nIts value, defined by <format> can take a formatted string, the same as the log directive.\nOptionally, you can follow it with an ACL-based condition, in which case the FastCGI application evaluates it only if the condition is true.',
  })
  .annotate({ identifier: 'fcgi_set_param' })

export type FcgiSetParam = Schema.Schema.Type<typeof FcgiSetParamSchema>

export const FcgiAppBaseSchema = Schema.Struct({
  docroot: Schema.String.annotate({
    description:
      'Defines the document root on the remote host. The parameter serves to build the default value of FastCGI parameters SCRIPT_FILENAME and PATH_TRANSLATED. It is a mandatory setting.',
  }),
  get_values: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'Enables or disables the retrieval of variables related to connection management.',
    }),
  ),
  index: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines the script name to append after a URI that ends with a slash ("/") to set the default value for the FastCGI parameter SCRIPT_NAME. It is an optional setting.',
    }),
  ),
  keep_conn: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'Tells the FastCGI application whether or not to keep the connection open after it sends a response. If disabled, the FastCGI application closes the connection after responding to this request.',
    }),
  ),
  log_stderrs: Schema.optionalKey(Schema.Array(FcgiLogStderrSchema)),
  max_reqs: Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))
    .pipe(Schema.withDecodingDefault(Effect.succeed(1)))
    .annotate({
      description:
        'Defines the maximum number of concurrent requests this application can accept. If the FastCGI application retrieves the variable FCGI_MAX_REQS during connection establishment, it can override this option. Furthermore, if the application does not do multiplexing, it will ignore this option.',
    }),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  mpxs_conns: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'Enables or disables the support of connection multiplexing. If the FastCGI application retrieves the variable FCGI_MPXS_CONNS during connection establishment, it can override this option.',
    }),
  ),
  name: Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
    description: 'Declares a FastCGI application',
  }),
  pass_headers: Schema.optionalKey(Schema.Array(FcgiPassHeaderSchema)),
  path_info: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Defines a regular expression to extract the script-name and the path-info from the URI.\nThus, <regex> must have two captures: the first to capture the script name, and the second to capture the path- info.\nIf not defined, it does not perform matching on the URI, and does not fill the FastCGI parameters PATH_INFO and PATH_TRANSLATED.',
    }),
  ),
  set_params: Schema.optionalKey(Schema.Array(FcgiSetParamSchema)),
})
  .annotate({ description: 'HAProxy FastCGI application configuration' })
  .annotate({ identifier: 'fcgi_app_base' })

export type FcgiAppBase = Schema.Schema.Type<typeof FcgiAppBaseSchema>

export const FcgiAppSchema = (() => {
  const M0 = FcgiAppBaseSchema
  const M1 = Schema.Struct({ acl_list: Schema.optionalKey(AclsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'App with all its children resources' })
  .annotate({ identifier: 'fcgi_app' })

export type FcgiApp = Schema.Schema.Type<typeof FcgiAppSchema>

export const FcgiAppsSchema = Schema.Array(FcgiAppSchema).annotate({ identifier: 'fcgi_apps' })

export type FcgiApps = Schema.Schema.Type<typeof FcgiAppsSchema>

export const FiftyOneDegreesOptionsSchema = Schema.Struct({
  cache_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  data_file: Schema.optionalKey(Schema.String),
  property_name_list: Schema.optionalKey(Schema.String),
  property_separator: Schema.optionalKey(Schema.String),
}).annotate({ identifier: 'fifty_one_degrees_options' })

export type FiftyOneDegreesOptions = Schema.Schema.Type<typeof FiftyOneDegreesOptionsSchema>

export const ForceBeSwitchSchema = Schema.Struct({
  cond: Schema.Literals(['if', 'unless']),
  cond_test: Schema.String,
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
})
  .annotate({
    description:
      'Allow content switching to select a backend instance even if it is\ndisabled or unpublished. May appear multiple times on a frontend.\n',
  })
  .annotate({ identifier: 'force_be_switch' })

export type ForceBeSwitch = Schema.Schema.Type<typeof ForceBeSwitchSchema>

export const ForceBeSwitchesSchema = Schema.Array(ForceBeSwitchSchema).annotate({
  identifier: 'force_be_switches',
})

export type ForceBeSwitches = Schema.Schema.Type<typeof ForceBeSwitchesSchema>

export const MonitorFailSchema = Schema.Struct({
  cond: Schema.Literals(['if', 'unless']),
  cond_test: Schema.String,
}).annotate({ identifier: 'monitor_fail' })

export type MonitorFail = Schema.Schema.Type<typeof MonitorFailSchema>

export const FrontendBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    abortonclose: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    accept_invalid_http_request: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    accept_unsafe_violations_in_http_request: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']),
    ),
    backlog: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    clflog: Schema.optionalKey(Schema.Boolean),
    client_fin_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    client_hs_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    client_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    clitcpka: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    clitcpka_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    clitcpka_idle: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    clitcpka_intvl: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    compression: Schema.optionalKey(CompressionSchema),
    contstats: Schema.optionalKey(Schema.Literal('enabled')),
    default_backend: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
    ),
    description: Schema.optionalKey(Schema.String),
    disable_h2_upgrade: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    disabled: Schema.optionalKey(Schema.Boolean),
    dontlog_normal: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    dontlognull: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    email_alert: Schema.optionalKey(EmailAlertSchema),
    enabled: Schema.optionalKey(Schema.Boolean),
    error_files: Schema.optionalKey(Schema.Array(ErrorfileSchema)),
    error_log_format: Schema.optionalKey(Schema.String),
    errorfiles_from_http_errors: Schema.optionalKey(Schema.Array(ErrorfilesSchema)),
    errorloc302: Schema.optionalKey(ErrorlocSchema),
    errorloc303: Schema.optionalKey(ErrorlocSchema),
    forwarded: Schema.optionalKey(ForwardedSchema),
    forwardfor: Schema.optionalKey(ForwardforSchema),
    from: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))),
    guid: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/))),
    h1_case_adjust_bogus_client: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    'http-buffer-request': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    'http-drop-response-trailers': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    http_connection_mode: Schema.optionalKey(
      Schema.Literals(['httpclose', 'http-server-close', 'http-keep-alive']),
    ),
    http_ignore_probes: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    http_keep_alive_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    http_no_delay: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    http_request_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    http_restrict_req_hdr_names: Schema.optionalKey(
      Schema.Literals(['preserve', 'delete', 'reject']),
    ),
    http_use_proxy_header: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    httplog: Schema.optionalKey(Schema.Boolean),
    httpslog: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    idle_close_on_response: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    independent_streams: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    log_format: Schema.optionalKey(Schema.String),
    log_format_sd: Schema.optionalKey(Schema.String),
    log_separate_errors: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    log_steps: Schema.optionalKey(
      Schema.Array(
        Schema.Literals(['accept', 'request', 'connect', 'response', 'close', 'error', 'any']),
      ),
    ),
    log_tag: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:${}"]+$/))),
    logasap: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    max_session_srv_conns: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    maxconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    mode: Schema.optionalKey(Schema.Literals(['http', 'tcp'])),
    monitor_fail: Schema.optionalKey(MonitorFailSchema),
    monitor_uri: Schema.optionalKey(MonitorUriSchema),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
    nolinger: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    originalto: Schema.optionalKey(OriginaltoSchema),
    rate_limit_sessions: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(4294967295),
        ),
      ),
    ),
    socket_stats: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    splice_auto: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    splice_request: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    splice_response: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    stats_options: Schema.optionalKey(StatsOptionsSchema),
    stick_table: Schema.optionalKey(ConfigStickTableSchema),
    tarpit_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    tcp_clflog: Schema.optionalKey(Schema.Boolean),
    tcp_smart_accept: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tcpka: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    tcplog: Schema.optionalKey(Schema.Boolean),
    unique_id_format: Schema.optionalKey(Schema.String),
    unique_id_header: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'abortonclose',
          'accept_invalid_http_request',
          'accept_unsafe_violations_in_http_request',
          'backlog',
          'clflog',
          'client_fin_timeout',
          'client_hs_timeout',
          'client_timeout',
          'clitcpka',
          'clitcpka_cnt',
          'clitcpka_idle',
          'clitcpka_intvl',
          'compression',
          'contstats',
          'default_backend',
          'description',
          'disable_h2_upgrade',
          'disabled',
          'dontlog_normal',
          'dontlognull',
          'email_alert',
          'enabled',
          'error_files',
          'error_log_format',
          'errorfiles_from_http_errors',
          'errorloc302',
          'errorloc303',
          'forwarded',
          'forwardfor',
          'from',
          'guid',
          'h1_case_adjust_bogus_client',
          'http-buffer-request',
          'http-drop-response-trailers',
          'http_connection_mode',
          'http_ignore_probes',
          'http_keep_alive_timeout',
          'http_no_delay',
          'http_request_timeout',
          'http_restrict_req_hdr_names',
          'http_use_proxy_header',
          'httplog',
          'httpslog',
          'id',
          'idle_close_on_response',
          'independent_streams',
          'log_format',
          'log_format_sd',
          'log_separate_errors',
          'log_steps',
          'log_tag',
          'logasap',
          'max_session_srv_conns',
          'maxconn',
          'metadata',
          'mode',
          'monitor_fail',
          'monitor_uri',
          'name',
          'nolinger',
          'originalto',
          'rate_limit_sessions',
          'socket_stats',
          'splice_auto',
          'splice_request',
          'splice_response',
          'stats_options',
          'stick_table',
          'tarpit_timeout',
          'tcp_clflog',
          'tcp_smart_accept',
          'tcpka',
          'tcplog',
          'unique_id_format',
          'unique_id_header',
        ].includes(key),
      ),
    ),
  )
  .annotate({
    description: 'HAProxy frontend configuration',
    jsonSchemaExamples: [
      {
        default_backend: 'test_backend',
        http_connection_mode: 'http-keep-alive',
        maxconn: 2000,
        mode: 'http',
        name: 'test_frontend',
      },
    ],
  })
  .annotate({ identifier: 'frontend_base' })

export type FrontendBase = Schema.Schema.Type<typeof FrontendBaseSchema>

export const SslFrontUseSchema = Schema.Struct({
  allow_0rtt: Schema.optionalKey(Schema.Boolean),
  alpn: Schema.optionalKey(Schema.String),
  ca_file: Schema.optionalKey(Schema.String),
  certificate: Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
    description: 'Certificate filename',
  }),
  ciphers: Schema.optionalKey(Schema.String),
  ciphersuites: Schema.optionalKey(Schema.String),
  client_sigalgs: Schema.optionalKey(Schema.String),
  crl_file: Schema.optionalKey(Schema.String),
  curves: Schema.optionalKey(Schema.String),
  ecdhe: Schema.optionalKey(Schema.String),
  issuer: Schema.optionalKey(Schema.String.annotate({ description: 'OCSP issuer filename' })),
  key: Schema.optionalKey(Schema.String.annotate({ description: 'Private key filename' })),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  no_alpn: Schema.optionalKey(Schema.Boolean),
  no_ca_names: Schema.optionalKey(Schema.Boolean),
  npn: Schema.optionalKey(Schema.String),
  ocsp: Schema.optionalKey(Schema.String.annotate({ description: 'OCSP response filename' })),
  ocsp_update: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Automatic OCSP response update',
    }),
  ),
  sctl: Schema.optionalKey(
    Schema.String.annotate({ description: 'Signed Certificate Timestamp List filename' }),
  ),
  sigalgs: Schema.optionalKey(Schema.String),
  ssl_max_ver: Schema.optionalKey(
    Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
  ),
  ssl_min_ver: Schema.optionalKey(
    Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
  ),
  verify: Schema.optionalKey(Schema.Literals(['none', 'optional', 'required'])),
})
  .annotate({ description: 'Assign a certificate to the current frontend' })
  .annotate({ identifier: 'ssl_front_use' })

export type SslFrontUse = Schema.Schema.Type<typeof SslFrontUseSchema>

export const SslFrontUsesSchema = Schema.Array(SslFrontUseSchema).annotate({
  identifier: 'ssl_front_uses',
})

export type SslFrontUses = Schema.Schema.Type<typeof SslFrontUsesSchema>

export const FrontendSchema = (() => {
  const M0 = FrontendBaseSchema
  const M1 = Schema.Struct({
    acl_list: Schema.optionalKey(AclsSchema),
    backend_switching_rule_list: Schema.optionalKey(BackendSwitchingRulesSchema),
    binds: Schema.optionalKey(Schema.Record(Schema.String, BindSchema)),
    capture_list: Schema.optionalKey(CapturesSchema),
    filter_config_list: Schema.optionalKey(FilterConfigsSchema),
    filter_list: Schema.optionalKey(FiltersSchema),
    filter_rule_list: Schema.optionalKey(FilterRulesSchema),
    filter_sequence_list: Schema.optionalKey(FilterSequencesSchema),
    force_be_switch_list: Schema.optionalKey(ForceBeSwitchesSchema),
    http_after_response_rule_list: Schema.optionalKey(HttpAfterResponseRulesSchema),
    http_error_rule_list: Schema.optionalKey(HttpErrorRulesSchema),
    http_request_rule_list: Schema.optionalKey(HttpRequestRulesSchema),
    http_response_rule_list: Schema.optionalKey(HttpResponseRulesSchema),
    log_target_list: Schema.optionalKey(LogTargetsSchema),
    quic_initial_rule_list: Schema.optionalKey(QuicInitialRulesSchema),
    ssl_front_use_list: Schema.optionalKey(SslFrontUsesSchema),
    tcp_request_rule_list: Schema.optionalKey(TcpRequestRulesSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Frontend with all its children resources' })
  .annotate({ identifier: 'frontend' })

export type Frontend = Schema.Schema.Type<typeof FrontendSchema>

export const FrontendsSchema = Schema.Array(FrontendSchema)
  .annotate({ description: 'HAProxy frontends array' })
  .annotate({ identifier: 'frontends' })

export type Frontends = Schema.Schema.Type<typeof FrontendsSchema>

export const GeneralFileSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  file: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'File size in bytes.',
    }),
  ),
  storage_name: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'General use file' })
  .annotate({ identifier: 'general_file' })

export type GeneralFile = Schema.Schema.Type<typeof GeneralFileSchema>

export const GeneralFilesSchema = Schema.Array(GeneralFileSchema)
  .annotate({ description: 'Array of general use files' })
  .annotate({ identifier: 'general_files' })

export type GeneralFiles = Schema.Schema.Type<typeof GeneralFilesSchema>

export const HttpClientOptionsSchema = Schema.Struct({
  resolvers_disabled: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  resolvers_id: Schema.optionalKey(Schema.String),
  resolvers_prefer: Schema.optionalKey(Schema.Literals(['ipv4', 'ipv6'])),
  retries: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  ssl_ca_file: Schema.optionalKey(Schema.String),
  ssl_verify: Schema.optionalKey(Schema.NullOr(Schema.Literals(['', 'none', 'required']))),
  timeout_connect: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
}).annotate({ identifier: 'http_client_options' })

export type HttpClientOptions = Schema.Schema.Type<typeof HttpClientOptionsSchema>

export const HttpCodesSchema = Schema.Struct({
  value: Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9 +\-,]+$/)),
}).annotate({ identifier: 'http_codes' })

export type HttpCodes = Schema.Schema.Type<typeof HttpCodesSchema>

export const JwtOptionsSchema = Schema.Struct({
  allow_none_alg: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Allow unsigned JWTs using the none algorithm in the jwt_verify converter.',
    }),
  ),
  decrypt_alg_list: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Colon-separated list of allowed JWT decryption algorithms; supports ALL and exclusions prefixed with !.',
    }),
  ),
  decrypt_enc_list: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Colon-separated list of allowed JWT encryption algorithms; supports ALL and exclusions prefixed with !.',
    }),
  ),
}).annotate({ identifier: 'jwt_options' })

export type JwtOptions = Schema.Schema.Type<typeof JwtOptionsSchema>

export const LuaOptionsSchema = Schema.Struct({
  load_per_thread: Schema.optionalKey(Schema.String),
  loads: Schema.optionalKey(
    Schema.Array(Schema.Struct({ file: Schema.String.check(Schema.isPattern(/^[^\s]+$/)) })),
  ),
  prepend_path: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        path: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
        type: Schema.optionalKey(Schema.Literals(['path', 'cpath'])),
      }),
    ),
  ),
}).annotate({ identifier: 'lua_options' })

export type LuaOptions = Schema.Schema.Type<typeof LuaOptionsSchema>

export const OcspUpdateOptionsSchema = Schema.Struct({
  disable: Schema.NullOr(Schema.Boolean).pipe(Schema.withDecodingDefault(Effect.succeed(false))),
  httpproxy: Schema.optionalKey(
    Schema.Struct({
      address: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
          jsonSchemaExamples: ['127.0.0.1'],
        }),
      ),
      port: Schema.optionalKey(
        Schema.NullOr(
          Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(65535),
          ),
        ).annotate({ jsonSchemaExamples: [80] }),
      ),
    }),
  ),
  maxdelay: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Sets the maximum interval between two automatic updates of the same OCSP response.This time is expressed in seconds',
    }),
  ),
  mindelay: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Sets the minimum interval between two automatic updates of the same OCSP response. This time is expressed in seconds',
    }),
  ),
  mode: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
}).annotate({ identifier: 'ocsp_update_options' })

export type OcspUpdateOptions = Schema.Schema.Type<typeof OcspUpdateOptionsSchema>

export const PerformanceOptionsSchema = Schema.Struct({
  busy_polling: Schema.optionalKey(Schema.Boolean),
  fd_hard_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_spread_checks: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  maxcompcpuusage: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  maxcomprate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum per-process input compression rate',
    }),
  ),
  maxconn: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  maxconnrate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum per-process number of concurrent connections',
    }),
  ),
  maxpipes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  maxsessrate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum per-process number of sessions per second',
    }),
  ),
  maxzlibmem: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum amount of RAM in megabytes per process usable by the zlib',
    }),
  ),
  no_memory_trimming: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Disables memory trimming (malloc_trim) on memory shortage or reload',
    }),
  ),
  noepoll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Disable the use of the "epoll" event polling system on Linux',
    }),
  ),
  noevports: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Disable the use of the event ports event polling system on SunOS system derived from Solaris 10 and later',
    }),
  ),
  nogetaddrinfo: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Disable the use of getaddrinfo for name resolving' }),
  ),
  nokqueue: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Disable the use of the "kqueue" event polling system on BSD',
    }),
  ),
  noktls: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Disables the use of ktls. It is equivalent to the command line argument "-dT"',
    }),
  ),
  nopoll: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Disable the use of the "poll" event polling system' }),
  ),
  noreuseport: Schema.optionalKey(Schema.Boolean),
  nosplice: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Disable the use of kernel tcp splicing between sockets on Linux',
    }),
  ),
  profiling_memory: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enable or disables per-function memory profiling',
    }),
  ),
  profiling_tasks: Schema.optionalKey(
    Schema.Literals(['auto', 'enabled', 'disabled']).annotate({
      description: 'Enable or disables per-task CPU profiling',
    }),
  ),
  server_state_base: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  server_state_file: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  spread_checks: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Add some randomness in the check interval',
    }),
  ),
  thread_hard_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'performance_options' })

export type PerformanceOptions = Schema.Schema.Type<typeof PerformanceOptionsSchema>

export const SslOptionsSchema = Schema.Struct({
  acme_scheduler: Schema.optionalKey(Schema.Literals(['auto', 'off'])),
  ca_base: Schema.optionalKey(Schema.String),
  crt_base: Schema.optionalKey(Schema.String),
  default_bind_ciphers: Schema.optionalKey(Schema.String),
  default_bind_ciphersuites: Schema.optionalKey(Schema.String),
  default_bind_client_sigalgs: Schema.optionalKey(Schema.String),
  default_bind_curves: Schema.optionalKey(Schema.String),
  default_bind_options: Schema.optionalKey(Schema.String),
  default_bind_sigalgs: Schema.optionalKey(Schema.String),
  default_server_ciphers: Schema.optionalKey(Schema.String),
  default_server_ciphersuites: Schema.optionalKey(Schema.String),
  default_server_client_sigalgs: Schema.optionalKey(Schema.String),
  default_server_curves: Schema.optionalKey(Schema.String),
  default_server_options: Schema.optionalKey(Schema.String),
  default_server_sigalgs: Schema.optionalKey(Schema.String),
  dh_param_file: Schema.optionalKey(Schema.String),
  engines: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        algorithms: Schema.optionalKey(Schema.NullOr(Schema.String)),
        name: Schema.String,
      }),
    ),
  ),
  issuers_chain_path: Schema.optionalKey(Schema.String),
  key_base: Schema.optionalKey(Schema.String),
  load_extra_del_ext: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Remove the certificate file extension before appending the extra file extension (foobar.crt loads foobar.key instead of foobar.crt.key)',
    }),
  ),
  load_extra_files: Schema.optionalKey(Schema.String),
  maxsslconn: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum per-process number of concurrent SSL connections',
    }),
  ),
  maxsslrate: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum per-process number of SSL sessions per second',
    }),
  ),
  mode_async: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  passphrase_cmd: Schema.optionalKey(Schema.String),
  propquery: Schema.optionalKey(Schema.String),
  provider: Schema.optionalKey(Schema.String),
  provider_path: Schema.optionalKey(Schema.String),
  security_level: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(5),
      ),
    ),
  ),
  server_verify: Schema.optionalKey(Schema.Literals(['none', 'required'])),
  skip_self_issued_ca: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'ssl_options' })

export type SslOptions = Schema.Schema.Type<typeof SslOptionsSchema>

export const TuneBufferOptionsSchema = Schema.Struct({
  buffers_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  buffers_reserve: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(2)),
  ),
  bufsize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  bufsize_large: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Size in bytes of large buffers. By default, support for large buffers is not enabled.',
    }),
  ),
  bufsize_small: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description: 'Size of small buffers (for memory-restrained situations)',
    }),
  ),
  pipesize: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  rcvbuf_backend: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  rcvbuf_client: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  rcvbuf_frontend: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  rcvbuf_server: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  recv_enough: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sndbuf_backend: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sndbuf_client: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sndbuf_frontend: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sndbuf_server: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'tune_buffer_options' })

export type TuneBufferOptions = Schema.Schema.Type<typeof TuneBufferOptionsSchema>

export const TuneLuaOptionsSchema = Schema.Struct({
  bool_sample_conversion: Schema.optionalKey(Schema.Literals(['normal', 'pre-3.1-bug'])),
  burst_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  forced_yield: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  log_loggers: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  log_stderr: Schema.optionalKey(Schema.Literals(['auto', 'enabled', 'disabled'])),
  maxmem: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  openlibs: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Selects which Lua standard libraries are loaded. Accepts "all", "none", or a comma-separated list of: table, io, os, string, math, utf8, package, debug.',
    }),
  ),
  service_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  session_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  task_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
}).annotate({ identifier: 'tune_lua_options' })

export type TuneLuaOptions = Schema.Schema.Type<typeof TuneLuaOptionsSchema>

export const TuneOptionsSchema = Schema.Struct({
  applet_zero_copy_forwarding: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enables of disabled the zero-copy forwarding of data for the applets',
    }),
  ),
  cli_max_payload_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Maximum size in bytes allowed for the payload passed to a command on the CLI',
    }),
  ),
  comp_maxlevel: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  defaults_purge: Schema.optionalKey(Schema.Boolean),
  disable_fast_forward: Schema.optionalKey(Schema.Boolean),
  disable_zero_copy_forwarding: Schema.optionalKey(Schema.Boolean),
  epoll_mask_events: Schema.optionalKey(Schema.Array(Schema.Literals(['err', 'hup', 'rdhup']))),
  events_max_events_at_once: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(10000),
    ),
  ),
  fail_alloc: Schema.optionalKey(Schema.Boolean),
  fd_edge_triggered: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  glitches_kill_cpu_usage: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ),
  ),
  h1_be_glitches_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  h1_fe_glitches_threshold: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  h1_zero_copy_fwd_recv: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'enable or disable the zero-copy receives of data for the HTTP/1 multiplexer',
    }),
  ),
  h1_zero_copy_fwd_send: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'enable or disable the zero-copy sends of data for the HTTP/1 multiplexer',
    }),
  ),
  h2_be_glitches_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Automatically kill a backend connection past a number of glitches',
    }),
  ),
  h2_be_initial_window_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Initial window size for outgoing connections',
    }),
  ),
  h2_be_max_concurrent_streams: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of concurrent streams per outgoing connection',
    }),
  ),
  h2_be_max_frames_at_once: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of HTTP/2 incoming frames processed at once on a backend connection',
    }),
  ),
  h2_be_rxbuf: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'HTTP/2 receive buffer size for outgoing connections',
    }),
  ),
  h2_fe_glitches_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Automatically kill a frontend connection past a number of glitches',
    }),
  ),
  h2_fe_initial_window_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Initial window size for incoming connections',
    }),
  ),
  h2_fe_max_concurrent_streams: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of concurrent streams per incoming connection',
    }),
  ),
  h2_fe_max_frames_at_once: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of HTTP/2 incoming frames processed at once on a frontend connection',
    }),
  ),
  h2_fe_max_rst_at_once: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description:
        'Maximum number of HTTP/2 incoming RST_STREAM frames processed at once on a frontend connection',
    }),
  ),
  h2_fe_max_total_streams: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Maximum number of total streams processed per incoming HTTP/2 connection',
    }),
  ),
  h2_fe_rxbuf: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'HTTP/2 receive buffer size for incoming connections',
    }),
  ),
  h2_header_table_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(65535)),
  ),
  h2_initial_window_size: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  h2_log_errors: Schema.optionalKey(
    Schema.Literals(['none', 'connection', 'stream']).annotate({
      description: 'Level of HTTP/2 demultiplexer errors that will generate a log',
    }),
  ),
  h2_max_concurrent_streams: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  h2_max_frame_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  h2_zero_copy_fwd_send: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'enable or disable the zero-copy sends of data for the HTTP/2 multiplexer',
    }),
  ),
  http_cookielen: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  http_logurilen: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  http_maxhdr: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(32767),
    ),
  ),
  idle_pool_shared: Schema.optionalKey(Schema.Literals(['enabled', 'disabled', 'full'])),
  idletimer: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  listener_default_shards: Schema.optionalKey(
    Schema.Literals(['by-process', 'by-thread', 'by-group']),
  ),
  listener_multi_queue: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  max_checks_per_thread: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_rules_at_once: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  maxaccept: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  maxpollevents: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  maxrewrite: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  memory_hot_size: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  notsent_lowat_client: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  notsent_lowat_server: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  pattern_cache_size: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  peers_max_updates_at_once: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Maximum number of stick-table updates at once',
    }),
  ),
  pool_high_fd_ratio: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pool_low_fd_ratio: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  pt_zero_copy_forwarding: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'enable or disable the zero-copy forwarding of data for the pass-through multiplexer',
    }),
  ),
  renice_runtime: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-20),
        Schema.isLessThanOrEqualTo(19),
      ),
    ).annotate({ description: 'Scheduling priority applied after the configuration parsing' }),
  ),
  renice_startup: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(-20),
        Schema.isLessThanOrEqualTo(19),
      ),
    ).annotate({ description: 'Scheduling priority applied before the rest of the configuration' }),
  ),
  ring_queues: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of write queues in front of ring buffers',
    }),
  ),
  runqueue_depth: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  sched_low_latency: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  stick_counters: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  streams_elasticity: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'Target ratio of streams per frontend connection relative to the maximum number of concurrent connections',
    }),
  ),
  takeover_other_tg_connections: Schema.optionalKey(
    Schema.Literals(['none', 'restricted', 'full']),
  ),
}).annotate({ identifier: 'tune_options' })

export type TuneOptions = Schema.Schema.Type<typeof TuneOptionsSchema>

export const TuneQuicOptionsSchema = Schema.Struct({
  be_cc_cubic_min_losses: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Number of lost packets needed for Cubic to consider a loss event on QUIC backend connections',
    }),
  ),
  be_cc_hystart: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enables or disables the HyStart++ algorithm on QUIC backend connections',
    }),
  ),
  be_cc_max_frame_loss: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Number of times a single QUIC frame can be marked as lost before a backend connection is closed',
    }),
  ),
  be_cc_max_win_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Maximum congestion window size of a QUIC backend connection',
    }),
  ),
  be_cc_reorder_ratio: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description: 'Ratio applied to the packet reordering threshold on QUIC backend connections',
    }),
  ),
  be_max_idle_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'QUIC max_idle_timeout transport parameter on the backend side',
    }),
  ),
  be_sec_glitches_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Automatically kill a QUIC backend connection past a number of glitches',
    }),
  ),
  be_stream_data_ratio: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description:
        'Limit of the data bytes in flight per stream, as a percentage of the QUIC backend stream rxbuf',
    }),
  ),
  be_stream_max_concurrent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Maximum number of concurrent bidirectional streams per QUIC backend connection',
    }),
  ),
  be_stream_rxbuf: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Limit of the data bytes in flight over a QUIC backend connection',
    }),
  ),
  be_tx_pacing: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enables or disables pacing for QUIC emission on the backend side',
    }),
  ),
  be_tx_udp_gso: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enables or disables UDP GSO for QUIC emission on the backend side',
    }),
  ),
  fe_cc_cubic_min_losses: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate({
      description:
        'Number of lost packets needed for Cubic to consider a loss event on QUIC frontend connections',
    }),
  ),
  fe_cc_hystart: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enables or disables the HyStart++ algorithm on QUIC frontend connections',
    }),
  ),
  fe_cc_max_frame_loss: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Number of times a single QUIC frame can be marked as lost before a frontend connection is closed',
    }),
  ),
  fe_cc_max_win_size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Maximum congestion window size of a QUIC frontend connection',
    }),
  ),
  fe_cc_reorder_ratio: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description: 'Ratio applied to the packet reordering threshold on QUIC frontend connections',
    }),
  ),
  fe_max_idle_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description: 'QUIC max_idle_timeout transport parameter on the frontend side',
    }),
  ),
  fe_sec_glitches_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Automatically kill a QUIC frontend connection past a number of glitches',
    }),
  ),
  fe_sec_retry_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Number of half open connections past which QUIC Retry is enabled on all listeners',
    }),
  ),
  fe_sock_per_conn: Schema.optionalKey(
    Schema.Literals(['default-on', 'force-off']).annotate({
      description:
        'Whether QUIC frontend connections allocate a dedicated socket or share the listener one',
    }),
  ),
  fe_stream_data_ratio: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description:
        'Limit of the data bytes in flight per stream, as a percentage of the QUIC frontend stream rxbuf',
    }),
  ),
  fe_stream_max_concurrent: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Maximum number of concurrent bidirectional streams per QUIC frontend connection',
    }),
  ),
  fe_stream_rxbuf: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Limit of the data bytes in flight over a QUIC frontend connection',
    }),
  ),
  fe_tx_pacing: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enables or disables pacing for QUIC emission on the frontend side',
    }),
  ),
  fe_tx_udp_gso: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enables or disables UDP GSO for QUIC emission on the frontend side',
    }),
  ),
  frontend_max_idle_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate({
      description:
        'This field is deprecated in favor of fe_max_idle_timeout, which takes precedence when both are set, and will be removed in a future release',
    }),
  ),
  frontend_max_streams_bidi: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'This field is deprecated in favor of fe_stream_max_concurrent, which takes precedence when both are set, and will be removed in a future release',
    }),
  ),
  frontend_max_tx_memory: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'This field is deprecated in favor of mem_tx_max, which takes precedence when both are set, and will be removed in a future release',
    }),
  ),
  frontend_stream_max_total: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Maximum number of requests handled by a single QUIC frontend connection before graceful shutdown',
    }),
  ),
  listen: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description:
        'Enables or disables the QUIC listeners, which are still created when disabled but do not receive datagrams',
    }),
  ),
  max_frame_loss: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'This field is deprecated in favor of fe_cc_max_frame_loss, which takes precedence when both are set, and will be removed in a future release',
    }),
  ),
  mem_tx_max: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Maximum amount of memory usable by the QUIC stack for emission',
    }),
  ),
  reorder_ratio: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(100),
      ),
    ).annotate({
      description:
        'This field is deprecated in favor of fe_cc_reorder_ratio, which takes precedence when both are set, and will be removed in a future release',
    }),
  ),
  retry_threshold: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'This field is deprecated in favor of fe_sec_retry_threshold, which takes precedence when both are set, and will be removed in a future release',
    }),
  ),
  sec_stateless_reset_rate: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description:
        'Maximum number of QUIC Stateless Reset packets emitted per second across all threads',
    }),
  ),
  socket_owner: Schema.optionalKey(
    Schema.Literals(['listener', 'connection']).annotate({
      description:
        'This field is deprecated in favor of fe_sock_per_conn, which takes precedence when both are set, and will be removed in a future release. The value connection maps to default-on and listener to force-off',
    }),
  ),
  zero_copy_fwd_send: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'Enables or disables the zero-copy sends for the QUIC multiplexer',
    }),
  ),
}).annotate({ identifier: 'tune_quic_options' })

export type TuneQuicOptions = Schema.Schema.Type<typeof TuneQuicOptionsSchema>

export const TuneSslOptionsSchema = Schema.Struct({
  cachesize: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  capture_buffer_size: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  certificate_compression: Schema.optionalKey(Schema.Literals(['auto', 'disabled'])),
  ctx_cache_size: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  default_dh_param: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  force_private_cache: Schema.optionalKey(Schema.Boolean),
  hard_maxrecord: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(2147483647),
      ),
    ),
  ),
  keylog: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  lifetime: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  maxrecord: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ocsp_update_max_delay: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'SSL Maximum Interval Between Two Automatic Updates of the same OCSP Response',
    }),
  ),
  ocsp_update_min_delay: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'SSL Minimum Interval Between Two Automatic Updates of the same OCSP Response',
    }),
  ),
}).annotate({ identifier: 'tune_ssl_options' })

export type TuneSslOptions = Schema.Schema.Type<typeof TuneSslOptionsSchema>

export const TuneVarsOptionsSchema = Schema.Struct({
  global_max_size: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  proc_max_size: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  reqres_max_size: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sess_max_size: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  txn_max_size: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'tune_vars_options' })

export type TuneVarsOptions = Schema.Schema.Type<typeof TuneVarsOptionsSchema>

export const TuneZlibOptionsSchema = Schema.Struct({
  memlevel: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(9),
    ),
  ),
  windowsize: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(8),
      Schema.isLessThanOrEqualTo(15),
    ),
  ),
}).annotate({ identifier: 'tune_zlib_options' })

export type TuneZlibOptions = Schema.Schema.Type<typeof TuneZlibOptionsSchema>

export const WurflOptionsSchema = Schema.Struct({
  cache_size: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'Sets the WURFL Useragent cache size',
    }),
  ),
  data_file: Schema.optionalKey(
    Schema.String.annotate({ description: 'The path of the WURFL data file' }),
  ),
  information_list: Schema.optionalKey(
    Schema.String.annotate({ description: 'A space-delimited list of WURFL capabilities' }),
  ),
  information_list_separator: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'A char that will be used to separate values in a response header containing WURFL results',
    }),
  ),
  patch_file: Schema.optionalKey(
    Schema.String.annotate({ description: 'A list of WURFL patch file paths' }),
  ),
}).annotate({ identifier: 'wurfl_options' })

export type WurflOptions = Schema.Schema.Type<typeof WurflOptionsSchema>

export const GlobalBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    chroot: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    close_spread_time: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    cluster_secret: Schema.optionalKey(Schema.String),
    cpu_affinity: Schema.optionalKey(
      Schema.Struct({
        affinity: Schema.Literals(['per-core', 'per-group', 'auto', 'per-thread', 'per-ccx']),
        argument: Schema.optionalKey(
          Schema.Literals(['auto', 'loose']).annotate({
            description: 'Optional argument used together with the per-group affinity.',
          }),
        ),
      }).annotate({
        description:
          'Defines how threads are bound to cpus. Mirrors the HAProxy 3.4 cpu-affinity directive.\n',
      }),
    ),
    cpu_maps: Schema.optionalKey(
      Schema.Array(Schema.Struct({ cpu_set: Schema.String, process: Schema.String })),
    ),
    cpu_policy: Schema.optionalKey(
      Schema.Literals([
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
      ]),
    ),
    cpu_set: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          directive: Schema.Literals([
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
          ]),
          set: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    daemon: Schema.optionalKey(Schema.Boolean),
    debug_options: Schema.optionalKey(DebugOptionsSchema),
    default_path: Schema.optionalKey(
      Schema.Struct({
        path: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
        type: Schema.Literals(['current', 'config', 'parent', 'origin']),
      }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'Text that describes the instance' }),
    ),
    device_atlas_options: Schema.optionalKey(DeviceAtlasOptionsSchema),
    dns_accept_family: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    environment_options: Schema.optionalKey(EnvironmentOptionsSchema),
    expose_deprecated_directives: Schema.optionalKey(Schema.Boolean),
    expose_experimental_directives: Schema.optionalKey(Schema.Boolean),
    external_check: Schema.optionalKey(Schema.Boolean),
    fifty_one_degrees_options: Schema.optionalKey(FiftyOneDegreesOptionsSchema),
    filter_api: Schema.optionalKey(Schema.Literals(['default', 'downgrade-to-legacy'])),
    force_cfg_parser_pause: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { description: 'Pause the configuration parser to simulate long reloads' },
      ),
    ),
    gid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    grace: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { description: 'Defines a delay between SIGUSR1 and real soft-stop' },
      ),
    ),
    group: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    h1_accept_payload_with_any_method: Schema.optionalKey(Schema.Boolean),
    h1_case_adjust: Schema.optionalKey(
      Schema.Array(Schema.Struct({ from: Schema.String, to: Schema.String })),
    ),
    h1_case_adjust_file: Schema.optionalKey(Schema.String),
    h1_do_not_close_on_insecure_transfer_encoding: Schema.optionalKey(Schema.Boolean),
    h2_workaround_bogus_websocket_clients: Schema.optionalKey(Schema.Boolean),
    hard_stop_after: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    harden: Schema.optionalKey(
      Schema.Struct({
        reject_privileged_ports: Schema.optionalKey(
          Schema.Struct({
            quic: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
            tcp: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
          }),
        ),
      }),
    ),
    http_client_options: Schema.optionalKey(HttpClientOptionsSchema),
    http_err_codes: Schema.optionalKey(
      Schema.Array(HttpCodesSchema).annotate({
        description: 'Replace, reduce or extend the list of status codes that define an error',
      }),
    ),
    http_fail_codes: Schema.optionalKey(
      Schema.Array(HttpCodesSchema).annotate({
        description: 'Replace, reduce or extend the list of status codes that define a failure',
      }),
    ),
    insecure_fork_wanted: Schema.optionalKey(Schema.Boolean),
    insecure_setuid_wanted: Schema.optionalKey(Schema.Boolean),
    jwt_options: Schema.optionalKey(JwtOptionsSchema),
    limited_quic: Schema.optionalKey(Schema.Boolean),
    localpeer: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    log_send_hostname: Schema.optionalKey(
      Schema.Struct({
        enabled: Schema.Literals(['enabled', 'disabled']),
        param: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
      }),
    ),
    log_tag: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    lua_options: Schema.optionalKey(LuaOptionsSchema),
    'master-worker': Schema.optionalKey(Schema.Boolean),
    max_threads_per_group: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate(
        {
          description:
            'Defines the maximum number of threads in a thread group. The minimum value is\n1 and the maximum value is 64 on 64-bit systems (32 on 32-bit systems).\n',
        },
      ),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    mworker_max_reloads: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { description: 'The number of times a worker can survive a reload' },
      ),
    ),
    nbthread: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    no_quic: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Disable the use of the QUIC protocol' }),
    ),
    node: Schema.optionalKey(Schema.String),
    numa_cpu_mapping: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
    ocsp_update_options: Schema.optionalKey(OcspUpdateOptionsSchema),
    performance_options: Schema.optionalKey(PerformanceOptionsSchema),
    pidfile: Schema.optionalKey(Schema.String),
    pp2_never_send_local: Schema.optionalKey(Schema.Boolean),
    prealloc_fd: Schema.optionalKey(Schema.Boolean),
    runtime_apis: Schema.optionalKey(
      Schema.Array(
        (() => {
          const M0 = BindParamsSchema
          const M1 = Schema.Struct({
            address: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
            name: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
          })
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    ),
    set_dumpable: Schema.optionalKey(Schema.Boolean),
    set_var: Schema.optionalKey(
      Schema.Array(Schema.Struct({ expr: Schema.String, name: Schema.String })),
    ),
    set_var_fmt: Schema.optionalKey(
      Schema.Array(Schema.Struct({ format: Schema.String, name: Schema.String })),
    ),
    setcap: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    shm_stats_file: Schema.optionalKey(
      Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({
        description: 'Shared Memory Statistics File (EXPERIMENTAL)',
      }),
    ),
    shm_stats_file_max_objects: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        {
          description:
            'Maximum number of objects the shared memory used for shared counters will be able to store per thread group. (EXPERIMENTAL)',
        },
      ),
    ),
    ssl_options: Schema.optionalKey(SslOptionsSchema),
    stats_calculate_max_counters: Schema.optionalKey(
      Schema.Literals(['enabled', 'disabled']).annotate({
        description:
          'Activates or deactivates the calculation of stats max counters.\nDefaults to enabled in HAProxy.\n',
      }),
    ),
    stats_file: Schema.optionalKey(Schema.String),
    stats_maxconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    stats_timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    strict_limits: Schema.optionalKey(Schema.Boolean),
    thread_group_lines: Schema.optionalKey(
      Schema.Array(Schema.Struct({ group: Schema.String, num_or_range: Schema.String })),
    ),
    thread_groups: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    tune_buffer_options: Schema.optionalKey(TuneBufferOptionsSchema),
    tune_lua_options: Schema.optionalKey(TuneLuaOptionsSchema),
    tune_options: Schema.optionalKey(TuneOptionsSchema),
    tune_quic_options: Schema.optionalKey(TuneQuicOptionsSchema),
    tune_ssl_options: Schema.optionalKey(TuneSslOptionsSchema),
    tune_vars_options: Schema.optionalKey(TuneVarsOptionsSchema),
    tune_zlib_options: Schema.optionalKey(TuneZlibOptionsSchema),
    uid: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    ulimit_n: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
    user: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
    warn_blocked_traffic_after: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1))).annotate(
        { description: 'Delay after which a stuck task triggers a warning' },
      ),
    ),
    wurfl_options: Schema.optionalKey(WurflOptionsSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'chroot',
          'close_spread_time',
          'cluster_secret',
          'cpu_affinity',
          'cpu_maps',
          'cpu_policy',
          'cpu_set',
          'daemon',
          'debug_options',
          'default_path',
          'description',
          'device_atlas_options',
          'dns_accept_family',
          'environment_options',
          'expose_deprecated_directives',
          'expose_experimental_directives',
          'external_check',
          'fifty_one_degrees_options',
          'filter_api',
          'force_cfg_parser_pause',
          'gid',
          'grace',
          'group',
          'h1_accept_payload_with_any_method',
          'h1_case_adjust',
          'h1_case_adjust_file',
          'h1_do_not_close_on_insecure_transfer_encoding',
          'h2_workaround_bogus_websocket_clients',
          'hard_stop_after',
          'harden',
          'http_client_options',
          'http_err_codes',
          'http_fail_codes',
          'insecure_fork_wanted',
          'insecure_setuid_wanted',
          'jwt_options',
          'limited_quic',
          'localpeer',
          'log_send_hostname',
          'log_tag',
          'lua_options',
          'master-worker',
          'max_threads_per_group',
          'metadata',
          'mworker_max_reloads',
          'nbthread',
          'no_quic',
          'node',
          'numa_cpu_mapping',
          'ocsp_update_options',
          'performance_options',
          'pidfile',
          'pp2_never_send_local',
          'prealloc_fd',
          'runtime_apis',
          'set_dumpable',
          'set_var',
          'set_var_fmt',
          'setcap',
          'shm_stats_file',
          'shm_stats_file_max_objects',
          'ssl_options',
          'stats_calculate_max_counters',
          'stats_file',
          'stats_maxconn',
          'stats_timeout',
          'strict_limits',
          'thread_group_lines',
          'thread_groups',
          'tune_buffer_options',
          'tune_lua_options',
          'tune_options',
          'tune_quic_options',
          'tune_ssl_options',
          'tune_vars_options',
          'tune_zlib_options',
          'uid',
          'ulimit_n',
          'user',
          'warn_blocked_traffic_after',
          'wurfl_options',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'HAProxy global configuration' })
  .annotate({ identifier: 'global_base' })

export type GlobalBase = Schema.Schema.Type<typeof GlobalBaseSchema>

export const GlobalSchema = (() => {
  const M0 = GlobalBaseSchema
  const M1 = Schema.Struct({ log_target_list: Schema.optionalKey(LogTargetsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Frontend with all its children resources' })
  .annotate({ identifier: 'global' })

export type Global = Schema.Schema.Type<typeof GlobalSchema>

export const GroupSchema = Schema.Struct({
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:${}"]+$/)),
  users: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'HAProxy userlist group' })
  .annotate({ identifier: 'group' })

export type Group = Schema.Schema.Type<typeof GroupSchema>

export const GroupsSchema = Schema.Array(GroupSchema)
  .annotate({ description: 'HAProxy userlist groups array' })
  .annotate({ identifier: 'groups' })

export type Groups = Schema.Schema.Type<typeof GroupsSchema>

export const HealthSchema = Schema.Struct({
  haproxy: Schema.optionalKey(Schema.Literals(['up', 'down', 'unknown'])),
}).annotate({ identifier: 'health' })

export type Health = Schema.Schema.Type<typeof HealthSchema>

export const HealthCheckSchema = Schema.Struct({}).annotate({ identifier: 'health_check' })

export type HealthCheck = Schema.Schema.Type<typeof HealthCheckSchema>

export const HealthChecksSchema = Schema.Array(HealthCheckSchema).annotate({
  identifier: 'health_checks',
})

export type HealthChecks = Schema.Schema.Type<typeof HealthChecksSchema>

export const HealthcheckBaseSchema = Schema.Struct({
  httpchk_params: Schema.optionalKey(HttpchkParamsSchema),
  mysql_check_params: Schema.optionalKey(MysqlCheckParamsSchema),
  name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
  pgsql_check_params: Schema.optionalKey(PgsqlCheckParamsSchema),
  smtpchk_params: Schema.optionalKey(SmtpchkParamsSchema),
  type: Schema.optionalKey(
    Schema.Literals([
      'httpchk',
      'ldap-check',
      'mysql-check',
      'pgsql-check',
      'redis-check',
      'smtpchk',
      'spop-check',
      'ssl-hello-chk',
      'tcp-check',
    ]),
  ),
})
  .annotate({ description: "HealthCheck with all it's children resources" })
  .annotate({ identifier: 'healthcheck_base' })

export type HealthcheckBase = Schema.Schema.Type<typeof HealthcheckBaseSchema>

export const HealthcheckSchema = (() => {
  const M0 = HealthcheckBaseSchema
  const M1 = Schema.Struct({
    http_check_list: Schema.optionalKey(HttpChecksSchema),
    tcp_check_list: Schema.optionalKey(TcpChecksSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: "HealthCheck with all it's children resources" })
  .annotate({ identifier: 'healthcheck' })

export type Healthcheck = Schema.Schema.Type<typeof HealthcheckSchema>

export const HealthchecksSchema = Schema.Array(HealthcheckSchema)
  .annotate({ description: 'HAProxy healthchecks array' })
  .annotate({ identifier: 'healthchecks' })

export type Healthchecks = Schema.Schema.Type<typeof HealthchecksSchema>

export const HttpErrorsSectionSchema = Schema.StructWithRest(
  Schema.Struct({
    error_files: Schema.Array(ErrorfileSchema),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_]+$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['error_files', 'metadata', 'name'].includes(key)),
    ),
  )
  .annotate({
    description: 'A globally declared group of HTTP errors',
    jsonSchemaExamples: [
      {
        error_files: [
          { code: 400, name: '/etc/haproxy/errorfiles/site1/400.http' },
          { code: 404, name: '/etc/haproxy/errorfiles/site1/404.http' },
        ],
        name: 'website-1',
      },
    ],
  })
  .annotate({ identifier: 'http_errors_section' })

export type HttpErrorsSection = Schema.Schema.Type<typeof HttpErrorsSectionSchema>

export const HttpErrorsSectionsSchema = Schema.Array(HttpErrorsSectionSchema)
  .annotate({ description: 'An array of HAProxy http-error sections' })
  .annotate({ identifier: 'http_errors_sections' })

export type HttpErrorsSections = Schema.Schema.Type<typeof HttpErrorsSectionsSchema>

export const HttpHardeningSchema = Schema.Struct({
  all: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Enables or disables every hardening check.',
    }),
  ),
  all_delete: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Enables or disables every delete check.',
    }),
  ),
  all_reject: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Enables or disables every reject check.',
    }),
  ),
  delete_all_trailer_fields: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({ description: 'Deletes all trailer fields.' }),
  ),
  delete_underscore_in_header_name: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Deletes header fields whose name contains an underscore.',
    }),
  ),
  delete_underscore_in_trailer_name: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Deletes trailer fields whose name contains an underscore.',
    }),
  ),
  delete_unregistered_header_fields: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({ description: 'Deletes unregistered header fields.' }),
  ),
  delete_unregistered_trailer_fields: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Deletes unregistered trailer fields.',
    }),
  ),
  from: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)).annotate({
      description: 'Profile whose settings are copied when this profile is declared.',
    }),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)).annotate({
    description: 'Name of the HTTP hardening profile. The reserved name "auto" cannot be declared.',
  }),
  reject_content_length_leading_zero: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Rejects a Content-Length value with a leading zero.',
    }),
  ),
  reject_content_length_with_te: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Rejects a message carrying both Content-Length and Transfer-Encoding.',
    }),
  ),
  reject_ctl_in_header_trailer: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Rejects control characters in header or trailer values.',
    }),
  ),
  reject_duplicate_host_header: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({ description: 'Rejects duplicate Host headers.' }),
  ),
  reject_header_trailer_folding: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Rejects folded header or trailer lines.',
    }),
  ),
  reject_lowercase_method: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Rejects methods containing lowercase characters.',
    }),
  ),
  reject_underscore_in_header_name: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Rejects header names containing an underscore.',
    }),
  ),
  reject_underscore_in_trailer_name: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description: 'Rejects trailer names containing an underscore.',
    }),
  ),
})
  .annotate({ description: 'Defines a named HTTP hardening profile.' })
  .annotate({ identifier: 'http_hardening' })

export type HttpHardening = Schema.Schema.Type<typeof HttpHardeningSchema>

export const HttpHardeningsSchema = Schema.Array(HttpHardeningSchema)
  .annotate({ description: 'List of HTTP hardening profiles' })
  .annotate({ identifier: 'http_hardenings' })

export type HttpHardenings = Schema.Schema.Type<typeof HttpHardeningsSchema>

export const InfoSchema = Schema.Struct({
  api: Schema.optionalKey(
    Schema.Struct({
      build_date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).annotate({ description: 'HAProxy Dataplane API build date' }),
      ),
      version: Schema.optionalKey(
        Schema.String.annotate({ description: 'HAProxy Dataplane API version string' }),
      ),
    }),
  ),
  system: Schema.optionalKey(
    Schema.Struct({
      cpu_info: Schema.optionalKey(
        Schema.Struct({
          model: Schema.optionalKey(Schema.String),
          num_cpus: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: 'Number of logical CPUs' }),
          ),
        }),
      ),
      hostname: Schema.optionalKey(
        Schema.String.annotate({ description: 'Hostname where the HAProxy is running' }),
      ),
      mem_info: Schema.optionalKey(
        Schema.Struct({
          dataplaneapi_memory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          free_memory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          total_memory: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
      os_string: Schema.optionalKey(Schema.String.annotate({ description: 'OS string' })),
      time: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({
          description: 'Current time in milliseconds since Epoch.',
        }),
      ),
      uptime: Schema.optionalKey(
        Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
          description: 'System uptime',
        }),
      ),
    }),
  ),
})
  .annotate({
    description: 'General API, OS and hardware information',
    jsonSchemaExamples: [
      {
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
    ],
  })
  .annotate({ identifier: 'info' })

export type Info = Schema.Schema.Type<typeof InfoSchema>

export const LogForwardBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    'assume-rfc6587-ntf': Schema.optionalKey(Schema.Boolean),
    backlog: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    'dont-parse-log': Schema.optionalKey(Schema.Boolean),
    host: Schema.optionalKey(
      Schema.Literals(['append', 'fill', 'keep', 'replace']).annotate({
        description: 'How the host field is handled when forwarding logs',
      }),
    ),
    maxconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
    timeout_client: Schema.optionalKey(
      Schema.NullOr(
        Schema.Number.check(
          Schema.isInt(),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(2147483647),
        ),
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'assume-rfc6587-ntf',
          'backlog',
          'dont-parse-log',
          'host',
          'maxconn',
          'metadata',
          'name',
          'timeout_client',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'HAProxy log forward configuration' })
  .annotate({ identifier: 'log_forward_base' })

export type LogForwardBase = Schema.Schema.Type<typeof LogForwardBaseSchema>

export const LogForwardSchema = (() => {
  const M0 = LogForwardBaseSchema
  const M1 = Schema.Struct({
    binds: Schema.optionalKey(Schema.Record(Schema.String, BindSchema)),
    dgram_binds: Schema.optionalKey(Schema.Record(Schema.String, DgramBindSchema)),
    log_target_list: Schema.optionalKey(LogTargetsSchema),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'LogForward with all its children resources' })
  .annotate({ identifier: 'log_forward' })

export type LogForward = Schema.Schema.Type<typeof LogForwardSchema>

export const LogForwardsSchema = Schema.Array(LogForwardSchema)
  .annotate({ description: 'HAProxy log forwards array' })
  .annotate({ identifier: 'log_forwards' })

export type LogForwards = Schema.Schema.Type<typeof LogForwardsSchema>

export const LogProfileStepSchema = Schema.Struct({
  drop: Schema.optionalKey(
    Schema.Literals(['enabled', 'disabled']).annotate({
      description: 'If enabled, no log shall be emitted for the given step.',
    }),
  ),
  format: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Override "log-format" or "error-log-format" strings depending on the step.',
    }),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  sd: Schema.optionalKey(
    Schema.String.annotate({ description: 'Override the "log-format-sd" string.' }),
  ),
  step: Schema.Literals([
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
  ]).annotate({ description: 'Logging step name.' }),
})
  .annotate({ description: 'Defines what to log for a given step.' })
  .annotate({ identifier: 'log_profile_step' })

export type LogProfileStep = Schema.Schema.Type<typeof LogProfileStepSchema>

export const LogProfileStepsSchema = Schema.Array(LogProfileStepSchema)
  .annotate({ description: 'List of steps where to override the logging.' })
  .annotate({ identifier: 'log_profile_steps' })

export type LogProfileSteps = Schema.Schema.Type<typeof LogProfileStepsSchema>

export const LogProfileSchema = Schema.Struct({
  log_tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Override syslog log tag set by other "log-tag" directives.',
    }),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Name of the logging profile.' }),
  steps: Schema.optionalKey(LogProfileStepsSchema),
})
  .annotate({ description: 'Defines a logging profile for one or more steps.' })
  .annotate({ identifier: 'log_profile' })

export type LogProfile = Schema.Schema.Type<typeof LogProfileSchema>

export const LogProfilesSchema = Schema.Array(LogProfileSchema)
  .annotate({ description: 'List of Logging Profiles' })
  .annotate({ identifier: 'log_profiles' })

export type LogProfiles = Schema.Schema.Type<typeof LogProfilesSchema>

export const LoggersSectionBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['metadata', 'name'].includes(key)),
    ),
  )
  .annotate({
    description:
      'A named group of log targets. It is referenced by name from the log\ntargets of other sections and from the do-log action.\n',
  })
  .annotate({ identifier: 'loggers_section_base' })

export type LoggersSectionBase = Schema.Schema.Type<typeof LoggersSectionBaseSchema>

export const LoggersSectionSchema = (() => {
  const M0 = LoggersSectionBaseSchema
  const M1 = Schema.Struct({ log_target_list: Schema.optionalKey(LogTargetsSchema) })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Loggers section with all its children resources' })
  .annotate({ identifier: 'loggers_section' })

export type LoggersSection = Schema.Schema.Type<typeof LoggersSectionSchema>

export const LoggersSectionsSchema = Schema.Array(LoggersSectionSchema)
  .annotate({ description: 'HAProxy loggers sections array' })
  .annotate({ identifier: 'loggers_sections' })

export type LoggersSections = Schema.Schema.Type<typeof LoggersSectionsSchema>

export const MailerEntrySchema = Schema.Struct({
  address: Schema.String.check(Schema.isPattern(/^\S+$/)),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_${}"]+$/)),
  port: Schema.Number.check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(65535),
  ),
})
  .annotate({ description: 'Mailer entry of a Mailers section' })
  .annotate({ identifier: 'mailer_entry' })

export type MailerEntry = Schema.Schema.Type<typeof MailerEntrySchema>

export const MailerEntriesSchema = Schema.Array(MailerEntrySchema)
  .annotate({ description: 'HAProxy mailer entries' })
  .annotate({ identifier: 'mailer_entries' })

export type MailerEntries = Schema.Schema.Type<typeof MailerEntriesSchema>

export const MailersSectionBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_]+$/)),
    timeout: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { description: 'Timeout to send an email in milliseconds' },
      ),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['metadata', 'name', 'timeout'].includes(key)),
    ),
  )
  .annotate({ description: 'A list of SMTP servers used by HAProxy to send emails.' })
  .annotate({ identifier: 'mailers_section_base' })

export type MailersSectionBase = Schema.Schema.Type<typeof MailersSectionBaseSchema>

export const MailersSectionSchema = (() => {
  const M0 = MailersSectionBaseSchema
  const M1 = Schema.Struct({
    mailer_entries: Schema.optionalKey(Schema.Record(Schema.String, MailerEntrySchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'MailersSection with all its children resources' })
  .annotate({ identifier: 'mailers_section' })

export type MailersSection = Schema.Schema.Type<typeof MailersSectionSchema>

export const MailersSectionsSchema = Schema.Array(MailersSectionSchema)
  .annotate({ description: 'HAProxy mailers_section array' })
  .annotate({ identifier: 'mailers_sections' })

export type MailersSections = Schema.Schema.Type<typeof MailersSectionsSchema>

export const MapSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  file: Schema.optionalKey(Schema.String),
  id: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'File size in bytes.',
    }),
  ),
  storage_name: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'Map File' })
  .annotate({ identifier: 'map' })

export type Map = Schema.Schema.Type<typeof MapSchema>

export const MapEntrySchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'One Map Entry' })
  .annotate({ identifier: 'map_entry' })

export type MapEntry = Schema.Schema.Type<typeof MapEntrySchema>

export const MapEntriesSchema = Schema.Array(MapEntrySchema)
  .annotate({ description: 'Entries of one runtime map' })
  .annotate({ identifier: 'map_entries' })

export type MapEntries = Schema.Schema.Type<typeof MapEntriesSchema>

export const MapsSchema = Schema.Array(MapSchema)
  .annotate({ description: 'Array of runtime map files' })
  .annotate({ identifier: 'maps' })

export type Maps = Schema.Schema.Type<typeof MapsSchema>

export const NameserverSchema = Schema.Struct({
  address: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:${}"]+$/)),
  port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
})
  .annotate({
    description: 'Nameserver used in Runtime DNS configuration',
    jsonSchemaExamples: [{ address: '10.0.0.1', name: 'ns1', port: 53 }],
  })
  .annotate({ identifier: 'nameserver' })

export type Nameserver = Schema.Schema.Type<typeof NameserverSchema>

export const NameserversSchema = Schema.Array(NameserverSchema)
  .annotate({ description: 'Nameservers array' })
  .annotate({ identifier: 'nameservers' })

export type Nameservers = Schema.Schema.Type<typeof NameserversSchema>

export const NativeStatStatsSchema = Schema.Struct({
  act: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  addr: Schema.optionalKey(Schema.String),
  agent_code: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  agent_desc: Schema.optionalKey(Schema.String),
  agent_duration: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  agent_fall: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  agent_health: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  agent_rise: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  agent_status: Schema.optionalKey(
    Schema.Literals(['UNK', 'INI', 'SOCKERR', 'L4OK', 'L4TOUT', 'L4CON', 'L7OK', 'L7STS']),
  ),
  algo: Schema.optionalKey(Schema.String),
  bck: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  bin: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  bout: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  check_code: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  check_desc: Schema.optionalKey(Schema.String),
  check_duration: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  check_fall: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  check_health: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  check_rise: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  check_status: Schema.optionalKey(
    Schema.Literals([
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
    ]),
  ),
  chkdown: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  chkfail: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  cli_abrt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  comp_byp: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  comp_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  comp_out: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  comp_rsp: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  conn_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  conn_rate_max: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  conn_tot: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  cookie: Schema.optionalKey(Schema.String),
  ctime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dcon: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  downtime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dreq: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dresp: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  econ: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ereq: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  eresp: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  hanafail: Schema.optionalKey(Schema.String),
  hrsp_1xx: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  hrsp_2xx: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  hrsp_3xx: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  hrsp_4xx: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  hrsp_5xx: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  hrsp_other: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  iid: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  intercepted: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  last_agt: Schema.optionalKey(Schema.NullOr(Schema.String)),
  last_chk: Schema.optionalKey(Schema.NullOr(Schema.String)),
  lastchg: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  lastsess: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  lbtot: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  mode: Schema.optionalKey(Schema.Literals(['tcp', 'http', 'health', 'unknown'])),
  pid: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  qcur: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  qlimit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  qmax: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  qtime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  rate_lim: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  rate_max: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  req_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  req_rate_max: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  req_tot: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  rtime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  scur: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sid: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  slim: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  smax: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  srv_abrt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  status: Schema.optionalKey(Schema.Literals(['UP', 'DOWN', 'NOLB', 'MAINT', 'no check'])),
  stot: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  throttle: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  tracked: Schema.optionalKey(Schema.String),
  ttime: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  wredis: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  wretr: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})
  .annotate({
    jsonSchemaExamples: [
      {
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
    ],
  })
  .annotate({ identifier: 'native_stat_stats' })

export type NativeStatStats = Schema.Schema.Type<typeof NativeStatStatsSchema>

export const NativeStatSchema = Schema.Struct({
  backend_name: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(Schema.String),
  stats: Schema.optionalKey(NativeStatStatsSchema),
  type: Schema.optionalKey(Schema.Literals(['backend', 'server', 'frontend'])),
})
  .annotate({ description: 'Current stats for one object.' })
  .annotate({ identifier: 'native_stat' })

export type NativeStat = Schema.Schema.Type<typeof NativeStatSchema>

export const NativeStatsSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
  runtimeAPI: Schema.optionalKey(Schema.String),
  stats: Schema.optionalKey(Schema.Array(NativeStatSchema)),
})
  .annotate({ description: 'HAProxy stats array' })
  .annotate({ identifier: 'native_stats' })

export type NativeStats = Schema.Schema.Type<typeof NativeStatsSchema>

export const PeerEntrySchema = Schema.Struct({
  address: Schema.String.check(Schema.isPattern(/^[^\s]+$/)),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:${}"]+$/)),
  port: Schema.NullOr(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(65535),
    ),
  ),
  shard: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: 'Peer Entry from peers table' })
  .annotate({ identifier: 'peer_entry' })

export type PeerEntry = Schema.Schema.Type<typeof PeerEntrySchema>

export const PeerEntriesSchema = Schema.Array(PeerEntrySchema)
  .annotate({ description: 'HAProxy peer entries array' })
  .annotate({ identifier: 'peer_entries' })

export type PeerEntries = Schema.Schema.Type<typeof PeerEntriesSchema>

export const PeerSectionBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    default_bind: Schema.optionalKey(DefaultBindSchema),
    default_server: Schema.optionalKey(DefaultServerSchema),
    disabled: Schema.optionalKey(Schema.Boolean),
    enabled: Schema.optionalKey(Schema.Boolean),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
    shards: Schema.optionalKey(
      Schema.Number.check(Schema.isInt()).annotate({
        description:
          'In some configurations, one would like to distribute the stick-table contents\nto some peers in place of sending all the stick-table contents to each peer\ndeclared in the "peers" section. In such cases, "shards" specifies the\nnumber of peer involved in this stick-table contents distribution.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'default_bind',
          'default_server',
          'disabled',
          'enabled',
          'metadata',
          'name',
          'shards',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'HAProxy peer_section configuration' })
  .annotate({ identifier: 'peer_section_base' })

export type PeerSectionBase = Schema.Schema.Type<typeof PeerSectionBaseSchema>

export const TableSchema = Schema.Struct({
  expire: Schema.optionalKey(
    Schema.NullOr(Schema.String.check(Schema.isPattern(/^\d+(ms|s|m|h|d)?$/))),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String,
  no_purge: Schema.optionalKey(Schema.Boolean),
  recv_only: Schema.optionalKey(Schema.Boolean),
  size: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d+(k|K|m|M|g|G)?$/))),
  store: Schema.optionalKey(Schema.String),
  type: Schema.optionalKey(Schema.Literals(['ip', 'integer', 'string', 'binary'])),
  type_len: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  write_to: Schema.optionalKey(Schema.NullOr(Schema.String)),
}).annotate({ identifier: 'table' })

export type Table = Schema.Schema.Type<typeof TableSchema>

export const PeerSectionSchema = (() => {
  const M0 = PeerSectionBaseSchema
  const M1 = Schema.Struct({
    binds: Schema.optionalKey(Schema.Record(Schema.String, BindSchema)),
    log_target_list: Schema.optionalKey(LogTargetsSchema),
    peer_entries: Schema.optionalKey(Schema.Record(Schema.String, PeerEntrySchema)),
    servers: Schema.optionalKey(Schema.Record(Schema.String, ServerSchema)),
    tables: Schema.optionalKey(Schema.Record(Schema.String, TableSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Peer Section with all its children resources' })
  .annotate({ identifier: 'peer_section' })

export type PeerSection = Schema.Schema.Type<typeof PeerSectionSchema>

export const PeerSectionsSchema = Schema.Array(PeerSectionSchema)
  .annotate({ description: 'HAProxy peer_section array' })
  .annotate({ identifier: 'peer_sections' })

export type PeerSections = Schema.Schema.Type<typeof PeerSectionsSchema>

export const ProcessInfoItemSchema = Schema.Struct({
  active_peers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  busy_polling: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  bytes_out_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  compress_bps_in: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  compress_bps_out: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  compress_bps_rate_lim: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  conn_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  conn_rate_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  connected_peers: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  cum_conns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  cum_req: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  cum_ssl_conns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  curr_conns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  curr_ssl_conns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  dropped_logs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  failed_resolutions: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  hard_max_conn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  idle_pct: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  jobs: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  listeners: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_conn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_conn_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_pipes: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_sess_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_sock: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_ssl_conns: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_ssl_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  max_zlib_mem_usage: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  mem_max_mb: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  nbthread: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of threads',
    }),
  ),
  node: Schema.optionalKey(Schema.String),
  pid: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Process id of the replying worker process',
    }),
  ),
  pipes_free: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  pipes_used: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  pool_alloc_mb: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  pool_failed: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  pool_used_mb: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  process_num: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ description: 'Process number' }),
  ),
  processes: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'Number of spawned processes',
    }),
  ),
  release_date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ description: 'HAProxy version release date' }),
  ),
  run_queue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sess_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sess_rate_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ssl_backend_key_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ssl_backend_max_key_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ssl_cache_lookups: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ssl_cache_misses: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ssl_frontend_key_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ssl_frontend_max_key_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ssl_frontend_session_reuse: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())),
  ),
  ssl_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ssl_rate_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  stopping: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  tasks: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  total_bytes_out: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ulimit_n: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  unstoppable: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  uptime: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'HAProxy uptime in s',
    }),
  ),
  version: Schema.optionalKey(Schema.String.annotate({ description: 'HAProxy version string' })),
  zlib_mem_usage: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
}).annotate({ identifier: 'process_info_item' })

export type ProcessInfoItem = Schema.Schema.Type<typeof ProcessInfoItemSchema>

export const ProcessInfoSchema = Schema.Struct({
  error: Schema.optionalKey(Schema.String),
  info: Schema.optionalKey(ProcessInfoItemSchema),
  runtimeAPI: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'General HAProxy process information' })
  .annotate({ identifier: 'process_info' })

export type ProcessInfo = Schema.Schema.Type<typeof ProcessInfoSchema>

export const ProfilingSchema = Schema.Struct({
  memory: Schema.optionalKey(
    Schema.Literals(['on', 'off']).annotate({
      description:
        'Memory usage profiling mode ("set profiling memory {on|off}"). Reported as "off" when HAProxy was built without USE_MEMORY_PROFILING.',
    }),
  ),
  tasks: Schema.optionalKey(
    Schema.Literals(['on', 'off', 'auto']).annotate({
      description: 'Per-task CPU profiling mode ("set profiling tasks {on|auto|off}").',
    }),
  ),
  tasks_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether per-task CPU profiling is currently collecting data. True for "on", and for "auto" once HAProxy has automatically enabled it.',
      readOnly: true,
    }),
  ),
})
  .annotate({
    description: 'HAProxy runtime profiling state, as reported by "show profiling status".',
  })
  .annotate({ identifier: 'profiling' })

export type Profiling = Schema.Schema.Type<typeof ProfilingSchema>

export const ReloadSchema = Schema.Struct({
  id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^\d{4}-\d{2}-\d{2}-\d+$/))),
  reload_timestamp: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  response: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.Literals(['failed', 'in_progress', 'succeeded'])),
})
  .annotate({
    description: 'HAProxy reload',
    jsonSchemaExamples: [{ id: '2019-01-03-44', status: 'in_progress' }],
  })
  .annotate({ identifier: 'reload' })

export type Reload = Schema.Schema.Type<typeof ReloadSchema>

export const ReloadsSchema = Schema.Array(ReloadSchema)
  .annotate({ description: 'HAProxy reloads array' })
  .annotate({ identifier: 'reloads' })

export type Reloads = Schema.Schema.Type<typeof ReloadsSchema>

export const ResolverBaseSchema = Schema.Struct({
  accepted_payload_size: Schema.optionalKey(
    Schema.Number.check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(512),
      Schema.isLessThanOrEqualTo(8192),
    ),
  ),
  hold_nx: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  hold_obsolete: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  hold_other: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  hold_refused: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  hold_timeout: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  hold_valid: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
  'parse-resolv-conf': Schema.optionalKey(Schema.Boolean),
  resolve_retries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
  ),
  timeout_resolve: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  timeout_retry: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
})
  .annotate({ description: 'Runtime DNS configuration' })
  .annotate({ identifier: 'resolver_base' })

export type ResolverBase = Schema.Schema.Type<typeof ResolverBaseSchema>

export const ResolverSchema = (() => {
  const M0 = ResolverBaseSchema
  const M1 = Schema.Struct({
    nameservers: Schema.optionalKey(Schema.Record(Schema.String, NameserverSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Resolver with all its children resources' })
  .annotate({ identifier: 'resolver' })

export type Resolver = Schema.Schema.Type<typeof ResolverSchema>

export const ResolversSchema = Schema.Array(ResolverSchema)
  .annotate({ description: 'HAProxy resolvers array' })
  .annotate({ identifier: 'resolvers' })

export type Resolvers = Schema.Schema.Type<typeof ResolversSchema>

export const RingBaseSchema = Schema.StructWithRest(
  Schema.Struct({
    backing_file: Schema.optionalKey(
      Schema.String.annotate({ description: 'Optional file used to persist the ring buffer' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The description is an optional description string of the ring',
      }),
    ),
    format: Schema.optionalKey(
      Schema.Literals([
        'iso',
        'local',
        'raw',
        'rfc3164',
        'rfc5424',
        'short',
        'priority',
        'timed',
      ]).annotate({ description: 'Format used to store events into the ring buffer' }),
    ),
    maxlen: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
        description: 'The maximum length of an event message stored into the ring',
      }),
    ),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
    size: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))).annotate(
        { description: 'Optional size in bytes for the ring-buffer' },
      ),
    ),
    timeout_connect: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
    timeout_server: Schema.optionalKey(
      Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) =>
        [
          'backing_file',
          'description',
          'format',
          'maxlen',
          'metadata',
          'name',
          'size',
          'timeout_connect',
          'timeout_server',
        ].includes(key),
      ),
    ),
  )
  .annotate({ description: 'HAProxy ring configuration' })
  .annotate({ identifier: 'ring_base' })

export type RingBase = Schema.Schema.Type<typeof RingBaseSchema>

export const RingSchema = (() => {
  const M0 = RingBaseSchema
  const M1 = Schema.Struct({
    servers: Schema.optionalKey(Schema.Record(Schema.String, ServerSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Ring with all its children resources' })
  .annotate({ identifier: 'ring' })

export type Ring = Schema.Schema.Type<typeof RingSchema>

export const RingsSchema = Schema.Array(RingSchema)
  .annotate({ description: 'HAProxy rings array' })
  .annotate({ identifier: 'rings' })

export type Rings = Schema.Schema.Type<typeof RingsSchema>

export const RuntimeAddServerSchema = Schema.Struct({
  address: Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[^\s]+$/)).annotate({ readOnly: true }),
  ),
  'agent-addr': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  'agent-check': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'agent-inter': Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  'agent-port': Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  'agent-send': Schema.optionalKey(Schema.String),
  allow_0rtt: Schema.optionalKey(Schema.Boolean),
  alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  backup: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  check: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'check-send-proxy': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'check-sni': Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  'check-ssl': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  check_alpn: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  check_proto: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  check_via_socks4: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  ciphers: Schema.optionalKey(Schema.String),
  ciphersuites: Schema.optionalKey(Schema.String),
  crl_file: Schema.optionalKey(Schema.String),
  downinter: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  error_limit: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  fall: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  fastinter: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  force_sslv3: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  force_tlsv10: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  force_tlsv11: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  force_tlsv12: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  force_tlsv13: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  health_check_address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  health_check_port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  inter: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  maintenance: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  maxconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  maxqueue: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  minconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  no_sslv3: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  no_tlsv10: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  no_tlsv11: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  no_tlsv12: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  no_tlsv13: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  npn: Schema.optionalKey(Schema.String),
  observe: Schema.optionalKey(Schema.Literals(['layer4', 'layer7'])),
  'on-error': Schema.optionalKey(
    Schema.Literals(['fastinter', 'fail-check', 'sudden-death', 'mark-down']),
  ),
  'on-marked-down': Schema.optionalKey(Schema.Literal('shutdown-sessions')),
  'on-marked-up': Schema.optionalKey(Schema.Literal('shutdown-backup-sessions')),
  pool_low_conn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  pool_max_conn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  pool_purge_delay: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ).annotate({ readOnly: true }),
  ),
  proto: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  'proxy-v2-options': Schema.optionalKey(
    Schema.Array(
      Schema.Literals([
        'authority',
        'cert-cn',
        'cert-key',
        'cert-sig',
        'crc32c',
        'ssl',
        'ssl-cipher',
        'unique-id',
      ]),
    ),
  ),
  rise: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  'send-proxy': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'send-proxy-v2': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  send_proxy_v2_ssl: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  send_proxy_v2_ssl_cn: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  slowstart: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0))),
  ),
  sni: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  source: Schema.optionalKey(Schema.String),
  ssl: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  ssl_cafile: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  ssl_certificate: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  ssl_max_ver: Schema.optionalKey(
    Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
  ),
  ssl_min_ver: Schema.optionalKey(
    Schema.Literals(['SSLv3', 'TLSv1.0', 'TLSv1.1', 'TLSv1.2', 'TLSv1.3']),
  ),
  ssl_reuse: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  tfo: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  tls_tickets: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  track: Schema.optionalKey(Schema.String),
  verify: Schema.optionalKey(Schema.Literals(['none', 'required'])),
  verifyhost: Schema.optionalKey(Schema.String),
  weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  ws: Schema.optionalKey(Schema.Literals(['auto', 'h1', 'h2'])),
})
  .annotate({
    description: "Settable properties when adding a new server using HAProxy's runtime.",
  })
  .annotate({ identifier: 'runtime_add_server' })

export type RuntimeAddServer = Schema.Schema.Type<typeof RuntimeAddServerSchema>

export const RuntimeServerSchema = Schema.Struct({
  address: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  admin_state: Schema.optionalKey(Schema.Literals(['ready', 'maint', 'drain'])),
  agent_addr: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  agent_port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ).annotate({ readOnly: true }),
  ),
  agent_state: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  backend_forced_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  backend_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  backend_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  check_addr: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  check_health: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  check_port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(0),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ).annotate({ readOnly: true }),
  ),
  check_result: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  check_state: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  check_status: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  forced_id: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  fqdn: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  iweight: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  last_time_change: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  operational_state: Schema.optionalKey(Schema.Literals(['up', 'down', 'stopping'])),
  port: Schema.optionalKey(
    Schema.NullOr(
      Schema.Number.check(
        Schema.isInt(),
        Schema.isGreaterThanOrEqualTo(1),
        Schema.isLessThanOrEqualTo(65535),
      ),
    ),
  ),
  srvrecord: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  use_ssl: Schema.optionalKey(Schema.Boolean.annotate({ readOnly: true })),
  uweight: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({ readOnly: true }),
  ),
  weight: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})
  .annotate({
    description: 'Runtime transient server properties',
    jsonSchemaExamples: [
      {
        address: '127.0.0.5',
        admin_state: 'ready',
        operational_state: 'up',
        port: 80,
        server_id: 1,
        server_name: 'web_server',
      },
    ],
  })
  .annotate({ identifier: 'runtime_server' })

export type RuntimeServer = Schema.Schema.Type<typeof RuntimeServerSchema>

export const RuntimeServersSchema = Schema.Array(RuntimeServerSchema)
  .annotate({ description: 'HAProxy runtime servers array' })
  .annotate({ identifier: 'runtime_servers' })

export type RuntimeServers = Schema.Schema.Type<typeof RuntimeServersSchema>

export const ServerTemplatesSchema = Schema.Array(ServerTemplateSchema)
  .annotate({ description: 'HAProxy backend server templates array' })
  .annotate({ identifier: 'server_templates' })

export type ServerTemplates = Schema.Schema.Type<typeof ServerTemplatesSchema>

export const ServersSchema = Schema.Array(ServerSchema)
  .annotate({ description: 'HAProxy backend servers array' })
  .annotate({ identifier: 'servers' })

export type Servers = Schema.Schema.Type<typeof ServersSchema>

export const SiteSchema = Schema.StructWithRest(
  Schema.Struct({
    farms: Schema.optionalKey(
      Schema.Array(
        Schema.Struct({
          balance: Schema.optionalKey(BalanceSchema),
          cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
          cond_test: Schema.optionalKey(Schema.String),
          forwardfor: Schema.optionalKey(ForwardforSchema),
          mode: Schema.optionalKey(Schema.Literals(['http', 'tcp'])),
          name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
          servers: Schema.optionalKey(Schema.Array(ServerSchema)),
          use_as: Schema.Literals(['default', 'conditional']),
        }),
      ),
    ),
    name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
    service: Schema.optionalKey(
      Schema.Struct({
        http_connection_mode: Schema.optionalKey(
          Schema.Literals([
            'http-tunnel',
            'httpclose',
            'forced-close',
            'http-server-close',
            'http-keep-alive',
          ]),
        ),
        listeners: Schema.optionalKey(Schema.Array(BindSchema)),
        maxconn: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
        mode: Schema.optionalKey(Schema.Literals(['http', 'tcp'])),
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['farms', 'name', 'service'].includes(key)),
    ),
  )
  .annotate({
    description:
      'Site configuration. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
    jsonSchemaExamples: [
      {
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
    ],
  })
  .annotate({ identifier: 'site' })

export type Site = Schema.Schema.Type<typeof SiteSchema>

export const SitesSchema = Schema.Array(SiteSchema)
  .annotate({
    description:
      'Sites array. Sites are considered as one service and all farms connected to that service.\nFarms are connected to service using use-backend and default_backend directives. Sites let you\nconfigure simple HAProxy configurations, for more advanced options use /haproxy/configuration\nendpoints.\n',
  })
  .annotate({ identifier: 'sites' })

export type Sites = Schema.Schema.Type<typeof SitesSchema>

export const SpoeAgentSchema = Schema.Struct({
  async: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'continue-on-error': Schema.optionalKey(Schema.Literal('enabled')),
  'dontlog-normal': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'engine-name': Schema.optionalKey(Schema.String),
  'force-set-var': Schema.optionalKey(Schema.Literal('enabled')),
  groups: Schema.optionalKey(Schema.String),
  hello_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  idle_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  log: Schema.optionalKey(LogTargetsSchema),
  'max-frame-size': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  'max-waiting-frames': Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  maxconnrate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  maxerrrate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  messages: Schema.optionalKey(Schema.String),
  name: Schema.String,
  'option_set-on-error': Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
  ),
  'option_set-process-time': Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
  ),
  'option_set-total-time': Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
  ),
  'option_var-prefix': Schema.optionalKey(
    Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.]+$/)),
  ),
  pipelining: Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  processing_timeout: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  'register-var-names': Schema.optionalKey(Schema.String),
  'send-frag-payload': Schema.optionalKey(Schema.Literals(['enabled', 'disabled'])),
  'use-backend': Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'SPOE agent configuration' })
  .annotate({ identifier: 'spoe_agent' })

export type SpoeAgent = Schema.Schema.Type<typeof SpoeAgentSchema>

export const SpoeAgentsSchema = Schema.Array(SpoeAgentSchema)
  .annotate({ description: 'SPOE Agents of one scope in SPOE file' })
  .annotate({ identifier: 'spoe_agents' })

export type SpoeAgents = Schema.Schema.Type<typeof SpoeAgentsSchema>

export const SpoeFilesSchema = Schema.Array(Schema.String)
  .annotate({ description: 'SPOE files' })
  .annotate({ identifier: 'spoe_files' })

export type SpoeFiles = Schema.Schema.Type<typeof SpoeFilesSchema>

export const SpoeGroupSchema = Schema.Struct({
  messages: Schema.optionalKey(Schema.String),
  name: Schema.String,
})
  .annotate({ description: 'SPOE group section configuration' })
  .annotate({ identifier: 'spoe_group' })

export type SpoeGroup = Schema.Schema.Type<typeof SpoeGroupSchema>

export const SpoeGroupsSchema = Schema.Array(SpoeGroupSchema)
  .annotate({ description: 'SPOE Groups of one scope in SPOE file' })
  .annotate({ identifier: 'spoe_groups' })

export type SpoeGroups = Schema.Schema.Type<typeof SpoeGroupsSchema>

export const SpoeMessageSchema = Schema.Struct({
  acl: Schema.optionalKey(AclsSchema),
  args: Schema.optionalKey(Schema.String),
  event: Schema.optionalKey(
    Schema.Struct({
      cond: Schema.optionalKey(Schema.Literals(['if', 'unless'])),
      cond_test: Schema.optionalKey(Schema.String),
      name: Schema.Literals([
        'on-backend-http-request',
        'on-backend-tcp-request',
        'on-client-session',
        'on-frontend-http-request',
        'on-frontend-tcp-request',
        'on-http-response',
        'on-server-session',
        'on-tcp-response',
      ]),
    }),
  ),
  name: Schema.String,
})
  .annotate({ description: 'SPOE message section configuration' })
  .annotate({ identifier: 'spoe_message' })

export type SpoeMessage = Schema.Schema.Type<typeof SpoeMessageSchema>

export const SpoeMessagesSchema = Schema.Array(SpoeMessageSchema)
  .annotate({ description: 'SPOE Messages of one scope in SPOE file' })
  .annotate({ identifier: 'spoe_messages' })

export type SpoeMessages = Schema.Schema.Type<typeof SpoeMessagesSchema>

export const SpoeScopeSchema = Schema.String.annotate({ description: 'SPOE scope name' }).annotate({
  identifier: 'spoe_scope',
})

export type SpoeScope = Schema.Schema.Type<typeof SpoeScopeSchema>

export const SpoeScopesSchema = Schema.Array(SpoeScopeSchema)
  .annotate({ description: 'All SPOE Scopes' })
  .annotate({ identifier: 'spoe_scopes' })

export type SpoeScopes = Schema.Schema.Type<typeof SpoeScopesSchema>

export const SpoeTransactionSchema = Schema.Struct({
  _version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  status: Schema.optionalKey(Schema.Literals(['failed', 'in_progress', 'success'])),
})
  .annotate({
    description: 'SPOE configuration transaction',
    jsonSchemaExamples: [
      { _version: 2, id: '273e3385-2d0c-4fb1-aa27-93cbb31ff203', status: 'in_progress' },
    ],
  })
  .annotate({ identifier: 'spoe_transaction' })

export type SpoeTransaction = Schema.Schema.Type<typeof SpoeTransactionSchema>

export const SpoeTransactionsSchema = Schema.Array(SpoeTransactionSchema)
  .annotate({ description: 'SPOE Configuration transactions array' })
  .annotate({ identifier: 'spoe_transactions' })

export type SpoeTransactions = Schema.Schema.Type<typeof SpoeTransactionsSchema>

export const SslCaFileSchema = Schema.Struct({
  count: Schema.optionalKey(Schema.String),
  file: Schema.optionalKey(Schema.String),
  storage_name: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'A file containing one or more SSL/TLS certificates and keys' })
  .annotate({ identifier: 'ssl_ca_file' })

export type SslCaFile = Schema.Schema.Type<typeof SslCaFileSchema>

export const SslCaFilesSchema = Schema.Array(SslCaFileSchema)
  .annotate({ description: 'Array of SSL CA files' })
  .annotate({ identifier: 'ssl_ca_files' })

export type SslCaFiles = Schema.Schema.Type<typeof SslCaFilesSchema>

export const SslCertificateSchema = Schema.Struct({
  algorithm: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  authority_key_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  chain_issuer: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  chain_subject: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  description: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  domains: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  file: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  ip_addresses: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  issuers: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  not_after: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  not_before: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ readOnly: true }),
  ),
  serial: Schema.optionalKey(Schema.String),
  sha1_finger_print: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  sha256_finger_print: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'File size in bytes.',
      readOnly: true,
    }),
  ),
  status: Schema.optionalKey(
    Schema.String.annotate({ description: 'Only set when using the runtime API.', readOnly: true }),
  ),
  storage_name: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  subject: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  subject_alternative_names: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
  subject_key_id: Schema.optionalKey(Schema.String.annotate({ readOnly: true })),
})
  .annotate({ description: 'A file containing one or more SSL/TLS certificates and keys' })
  .annotate({ identifier: 'ssl_certificate' })

export type SslCertificate = Schema.Schema.Type<typeof SslCertificateSchema>

export const SslCertificateIdSchema = Schema.Struct({
  certificate_id: Schema.optionalKey(
    Schema.Struct({
      hash_algorithm: Schema.optionalKey(Schema.String),
      issuer_key_hash: Schema.optionalKey(Schema.String),
      issuer_name_hash: Schema.optionalKey(Schema.String),
      serial_number: Schema.optionalKey(Schema.String),
    }),
  ),
  certificate_id_key: Schema.optionalKey(Schema.String),
  certificate_path: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'SSL Certificate ID' })
  .annotate({ identifier: 'ssl_certificate_id' })

export type SslCertificateId = Schema.Schema.Type<typeof SslCertificateIdSchema>

export const SslCertificatesSchema = Schema.Array(SslCertificateSchema)
  .annotate({ description: 'Array of ssl certificate files' })
  .annotate({ identifier: 'ssl_certificates' })

export type SslCertificates = Schema.Schema.Type<typeof SslCertificatesSchema>

export const SslCrlSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  file: Schema.optionalKey(Schema.String),
  storage_name: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'A file containing one or more SSL/TLS CRLs' })
  .annotate({ identifier: 'ssl_crl' })

export type SslCrl = Schema.Schema.Type<typeof SslCrlSchema>

export const SslCrlEntrySchema = Schema.Struct({
  issuer: Schema.optionalKey(Schema.String),
  last_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  next_update: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  revoked_certificates: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        revocation_date: Schema.optionalKey(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        serial_number: Schema.optionalKey(Schema.String),
      }),
    ),
  ),
  signature_algorithm: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(Schema.String),
  storage_name: Schema.optionalKey(Schema.String),
  version: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'A certificate revocation list entry.' })
  .annotate({ identifier: 'ssl_crl_entry' })

export type SslCrlEntry = Schema.Schema.Type<typeof SslCrlEntrySchema>

export const SslCrlEntriesSchema = Schema.Array(SslCrlEntrySchema).annotate({
  identifier: 'ssl_crl_entries',
})

export type SslCrlEntries = Schema.Schema.Type<typeof SslCrlEntriesSchema>

export const SslCrlsSchema = Schema.Array(SslCrlSchema)
  .annotate({ description: 'Array of ssl crl files' })
  .annotate({ identifier: 'ssl_crls' })

export type SslCrls = Schema.Schema.Type<typeof SslCrlsSchema>

export const SslCrtListSchema = Schema.Struct({ file: Schema.optionalKey(Schema.String) })
  .annotate({ description: 'SSL Crt List file' })
  .annotate({ identifier: 'ssl_crt_list' })

export type SslCrtList = Schema.Schema.Type<typeof SslCrtListSchema>

export const SslCrtListEntrySchema = Schema.Struct({
  file: Schema.optionalKey(Schema.String),
  line_number: Schema.optionalKey(
    Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(0)),
  ),
  sni_filter: Schema.optionalKey(Schema.Array(Schema.String)),
  ssl_bind_config: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'SSL Crt List Entry' })
  .annotate({ identifier: 'ssl_crt_list_entry' })

export type SslCrtListEntry = Schema.Schema.Type<typeof SslCrtListEntrySchema>

export const SslCrtListEntriesSchema = Schema.Array(SslCrtListEntrySchema)
  .annotate({ description: 'Array of SSL Crt List Entry' })
  .annotate({ identifier: 'ssl_crt_list_entries' })

export type SslCrtListEntries = Schema.Schema.Type<typeof SslCrtListEntriesSchema>

export const SslCrtListFileSchema = Schema.Struct({
  description: Schema.optionalKey(Schema.String),
  file: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(
    Schema.NullOr(Schema.Number.check(Schema.isInt())).annotate({
      description: 'File size in bytes.',
    }),
  ),
  storage_name: Schema.optionalKey(Schema.String),
})
  .annotate({
    description: 'A file referencing one or more certificates with their configuration.',
  })
  .annotate({ identifier: 'ssl_crt_list_file' })

export type SslCrtListFile = Schema.Schema.Type<typeof SslCrtListFileSchema>

export const SslCrtListFilesSchema = Schema.Array(SslCrtListFileSchema)
  .annotate({ description: 'List of SSL certificate list files (crt-list)' })
  .annotate({ identifier: 'ssl_crt_list_files' })

export type SslCrtListFiles = Schema.Schema.Type<typeof SslCrtListFilesSchema>

export const SslCrtListsSchema = Schema.Array(SslCrtListSchema)
  .annotate({ description: 'Array of SSL Crt List' })
  .annotate({ identifier: 'ssl_crt_lists' })

export type SslCrtLists = Schema.Schema.Type<typeof SslCrtListsSchema>

export const SslOcspResponseSchema = Schema.Struct({
  base64_response: Schema.optionalKey(Schema.String),
  ocsp_response_status: Schema.optionalKey(Schema.String),
  produced_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  responder_id: Schema.optionalKey(Schema.Array(Schema.String)),
  response_type: Schema.optionalKey(Schema.String),
  responses: Schema.optionalKey(
    Schema.Struct({
      cert_status: Schema.optionalKey(Schema.String),
      certificate_id: Schema.optionalKey(Schema.Unknown),
      next_update: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      revocation_reason: Schema.optionalKey(Schema.String),
      this_update: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    }),
  ),
  version: Schema.optionalKey(Schema.String),
})
  .annotate({ description: 'SSL OCSP Response' })
  .annotate({ identifier: 'ssl_ocsp_response' })

export type SslOcspResponse = Schema.Schema.Type<typeof SslOcspResponseSchema>

export const SslOcspUpdateSchema = Schema.Struct({
  cert_id: Schema.optionalKey(Schema.String),
  failures: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_update: Schema.optionalKey(Schema.String),
  last_update_status: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  last_update_status_str: Schema.optionalKey(Schema.String),
  next_update: Schema.optionalKey(Schema.String),
  path: Schema.optionalKey(Schema.String),
  successes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
})
  .annotate({ description: 'SSL OCSP Update' })
  .annotate({ identifier: 'ssl_ocsp_update' })

export type SslOcspUpdate = Schema.Schema.Type<typeof SslOcspUpdateSchema>

export const SslProvidersSchema = Schema.Struct({
  providers: Schema.optionalKey(Schema.Array(Schema.String)),
})
  .annotate({ description: 'SSL Providers' })
  .annotate({ identifier: 'ssl_providers' })

export type SslProviders = Schema.Schema.Type<typeof SslProvidersSchema>

export const StickTableSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        field: Schema.optionalKey(
          Schema.Literals([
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
          ]),
        ),
        idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        period: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        type: Schema.optionalKey(Schema.Literals(['rate', 'counter'])),
      }),
    ),
  ),
  name: Schema.optionalKey(Schema.String),
  size: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  type: Schema.optionalKey(Schema.Literals(['ip', 'ipv6', 'integer', 'string', 'binary'])),
  used: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
})
  .annotate({ description: 'Stick Table Information' })
  .annotate({ identifier: 'stick_table' })

export type StickTable = Schema.Schema.Type<typeof StickTableSchema>

export const StickTableEntrySchema = Schema.Struct({
  bytes_in_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  bytes_in_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  bytes_out_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  bytes_out_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  conn_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  conn_cur: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  conn_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  exp: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  glitch_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  glitch_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  gpc: Schema.optionalKey(
    Schema.Struct({
      idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      value: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    }),
  ),
  gpc_rate: Schema.optionalKey(
    Schema.Struct({
      idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      value: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    }),
  ),
  gpc0: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  gpc0_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  gpc1: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  gpc1_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  gpt: Schema.optionalKey(
    Schema.Struct({
      idx: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      value: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
    }),
  ),
  gpt0: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  http_err_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  http_err_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  http_fail_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  http_fail_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  http_req_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  http_req_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  id: Schema.optionalKey(Schema.String),
  key: Schema.optionalKey(Schema.String),
  server_id: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sess_cnt: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  sess_rate: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
  use: Schema.optionalKey(Schema.Boolean),
})
  .annotate({ description: 'One entry in stick table' })
  .annotate({ identifier: 'stick_table_entry' })

export type StickTableEntry = Schema.Schema.Type<typeof StickTableEntrySchema>

export const StickTableEntriesSchema = Schema.Array(StickTableEntrySchema)
  .annotate({ description: 'Entries of one runtime stick table' })
  .annotate({ identifier: 'stick_table_entries' })

export type StickTableEntries = Schema.Schema.Type<typeof StickTableEntriesSchema>

export const StickTablesSchema = Schema.Array(StickTableSchema)
  .annotate({ description: 'Array of runtime stick tables' })
  .annotate({ identifier: 'stick_tables' })

export type StickTables = Schema.Schema.Type<typeof StickTablesSchema>

export const TablesSchema = Schema.Array(TableSchema)
  .annotate({ description: 'HAProxy table array' })
  .annotate({ identifier: 'tables' })

export type Tables = Schema.Schema.Type<typeof TablesSchema>

export const TraceEntrySchema = Schema.Struct({
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  trace: Schema.String.check(
    Schema.makeFilter((input) => [...input].length >= 1, {
      expected: 'a string of at least 1 character',
    }),
  ).annotate({ description: 'Trace parameters' }),
})
  .annotate({ description: 'Configure a trace event' })
  .annotate({ identifier: 'trace_entry' })

export type TraceEntry = Schema.Schema.Type<typeof TraceEntrySchema>

export const TraceEntriesSchema = Schema.Array(TraceEntrySchema)
  .annotate({ description: 'list of entries in a traces section' })
  .annotate({ identifier: 'trace_entries' })

export type TraceEntries = Schema.Schema.Type<typeof TraceEntriesSchema>

export const TracesSchema = Schema.StructWithRest(
  Schema.Struct({
    entries: Schema.optionalKey(TraceEntriesSchema),
    metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
)
  .check(
    Schema.makeFilter((input) =>
      Object.keys(input).every((key) => ['entries', 'metadata'].includes(key)),
    ),
  )
  .annotate({ description: 'Trace events configuration' })
  .annotate({ identifier: 'traces' })

export type Traces = Schema.Schema.Type<typeof TracesSchema>

export const TransactionSchema = Schema.Struct({
  _version: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[^\s]+$/))),
  status: Schema.optionalKey(Schema.Literals(['failed', 'outdated', 'in_progress', 'success'])),
})
  .annotate({
    description: 'HAProxy configuration transaction',
    jsonSchemaExamples: [
      { _version: 2, id: '273e3385-2d0c-4fb1-aa27-93cbb31ff203', status: 'in_progress' },
    ],
  })
  .annotate({ identifier: 'transaction' })

export type Transaction = Schema.Schema.Type<typeof TransactionSchema>

export const TransactionsSchema = Schema.Array(TransactionSchema)
  .annotate({ description: 'Configuration transactions array' })
  .annotate({ identifier: 'transactions' })

export type Transactions = Schema.Schema.Type<typeof TransactionsSchema>

export const UserSchema = Schema.Struct({
  groups: Schema.optionalKey(Schema.String),
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  password: Schema.String,
  secure_password: Schema.Boolean,
  username: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:${}"]+$/)),
})
  .annotate({ description: 'HAProxy userlist user' })
  .annotate({ identifier: 'user' })

export type User = Schema.Schema.Type<typeof UserSchema>

export const UserlistBaseSchema = Schema.Struct({
  metadata: Schema.optionalKey(Schema.Record(Schema.String, Schema.Struct({}))),
  name: Schema.String.check(Schema.isPattern(/^[A-Za-z0-9-_.:]+$/)),
})
  .annotate({ description: 'HAProxy configuration of access control' })
  .annotate({ identifier: 'userlist_base' })

export type UserlistBase = Schema.Schema.Type<typeof UserlistBaseSchema>

export const UserlistSchema = (() => {
  const M0 = UserlistBaseSchema
  const M1 = Schema.Struct({
    groups: Schema.optionalKey(Schema.Record(Schema.String, GroupSchema)),
    users: Schema.optionalKey(Schema.Record(Schema.String, UserSchema)),
  })
  const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
    Schema.is(M0)(input) && Schema.is(M1)(input)
  return Schema.Unknown.pipe(
    Schema.decodeTo(Schema.declare(isAll), {
      decode: SchemaGetter.transformEffect((input) =>
        Effect.all([
          Schema.decodeUnknownEffect(M0)(input),
          Schema.decodeUnknownEffect(M1)(input),
        ]).pipe(
          Effect.mapError((error) => error.issue),
          Effect.flatMap((values) => {
            const merged = values.every(
              (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
            )
              ? Object.assign({}, ...values)
              : values[0]
            return isAll(merged)
              ? Effect.succeed(merged)
              : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
          }),
        ),
      ),
      encode: SchemaGetter.passthrough({ strict: false }),
    }),
  )
})()
  .annotate({ description: 'Userlist with all its children resources' })
  .annotate({ identifier: 'userlist' })

export type Userlist = Schema.Schema.Type<typeof UserlistSchema>

export const UserlistsSchema = Schema.Array(UserlistSchema)
  .annotate({ description: 'HAProxy userlists array' })
  .annotate({ identifier: 'userlists' })

export type Userlists = Schema.Schema.Type<typeof UserlistsSchema>

export const UsersSchema = Schema.Array(UserSchema)
  .annotate({ description: 'HAProxy userlist users array' })
  .annotate({ identifier: 'users' })

export type Users = Schema.Schema.Type<typeof UsersSchema>

export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const AlreadyExistsResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'The specified resource already exists',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
    },
  },
}
export const BadRequestResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Bad request',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
    },
  },
}
export const DefaultErrorResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'General Error',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
    },
  },
}
export const NotAcceptableResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'The specified resource cannot be handled',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
    },
  },
}
export const NotFoundResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'The specified resource was not found',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
    },
  },
}
export const TooManyRequestsResponse = {
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
  description: 'Too many open transactions',
  headers: {
    'Configuration-Version': {
      description: 'Configuration file version',
      schema: resolver(Schema.toStandardSchemaV1(Schema.String)),
    },
  },
}
